import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { blogPosts } from '@/src/data/blog';
import { ArrowLeft, Calendar, User, Share2, Facebook, Send } from 'lucide-react';

const BlogDetail = () => {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return <Navigate to="/blog" />;
  }

  return (
    <div className="pt-24">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="inline-flex items-center gap-2 text-orange-500 font-bold mb-8 hover:text-orange-600 transition-colors">
            <ArrowLeft size={20} /> Назад в блог
          </Link>
          
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
            <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-bold text-xs uppercase">
              {post.category}
            </span>
            <div className="flex items-center gap-1">
              <Calendar size={16} /> {post.date}
            </div>
            <div className="flex items-center gap-1">
              <User size={16} /> {post.author}
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-10 leading-tight">
            {post.title}
          </h1>

          <img
            src={post.image}
            alt={post.title}
            className="w-full rounded-[2.5rem] shadow-2xl mb-12"
            referrerPolicy="no-referrer"
          />

          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
            <p className="text-xl font-medium text-gray-900 italic border-l-4 border-orange-500 pl-6">
              {post.excerpt}
            </p>
            <p>{post.content}</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">Почему это важно?</h2>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1000"
              alt="Interior Detail"
              className="w-full rounded-3xl my-12"
              referrerPolicy="no-referrer"
            />
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>
          </div>

          <div className="mt-16 pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <span className="font-bold text-gray-900">Поделиться:</span>
              <div className="flex gap-3">
                <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <Facebook size={18} />
                </button>
                <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-blue-400 hover:text-white transition-all">
                  <Send size={18} />
                </button>
                <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all">
                  <Share2 size={18} />
                </button>
              </div>
            </div>
            <Link
              to="/contact"
              className="bg-orange-500 text-white px-8 py-4 rounded-full font-bold hover:bg-orange-600 transition-all"
            >
              Обсудить проект
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;
