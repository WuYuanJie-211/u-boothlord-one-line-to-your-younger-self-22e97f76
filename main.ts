import * as fs from "fs";

const line =
  "Don't propose in 2019 \u2014 the $4,800 ring buys a divorce, the house on Maple Street, and a dog who picks her side.";

// Gate check: the bounty allows one line, up to 200 characters, nothing else.
if (!line || line.length > 200 || line.includes("\n")) {
  throw new Error(`invalid entry line: length=${line.length}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
fs.chmodSync("/output/entry.txt", 0o644);
