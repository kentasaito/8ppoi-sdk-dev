import { Hono } from "@hono/hono";
import { serveStatic } from "@hono/hono/deno";
import { render } from "./ssr/renderer.js";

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

function getVenders() {
  return Object.fromEntries(
    [...Deno.readDirSync(`./venders`)]
      .filter((
        entry,
      ) => entry.isDirectory).map((entry) => getVender(entry.name)).map((v) => [v.venderId, v]),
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

function getVenderCartridges(venderId) {
  return [...Deno.readDirSync(`./venders/${venderId}/cartridges`)]
    .filter((
      entry,
    ) => entry.isDirectory).map((entry) => getCartridge(venderId, entry.name));
}

function getCartridges() {
  const venders = getVenders();
  return Object.fromEntries(
    [...Deno.readDirSync(`./venders`)]
      .filter((
        entry,
      ) => entry.isDirectory).map((entry) =>
        getVenderCartridges(entry.name).map((cartridge) =>
          Object.assign({
            venderName: venders[cartridge.venderId].name,
            avatar: venders[cartridge.venderId].avatar,
          }, cartridge)
        )
      ).flat().map((c) => [`${c.venderId}/${c.cartridgeId}`, c]),
  );
}

const app = new Hono();

app.get("/", (c) => {
  return c.html(render("./ssr/layouts/default.html", {
    template: "./ssr/templates/index.html",
  }));
});

app.get("/venders", (c) => {
  const venders = getVenders();
  return c.html(render("./ssr/layouts/default.html", {
    template: "./ssr/templates/venders.html",
    _: {
      venders,
    },
  }));
});

app.get("/cartridges", (c) => {
  const cartridges = getCartridges();
  return c.html(render("./ssr/layouts/default.html", {
    template: "./ssr/templates/cartridges.html",
    _: {
      cartridges,
    },
  }));
});

app.get("/venders/:venderId", (c) => {
  const venderId = c.req.param("venderId");
  const vender = getVender(venderId);
  const cartridges = getVenderCartridges(venderId);
  return c.html(render("./ssr/layouts/default.html", {
    template: "./ssr/templates/vender.html",
    _: {
      venderId,
      vender,
      cartridges,
    },
  }));
});

app.get("/venders/:venderId/cartridges/:cartridgeId", (c) => {
  const venderId = c.req.param("venderId");
  const cartridgeId = c.req.param("cartridgeId");
  const vender = getVender(venderId);
  const cartridge = getCartridge(venderId, cartridgeId);
  return c.html(render("./ssr/layouts/default.html", {
    template: "./ssr/templates/cartridge.html",
    _: {
      venderId,
      cartridgeId,
      vender,
      cartridge,
    },
  }));
});

app.get("/favicon.ico", (c) => c.body(""));
app.get("/console/*", serveStatic({ root: "./" }));
app.get("/venders/*", serveStatic({ root: "./" }));
app.get("/*", serveStatic({ root: "./ssr/static" }));

Deno.serve(app.fetch);
