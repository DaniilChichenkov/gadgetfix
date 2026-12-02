import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

const CTA = () => {
  return (
    <section
      aria-labelledby="services-hero-title"
      className="mx-auto w-full max-w-7xl py-4 sm:px-6 lg:px-8 mt-5"
    >
      <div className="p-5 w-full">
        <div className="w-full flex flex-col items-start justify-between gap-6 rounded-2xl bg-blue-100 px-6 py-8 sm:px-10 md:flex-row md:items-center">
          <div className="flex justify-start items-center gap-2">
            <h2 className="text-2xl font-bold tracking-tight text-pretty text-slate-950">
              Не нашли ответ на свой вопрос?
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-center gap-3">
            <button className="btn py-6 bg-blue-500 text-white rounded-lg">
              Получить консультацию
            </button>
            <Link
              to={"/"}
              className="flex justify-start items-center text-blue-500"
            >
              Посмотреть цены <ArrowUpRight className="shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
