import AWS from 'aws-sdk';
import fs from 'fs';

const s3 = new AWS.S3();

class FileService {
  async uploadFile(filePath: string, bucketName: string, key: string): Promise<AWS.S3.ManagedUpload.SendData> {
    try {
      const fileStream = fs.createReadStream(filePath);
      const params = {
        Bucket: bucketName,
        Key: key,
        Body: fileStream,
      };
      return await s3.upload(params).promise();
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  }

  async deleteFile(bucketName: string, key: string): Promise<void> {
    try {
      const params = { Bucket: bucketName, Key: key };
      await s3.deleteObject(params).promise();
    } catch (error) {
      console.error('Error deleting file:', error);
      throw error;
    }
  }
}

export default new FileService();