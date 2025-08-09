import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import 'tailwindcss/tailwind.css';

const Products: NextPage = () => {
  return (
    <div className="container mx-auto px-4">
      <Head>
        <title>Products - Enterprise App</title>
        <meta name="description" content="Browse available products" />
      </Head>
      <header className="mt-4 mb-8">
        <h1 className="text-2xl font-bold">Products</h1>
        <nav aria-label="Product navigation">
          <ul className="flex space-x-4">
            <li><Link href="/dashboard"><a className="text-blue-500">Dashboard</a></Link></li>
            <li><Link href="/profile"><a className="text-blue-500">Profile</a></Link></li>
          </ul>
        </nav>
      </header>
      <main>
        <ul className="list-disc list-inside">
          <li><Link href="/products/1"><a className="text-blue-500">Product 1</a></Link></li>
          <li><Link href="/products/2"><a className="text-blue-500">Product 2</a></Link></li>
        </ul>
      </main>
    </div>
  );
};

export default Products;
