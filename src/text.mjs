// Turn a title into a URL slug: "Hello World" -> "hello-world".
export function slugify(title) {
  return title.toLowerCase().replace(/ /g, '-');
}

// Shorten text to at most `max` characters, ending with "..." when cut.
export function truncate(text, max) {
  if (text.length <= max) return text;
  if (max < 3) return text.slice(0, max);
  return text.slice(0, max - 3) + '...';
}

// Count the words in a text; words are separated by any run of whitespace.
export function wordCount(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}
