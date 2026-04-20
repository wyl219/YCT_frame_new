import ftp from 'ftp';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

// FTP配置
const ftpConfig = {
    host: "121.41.1.14",
    port: 21,
    user: "www_yikexu_fun",
    password: "847b33fd6521",
    connTimeout: 30000, // 连接超时时间(毫秒)
    pasvTimeout: 30000, // 被动模式超时时间(毫秒)
    keepalive: 10000, // 保持活动间隔(毫秒)
    secure: false, // 不使用SSL
    secureOptions: {}, // SSL选项
    forcePasv: false, // 禁用被动模式，使用主动模式
    debug: (data) => console.log('FTP Debug:', data) // 添加调试日志
};

// 本地目录和远程目录
const localDir = './dist';
const remoteDir = '/';
// 缓存文件路径，用于记录上次上传的文件信息
const cacheFilePath = './ftp-upload-cache.json';

// 连接到FTP服务器并上传文件
const client = new ftp();
let fileCache = {};
let filesToUpload = [];

// 加载上次的文件缓存
function loadFileCache() {
    try {
        if (fs.existsSync(cacheFilePath)) {
            const cacheData = fs.readFileSync(cacheFilePath, 'utf8');
            fileCache = JSON.parse(cacheData);
            console.log('已加载文件缓存，共记录', Object.keys(fileCache).length, '个文件信息');
        } else {
            console.log('没有找到文件缓存，将上传所有文件');
        }
    } catch (error) {
        console.error('加载文件缓存失败:', error);
        fileCache = {};
    }
}

// 保存文件缓存
function saveFileCache() {
    try {
        fs.writeFileSync(cacheFilePath, JSON.stringify(fileCache, null, 2), 'utf8');
        console.log('文件缓存已保存');
    } catch (error) {
        console.error('保存文件缓存失败:', error);
    }
}

// 计算文件的MD5哈希值
function calculateFileHash(filePath) {
    return new Promise((resolve, reject) => {
        try {
            const hash = crypto.createHash('md5');
            const stream = fs.createReadStream(filePath);
            
            stream.on('data', (data) => {
                hash.update(data);
            });
            
            stream.on('end', () => {
                const fileHash = hash.digest('hex');
                resolve(fileHash);
            });
            
            stream.on('error', (error) => {
                reject(error);
            });
        } catch (error) {
            reject(error);
        }
    });
}

// 检查文件是否需要上传
function shouldUploadFile(localFilePath, stats, fileHash = null) {
    const relativePath = path.relative(localDir, localFilePath);
    const cacheKey = relativePath.replace(/\\/g, '/');
    
    // 如果提供了fileHash，则使用它进行比较
    if (fileHash !== null) {
        return !fileCache[cacheKey] || fileCache[cacheKey].hash !== fileHash;
    }
    
    // 没有提供fileHash时，使用文件大小作为快速判断（但不是最终判断）
    // 注意：这个函数在collectFilesToUpload中被调用时没有fileHash参数
    // 这里返回true表示需要进一步计算哈希值
    return true;
}

client.on('ready', function() {
    console.log('已连接到FTP服务器，开始准备上传文件...');
    
    // 加载文件缓存
    loadFileCache();
    
    // 先收集需要上传的文件
    collectFilesToUpload(localDir).then(() => {
        if (filesToUpload.length === 0) {
            console.log('没有发现需要上传的文件，上传任务已完成');
            client.end();
            return;
        }
        
        console.log('发现', filesToUpload.length, '个需要上传的文件，开始上传...');
        
        // 上传需要更新的文件
        uploadFilesSequentially(filesToUpload, client).then(() => {
            console.log('所有文件上传完成！');
            client.end();
        }).catch(err => {
            console.error('文件上传出错:', err);
            client.end();
        });
    }).catch(err => {
        console.error('收集文件信息出错:', err);
        client.end();
    });
});

client.on('error', function(err) {
    console.error('FTP连接错误:', err);
    process.exit(1);
});

client.on('end', function() {
    console.log('FTP连接已关闭');
});

// 连接FTP服务器
client.connect(ftpConfig);

// 递归收集需要上传的文件
function collectFilesToUpload(localPath) {
    return new Promise((resolve, reject) => {
        // 确保目录存在
        fs.stat(localPath, (err, stats) => {
            if (err) {
                return reject(err);
            }
            
            if (!stats.isDirectory()) {
                return resolve();
            }
            
            // 读取目录内容
            fs.readdir(localPath, (err, files) => {
                if (err) {
                    return reject(err);
                }
                
                if (files.length === 0) {
                    return resolve();
                }
                
                const promises = files.map(file => {
                    return new Promise((resolveFile, rejectFile) => {
                        const filePath = path.join(localPath, file);
                        fs.stat(filePath, (err, fileStats) => {
                            if (err) {
                                return rejectFile(err);
                            }
                            
                            if (fileStats.isDirectory()) {
                                // 递归处理子目录
                                collectFilesToUpload(filePath).then(resolveFile).catch(rejectFile);
                            } else {
                                // 计算文件哈希值并检查是否需要上传
                                calculateFileHash(filePath).then(fileHash => {
                                    if (shouldUploadFile(filePath, fileStats, fileHash)) {
                                        const relativePath = path.relative(localDir, filePath);
                                        const remoteFilePath = path.join(remoteDir, relativePath).split(path.sep).join('/');
                                          
                                        filesToUpload.push({
                                            localPath: filePath,
                                            remotePath: remoteFilePath,
                                            stats: fileStats,
                                            hash: fileHash
                                        });
                                    }
                                    resolveFile();
                                }).catch(error => {
                                    console.error(`计算文件哈希值失败 ${filePath}:`, error);
                                    // 遇到错误时，默认上传该文件
                                    const relativePath = path.relative(localDir, filePath);
                                    const remoteFilePath = path.join(remoteDir, relativePath).split(path.sep).join('/');
                                      
                                    filesToUpload.push({
                                        localPath: filePath,
                                        remotePath: remoteFilePath,
                                        stats: fileStats,
                                        hash: null
                                    });
                                    resolveFile();
                                });
                            }
                        });
                    });
                });
                
                Promise.all(promises).then(resolve).catch(reject);
            });
        });
    });
}

// 顺序上传文件
function uploadFilesSequentially(files, client) {
    return new Promise((resolve, reject) => {
        let uploadedCount = 0;
        
        if (files.length === 0) {
            return resolve();
        }
        
        function uploadNext() {
            if (uploadedCount >= files.length) {
                return resolve();
            }
            
            const file = files[uploadedCount];
            console.log(`上传文件 (${uploadedCount + 1}/${files.length}): ${file.localPath} -> ${file.remotePath}`);
            
            // 确保远程目录存在
            const remoteDir = path.dirname(file.remotePath);
            client.mkdir(remoteDir, true, (err) => {
                if (err && err.code !== 550) { // 忽略目录已存在的错误
                    console.error(`创建远程目录失败 ${remoteDir}:`, err);
                    return reject(err);
                }
                
                // 上传文件
                client.put(file.localPath, file.remotePath, (err) => {
                    if (err) {
                        console.error(`上传文件失败 ${file.localPath}:`, err);
                        return reject(err);
                    }
                    
                    console.log(`文件上传成功: ${file.remotePath}`);
                    
                    // 更新缓存
            const relativePath = path.relative(localDir, file.localPath);
            const cacheKey = relativePath.replace(/\\/g, '/');
            
            // 获取当前时间戳
            const currentTime = new Date().toISOString();
            
            // 如果file.hash不存在，则计算它
            if (!file.hash) {
                calculateFileHash(file.localPath).then(hash => {
                    fileCache[cacheKey] = {
                        size: file.stats.size,
                        hash: hash,
                        uploadTime: currentTime,
                        checkTime: currentTime
                    };
                    // 单个文件上传后立即保存缓存
                    saveFileCache();
                }).catch(error => {
                    console.error(`计算文件哈希值失败 ${file.localPath}:`, error);
                    // 遇到错误时，至少保存文件大小
                    fileCache[cacheKey] = {
                        size: file.stats.size,
                        hash: null,
                        uploadTime: currentTime,
                        checkTime: currentTime
                    };
                    // 单个文件上传后立即保存缓存
                    saveFileCache();
                });
            } else {
                fileCache[cacheKey] = {
                    size: file.stats.size,
                    hash: file.hash,
                    uploadTime: currentTime,
                    checkTime: currentTime
                };
                // 单个文件上传后立即保存缓存
                saveFileCache();
            }
            
            uploadedCount++;
                    uploadNext();
                });
            });
        }
        
        uploadNext();
    });
}