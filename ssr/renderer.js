import { dirname } from "https://deno.land/std/path/mod.ts";

export function renderMap(path, _s, indent = 0, delimiter = "\n") {
  return _s.map((_) => render(path, _, indent)).join("\n" + delimiter + "  ".repeat(indent)).trim();
}

export function render(path, _, indent = 0) {
  const DIRNAME = dirname(path);
  let html = Deno.readTextFileSync(path).trim();
  while (true) {
    const result = html.match(/\$\{([^}]*)\}/);
    if (!result) break;
    try {
      html = html.replace(result[0], eval(result[1]));
    } catch (e) {
      const message = "Rendering ERROR:\n" +
        `${e.message}\n` +
        `file: ${path}\n`;
      console.log(message);
      return message;
    }
  }
  html = html.split("\n").join("\n" + "  ".repeat(indent));
  return html;
}
