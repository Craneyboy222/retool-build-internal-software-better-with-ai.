import { Queue } from 'bull';
import { logger } from './logger';

const queue = new Queue('default', 'redis://localhost:6379');

export const addToQueue = async (jobName: string, data: any) => {
  try {
    await queue.add(jobName, data);
    logger.info(`Job added to queue: ${jobName}`);
  } catch (error) {
    logger.error(`Error adding job to queue: ${jobName}`, error);
  }
};

export const processQueue = (jobName: string, processor: Function) => {
  try {
    queue.process(jobName, processor);
    logger.info(`Processing queue for job: ${jobName}`);
  } catch (error) {
    logger.error(`Error processing queue for job: ${jobName}`, error);
  }
};