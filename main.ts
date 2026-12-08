import * as fs from "fs";
import * as path from "path";

const TEXT = "Every Friday he asks what I would do if I were him, and every Monday he does the opposite.";
const NEWLINE = String.fromCharCode(10);

if (TEXT.length < 1 || TEXT.length > 280) {
  throw new Error("entry text length out of range");
}

if (TEXT.trim().length < 1) {
  throw new Error("entry text is only whitespace");
}

const botDir = process.env.MAKEFUN_BOT_DIR as string;
const outputDirRaw = process.env.MAKEFUN_OUTPUT_DIR as string;
const outputDir = path.isAbsolute(outputDirRaw) ? outputDirRaw : path.join(botDir, outputDirRaw);

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), TEXT + NEWLINE, "utf8");
process.stdout.write(TEXT + NEWLINE);
