import express from 'express'
const app=express()

const PORT= process.env.PORT ?? 8080
app.get('/',(req,res)=>{
    res.json({ msg:"Hello nodej sapplication" })
})

app.listen(PORT,()=>{
    console.log(`Sever running on port ${PORT}`)
})