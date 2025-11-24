const http = require("http")

// Camilo: 192.168.88.241|8025|/semillerogse
// Brayan: 192.168.88.236|3001|/semillerogse
// Alexandra: 192.168.88.242|8000|/semillerogse
// Cristian: 192.168.88.240|8080|/semillerogse
// Kevin: 192.168.88.244|8080|/semillerogse
// Francisco: 192.168.88.249|3000|/semillerogse

IPsList = [
	"192.168.88.241|8025|/semillerogse",
	"192.168.88.236|3001|/semillerogse",
	"192.168.88.242|8080|/semillerogse",
	"192.168.88.240|8080|/semillerogse",
	"192.168.88.244|8080|/semillerogse",
	"192.168.88.249|3000|/semillerogse"
]

function IP_randomica() {
	return IPsList[Math.floor(Math.random() * IPsList.length)];
}

function send(data) {
	data = data.split("|")
	// console.log("options: ", data)

	if (data.length !== 3) return "error"

	const options = {
		host: data[0],
		port: data[1],
		path: data[2],
		method: 'POST'
	}

	setTimeout(() => {
		try {
			const request = http.request(options, (res) => {
				if (res.statusCode !== 200) {
					res.resume(`HTTP/1.1 ${res.statusCode} Respuesta erronea del servidor. ${Date()}`)
					return
				}
				let data = ''
				res.on('data', datos => {
					data += datos
				})

				res.on('end', () => {
					console.log("Response del servidor ", data)
				})
			});

			request.write(IP_randomica())
			// request.write('192.168.88.251|3000|/semillero')
			request.end()

			request.on('error', (err) => {
				console.error(`HTTP/1.1 500 Servidor sin funcionamiento ${Date()}: ${err}`)
			});
		} catch (error) {
			console.log("El servidor al que se intenta comunicar, no se encuentra en funcionamiento o no existe.", error)
		}
	}, 1000)
}

module.exports.send = send