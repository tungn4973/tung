const ts = require('typescript');
const cwd = process.cwd();
const configPath = ts.findConfigFile(cwd, ts.sys.fileExists, 'tsconfig.json');
const configFile = ts.readConfigFile(configPath, ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, cwd);
const host = ts.createCompilerHost(parsed.options);
const sourceFile = ts.sys.resolvePath('src/components/VideoCard.tsx');
const result = ts.resolveModuleName('../types/video', sourceFile, parsed.options, host);
console.log('resolvedModule:', JSON.stringify(result.resolvedModule, null, 2));
if (result.resolvedModule && result.resolvedModule.resolvedFileName) {
  const fileName = result.resolvedModule.resolvedFileName;
  const fileText = ts.sys.readFile(fileName);
  console.log('resolvedFileName:', fileName);
  console.log('fileText snippet:', fileText.slice(0, 200));
}
