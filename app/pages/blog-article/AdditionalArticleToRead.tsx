import imageExample from "~/src/smarthponeServices.png";

const AdditionalArticleToRead = () => {
  return (
    <li className="relative w-full md:w-8/12 lg:w-6/12 xl:w-5/12 flex items-center gap-4 rounded-lg p-2 hover:bg-gray-50 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-600">
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-medium text-gray-900">
          <a
            href="#"
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            How we cut page load time in half
          </a>
        </h3>
        <p className="mt-1 text-xs text-gray-500">
          <time dateTime="2026-02-10">10 Feb 2026</time>
        </p>
      </div>
      <img
        alt=""
        src={`${imageExample}?auto=format&fit=crop&q=80&w=1160`}
        className="size-16 shrink-0 rounded-lg object-cover"
      />
    </li>
  );
};

export default AdditionalArticleToRead;
