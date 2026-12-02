import { BlogArticleHeader, BlogArticleContent } from "~/pages/blog-article";

const BlogArticleRoute = () => {
  return (
    <>
      <BlogArticleHeader />
      <div className="divider max-w-7xl mx-auto my-0 py-0"></div>
      <BlogArticleContent />
    </>
  );
};

export default BlogArticleRoute;
