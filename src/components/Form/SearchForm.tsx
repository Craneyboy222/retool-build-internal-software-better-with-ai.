import React from 'react';
import { useForm } from 'react-hook-form';
import { Input, Button } from '../UI';

interface SearchFormInputs {
  query: string;
}

export const SearchForm: React.FC = () => {
  const { register, handleSubmit } = useForm<SearchFormInputs>();

  const onSubmit = (data: SearchFormInputs) => {
    // Perform search logic
    console.log('Searching for:', data.query);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\