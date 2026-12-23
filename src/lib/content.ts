import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";

/**
 * Lector del contenido de Keystatic. Se usa en componentes de servidor:
 * `await reader.singletons.perfil.readOrThrow()`.
 */
export const reader = createReader(process.cwd(), config);
