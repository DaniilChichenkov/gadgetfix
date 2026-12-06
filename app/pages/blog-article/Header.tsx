import { ChevronLeft, Clock } from "lucide-react";
import { Link } from "react-router";

import { Breadcrumbs } from "~/components";

import imageExample from "~/src/heroExample.png";

const BlogArticleHeader = () => {
  return (
    <section
      aria-labelledby="services-hero-title"
      className="mx-auto w-full max-w-7xl py-4 sm:px-6 lg:px-8"
    >
      <div className="w-full p-5 grid grid-cols-1 md:grid-cols-2 place-items-center gap-5">
        <div className="w-full">
          <Breadcrumbs />

          <Link
            to={"/en/blog"}
            className="flex justify-start items-center text-blue-500 gap-1 font-semibold"
          >
            <ChevronLeft className="shrink-0" /> Все статьи
          </Link>

          <div className="mt-5 flex justify-start items-center w-full gap-5">
            <p className="badge bg-blue-100 text-black p-3">Случай ремонта</p>
            <p className="text-slate-600 flex justify-start items-center gap-1 text-sm">
              <Clock className="shrink-0" /> 6 мин
            </p>
          </div>

          <h1
            id="services-hero-title"
            className="max-w-xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl xl:text-[54px] mt-5"
          >
            После падения: как мы восстановили экран Iphone
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
            После удара на экране Iphone 13 появилась полоса, а правый край
            перестал реагировать на касания.
          </p>
        </div>

        <div className="w-full h-full">
          <img
            src={imageExample}
            alt="Image example"
            className="object-cover w-full h-full rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default BlogArticleHeader;
