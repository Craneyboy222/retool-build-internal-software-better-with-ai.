/* Configuration */

import fs from 'fs';
import path from 'path';

export function loadConfig(): any {
  try {
    const configPath = path.resolve(__dirname, '../../config/config.json');
    const rawData = fs.readFileSync(configPath, 'utf8');
    return JSON.parse(rawData);
  } catch (error) {
    console.error('Failed to load configuration:', error);
    return {};
  }
}

export const config = loadConfig();