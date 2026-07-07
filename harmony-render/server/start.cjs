const fs = require('fs');
const { spawn, execSync } = require('child_process');
const path = require('path');

const root = process.cwd();
const indexHtml = path.join(root, 'dist', 'index.html');

if (!fs.existsSync(indexHtml)) {
  console.log('No se encontro dist/index.html. Generando frontend antes de iniciar...');
  execSync('pnpm run build', { stdio: 'inherit', cwd: root });
}

const command = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const child = spawn(command, ['tsx', 'server/src/index.ts'], {
  stdio: 'inherit',
  cwd: root,
  env: process.env
});

child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code || 0);
});
