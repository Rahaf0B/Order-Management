import "reflect-metadata"; 
import express from "express";
import config from './config/config';
import userRoutes from "./routes/user.routes";
import orderRoutes from "./routes/order.routes";
import { errorMiddleware } from "./middleware/error.middleware";
import cookieParser from 'cookie-parser';

import dotenv from 'dotenv';

dotenv.config();

var cors = require("cors");


const app = express();
const server = require("http").createServer(app);

app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  cors({
    origin: process.env.REACT_BASE_URL || 'http://localhost:5173',   
    credentials: true,
    "Access-Control-Allow-Credentials": true,
  })
);

app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);

app.use(errorMiddleware);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));




app.use(async (req: any, res: any, next: any) => {
  res.status(404).send({ message: "Not Found" });
});

server.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
  });