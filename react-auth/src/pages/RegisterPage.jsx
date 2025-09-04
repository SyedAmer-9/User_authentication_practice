import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../services/api';

function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const [error,setError]=useState('');
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setError('');
    try {
      const userData = { username, email, password };
      await register(userData);
      alert('Registration successful! Please log in.');
      navigate('/login'); // Redirect to login page on success
    } catch (err) {
      setError(err.message);
    }
    console.log({ username, email, password });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Create an Account
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
  <label className="block text-sm font-medium text-gray-700">Username</label>
  <input
    type="text"
    value={username}
    onChange={(e) => setUsername(e.target.value)}
    className="w-full p-2 mt-1 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
    required
  />
</div>

<div>
  <label className="block text-sm font-medium text-gray-700">Email</label>
  <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="w-full p-2 mt-1 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
    required
  />
</div>

<div>
  <label className="block text-sm font-medium text-gray-700">Password</label>
  <input
    type="password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    className="w-full p-2 mt-1 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
    required
  />
</div>
    {error && <p className="text-red-500 text-center">{error}</p>}

<button type="submit" className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700">
  Register
</button>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;