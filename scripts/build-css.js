const fs = require('fs');
const path = require('path');
const { compile } = require('@tailwindcss/node');
const { Scanner } = require('@tailwindcss/oxide');

async function buildCss() {
  const startTime = Date.now();
  console.log('[build-css] Scanning files in src/ for Tailwind classes...');
  
  const srcDir = path.resolve(__dirname, '../src');
  const scanner = new Scanner({
    sources: [
      {
        base: srcDir,
        pattern: '**/*.{js,jsx,ts,tsx,html,css,json}',
        negated: false,
      },
    ],
  });

  const candidates = scanner.scan();
  console.log(`[build-css] Found ${candidates.length} unique candidates.`);

  const inputPath = path.resolve(__dirname, '../src/app/globals.input.css');
  const outputPath = path.resolve(__dirname, '../src/app/globals.css');

  if (!fs.existsSync(inputPath)) {
    console.error(`[build-css] Error: ${inputPath} not found!`);
    process.exit(1);
  }

  const inputCss = fs.readFileSync(inputPath, 'utf8');

  console.log('[build-css] Compiling Tailwind CSS...');
  const compiled = await compile(inputCss, {
    base: path.dirname(inputPath),
    from: inputPath,
    onDependency: () => {},
  });

  const outputCss = compiled.build(candidates);

  fs.writeFileSync(outputPath, outputCss, 'utf8');
  console.log(
    `[build-css] Successfully built globals.css (${(outputCss.length / 1024).toFixed(1)} KB) in ${Date.now() - startTime}ms`
  );
}

buildCss().catch((err) => {
  console.error('[build-css] Compilation failed:', err);
  process.exit(1);
});
