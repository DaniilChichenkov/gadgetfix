import { Breadcrumbs } from "~/components";
import {
  FeaturedArticle,
  ArticlesSelector,
  ArticlesList,
  ArticlesListPagination,
  CTA,
} from "~/pages/blog";
import { RepairPreFooter } from "~/pages/services";

const BlogRoute = () => {
  return (
    <>
      {/* Header */}
      <section
        aria-labelledby="services-hero-title"
        className="mx-auto w-full max-w-7xl py-4 sm:px-6 lg:px-8"
      >
        <div className="w-full p-5">
          <Breadcrumbs />
          <h1
            id="services-hero-title"
            className="max-w-xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl xl:text-[54px]"
          >
            Блог о ремонте техники
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
            Истории из мастерской и советы по уходу за техникой.
          </p>
        </div>
      </section>

      <FeaturedArticle />
      <ArticlesSelector />
      <ArticlesList />
      <ArticlesListPagination />
      <CTA />
      <RepairPreFooter />
    </>
  );
};

export default BlogRoute;
