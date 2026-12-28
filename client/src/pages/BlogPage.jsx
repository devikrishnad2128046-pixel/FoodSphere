import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { blogs } from "../data/blogs";

function BlogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("latest");

  const [savedBlogs, setSavedBlogs] = useState(() =>
    JSON.parse(localStorage.getItem("foodsphereSavedBlogs") || "[]")
  );

  const [showSaved, setShowSaved] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const categories = [
    "All",
    ...new Set(blogs.map((blog) => blog.category)),
  ];

  const toggleSave = (id) => {
    const updated = savedBlogs.includes(id)
      ? savedBlogs.filter((item) => item !== id)
      : [...savedBlogs, id];

    setSavedBlogs(updated);
    localStorage.setItem("foodsphereSavedBlogs", JSON.stringify(updated));
  };

  const filteredBlogs = useMemo(() => {
    let result = [...blogs];

    if (search.trim()) {
      result = result.filter(
        (blog) =>
          blog.title.toLowerCase().includes(search.toLowerCase()) ||
          blog.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      result = result.filter((blog) => blog.category === category);
    }

    if (showSaved) {
      result = result.filter((blog) => savedBlogs.includes(blog.id));
    }

    result.sort((a, b) =>
      sortOrder === "latest"
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date)
    );

    return result;
  }, [search, category, sortOrder, showSaved, savedBlogs]);

  const featuredBlog = [...blogs].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )[0];

  const handleShare = async (blog) => {
    const shareUrl = `${window.location.origin}/blog/${blog.id}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: blog.title,
          text: blog.description,
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        alert("Blog link copied!");
      }
    } catch {
      console.log("Sharing cancelled");
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    const existingEmails = JSON.parse(
      localStorage.getItem("foodsphereNewsletterEmails") || "[]"
    );

    if (existingEmails.includes(email.trim())) {
      alert("You are already subscribed!");
      return;
    }

    existingEmails.push(email.trim());

    localStorage.setItem(
      "foodsphereNewsletterEmails",
      JSON.stringify(existingEmails)
    );

    setSubscribed(true);
    setEmail("");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#100d10] text-white">
      

      {/* HERO SECTION */}
      <section className="relative px-6 pb-24 pt-36">

        <div className="pointer-events-none absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-red-600/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-7 inline-block rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3 text-xs tracking-[3px] text-red-400">
              FOODSPHERE JOURNAL
            </span>

            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
              Stories That
              <br />
              <span className="text-red-400">Inspire</span> Better
              <br />
              Eating.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400">
              Discover delicious recipes, healthy eating tips, food safety
              knowledge and inspiring stories from the world of food.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#explore-blogs"
                className="rounded-xl bg-red-600 px-7 py-4 font-bold transition hover:-translate-y-1 hover:bg-red-500"
              >
                Explore Articles →
              </a>

              <Link
                to="/food-menu"
                className="rounded-xl border border-white/20 px-7 py-4 font-semibold transition hover:border-red-400 hover:text-red-400"
              >
                Explore Food
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-10 border-t border-white/10 pt-7">
              <div>
                <h3 className="text-3xl font-bold text-red-400">
                  {blogs.length}+
                </h3>
                <p className="mt-1 text-xs text-gray-500">Food Stories</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-red-400">
                  {categories.length - 1}+
                </h3>
                <p className="mt-1 text-xs text-gray-500">Categories</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-red-400">100%</h3>
                <p className="mt-1 text-xs text-gray-500">Food Inspiration</p>
              </div>
            </div>
          </motion.div>

          {featuredBlog && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#1b171b] p-3 shadow-2xl shadow-red-950/30">
                <img
                  src={featuredBlog.image}
                  alt={featuredBlog.title}
                  className="h-[350px] w-full rounded-2xl object-cover transition duration-700 hover:scale-105 md:h-[470px]"
                />

                <div className="absolute bottom-3 left-3 right-3 rounded-b-2xl bg-gradient-to-t from-black via-black/80 to-transparent p-7 pt-24">
                  <span className="rounded-full bg-red-600 px-4 py-2 text-xs font-bold">
                    FEATURED STORY
                  </span>

                  <h2 className="mt-5 text-2xl font-bold md:text-3xl">
                    {featuredBlog.title}
                  </h2>

                  <p className="mt-2 text-sm text-gray-300">
                    {featuredBlog.category} · {featuredBlog.read}
                  </p>

                  <Link
                    to={`/blog/${featuredBlog.id}`}
                    className="mt-5 inline-block font-bold text-red-400 hover:text-white"
                  >
                    Read Full Story →
                  </Link>
                </div>
              </div>

              <div className="absolute -right-3 -top-5 rounded-xl border border-red-500/20 bg-[#25171c] px-5 py-4 shadow-xl">
                <span className="text-xs text-gray-400">FOODSPHERE</span>
                <p className="font-bold text-red-400">Food Magazine</p>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="border-y border-white/10 bg-[#151015] px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <p className="text-xs tracking-[4px] text-red-400">
              EXPLORE BY INTEREST
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Discover Your <span className="text-red-400">Taste</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { icon: "🥗", name: "Healthy Eating" },
              { icon: "🍳", name: "Food Recipes" },
              { icon: "🛡️", name: "Food Safety" },
              { icon: "🌱", name: "Sustainability" },
            ].map((item, index) => (
              <motion.button
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => {
                  const matched = categories.find(
                    (cat) =>
                      cat.toLowerCase().includes(item.name.split(" ")[0].toLowerCase())
                  );
                  setCategory(matched || "All");
                  setShowSaved(false);
                  document.getElementById("explore-blogs")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="rounded-2xl border border-white/10 bg-[#1b171b] p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-red-500/50 hover:bg-[#25171c]"
              >
                <span className="text-4xl">{item.icon}</span>
                <h3 className="mt-4 text-sm font-bold">{item.name}</h3>
                <p className="mt-2 text-xs text-gray-500">Explore stories →</p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG EXPLORER */}
      <section
        id="explore-blogs"
        className="mx-auto max-w-7xl px-6 py-24"
      >
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs tracking-[4px] text-red-400">
              THE FOODSPHERE COLLECTION
            </p>

            <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
              Explore Our <span className="text-red-400">Stories.</span>
            </h2>

            <p className="mt-4 text-gray-400">
              Fresh ideas, delicious discoveries and knowledge for everyone.
            </p>
          </div>

          <button
            onClick={() => setShowSaved(!showSaved)}
            className={`rounded-xl border px-6 py-3 transition ${
              showSaved
                ? "border-red-500 bg-red-600"
                : "border-white/20 hover:border-red-400"
            }`}
          >
            ♥ {showSaved ? "Show All Blogs" : `Saved Blogs (${savedBlogs.length})`}
          </button>
        </div>

        {/* SEARCH */}
        <div className="mb-7 grid gap-4 md:grid-cols-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍  Search food stories..."
            className="rounded-xl border border-white/10 bg-[#1b171b] px-6 py-4 text-white outline-none transition focus:border-red-500 md:col-span-2"
          />

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#1b171b] px-5 py-4 text-white outline-none focus:border-red-500"
          >
            <option value="latest">Latest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {/* CATEGORY FILTER */}
        <div className="mb-8 flex gap-3 overflow-x-auto pb-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold transition ${
                category === item
                  ? "bg-red-600 text-white"
                  : "border border-white/10 bg-[#1b171b] text-gray-400 hover:border-red-500 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="mb-8 text-sm text-gray-500">
          Showing {filteredBlogs.length} articles
        </p>

        {/* BLOG CARDS */}
        {filteredBlogs.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.map((blog, index) => (
              <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1b171b] transition duration-500 hover:-translate-y-3 hover:border-red-500/50 hover:shadow-xl hover:shadow-red-950/20"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/75 px-4 py-2 text-xs text-red-400 backdrop-blur">
                    {blog.category}
                  </span>

                  <button
                    onClick={() => toggleSave(blog.id)}
                    aria-label="Save blog"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 transition hover:scale-110 hover:bg-red-600"
                  >
                    {savedBlogs.includes(blog.id) ? "❤️" : "🤍"}
                  </button>

                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
                </div>

                <div className="p-6">
                  <div className="mb-4 flex justify-between text-xs text-gray-500">
                    <span>{blog.date}</span>
                    <span>◷ {blog.read}</span>
                  </div>

                  <h3 className="line-clamp-2 min-h-[56px] text-xl font-bold leading-snug transition group-hover:text-red-400">
                    {blog.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 min-h-[72px] text-sm leading-6 text-gray-400">
                    {blog.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <Link
                      to={`/blog/${blog.id}`}
                      className="font-bold text-red-400 transition hover:translate-x-1 hover:text-white"
                    >
                      Read Full Story →
                    </Link>

                    <button
                      onClick={() => handleShare(blog)}
                      className="text-sm text-gray-400 transition hover:text-red-400"
                    >
                      ↗ Share
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#1b171b] py-20 text-center">
            <div className="text-5xl">🔎</div>
            <h3 className="mt-5 text-2xl font-bold">No Blogs Found</h3>
            <p className="mt-3 text-gray-400">
              Try another search or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setShowSaved(false);
              }}
              className="mt-6 rounded-xl bg-red-600 px-6 py-3 font-semibold hover:bg-red-500"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* NEWSLETTER */}
      <section className="px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-6xl rounded-3xl border border-red-500/20 bg-gradient-to-br from-[#2b171b] to-[#171217] px-7 py-16 text-center md:px-16"
        >
          <span className="text-xs tracking-[4px] text-red-400">
            STAY CONNECTED
          </span>

          <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">
            Fresh Stories. <span className="text-red-400">Fresh Ideas.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            Get delicious recipes, healthy tips and exciting food stories
            delivered to your inbox.
          </p>

          {subscribed ? (
            <p className="mt-8 font-bold text-green-400">
              ✓ Thank you for subscribing!
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-6 py-4 text-white outline-none focus:border-red-500"
              />

              <button
                type="submit"
                className="rounded-xl bg-red-600 px-8 py-4 font-bold transition hover:-translate-y-1 hover:bg-red-500"
              >
                Subscribe →
              </button>
            </form>
          )}
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#100d10] px-6 py-10 text-center">
        <h3 className="text-2xl font-extrabold">
          Food<span className="text-red-400">Sphere</span>
        </h3>

        <p className="mt-3 text-sm text-gray-500">
          Discover. Learn. Eat Better.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <Link to="/" className="hover:text-red-400">Home</Link>
          <Link to="/food-menu" className="hover:text-red-400">Food Menu</Link>
          <Link to="/about" className="hover:text-red-400">About</Link>
          <Link to="/contact" className="hover:text-red-400">Contact</Link>
        </div>

        <p className="mt-7 text-xs text-gray-600">
          © 2026 FoodSphere. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}

export default BlogPage;