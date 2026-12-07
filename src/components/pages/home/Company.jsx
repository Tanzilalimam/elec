
const companies = [
  { name: "samsung", type: "samsung" },
  { name: "OpenAI", type: "openai" },
  { name: "amazon", type: "amazon" },
  { name: "Tencent", type: "tencent" },
  { name: "Spotify", type: "spotify" },
];

function CompanyLogo({ type }) {
  switch (type) {
    case "samsung":
      return (
        <svg viewBox="0 0 120 42" className="w-26.25" aria-label="Samsung">
          <ellipse cx="60" cy="21" rx="59" ry="20" fill="currentColor" />
          <text
            x="60"
            y="25"
            fill="white"
            fontSize="15"
            fontWeight="900"
            textAnchor="middle"
            fontFamily="Arial, sans-serif"
            letterSpacing="-1"
          >
            SAMSUNG
          </text>
        </svg>
      );

    case "openai":
      return (
        <div className="flex items-center gap-1.5">
          <svg viewBox="0 0 40 40" className="w-8" aria-hidden="true">
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 4.5a8 8 0 0 1 7.8 6.2 8 8 0 0 1 6.4 9.1 8 8 0 0 1-2.4 11.4 8 8 0 0 1-11.8 3.2 8 8 0 0 1-11.7-3.2 8 8 0 0 1-2.4-11.4 8 8 0 0 1 6.4-9.1A8 8 0 0 1 20 4.5Z" />
              <path d="m20 4.5 0 9.3 8 4.6" />
              <path d="m34.2 19.8-8 4.6v9.2" />
              <path d="m20 34.5-8-4.6v-9.2" />
              <path d="m6 19.8 8 4.6" />
              <path d="m12.2 10.7 7.8 4.5 7.8-4.5" />
            </g>
          </svg>
          <span className="text-[25px] font-semibold tracking-tight">
            OpenAI
          </span>
        </div>
      );

    case "amazon":
      return (
        <svg viewBox="0 0 120 52" className="w-27.5" aria-label="Amazon">
          <text
            x="60"
            y="31"
            textAnchor="middle"
            fontSize="31"
            fontWeight="800"
            letterSpacing="-1.8"
            fill="currentColor"
            fontFamily="Arial, sans-serif"
          >
            amazon
          </text>
          <path
            d="M24 39 Q59 56 96 39"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M91 37 L98 39 L93 44"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tencent":
      return (
        <div className="whitespace-nowrap text-[21px] font-bold italic tracking-tight">
          Tencent <span className="font-black">腾讯</span>
        </div>
      );

    case "spotify":
      return (
        <div className="flex items-center gap-1.5">
          <svg viewBox="0 0 40 40" className="w-7.5" aria-hidden="true">
            <circle cx="20" cy="20" r="19" fill="currentColor" />
            <g
              fill="none"
              stroke="white"
              strokeLinecap="round"
              strokeWidth="2.5"
            >
              <path d="M9 14 Q21 10 31 16" />
              <path d="M10 20 Q21 16 29 22" />
              <path d="M12 26 Q21 23 27 28" />
            </g>
          </svg>
          <span className="text-[19px] font-bold tracking-tight">
            Spotify
          </span>
        </div>
      );

    default:
      return null;
  }
}

export default function Company() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto grid w-full max-w-285 grid-cols-2 items-center justify-items-center gap-x-8 gap-y-10 px-5 sm:grid-cols-3 lg:grid-cols-5 lg:px-0">

        {companies.map((company) => (
          <div
            key={company.type}
            className="flex min-h-12 items-center justify-center text-black1 transition-opacity duration-300 hover:opacity-50"
          >
            <CompanyLogo type={company.type} />
          </div>
        ))}

      </div>
    </section>
  );
}
