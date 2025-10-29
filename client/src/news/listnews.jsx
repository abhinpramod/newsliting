import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import Navbar from "../componets/Navabar.jsx";
import isAuthenticated from "../hooks/useauthcheak";
import { useNavigate } from "react-router-dom";

const NewsList = () => {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

useEffect(() => {
  const checkAuth = async () => {
    const isAuth = await isAuthenticated();
    if (!isAuth) {
      navigate('/login');
    }
  };

  checkAuth();
}, [navigate]);

 

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axiosInstance.get("/news");
        setNewsList(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load news");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-600">
        Loading news...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        {error}
      </div>
    );
  }

  if (newsList.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        No news found.
      </div>
    );
  }

  return (
    <>
    <Navbar />
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">📰 Latest News</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsList.map((news) => (
          <div
            key={news._id}
            className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition"
          >
            <img
              src={`http://localhost:5000/uploads/${news.image}`}
              alt={news.heading}
              className="h-48 w-full object-cover"
             
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                {news.heading}
              </h2>
              <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                {news.content}
              </p>
              <div className="flex justify-between text-sm text-gray-500">
                <span>✍️ {news.writerName}</span>
                <span>
                  {new Date(news.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
            </>
  );
};

export default NewsList;
