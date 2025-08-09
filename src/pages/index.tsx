import React from 'react';
import { NextPage } from 'next';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';
import 'tailwindcss/tailwind.css';

const Home: NextPage = () => {
  return (
    <div className="container mx-auto px-4">
      <Head>
        <title>Home - Enterprise App</title>
        <meta name="description" content="Welcome to the Enterprise App" />
      </Head>
      <header className="mt-4 mb-8">
        <h1 className="text-3xl font-bold">Welcome to the Enterprise Application</h1>
        <nav aria-label="Main navigation">
          <ul className="flex space-x-4">
            <li><Link href="/dashboard"><a className="text-blue-500">Dashboard</a></Link></li>
            <li><Link href="/profile"><a className="text-blue-500">Profile</a></Link></li>
            <li><Link href="/products"><a className="text-blue-500">Products</a></Link></li>
          </ul>
        </nav>
      </header>
      <main>
        <p>Build and manage your internal tools with ease.</p>
      </main>
    </div>
  );
};

export default Home;
