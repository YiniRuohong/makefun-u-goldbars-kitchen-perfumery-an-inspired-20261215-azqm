import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import { ENTRY } from "./sentence.ts";

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
}

async function main(): Promise<void> {
  const text = ENTRY;
  validate(text);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${text}\n`, "utf8");
  console.log(text.length);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});