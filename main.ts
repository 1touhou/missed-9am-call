import { mkdirSync, writeFileSync } from "node:fs";

const line = "I joined at 8:59, said \"can you hear me?\" to an empty room for six minutes, then realized it was last week's link.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
