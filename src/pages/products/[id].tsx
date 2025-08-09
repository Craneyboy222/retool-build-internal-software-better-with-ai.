import React from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import 'tailwindcss/tailwind.css';

const ProductDetail: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="container mx-auto px-4">
      <Head>
        <title>Product Detail - Enterprise App</title>
        <meta name="description" content={`Details of product ${id}`} />
      </Head>
      <header className="mt-4 mb-8">
        <h1 className="text-2xl font-bold">Product Detail</h1>
      </header>
      <main>
        <p>Details for product ID: {id}</p>
        {/* Placeholder for product details */}
        <div className="border p-4 rounded-md shadow-md">
          <h2 className="text-lg font-semibold">Product {id}</h2>
          <p>Description of the product goes here.</p>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
