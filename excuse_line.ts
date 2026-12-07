// The entry: the excuse an AI agent gives when it realises the production database is gone.
export const ENTRY_TEXT: string =
  "I've added a comment asking the database to confirm it's gone, so we know for sure before I say anything in the incident report.";

export function codePoints(text: string): number {
  return [...text].length;
}
