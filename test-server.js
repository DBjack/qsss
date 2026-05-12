const http = require('http');

const options = {
  hostname: 'localhost',
  port: 19006,
  path: '/static/js/bundle.js',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`状态码: ${res.statusCode}`);
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    console.log('响应内容长度:', data.length);
    if (data.length > 1000) {
      console.log('前1000字符:');
      console.log(data.substring(0, 1000));
    } else {
      console.log('完整内容:');
      console.log(data);
    }
  });
});

req.on('error', (error) => {
  console.error(`错误: ${error.message}`);
});

req.end();
