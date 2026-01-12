/* eslint-disable no-undef */
import express from "express";
import cors from "cors";
import morgan from "morgan";
import pool from "./database.js";

const app = express();
const port = process.env.PORT ||4000;

app.use(cors({origin : process.env.CLIENT_URL}));
app.use(express.json());
app.use(morgan('dev'));

app.get('/' , (req,res)=>{
    res.json({
        text:"hello"
    })
});

app.post('/api/newNote' , (req,res)=>{
    const {id,title,date,text=''} = req.body;

    console.log(id,title,date); 

    res
    .status(201)
    .json({
        message: 'Note created',
        note:{
            id: id,
            title: title,
            date: date,
            text: text
        }
    });
});


app.listen(port, ()=>{
    console.log(`server is listening on ${port}`);
});
