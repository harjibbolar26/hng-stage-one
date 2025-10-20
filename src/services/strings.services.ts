import { IStoredString } from "../types/storeString";
import { stringAnalyzer } from "../utils/stringAnalyzer";

const stringDB = new Map<string, IStoredString>();

export const createString = (value: string): IStoredString | "EXISTS" => {
  const { sha256_hash } = stringAnalyzer(value);
  if (stringDB.has(sha256_hash)) return "EXISTS";

  const newRecord: IStoredString = {
    id: sha256_hash,
    value,
    properties: stringAnalyzer(value),
    created_at: new Date().toISOString(),
  };

  stringDB.set(sha256_hash, newRecord);
  return newRecord;
};

export const getString = (value: string): IStoredString | null => {
  const hash = stringAnalyzer(value).sha256_hash;
  return stringDB.get(hash) || null;
};

export const getAllStrings = (): IStoredString[] => {
  return Array.from(stringDB.values());
};

export const deleteString = (value: string): boolean => {
  const hash = stringAnalyzer(value).sha256_hash;
  return stringDB.delete(hash);
};
