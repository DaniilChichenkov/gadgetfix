import {
  ArrowUpRight,
  Smartphone,
  Tablet,
  Laptop,
  Watch,
  Gamepad2,
  ArrowDown,
  MoveDown,
  ChevronDown,
} from "lucide-react";
import { Link, useParams } from "react-router";
import { type ReactNode } from "react";

import imageExample from "~/src/smarthponeServices.png";

const categoriesConfig = [
  {
    icon: <Smartphone />,
    text: "Смартфоны",
    href: "/",
  },
  {
    icon: <Tablet />,
    text: "Плашнеты",
    href: "/",
  },
  {
    icon: <Laptop />,
    text: "Ноутбуки",
    href: "/",
  },
  {
    icon: <Gamepad2 />,
    text: "Консоли",
    href: "/",
  },
  {
    icon: <Watch />,
    text: "Умные часы",
    href: "/",
  },
];

// Device category selector
type DeviceCategoryCardProps = {
  text: string;
  icon?: ReactNode;
  isActive?: boolean;
} & ({ href: string; onClick?: never } | { href?: never; onClick: () => void });
export function DeviceCategoryCard({
  href,
  icon,
  text,
  isActive = false,
  onClick,
}: DeviceCategoryCardProps) {
  const className = `
    inline-flex min-h-20 min-w-0 flex-col
    items-center justify-center gap-2
    rounded-2xl border px-3 py-3 lg:py-6
    text-center text-xs font-medium transition-colors
    md:min-h-14 lg:flex-row md:gap-3 md:px-5 md:text-sm
    focus-visible:outline-2 focus-visible:outline-offset-2
    focus-visible:outline-blue-500
    ${
      isActive
        ? "border-blue-500 bg-blue-50 text-blue-500"
        : "border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-slate-50"
    }
  `;

  const content = (
    <>
      <span
        aria-hidden="true"
        className="
          grid size-6 shrink-0 place-items-center
          [&>svg]:size-full
          [&>img]:size-full [&>img]:object-contain
        "
      >
        {icon}
      </span>

      <span className="min-w-0 leading-tight">{text}</span>
    </>
  );

  if (href !== undefined) {
    return (
      <a
        href={href}
        aria-current={isActive ? "page" : undefined}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={className}
    >
      {content}
    </button>
  );
}

export default function DeviceCategoriesSection() {
  const { lang } = useParams();

  return (
    <section
      id="device-categories"
      aria-labelledby="device-categories-title"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 pt-6 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl p-4 sm:p-6">
        <div className="mb-6">
          <h2
            id="device-categories-title"
            className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl"
          >
            Что нужно отремонтировать?
          </h2>
          <p className="text-xs text-slate-700 mt-5">
            Выберите категорию устройств
          </p>

          <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-2 mt-2">
            {categoriesConfig.map((item) => (
              <DeviceCategoryCard
                key={`device-category-selector-${item.text}`}
                {...item}
              />
            ))}
          </div>
        </div>

        <div className="divider">
          <ChevronDown className="shrink-0" />
        </div>
      </div>
    </section>
  );
}
