import {
  PricesHeroSection,
  DeviceCategoriesSection,
  PricesList,
} from "~/pages/prices";
import { RepairFaqAndGuidesSection, RepairPreFooter } from "~/pages/services";

import imageExample from "~/src/smarthponeServices.png";
import type { Route } from "./+types/prices";

export const loader = async () => {
  // Return dummy data for now
  return {
    hero: {
      title: "Цены на ремонт электроники",
      description:
        "Выберите устройство и услугу. Узнайте точную стоимость для вашей модели.",
      image: imageExample,
    },
    faq: {},
  };
};

const PricesRoute = ({ loaderData }: Route.ComponentProps) => {
  return (
    <>
      <PricesHeroSection
        title={loaderData.hero.title}
        description={loaderData.hero.description}
        image={loaderData.hero.image}
      />
      <DeviceCategoriesSection />
      <PricesList />
      <RepairFaqAndGuidesSection />
      <RepairPreFooter />
    </>
  );
};

export default PricesRoute;
