import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import imageExample from "~/src/smarthponeServices.png";

import ArticleListItem from "./ArticleListItem";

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
    category: "Water Damage",
    header: "MacBook Air Repair After a Coffee Spill",
  },
  {
    category: "Laptop Maintenance",
    header: "Fixing Overheating Issues on a Gaming Laptop",
  },
  {
    category: "Charging Port Repair",
    header: "Samsung Galaxy S24 Charging Port Replacement",
  },
  {
    category: "Motherboard Repair",
    header: "Bringing a Dead MacBook Pro Back to Life",
  },
  {
    category: "Back Glass Replacement",
    header: "Replacing the Shattered Back Glass of an iPhone 14",
  },
  {
    category: "Data Recovery",
    header: "Recovering Important Files From a Damaged SSD",
  },
  {
    category: "Console Repair",
    header: "PlayStation 5 HDMI Port Replacement",
  },
  {
    category: "Computer Upgrade",
    header: "Improving Laptop Performance With an SSD and RAM Upgrade",
  },
];
const ArticlesList = () => {
  return (
    <section
      aria-labelledby="services-hero-title"
      className="mx-auto w-full max-w-7xl py-4 sm:px-6 lg:px-8 pt-0"
    >
      <div className="w-full px-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-5 gap-x-5 items-start">
        {blogArticles.map((article) => (
          <ArticleListItem
            key={article.header}
            header={article.header}
            category={article.category}
          />
        ))}
      </div>
    </section>
  );
};

export default ArticlesList;
