import React, { useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import isAuthenticated from "../hooks/useauthcheak";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const CreateNews = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    heading: "",
    content: "",
    writerName: "",
    image: null,
  });



useEffect(() => {
  const checkAuth = async () => {
    const isAuth = await isAuthenticated();
    if (!isAuth) {
      navigate('/login');
    }
  };

  checkAuth();
}, [navigate]);


  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.image) {
      alert("Please upload an image");
      return;
    }

    const data = new FormData();
    data.append("heading", formData.heading);
    data.append("content", formData.content);
    data.append("writerName", formData.writerName);
    data.append("image", formData.image);

    try {
      const res = await axiosInstance.post("/news/create", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(res.data.message);``
      setFormData({ heading: "", content: "", writerName: "", image: null });
    } catch (err) {
      alert(err.response?.data?.message || "Error creating news");
    
  };}

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md mt-10">
      <h2 className="text-xl font-semibold mb-4">📰 Create News</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="heading"
          placeholder="Heading"
          value={formData.heading}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          name="content"
          placeholder="Content"
          value={formData.content}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          rows="4"
          required
        />
        <input
          type="text"
          name="writerName"
          placeholder="Writer Name"
          value={formData.writerName}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Post News
        </button>
      </form>
    </div>
  );
};

export default CreateNews;
