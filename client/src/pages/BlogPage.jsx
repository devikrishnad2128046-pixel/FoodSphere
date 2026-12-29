import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import { blogs } from "../data/blogs";
import blogBg from "../assets/images/blog-bg.png";

// ========================================
// ANIMATION VARIANTS
// ========================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 45,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// ========================================
// ANIMATED SECTION
// ========================================

function AnimatedSection({ children, className = "", id }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      variants={fadeUp}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.08,
      }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// ========================================
// BLOG PAGE
// ========================================

function BlogPage() {
  const reduceMotion = useReducedMotion();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("latest");

  const [savedBlogs, setSavedBlogs] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("foodsphereSavedBlogs") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [showSaved, setShowSaved] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const categories = [
    "All",
    ...new Set(blogs.map((blog) => blog.category)),
  ];

  // ========================================
  // SAVE BLOG
  // ========================================

  const toggleSave = (id) => {
    const updated = savedBlogs.includes(id)
      ? savedBlogs.filter((item) => item !== id)
      : [...savedBlogs, id];

    setSavedBlogs(updated);

    localStorage.setItem(
      "foodsphereSavedBlogs",
      JSON.stringify(updated)
    );
  };

  // ========================================
  // SEARCH AND FILTER
  // ========================================

  const filteredBlogs = useMemo(() => {
    let result = [...blogs];

    if (search.trim()) {
      result = result.filter(
        (blog) =>
          blog.title
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          blog.description
            .toLowerCase()
            .includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      result = result.filter(
        (blog) => blog.category === category
      );
    }

    if (showSaved) {
      result = result.filter((blog) =>
        savedBlogs.includes(blog.id)
      );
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

  // ========================================
  // SHARE BLOG
  // ========================================

  const handleShare = async (blog) => {
    const shareUrl =
      `${window.location.origin}/blog/${blog.id}`;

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

  // ========================================
  // NEWSLETTER
  // ========================================

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    const existingEmails = JSON.parse(
      localStorage.getItem(
        "foodsphereNewsletterEmails"
      ) || "[]"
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
    <main className="relative isolate min-h-screen w-full overflow-hidden bg-[#100d10] text-white">

      {/* ========================================
          ANIMATED FULL SCREEN BACKGROUND
      ======================================== */}

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

        <motion.div
          initial={{ scale: 1 }}
          animate={
            reduceMotion
              ? { scale: 1 }
              : { scale: [1, 1.08, 1] }
          }
          transition={{
            duration: 20,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(
              rgba(0, 0, 0, 0.30),
              rgba(0, 0, 0, 0.30)
            ), url("${blogBg}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* LEFT FLOATING GLOW */}

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, 70, 0],
                  y: [0, -50, 0],
                  opacity: [0.15, 0.35, 0.15],
                }
          }
          transition={{
            duration: 9,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-red-600/30 blur-[130px]"
        />

        {/* RIGHT FLOATING GLOW */}

        <motion.div
          animate={
            reduceMotion
              ? {}
              : {
                  x: [0, -60, 0],
                  y: [0, 50, 0],
                  opacity: [0.10, 0.30, 0.10],
                }
          }
          transition={{
            duration: 11,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-red-700/30 blur-[130px]"
        />

      </div>

      {/* ========================================
          PAGE CONTENT
      ======================================== */}

      <div className="relative z-10">

        {/* ========================================
            HERO SECTION
        ======================================== */}

        <section className="relative flex min-h-screen items-center bg-transparent px-6 pb-24 pt-36">

          <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">

            {/* HERO TEXT */}

            <motion.div
              variants={staggerContainer}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
            >

              <motion.span
                variants={fadeUp}
                className="mb-7 inline-block rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3 text-xs tracking-[3px] text-red-400 backdrop-blur-md"
              >
                FOODSPHERE JOURNAL
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="text-5xl font-extrabold leading-tight md:text-7xl"
              >
                Stories That

                <br />

                <motion.span
                  animate={
                    reduceMotion
                      ? {}
                      : {
                          textShadow: [
                            "0 0 5px #ff5555",
                            "0 0 25px #ff5555",
                            "0 0 5px #ff5555",
                          ],
                        }
                  }
                  transition={{
                    duration: 3,
                    repeat: reduceMotion ? 0 : Infinity,
                  }}
                  className="text-red-400"
                >
                  Inspire
                </motion.span>{" "}

                Better

                <br />

                Eating.

              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-7 max-w-xl text-base leading-8 text-gray-300"
              >
                Discover delicious recipes, healthy eating tips,
                food safety knowledge and inspiring stories
                from the world of food.
              </motion.p>

              {/* HERO BUTTONS */}

              <motion.div
                variants={fadeUp}
                className="mt-9 flex flex-wrap gap-4"
              >

                <motion.a
                  href="#explore-blogs"
                  whileHover={
                    reduceMotion
                      ? {}
                      : {
                          scale: 1.05,
                          boxShadow:
                            "0 0 25px rgba(255,50,50,0.5)",
                        }
                  }
                  whileTap={{ scale: 0.95 }}
                  className="rounded-xl bg-red-600 px-7 py-4 font-bold transition-colors hover:bg-red-500"
                >
                  Explore Articles →
                </motion.a>

                <motion.div
                  whileHover={
                    reduceMotion ? {} : { y: -5 }
                  }
                  whileTap={{ scale: 0.95 }}
                >

                  <Link
                    to="/food-menu"
                    className="inline-block rounded-xl border border-white/20 bg-black/20 px-7 py-4 font-semibold backdrop-blur-md transition-colors hover:border-red-400 hover:text-red-400"
                  >
                    Explore Food
                  </Link>

                </motion.div>

              </motion.div>

              {/* HERO STATISTICS */}

              <motion.div
                variants={fadeUp}
                className="mt-12 flex flex-wrap gap-10 border-t border-white/10 pt-7"
              >

                {[
                  {
                    value: `${blogs.length}+`,
                    label: "Food Stories",
                  },
                  {
                    value: `${categories.length - 1}+`,
                    label: "Categories",
                  },
                  {
                    value: "100%",
                    label: "Food Inspiration",
                  },
                ].map((item) => (

                  <motion.div
                    key={item.label}
                    whileHover={
                      reduceMotion ? {} : { scale: 1.1 }
                    }
                  >

                    <h3 className="text-3xl font-bold text-red-400">
                      {item.value}
                    </h3>

                    <p className="mt-1 text-xs text-gray-300">
                      {item.label}
                    </p>

                  </motion.div>

                ))}

              </motion.div>

            </motion.div>

            {/* ========================================
                FEATURED BLOG
            ======================================== */}

            {featuredBlog && (

              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        x: 60,
                        scale: 0.9,
                      }
                }
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 1,
                }}
                className="relative"
              >

                <div className="relative overflow-hidden rounded-3xl border border-red-500/20 bg-black/40 p-3 shadow-2xl shadow-red-950/40 backdrop-blur-md">

                  <div className="overflow-hidden rounded-2xl">

                    <motion.img
                      src={featuredBlog.image}
                      alt={featuredBlog.title}
                      animate={
                        reduceMotion
                          ? {}
                          : {
                              scale: [1, 1.08, 1],
                            }
                      }
                      transition={{
                        duration: 12,
                        repeat: reduceMotion ? 0 : Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-[350px] w-full object-cover md:h-[470px]"
                    />

                  </div>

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
                      className="mt-5 inline-block font-bold text-red-400 transition hover:translate-x-2 hover:text-white"
                    >
                      Read Full Story →
                    </Link>

                  </div>

                </div>

                {/* FLOATING BADGE */}

                <motion.div
                  animate={
                    reduceMotion
                      ? {}
                      : {
                          y: [0, -12, 0],
                        }
                  }
                  transition={{
                    duration: 4,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -right-3 -top-5 rounded-xl border border-red-500/30 bg-[#25171c]/90 px-5 py-4 shadow-xl backdrop-blur-md"
                >

                  <span className="text-xs text-gray-400">
                    FOODSPHERE
                  </span>

                  <p className="font-bold text-red-400">
                    Food Magazine
                  </p>

                </motion.div>

              </motion.div>

            )}

          </div>

        </section>

        {/* ========================================
            FEATURED CATEGORIES
        ======================================== */}

        <AnimatedSection
          className="border-y border-white/10 bg-transparent px-6 py-16"
        >

          <div className="mx-auto max-w-7xl">

            <div className="mb-10 text-center">

              <p className="text-xs tracking-[4px] text-red-400">
                EXPLORE BY INTEREST
              </p>

              <h2 className="mt-4 text-4xl font-bold">
                Discover Your{" "}

                <span className="text-red-400">
                  Taste
                </span>

              </h2>

            </div>

            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

              {[
                { icon: "🥗", name: "Healthy Eating" },
                { icon: "🍳", name: "Food Recipes" },
                { icon: "🛡️", name: "Food Safety" },
                { icon: "🌱", name: "Sustainability" },
              ].map((item, index) => (

                <motion.button
                  key={item.name}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 35 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  whileHover={
                    reduceMotion
                      ? {}
                      : {
                          y: -10,
                          scale: 1.04,
                          boxShadow:
                            "0 15px 35px rgba(255,50,50,0.2)",
                        }
                  }
                  whileTap={{ scale: 0.95 }}

                  onClick={() => {
                    const matched = categories.find(
                      (cat) =>
                        cat.toLowerCase().includes(
                          item.name
                            .split(" ")[0]
                            .toLowerCase()
                        )
                    );

                    setCategory(matched || "All");
                    setShowSaved(false);

                    document
                      .getElementById("explore-blogs")
                      ?.scrollIntoView({
                        behavior: reduceMotion
                          ? "auto"
                          : "smooth",
                      });
                  }}

                  className="group rounded-2xl border border-white/10 bg-black/40 p-7 text-center backdrop-blur-md transition-colors hover:border-red-500/50 hover:bg-red-950/40"
                >

                  <motion.span
                    whileHover={
                      reduceMotion
                        ? {}
                        : {
                            rotate: [0, -12, 12, 0],
                            scale: 1.2,
                          }
                    }
                    className="inline-block text-5xl"
                  >
                    {item.icon}
                  </motion.span>

                  <h3 className="mt-5 text-sm font-bold group-hover:text-red-400">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-xs text-gray-300">
                    Explore stories →
                  </p>

                </motion.button>

              ))}

            </div>

          </div>

        </AnimatedSection>

        {/* ========================================
            BLOG EXPLORER
        ======================================== */}

        <AnimatedSection
          id="explore-blogs"
          className="mx-auto max-w-7xl scroll-mt-24 bg-transparent px-6 py-24"
        >

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>

              <p className="text-xs tracking-[4px] text-red-400">
                THE FOODSPHERE COLLECTION
              </p>

              <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">

                Explore Our{" "}

                <span className="text-red-400">
                  Stories.
                </span>

              </h2>

              <p className="mt-4 text-gray-300">
                Fresh ideas, delicious discoveries and
                knowledge for everyone.
              </p>

            </div>

            <motion.button
              whileHover={
                reduceMotion ? {} : { scale: 1.05 }
              }
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowSaved(!showSaved)}
              className={`rounded-xl border px-6 py-3 transition-colors ${
                showSaved
                  ? "border-red-500 bg-red-600"
                  : "border-white/20 bg-black/40 backdrop-blur-md hover:border-red-400"
              }`}
            >

              ♥{" "}

              {showSaved
                ? "Show All Blogs"
                : `Saved Blogs (${savedBlogs.length})`}

            </motion.button>

          </div>

          {/* ========================================
              SEARCH AND SORT
          ======================================== */}

          <div className="mb-7 grid gap-4 md:grid-cols-3">

            <motion.input
              whileFocus={{
                borderColor: "#ef4444",
                boxShadow:
                  "0 0 20px rgba(239,68,68,0.15)",
              }}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍 Search food stories..."
              className="rounded-xl border border-white/10 bg-black/50 px-6 py-4 text-white outline-none backdrop-blur-md md:col-span-2"
            />

            <select
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value)
              }
              className="rounded-xl border border-white/10 bg-[#1b171b] px-5 py-4 text-white outline-none focus:border-red-500"
            >

              <option value="latest">
                Latest First
              </option>

              <option value="oldest">
                Oldest First
              </option>

            </select>

          </div>

          {/* ========================================
              CATEGORY FILTER
          ======================================== */}

          <div className="mb-8 flex gap-3 overflow-x-auto pb-3">

            {categories.map((item) => (

              <motion.button
                key={item}
                whileHover={
                  reduceMotion ? {} : { y: -3 }
                }
                whileTap={{ scale: 0.95 }}
                onClick={() => setCategory(item)}
                className={`whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                  category === item
                    ? "bg-red-600 text-white shadow-lg shadow-red-600/20"
                    : "border border-white/10 bg-black/40 text-gray-300 backdrop-blur-md hover:border-red-500 hover:text-white"
                }`}
              >

                {item}

              </motion.button>

            ))}

          </div>

          <p className="mb-8 text-sm text-gray-300">
            Showing {filteredBlogs.length} articles
          </p>

          {/* ========================================
              ANIMATED BLOG CARDS
          ======================================== */}

          {filteredBlogs.length > 0 ? (

            <motion.div
              layout={!reduceMotion}
              className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
            >

              <AnimatePresence>

                {filteredBlogs.map((blog, index) => (

                  <motion.article
                    layout={!reduceMotion}
                    key={blog.id}
                    initial={
                      reduceMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 45,
                            scale: 0.95,
                          }
                    }
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: reduceMotion ? 1 : 0.9,
                    }}
                    viewport={{
                      once: true,
                      amount: 0.1,
                    }}
                    transition={{
                      duration: 0.5,
                      delay: (index % 3) * 0.1,
                    }}
                    whileHover={
                      reduceMotion
                        ? {}
                        : {
                            y: -12,
                            scale: 1.025,
                            boxShadow:
                              "0 15px 40px rgba(255,50,50,0.25)",
                          }
                    }
                    className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1b171b]/75 backdrop-blur-lg transition-colors hover:border-red-500/50"
                  >

                    {/* BLOG IMAGE */}

                    <div className="relative h-60 overflow-hidden">

                      <img
                        src={blog.image}
                        alt={blog.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-110"
                      />

                      <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/75 px-4 py-2 text-xs text-red-400 backdrop-blur">

                        {blog.category}

                      </span>

                      {/* SAVE BUTTON */}

                      <motion.button
                        whileHover={
                          reduceMotion ? {} : { scale: 1.2 }
                        }
                        whileTap={{ scale: 0.8 }}
                        onClick={() => toggleSave(blog.id)}
                        aria-label={
                          savedBlogs.includes(blog.id)
                            ? "Remove saved blog"
                            : "Save blog"
                        }
                        aria-pressed={
                          savedBlogs.includes(blog.id)
                        }
                        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 transition-colors hover:bg-red-600"
                      >

                        {savedBlogs.includes(blog.id)
                          ? "❤️"
                          : "🤍"}

                      </motion.button>

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />

                    </div>

                    {/* BLOG CONTENT */}

                    <div className="p-6">

                      <div className="mb-4 flex justify-between text-xs text-gray-400">

                        <span>{blog.date}</span>

                        <span>◷ {blog.read}</span>

                      </div>

                      <h3 className="line-clamp-2 min-h-[56px] text-xl font-bold leading-snug transition-colors group-hover:text-red-400">

                        {blog.title}

                      </h3>

                      <p className="mt-3 line-clamp-3 min-h-[72px] text-sm leading-6 text-gray-300">

                        {blog.description}

                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">

                        <Link
                          to={`/blog/${blog.id}`}
                          className="font-bold text-red-400 transition hover:translate-x-1 hover:text-white"
                        >

                          Read Full Story →

                        </Link>

                        <motion.button
                          whileHover={
                            reduceMotion ? {} : { scale: 1.1 }
                          }
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleShare(blog)}
                          className="text-sm text-gray-400 transition-colors hover:text-red-400"
                        >

                          ↗ Share

                        </motion.button>

                      </div>

                    </div>

                  </motion.article>

                ))}

              </AnimatePresence>

            </motion.div>

          ) : (

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.9 }
              }
              animate={{
                opacity: 1,
                scale: 1,
              }}
              className="rounded-2xl border border-white/10 bg-black/50 py-20 text-center backdrop-blur-md"
            >

              <motion.div
                animate={
                  reduceMotion
                    ? {}
                    : {
                        y: [0, -10, 0],
                      }
                }
                transition={{
                  duration: 3,
                  repeat: reduceMotion ? 0 : Infinity,
                }}
                className="text-5xl"
              >

                🔎

              </motion.div>

              <h3 className="mt-5 text-2xl font-bold">

                No Blogs Found

              </h3>

              <p className="mt-3 text-gray-400">

                Try another search or category.

              </p>

              <motion.button
                whileHover={
                  reduceMotion ? {} : { scale: 1.05 }
                }
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setShowSaved(false);
                }}
                className="mt-6 rounded-xl bg-red-600 px-6 py-3 font-semibold hover:bg-red-500"
              >

                Clear Filters

              </motion.button>

            </motion.div>

          )}

        </AnimatedSection>

        {/* ========================================
            ANIMATED NEWSLETTER
        ======================================== */}

        <AnimatedSection className="bg-transparent px-6 pb-24">

          <motion.div
            whileHover={
              reduceMotion
                ? {}
                : {
                    boxShadow:
                      "0 0 50px rgba(255,50,50,0.15)",
                  }
            }
            className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-red-500/20 bg-black/50 px-7 py-16 text-center backdrop-blur-xl md:px-16"
          >

            {/* NEWSLETTER GLOW */}

            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      scale: [1, 1.4, 1],
                      opacity: [0.15, 0.35, 0.15],
                    }
              }
              transition={{
                duration: 6,
                repeat: reduceMotion ? 0 : Infinity,
              }}
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-red-600/20 blur-[100px]"
            />

            <div className="relative z-10">

              <motion.span
                variants={fadeUp}
                className="text-xs tracking-[4px] text-red-400"
              >

                STAY CONNECTED

              </motion.span>

              <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">

                Fresh Stories.{" "}

                <span className="text-red-400">

                  Fresh Ideas.

                </span>

              </h2>

              <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-300">

                Get delicious recipes, healthy tips and
                exciting food stories delivered to your inbox.

              </p>

              {subscribed ? (

                <motion.p
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, scale: 0.8 }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  className="mt-8 font-bold text-green-400"
                >

                  ✓ Thank you for subscribing!

                </motion.p>

              ) : (

                <form
                  onSubmit={handleSubscribe}
                  className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row"
                >

                  <motion.input
                    whileFocus={{
                      borderColor: "#ef4444",
                    }}
                    type="email"
                    required
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    placeholder="Enter your email address"
                    className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/40 px-6 py-4 text-white outline-none"
                  />

                  <motion.button
                    whileHover={
                      reduceMotion
                        ? {}
                        : {
                            scale: 1.05,
                            boxShadow:
                              "0 0 25px rgba(255,50,50,0.4)",
                          }
                    }
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="rounded-xl bg-red-600 px-8 py-4 font-bold hover:bg-red-500"
                  >

                    Subscribe →

                  </motion.button>

                </form>

              )}

            </div>

          </motion.div>

        </AnimatedSection>

        {/* ========================================
            FOOTER
        ======================================== */}

        <motion.footer
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="border-t border-white/10 bg-black/30 px-6 py-10 text-center backdrop-blur-sm"
        >

          <h3 className="text-2xl font-extrabold">

            Food

            <span className="text-red-400">
              Sphere
            </span>

          </h3>

          <p className="mt-3 text-sm text-gray-300">

            Discover. Learn. Eat Better.

          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-gray-300">

            {[
              { name: "Home", path: "/" },
              { name: "Food Menu", path: "/food-menu" },
              { name: "About", path: "/about" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (

              <motion.div
                key={item.name}
                whileHover={
                  reduceMotion ? {} : { y: -3 }
                }
              >

                <Link
                  to={item.path}
                  className="transition-colors hover:text-red-400"
                >

                  {item.name}

                </Link>

              </motion.div>

            ))}

          </div>

          <p className="mt-7 text-xs text-gray-400">

            © 2026 FoodSphere. All Rights Reserved.

          </p>

        </motion.footer>

      </div>

    </main>
  );
}

export default BlogPage;