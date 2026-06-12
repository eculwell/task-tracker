FROM node:18-alpine

WORKDIR /app

RUN echo '{"name":"placeholder","scripts":{"start":"node server.js"}}' > package.json

RUN echo 'const http=require("http");http.createServer((_,r)=>{r.writeHead(200);r.end("Task Tracker coming soon");}).listen(3000,()=>console.log("ready"))' > server.js

EXPOSE 3000

CMD ["node", "server.js"]