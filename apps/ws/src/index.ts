import dotenv from "dotenv";
import { resolve } from "path";
dotenv.config({ path: resolve(__dirname, "../../.env") });
import { WebSocketServer } from "ws";
import { prisma } from "@repo/db";


const wss = new WebSocketServer({ port: 3001 });

wss.on('connection',async (ws) => {
    const user=await prisma.user.create({
        data:{
            email:Math.random().toString()
        }
    })
    console.log(user);
    ws.send(user.id);
});