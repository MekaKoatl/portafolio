import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

const handler = makeRouteHandler({ config });

/** Responde 404 fuera de `npm run dev`, mientras el panel esté en modo local. */
function notFound() {
  return new Response("Not Found", { status: 404 });
}

const isDev = process.env.NODE_ENV === "development";

/** API que usa el panel para leer y guardar el contenido. */
export const GET = isDev ? handler.GET : notFound;
export const POST = isDev ? handler.POST : notFound;