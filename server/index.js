/* eslint-disable no-undef */
import express from "express";
import cors from "cors";
import morgan from "morgan";

const app = express();
const port = process.env.PORT ||4000;

app.use(cors({origin : process.env.CLIENT_URL}));
app.use(express.json());
app.use(morgan('dev'));

app.get('/' , (req,res)=>{
    res.send('hello world')
});


app.listen(port, ()=>{
    console.log(`server is listening on ${port}`);
});
