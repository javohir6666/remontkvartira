import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Calculator, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Prices = () => {
  const priceCategories = [
    {
      title: "Косметический",
      price: "от 5 000 руб/м²",
      features: ["Покраска потолков", "Замена обоев", "Укладка ламината", "Замена розеток", "Уборка после ремонта"],
      color: "bg-blue-500"
    },
    {
      title: "Капитальный",
      price: "от 12 000 руб/м²",
      features: ["Демонтажные работы", "Выравнивание стен", "Замена электрики", "Замена сантехники", "Стяжка пола", "Чистовая отделка"],
      color: "bg-orange-500",
      popular: true
    },
    {
      title: "Дизайнерский",
      price: "от 18 000 руб/м²",
      features: ["Дизайн-проект", "3D визуализация", "Авторский надзор", "Премиум материалы", "Сложный свет", "Умный дом"],
      color: "bg-purple-600"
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
            Цены на ремонт
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Прозрачное ценообразование без скрытых платежей. Стоимость фиксируется в договоре.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {priceCategories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`relative bg-white rounded-3xl p-8 border ${cat.popular ? 'border-orange-500 shadow-2xl scale-105 z-10' : 'border-gray-100 shadow-sm'} flex flex-col`}
              >
                {cat.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase">
                    Популярный выбор
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{cat.title}</h3>
                <div className="text-3xl font-bold text-gray-900 mb-6">{cat.price}</div>
                <div className="w-full h-1 bg-gray-100 mb-8 rounded-full overflow-hidden">
                  <div className={`h-full ${cat.color} w-1/3`} />
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {cat.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-600">
                      <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`w-full py-4 rounded-2xl font-bold text-center transition-all ${cat.popular ? 'bg-orange-500 text-white hover:bg-orange-600' : 'bg-gray-900 text-white hover:bg-gray-800'}`}
                >
                  Заказать расчет
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator CTA */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-xl flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full -mr-32 -mt-32" />
            <div className="relative z-10 flex-grow">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Нужна точная смета?</h2>
              <p className="text-gray-600 text-lg mb-8 max-w-xl">
                Наш инженер приедет к вам, сделает точные замеры и составит детальную смету с учетом всех ваших пожеланий. Это абсолютно бесплатно и ни к чему вас не обязывает.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-orange-500 text-white px-8 py-4 rounded-full font-bold hover:bg-orange-600 transition-all"
              >
                Вызвать инженера <ArrowRight size={20} />
              </Link>
            </div>
            <div className="relative z-10 shrink-0">
              <div className="w-48 h-48 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                <Calculator size={80} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Prices;
