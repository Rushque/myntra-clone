// replace-webp.js
import fs from "fs";
import path from "path";

const rootDir = "./";

function replaceWebp(dir) {
  fs.readdirSync(dir).forEach((file) => {
    const filepath = path.join(dir, file);
    const stat = fs.statSync(filepath);

    if (stat.isDirectory()) {
      replaceWebp(filepath);
    } else if (/\.(js|jsx|ts|tsx|json|html|css)$/.test(file)) {
      let content = fs.readFileSync(filepath, "utf8");
      if (content.includes(".png")) {
        const updated = content.replace(/\.png/g, ".png");
        fs.writeFileSync(filepath, updated, "utf8");
        console.log(`✅ Updated references in ${filepath}`);
      }
    }
  });
}

replaceWebp(rootDir);
