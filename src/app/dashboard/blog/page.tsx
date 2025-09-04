import PostBlog from "@/components/modules/cms/blog/PostBlog";

export default function BlogPage() {
  return (
    <div className="w-full  bg-white  p-8">
      <h1 className="text-3xl font-bold text-center mb-6">Create a Blog</h1>
      <PostBlog />
    </div>
  );
}
