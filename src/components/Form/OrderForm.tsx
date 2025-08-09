import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import { Button, Input, Select, Alert } from '../UI';

interface OrderFormInputs {
  productId: string;
  quantity: number;
  customerName: string;
  address: string;
}

const schema = yup.object().shape({
  productId: yup.string().required('Product is required'),
  quantity: yup.number().required('Quantity is required').positive('Quantity must be positive').integer('Quantity must be an integer'),
  customerName: yup.string().required('Customer name is required'),
  address: yup.string().required('Address is required')
});

export const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<OrderFormInputs>({
    resolver: yupResolver(schema)
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (data: OrderFormInputs) => {
    setLoading(true);
    try {
      await axios.post('/api/orders', data);
      // Handle success (e.g., redirect, show success message)
    } catch (err) {
      setError('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\