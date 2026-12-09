import { mkdirSync, writeFileSync } from "node:fs";

const joke = "Our Wi-Fi password is so secret, even the router has to peek at the sticky note under itself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
