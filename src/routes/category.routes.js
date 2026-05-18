const express = require("express");
const { CREATE_CATEGORY } = require("../controller/category.controller");
const { authToken, checkAdmin } = require("../guard/auth.guard"); 

const categoryrRuter = express.Router();
categoryrRuter.post("/create", authToken, checkAdmin, CREATE_CATEGORY);

module.exports = categoryrRuter;