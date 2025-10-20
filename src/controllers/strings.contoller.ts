import { Request, Response } from "express";
import {
  createString,
  deleteString,
  getAllStrings,
  getString,
} from "../services/strings.services";

export const getStringAnalysis = (req: Request, res: Response) => {
  const { value } = req.body;
  if (typeof value !== "string") {
    return res.status(422).json({
      success: false,
      message: `Invalid input. ${value} is not a string`,
    });
  }

  const data = createString(value);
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

export const getSingleStringAnalysis = (req: Request, res: Response) => {
  const { string_value } = req.params;
  if (typeof string_value !== "string") {
    return res.status(422).json({
      success: false,
      message: `Invalid input. ${string_value} is not a string`,
    });
  }

  const record = getString(string_value);
  if (!record) {
    return res.status(404).json({
      success: false,
      message: "String analysis does not exist",
    });
  }
  return res.status(200).json({ record });
};

export const deleteStringAnalysis = (req: Request, res: Response) => {
  const { string_value } = req.params;
  if (typeof string_value !== "string") {
    return res.status(422).json({
      success: false,
      message: `Invalid input. ${string_value} is not a string`,
    });
  }

  const isDeleted = deleteString(string_value);
  if (!isDeleted) {
    return res.status(404).json({
      success: false,
      message: "String analysis does not exist for deletion",
    });
  }
  res.status(204).send();
};

export const getAllStringsAnalysis = (req: Request, res: Response) => {
  let data = getAllStrings();

  const {
    is_palindrome,
    min_length,
    max_length,
    word_count,
    contains_character,
  } = req.query as {
    is_palindrome?: string;
    min_length?: string;
    max_length?: string;
    word_count?: string;
    contains_character?: string;
  };

  if (
    is_palindrome !== undefined &&
    is_palindrome !== "true" &&
    is_palindrome !== "false"
  ) {
    return res.status(400).json({
      success: false,
      message: "is_palindrome must be 'true' or 'false'",
    });
  }

  if (is_palindrome !== undefined) {
    const palindromeBool = is_palindrome === "true";
    data = data.filter(
      (record) => record.properties.is_palindrome === palindromeBool
    );
  }

  if (min_length !== undefined) {
    data = data.filter((dat) => dat.properties.length >= Number(min_length));
  }
  if (max_length !== undefined) {
    data = data.filter((dat) => dat.properties.length <= Number(max_length));
  }
  if (word_count !== undefined) {
    data = data.filter(
      (dat) => dat.properties.word_count === Number(word_count)
    );
  }
  if (contains_character !== undefined) {
    data = data.filter((dat) =>
      dat.properties.character_frequency_map.hasOwnProperty(contains_character)
    );
  }

  res.status(200).json({
    data,
    count: data.length,
    filters_applied: req.query,
  });
};
