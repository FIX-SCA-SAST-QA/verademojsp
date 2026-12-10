const fs = require("fs");
const { stdout, stderr } = require("process");
const { execFile } = require('child_process');

// Allowlist of permitted commands for CWE-78 remediation
const ALLOWED_COMMANDS = [
  { cmd: 'ls', args: ['-la'] },
  { cmd: 'pwd', args: [] },
  { cmd: 'date', args: [] },
  { cmd: 'whoami', args: [] }
];

exports.runCommand = (data, callback) => {
  // Validate command against allowlist
  const commandIndex = ALLOWED_COMMANDS.findIndex(c => c.cmd === data.command);
  if (commandIndex === -1) {
    const err = new Error('Command not permitted');
    console.log('Error: ' + err);
    return callback(err);
  }

  // Retrieve safe command from allowlist
  const safeCommand = ALLOWED_COMMANDS[commandIndex];

  // Use execFile with separate command and arguments (no shell)
  execFile(safeCommand.cmd, safeCommand.args, (err, stdout, stderr) => {
    if (err){
      console.log('Error: '+err)
      return callback(err)
    }
    else {
      console.log('Stdout: '+stdout)
      return callback(null,stdout)
    }
  })
      
      

};

// Allowlist of permitted files for CWE-73 remediation
const ALLOWED_FILES = [
  'reports/summary.csv',
  'reports/detail.csv',
  'exports/data.json',
  'logs/application.log'
];

exports.getFile = (data, callback) => {
  // Validate filename against allowlist
  const safeIndex = ALLOWED_FILES.indexOf(data.fileName);
  if (safeIndex === -1) {
    const err = new Error('File access not permitted');
    console.log('Error true');
    return callback(err);
  }

  // Retrieve safe filename from allowlist
  const safeFileName = ALLOWED_FILES.at(safeIndex);

  fs.readFile(safeFileName, 'utf8', (err, filedata) => {
    if (err){
      console.log('Error true')
      return callback(err);
    }
    else {
      console.log('Error false')
      console.log('File Content: '+filedata)
      return callback(null,filedata)
    }
  })

};

