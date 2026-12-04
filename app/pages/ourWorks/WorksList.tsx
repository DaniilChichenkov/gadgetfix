import phoneBefore from "~/src/phoneBefore.png";
import phoneAfter from "~/src/phoneAfter.png";

const WorksListItem = () => {
  return (
    <li className="w-full border border-slate-400 rounded-xl overflow-hidden">
      <div className="w-full grid grid-cols-2 gap-2">
        <div className="w-full relative">
          <img
            src={phoneBefore}
            alt="#"
            className="w-full h-full object-cover"
          />
          <div className="badge absolute left-2 bottom-2">До</div>
        </div>
        <div className="w-full relative">
          <img
            src={phoneAfter}
            alt="#"
            className="w-full h-full object-cover"
          />
          <div className="badge absolute left-2 bottom-2">После</div>
        </div>
      </div>
    </li>
  );
};

const WorksList = () => {
  return (
    <section aria-label="Статья" className="mobile-m:px-4 sm:px-6">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-3xl">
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
