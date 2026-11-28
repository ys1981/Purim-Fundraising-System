const { app } = require('electron');
const Database = require('better-sqlite3');

function fail(error) {
  console.error(error);
  app.exit(1);
}

try {
  const expectedAbi = '140';
  const actualAbi = process.versions.modules;
  if (actualAbi !== expectedAbi) {
    throw new Error(`Unexpected Electron native module ABI: expected ${expectedAbi}, got ${actualAbi}`);
  }

  const db = new Database(':memory:');
  try {
    db.exec('CREATE TABLE smoke_test (value TEXT NOT NULL)');
    db.prepare('INSERT INTO smoke_test (value) VALUES (?)').run('sqlite-ok');
    const result = db.prepare('SELECT value FROM smoke_test').get();
    if (result.value !== 'sqlite-ok') {
      throw new Error('better-sqlite3 smoke test returned an unexpected result');
    }
  } finally {
    db.close();
  }

  console.log(`Electron ${process.versions.electron}; ABI ${actualAbi}; better-sqlite3 loaded and queried successfully.`);
  app.quit();
} catch (error) {
  fail(error);
}
