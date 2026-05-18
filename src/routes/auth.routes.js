const { Router } = require("express");
const { REGISTER, VERIFY, LOGIN } = require("../controller/auth.controller");

const authRouter = Router();
authRouter.post("/register",REGISTER);
authRouter.post("/verify",VERIFY);
authRouter.post("/login",LOGIN);
module.exports = authRouter;