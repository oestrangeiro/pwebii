
import "dotenv/config";
import app from "./src/app.js";

console.log('ENV:', process.env.DB_CONNECTION_STRING);


function HOST(){
    console.log(`\napp listening in port 3001\nlocalhost:3001\n`)
}

console.log("ENV:", process.env.DB_CONNECTION_STRING);


app.listen(3001, HOST);