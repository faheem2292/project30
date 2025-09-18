import React from "react";

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-4xl font-bold mb-4">Online Book Library</h1>
      <p className="text-gray-700 mb-6">
        Discover thousands of books and expand your knowledge.
      </p>
      <img
        src="aaaa.jpg"
        alt="Books"
        className="w-72 rounded shadow"
      />
    </main>
  );
};

export default HomePage;
