import ftp from 'ftp';

// 配置
const config = {
    host: "121.41.1.14",
    port: 21,
    user: "www_yikexu_fun",
    password: "847b33fd6521",
    connTimeout: 30000,
    forcePasv: false
};

const client = new ftp();

// 要上传的文件列表
const filesToUpload = [
    { local: './dist/index.html', remote: '/index.html' },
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
    console.error('FTP错误:', err);
    process.exit(1);
});

client.connect(config);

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
            // 尝试下一个文件
            uploadedCount++;
            uploadNextFile();
            return;
        }
        
        console.log(`上传成功: ${file.remote}`);
        uploadedCount++;
        uploadNextFile();
    });
}