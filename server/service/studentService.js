import uuid from "../generateur.js";
import studentController from "../controllers/studentController.js";
import { json } from "node:stream/consumers"
import { get } from "node:https";
import Database from "../config/database.js";

export default class StudentService {
    students =[
            {   'id':1,
                'firstname' : 'TAMBA',
                'lastname' : 'ARROW',
                'sexe' : 'M',
                'bairthday' : '22/10/2002'
            }
        ]
    
        uuidgen;
    
        constructor(){
            this.uuidgen = uuid(1000)
        }


    async getAll(){
        const db = await Database.getDatabaseInstance();
        return await db.db.all('SELECT * FROM students;')
    }

    async find(id){

        const db = await Database.getDatabaseInstance();
        return await db.db.get('SELECT * FROM students WHERE id= ?', [id])
        //return this.students.find((student) => student.id == id)
    }

    async create(student_data){
        const db = await Database.getDatabaseInstance();
        const inster_sql = `INSERT INTO students (firstname,lastname,sexe,bairthday) VALUES (:firstname,:lastname,:sexe,:bairthday);`;
        const {firstname, lastname, sexe, bairthday } = student_data
        const {lastID} = await db.db.run
        (inster_sql, {
            ':firstname':firstname,
            ':lastname':lastname,
            ':sexe':sexe,
            ':bairthday':bairthday
        })

        return this.find(lastID)
        // student_data.id = this.uuidgen.next().value
        // this.students.push(student_data)
        // return student_data
    }

    async update(id, student_data) {
    const db = await Database.getDatabaseInstance();
    
    const update_sql = `
        UPDATE students 
        SET 
        firstname = COALESCE(:firstname, firstname),
        lastname = COALESCE(:lastname, lastname),
        sexe = COALESCE(:sexe, sexe),
        bairthday = COALESCE(:bairthday, bairthday)
        WHERE id = :id;
        `;
        
        
        const { firstname, lastname, sexe, bairthday } = student_data;

    await db.db.run(update_sql, {
        ':firstname': firstname,
        ':lastname': lastname,
        ':sexe': sexe,
        ':bairthday': bairthday,
        ':id': id
    });

    
    return this.find(id);
}


    async delete(id) {
    const db = await Database.getDatabaseInstance();

    const delete_sql = `DELETE FROM students WHERE id = :id;`;

    await db.db.run(delete_sql, { ':id': id });
    return; 
    }

    // delete(id){
    //     const student = this.find(id)
    //     const index = this.students.indexOf()
    //     if (index !== -1) {
    //         this.students.splice(index, 1);
    //     }

    // }


}