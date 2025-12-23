import express from "express"
import {promises as fs} from "fs"
const ITEMS_PER_PAGE=10
const number= new Array(100).fill(null).map((_,i)=>i+1)
const app=express()
app.get("/",(req,res)=>{
    const page=(req.query.page || 1)-0
    let data =number
    if(req.query.type=="odd"){
        data = number.filter(n=>n%2==0)
    }
    res.send(
        data.slice(
            (page-1)*ITEMS_PER_PAGE,
            (page-1)*ITEMS_PER_PAGE+ITEMS_PER_PAGE
        )
    )
    
})
app.get("/photos",async(req,res)=>{
    let data=JSON.parse( await fs.readFile("/photos.json","utf8"))
    res.send(data)
})


app.listen(3_000,()=>console.info(3_000))
