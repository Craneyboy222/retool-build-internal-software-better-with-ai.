import React, { ReactNode } from 'react';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <head>
        <title>Enterprise Tools Platform</title>
      </head>
      <body>
        <header>
          <h1>Enterprise Tools Platform</h1>
        </header>
        <main>{children}</main>
        <footer>
          <p>&copy; 2025 Enterprise Tools Platform</p>
        </footer>
      </body>
    </html>
  );
};

export default Layout;
