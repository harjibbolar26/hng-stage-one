import express from "express";
import {
  deleteStringAnalysis,
  getAllStringsAnalysis,
  getSingleStringAnalysis,
  getStringAnalysis,
} from "../controllers/strings.contoller";

const router = express.Router();

router.post("/", getStringAnalysis);
router.get("/:string_value", getSingleStringAnalysis);
router.delete("/:string_value", deleteStringAnalysis);
router.get("/", getAllStringsAnalysis);

export default router;
