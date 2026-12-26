import { createApp } from './app.js';
import config from './config.js';
import { closeDatabase, initDatabase } from './db/database.js';

await initDatabase();

const server = createApp().listen(config.port, (error) => {
  if (error) throw error;
  console.log(`MedAlert server: http://localhost:${config.port}`);
});

function shutDown() {
  server.close(async () => {
    await closeDatabase();
    process.exit(0);
  });
  server.closeAllConnections();
}
process.on('SIGINT', shutDown);
process.on('SIGTERM', shutDown);
