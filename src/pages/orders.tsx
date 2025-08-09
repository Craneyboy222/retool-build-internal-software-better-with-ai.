import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import 'tailwindcss/tailwind.css';

const Orders: NextPage = () => {
  return (
    <div className="container mx-auto px-4">
      <Head>
        <title>Orders - Enterprise App</title>
        <meta name="description" content="Manage your orders" />
      </Head>
      <header className="mt-4 mb-8">
        <h1 className="text-2xl font-bold">Orders</h1>
      </header>
      <main>
        <ul className="list-disc list-inside">
          <li>Order 1 - Status: Shipped</li>
          <li>Order 2 - Status: Processing</li>
        </ul>
      </main>
    </div>
  );
};

export default Orders;
