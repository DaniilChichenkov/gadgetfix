import { ArrowDown, ArrowRight } from "lucide-react";

const PricesHeroSectionSteps = () => {
  return (
    <div className="w-full md:w-6/12 lg:w-10/12 xl:w-8/12 grid grid-cols-5 items-center">
      <div className="flex flex-col items-center justify-start w-full text-[12px] text-slate-950">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex justify-center items-center">
          1
        </div>
        <p className="font-semibold">Устройство</p>
      </div>
      <ArrowRight className="mx-auto" />
      <div className="flex flex-col items-center justify-start w-full text-[12px] text-slate-950">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex justify-center items-center">
          2
        </div>
        <p className="font-semibold">Услуга</p>
      </div>
      <ArrowRight className="mx-auto" />
      <div className="flex flex-col items-center justify-start w-full text-[12px] text-slate-950">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex justify-center items-center">
          3
        </div>
        <p className="font-semibold">Стоимость</p>
      </div>
    </div>
  );
};

export default PricesHeroSectionSteps;
