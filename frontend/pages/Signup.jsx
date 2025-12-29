import React from 'react';
import axios from 'axios';

export default function Signup() {
    const { username, setUsername } = React.useState('');
    const { password, setPassword } = React.useState('');
    const { message, setMessage } = React.useState('');

    const handleSignup = async (e) => {
        e.preventDefault();
         try {
      await axios.post("http://localhost:3001/signup", {
        username,
        password,
      });
      
      setMessage("Signup successful , Now login!");
      setUsername("");
      setPassword("");
    } catch (err) {
      setMessage("Username already exists ");
    }
  };
  return (
    <div className="max-w-md mx-auto mt-16 p-6 bg-white/80 backdrop-blur rounded-xl shadow">
      <h2 className="text-2xl font-bold text-center mb-6 text-black">Signup</h2>

      {message && (
        <p className="mb-4 text-center text-pink-600 font-semibold">
          {message}
        </p>
      )}

      <form onSubmit={handleSignup} className="flex flex-col gap-4 text-black">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border rounded px-4 py-2"
          required
        />

        <input
          type="password"
          placeholder="Password (min 6 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border rounded px-4 py-2"
          required
        />

        <button
          type="submit"
          className="bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition"
        >
          Signup
        </button>
      </form>
    </div>
  );
}