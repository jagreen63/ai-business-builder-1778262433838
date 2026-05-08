import React from 'react';

const HomePage = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <section className="text-center mt-10">
        <h1 className="text-4xl font-bold text-gray-800">Revitalize Your Home with Affordable Pressure Washing in Dallas</h1>
        <h2 className="text-xl text-gray-600 mt-2">Experience the Best Pressure Washing Service for Your Home</h2>
        <button className="mt-4 px-6 py-2 text-white bg-blue-600 rounded hover:bg-blue-700">Get a Quick Quote and Schedule Your Pressure Washing Today!</button>
      </section>
      <section className="mt-10">
        <h3 className="text-2xl font-bold text-gray-800">Our Services</h3>
        <ul className="list-disc list-inside mt-2 text-gray-600">
          <li>Home Pressure Washing</li>
          <li>Driveway and Sidewalk Cleaning</li>
          <li>Deck and Patio Washing</li>
          <li>Roof Soft Washing</li>
          <li>Commercial Pressure Cleaning</li>
        </ul>
      </section>
      <section className="mt-10">
        <h3 className="text-2xl font-bold text-gray-800">Why Choose Us?</h3>
        <ul className="list-disc list-inside mt-2 text-gray-600">
          <li>Licensed and Insured</li>
          <li>Satisfaction Guaranteed</li>
          <li>Local Experts in Dallas</li>
          <li>Eco-Friendly Cleaning Solutions</li>
          <li>Fast Response Time</li>
        </ul>
      </section>
    </main>
  );
};

export default HomePage;