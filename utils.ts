import type { AcceptableFiles } from "./types";

const toArray = (value?: AcceptableFiles): string[] => {
  if (!value) return [];
  return Array.isArray(value) ? value : value.split(",");
};

export const normalizeAcceptableFiles = (value?: AcceptableFiles) =>
  toArray(value)
    .map((entry) => entry.trim())
    .filter(Boolean);

export const buildAcceptAttribute = (value?: AcceptableFiles) =>
  normalizeAcceptableFiles(value).join(",");

export const parseAllowedFileRules = (value?: AcceptableFiles) => {
  const tokens = normalizeAcceptableFiles(value);
  const allowedExtensions = tokens
    .filter((token) => token.startsWith("."))
    .map((token) => token.toLowerCase());
  const allowedMimeTypes = tokens.filter((token) => token.includes("/"));

  return {
    allowedExtensions: allowedExtensions.length ? allowedExtensions : undefined,
    allowedMimeTypes: allowedMimeTypes.length ? allowedMimeTypes : undefined,
  };
};
