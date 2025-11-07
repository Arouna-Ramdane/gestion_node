
import sqlite3 from 'sqlite3'
import {readFile,readFileSync,writeFile} from 'node:fs';
import fs from 'node:fs/promises';
import {dirname, join} from 'node:path';
import { open } from 'sqlite'
export default class Database {
    db;
    static url = new URL(import.meta.url)
    

    // console.log(join(base_dir, 'eleve.txt'));

    static instance;
    static db_path= "/home/arouna/nodeJS/app/gestion_node/server/db.sqlite";
    

    connection
    constructor() {
       // static get
    }

    static async getDatabaseInstance(){
        if (Database.instance === undefined){
            Database.instance = new Database()
            await Database.instance.openDb(Database.db_path)
        }
        return Database.instance;
    };
    async openDb (db_pathname) {
        this.db = await open(
            {
            filename: db_pathname,
            driver: sqlite3.Database
        })
        this.iniDb()
        return this.db
    
    }
        



    async iniDb(){
        //creation ds tables 
        
        const base_dir = dirname(new URL(import.meta.url).pathname)
        const ddl_sql=await fs.readFile(join(base_dir, 'ddl.sql'), 'utf-8');
        console.log(ddl_sql);
        //console.log("aaa");
        
        
        await this.db.exec(ddl_sql)
        



        
        const dml_sql=await fs.readFile(join(base_dir, 'dml.sql'), 'utf-8');
        console.log(dml_sql);
        //console.log("aaa");
        
        
        await this.db.exec(dml_sql)
        














            
    }


}