// Expressモジュールを読み込む
const express = require('express');
const app = express();
const port = 3000;

// ルート ('/') へのGETリクエストを処理する
app.get('/', (req, res) => {
  res.send('Hello Node, npm, and Git! This is your first integrated app.');
});

// サーバーを指定したポートで起動する
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});