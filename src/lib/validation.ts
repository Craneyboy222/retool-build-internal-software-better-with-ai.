export const validateQuery = (queryText: string) => {
  if (!queryText || typeof queryText !== 'string') {
    throw new Error('Invalid query text');
  }
  // Add further validations as needed
};

export const validateUserData = (userData: any) => {
  if (!userData.username || !userData.password_hash || !userData.role) {
    throw new Error('Invalid user data');
  }
  // Add further validations as needed
};