import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { portfolio } from '@/src/data/portfolio';
import { ArrowLeft, Maximize2, Clock, Wallet, CheckCircle2 } from 'lucide-react';

const PortfolioDetail = () => {
  const { id } = useParams();
  const project = portfolio.find(p => p.id === id);

  if (!project) {
    return <Navigate to="/portfolio" />;
  }

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-gray-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-orange-400 font-bold mb-6 hover:text-orange-300 transition-colors">
            <ArrowLeft size={20} /> Назад к портфолио
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{project.title}</h1>
          <div className="flex flex-wrap gap-8 mt-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <Maximize2 size={20} className="text-orange-500" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase">Площадь</p>
                <p className="font-bold">{project.area}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <Clock size={20} className="text-orange-500" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase">Срок</p>
                <p className="font-bold">{project.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                <Wallet size={20} className="text-orange-500" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase">Стоимость</p>
                <p className="font-bold">{project.cost}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery & Description */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-8">
              <img
                src={project.image}
                alt={project.title}
                className="w-full rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="grid grid-cols-2 gap-8">
                <img
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800"
                  alt="Detail 1"
                  className="w-full aspect-square object-cover rounded-3xl"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800"
                  alt="Detail 2"
                  className="w-full aspect-square object-cover rounded-3xl"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <div className="sticky top-32">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">О проекте</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {project.description} В данном проекте мы реализовали современное и функциональное пространство, учитывая все пожелания заказчика. Были проведены полные демонтажные работы, замена всех коммуникаций и финишная отделка премиальными материалами.
                </p>
                
                <h3 className="text-xl font-bold text-gray-900 mb-6">Выполненные работы:</h3>
                <ul className="space-y-4 mb-12">
                  {[
                    "Разработка дизайн-проекта",
                    "Демонтаж старых покрытий",
                    "Выравнивание стен и потолков",
                    "Монтаж электропроводки",
                    "Замена сантехники",
                    "Укладка напольных покрытий",
                    "Покраска и поклейка обоев",
                    "Установка дверей и плинтусов"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="text-orange-500" size={20} />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className="block w-full bg-orange-500 text-white text-center py-5 rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20"
                >
                  Хочу такой же ремонт
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortfolioDetail;
