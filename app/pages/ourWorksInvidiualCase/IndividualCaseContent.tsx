import imageExample from "~/src/phoneBefore.png";

const IndividualCaseContentItem = () => {
  return (
    <div className="w-full">
      <img
        className="w-full object-cover aspect-video rounded-xl"
        src={imageExample}
        alt="#"
      />
      <div className="w-full flex justify-start items-center px-2 mt-4">
        <p className="text-blue-500 font-semibold text-2xl">01</p>
        <div className="divider divider-horizontal"></div>
        <div>
          <h3 className="text-balance text-xl font-extrabold leading-[1.08] tracking-tight text-slate-950">
            Сняли разбитое стекло
          </h3>
          <p className="text-md leading-relaxed text-slate-600 mt-1">
            Родную рамку и камеру сохранили
          </p>
        </div>
      </div>
    </div>
  );
};

const IndividualCaseContent = () => {
  return (
    <section
      aria-labelledby="services-hero-title"
      className="mx-auto w-full max-w-7xl sm:px-6 lg:px-8"
    >
      <div className="px-5 relative">
        <h2
          id="device-categories-title"
          className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl"
        >
          Дневник ремонта
        </h2>

        <div className="w-full grid grid-cols-1 mt-5 md:grid-cols-2 gap-x-5 gap-y-10">
          <IndividualCaseContentItem />
          <IndividualCaseContentItem />
          <IndividualCaseContentItem />
          <IndividualCaseContentItem />
        </div>
      </div>
    </section>
  );
};

export default IndividualCaseContent;
