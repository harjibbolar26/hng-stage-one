"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteString = exports.getAllStrings = exports.getString = exports.createString = void 0;
const stringAnalyzer_1 = require("../utils/stringAnalyzer");
const stringDB = new Map();
const createString = (value) => {
    const { sha256_hash } = (0, stringAnalyzer_1.stringAnalyzer)(value);
    if (stringDB.has(sha256_hash))
        return "EXISTS";
    const newRecord = {
        id: sha256_hash,
        value,
        properties: (0, stringAnalyzer_1.stringAnalyzer)(value),
        created_at: new Date().toISOString(),
    };
    stringDB.set(sha256_hash, newRecord);
    return newRecord;
};
exports.createString = createString;
const getString = (value) => {
    const hash = (0, stringAnalyzer_1.stringAnalyzer)(value).sha256_hash;
    return stringDB.get(hash) || null;
};
exports.getString = getString;
const getAllStrings = () => {
    return Array.from(stringDB.values());
};
exports.getAllStrings = getAllStrings;
const deleteString = (value) => {
    const hash = (0, stringAnalyzer_1.stringAnalyzer)(value).sha256_hash;
    return stringDB.delete(hash);
};
exports.deleteString = deleteString;
