/** Prefix a public/ path with the configured basePath (needed for GitHub Pages project sites). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
