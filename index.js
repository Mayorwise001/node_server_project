const http = require('http')

// create the server

const server = http.createServer((req, res)=>{
    res.statusCode =200 //success code
    res.setHeader('Content-Type', 'text/plain')

    // Respond based on request url
    if(req.url === '/'){
        res.end('Welcome to my node-server!');
    }else if(req.url === '/about'){
        res.end('This is a simple server built with Node.js')
    }else{
        res.statusCode = 404;
        res.end('Page not found')
    }   
})

// start the server on port 3000
server.listen(3000, ()=>{
    console.log('Server is running on http://localhost:3000')
})


