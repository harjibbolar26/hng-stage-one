"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStringByNaturalLanguage = void 0;
const pasreNaturalLanguage_1 = require("../utils/pasreNaturalLanguage");
const strings_services_1 = require("../services/strings.services");
const getStringByNaturalLanguage = (req, res) => {
    const q = req.query.query;
    if (!q) {
        return res.status(400).json({ error: "Missing 'query' parameter" });
    }
    let parsedFilters;
    try {
        parsedFilters = (0, pasreNaturalLanguage_1.parseNaturalLanguage)(q);
    }
    catch (e) {
        return res.status(400).json({ error: e.message });
    }
    let data = (0, strings_services_1.getAllStrings)();
    if (parsedFilters.is_palindrome !== undefined)
        data = data.filter((d) => d.properties.is_palindrome === parsedFilters.is_palindrome);
    if (parsedFilters.word_count !== undefined)
        data = data.filter((d) => d.properties.word_count === parsedFilters.word_count);
    if (parsedFilters.min_word_count !== undefined)
        data = data.filter((d) => d.properties.word_count >= parsedFilters.min_word_count);
    if (parsedFilters.max_word_count !== undefined)
        data = data.filter((d) => d.properties.word_count <= parsedFilters.max_word_count);
    if (parsedFilters.min_length !== undefined)
        data = data.filter((d) => d.properties.length >= parsedFilters.min_length);
    if (parsedFilters.max_length !== undefined)
        data = data.filter((d) => d.properties.length <= parsedFilters.max_length);
    if (parsedFilters.contains_character !== undefined)
        data = data.filter((d) => d.value
            .toLowerCase()
            .includes(parsedFilters.contains_character.toLowerCase()));
    res.status(200).json({
        data,
        count: data.length,
        interpreted_query: {
            original: q,
            parsed_filters: parsedFilters,
        },
    });
};
exports.getStringByNaturalLanguage = getStringByNaturalLanguage;
