import { Request, Response } from "express";
import { parseNaturalLanguage } from "../utils/pasreNaturalLanguage";
import { getAllStrings } from "../services/strings.services";

export const getStringByNaturalLanguage = (req: Request, res: Response) => {
  const q = req.query.query as string;

  if (!q) {
    return res.status(400).json({ error: "Missing 'query' parameter" });
  }

  let parsedFilters;
  try {
    parsedFilters = parseNaturalLanguage(q);
  } catch (e: any) {
    return res.status(400).json({ error: e.message });
  }

  let data = getAllStrings();

  if (parsedFilters.is_palindrome !== undefined)
    data = data.filter(
      (d) => d.properties.is_palindrome === parsedFilters.is_palindrome
    );

  if (parsedFilters.word_count !== undefined)
    data = data.filter(
      (d) => d.properties.word_count === parsedFilters.word_count
    );

  if (parsedFilters.min_word_count !== undefined)
    data = data.filter(
      (d) => d.properties.word_count >= parsedFilters.min_word_count
    );

  if (parsedFilters.max_word_count !== undefined)
    data = data.filter(
      (d) => d.properties.word_count <= parsedFilters.max_word_count
    );

  if (parsedFilters.min_length !== undefined)
    data = data.filter((d) => d.properties.length >= parsedFilters.min_length);

  if (parsedFilters.max_length !== undefined)
    data = data.filter((d) => d.properties.length <= parsedFilters.max_length);

  if (parsedFilters.contains_character !== undefined)
    data = data.filter((d) =>
      d.value
        .toLowerCase()
        .includes(parsedFilters.contains_character.toLowerCase())
    );

  res.status(200).json({
    data,
    count: data.length,
    interpreted_query: {
      original: q,
      parsed_filters: parsedFilters,
    },
  });
};