function renderMap(path, _s, indent = 0) {
  return _s.map((_) => render(path, _, indent)).join("\n" + "  ".repeat(indent)).trim();
}

export function render(path, _, indent = 0) {
  let html = Deno.readTextFileSync(path).trim();
  let result;
  while (result = html.match(/\$\{([^}]*)\}/)) {
    html = html.replace(result[0], eval(result[1]));
  }
  html = html.split("\n").join("\n" + "  ".repeat(indent));
  return html;
}
