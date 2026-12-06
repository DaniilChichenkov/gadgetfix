import { Link } from "react-router";
import { ChevronLeft } from "lucide-react";
import { Breadcrumbs } from "~/components";

import imageExample from "~/src/smarthponeServices.png";

const IndividualCaseHeader = () => {
  return (
    <section
      aria-labelledby="services-hero-title"
      className="mx-auto w-full max-w-7xl py-4 sm:px-6 lg:px-8"
    >
      <div className="w-full p-5">
        <Breadcrumbs />
        <Link
          to={`/ru/our-works`}
          className="flex justify-start items-center text-blue-500 gap-1 font-semibold"
        >
          <ChevronLeft /> Назад
        </Link>
        <p className="badge bg-blue-100 text-black p-3 mt-5">Смартфоны</p>
        <h1
          id="services-hero-title"
          className="mt-2 max-w-xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl xl:text-[54px]"
        >
          Замена заднего стекла Iphone 14 Pro
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
          После падения стекло треснуло вокруг камер. Рамка осталась целой.
        </p>
      </div>
    </section>
  );
};

export default IndividualCaseHeader;
