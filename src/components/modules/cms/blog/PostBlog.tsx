"use client";

import React, { useState } from "react";
import BlogEditor from "./BlogEditor";
import { OutputData } from "@editorjs/editorjs";
import axios from "axios";
import Button from "@/components/ui/button";

const PostBlog = () => {
  const [blogData, setBlogData] = useState<OutputData | null>(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!blogData || !title) {
      alert("Please enter a title and some content");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://192.168.0.54:3000/blog", {
        title,
        content: blogData, // full Editor.js JSON
        // createdBy: "user123", // later replace with logged-in user id
      });

      console.log("Blog saved:", res.data);
      alert("Blog published successfully!");
    } catch (error) {
      console.error("Error saving blog:", error);
      alert("Failed to publish blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Write a Blog Post</h1>

      {/* Blog title */}
      <input
        type="text"
        placeholder="Enter blog title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 rounded-lg"
      />

      {/* Blog editor */}
      <BlogEditor onChange={setBlogData} data={blogData || undefined} />

      {/* Submit button */}
      <Button onClick={handleSubmit} disabled={loading}>
        {loading ? "Publishing..." : "Publish"}
      </Button>
    </div>
  );
};

export default PostBlog;
