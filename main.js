import { Hono } from "@hono/hono";
import { serveStatic } from "@hono/hono/deno";
import { Prerender } from "./Prerender.js";

const app = new Hono();

app.get("/venders/:venderId/cartridges/:cartridgeId", (c) => {
  const venderId = c.req.param("venderId");
  const cartridgeId = c.req.param("cartridgeId");
  return c.html(Prerender.getCartridgeHTML(venderId, cartridgeId));
});

app.get("/", (c) => c.redirect("/static/venders/8ppoiOfficial/cartridges/InvaderX.html"));
app.get("/favicon.ico", (c) => c.body(""));
app.get("/*", serveStatic({ root: "./" }));

Deno.serve(app.fetch);
