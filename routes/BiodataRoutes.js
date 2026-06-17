import express from 'express'
const router = express.Router()

import {indexPage, aboutPage, contactPage, biodataPage, newBiodata, editDataPage, updatedDataPage, deletData} from '../controllers/BiodataController.js'

router.get("/",indexPage)
router.get("/about" ,aboutPage)
router.get("/contact", contactPage)
router.get("/biodatas", biodataPage)
router.get("/editData/:id", editDataPage)
router.post("/editData/:id", updatedDataPage)
router.post("/create", newBiodata)
router.post("/delete/:id", deletData)


export default router