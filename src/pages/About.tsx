import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Users, Trophy, Target, Heart } from 'lucide-react';

const About = () => {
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
            О компании
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Создаем комфортные пространства для жизни с 2014 года.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Мы — команда профессионалов, влюбленных в свое дело</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                RemontPro начиналась как небольшая бригада из трех человек. Сегодня мы — полноценная строительная компания с собственным штатом инженеров, дизайнеров и узкопрофильных мастеров.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Наша миссия — сделать процесс ремонта для клиента максимально простым и приятным. Мы берем на себя все хлопоты: от закупки материалов до финальной уборки, чтобы вы могли просто наслаждаться результатом.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange-500" />
                  <span className="font-bold text-gray-900">10 лет опыта</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange-500" />
                  <span className="font-bold text-gray-900">50+ мастеров</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange-500" />
                  <span className="font-bold text-gray-900">Собственный склад</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-orange-500" />
                  <span className="font-bold text-gray-900">Гарантия 3 года</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1541604193435-22287d32c2c2?auto=format&fit=crop&q=80&w=1000"
                alt="Our Team"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white p-8 rounded-3xl shadow-xl hidden md:block">
                <p className="text-4xl font-bold mb-1">500+</p>
                <p className="text-sm font-medium opacity-80">Счастливых семей</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Наши ценности</h2>
            <p className="text-gray-600">То, на чем строится наша работа каждый день.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Trophy, title: "Качество без компромиссов", desc: "Мы используем только проверенные материалы и строго соблюдаем технологические процессы." },
              { icon: Target, title: "Честность и прозрачность", desc: "Никаких скрытых платежей. Вы всегда знаете, за что платите и на каком этапе находится ремонт." },
              { icon: Heart, title: "Забота о клиенте", desc: "Мы слушаем и слышим ваши пожелания, предлагая лучшие решения для вашего бюджета." },
            ].map((v, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 text-center">
                <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <v.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{v.title}</h3>
                <p className="text-gray-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
