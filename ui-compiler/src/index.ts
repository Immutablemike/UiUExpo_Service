#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { paths } from "./config.js";
import { build } from "./generator.js";

const args = process.argv.slice(2);

if (args[0] === "create") {
  const name = args[1];
  if (!name) {
    console.error("Screen name required: ui-compiler create ScreenName");
    process.exit(1);
  }

  const filePath = path.resolve(paths.schemasDir, `${name}.screen.yaml`);

  if (fs.existsSync(filePath)) {
    console.error(`Schema already exists: ${filePath}`);
    process.exit(1);
  }

  const template = `screen: ${name}
routeName: ${name}
options:
  useSafeArea: true
layout:
  type: VStack
  children:
    - type: Text
      props:
        text: "${name} Screen"
        className: "text-2xl font-bold"
`;

  fs.mkdirSync(paths.schemasDir, { recursive: true });
  fs.writeFileSync(filePath, template, "utf8");
  console.log(`✅ Created ${filePath}`);
  process.exit(0);
}

build();
console.log("✅ UI generated successfully.");
