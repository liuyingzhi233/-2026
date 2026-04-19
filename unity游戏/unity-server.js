const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PORT = 8082;

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.wasm': 'application/wasm',
  '.data': 'application/octet-stream',
  '.gz': 'application/octet-stream',
  '.br': 'application/octet-stream',
  '.css': 'text/css',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.json': 'application/json'
};

const server = http.createServer((req, res) => {
  let decodedUrl = decodeURIComponent(req.url);
  let filePath = '.' + decodedUrl;
  if (filePath === './') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Unity 游戏平台</title>
  <style>
    body {
      font-family: 'Microsoft YaHei', Arial, sans-serif;
      margin: 0;
      padding: 50px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      padding: 40px;
      border-radius: 15px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    h1 {
      text-align: center;
      color: #333;
      margin-bottom: 30px;
    }
    .game-list {
      display: grid;
      gap: 20px;
    }
    .game-item {
      background: #f8f9fa;
      padding: 25px;
      border-radius: 10px;
      border-left: 5px solid #667eea;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .game-item:hover {
      transform: translateY(-3px);
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }
    .game-item a {
      text-decoration: none;
      color: #333;
      font-size: 20px;
      font-weight: bold;
    }
    .game-item a:hover {
      color: #667eea;
    }
    .game-item p {
      margin: 10px 0 0 0;
      color: #666;
      font-size: 14px;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🏛️ 营造华夏 - 游戏平台</h1>
    <div class="game-list">
      <div class="game-item">
        <a href="建筑拼一拼/建筑拼一拼.html">🧩 建筑拼一拼</a>
        <p>拼图游戏 - 体验中国古代建筑之美</p>
      </div>
      <div class="game-item">
        <a href="文化连连看/文化连连看.html">🔗 文化连连看</a>
        <p>连连看游戏 - 探索中国古代文化知识</p>
      </div>
      <div class="game-item">
        <a href="WebBuild（著作）/index.html">📚 著作展示</a>
        <p>中国古代建筑著作展示</p>
      </div>
      <div class="game-item">
        <a href="WebBuild（科学家）/index.html">👨‍🔬 科学家展示</a>
        <p>中国古代建筑科学家展示</p>
      </div>
    </div>
  </div>
</body>
</html>
    `);
    return;
  }

  const extname = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('文件未找到: ' + filePath);
      return;
    }

    if (filePath.endsWith('.gz')) {
      const originalExt = path.extname(filePath.slice(0, -3));
      const originalContentType = mimeTypes[originalExt] || 'application/octet-stream';
      
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          res.end('服务器错误');
          return;
        }
        
        zlib.gunzip(data, (err, decompressed) => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('解压缩错误');
            return;
          }
          
          res.writeHead(200, { 
            'Content-Type': originalContentType,
            'Access-Control-Allow-Origin': '*'
          });
          res.end(decompressed);
        });
      });
    } else if (filePath.endsWith('.br')) {
      const originalExt = path.extname(filePath.slice(0, -3));
      const originalContentType = mimeTypes[originalExt] || 'application/octet-stream';
      
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          res.end('服务器错误');
          return;
        }
        
        zlib.brotliDecompress(data, (err, decompressed) => {
          if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Brotli 解压缩错误: ' + err.message);
            return;
          }
          
          res.writeHead(200, { 
            'Content-Type': originalContentType,
            'Access-Control-Allow-Origin': '*'
          });
          res.end(decompressed);
        });
      });
    } else {
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          res.end('服务器错误');
          return;
        }
        
        res.writeHead(200, { 
          'Content-Type': contentType,
          'Access-Control-Allow-Origin': '*'
        });
        res.end(data);
      });
    }
  });
});

server.listen(PORT, () => {
  console.log('========================================');
  console.log('🎮 Unity 游戏服务器已启动！');
  console.log('📋 访问地址: http://localhost:' + PORT + '/');
  console.log('========================================');
  console.log('');
  console.log('可用的游戏:');
  console.log('  - 建筑拼一拼: http://localhost:' + PORT + '/建筑拼一拼/建筑拼一拼.html');
  console.log('  - 文化连连看: http://localhost:' + PORT + '/文化连连看/文化连连看.html');
  console.log('  - 著作展示: http://localhost:' + PORT + '/WebBuild（著作）/index.html');
  console.log('  - 科学家展示: http://localhost:' + PORT + '/WebBuild（科学家）/index.html');
  console.log('');
  console.log('按 Ctrl+C 停止服务器');
  console.log('========================================');
});
