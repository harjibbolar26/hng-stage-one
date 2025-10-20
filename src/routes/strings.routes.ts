import express from "express";
import {
  deleteStringAnalysis,
  getAllStringsAnalysis,
  getSingleStringAnalysis,
  getStringAnalysis,
} from "../controllers/strings.contoller";
import { getStringByNaturalLanguage } from "../controllers/naturalLanguage.controller";

const router = express.Router();

router.post("/", getStringAnalysis);
router.get("/:string_value", getSingleStringAnalysis);
router.delete("/:string_value", deleteStringAnalysis);
router.get("/", getAllStringsAnalysis);

export default router;
