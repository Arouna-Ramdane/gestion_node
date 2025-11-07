import repository from "./repository.js";
import Database from "../config/database.js";

export default class studentRepository extends repository{
    constructor() {
        super()
    }

    async save(student){
        const db = await Database.getDatabaseInstance();
        const inster_sql = `INSERT INTO students (firtname,lastname,sexe,bairthday) VALUES (:firstname,:lastname,:sexe,:bairthday);`;
        const {firstname, lastname, sexe, bairthday } = student
        const {lastID} = await db.db.run(
            inster_sql, {
            ':firstname':firstname,
            ':lastname':lastname,
            ':sexe':sexe,
            ':bairthday':bairthday
        })

        return lastID
    }

    async delete(id){

    }


}