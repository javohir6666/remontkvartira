import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { portfolio } from '@/src/data/portfolio';
import { ArrowRight, Maximize2, Clock, Wallet } from 'lucide-react';

const Portfolio = () => {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-gray-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Наши работы
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Реализованные проекты, которыми мы гордимся. От небольших студий до роскошных апартаментов.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {portfolio.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Link to={`/portfolio/${item.id}`} className="block relative overflow-hidden rounded-3xl aspect-video mb-6">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-white text-gray-900 p-4 rounded-full">
                      <Maximize2 size={24} />
                    </div>
                  </div>
                  <div className="absolute top-6 left-6">
                    <span className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                      {item.category}
                    </span>
                  </div>
                </Link>
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    <div className="flex flex-wrap gap-6 text-sm font-medium text-gray-500">
                      <div className="flex items-center gap-2">
                        <Maximize2 size={16} className="text-orange-500" /> {item.area}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-orange-500" /> {item.duration}
                      </div>
                      <div className="flex items-center gap-2">
                        <Wallet size={16} className="text-orange-500" /> {item.cost}
                      </div>
                    </div>
                  </div>
                  <Link
                    to={`/portfolio/${item.id}`}
                    className="shrink-0 bg-gray-100 text-gray-900 p-4 rounded-full hover:bg-orange-500 hover:text-white transition-all"
                  >
                    <ArrowRight size={24} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Хотите такой же результат?</h2>
          <Link
            to="/contact"
            className="inline-block bg-orange-500 text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-orange-600 transition-all shadow-lg"
          >
            Обсудить ваш проект
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
