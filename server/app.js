import http from "node:http";
import fs from "node:fs"
import { stringify } from "node:querystring";
import studentController from "./controllers/studentController.js";
import Database  from "./config/database.js";
import dotenv from "dotenv"


dotenv.config();


//const file_path = "/home/arouna/nodeJS/app/gestion_node/server/db.sqlite"

const db = await Database.getDatabaseInstance()
//const ddl = await Database.iniDb()


console.log(db);



const StudentController = new studentController()

const server = http.createServer((req,res)=>{

    const url = new URL(req.url, `http://${req.headers.host}`)
    // console.log(url);
    
    /**
     * GET /students  -> students lis
     * GET /students/id  -> students details
     * POST /students  -> students created
     * PUT | PATCH /students/:  -> students lis
     */

    const method = req.method
    const endpoint = method+"~"+url.pathname
    
    res.setHeader('content-type', 'application/json')

    switch (endpoint) {
        case 'GET~/students':
            StudentController.read(req, res);
            
            break;
        case 'GET~/student':
            StudentController.get(req, res)
            
            break;

        case 'POST~/students':
            StudentController.create(req, res)
            
            break;
        
        case 'PUT~/student':
            StudentController.update(req, res)
            
            break;
        
        case 'DELETE~/student':
            StudentController.delete(req, res)
            
            break;

        default:
            res.end(JSON.stringify({
                "message" : "Page not fund"
            }))
            break;
    }

})
console.log(process.env.PORT);

server.listen(process.env.PORT || 3000, () =>{
    console.log("start server....");
    
})
