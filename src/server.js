require("dotenv").config();
const express = require("express");
const { dbConnection } = require("./lib/db.service");
const mainRouter = require("./routes/main.routes");
const cookieParser = require("cookie-parser");
const logger = require("./lib/winston.service");

dbConnection().catch(()=>process.exit(1));

const app = express();

app.use(express.json());

app.use(cookieParser());

app.use("/api",mainRouter);

app.use("/uploads", express.static("uploads"));

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{logger.info("Server 4000-portda muvaffaqiyatli ishga tushdi!")});
