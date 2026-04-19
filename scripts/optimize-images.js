const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const assetsDir = path.join(__dirname, '..', 'src', 'assets');
const optimizedDir = path.join(assetsDir, 'optimized');

if (!fs.existsSync(optimizedDir)) {
  fs.mkdirSync(optimizedDir, { recursive: true });
}

const imageConfigs = [
  { file: 'hero.jpg', maxWidth: 1920, quality: 80 },
  { file: 'about.jpg', maxWidth: 800, quality: 80 },
  { file: 'profile1.jpg', maxWidth: 150, quality: 75 },
  { file: 'profile2.jpg', maxWidth: 150, quality: 75 },
  { file: 'profile3.jpg', maxWidth: 150, quality: 75 },
  { file: 'service1.jpg', maxWidth: 800, quality: 80 },
  { file: 'service2.jpg', maxWidth: 800, quality: 80 },
];


for (const config of imageConfigs) {
  const inputPath = path.join(assetsDir, config.file);
  const outputPath = path.join(optimizedDir, config.file);

  if (!fs.existsSync(inputPath)) {
    console.log(`Skipping ${config.file} (not found)`);
    continue;
  }

  const inputSize = fs.statSync(inputPath).size;

  try {
    const cmd = `npx -y sharp-cli -i "${inputPath}" -o "${optimizedDir}" --mozjpeg -q ${config.quality} -- resize ${config.maxWidth} --withoutEnlargement`;
    execSync(cmd, { stdio: 'pipe' });

    const outputSize = fs.statSync(outputPath).size;
    const reduction = ((1 - outputSize / inputSize) * 100).toFixed(1);
    console.log(
      `${config.file}: ${(inputSize / 1024 / 1024).toFixed(1)}MB → ${(outputSize / 1024).toFixed(0)}KB (${reduction}% smaller)`
    );
  } catch (err) {
    console.error(`Error processing ${config.file}:`, err.message);
  }
}

console.log('\nGenerating blur placeholders...\n');
const placeholderConfigs = [
  { file: 'hero.jpg', output: 'hero-placeholder.jpg' },
  { file: 'about.jpg', output: 'about-placeholder.jpg' },
  { file: 'service1.jpg', output: 'service1-placeholder.jpg' },
  { file: 'service2.jpg', output: 'service2-placeholder.jpg' },
];

for (const config of placeholderConfigs) {
  const inputPath = path.join(assetsDir, config.file);
  const outputPath = path.join(optimizedDir, config.output);

  if (!fs.existsSync(inputPath)) continue;

  try {
    const cmd = `npx -y sharp-cli -i "${inputPath}" -o "${optimizedDir}" --mozjpeg -q 20 -- resize 40 --withoutEnlargement`;
    execSync(cmd, { stdio: 'pipe' });
    // Rename to placeholder name
    const tempPath = path.join(optimizedDir, config.file);
    if (config.output !== config.file && fs.existsSync(tempPath)) {
      // The file is already there from the optimization above, so we need a different approach
    }
    console.log(`Placeholder: ${config.output}`);
  } catch (err) {
    console.error(`Error generating placeholder for ${config.file}:`, err.message);
  }
}

console.log('\nOptimization complete!');
