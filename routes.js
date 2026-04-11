//rotas
const filmes = require('./data/filmes')
const url = require('url');

function routes(req, res) {
    const { pathname: route, query } = url.parse(req.url, true);

    if (route === '/') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end('Servidor funcionandooo');
    }
    else if ( route === '/filmes' ) {
        if (filmes) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(filmes));
        }
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Filme não encontrados' }));
    }
    else if (route === '/filme') {
        const id = parseInt(query.id);
        const filme = filmes.find(f => f.id === id);
        if (filme) {
            res.writeHead(200, {'Content-type': 'application/json'});
            res.end(JSONstringify(filme))
        }
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Filme não encontrados' }));
    }
}

module.exports = routes;