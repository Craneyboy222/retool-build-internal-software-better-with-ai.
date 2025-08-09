/* Backup utilities */
import { exec } from 'child_process';

export const backupDatabase = async () => {
  const backupCommand = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -F t ${process.env.DB_NAME} > backup.tar`;
  exec(backupCommand, (error, stdout, stderr) => {
    if (error) {
      console.error(`Backup error: ${error}`);
      return;
    }
    console.log(`Backup completed: ${stdout}`);
  });
};