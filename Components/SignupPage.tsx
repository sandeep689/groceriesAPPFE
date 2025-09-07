'use client';

import Link from 'next/link';
import { useState } from 'react';

const SignupPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('http://simple-app-env.eba-eascfdjn.ap-south-1.elasticbeanstalk.com/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
console.log("data",data);
      if (!res.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      setMessage('Signup successful! ✅');
      setFormData({ username: '', password: '' });
    }  finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>

        <input
          type="email"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>
        <p className="flex justify-center items-center gap-1 text-black">
          Already Registered? 
          <Link href="/login" className="text-blue-500 underline ml-1">
            Login
          </Link>
        </p>

        {message && (
          <p className="text-center text-sm text-red-500 mt-2">{message}</p>
        )}
      </form>
    </div>
  );
};

export default SignupPage;
