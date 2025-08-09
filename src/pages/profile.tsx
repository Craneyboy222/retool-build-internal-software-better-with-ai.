import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import 'tailwindcss/tailwind.css';

const Profile: NextPage = () => {
  return (
    <div className="container mx-auto px-4">
      <Head>
        <title>Profile - Enterprise App</title>
        <meta name="description" content="Manage your profile information" />
      </Head>
      <header className="mt-4 mb-8">
        <h1 className="text-2xl font-bold">Your Profile</h1>
      </header>
      <main>
        {/* Profile details */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Username: user123</h2>
          <p>Email: user@example.com</p>
          <p>Role: Admin</p>
        </div>
        {/* Profile actions */}
        <button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-700">Edit Profile</button>
      </main>
    </div>
  );
};

export default Profile;
