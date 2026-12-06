import imageExample from "~/src/phoneAfter.png";

import { Breadcrumbs } from "~/components";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

const AboutHeader = () => {
  return (
    <section
      aria-labelledby="services-hero-title"
      className="mx-auto w-full max-w-7xl py-4 sm:px-6 lg:px-8"
    >
      <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 via-blue-50 to-blue-100">
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl"
        />

        <div className="grid grid-cols-1 gap-6 p-5 sm:p-8 md:grid-cols-2 lg:gap-x-8 lg:gap-y-7 lg:p-12">
          {/* Breadcrumb and introduction */}
          <div className="lg:col-start-1 lg:row-start-1">
            <Breadcrumbs />

            <p className="badge p-3 rounded-xl bg-blue-500 text-white">
              О компании
            </p>

            <h1
              id="services-hero-title"
              className="mt-2 max-w-xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl xl:text-[54px]"
            >
              Мастерская GADGET в Нарве
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              К нам приносят разбитые смартфоны и ноутбуки. Мы выясняем что
              можно сделать и обсуждаем варианты с владельцем.
            </p>

            <Link
              to={"/ru/our-works"}
              className="text-blue-500 flex justify-start items-center gap-2 font-semibold mt-5"
            >
              Посмотреть наши работы <ArrowUpRight className="shrink-0" />
            </Link>
          </div>

          {/* Hero image */}
          <div className="w-full h-full aspect-video min-h-[15rem] lg:min-h-[20rem] xl:min-h-[25rem]">
            <img
              src={imageExample}
              alt="Смартфон, ноутбук, планшет, игровая консоль и умные часы"
              className="h-full w-full object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHeader;
