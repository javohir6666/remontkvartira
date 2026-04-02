import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, User } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      name: "Александр Соколов",
      role: "Владелец квартиры в ЖК 'Сердце Столицы'",
      text: "Заказывал капитальный ремонт под ключ. Ребята справились на отлично! Смета не выросла ни на рубль, сроки соблюдены. Особенно порадовало качество плиточных работ.",
      rating: 5,
      date: "Февраль 2024"
    },
    {
      name: "Елена Кузнецова",
      role: "Дизайнер интерьеров",
      text: "Сотрудничаю с RemontPro уже на третьем проекте. Очень ответственные мастера, понимают чертежи с полуслова. Всегда на связи и готовы предложить технические решения.",
      rating: 5,
      date: "Январь 2024"
    },
    {
      name: "Михаил и Анна",
      role: "Семья, ремонт в новостройке",
      text: "Делали ремонт в студии. Было важно уложиться в бюджет и сделать быстро. Все получилось! Спасибо прорабу Сергею за дельные советы по материалам.",
      rating: 5,
      date: "Декабрь 2023"
    },
    {
      name: "Виктор Петрович",
      role: "Косметический ремонт офиса",
      text: "Нужно было освежить офис за выходные. Бригада работала круглосуточно, в понедельник сотрудники пришли в обновленное помещение. Профессионально и оперативно.",
      rating: 4,
      date: "Ноябрь 2023"
    }
  ];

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
            Отзывы клиентов
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Честные мнения людей, которые уже доверили нам свой ремонт.
          </p>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((rev, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm relative"
              >
                <Quote className="absolute top-10 right-10 text-orange-100" size={60} />
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      size={18}
                      className={j < rev.rating ? "text-orange-500 fill-orange-500" : "text-gray-200"}
                    />
                  ))}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed mb-8 relative z-10">
                  "{rev.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                    <User size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{rev.name}</h4>
                    <p className="text-sm text-gray-500">{rev.role}</p>
                  </div>
                  <div className="ml-auto text-xs text-gray-400 font-medium">
                    {rev.date}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Reviews Placeholder */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Видео-отзывы</h2>
            <p className="text-gray-600">Наши клиенты рассказывают о своем опыте на камеру.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="relative aspect-video bg-gray-900 rounded-3xl overflow-hidden group cursor-pointer">
                <img
                  src={`https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800&sig=${n}`}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-orange-500 transition-all">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
