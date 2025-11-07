import sqlite3 from 'sqlite3'
import { open } from 'sqlite'

// you would have to import / invoke this in another file
export async function openDb () {
  return open({
    filename: '/home/arouna/nodeJS/app/gestion_node/server/db.sqlite',
    driver: sqlite3.Database
  })
}

const db = await openDb();

const ddl = `
CREATE TABLE IF NOT EXISTS students(
    id integer PRIMARY KEY autoincrement,
    firtname TEXT,
    lastname TEXT,
    sexe TEXT,
    bairthday DATE,
    check(sexe in ('M','F'))
)`
await db.exec(ddl)

const dml = `
INSERT INTO students (firtname,lastname,sexe,bairthday) VALUES
    ('AROUNA','Ramdane','M','2004-10-10'),
    ('YERIMA','Mansour','M','2003-10-10'),
    ('NAZEGA','youssif','M','2002-10-10'),
    ('AGAO','Roi','M','2001-10-10'),
    ('TAMBA','RIYOTA','F','2000-10-10')

`

await db.exec(dml)
//console.log(db);
