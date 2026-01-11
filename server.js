//servidor

const url = require('url');
const http = require('http');

const server = http.createServer((req, res) => {
   

});
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

 const parsedUrl = url.parse(req.url, true);
    const route = parsedUrl.pathname;
    res.writeHead(200, { 'Content-Type': 'text/plain' });

    if (route === '/') {
        res.end('Servidor funcionando');
    } else if (route === '/sobre') {
        res.end('Esta é a página sobre nós.');
    } else {
        res.end('Página não encontrada.');
    }   