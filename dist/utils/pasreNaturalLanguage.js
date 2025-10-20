"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseNaturalLanguage = void 0;
const compromise_1 = __importDefault(require("compromise"));
const parseNaturalLanguage = (query) => {
    const lower = query.toLowerCase().trim();
    const doc = (0, compromise_1.default)(lower);
    const filters = {};
    // --- Palindrome-related phrases ---
    if (doc.has("palindromic") || doc.has("palindrome")) {
        filters.is_palindrome = true;
    }
    // --- Word count patterns ---
    if (doc.has("single word") || doc.has("one word"))
        filters.word_count = 1;
    if (doc.has("two words") || doc.has("double word"))
        filters.word_count = 2;
    if (doc.has("three words"))
        filters.word_count = 3;
    // --- Length phrases ---
    const rawNum = doc.numbers().get(0);
    let num;
    if (typeof rawNum === "number") {
        num = rawNum;
    }
    else if (Array.isArray(rawNum) && typeof rawNum[0] === "number") {
        num = rawNum[0];
    }
    else if (rawNum && typeof rawNum.number === "number") {
        num = rawNum.number;
    }
    else if (typeof rawNum === "string" && /^\d+$/.test(rawNum)) {
        num = parseInt(rawNum, 10);
    }
    if (num !== undefined) {
        // CHECK "NOT MORE THAN" FIRST (before checking "more than")
        if (lower.includes("no more than") ||
            lower.includes("not more than")) {
            if (lower.includes("word")) {
                filters.max_word_count = num;
            }
            else {
                filters.max_length = num;
            }
        }
        else if (lower.includes("longer than")) {
            filters.min_length = num + 1;
        }
        else if (lower.includes("shorter than")) {
            filters.max_length = num - 1;
        }
        else if (lower.includes("exactly")) {
            filters.min_length = num;
            filters.max_length = num;
        }
        else if (lower.includes("less than")) {
            if (lower.includes("word")) {
                filters.max_word_count = num - 1;
            }
            else {
                filters.max_length = num - 1;
            }
        }
        else if (lower.includes("at least") || lower.includes("more than")) {
            if (lower.includes("word")) {
                filters.min_word_count = num;
            }
            else {
                filters.min_length = num;
            }
        }
    }
    // --- Character containment ---
    const letterMatch = lower.match(/letter (\w)/);
    if (letterMatch) {
        filters.contains_character = letterMatch[1];
    }
    // --- First vowel heuristic ---
    if (lower.includes("first vowel")) {
        filters.contains_character = "a";
    }
    // --- Sanity check ---
    if (Object.keys(filters).length === 0) {
        throw new Error("Unable to parse query");
    }
    return filters;
};
exports.parseNaturalLanguage = parseNaturalLanguage;
