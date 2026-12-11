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
    <div className="card card-xs md:card-sm bg-base-100 w-full mx-auto md:m-0 shadow-sm cursor-pointer">
      <figure className="relative min-h-[10rem]">
        <img
          src={imageExample}
          alt="Blog"
          className="object-cover object-top absolute w-full h-full inset-0 aspect-video"
        />
      </figure>
      <div className="card-body rounded-t-xl w-full">
        <div className="w-full flex justify-start gap-5 items-center">
          <p className="badge p-3 bg-blue-100 text-blue-500 rounded-xl grow-0">
            {category}
          </p>
          <p className="text-sm text-slate-600 grow-0">5 мин</p>
        </div>
        <h2 className="card-title">{header}</h2>
        <div className="card-actions justify-end">
          <p className="flex text-blue-500 text-sm grow-0">
            Читать
            <ArrowUpRight />
          </p>
        </div>
      </div>
    </div>
  );
};

export default ArticleListItem;

{
  /*<Link
  to={`/ru/blog/1`}
  className="relative overflow-hidden rounded-xl bg-white shadow-xs ring-1 ring-gray-200 transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-indigo-600"
>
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
      <p className="after:absolute after:inset-0 focus-visible:outline-none mt-2">
        {header}
      </p>
    </h3>
    <div className="flex justify-start items-center gap-2 mt-5 text-blue-500">
      Читать
      <ArrowUpRight />
    </div>
  </div>
</Link>*/
}
