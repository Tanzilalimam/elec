import { Link } from "react-router-dom";

const articles = [
  {
    id: 1,
    title: "Our Category Choices for Top 10 Tech Gadgets in 2023",
    category: "Gadgets",
    date: "10 April 2023",
  },
  {
    id: 2,
    title: "How to Choose the Right Laptop for Your Needs: Our Expert Says",
    category: "Tips",
    date: "12 April 2023",
  },
  {
    id: 3,
    title: "High Quality vs Price: Why You Should Upgrade to A Smart TV?",
    category: "Review",
    date: "16 April 2023",
  },
];

function ArticleCard({ article }) {
  return (
    <Link
      to="/blog"
      aria-label={`Read: ${article.title}`}
      className="
        group flex h-full flex-col rounded-[20px]
        border border-transparent p-0
        transition-all duration-300 ease-in-out
        hover:-translate-y-2 hover:border-[#dedede]
      "
    >
      {/* Article image */}
      <div className="aspect-[1.08/1] w-full overflow-hidden rounded-[20px] bg-white1">
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]" />
      </div>

      {/* Article title */}
      <h3 className="mt-6 min-h-13 text-[18px] font-bold leading-[1.3] text-black1">
        {article.title}
      </h3>

      {/* Category and date */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
        <span className="rounded-[9px] bg-orange1 px-4 py-1.75 text-[13px] font-semibold text-white transition-colors duration-300 group-hover:bg-[#e84e3b]">
          {article.category}
        </span>

        <span className="flex items-center gap-2 text-[11px] text-[#686868]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path
              d="M12 6v6l4 2"
              fill="none"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          {article.date}
        </span>
      </div>
    </Link>
  );
}

export default function TechTalk() {
  return (
    <section className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-285 px-5 md:px-0">

        {/* Section heading */}
        <div className="mb-9 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-pops text-[26px] font-bold leading-tight text-black1 md:text-[28px]">
              Tech Talk
            </h2>

            <p className="mt-4 font-monts text-sm leading-relaxed text-[#555555] md:text-[15px]">
              Stay up to date with the latest trends, reviews, and insights from our experts.
            </p>
          </div>

          <Link
            to="/blog"
            className="mb-0.5 flex shrink-0 items-center gap-3 font-pops text-[13px] font-semibold text-orange1 transition-all duration-300 hover:gap-5"
          >
            View All
            <span className="text-xl leading-none" aria-hidden="true">
              ⟶
            </span>
          </Link>
        </div>

        {/* Article cards */}
        <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-3 lg:gap-9">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

      </div>
    </section>
  );
}
