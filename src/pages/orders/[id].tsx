import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';
import { Order } from '@/types';
import { formatDate } from '@/utils';
import Layout from '@/components/Layout';

const OrderDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    axios
      .get(`/api/orders/${id}`)
      .then((response) => {
        setOrder(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load order details.');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <Layout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Order Details</h1>
        <div className="bg-white shadow-md rounded p-6">
          <h2 className="text-xl font-semibold">Order #{order?.id}</h2>
          <p className="mt-2">Date: {formatDate(order?.createdAt)}</p>
          <p>Status: {order?.status}</p>
          {/* Additional order details */}
        </div>
      </div>
    </Layout>
  );
};

export default OrderDetailPage;