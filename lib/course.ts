import { readFile } from "node:fs/promises";
import path from "node:path";
import { extractToc, previewMarkdown } from "./markdown";

const coursePath = path.join(process.cwd(), "content", "qr-crash-course.md");

export async function getCourseMarkdown() {
  return readFile(coursePath, "utf8");
}

export async function getCoursePreviewMarkdown() {
  const markdown = await getCourseMarkdown();
  return previewMarkdown(markdown, 4);
}

export async function getCourseToc() {
  const markdown = await getCourseMarkdown();
  return extractToc(markdown, 3);
}
