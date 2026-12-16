const fs = require("node:fs");
const path = require("node:path");
const { imageSize } = require("image-size");

const directory = path.join(__dirname, "../public/ProjectPageImage");
const dimensions = {};

for (const file of fs.readdirSync(directory, { recursive: true }).sort()) {
  if (!/\.(png|jpe?g|gif|webp|avif|svg)$/i.test(file)) continue;
  const { width, height, orientation } = imageSize(
    fs.readFileSync(path.join(directory, file))
  );
  // EXIF orientations 5–8 swap the displayed axes.
  dimensions[file.split(path.sep).join("/")] =
    orientation >= 5 && orientation <= 8
      ? { width: height, height: width }
      : { width, height };
}

fs.writeFileSync(
  path.join(__dirname, "../src/imageDimensions.json"),
  JSON.stringify(dimensions, null, 2) + "\n"
);
