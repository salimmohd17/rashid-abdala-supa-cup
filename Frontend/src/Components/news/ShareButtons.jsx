import { useState } from "react";
import { motion } from "framer-motion";

import {
  FaFacebookF,
  FaWhatsapp,
  FaLink,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

export const ShareButtons = ({ article }) => {
  const [copied, setCopied] = useState(false);

  const url = window.location.href;

  const message = `📰 ${article.title}

${url}`;

  const shareFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const shareTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        article.title
      )}&url=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const shareWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mt-16 border-t border-slate-200 pt-8"
    >
      <div className="mb-8 flex items-center justify-between">

        <div>

          <h3 className="text-2xl font-bold text-slate-900">
            Share this Article
          </h3>

          <p className="mt-2 text-slate-500">
            Help others discover this story.
          </p>

        </div>

        {copied && (
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Link Copied ✓
          </span>
        )}

      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <button
          onClick={shareFacebook}
          className="flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
        >
          <FaFacebookF />
          Facebook
        </button>

        <button
          onClick={shareTwitter}
          className="flex items-center justify-center gap-3 rounded-xl bg-black px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <FaXTwitter />
          X
        </button>

        <button
          onClick={shareWhatsApp}
          className="flex items-center justify-center gap-3 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-green-700 hover:shadow-lg"
        >
          <FaWhatsapp />
          WhatsApp
        </button>

        <button
          onClick={copyLink}
          className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500 hover:text-amber-500 hover:shadow-lg"
        >
          <FaLink />
          Copy Link
        </button>

      </div>

    </motion.section>
  );
};