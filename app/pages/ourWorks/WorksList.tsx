import phoneBefore from "~/src/phoneBefore.png";
import phoneAfter from "~/src/phoneAfter.png";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

const WorksListItem = () => {
  return (
    <li className="w-full border border-slate-200 rounded-xl p-2">
      <Link to={`/ru/our-works/1`}>
        {/* Images */}
        <div className="w-full grid grid-cols-2 gap-2">
          <div className="w-full relative">
            <img
              src={phoneBefore}
              alt="#"
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="badge absolute left-2 bottom-2">До</div>
          </div>
          <div className="w-full relative">
            <img
              src={phoneAfter}
              alt="#"
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="badge absolute left-2 bottom-2">После</div>
          </div>
        </div>

        {/* Text */}
        <div className="w-full flex justify-between items-center px-2">
          <div>
            <h2
              id="device-problems-title"
              className="text-xl leading-tight font-bold tracking-tight text-slate-950 mt-2"
            >
              Iphone 14 Pro
            </h2>

            <p className="text-sm leading-relaxed text-slate-600 text-start">
              Замена дисплея.
            </p>
          </div>

          <div className="text-blue-500">
            <ArrowRight className="shrink-0" />
          </div>
        </div>
      </Link>
    </li>
  );
};

const WorksList = () => {
  return (
    <section aria-label="Статья" className="mobile-m:px-4 sm:px-6 lg:px-8">
      <div className="relative isolate mx-auto max-w-7xl rounded-3xl">
        <ul className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-3">
          <WorksListItem />
          <WorksListItem />
          <WorksListItem />
          <WorksListItem />
        </ul>
      </div>
    </section>
  );
};

export default WorksList;
