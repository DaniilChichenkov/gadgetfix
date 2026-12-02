import { ArrowDown, ArrowRight } from "lucide-react";

const PricesHeroSectionSteps = () => {
  return (
    <div className="w-full mobile-m:w-10/12 mobile-l:w-9/12 md:w-full flex justify-between md:justify-start md:gap-x-5 items-center">
      <div className="flex flex-col md:flex-row items-center justify-start text-[12px] text-slate-950 md:gap-x-2 gap-y-1">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex justify-center items-center">
          1
        </div>
        <p className="font-semibold">Устройство</p>
      </div>
      <ArrowRight className="shrink-0" />
      <div className="flex flex-col md:flex-row items-center justify-start text-[12px] text-slate-950 md:gap-x-2 gap-y-1">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex justify-center items-center">
          2
        </div>
        <p className="font-semibold">Услуга</p>
      </div>
      <ArrowRight className="shrink-0" />
      <div className="flex flex-col md:flex-row items-center justify-start text-[12px] text-slate-950 md:gap-x-2 gap-y-1">
        <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex justify-center items-center">
          3
        </div>
        <p className="font-semibold">Стоимость</p>
      </div>
    </div>
  );
};

export default PricesHeroSectionSteps;
