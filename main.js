import { Hono } from "@hono/hono";
import { serveStatic } from "@hono/hono/deno";

function getCartridge(venderId, cartridgeId) {
  return Object.assign(
    { venderId, cartridgeId },
    JSON.parse(
      Deno.readTextFileSync(
        `./venders/${venderId}/cartridges/${cartridgeId}/meta.json`,
      ),
    ),
  );
}

function getCartridgeHTML(venderId, cartridgeId) {
  const cartridge = getCartridge(venderId, cartridgeId);
  return `<!doctype html>\n` +
    `<meta name="viewport" content="width=320,user-scalable=no">\n` +
    `<!--\n` +
    `<link rel="stylesheet" href="/style.css">\n` +
    `<style>\n` +
    `  @font-face {\n` +
    `    font-family: "style";\n` +
    `    src: url("../MPLUS1Code-VariableFont_wght.ttf") format("truetype");\n` +
    `  }\n` +
    `\n` +
    `  html {\n` +
    `    font-size: 4px;\n` +
    `  }\n` +
    `\n` +
    `  * {\n` +
    `    font-family: "style";\n` +
    `  }\n` +
    `  #container {\n` +
    `    width: 320rem;\n` +
    `    min-height: 240rem;\n` +
    `    padding-bottom: 24rem;\n` +
    `    background-image: url(./bg.svg);\n` +
    `    background-size: 16rem 24rem;\n` +
    `    .indent {\n` +
    `      margin-left: 8rem;\n` +
    `    }\n` +
    `  }\n` +
    `</style>\n` +
    `-->\n` +
    `<style>\n` +
    `  @font-face {\n` +
    `    font-family: "WebFont";\n` +
    `    src: url("/console/${cartridge.consoleVersion}/WebFont");\n` +
    `  }\n` +
    `  body {\n` +
    `    margin: 0;\n` +
    `  }\n` +
    `</style>\n` +
    `<script>\n` +
    `  const font = new FontFace("WebFont", "url(/console/${cartridge.consoleVersion}/WebFont)");\n` +
    `  font.load().then(f => {\n` +
    `    document.fonts.add(f);\n` +
    `  });\n` +
    `</script>\n` +
    `8ppoi\n` +
    Deno.readTextFileSync(
      `./console/${cartridge.consoleVersion}/console/ui.html`,
    ) +
    `<script type="module">\n` +
    `  import { Cartridge } from "/venders/${venderId}/cartridges/${cartridgeId}/Cartridge.js";\n` +
    `  import { Console } from "/console/${cartridge.consoleVersion}/Console.js";\n` +
    `  new Console(Cartridge);\n` +
    `</script>\n`;
}

const app = new Hono();

app.get("/venders/:venderId/cartridges/:cartridgeId/", (c) => {
  const venderId = c.req.param("venderId");
  const cartridgeId = c.req.param("cartridgeId");
  return c.html(getCartridgeHTML(venderId, cartridgeId));
});

app.get("/", (c) => c.redirect("/venders/8ppoiOfficial/cartridges/InvaderX/"));
app.get("/favicon.ico", (c) => c.body(""));
app.get("/console/*", serveStatic({ root: "./" }));
app.get("/venders/*", serveStatic({ root: "./" }));
app.get("/*", serveStatic({ root: "./static" }));

Deno.serve(app.fetch);
