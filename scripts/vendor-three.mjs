import { copyFile, mkdir } from "node:fs/promises";

const files = ["three.module.min.js", "three.core.min.js"];
const vendorDirectory = "portfolio/static/portfolio/vendor";

await mkdir(vendorDirectory, { recursive: true });
for (const filename of files) {
  const source = `node_modules/three/build/${filename}`;
  const destination = `${vendorDirectory}/${filename}`;
  await copyFile(source, destination);
  console.log(`Vendored ${source} -> ${destination}`);
}
