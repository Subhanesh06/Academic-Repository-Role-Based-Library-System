import express, { request, response } from "express";
import { PORT,mongoDBURL } from "./config.js";
import mongoose from "mongoose";
import { User } from "./models/user.js";
import userRoutes from './routes/userRoutes.js';
import cors from 'cors';
import bodyParser from "body-parser";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import jRoutes from './routes/jRoutes.js';

const app=express();

app.use(express.json());

app.use(cors());

app.get('/',(request,response)=>{
    console.log(request);
    return response.status(234).send("welcome");
});


app.use('/',userRoutes);
app.use('/',jRoutes);





mongoose
   .connect(mongoDBURL)
   .then(()=>{
      console.log("app connected database");
      app.listen(PORT,()=>  {

console.log(`app listening to port:${PORT}`);

});
   })
   .catch((error)=>{
     console.log(error); 


   });
