import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '@/src/data/services';
import * as Icons from 'lucide-react';

const Services = () => {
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
            Наши услуги
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Мы предлагаем полный спектр услуг по ремонту и отделке жилых и коммерческих помещений.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => {
              const IconComponent = (Icons as any)[s.icon] || Icons.Wrench;
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-orange-500 text-white p-3 rounded-xl">
                      <IconComponent size={24} />
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{s.title}</h3>
                    <p className="text-gray-600 mb-6 line-clamp-3">{s.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-orange-600 font-bold text-lg">{s.price}</span>
                      <Link
                        to={`/services/${s.id}`}
                        className="text-gray-900 font-bold flex items-center gap-2 hover:text-orange-500 transition-colors"
                      >
                        Подробнее <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Как мы работаем</h2>
            <p className="text-gray-600">Прозрачный процесс от первого звонка до новоселья.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Заявка и замер", desc: "Вы оставляете заявку, наш специалист выезжает на объект для бесплатного замера." },
              { step: "02", title: "Смета и договор", desc: "Составляем детальную смету, фиксируем сроки и стоимость в официальном договоре." },
              { step: "03", title: "Ремонтные работы", desc: "Закупаем материалы и приступаем к работам под контролем прораба." },
              { step: "04", title: "Сдача объекта", desc: "Вы принимаете работу, мы подписываем акт и выдаем гарантийный сертификат." },
            ].map((item, i) => (
              <div key={i} className="relative">
                <span className="text-6xl font-black text-orange-100 absolute -top-6 -left-2 z-0">{item.step}</span>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
