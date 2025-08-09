/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // in days
  encryption: true, // Enable encryption for backups
  storageLocation: 's3://enterprise-app-backups/', // AWS S3 bucket for storing backups
  notificationEmail: 'admin@enterpriseapp.com' // Email for backup status notifications
};
