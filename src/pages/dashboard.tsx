import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import 'tailwindcss/tailwind.css';

const Dashboard: NextPage = () => {
  return (
    <div className="container mx-auto px-4">
      <Head>
        <title>Dashboard - Enterprise App</title>
        <meta name="description" content="Overview of your tools and connections" />
      </Head>
      <header className="mt-4 mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
      </header>
      <main>
        <section className="mb-8">
          <h2 className="text-xl font-semibold">Your Tools</h2>
          {/* Example tools list */}
          <ul className="list-disc list-inside">
            <li><Link href="/products/1"><a className="text-blue-500">Tool 1</a></Link></li>
            <li><Link href="/products/2"><a className="text-blue-500">Tool 2</a></Link></li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          <ul className="list-disc list-inside">
            <li>Logged in</li>
            <li>Updated Tool 2</li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
