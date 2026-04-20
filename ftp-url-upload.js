import ftp from 'ftp';
import { URL } from 'url';

// FTP URL格式
const ftpUrl = 'ftp://www_yikexu_fun:847b33fd6521@121.41.1.14:21';

// 解析FTP URL
function parseFtpUrl(urlStr) {
    try {
        // FTP URL不是标准URL，需要特殊处理
        const match = urlStr.match(/^ftp:\/\/(.*?):(.*?)@(.*?):(\d+)$/);
        if (match) {
            return {
                user: match[1],
                password: match[2],
                host: match[3],
                port: parseInt(match[4], 10)
            };
        } else {
            throw new Error('Invalid FTP URL format');
        }
    } catch (error) {
        console.error('解析FTP URL失败:', error);
        throw error;
    }
}

// 获取连接配置
const ftpConfig = parseFtpUrl(ftpUrl);

// 添加额外配置
Object.assign(ftpConfig, {
    connTimeout: 30000,
    pasvTimeout: 30000,
    keepalive: 10000,
    secure: false,
    forcePasv: false,
    debug: (data) => console.log('FTP Debug:', data)
});

const client = new ftp();

// 要上传的关键文件
const filesToUpload = [
    { local: './dist/downloads/TelecT20illcal1.1.zip', remote: '/downloads/TelecT20illcal1.1.zip' },
    { local: './dist/downloads/TelecT20illcalv0.1(仅T20V7).zip', remote: '/downloads/TelecT20illcalv0.1(仅T20V7).zip' }
];

let uploadedCount = 0;

client.on('ready', function() {
    console.log('已连接到FTP服务器');
    
    // 确保downloads目录存在
    client.mkdir('/downloads', true, function(err) {
        if (err && err.code !== 550) {
            console.error('创建downloads目录失败:', err);
            client.end();
            return;
        }
        
        console.log('开始上传文件...');
        uploadNextFile();
    });
});

client.on('error', function(err) {
    console.error('FTP连接错误:', err);
    process.exit(1);
});

console.log('使用FTP URL连接:', ftpUrl);
client.connect(ftpConfig);

function uploadNextFile() {
    if (uploadedCount >= filesToUpload.length) {
        console.log('所有文件上传完成！');
        client.end();
        return;
    }
    
    const file = filesToUpload[uploadedCount];
    console.log(`正在上传: ${file.local} -> ${file.remote}`);
    
    client.put(file.local, file.remote, function(err) {
        if (err) {
            console.error(`上传失败: ${file.local}`, err);
        } else {
            console.log(`上传成功: ${file.remote}`);
        }
        
        uploadedCount++;
        uploadNextFile();
    });
}