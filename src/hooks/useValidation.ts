import { useState, useEffect } from 'react';

export const useValidation = (value: string, validate: (value: string) => string | null) => {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(validate(value));
  }, [value, validate]);

  return { error };
};