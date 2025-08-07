const http = require('http');
const fs = require('fs');

const myserver = http.createServer((req, res) => {
    const log = `${Date.now}: ${req.url} New request received\n`
    fs.appendFile('log.txt', log, (err) => {
        switch(req.url){
            case "/":
                res.end("Welcome to the home page");
                break;
            case "/about":
                res.end("Welcome to the about page");
                break;
            default:
                res.end("Page not found");
        }
    });
});

myserver.listen(3000, () => {
    console.log("Server is running on port 3000");
});
