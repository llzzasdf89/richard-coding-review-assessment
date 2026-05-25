const readline = require('readline');
const { spawn } = require('child_process');

const menu = `
Please select an option:
  1. Run exercise A
  2. Run exercise B
  3. Run exercise C
  4. Run exercise D

Enter option (1-4): `;

function createRL() {
  return readline.createInterface({ input: process.stdin, output: process.stdout });
}

function runCommand(cmd, args, options) {
  const child = spawn(cmd, args, { stdio: 'inherit', shell: true, ...options });
  child.on('error', (err) => console.error(`Error: ${err.message}`));
  child.on('close', (code) => {
    if (code !== 0) console.log(`Process exited with code ${code}`);
    showMenu();
  });
}

function openFile(filePath) {
  const opener = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'start' : 'xdg-open';
  const child = spawn(opener, [filePath], { stdio: 'inherit', shell: true });
  child.on('error', (err) => console.error(`Failed to open file: ${err.message}`));
  child.on('close', () => showMenu());
}

function showMenu() {
  const rl = createRL();
  rl.question(menu, (answer) => {
    rl.close();
    switch (answer.trim()) {
      case '1':
        console.log('\nRunning exercise A ...');
        runCommand('python3', ['A/index.py']);
        break;
      case '2':
        console.log('\nRunning exercise B ...');
        runCommand('python3', ['B/index.py']);
        break;
      case '3':
        console.log('\nOpening exercise C ...');
        openFile('C/index.md');
        break;
      case '4':
        console.log('\nStarting exercise D ...');
        runCommand('npm install && npm run dev', [], { cwd: 'D/product-detail' });
        break;
      default:
        console.log('\nInvalid option. Please enter a number between 1 and 4.');
        rl.close();
    }
  });
}

showMenu();
