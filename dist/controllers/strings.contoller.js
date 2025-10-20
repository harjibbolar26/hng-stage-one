"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllStringsAnalysis = exports.deleteStringAnalysis = exports.getSingleStringAnalysis = exports.getStringAnalysis = void 0;
const strings_services_1 = require("../services/strings.services");
const getStringAnalysis = (req, res) => {
    const { value } = req.body;
    if (typeof value !== "string") {
        return res.status(422).json({
            success: false,
            message: `Invalid input. ${value} is not a string`,
        });
    }
    const data = (0, strings_services_1.createString)(value);
    if (data === "EXISTS") {
        return res.status(409).json({
            success: false,
            message: "String analysis already exists",
        });
    }
    return res.status(201).json({
        // success: true,
        // message: "String analysis created successfully",
        data,
    });
};
exports.getStringAnalysis = getStringAnalysis;
const getSingleStringAnalysis = (req, res) => {
    const { string_value } = req.params;
    if (typeof string_value !== "string") {
        return res.status(422).json({
            success: false,
            message: `Invalid input. ${string_value} is not a string`,
        });
    }
    const record = (0, strings_services_1.getString)(string_value);
    if (!record) {
        return res.status(404).json({
            success: false,
            message: "String analysis does not exist",
        });
    }
    return res.status(200).json({ record });
};
exports.getSingleStringAnalysis = getSingleStringAnalysis;
const deleteStringAnalysis = (req, res) => {
    const { string_value } = req.params;
    if (typeof string_value !== "string") {
        return res.status(422).json({
            success: false,
            message: `Invalid input. ${string_value} is not a string`,
        });
    }
    const isDeleted = (0, strings_services_1.deleteString)(string_value);
    if (!isDeleted) {
        return res.status(404).json({
            success: false,
            message: "String analysis does not exist for deletion",
        });
    }
    res.status(204).send();
};
exports.deleteStringAnalysis = deleteStringAnalysis;
const getAllStringsAnalysis = (req, res) => {
    let data = (0, strings_services_1.getAllStrings)();
    const { is_palindrome, min_length, max_length, word_count, contains_character, } = req.query;
    if (is_palindrome !== undefined &&
        is_palindrome !== "true" &&
        is_palindrome !== "false") {
        return res.status(400).json({
            success: false,
            message: "is_palindrome must be 'true' or 'false'",
        });
    }
    if (is_palindrome !== undefined) {
        const palindromeBool = is_palindrome === "true";
        data = data.filter((record) => record.properties.is_palindrome === palindromeBool);
    }
    if (min_length !== undefined) {
        data = data.filter((dat) => dat.properties.length >= Number(min_length));
    }
    if (max_length !== undefined) {
        data = data.filter((dat) => dat.properties.length <= Number(max_length));
    }
    if (word_count !== undefined) {
        data = data.filter((dat) => dat.properties.word_count === Number(word_count));
    }
    if (contains_character !== undefined) {
        data = data.filter((dat) => dat.properties.character_frequency_map.hasOwnProperty(contains_character));
    }
    res.status(200).json({
        data,
        count: data.length,
        filters_applied: req.query,
    });
};
exports.getAllStringsAnalysis = getAllStringsAnalysis;
