import Queue from 'bull';

const jobQueue = new Queue('jobQueue');

class QueueService {
  async addJob(data: any): Promise<void> {
    try {
      await jobQueue.add(data);
    } catch (error) {
      console.error('Error adding job to queue:', error);
      throw error;
    }
  }

  processJobs(): void {
    jobQueue.process(async (job) => {
      try {
        console.log('Processing job:', job.data);
        // Add job processing logic here
      } catch (error) {
        console.error('Error processing job:', error);
        throw error;
      }
    });
  }
}

export default new QueueService();