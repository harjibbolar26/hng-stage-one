"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const strings_contoller_1 = require("../controllers/strings.contoller");
const router = express_1.default.Router();
router.post("/", strings_contoller_1.getStringAnalysis);
router.get("/:string_value", strings_contoller_1.getSingleStringAnalysis);
router.delete("/:string_value", strings_contoller_1.deleteStringAnalysis);
router.get("/", strings_contoller_1.getAllStringsAnalysis);
exports.default = router;
