const http=require('http');
const app=require('./app');
const port=process.env.PORT || 3000
const server=http.createServer(app);
server.listen(0, () => {
    const port = server.address().port;
    console.log(`Server running on port ${port}`);
  });