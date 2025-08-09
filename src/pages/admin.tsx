import Layout from '@/components/Layout';
import { useRouter } from 'next/router';

const AdminDashboard = () => {
  const router = useRouter();

  return (
    <Layout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div
            className="bg-white shadow-md rounded p-6 cursor-pointer"
            onClick={() => router.push('/admin/users')}
          >
            <h2 className="text-xl font-semibold">Manage Users</h2>
          </div>
          <div
            className="bg-white shadow-md rounded p-6 cursor-pointer"
            onClick={() => router.push('/admin/products')}
          >
            <h2 className="text-xl font-semibold">Manage Products</h2>
          </div>
          <div
            className="bg-white shadow-md rounded p-6 cursor-pointer"
            onClick={() => router.push('/admin/orders')}
          >
            <h2 className="text-xl font-semibold">Manage Orders</h2>
          </div>
          <div
            className="bg-white shadow-md rounded p-6 cursor-pointer"
            onClick={() => router.push('/admin/analytics')}
          >
            <h2 className="text-xl font-semibold">Analytics</h2>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;