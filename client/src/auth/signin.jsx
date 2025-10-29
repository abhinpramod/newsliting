import React, { useEffect } from 'react'
import { useState } from 'react';
import axiosInstance from '../utils/axiosInstance';
import { Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import isAuthenticated from "../hooks/useauthcheak";

const signin = () => {
    const Navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] =useState('');
    const [password, setPassword] =useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
     

    useEffect(() => {
  const checkAuth = async () => {
    const isAuth = await isAuthenticated();
    console.log("is auth form singh",isAuth);
    
    if (isAuth) {
      Navigate('/newslist');
    }
  };

  checkAuth();
}, [Navigate]);

     

    const handleSubmit = async (e) => {
        setError('');

        if (!name || !email || !password || !confirmPassword) {
          setError('All fields are required');
          return;
        }

        if (password !== confirmPassword) {
          setError('Passwords do not match');
          return;
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters long');
          return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
          setError('Email address is invalid');
          return;
        }

        e.preventDefault();
        try {
          const response = await axiosInstance.post('/auth/signin', { name, email, password });
          if(response.status === 200){
            Navigate('/login')
        }
        else{
            alert(response.data.message)
        }
        } catch (error) {
          console.error(error);
        }
      };
  return (
    <div className=' flex items-center justify-center min-h-screen bg-amber-200'>
      <div className='flex flex-col gap-4 w-1/4 mx-auto mt-20 border p-4 align-items-center' > 
      <h2 className='text-4xl '>signin</h2>
    {error && <h4 className='text-red-600'>{error}</h4>}
<input
            type="text"
            placeholder="Name"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={name}
            onChange={e => setName(e.target.value)}
          />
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
<input
            type="text"
            placeholder="Confirm Password"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
          />


      <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-400' onClick={handleSubmit}>signin</button>
     <p className="mt-4 text-gray-600 text-center">
          Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Log In</Link>
        </p>
      </div>
    </div>
  )
}
export default signin
