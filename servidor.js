const http = require('http');
const requestHttp = require("./cliente")
const port = 3000
var peticiones = 0

const server = http.createServer((req, res) => {

	peticiones = peticiones + 1
	console.log("Peticion numero: ", peticiones)
	if (req.method != 'POST' || req.url != "/semillero" /*|| peticiones >= 4*/) {
		res.statusCode = 404;
		res.setHeader('Content-Type', 'text/plain');
		res.end(`HTTP/1.1 404 Metodo no encontrado ${Date()}`);
		return
	}

	let data = ''

	req.on('data', datos => {
		data += datos
	})

	req.on('end', () => {
		try {
			requestHandler(data, res);
		} catch (error) {
			console.error('Error al manejar la solicitud: ', error);
			res.statusCode = 500;
			res.setHeader('Content-Type', 'text/plain');
			res.end(`HTTP/1.1 500 Error interno del servidor ${Date()}`);
		}
	})
})

const requestHandler = (data, res) => {
	respuesta = requestHttp.send(data)
	if (respuesta) {
		res.statusCode = 402;
		res.setHeader('Content-Type', 'text/plain');
		res.end(`HTTP/1.1 402 Formato no permitido ${Date()}`);
		return
	}
	res.statusCode = 200
	res.setHeader('Content-Type', 'text/plain')
	res.end(`HTTP/1.1 200 Acceso correcto ${Date()}`)
}

server.listen(port, () => {
	console.log(`Servidor funcionando en el puerto ${port}...`)
})