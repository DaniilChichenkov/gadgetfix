import imageExample from "~/src/phoneAfter.png";

const dummyData = [
  {
    photo: imageExample,
    title: "Мастер по ремонту",
    desc: "Диагностика и восстановление техники",
  },
  {
    photo: imageExample,
    title: "Специалист по работе с клиентами",
    desc: "Консультация и связь с клиентами",
  },
  {
    photo: imageExample,
    title: "Мастер по ремонт",
    desc: "Диагностика и восстановление техники",
  },
  {
    photo: imageExample,
    title: "Специалист по аботе с клиентами",
    desc: "Консультация и связь с клиентами",
  },
  {
    photo: imageExample,
    title: "Мастер по рмонту",
    desc: "Диагностика и восстановление техники",
  },
  {
    photo: imageExample,
    title: "Специалист по работ с клиентами",
    desc: "Консультация и связь с клиентами",
  },
];
const AboutWorkersAndApproach = () => {
  return (
    <section
      aria-labelledby="services-hero-title"
      className="mx-auto w-full max-w-7xl py-4 sm:px-6 lg:px-8"
    >
      <div className="w-full px-5 md:p-5 grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
        {/* List of workers */}
        <div className="w-full mt-5">
          <h2
            id="device-problems-title"
            className="max-w-2xl text-2xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-[34px]"
          >
            Люди мастерской
          </h2>

          <ul className="w-full grid grid-cols-1 mobile-m:grid-cols-2 mt-3 gap-5">
            {dummyData.map((person) => (
              <li className="w-full" key={person.title}>
                <img
                  src={person.photo}
                  className="w-full aspect-video rounded-xl object-cover mobile-m:min-h-[7rem] object-center"
                  alt="#"
                />
                <h3 className="max-w-2xl mt-1 text-xl mobile-m:text-md leading-tight font-bold tracking-tight text-slate-950">
                  {person.title}
                </h3>
                <p className="max-w-lg mt-1 text-sm leading-relaxed text-slate-600">
                  {person.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Our approach */}
        <div className="w-full lg:ml-10 lg:w-10/12 xl:w-8/12 mt-10 md:mt-5 sticky self-start top-5">
          <h2
            id="device-problems-title"
            className="max-w-2xl text-2xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-[34px]"
          >
            Наш подход
          </h2>

          <ul className="w-full mt-3">
            <li className="w-full flex justify-start items-center gap-3">
              <p className="font-bold text-blue-500 text-2xl">01</p>
              <p className="font-semibold leading-relaxed text-slate-600 text-md">
                Объясняем причину поломки
              </p>
            </li>
            <div className="divider m-0 p-0 mt-2"></div>
            <li className="w-full flex justify-start items-center gap-3 mt-2">
              <p className="font-bold text-blue-500 text-2xl">02</p>
              <p className="font-semibold leading-relaxed text-slate-600 text-md">
                Согласуем цену до ремонта
              </p>
            </li>
            <div className="divider m-0 p-0 mt-2"></div>
            <li className="w-full flex justify-start items-center gap-3 mt-2">
              <p className="font-bold text-blue-500 text-2xl">03</p>
              <p className="font-semibold leading-relaxed text-slate-600 text-md">
                Проверяем технику перед выдачей
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutWorkersAndApproach;
