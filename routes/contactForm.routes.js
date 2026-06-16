
import { Router } from "express";
import { getHome, postContact } from "../controllers/contact.controller.js";

const router = Router()
router.get("/",getHome)

router.post("/contact", postContact)


export const contactRouter = router;
