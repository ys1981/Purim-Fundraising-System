const Database = require('better-sqlite3');

const expectedAbi = '140';
const actualAbi = process.versions.modules;
if (actualAbi !== expectedAbi) {
  throw new Error(`Unexpected Electron native module ABI: expected ${expectedAbi}, got ${actualAbi}`);
}

const db = new Database(':memory:');
db.exec('CREATE TABLE smoke_test (value TEXT NOT NULL)');
db.prepare('INSERT INTO smoke_test (value) VALUES (?)').run('sqlite-ok');
const result = db.prepare('SELECT value FROM smoke_test').get();
db.close();

if (result.value !== 'sqlite-ok') {
  throw new Error('better-sqlite3 smoke test returned an unexpected result');
}

console.log(`Electron ${process.versions.electron}; ABI ${actualAbi}; better-sqlite3 loaded and queried successfully.`);
