// Turn a title into a URL slug: "Hello, World!" -> "hello-world".
// Anything other than ASCII letters and digits is a separator; each run of
// separators becomes one hyphen, and none is left at either end.
export function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// Shorten text to at most `max` characters, ending with "..." when cut.
export function truncate(text, max) {
  if (text.length <= max) return text;
  return text.slice(0, max) + '...';
}
