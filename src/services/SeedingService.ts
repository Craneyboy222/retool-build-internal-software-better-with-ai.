import DatabaseService from './DatabaseService';

class SeedingService {
  public async seedDatabase(): Promise<void> {
    const seedQueries = [
      "INSERT INTO users (username, password_hash, role) VALUES ('admin', 'hashedpassword', 'admin') ON CONFLICT DO NOTHING;",
      // Add more seed data as needed
    ];

    for (const query of seedQueries) {
      await DatabaseService.query(query);
    }
  }
}

export default new SeedingService();