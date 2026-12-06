import { Breadcrumbs } from "~/components";

import {
  FeaturedCase,
  WorkCasesSelector,
  WorksList,
  WorksPaggination,
} from "~/pages/ourWorks";

import { RepairPreFooter, RepairFaqAndGuidesSection } from "~/pages/services";

const OurWorksRoute = () => {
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
            Наши работы
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
            Посмотрите, с чем нам приходят и как выглядит техника после ремонта.
          </p>
        </div>
      </section>

      <FeaturedCase />
      <WorkCasesSelector />
      <WorksList />
      <WorksPaggination />
      <RepairFaqAndGuidesSection />
      <RepairPreFooter />
    </>
  );
};

export default OurWorksRoute;
