import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Star, Users, Clock, ShieldCheck, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '@/src/data/services';
import { portfolio } from '@/src/data/portfolio';
import * as Icons from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1920"
          alt="Modern Interior"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Ремонт квартир <br />
            <span className="text-orange-500">с гарантией качества</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl">
            Превращаем бетонные стены в уютный дом вашей мечты. Фиксированная смета, соблюдение сроков и профессиональная команда.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="bg-orange-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
            >
              Рассчитать стоимость <ArrowRight size={20} />
            </Link>
            <Link
              to="/portfolio"
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all text-center"
            >
              Наши работы
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex gap-12 text-white/80">
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-orange-500">10+</span>
          <span className="text-sm leading-tight">Лет на <br />рынке</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-orange-500">500+</span>
          <span className="text-sm leading-tight">Готовых <br />проектов</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-orange-500">3 года</span>
          <span className="text-sm leading-tight">Гарантия на <br />работы</span>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: Clock, title: "Соблюдение сроков", desc: "Прописываем сроки в договоре и платим неустойку за каждый день просрочки." },
    { icon: ShieldCheck, title: "Гарантия 3 года", desc: "Мы уверены в качестве своих работ и предоставляем длительную гарантию." },
    { icon: Calculator, title: "Честная смета", desc: "Цена не меняется в процессе ремонта. Все расходы прозрачны и обоснованы." },
    { icon: Users, title: "Профи-бригады", desc: "У нас работают только опытные славянские мастера с профильным образованием." },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Почему выбирают нас</h2>
          <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-6">
                <f.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServicesPreview = () => {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Наши услуги</h2>
            <p className="text-gray-600 max-w-xl">Выполняем полный спектр работ: от косметического обновления до сложного дизайнерского переустройства.</p>
          </div>
          <Link to="/services" className="text-orange-500 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            Все услуги <ArrowRight size={20} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((s) => {
            const IconComponent = (Icons as any)[s.icon] || Icons.Wrench;
            return (
              <Link
                key={s.id}
                to={`/services/${s.id}`}
                className="group relative overflow-hidden rounded-2xl aspect-[4/5]"
              >
                <img
                  src={s.image}
                  alt={s.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="w-12 h-12 bg-orange-500 text-white rounded-lg flex items-center justify-center mb-4 transform -translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <IconComponent size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">{s.description}</p>
                  <span className="text-orange-400 font-bold">{s.price}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const PortfolioPreview = () => {
  return (
    <section className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Наши последние работы</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Посмотрите, как мы преображаем пространства. Каждый проект — это история успеха и довольных клиентов.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolio.slice(0, 2).map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-3xl">
              <img
                src={item.image}
                alt={item.title}
                className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Link
                  to={`/portfolio/${item.id}`}
                  className="bg-white text-gray-900 px-6 py-3 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                >
                  Смотреть проект
                </Link>
              </div>
              <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black/80 to-transparent">
                <span className="text-orange-500 text-sm font-bold uppercase tracking-wider">{item.category}</span>
                <h3 className="text-2xl font-bold mt-1">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white hover:text-gray-900 transition-all"
          >
            Смотреть все работы <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <div>
      <Hero />
      <Features />
      <ServicesPreview />
      <PortfolioPreview />
      
      {/* Call to Action */}
      <section className="py-24 bg-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Готовы начать ремонт?</h2>
          <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">Оставьте заявку на бесплатный замер и получите детальную смету уже на следующий день.</p>
          <Link
            to="/contact"
            className="bg-white text-orange-600 px-10 py-5 rounded-full text-xl font-bold hover:bg-gray-100 transition-all shadow-xl"
          >
            Записаться на замер
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
