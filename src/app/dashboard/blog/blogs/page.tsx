"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import BlogRenderer from "@/components/ui/blogRender";

interface Blog {
  _id: string;
  title: string;
  content: {
    time: number;
    blocks: any[];
    version: string;
  };
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  error: boolean;
  message: string;
  statusCode: number;
  data: T;
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await axios.get<ApiResponse<Blog[]>>(
          "http://192.168.0.54:3000/blog"
        );
        setBlogs(res.data.data); // ✅ unwrap data array
      } catch (err: any) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, []);

  if (loading) {
    return <p className="text-center py-10 text-gray-500">Loading blogs...</p>;
  }

  if (error) {
    return <p className="text-center py-10 text-red-600">Error: {error}</p>;
  }

  if (blogs.length === 0) {
    return <p className="text-center py-10 text-gray-500">No blogs found.</p>;
  }

  return (
    <div className="p-6 space-y-8">
      {blogs.map((blog) => (
        <div key={blog._id} className="border rounded-xl p-4 shadow-sm">
          <BlogRenderer title={blog.title} content={blog.content} />
        </div>
      ))}
    </div>
  );
}
