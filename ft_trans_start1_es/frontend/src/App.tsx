import React from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="p-6">
        <h1 className="text-3xl font-bold">ft_transcendence (Starter)</h1>
        <Dashboard />
      </main>
    </div>
  );
}
