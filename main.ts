import { mkdirSync, writeFileSync } from "node:fs";

const joke = "My Wi-Fi password is so long, the router forgot it first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
