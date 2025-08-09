import { Server } from 'socket.io';
import { Logger } from '../utils/logger';

let io: Server;

export const initNotificationService = (server: any): void => {
  io = new Server(server);
  io.on('connection', (socket) => {
    Logger.info('New client connected');
    socket.on('disconnect', () => {
      Logger.info('Client disconnected');
    });
  });
};

export const sendNotification = (message: string, to: string): void => {
  try {
    io.to(to).emit('notification', message);
    Logger.info(`Notification sent to ${to}`);
  } catch (error) {
    Logger.error('Error sending notification:', error);
    throw new Error('Could not send notification');
  }
};
