function renderMap(path, _s, indent = 0, delimiter = "\n") {
  return _s.map((_) => render(path, _, indent)).join("\n" + delimiter + "  ".repeat(indent)).trim();
}

export function render(path, _, indent = 0) {
  let html = Deno.readTextFileSync(path).trim();
  let result;
  while (result = html.match(/\$\{([^}]*)\}/)) {
    try {
      html = html.replace(result[0], eval(result[1]));
    } catch (e) {
      let message = "Rendering ERROR:\n" +
        `${e.message}\n` +
        `file: ${path}\n`;
      console.log(message);
      return message;
    }
  }
  html = html.split("\n").join("\n" + "  ".repeat(indent));
  return html;
}
