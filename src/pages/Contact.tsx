import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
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
            Контакты
          </motion.h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Мы всегда на связи и готовы ответить на любые ваши вопросы о ремонте.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Свяжитесь с нами</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 uppercase tracking-wider font-bold">Телефон</p>
                      <a href="tel:+79991234567" className="text-lg font-bold text-gray-900 hover:text-orange-500 transition-colors">
                        +7 (999) 123-45-67
                      </a>
                      <p className="text-sm text-gray-500">Ежедневно с 9:00 до 21:00</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 uppercase tracking-wider font-bold">Email</p>
                      <a href="mailto:info@remontpro.ru" className="text-lg font-bold text-gray-900 hover:text-orange-500 transition-colors">
                        info@remontpro.ru
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 uppercase tracking-wider font-bold">Офис</p>
                      <p className="text-lg font-bold text-gray-900">
                        г. Москва, ул. Строителей, д. 25, офис 402
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 p-8 rounded-3xl text-white">
                <h3 className="text-xl font-bold mb-4">Мессенджеры</h3>
                <p className="text-gray-400 text-sm mb-6">Пишите нам в удобный для вас мессенджер — отвечаем мгновенно.</p>
                <div className="grid grid-cols-2 gap-4">
                  <a href="#" className="flex items-center justify-center gap-2 bg-blue-600 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
                    <Send size={18} /> Telegram
                  </a>
                  <a href="#" className="flex items-center justify-center gap-2 bg-green-600 py-3 rounded-xl font-bold hover:bg-green-700 transition-all">
                    <MessageSquare size={18} /> WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-xl">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Оставить заявку</h2>
                <p className="text-gray-600 mb-8">Заполните форму ниже, и мы свяжемся с вами для уточнения деталей и записи на бесплатный замер.</p>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Ваше имя</label>
                      <input
                        type="text"
                        placeholder="Иван Иванов"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Телефон</label>
                      <input
                        type="tel"
                        placeholder="+7 (___) ___-__-__"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Тип услуги</label>
                    <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors appearance-none">
                      <option>Косметический ремонт</option>
                      <option>Капитальный ремонт</option>
                      <option>Дизайнерский ремонт</option>
                      <option>Черновая отделка</option>
                      <option>Другое</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Сообщение (необязательно)</label>
                    <textarea
                      rows={4}
                      placeholder="Расскажите немного о вашем проекте..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
                    ></textarea>
                  </div>

                  <button className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20">
                    Отправить заявку
                  </button>
                  
                  <p className="text-xs text-gray-500 text-center">
                    Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] bg-gray-200 relative grayscale hover:grayscale-0 transition-all duration-500">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center">
              <MapPin size={20} />
            </div>
            <div>
              <p className="font-bold text-gray-900">Наш офис здесь</p>
              <p className="text-xs text-gray-500">Приезжайте на кофе и обсуждение проекта</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
