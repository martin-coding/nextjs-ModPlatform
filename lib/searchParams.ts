import {
  parseAsString,
  parseAsStringLiteral,
  parseAsInteger,
  parseAsArrayOf,
  createLoader,
} from "nuqs/server"

export const gameSearchParams = {
  query: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  sort: parseAsString.withDefault("mods"),
}

export const loadGameSearchParams = createLoader(gameSearchParams)

export const modSearchParams = {
  query: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  sort: parseAsString.withDefault("likes"),
  dir: parseAsStringLiteral(["asc", "desc"]).withDefault("desc"),
  category: parseAsArrayOf(parseAsString).withDefault([]),
  tag: parseAsArrayOf(parseAsString).withDefault([]),
  excludedTag: parseAsArrayOf(parseAsString).withDefault([]),
  timeRange: parseAsString.withDefault("all"),
}

export const loadModSearchParams = createLoader(modSearchParams)
