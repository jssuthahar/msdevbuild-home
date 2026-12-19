/** The browser build ships without its own types; src/lib/cv-read.ts uses two members of it. */
declare module 'pdfjs-dist/legacy/build/pdf.min.mjs' {
  export const GlobalWorkerOptions: { workerSrc: string };
  export function getDocument(o: { data: Uint8Array }): any;
}
