DROP TABLE IF EXISTS students ;
CREATE TABLE IF NOT EXISTS students(
    id integer PRIMARY KEY autoincrement,
    firtname TEXT,
    lastname TEXT,
    sexe TEXT,
    bairthday DATE,
    check(sexe in ('M','F'))
)