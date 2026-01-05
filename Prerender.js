export class Prerender {
  static getCartridge(venderId, cartridgeId) {
    return Object.assign(
      { venderId, cartridgeId },
      JSON.parse(
        Deno.readTextFileSync(
          `./venders/${venderId}/cartridges/${cartridgeId}/meta.json`,
        ),
      ),
    );
  }

  static getCartridgeHTML(venderId, cartridgeId) {
    const cartridge = this.getCartridge(venderId, cartridgeId);
    return `<!doctype html>\n` +
        `<style>\n` +
        `  @font-face {\n` +
        `    font-family: "WebFont";\n` +
        `    src: url("/console/${cartridge.consoleVersion}/WebFont");\n` +
        `  }\n` +
        `</style>\n` +
        Deno.readTextFileSync(
          `./console/${cartridge.consoleVersion}/console/ui.html`,
        ) +
        `<script type="module">\n` +
        `  import { Cartridge } from "/venders/${venderId}/cartridges/${cartridgeId}/Cartridge.js";\n` +
        `  import { Console } from "/console/${cartridge.consoleVersion}/Console.js";\n` +
        `  new Console(document.getElementById("console"), Cartridge);\n` +
        `</script>\n`
    ;
  }
}

