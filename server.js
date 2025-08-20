const http = require('http');
const url = require('url'); // urlモジュールを読み込みます

const server = http.createServer((req, res) => {
  // URLをパースして、パス名とクエリパラメータを取得します
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  // URLのパスとHTTPメソッドをチェックします
  if (pathname === '/test' && req.method === 'GET') {
    // クエリパラメータから 'wait' の値を取得します。指定がなければデフォルト値として 1000 を使用します
    const waitTime = parseInt(query.wait, 10) || 1000;

    // 指定された時間後にレスポンスを返します
    setTimeout(() => {
      res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
      res.end('HelloWorld');
    }, waitTime);
  } else {
    // /test 以外へのアクセスは404 Not Foundを返します
    res.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
    res.end('Not Found');
  }
});

const port = 3000;
server.listen(port, () => {
  console.log(`サーバーがポート${port}で起動しました。`);
  console.log(`例: http://localhost:${port}/test?wait=3000`);
});