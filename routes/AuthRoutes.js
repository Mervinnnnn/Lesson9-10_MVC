import express from 'express'
const router = express.Router()

import { loginPage, registerPage, registerUser, loginUser, logOutUser, userDashbaord} from '../controllers/AuthController.js'
import { isAuthenticated } from '../middlewares/authMiddleware.js'

router.get("/register", registerPage)
router.post("/register", registerUser)
router.get("/login", loginPage)
router.post("/login", loginUser)


//protect link pake auth, supaya gabisa akses tanpa login
router.get("/dashboard", isAuthenticated, userDashbaord)

export default router