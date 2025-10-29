import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import { useNavigate } from 'react-router-dom';
import isAuthenticated from "../hooks/useauthcheak";
import { useEffect } from 'react';
const login = () => {
    const [name, setName] = useState('');
    const [email, setEmail] =useState('');
    const [password, setPassword] =useState('');
    const [error, setError] = useState('');
    const Navigate = useNavigate();

     useEffect(() => {
  const checkAuth = async () => {
    const isAuth = await isAuthenticated();
    console.log(isAuth,'forme');
    
    if (isAuth) {
      Navigate('/newslist');
    }
  };

  checkAuth();
}, []);

    const handleSubmit = async (e) => {
        setError('');

        if (!email || !password) {
          setError('All fields are required');
          return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
          setError('Email address is invalid');
          return;
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters long');
          return;
        }

     
        try {
          const response = await axiosInstance.post('/auth/login', { email, password });
          if(response.status === 200){
            Navigate('/newslist')
          
          }
          else{
            alert(response.data.message)
            console.log(
            'from else'
            );
            
          }
        } catch (error) {
          console.log('from catch',error);   
          setError('An error occurred during login');
        }
      }

  return (
    <div className=' flex items-center justify-center min-h-screen bg-amber-200'>
      <div className='flex flex-col gap-4 w-1/4 mx-auto mt-20 border p-4 align-items-center' > 
      <h2 className='text-4xl'>Login</h2>
        {error && <h4 className='text-red-600'>{error}</h4>}

<input
            type="text"
            placeholder="Email"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
<input
            type="text"
            placeholder="Password"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
                <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-400' onClick={handleSubmit}>signin</button>

     <p className="mt-4 text-gray-600 text-center">
          Don't have an account? <Link to="/" className="text-blue-500 hover:underline">Sign Up</Link>
        </p>
      </div>
    </div>
  )
}

export default login
