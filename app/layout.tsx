import React from 'react';

export const metadata = {
  title: 'Affordable Pressure Washing Services in Dallas - Get a Quick Quote!',
  description: 'Looking for reliable home pressure washing in Dallas? Our affordable pressure cleaning service offers quick quotes and immediate scheduling. Contact us today!',
};

const RootLayout = ({ children }) => {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800">
        {children}
      </body>
    </html>
  );
};

export default RootLayout;