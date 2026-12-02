const ArticlesSelector = () => {
  return (
    <section
      aria-labelledby="services-hero-title"
      className="mx-auto w-full max-w-7xl py-4 sm:px-6 lg:px-8"
    >
      <div className="w-full p-5">
        <h2
          id="device-problems-title"
          className="max-w-2xl text-2xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-[34px]"
        >
          Все статьи
        </h2>

        <div className="w-full grid grid-cols-1 lg:grid-cols-3 lg:gap-x-20">
          {/* Search */}
          <label className="input rounded-3xl mt-3 lg:mt-5 lg:col-start-3">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input type="search" required placeholder="Поиск по статьям" />
          </label>

          {/* Categories selector */}
          <div className="w-full flex justify-start items-center gap-3 overflow-x-scroll overflow-y-hidden mt-3 lg:mt-5 lg:col-start-1 lg:col-span-2 lg:row-start-1">
            <button className="btn btn-sm bg-blue-500 text-white rounded-lg">
              Все статьи
            </button>
            <button className="btn btn-sm rounded-lg bg-white">
              Все статьи
            </button>
            <button className="btn btn-sm rounded-lg bg-white">
              Все статьи
            </button>
            <button className="btn btn-sm rounded-lg bg-white">
              Все статьи
            </button>
            <button className="btn btn-sm rounded-lg bg-white">
              Все статьи
            </button>
            <button className="btn btn-sm rounded-lg bg-white">
              Все статьи
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArticlesSelector;
