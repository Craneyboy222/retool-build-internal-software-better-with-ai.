import React from 'react';
import { useForm } from 'react-hook-form';
import { Input, Select, Button } from '../UI';

interface FilterFormInputs {
  keyword: string;
  category: string;
}

export const FilterForm: React.FC = () => {
  const { register, handleSubmit } = useForm<FilterFormInputs>();

  const onSubmit = (data: FilterFormInputs) => {
    // Perform filter logic
    console.log('Filtering with:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\