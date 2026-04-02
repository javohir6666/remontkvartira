import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { services } from '@/src/data/services';
import { ArrowLeft, CheckCircle2, Phone, Calculator } from 'lucide-react';
import * as Icons from 'lucide-react';

const ServiceDetail = () => {
  const { id } = useParams();
  const service = services.find(s => s.id === id);

  if (!service) {
    return <Navigate to="/services" />;
  }

  const IconComponent = (Icons as any)[service.icon] || Icons.Wrench;

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <Link to="/services" className="inline-flex items-center gap-2 text-orange-400 font-bold mb-6 hover:text-orange-300 transition-colors">
            <ArrowLeft size={20} /> Назад к услугам
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{service.title}</h1>
          <p className="text-xl text-gray-300 max-w-2xl">{service.description}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Описание услуги</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {service.fullDescription}
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Что входит в стоимость:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                {[
                  "Выезд замерщика и консультация",
                  "Составление детальной сметы",
                  "Закупка и доставка материалов",
                  "Демонтажные работы",
                  "Черновая и чистовая отделка",
                  "Вывоз строительного мусора",
                  "Финальная уборка помещения",
                  "Гарантийное обслуживание"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-orange-500 shrink-0" size={20} />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Примерные сроки</h3>
                <p className="text-gray-600 mb-0">
                  Срок выполнения работ зависит от площади помещения и сложности проекта. В среднем данный вид ремонта занимает от 2 до 8 недель. Точные сроки будут зафиксированы в договоре после замера.
                </p>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-6">
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl">
                  <div className="text-center mb-8">
                    <span className="text-gray-500 text-sm uppercase tracking-wider">Стоимость</span>
                    <div className="text-3xl font-bold text-orange-600 mt-1">{service.price}</div>
                  </div>
                  <div className="space-y-4">
                    <Link
                      to="/contact"
                      className="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
                    >
                      <Calculator size={20} /> Рассчитать смету
                    </Link>
                    <a
                      href="tel:+79991234567"
                      className="w-full border border-gray-200 text-gray-900 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                    >
                      <Phone size={20} /> Позвонить нам
                    </a>
                  </div>
                </div>

                <div className="bg-gray-900 p-8 rounded-3xl text-white">
                  <h4 className="text-xl font-bold mb-4">Нужна консультация?</h4>
                  <p className="text-gray-400 text-sm mb-6">Оставьте свой номер, и наш инженер перезвонит вам в течение 15 минут.</p>
                  <form className="space-y-3">
                    <input
                      type="tel"
                      placeholder="+7 (___) ___-__-__"
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-orange-500"
                    />
                    <button className="w-full bg-white text-gray-900 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all">
                      Жду звонка
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
