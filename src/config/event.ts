/* Event configuration */
export const EVENT_CONFIG = {
  maxListeners: 10, // Maximum number of event listeners
  logLevel: 'info', // Options: 'debug', 'info', 'warn', 'error'
  logToFile: true, // Enable logging events to a file
  logFilePath: '/var/logs/enterprise-app/events.log',
  errorNotificationEmail: 'errors@enterpriseapp.com', // Email for sending error notifications
};
