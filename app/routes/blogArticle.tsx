import { BlogArticleHeader, BlogArticleContent } from "~/pages/blog-article";
import { RepairFaqAndGuidesSection, RepairPreFooter } from "~/pages/services";

const BlogArticleRoute = () => {
  return (
    <>
      <BlogArticleHeader />
      <div className="divider max-w-7xl mx-auto my-0 py-0"></div>
      <BlogArticleContent />
      <RepairFaqAndGuidesSection />
      <RepairPreFooter />
    </>
  );
};

export default BlogArticleRoute;
