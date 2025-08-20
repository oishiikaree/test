const http = require('http');

const server = http.createServer((req, res) => {
  // URLとHTTPメソッドをチェックします
  if (req.url === '/test' && req.method === 'GET') {
    // 10秒(10000ミリ秒)後にレスポンスを返します
    setTimeout(() => {
      res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
      res.end('HelloWorld');
    }, 20000);
  } else {
    // /test 以外へのアクセスは404 Not Foundを返します
    res.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
    res.end('Not Found');
  }
});

const port = 3000;
server.listen(port, () => {
  console.log(`サーバーがポート${port}で起動しました。 http://localhost:${port}/test にアクセスしてください。`);
});