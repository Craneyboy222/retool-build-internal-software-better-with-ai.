import { Tool } from '../models/tool';
import { Log } from '../models/log';

class AnalyticsService {
  async trackUsage(toolId: number, action: string): Promise<void> {
    try {
      await Log.create({ toolId, action });
    } catch (error) {
      console.error('Error tracking usage:', error);
      throw error;
    }
  }

  async getToolUsage(toolId: number): Promise<Log[]> {
    try {
      return await Log.findAll({ where: { toolId } });
    } catch (error) {
      console.error('Error getting tool usage:', error);
      throw error;
    }
  }
}

export default new AnalyticsService();