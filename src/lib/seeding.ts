/* Seeding utilities */
import { seedDatabase } from '../utils/seeding';

export const initializeSeeding = async () => {
  try {
    await seedDatabase();
  } catch (err) {
    console.error('Error initializing seeding:', err);
    throw err;
  }
};