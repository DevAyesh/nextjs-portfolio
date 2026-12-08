import fs from "node:fs";
import path from "node:path";

export const RESUME_PDF_PATH = "/resume.pdf";

/**
 * Checks whether a real PDF resume exists under public/ so direct PDF
 * download links are rendered only when the file will not 404.
 */
export function hasResumePdf(): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
}
