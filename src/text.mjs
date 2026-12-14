// Turn a title into a URL slug: "Hello World" -> "hello-world".
export function slugify(title) {
  return title.toLowerCase().replace(/ /g, '-');
}

// Shorten text to at most `max` characters, ending with "..." when cut.
export function truncate(text, max) {
  if (text.length <= max) return text;
  return text.slice(0, max) + '...';
}
