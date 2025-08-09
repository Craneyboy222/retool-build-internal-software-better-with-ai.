import { exec } from 'child_process';

export const runMigrations = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    exec('npm run migrate', (error, stdout, stderr) => {
      if (error) {
        console.error('Migration error:', error);
        return reject(stderr);
      }
      console.log('Migration output:', stdout);
      resolve();
    });
  });
};