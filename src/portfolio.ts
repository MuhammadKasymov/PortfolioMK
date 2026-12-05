export const profile = {
  name: 'Мухаммад Касымов',
  city: 'Екатеринбург, Россия',
  format: 'Удалённый формат работы',
  email: 'muhammadkasymov@yandex.ru',
  phone: '+7 901 150-62-69',
  phoneLink: 'tel:+79011506269',
  telegram: 'https://t.me/KasymovMuhammad',
  resume: 'https://ekaterinburg.hh.ru/resume/521259e5ff0923d8ef0039ed1f714e53677a61?print=true',
}

export const experience = [
  {
    company: 'Сервис-Газификация',
    url: 'https://sgaz.pro/',
    role: 'Middle+ Frontend Developer',
    period: 'Февраль 2024 — настоящее время',
    details: [
      'Развиваю клиентскую часть B2B-приложения с микрофронтендами на React и MobX.',
      'Проектирую UI-модули и интерактивные компоненты, перерабатываю устаревшие части приложения.',
      'Диагностирую ошибки в продакшене и оптимизирую рендеринг интерфейса.',
      'Согласовываю API-контракты с бэкенд-командой.',
    ],
  },
  {
    company: 'РУ-Ю',
    url: 'https://ruyou.ru/',
    role: 'Middle Frontend Developer',
    period: 'Октябрь 2022 — февраль 2024',
    details: [
      'Разрабатывал и поддерживал веб-приложения на React и мобильные приложения на React Native.',
      'Подключал REST API и Firebase для авторизации, хранения данных и уведомлений.',
      'Настраивал CI/CD для мобильных релизов, публиковал приложения и писал unit-тесты на Jest.',
      'Проводил ревью кода и помогал начинающим разработчикам.',
    ],
  },
  {
    company: 'EvoTech',
    role: 'Frontend Developer (Trainee → Junior)',
    period: 'Ноябрь 2021 — сентябрь 2022',
    details: [
      'Верстал адаптивные и кроссбраузерные интерфейсы по макетам Figma.',
      'Разрабатывал фильтры и формы, интегрировал интерфейсы с API.',
      'Исправлял ошибки и участвовал в улучшении пользовательского опыта.',
    ],
  },
  {
    company: 'Splintex',
    role: 'Trainee React Developer',
    period: 'Февраль 2021 — октябрь 2021',
    details: [
      'Верстал интерфейсы по макетам.',
      'Реализовывал фильтры и обработчики пользовательских событий.',
    ],
  },
]

type Project = {
  title: string
  company: string
  description: string
  stack: string[]
  preview: 'dashboard' | 'mobile' | 'filters'
  url?: string
}

export const projects: Project[] = [
  {
    title: 'B2B веб-приложение',
    company: 'Сервис-Газификация',
    description: 'Разрабатываю интерфейс в микрофронтенд-архитектуре. Работаю над новыми модулями, рефакторингом и производительностью интерфейса.',
    stack: ['React', 'MobX', 'Микрофронтенды'],
    preview: 'dashboard',
    url: 'https://sgaz.pro/',
  },
  {
    title: 'Веб- и мобильные приложения',
    company: 'РУ-Ю',
    description: 'Разрабатывал интерфейсы на React и React Native. Подключал авторизацию, хранилище и уведомления Firebase, автоматизировал релизы и покрывал тестами бизнес-логику.',
    stack: ['React', 'React Native', 'Firebase', 'REST API', 'Jest', 'CI/CD'],
    preview: 'mobile',
    url: 'https://ruyou.ru/',
  },
  {
    title: 'Адаптивные интерфейсы',
    company: 'EvoTech',
    description: 'Переносил макеты Figma в код, разрабатывал формы и фильтры, подключал API и проверял работу интерфейсов в разных браузерах.',
    stack: ['Figma', 'Адаптивная вёрстка', 'API'],
    preview: 'filters',
  },
]
