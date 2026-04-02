export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  area: string;
  duration: string;
  cost: string;
}

export const portfolio: PortfolioItem[] = [
  {
    id: "skandinavskiy-stil",
    title: "Квартира в скандинавском стиле",
    category: "Дизайнерский ремонт",
    description: "Светлая и просторная трехкомнатная квартира с акцентом на натуральные материалы.",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800",
    area: "85 м²",
    duration: "3 месяца",
    cost: "2 100 000 руб."
  },
  {
    id: "sovremennaya-klassika",
    title: "Современная классика",
    category: "Капитальный ремонт",
    description: "Элегантный интерьер с использованием молдингов и благородных оттенков.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
    area: "64 м²",
    duration: "2.5 месяца",
    cost: "1 450 000 руб."
  },
  {
    id: "loft-v-novostroyke",
    title: "Лофт в новостройке",
    category: "Дизайнерский ремонт",
    description: "Брутальный интерьер с открытой кирпичной кладкой и металлическими элементами.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7eaa511?auto=format&fit=crop&q=80&w=800",
    area: "42 м²",
    duration: "2 месяца",
    cost: "980 000 руб."
  },
  {
    id: "minimalizm-v-studii",
    title: "Минимализм в студии",
    category: "Косметический ремонт",
    description: "Максимально функциональное использование пространства в небольшой квартире.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800",
    area: "30 м²",
    duration: "1 месяц",
    cost: "450 000 руб."
  },
  {
    id: "neoklassika-v-zhk",
    title: "Неоклассика в ЖК",
    category: "Дизайнерский ремонт",
    description: "Роскошный интерьер с золотыми акцентами и мрамором.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
    area: "120 м²",
    duration: "5 месяцев",
    cost: "4 500 000 руб."
  },
  {
    id: "eko-stil-v-zagorode",
    title: "Эко-стиль в загородном доме",
    category: "Капитальный ремонт",
    description: "Использование натурального дерева и камня в отделке.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    area: "200 м²",
    duration: "6 месяцев",
    cost: "6 200 000 руб."
  },
  {
    id: "art-deko-v-tsentre",
    title: "Арт-деко в центре Москвы",
    category: "Дизайнерский ремонт",
    description: "Смелые геометрические формы и контрастные цвета.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
    area: "95 м²",
    duration: "4 месяца",
    cost: "3 100 000 руб."
  },
  {
    id: "hay-tek-v-ofise",
    title: "Хай-тек в офисе",
    category: "Капитальный ремонт",
    description: "Современное рабочее пространство с открытыми коммуникациями.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    area: "150 м²",
    duration: "3 месяца",
    cost: "2 800 000 руб."
  },
  {
    id: "provans-v-kvartire",
    title: "Прованс в квартире",
    category: "Косметический ремонт",
    description: "Уютный и светлый интерьер с цветочными мотивами.",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800",
    area: "55 м²",
    duration: "1.5 месяца",
    cost: "650 000 руб."
  },
  {
    id: "industrialny-loft",
    title: "Индустриальный лофт",
    category: "Дизайнерский ремонт",
    description: "Бетонные стены и винтажная мебель.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7eaa511?auto=format&fit=crop&q=80&w=800",
    area: "75 м²",
    duration: "3.5 месяца",
    cost: "1 900 000 руб."
  }
];
