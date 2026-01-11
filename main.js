import { Hono } from "@hono/hono";
import { serveStatic } from "@hono/hono/deno";
import { render } from "./runtime/render.js";

function getVender(venderId) {
  return Object.assign(
    { venderId },
    JSON.parse(
      Deno.readTextFileSync(
        `./venders/${venderId}/meta.json`,
      ),
    ),
  );
}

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

function getCartridges(venderId) {
  return [...Deno.readDirSync(`./venders/${venderId}/cartridges`)]
    .filter((
      entry,
    ) => entry.isDirectory).map((entry) =>
      getCartridge(venderId, entry.name)
    );
}

const app = new Hono();

app.get("/venders/:venderId/cartridges/:cartridgeId", (c) => {
  const venderId = c.req.param("venderId");
  const cartridgeId = c.req.param("cartridgeId");
  const vender = getVender(venderId);
  const cartridge = getCartridge(venderId, cartridgeId);
  return c.html(render("./runtime/layouts/default.html", {
    template: "./runtime/templates/cartridge.html",
    _: {
      venderId,
      cartridgeId,
      vender,
      cartridge,
    }
  }));
});

app.get("/venders/:venderId", (c) => {
  const venderId = c.req.param("venderId");
  const vender = getVender(venderId);
  const cartridges = getCartridges(venderId);
  return c.html(render("./runtime/layouts/default.html", {
    template: "./runtime/templates/vender.html",
    _: {
      venderId,
      vender,
      cartridges,
    }
  }));
});

app.get("/", (c) => {
  return c.html(render("./runtime/layouts/default.html", {
    template: "./runtime/templates/index.html",
  }));
});

app.get("/", (c) => c.redirect("/venders/8ppoiOfficial/cartridges/InvaderX"));
app.get("/favicon.ico", (c) => c.body(""));
app.get("/console/*", serveStatic({ root: "./" }));
app.get("/venders/*", serveStatic({ root: "./" }));
app.get("/*", serveStatic({ root: "./runtime/static" }));

Deno.serve(app.fetch);
