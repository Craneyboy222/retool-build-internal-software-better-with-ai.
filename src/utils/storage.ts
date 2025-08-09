import AWS from 'aws-sdk';
import { logger } from './logger';

const s3 = new AWS.S3();

export const uploadToS3 = async (bucket: string, key: string, body: Buffer | string) => {
  try {
    await s3.upload({ Bucket: bucket, Key: key, Body: body }).promise();
    logger.info(`File uploaded to S3: ${bucket}/${key}`);
  } catch (error) {
    logger.error(`Error uploading to S3: ${bucket}/${key}`, error);
  }
};

export const downloadFromS3 = async (bucket: string, key: string): Promise<Buffer | null> => {
  try {
    const data = await s3.getObject({ Bucket: bucket, Key: key }).promise();
    logger.info(`File downloaded from S3: ${bucket}/${key}`);
    return data.Body as Buffer;
  } catch (error) {
    logger.error(`Error downloading from S3: ${bucket}/${key}`, error);
    return null;
  }
};