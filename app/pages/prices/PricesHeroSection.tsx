import { Breadcrumbs } from "~/components";
import imageExample from "~/src/smarthponeServices.png";

import PricesHeroSectionSteps from "./PricesHeroSectionSteps";

const PricesHeroSection = ({
  title,
  description,
  image,
}: {
  title: string;
  description: string;
  image: string;
}) => {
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

        <div className="grid grid-cols-1 gap-6 p-5 sm:p-8 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-7 lg:p-12">
          {/* Breadcrumb and introduction */}
          <div className="lg:col-start-1 lg:row-start-1">
            <Breadcrumbs />

            <h1
              id="services-hero-title"
              className="max-w-xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl xl:text-[54px]"
            >
              {title}
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              {description}
            </p>
          </div>

          {/* Hero image */}
          <div className="relative mx-auto aspect-[4/3] w-full max-w-lg sm:aspect-[16/10] lg:col-start-2 lg:row-start-1 lg:row-span-3 lg:aspect-auto lg:max-w-none">
            <img
              src={imageExample}
              alt="Смартфон, ноутбук, планшет, игровая консоль и умные часы"
              className="h-full w-full object-contain object-center"
            />
          </div>

          {/* Steps */}
          <PricesHeroSectionSteps />
        </div>
      </div>
    </section>
  );
};

export default PricesHeroSection;
