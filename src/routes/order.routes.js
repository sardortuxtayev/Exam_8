const express = require("express");
const { CREATE_ORDER, GET_MY_ORDERS, GET_ORDER_DETAILS } = require("../controller/order.controller");
const { authToken } = require("../guard/auth.guard"); 

const orderRouter = express.Router();
orderRouter.post("/create", authToken, CREATE_ORDER);
orderRouter.get("/my-orders", authToken, GET_MY_ORDERS);
orderRouter.get("/:id", authToken, GET_ORDER_DETAILS);
module.exports = orderRouter;