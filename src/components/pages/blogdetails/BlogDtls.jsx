import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import dummyData from "../../../dummy/dummyData";

import {
  FaSearch,
  FaUser,
  FaClock,
  FaComment,
  FaThumbsUp,
  FaChevronRight,
  FaChevronLeft,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

const categories = [
  "Tech News",
  "Product Reviews",
  "How-To Guides",
  "Lifestyle",
  "Emerging Technologies",
];

const tags = [
  "Tech",
  "Trends",
  "Innovation",
  "Tips",
  "Gadget",
  "Guide",
  "Gadget Review",
];

const initialComments = [
  {
    id: 1,
    name: "Angela Powers",
    date: "2 months ago",
    text: "Thanks for this informative article! I'm particularly excited about the potential of 5G connectivity to enable new applications and transform industries. It's amazing to think about the possibilities that this technology could unlock.",
    likes: 12,
  },
  {
    id: 2,
    name: "Edward Paul",
    date: "1 month ago",
    text: "I'm glad you mentioned blockchain as one of the latest tech trends to watch. I believe this technology has the potential to revolutionize many industries, from finance and healthcare to supply chain management and beyond.",
    likes: 8,
  },
  {
    id: 3,
    name: "Emilia Chen",
    date: "1 month ago",
    text: "I appreciate the overview of the latest tech trends. As someone who is interested in emerging technologies, I find it helpful to have a broad understanding of what's happening in the industry.",
    likes: 6,
  },
  {
    id: 4,
    name: "Michael Smith",
    date: "3 weeks ago",
    text: "Artificial intelligence and edge computing are particularly interesting topics. Great explanation!",
    likes: 4,
  },
  {
    id: 5,
    name: "Sophia Williams",
    date: "2 weeks ago",
    text: "Really useful article. Looking forward to reading more technology updates.",
    likes: 3,
  },
  {
    id: 6,
    name: "Daniel Brown",
    date: "1 week ago",
    text: "The section about augmented reality was my favorite. Thanks for sharing!",
    likes: 2,
  },
];

const trends = [
  {
    title: "5G Connectivity",
    description:
      "5G connectivity is the latest generation of mobile network technology, and it promises to revolutionize the way we use our devices. With faster speeds and lower latency, 5G connectivity will enable new applications such as remote surgery, augmented reality, and autonomous vehicles.",
  },
  {
    title: "Artificial Intelligence (AI)",
    description:
      "AI is transforming the way we interact with our devices and the world around us. From virtual assistants like Siri and Alexa to self-driving cars and smart homes, AI is changing the way we live and work.",
  },
  {
    title: "Virtual Reality (VR) and Augmented Reality (AR)",
    description:
      "VR and AR are technologies that enable us to experience digital content in a more immersive way. From gaming and entertainment to education and training, these technologies have the potential to transform the way we learn and experience the world.",
  },
  {
    title: "Internet of Things (IoT)",
    description:
      "The IoT is a network of devices that are connected to the internet, allowing them to communicate and exchange data. This technology has the potential to transform many industries, from healthcare and agriculture to transportation and manufacturing.",
  },
  {
    title: "Edge Computing",
    description:
      "Edge computing is a new computing paradigm that brings computing power closer to the devices that generate and consume data. By processing data at the edge of the network, edge computing can reduce latency, improve security, and enhance privacy.",
  },
  {
    title: "Blockchain",
    description:
      "Blockchain is a technology that enables secure, decentralized transactions without the need for a central authority. From cryptocurrency to supply chain management, blockchain has the potential to transform many industries.",
  },
  {
    title: "Quantum Computing",
    description:
      "Quantum computing is a new type of computing that uses the principles of quantum mechanics to perform calculations. With the potential to solve complex problems that are beyond the capabilities of classical computers, quantum computing has the potential to revolutionize many industries.",
  },
];

function formatDate(date) {
  if (!date) return "09 Apr 2023";

  const parts = date.split("-");

  if (parts.length !== 3) return date;

  const [day, month, year] = parts;

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  return `${Number(day)} ${months[Number(month) - 1] || ""} ${year}`;
}

function getCategory(title = "") {
  const text = title.toLowerCase();

  if (
    text.includes("review") ||
    text.includes("best-selling") ||
    text.includes("best laptop") ||
    text.includes("smartwatch")
  ) {
    return "Product Reviews";
  }

  if (
    text.includes("how to") ||
    text.includes("guide") ||
    text.includes("everything you need")
  ) {
    return "How-To Guides";
  }

  if (
    text.includes("future") ||
    text.includes("technology") ||
    text.includes("tech")
  ) {
    return "Tech News";
  }

  if (text.includes("fitness") || text.includes("lifestyle")) {
    return "Lifestyle";
  }

  return "Emerging Technologies";
}

function getTag(title = "") {
  const text = title.toLowerCase();

  if (text.includes("review") || text.includes("best-selling")) {
    return "Gadget Review";
  }

  if (text.includes("guide") || text.includes("how to")) {
    return "Guide";
  }

  if (text.includes("gaming") || text.includes("gadget")) {
    return "Gadget";
  }

  if (text.includes("future") || text.includes("technology")) {
    return "Innovation";
  }

  if (text.includes("smartwatch") || text.includes("2023")) {
    return "Trends";
  }

  if (text.includes("choose") || text.includes("need")) {
    return "Tips";
  }

  return "Tech";
}

function ImagePlaceholder({ src, alt, className = "" }) {
    return (
        <img
            src={src}
            alt={alt}
            className={`block w-full object-cover ${className}`}
        />
    );
}

function Sidebar({ blogs }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [activeTag, setActiveTag] = useState("");

  const recentPosts = useMemo(() => {
    return blogs
      .filter((post) => {
        const matchesSearch = post.title
          .toLowerCase()
          .includes(search.toLowerCase());

        const matchesCategory =
          !activeCategory ||
          getCategory(post.title) === activeCategory;

        const matchesTag =
          !activeTag || getTag(post.title) === activeTag;

        return matchesSearch && matchesCategory && matchesTag;
      })
      .slice(0, 2);
  }, [blogs, search, activeCategory, activeTag]);

  return (
    <aside className="flex flex-col gap-6">

      {/* Search */}
      <div className="rounded-xl bg-orange1 p-5">
        <h3 className="mb-4 font-pops text-base font-semibold text-white">
          Blog Search
        </h3>

        <div className="relative">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Article ..."
            className="w-full rounded-lg bg-white py-3 pl-4 pr-10 font-monts text-xs text-black1 outline-none"
          />

          <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-[#777]" />
        </div>
      </div>

      {/* Categories */}
      <div className="rounded-xl bg-black1 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-pops text-base font-semibold text-white">
            Categories
          </h3>

          <button
            onClick={() => setActiveCategory("")}
            className="text-xs text-white/60 hover:text-orange1"
          >
            All
          </button>
        </div>

        <div className="flex flex-col">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() =>
                setActiveCategory(
                  activeCategory === category ? "" : category
                )
              }
              className={`border-b border-white/10 py-3 text-left font-monts text-xs transition-colors ${
                activeCategory === category
                  ? "text-orange1"
                  : "text-white/75 hover:text-orange1"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="rounded-xl bg-[#f5f5f5] p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-pops text-base font-semibold text-black1">
            Tags
          </h3>

          <button
            onClick={() => setActiveTag("")}
            className="text-xs text-[#888] hover:text-orange1"
          >
            Clear
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() =>
                setActiveTag(activeTag === tag ? "" : tag)
              }
              className={`rounded-md px-3 py-2 font-monts text-[10px] transition-colors ${
                activeTag === tag
                  ? "bg-orange1 text-white"
                  : "bg-white text-[#777] hover:bg-orange1 hover:text-white"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Recent posts */}
      <div>
        <h3 className="mb-5 w-fit border-b-2 border-orange1 pb-2 font-pops text-base font-semibold text-black1">
          Recent Posts
        </h3>

        <div className="flex flex-col gap-6">
          {recentPosts.length > 0 ? (
            recentPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="group block"
              >
                <ImagePlaceholder
                    src={post.img}
                    alt={post.title}
                    className="h-32 rounded-xl"
                />

                <h4 className="mt-3 font-pops text-sm font-semibold leading-5 text-black1 transition-colors group-hover:text-orange1">
                  {post.title}
                </h4>

                <p className="mt-2 font-monts text-[10px] text-[#888]">
                  {formatDate(post.published)}
                </p>
              </Link>
            ))
          ) : (
            <p className="font-monts text-xs text-[#888]">
              No recent posts found.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}

function CommentItem({ comment }) {
  const [likes, setLikes] = useState(comment.likes);

  return (
    <div className="flex gap-3">
      {/* Avatar */}
      <div className="h-10 w-10 shrink-0 rounded-full bg-[#dedede]" />

      <div className="min-w-0 flex-1">
        <h4 className="font-pops text-sm font-semibold text-black1">
          {comment.name}
        </h4>

        <div className="mt-1 flex flex-wrap items-center gap-3 font-monts text-[10px] text-[#999]">
          <span className="text-yellow1">★★★★★</span>
          <span>{comment.date}</span>

          <button
            onClick={() => setLikes((prev) => prev + 1)}
            className="flex items-center gap-1 transition-colors hover:text-orange1"
            aria-label={`Like comment by ${comment.name}`}
          >
            <FaThumbsUp />
            {likes}
          </button>

          <span className="flex items-center gap-1">
            <FaComment />
          </span>
        </div>

        <p className="mt-2 font-monts text-xs leading-[1.8] text-[#666]">
          {comment.text}
        </p>
      </div>
    </div>
  );
}

function RelatedArticles({ blogs, currentId }) {
  const related = blogs
    .filter((post) => String(post.id) !== String(currentId))
    .slice(0, 3);

  return (
    <section className="mt-16">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-pops text-xl font-bold text-black1">
          Related Articles
        </h2>

        <Link
          to="/blog"
          className="font-pops text-xs font-semibold text-orange1 transition-opacity hover:opacity-60"
        >
          View All ⟶
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((post, index) => (
          <Link
            key={post.id}
            to={`/blog/${post.id}`}
            className={`group rounded-xl border border-transparent p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#ddd] ${
              index === 1 ? "lg:border-[#ddd]" : ""
            }`}
          >
            <ImagePlaceholder
                src={post.img}
                alt={post.title}
                className="aspect-[1.2/1] rounded-xl"
            />

            <h3 className="mt-4 font-pops text-sm font-bold leading-5 text-black1 transition-colors group-hover:text-orange1">
              {post.title}
            </h3>

            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="rounded-md bg-orange1 px-3 py-1.5 font-monts text-[10px] font-semibold text-white">
                {getTag(post.title)}
              </span>

              <span className="flex items-center gap-1 font-monts text-[9px] text-[#777]">
                <FaClock />
                {formatDate(post.published)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function BlogDtls() {
  const { id } = useParams();

  const blogs = dummyData.blog || [];

  const currentIndex = blogs.findIndex(
    (post) => String(post.id) === String(id)
  );

  const post = currentIndex >= 0 ? blogs[currentIndex] : null;

  const previousPost =
    currentIndex > 0 ? blogs[currentIndex - 1] : null;

  const nextPost =
    currentIndex >= 0 && currentIndex < blogs.length - 1
      ? blogs[currentIndex + 1]
      : null;

  const title =
    post?.title || "The Latest Tech Trends You Need to Know About";

  const author = post?.author || "Sarah Jones";
  const published = formatDate(post?.published);

  const [comments, setComments] = useState(initialComments);
  const [showAllComments, setShowAllComments] = useState(false);

  const [commentForm, setCommentForm] = useState({
    name: "",
    email: "",
    review: "",
  });

  const [formMessage, setFormMessage] = useState("");

  const visibleComments = showAllComments
    ? comments
    : comments.slice(0, 3);

  function handleFormChange(e) {
    const { name, value } = e.target;

    setCommentForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleCommentSubmit(e) {
    e.preventDefault();

    const newComment = {
      id: Date.now(),
      name: commentForm.name.trim(),
      date: "Just now",
      text: commentForm.review.trim(),
      likes: 0,
    };

    setComments((prev) => [newComment, ...prev]);

    setCommentForm({
      name: "",
      email: "",
      review: "",
    });

    setShowAllComments(true);
    setFormMessage("Your comment has been submitted successfully.");
  }

  return (
    <section className="my-12 md:my-16">
      <div className="container px-5">

        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-3 font-monts text-[11px] text-[#888]">
          <Link to="/" className="transition-colors hover:text-orange1">
            Home
          </Link>

          <FaChevronRight className="text-[8px]" />

          <Link to="/blog" className="transition-colors hover:text-orange1">
            Blog
          </Link>

          <FaChevronRight className="text-[8px]" />

          <span className="font-semibold text-black1">
            {title}
          </span>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">

          {/* Sidebar */}
          <Sidebar blogs={blogs} />

          {/* Article */}
          <main className="min-w-0">

            {/* Article heading */}
            <article>
              <h1 className="font-pops text-2xl font-bold leading-tight text-black1 md:text-3xl lg:text-[32px]">
                {title}
              </h1>

              {/* Article metadata */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 font-monts text-[10px] text-[#888]">
                <span className="flex items-center gap-2">
                  <FaUser className="text-black1" />
                  {author}
                </span>

                <span className="flex items-center gap-2">
                  <FaClock className="text-black1" />
                  {published}
                </span>

                <span className="flex items-center gap-2">
                  <FaComment className="text-black1" />
                  {comments.length + 414} comments
                </span>
              </div>

              {/* Featured image */}
              <ImagePlaceholder
                src={post?.img}
                alt={title}
                className="mt-7 aspect-[1.55/1] rounded-xl md:aspect-[1.65/1]"
            />

              {/* Intro */}
              <div className="mt-6 space-y-4 font-monts text-xs leading-[1.8] text-[#666]">
                <p>
                  Technology is constantly evolving, and keeping up with the
                  latest trends can be a daunting task. From new gadgets and
                  devices to emerging technologies and industry shifts, it
                  can be challenging to stay up to date with the latest trends
                  in this article, we'll explore some of the latest tech trends
                  that you need to know about to stay ahead of the curve.
                </p>
              </div>

              {/* Numbered trends */}
              <div className="mt-6 space-y-5">
                {trends.map((trend, index) => (
                  <div key={trend.title} className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange1 font-pops text-[11px] font-semibold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-pops text-xs font-bold text-black1">
                        {trend.title}
                      </h3>

                      <p className="mt-1 font-monts text-[11px] leading-[1.8] text-[#666]">
                        {trend.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Conclusion */}
              <p className="mt-6 font-monts text-[11px] leading-[1.8] text-[#666]">
                In conclusion, staying up to date with the latest tech trends
                is essential for anyone who wants to stay ahead of the curve.
                From 5G connectivity and AI to VR and AR, these technologies
                have the potential to transform the way we live and work.
                By keeping up with the latest trends and innovations, you can
                prepare yourself for the future and stay ahead of the
                competition.
              </p>

              {/* Article tags */}
              <div className="mt-6 flex flex-wrap gap-2 rounded-xl bg-[#f5f5f5] p-4">
                {[
                  "Tech Trends",
                  "Trends",
                  "Innovation",
                  "Tips",
                  "Artificial Intelligence",
                  "Virtual Reality",
                  "Augmented Reality",
                  "Internet of Things",
                  "Internet of Things",
                  "Blockchain",
                  "Quantum Computing",
                  "Emerging Technologies",
                ].map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="rounded-md bg-white px-3 py-2 font-monts text-[9px] text-[#888]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Previous / Next / Social */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-b border-[#eee] pb-8">

                {previousPost ? (
                  <Link
                    to={`/blog/${previousPost.id}`}
                    className="flex items-center gap-2 font-pops text-xs font-semibold text-black1 transition-colors hover:text-orange1"
                  >
                    <FaChevronLeft />
                    Previous Post
                  </Link>
                ) : (
                  <span className="flex items-center gap-2 font-pops text-xs text-[#aaa]">
                    <FaChevronLeft />
                    Previous Post
                  </span>
                )}

                <div className="flex items-center gap-5 text-black1">
                  <a href="https://facebook.com" aria-label="Facebook" className="transition-colors hover:text-orange1">
                    <FaFacebookF />
                  </a>

                  <a href="https://twitter.com" aria-label="Twitter" className="transition-colors hover:text-orange1">
                    <FaTwitter />
                  </a>

                  <a href="https://instagram.com" aria-label="Instagram" className="transition-colors hover:text-orange1">
                    <FaInstagram />
                  </a>
                </div>

                {nextPost ? (
                  <Link
                    to={`/blog/${nextPost.id}`}
                    className="flex items-center gap-2 font-pops text-xs font-semibold text-black1 transition-colors hover:text-orange1"
                  >
                    Next Post
                    <FaChevronRight />
                  </Link>
                ) : (
                  <span className="flex items-center gap-2 font-pops text-xs text-[#aaa]">
                    Next Post
                    <FaChevronRight />
                  </span>
                )}
              </div>
            </article>

            {/* Comments */}
            <section className="mt-10">
              <h2 className="mb-7 font-pops text-xl font-bold text-black1">
                Comments ({comments.length})
              </h2>

              <div className="space-y-7">
                {visibleComments.map((comment) => (
                  <CommentItem key={comment.id} comment={comment} />
                ))}
              </div>

              {comments.length > 3 && !showAllComments && (
                <div className="mt-8 text-center">
                  <button
                    onClick={() => setShowAllComments(true)}
                    className="rounded-md border border-orange1 px-7 py-3 font-pops text-xs font-semibold text-orange1 transition-colors hover:bg-orange1 hover:text-white"
                  >
                    Load More Comments
                  </button>
                </div>
              )}
            </section>

            {/* Leave a comment */}
            <section className="mt-10 rounded-xl bg-[#f5f5f5] p-5 md:p-8">
              <h2 className="font-pops text-xl font-bold text-black1">
                Leave A Comment
              </h2>

              <p className="mt-2 font-monts text-[10px] text-[#777]">
                Your email will not be shown in the comment section.
                Required fields are marked *
              </p>

              <form onSubmit={handleCommentSubmit} className="mt-6">

                <label className="mb-2 block font-pops text-xs font-semibold text-black1">
                  Your Review *
                </label>

                <textarea
                  name="review"
                  value={commentForm.review}
                  onChange={handleFormChange}
                  required
                  minLength={5}
                  placeholder="Enter your review message ..."
                  rows={5}
                  className="mb-5 w-full resize-y rounded-lg border border-transparent bg-white p-4 font-monts text-xs text-black1 outline-none transition focus:border-orange1"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block font-pops text-xs font-semibold text-black1">
                      Name *
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={commentForm.name}
                      onChange={handleFormChange}
                      required
                      placeholder="Amelia Robert"
                      className="w-full rounded-lg border border-transparent bg-white px-4 py-3 font-monts text-xs outline-none focus:border-orange1"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-pops text-xs font-semibold text-black1">
                      Email *
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={commentForm.email}
                      onChange={handleFormChange}
                      required
                      placeholder="amelia.wilson@eshop.com"
                      className="w-full rounded-lg border border-transparent bg-white px-4 py-3 font-monts text-xs outline-none focus:border-orange1"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-5 rounded-md bg-orange1 px-7 py-3 font-pops text-xs font-semibold text-white transition-colors hover:bg-[#e94f3c]"
                >
                  Submit
                </button>

                {formMessage && (
                  <p role="status" className="mt-3 font-monts text-xs text-green-700">
                    {formMessage}
                  </p>
                )}
              </form>
            </section>
          </main>
        </div>

        {/* Related articles */}
        <RelatedArticles blogs={blogs} currentId={id} />

      </div>
    </section>
  );
}
