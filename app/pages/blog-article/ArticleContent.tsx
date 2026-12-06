import imageExample from "~/src/smarthponeServices.png";
import imageBeforeExample from "~/src/phoneBefore.png";
import imageAfterExample from "~/src/phoneAfter.png";

type GalleryImage = {
  imageSrc: string;
  imageDesc: string;
};

type ImageGalleryProps = {
  images: GalleryImage[];
};

const BlogArticleContentImageGallery = ({ images }: ImageGalleryProps) => {
  if (!images.length) return null;

  const gridColumns =
    images.length === 1
      ? "grid-cols-1"
      : images.length === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid w-full mt-2 gap-4 ${gridColumns}`}>
      {images.map((image, index) => (
        <figure key={`${image.imageSrc}-${index}`} className="min-w-0">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-blue-50">
            <img
              src={image.imageSrc}
              alt={image.imageDesc}
              className="h-full w-full object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>

          {image.imageDesc && (
            <figcaption className="mt-2 text-center text-sm leading-relaxed text-slate-500">
              {image.imageDesc}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
};

const BlogArticleContentText = ({ content }: { content: string }) => {
  return (
    <p className="mt-2 max-w-lg text-base text-slate-600 sm:text-lg">
      {content}
    </p>
  );
};

const BlogArticleContentHeader = ({
  header,
  withMargin = true,
}: {
  header: string;
  withMargin?: boolean;
}) => {
  return (
    <h2
      id="device-problems-title"
      className={`max-w-2xl text-2xl leading-tight font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-[34px] ${withMargin ? "mt-5" : null}`}
    >
      {header}
    </h2>
  );
};

// Dummy data for testing
const blogArticles = [
  {
    category: "Screen Repair",
    header: "iPhone 15 Pro Screen Replacement",
  },
  {
    category: "Battery Replacement",
    header: "Restoring the Battery Life of an iPhone 13",
  },
  {
    category: "Charging Port Repair",
    header: "Samsung Galaxy S24 Charging Port Replacement",
  },
];
const BlogArticleContent = () => {
  return (
    <section
      aria-labelledby="services-hero-title"
      className="mx-auto w-full max-w-7xl py-4 sm:px-6 lg:px-8"
    >
      <div className="px-5 relative">
        <div className="w-full grid grid-cols-1 md:grid-cols-4">
          {/* Selector */}
          <select
            defaultValue="В этой статье"
            className="select bg-blue-50 rounded-lg border-none font-semibold md:hidden flex fle-col gap-y-3"
          >
            <option disabled={true}>В этой статье</option>
            <option>Что показала диагностика</option>
            <option>Почему заменили дисплей целиком</option>
            <option>Результат ремонта</option>
          </select>

          {/* Article guide */}
          <div className="w-full hidden md:block sticky top-3 self-start">
            <h3 className="leading-tight font-extrabold tracking-tight text-slate-950 text-lg lg:text-xl">
              В этой статье
            </h3>
            <div className="flex flex-col items-start gap-1 mt-2">
              <a
                href=""
                className="text-sm text-slate-950 leading-relaxed &:after"
              >
                Что показала диагностика
              </a>
              <a href="" className="text-sm text-slate-600 leading-relaxed">
                Что показала диагностика
              </a>
              <a
                href=""
                className="text-xs lg:text-sm text-slate-950 leading-relaxed relative after:absolute after:bottom-0
                           after:left-0 after:w-full after:h-0.5
                           after:bg-blue-500 after:content-['']"
              >
                Что показала диагностика
              </a>
              <a
                href=""
                className="text-xs lg:text-sm text-slate-600 leading-relaxed"
              >
                Что показала диагностика
              </a>
              <a
                href=""
                className="text-xs lg:text-sm text-slate-600 leading-relaxed"
              ></a>
            </div>
          </div>

          <div className="flex flex-col mt-5 md:mt-0 md:col-start-2 md:col-span-3 md:pl-5">
            <BlogArticleContentHeader
              withMargin={false}
              header="Что показала диагностика"
            />
            <BlogArticleContentText content="После удара на экране Iphone 13 появилась полоса, а правый край перестал реагировать на касания." />
            <BlogArticleContentHeader header="Что показала диагностика" />
            <BlogArticleContentText content="После удара на экране Iphone 13 появилась полоса, а правый край перестал реагировать на касания." />
            <BlogArticleContentHeader header="Что показала диагностика" />
            <BlogArticleContentText content="После удара на экране Iphone 13 появилась полоса, а правый край перестал реагировать на касания." />
            <BlogArticleContentHeader header="Результат ремонта" />
            <BlogArticleContentImageGallery
              images={[
                { imageSrc: imageBeforeExample, imageDesc: "До ремонта" },
                { imageSrc: imageAfterExample, imageDesc: "После ремонта" },
              ]}
            />

            {/* CTA */}
            <section className="mx-auto w-full mt-5">
              <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-blue-100 px-6 py-8 sm:px-10 md:flex-row md:items-center">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-pretty text-slate-950">
                    Похожая проблема?
                  </h2>
                  <p className="mt-1 text-pretty text-slate-950">
                    Узнайте сколько это стоит
                  </p>
                </div>
                <button className="btn py-6 bg-blue-500 text-white rounded-lg">
                  Узнать стоимость
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogArticleContent;
