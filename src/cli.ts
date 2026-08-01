#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import { generateTypes, type JsonValue } from "./generator.js";

const usage = `Usage: json-to-ts <input.json> [output.ts] [--name RootName]\n\nExamples:\n  json-to-ts data.json types.ts --name ApiResponse\n  cat data.json | json-to-ts --name User`;
const args = process.argv.slice(2);
const nameIndex = args.indexOf("--name");
const rootName = nameIndex >= 0 ? args[nameIndex + 1] : undefined;
if (nameIndex >= 0 && !rootName) throw new Error("--name requires a value");
const paths =
  nameIndex >= 0
    ? args.filter((_, index) => index !== nameIndex && index !== nameIndex + 1)
    : args;
async function main(): Promise<void> {
  console.log("Arguments:", process.argv);
  console.log("paths:", paths);
  console.log("Reading file...");
  const source = paths[0]
    ? await readFile(paths[0], "utf8")
    : await readStdin();

  console.log("File read!");
  console.log(source);

  console.log("Parsing JSON...");
  const json = JSON.parse(source) as JsonValue;

  console.log("JSON parsed!");

  console.log("Generating...");
  const result = generateTypes(json, { rootName });

  console.log("Generated!");

  if (paths[1]) {
    await writeFile(paths[1], result);
  } else {
    console.log(result);
  }

  console.log("Finished.");
}

async function readStdin(): Promise<string> {
  let result = "";
  for await (const chunk of process.stdin) result += chunk;
  return result;
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
});
