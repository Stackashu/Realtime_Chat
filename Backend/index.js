const http = require('http')
const SocketService = require('./socket.js')

async function init(){
    const httpServer = http.createServer();
    const PORT = process.env.PORT ? process.env.PORT : 5000

    // Create an instance of SocketService
    const socketService = new SocketService();
    socketService.io.attach(httpServer);

    httpServer.listen(PORT,()=>{
        console.log(`HTTP Server started at PORT :${PORT}`)
    })

    socketService.initListeners()
}

// Call the init function 
init().catch(console.error);