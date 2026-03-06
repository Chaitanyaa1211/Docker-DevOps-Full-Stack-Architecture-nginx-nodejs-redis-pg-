const express = require("express")
const redis = require("redis")
const { Pool } = require("pg")
const path = require("path")

const app = express()

const redisClient = redis.createClient({
    url: "redis://redis:6379"
})

redisClient.connect()

const pool = new Pool({
    host: "postgres",
    user: "postgres",
    password: "postgres",
    database: "devopsdb",
    port: 5432
})

app.get("/", (req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"))
})

app.get("/visits", async (req,res)=>{

    let visits = await redisClient.get("visits")

    if(!visits){

        await pool.query("CREATE TABLE IF NOT EXISTS counter (count INT)")

        const result = await pool.query(
            "INSERT INTO counter(count) VALUES(1) RETURNING count"
        )

        visits = result.rows[0].count

        await redisClient.set("visits", visits)

    }

    res.send("Total Visits: " + visits)

})

app.listen(3000,()=>{
    console.log("Server running")
})
