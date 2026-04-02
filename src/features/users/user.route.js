import express from "express";

import * as userCntrl from "./user.controller.js";

const router = express.Router();

router.post("/signup", userCntrl.signupUser);
router.post("/signin", userCntrl.loginUser);
router.get("/logout", userCntrl.logoutUser);
router.get("/AllUsers", userCntrl.getAllUsers);

export default router;
