import { logSecurityEvent } from '../models/log';

export const auditLog = (userId: number, action: string) => {
  logSecurityEvent({ userId, action, timestamp: new Date() });
};