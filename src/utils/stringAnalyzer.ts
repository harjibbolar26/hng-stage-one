import crypto from "crypto";

export const stringAnalyzer = (value: string) => {
  const length = value.length;
  const trimmedValue = value.toLowerCase().replace(/\s+/g, "");
  const is_palindrome =
    trimmedValue === trimmedValue.split("").reverse().join("");
  const unique_characters = new Set(value).size;
  const word_count = value.trim() === "" ? 0 : value.trim().split(/\s+/).length;
  const sha256_hash = crypto.createHash("sha256").update(value).digest("hex");
  const character_frequency_map: Record<string, number> = {};
  for (const ch of value) {
    character_frequency_map[ch.toLowerCase()] = (character_frequency_map[ch.toLowerCase()] || 0) + 1;
  }

  return {
    length,
    is_palindrome,
    unique_characters,
    word_count,
    sha256_hash,
    character_frequency_map,
  };
};
