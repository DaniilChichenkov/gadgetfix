import { ArrowUpRight } from "lucide-react";
import imageExample from "~/src/phoneAfter.png";

export const FeaturedArticle = () => {
  return (
    <section aria-label="Статья" className="mobile-m:px-4 sm:px-6">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-100 bg-blue-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/70 to-blue-100/60"
        />

        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] lg:gap-x-8">
          {/* Heading */}
          <div
            className="min-w-0 row-start-2 md:col-start-1 md:row-start-1 md:mt-0 xl:row-start-2 p-5 sm:p-8 lg:p-10
"
          >
            <p className="mb-2 text-xs font-semibold tracking-widest text-white bg-blue-500 badge rounded-xl p-3 uppercase flex items-center gap-2">
              Случай ремонта
            </p>

            <h2 className="text-2xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-[34px]">
              После падения:
              <span className="block">как мы восстанавливали экран iPhone</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 text-start">
              Показываем повреждения, объясняем выбор деталей и проверяем
              устройство после ремонта.
            </p>

            <button className="btn bg-blue-500 rounded-lg text-white btn-wide mt-5">
              Читать
              <ArrowUpRight className="shrink-0" />
            </button>
          </div>

          {/* Image */}
          <div className="relative row-start-1 min-w-0 overflow-hidden rounded-lg md:col-start-2 md:row-span-3 md:row-start-1">
            {/* Decorative background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[90%] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/70"
            />

            <img
              src={imageExample}
              alt="Смартфон с защитным стеклом и гибкой защитной плёнкой"
              width={1254}
              height={1254}
              loading="lazy"
              decoding="async"
              className="relative block h-auto w-full object-cover rounded-lg md:absolute md:inset-0 md:h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArticle;
