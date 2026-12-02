import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import imageExample from "~/src/smarthponeServices.png";

const ArticleListItem = ({
  category,
  header,
}: {
  category: string;
  header: string;
}) => {
  return (
    <article className="relative overflow-hidden rounded-xl bg-white shadow-xs ring-1 ring-gray-200 transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-600">
      <img
        alt=""
        src={`${imageExample}?auto=format&fit=crop&q=80&w=1160`}
        className="aspect-video w-full object-cover"
      />
      <div className="p-5">
        <div className="w-full flex justify-between items-center">
          <p className="badge p-3 bg-blue-100 text-blue-500 rounded-xl">
            {category}
          </p>
          <p className="text-sm text-slate-600">5 мин</p>
        </div>
        <h3 className="mt-1 text-lg font-semibold text-gray-900">
          <a
            href="#"
            className="after:absolute after:inset-0 focus-visible:outline-none mt-2"
          >
            {header}
          </a>
        </h3>
        <Link
          to={"/ru/blog/1"}
          className="flex justify-start items-center gap-2 mt-5 text-blue-500"
        >
          Читать
          <ArrowUpRight />
        </Link>
      </div>
    </article>
  );
};

export default ArticleListItem;
