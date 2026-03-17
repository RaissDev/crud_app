const express = require('express');
const { Pool } = require('pg');
const cors = require('cors')
const app = express();
const port = 3004;

app.use(express.json());
app.use(cors());

const pool = new Pool({
    user: 'postgres',
    host: "localhost",
    database: "postgres",
    password: '123456',
    port: 5434
})

app.get('/student', async (req, res) => {

    try {
        const result = await pool.query("select id, name, last_name, age , gender from students.student");
        res.json(result.rows);
    } catch (e) {
        console.error("SELECT API ", e.message);
        res.status(500).json({ error: e.message });
    }
})

app.get('/student/search', async (req, res) => {
    const { searchh } = req.query
    try {
        const result = await pool.query("select id, name, last_name, age , gender from students.student WHERE name ILIKE $1 OR last_name ILIKE $1", [`%${searchh}%`]);
        res.json(result.rows);
        console.log(result.rows)
    } catch (e) {
        console.error("SELECT API ", e.message);
        res.status(500).json({ error: e.message });
    }
})

app.get('/student/countt', async (req, res) => {

    try {
        const result = await pool.query("select count(*) from students.student");
        const count = parseInt(result.rows[0].count)
        res.json({ count });
    } catch (e) {
        console.error("SELECT COUNT API ", e.message);
        res.status(500).json({ error: e.message });
    }
})

app.get('/student/counttm', async (req, res) => {

    try {
        const result = await pool.query("select count(gender) from students.student WHERE gender='Male'");
        const count = parseInt(result.rows[0].count)
        res.json({ count });
    } catch (e) {
        console.error("SELECT COUNT API ", e.message);
        res.status(500).json({ error: e.message });
    }
})

app.get('/student/counttf', async (req, res) => {

    try {
        const result = await pool.query("select count(gender) from students.student WHERE gender='Female'");
        const count = parseInt(result.rows[0].count)
        res.json({ count });
    } catch (e) {
        console.error("SELECT COUNT API ", e.message);
        res.status(500).json({ error: e.message });
    }
})

app.post('/student', async (req, res) => {
    const { name, last_name, age, gender } = req.body;
    try {
        await pool.query('INSERT INTO students.student(name, last_name, age,gender) VALUES($1,$2, $3,$4)', [name, last_name, age, gender]);
        res.status(201).json();
    } catch (e) {
        console.error(e.message)
        console.log('error from add API ', e)
    }
})

app.delete('/student/:id', async (req, res) => {
    const { id } = req.params
    try {
        await pool.query('DELETE FROM students.student WHERE id =$1', [id])
        res.json({ message: 'student deleted' })
        const countR = await pool.query('select count(*) from students.student')
        const count = parseInt(countR.rows[0].count)
        if (count == 0) {
            await pool.query('ALTER SEQUENCE students.student_id_seq RESTART WITH 1')
        }
    } catch (e) {
        console.error(e.message.json);
        console.log('error from delete API')
    }
})

app.put('/student/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, last_name, age, gender } = req.body;
        await pool.query('UPDATE students.student SET name=$1, last_name=2, age=$3 , gender=$4 WHERE id =$5',
            [name, last_name, age, gender, id]
        )
    } catch (e) {
        console.error(message.json);
        console.log('the error in UPDATE API ' + e);
    }
})

app.listen(port, () => {
    console.log("server running in port " + port)
})