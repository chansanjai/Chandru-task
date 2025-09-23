const express=require('express')
const app=express()
const port=8800;
const mysql=require('mysql')
const cors=require('cors')
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'product'
})
app.use(express.json())
app.use(cors())

app.get("/id",(req,res)=>{
    const q="SELECT * FROM proname";
    db.query(q,(err,data)=>{
        if(err)return res.json(err)
            return res.json(data)  
    })
})



app.post("/id",(req,res)=>{
    const q="INSERT INTO proname (`name`, `price`, `oldprice`, `category`, `descrip`)VALUES(?)";
    const values=[
        req.body.name,
        req.body.price,
        req.body.oldprice,
        req.body.category, 
        req.body.descrip,

    ]
    db.query(q,[values],(err,data)=>{
        if(err) return res.json(err)
            return res.json('data storing')
    })
})

app.delete("/id/:id",(req,res)=>{
    const deletePro=req.params.id;
    const q="DELETE FROM proname WHERE id=?"
    db.query(q,[deletePro],(err,data)=>{
        if(err)return res.json(err);
        return res.json('Book has been delete successfully.')
    })
}) 


app.put("/id/:id",(req,res)=>{
    const updateid=req.params.id;
    const q="UPDATE proname SET `name`=?,`price`=?,`oldprice`=?, `category`=?, `descrip`=? WHERE id=?"
   
    const values=[
        req.body.name,
        req.body.price,
        req.body.oldprice,
        req.body.category, 
        req.body.descrip,

    ]

    db.query(q,[...values,updateid],(err,data)=>{
        if(err)return res.json(err);
        return res.json('Book has been update successfully.')
    })
}) 


app.listen(port,()=>console.log(`Product correct  ${port}`))