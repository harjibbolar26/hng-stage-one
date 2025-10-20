import express from "express";
import { getStringByNaturalLanguage } from "../controllers/naturalLanguage.controller";

const router = express.Router();

router.get("/filter-by-natural-language", getStringByNaturalLanguage);

export default router;
