import imageExample from "~/src/phoneBefore.png";

import phoneAfter from "~/src/phoneAfter.png";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";

// Data for testing purpopses, I think this is how it will be represented in database
const dummyData = {
  resultTitle: "Новое стекло на родной рамке",
  resultDesc: "Сохранили камеры Iphone 14 Pro. Стекло прилегает без зазоров.",
  photoBefore: imageExample,
  photoAfter: phoneAfter,
  resultsChecklist: {
    checklistTitle: "Проверка после сборки",
    checklistItems: [
      "Камеры фокусируются",
      "Вспышка срабатывает",
      "Беспроводная зарядка работает",
      "Кмеры фокусируются",
      "Всышка срабатывает",
      "Бспроводная зарядка работает",
    ],
  },
};
const IndividualCaseContentResult = () => {
  return (
    <section
      aria-labelledby="services-hero-title"
      className="mx-auto w-full max-w-7xl sm:px-6 lg:px-8 mt-10"
    >
      <div className="divider m-0 p-0 hidden md:flex"></div>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 md:grid-rows-3 md:gap-x-4 px-5 md:mt-10">
        {/* Title container */}
        <div className="w-full lg:w-10/12 xl:w-8/12 md:col-start-2">
          <p className="badge bg-blue-100 text-blue-500 rounded-lg p-2">
            Результат ремонта
          </p>
          <h2
            id="device-categories-title"
            className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl mt-2"
          >
            {dummyData.resultTitle}
          </h2>
          <p className="text-md leading-relaxed text-slate-600 mt-1">
            {dummyData.resultDesc}
          </p>
        </div>

        {/* Image container */}
        <div className="w-full md:col-start-1 md:row-start-1 md:row-span-2 xl:row-end-4">
          <figure
            className="diff aspect-16/9 w-full min-h-[20rem] xl:min-h-[30rem] relative rounded-xl mt-4 md:mt-0"
            tabIndex={0}
          >
            <p className="badge absolute top-2 left-2 z-100">До</p>
            <p className="badge absolute top-2 right-2 z-100">После</p>
            <div className="diff-item-1" role="img" tabIndex={0}>
              <img alt="daisy" src={dummyData.photoBefore} />
            </div>
            <div className="diff-item-2" role="img">
              <img alt="daisy" src={dummyData.photoAfter} />
            </div>
            <div className="diff-resizer"></div>
          </figure>
          <div className="w-full lg:flex justify-start items-center text-sm leading-relaxed text-slate-600 mt-2 hidden">
            <ArrowLeft className="p-0 m-0" />
            <ArrowRight className="p-0 m-0" />
            <p className="ml-2">Потяните разделитель для сравнения</p>
          </div>
          <div className="w-full flex justify-start items-center text-sm leading-relaxed text-slate-600 mt-2 lg:hidden">
            <p className="ml-2">
              Нажмите на разные стороны для сравнения для сравнения
            </p>
          </div>
        </div>

        {/* Results check */}
        <div className="w-full lg:w-10/12 xl:w-8/12 mt-3 md:col-start-2 md:row-start-2 md:max-h-[10rem] overflow-scroll">
          <h3
            id="device-categories-title"
            className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl"
          >
            {dummyData.resultsChecklist.checklistTitle}
          </h3>
          <ul className="w-full mt-1">
            {dummyData.resultsChecklist.checklistItems.map((item, i, arr) => (
              <li
                className="pl-1"
                key={`${dummyData.resultTitle}-checklist-${item}`}
              >
                <div className="w-full flex justify-start items-center gap-2 text-sm">
                  <Check className="text-blue-500 shrink-0" />{" "}
                  <p className="text-slate-600 leading-relaxed">{item}</p>
                </div>
                {i < arr.length - 1 ? (
                  <div className="divider m-0 p-0"></div>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        {/* Cta */}
        <section className="mx-auto w-full mt-5 md:col-span-2 xl:col-span-1">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-blue-100 px-6 py-8 sm:px-10 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-pretty text-slate-950">
                Похожая проблема?
              </h2>
            </div>
            <button className="btn py-6 bg-blue-500 text-white rounded-lg">
              Узнать стоимость <ArrowUpRight />
            </button>
          </div>
        </section>
      </div>
    </section>
  );
};

export default IndividualCaseContentResult;
