import { log } from "node:console";
import { json } from "node:stream/consumers"
import uuid from "../generateur.js";
import StudentService from "../service/studentService.js";

import studentRepository from "../Repository/studentRepository.js";
import repository from "../Repository/repository.js";

//import httpStatus from "../constants/httpStatus.js";
//import HTTP_STATUS_CODE from "../constants/httpStatus.js";

export default class studentController{

    
    studentService
    stRepo
   // uuidgen;

    constructor(){
        //this.uuidgen = uuid(1000)
        this.studentService = new StudentService()
        //this.stRepo = new repository()
        this.stRepo = new studentRepository()
    }

    async read(req, res){

        res.writeHead(200)
        res.end(JSON.stringify( await this.studentService.getAll()))
    }

    async create(req, res){
        const {firstname, lastname, sexe, bairthday} = await json(req);
        
            const student={   
                'id': null,
                'firstname' : firstname ? firstname : "",
                'lastname' : lastname ? lastname : "",
                'sexe' : sexe ? sexe : "M",
                'bairthday' : bairthday ? bairthday : "",
            }
        const new_student = await this.stRepo.save(student)        

        //const new_student = this.studentService.create(student)        
        //console.log(JSON.stringify(this.students));
        //res.writeHead(200)
        res.end(JSON.stringify(new_student))
        console.log(new_student);
        
    }

    
    
    async get(req, res){
        const url = new URL(req.url, `http://${req.headers.host}`)
        const id = url.searchParams.get("id")
        //console.log(id);

        const student = await this.studentService.find(id);

        if (student === undefined){

            res.writeHead(404);
            res.end(JSON.stringify(
                {
                    "message" : "ressource not found"
                }
                
            ))
            
        } else {
            //const un_stu = await student
            res.writeHead(200);
            res.end( JSON.stringify(student))
        }
    }


    async update(req, res){
        const url = new URL(req.url, `http://${req.headers.host}`)
        const id = parseInt(url.searchParams.get("id"))

        const {firstname, lastname, sexe, bairthday} = await json(req);
        
        const student= {
            'id': null,
            'firstname' : firstname ? firstname : "",
            'lastname' : lastname ? lastname : "",
            'sexe' : sexe ? sexe : "M",
            'bairthday' : bairthday ? bairthday : "",
        }

        const update_student = await this.studentService.update(id, student)

        if (update_student !== undefined) {
            res.writeHead(200)
            res.end(JSON.stringify(update_student))
            console.log(update_student);
            
            return
        }
        res.writeHead(200);
        res.end(JSON.stringify(
            {
                "message" : "ressource not found"
            }
            
        ))
        return
    }


    async delete(req, res){
        const url = new URL(req.url, `http://${req.headers.host}`)
        //console.log(url.searchParams.get("id"));
        const id = parseInt(url.searchParams.get("id"))

        await this.studentService.delete(id)

        res.writeHead(200)
        res.end("deleted succesfull")

        
    }


}