import { ArrowRight, Battery, Info } from "lucide-react";

const PricesTable = () => {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-300 shadow-sm">
      <table className="min-w-full divide-y-2 divide-gray-200">
        <thead className="ltr:text-left rtl:text-right">
          <tr className="*:font-medium *:text-gray-900">
            <th className="px-3 py-2 whitespace-nowrap">Услуга</th>
            <th className="px-3 py-2 whitespace-nowrap">Стоимость от</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          <tr className="*:text-gray-900 *:first:font-medium">
            <td className="px-3 py-2 whitespace-nowrap">
              <div className="w-full flex justify-start items-center gap-x-2">
                <div className="bg-blue-100 p-1 rounded-lg">
                  <Battery className="rounded-lg shrink-0" />
                </div>
                <p>Замена аккумулятора</p>
              </div>
            </td>
            <td className="px-3 py-2 whitespace-nowrap">$45</td>
            <td className="px-3 py-2 whitespace-nowrap flex justify-end">
              <button className="btn bg-white border border-blue-500 text-blue-500 rounded-lg">
                Узнать точную стоимость <ArrowRight />
              </button>
            </td>
          </tr>

          <tr className="*:text-gray-900 *:first:font-medium">
            <td className="px-3 py-2 whitespace-nowrap">
              <div className="w-full flex justify-start items-center gap-x-2">
                <div className="bg-blue-100 p-1 rounded-lg">
                  <Battery className="rounded-lg shrink-0" />
                </div>
                <p>Замена аккумулятора</p>
              </div>
            </td>
            <td className="px-3 py-2 whitespace-nowrap">$45</td>
            <td className="px-3 py-2 whitespace-nowrap flex justify-end">
              <button className="btn bg-white border border-blue-500 text-blue-500 rounded-lg">
                Узнать точную стоимость <ArrowRight />
              </button>
            </td>
          </tr>

          <tr className="*:text-gray-900 *:first:font-medium">
            <td className="px-3 py-2 whitespace-nowrap">
              <div className="w-full flex justify-start items-center gap-x-2">
                <div className="bg-blue-100 p-1 rounded-lg">
                  <Battery className="rounded-lg shrink-0" />
                </div>
                <p>Замена аккумулятора</p>
              </div>
            </td>
            <td className="px-3 py-2 whitespace-nowrap">$45</td>
            <td className="px-3 py-2 whitespace-nowrap flex justify-end">
              <button className="btn bg-white border border-blue-500 text-blue-500 rounded-lg">
                Узнать точную стоимость <ArrowRight />
              </button>
            </td>
          </tr>

          <tr className="*:text-gray-900 *:first:font-medium">
            <td className="px-3 py-2 whitespace-nowrap">
              <div className="w-full flex justify-start items-center gap-x-2">
                <div className="bg-blue-100 p-1 rounded-lg">
                  <Battery className="rounded-lg shrink-0" />
                </div>
                <p>Замена аккумулятора</p>
              </div>
            </td>
            <td className="px-3 py-2 whitespace-nowrap">$45</td>
            <td className="px-3 py-2 whitespace-nowrap flex justify-end">
              <button className="btn bg-white border border-blue-500 text-blue-500 rounded-lg">
                Узнать точную стоимость <ArrowRight />
              </button>
            </td>
          </tr>

          <tr className="*:text-gray-900 *:first:font-medium">
            <td className="px-3 py-2 whitespace-nowrap">
              <div className="w-full flex justify-start items-center gap-x-2">
                <div className="bg-blue-100 p-1 rounded-lg">
                  <Battery className="rounded-lg shrink-0" />
                </div>
                <p>Замена аккумулятора</p>
              </div>
            </td>
            <td className="px-3 py-2 whitespace-nowrap">$45</td>
            <td className="px-3 py-2 whitespace-nowrap flex justify-end">
              <button className="btn bg-white border border-blue-500 text-blue-500 rounded-lg">
                Узнать точную стоимость <ArrowRight />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

const PricesList = () => {
  return (
    <section
      id="device-categories"
      aria-labelledby="device-categories-title"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 pb-6 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl border border-blue-100 p-4 sm:p-6">
        <div className="mb-6">
          <h2
            id="device-categories-title"
            className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl"
          >
            Ремонт смартфонов
          </h2>

          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Выберите услугу - уточним стоимость по бренду и модели.
          </p>
        </div>

        <PricesTable />

        <div className="w-full rounded-lg bg-blue-100 mt-5 py-1 md:py-2 px-4 flex justify-start items-center gap-x-3">
          <Info className="text-blue-500 shrink-0" />
          <p className="text-sm">
            Стоимость зависит от модели и выбранных деталей.
          </p>
        </div>
      </div>

      <section className="mx-auto w-full mt-5">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-blue-100 px-6 py-8 sm:px-10 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-pretty text-slate-950">
              Не нашли нужную услугу?
            </h2>
            <p className="mt-1 text-pretty text-slate-950">
              Поможем разобраться и рассчитать стоимость ремонта.
            </p>
          </div>
          <button className="btn py-6 bg-blue-500 text-white rounded-lg">
            Получить консультацию
          </button>
        </div>
      </section>
    </section>
  );
};

export default PricesList;
