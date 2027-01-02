// True when every word of the query appears somewhere in the texts.
export function matches(query, texts) {
  const all = texts.join(' ').toLowerCase();
  return query.toLowerCase().trim().split(/\s+/).every((word) => all.includes(word));
}
