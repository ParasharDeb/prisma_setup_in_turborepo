import dotenv from "dotenv";
import { resolve } from "path";
dotenv.config({ path: resolve(__dirname, "../../.env") });

import express from "express";
import { prisma } from "@repo/db";
const app = express();
app.use(express.json());
app.post("/signup",async(req,res)=>{
    const email=req.body.email;
    const user=await prisma.user.create({
        data:{
            email:email
        }
    })
    res.json(user);
})
app.listen(3000);

