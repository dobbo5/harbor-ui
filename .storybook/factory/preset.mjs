// @factory/storybook-addon 0.4.0+99766b50, vendored by Factory: its setup replaces this folder.
import { fileURLToPath } from "node:url";

/** Storybook preset: the Factory relay, and the origins it answers (`origins.mjs`). */
export const previewAnnotations = (entry = []) => [
  ...entry,
  fileURLToPath(new URL("./preview.mjs", import.meta.url)),
  fileURLToPath(new URL("./origins.mjs", import.meta.url)),
];
