import { Suspense } from 'react';
import { motion } from 'motion/react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getPostBySlug, getAdjacentPosts, getLazyContent } from '../data/posts';
import { useMotionVariants } from '../hooks/useMotionVariants';

export function WritingPost() {
  const { slug } = useParams<{ slug: string }>();
  const { fadeUp } = useMotionVariants();

  const post = slug ? getPostBySlug(slug) : undefined;
  const Content = slug ? getLazyContent(slug) : undefined;

  if (!post || !Content) {
    return <Navigate to="/" replace />;
  }

  const { prev, next } = getAdjacentPosts(post.slug);

  return (
    <div className="min-h-screen max-w-[640px] mx-auto px-6 py-24 md:py-32 flex flex-col gap-16">
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="flex flex-col gap-12"
      >
        {/* Header */}
        <header className="flex flex-col gap-8">
          <Link
            to="/"
            className="text-[#737373] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED] transition-colors duration-200 group flex items-center gap-1 w-fit outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 dark:focus-visible:ring-offset-[#0A0A0A] rounded-sm"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-[2px]">
              &larr;
            </span>{' '}
            Back
          </Link>

          <div className="flex flex-col gap-2">
            <h1 className="text-[20px] font-semibold optical-align">{post.title}</h1>
            <p className="text-[#737373] dark:text-[#888888]">{post.subtitle}</p>
            <p className="font-mono text-[13px] text-[#737373] dark:text-[#888888] tabular-nums mt-1">
              {post.date}
            </p>
          </div>
        </header>

        {/* Content */}
        <article className="flex flex-col gap-6 text-[#171717] dark:text-[#EDEDED]">
          <Suspense fallback={null}>
            <Content />
          </Suspense>
        </article>

        {/* Navigation */}
        <nav className="pt-12 mt-8 border-t border-[#E5E5E5] dark:border-[#262626] flex flex-col gap-4">
          {next && (
            <Link
              to={`/writing/${next.slug}`}
              className="group flex flex-col gap-1 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 dark:focus-visible:ring-offset-[#0A0A0A] rounded-sm p-2 -ml-2"
            >
              <div className="flex items-center justify-between text-[#737373] dark:text-[#888888] text-[13px]">
                <span>Next</span>
                <span className="arrow-hover transition-transform duration-200 group-hover:translate-x-[2px]">
                  &rarr;
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-medium text-[#171717] dark:text-[#EDEDED] group-hover:text-[#0A0A0A] dark:group-hover:text-white transition-colors duration-200">
                  {next.title}
                </span>
                <span className="text-[#737373] dark:text-[#888888] text-[14px]">
                  {next.subtitle}
                </span>
              </div>
            </Link>
          )}
          {prev && (
            <Link
              to={`/writing/${prev.slug}`}
              className="group flex flex-col gap-1 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 dark:focus-visible:ring-offset-[#0A0A0A] rounded-sm p-2 -ml-2"
            >
              <div className="flex items-center justify-between text-[#737373] dark:text-[#888888] text-[13px]">
                <span>Previous</span>
                <span className="arrow-hover transition-transform duration-200 group-hover:-translate-x-[2px]">
                  &larr;
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-medium text-[#171717] dark:text-[#EDEDED] group-hover:text-[#0A0A0A] dark:group-hover:text-white transition-colors duration-200">
                  {prev.title}
                </span>
                <span className="text-[#737373] dark:text-[#888888] text-[14px]">
                  {prev.subtitle}
                </span>
              </div>
            </Link>
          )}
        </nav>
      </motion.div>
    </div>
  );
}
