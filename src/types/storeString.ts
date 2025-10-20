import { stringAnalyzer } from "../utils/stringAnalyzer";

export interface IStoredString {
  id: string;
  value: string;
  properties: ReturnType<typeof stringAnalyzer>;
  created_at: string;
}
