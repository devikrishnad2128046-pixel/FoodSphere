import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { blogs } from "../data/blogs";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

function BlogDetails() {
  const { id } = useParams();
  const [progress, setProgress] = useState(0);

  const blog = blogs.find((item) => item.id === id);
  const currentIndex = blogs.findIndex((item) => item.id === id);

  const previousBlog = currentIndex > 0 ? blogs[currentIndex - 1] : null;
  const nextBlog =
    currentIndex < blogs.length - 1 ? blogs[currentIndex + 1] : null;

  const relatedBlogs = blogs
    .filter(
      (item) => item.id !== id && item.category === blog?.category
    )
    .slice(0, 3);

  const otherBlogs =
    relatedBlogs.length > 0
      ? relatedBlogs
      : blogs.filter((item) => item.id !== id).slice(0, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

      setProgress(Math.min(100, Math.max(0, percentage)));
    };

    window.addEventListener("scroll", updateProgress);
    updateProgress();

    return () => window.removeEventListener("scroll", updateProgress);
  }, [id]);

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#100e11] text-white flex flex-col items-center justify-center px-6">
        <h1 className="text-4xl font-bold mb-4">Blog Not Found</h1>
        <p className="text-gray-400 mb-7">
          Sorry, this article is not available.
        </p>
        <Link
          to="/blog"
          className="bg-[#ff5555] px-7 py-3 rounded-full font-bold"
        >
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#100e11] text-white">
      {/* READING PROGRESS BAR */}
      <div className="fixed top-0 left-0 w-full h-[4px] bg-white/10 z-[100]">
        <motion.div
          className="h-full bg-gradient-to-r from-[#ff5555] to-orange-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      

      {/* BACKGROUND EFFECTS */}
      <div className="fixed top-40 left-0 w-72 h-72 bg-red-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="fixed bottom-20 right-0 w-72 h-72 bg-orange-500/[0.06] blur-[130px] rounded-full pointer-events-none" />

      {/* BACK BUTTON */}
      <div className="relative px-6 md:px-16 pt-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[#ff6666] hover:text-white transition duration-300"
          >
            ← Back to Blogs
          </Link>
        </motion.div>
      </div>

      {/* BLOG HEADER */}
      <section className="relative px-6 md:px-16 py-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="max-w-5xl mx-auto text-center bg-gradient-to-br from-[#1d181d] to-[#141114] border border-white/10 rounded-[30px] p-8 md:p-14 shadow-2xl shadow-black/20"
        >
          <motion.span
            variants={fadeUp}
            className="inline-block px-6 py-2 rounded-full bg-red-500/10 border border-red-400/20 text-[#ff6666] text-xs font-bold tracking-widest"
          >
            {blog.category}
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-3xl md:text-5xl font-extrabold leading-tight mt-7"
          >
            {blog.title}
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center gap-3 md:gap-5 mt-8"
          >
            {[
              `By ${blog.author}`,
              blog.date,
              blog.read,
            ].map((item, index) => (
              <span
                key={index}
                className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-gray-400 text-xs md:text-sm"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* FEATURED IMAGE */}
      <section className="relative px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9 }}
          whileHover={{ y: -5 }}
          className="max-w-5xl mx-auto p-2 bg-gradient-to-br from-red-500/30 via-white/10 to-orange-500/20 rounded-[30px] shadow-2xl shadow-black/40"
        >
          <div className="overflow-hidden rounded-[24px]">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-[280px] md:h-[460px] object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
        </motion.div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative px-6 md:px-16 py-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-[#1b171b] border border-white/10 rounded-[25px] p-7 md:p-10 shadow-xl shadow-black/20 hover:border-red-400/30 transition-colors duration-500"
          >
            <span className="text-[#ff6666] text-xs font-bold tracking-[3px]">
              INTRODUCTION
            </span>

            <p className="text-gray-300 text-base md:text-lg leading-8 mt-5">
              {blog.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ARTICLE CONTENT */}
      <section className="relative px-6 md:px-16 pb-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-10"
          >
            <span className="text-[#ff6666] text-xs font-bold tracking-[4px]">
              INSIDE THE ARTICLE
            </span>

            <h2 className="text-2xl md:text-3xl font-bold mt-3">
              What You Need to{" "}
              <span className="text-[#ff6666]">Know</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blog.content?.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 2) * 0.12,
                }}
                whileHover={{ y: -8, scale: 1.015 }}
                className="group relative overflow-hidden bg-gradient-to-br from-[#211b20] to-[#171317] border border-white/10 hover:border-red-400/40 rounded-[25px] p-7 md:p-8 shadow-xl shadow-black/20 transition-colors duration-500"
              >
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-red-500/10 blur-[55px] rounded-full group-hover:bg-red-500/20 transition-all duration-500" />

                <div className="relative">
                  <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-400/20 flex items-center justify-center text-[#ff6666] font-bold mb-6">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-[#ff6666] transition-colors duration-300 mb-4">
                    {item.heading}
                  </h3>

                  <p className="text-gray-400 text-sm md:text-base leading-8">
                    {item.text}
                  </p>

                  <div className="w-10 h-[2px] bg-[#ff5555] mt-6 group-hover:w-20 transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* FOOD HIGHLIGHTS */}
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-16"
          >
            <span className="text-[#ff6666] text-xs font-bold tracking-[4px]">
              QUICK TAKEAWAYS
            </span>

            <h2 className="text-2xl md:text-3xl font-bold mt-3 mb-7">
              Key <span className="text-[#ff6666]">Highlights</span>
            </h2>

            <div className="bg-[#1b171b] border border-white/10 rounded-[25px] p-7 md:p-9">
              <div className="space-y-5">
                {blog.content?.slice(0, 4).map((item, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <span className="w-8 h-8 shrink-0 rounded-full bg-red-500/10 border border-red-400/20 text-[#ff6666] flex items-center justify-center font-bold text-sm">
                      ✓
                    </span>

                    <div>
                      <h3 className="font-semibold text-white mb-1">
                        {item.heading}
                      </h3>
                      <p className="text-gray-400 text-sm leading-7">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* PREVIOUS AND NEXT BLOG */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-16">
            {previousBlog ? (
              <Link
                to={`/blog/${previousBlog.id}`}
                className="group bg-[#1b171b] border border-white/10 hover:border-red-400/40 rounded-[22px] p-6 transition-all duration-300 hover:-translate-y-2"
              >
                <span className="text-[#ff6666] text-xs tracking-widest font-bold">
                  ← PREVIOUS ARTICLE
                </span>
                <h3 className="text-lg font-bold mt-4 group-hover:text-[#ff6666] transition-colors">
                  {previousBlog.title}
                </h3>
                <p className="text-gray-500 text-sm mt-3">
                  {previousBlog.read}
                </p>
              </Link>
            ) : (
              <div className="bg-[#1b171b]/50 border border-white/10 rounded-[22px] p-6">
                <span className="text-gray-500 text-xs font-bold">
                  FIRST ARTICLE
                </span>
                <p className="text-gray-400 mt-4">
                  You are reading the first article.
                </p>
              </div>
            )}

            {nextBlog ? (
              <Link
                to={`/blog/${nextBlog.id}`}
                className="group bg-[#1b171b] border border-white/10 hover:border-red-400/40 rounded-[22px] p-6 transition-all duration-300 hover:-translate-y-2 md:text-right"
              >
                <span className="text-[#ff6666] text-xs tracking-widest font-bold">
                  NEXT ARTICLE →
                </span>
                <h3 className="text-lg font-bold mt-4 group-hover:text-[#ff6666] transition-colors">
                  {nextBlog.title}
                </h3>
                <p className="text-gray-500 text-sm mt-3">
                  {nextBlog.read}
                </p>
              </Link>
            ) : (
              <div className="bg-[#1b171b]/50 border border-white/10 rounded-[22px] p-6 md:text-right">
                <span className="text-gray-500 text-xs font-bold">
                  LAST ARTICLE
                </span>
                <p className="text-gray-400 mt-4">
                  You have reached the last article.
                </p>
              </div>
            )}
          </section>

          {/* RELATED BLOGS */}
          <section className="mt-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mb-9"
            >
              <span className="text-[#ff6666] text-xs font-bold tracking-[4px]">
                KEEP EXPLORING
              </span>

              <h2 className="text-2xl md:text-3xl font-bold mt-3">
                Related <span className="text-[#ff6666]">Articles</span>
              </h2>

              <p className="text-gray-400 mt-3">
                Discover more interesting food stories from FoodSphere.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherBlogs.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  whileHover={{ y: -9 }}
                  className="overflow-hidden bg-[#1b171b] border border-white/10 hover:border-red-400/40 rounded-[23px] group transition-colors duration-300"
                >
                  <Link to={`/blog/${item.id}`}>
                    <div className="h-48 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>

                    <div className="p-6">
                      <span className="text-[#ff6666] text-[10px] tracking-widest font-bold">
                        {item.category}
                      </span>

                      <h3 className="text-lg font-bold mt-3 group-hover:text-[#ff6666] transition-colors line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-gray-400 text-sm leading-7 mt-3 line-clamp-2">
                        {item.description}
                      </p>

                      <div className="text-[#ff6666] text-sm font-semibold mt-5">
                        Read Article →
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>

          {/* PREMIUM CTA */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden mt-20 rounded-[30px] border border-red-400/20 bg-gradient-to-br from-[#28191c] via-[#1c171b] to-[#171317] p-9 md:p-14 text-center shadow-2xl shadow-black/30"
          >
            <div className="absolute top-0 right-0 w-56 h-56 bg-red-500/10 blur-[90px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500/10 blur-[80px] rounded-full" />

            <div className="relative">
              <span className="text-[#ff6666] text-xs font-bold tracking-[4px]">
                FOODSPHERE EXPERIENCE
              </span>

              <h2 className="text-2xl md:text-4xl font-extrabold mt-6 mb-5">
                Discover More with{" "}
                <span className="text-[#ff6666]">FoodSphere</span>
              </h2>

              <p className="text-gray-400 text-sm md:text-base leading-8 max-w-xl mx-auto mb-9">
                Explore delicious food, make smarter food choices
                and enjoy a better food experience.
              </p>

              <motion.div
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.96 }}
                className="inline-block"
              >
                <Link
                  to="/blog"
                  className="inline-block bg-gradient-to-r from-[#ff5555] to-orange-500 px-9 py-4 rounded-full font-bold shadow-lg shadow-red-500/20 hover:shadow-red-500/40 transition-shadow duration-300"
                >
                  Explore More Blogs →
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* BACK TO TOP */}
          <div className="text-center mt-12">
            <button
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              className="px-7 py-3 rounded-full border border-red-400/30 text-[#ff6666] hover:bg-red-500 hover:text-white transition-all duration-300"
            >
              ↑ Back to Top
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default BlogDetails;