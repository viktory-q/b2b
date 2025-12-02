// Массив с данными кейсов
const caseStudies = [
    {
        id: 1,
        title: "«СпецГрузТранс»: рост прибыли на 40% после внедрения CRM",
        company: "СпецГрузТранс",
        industry: ["Логистика"],
        metrics: ["MQL", "Brand Recall", "SQL", "Win Rate", "Sales Cycle", "Average Deal Size", "NPS", "Customer Retention"],
        result: "100% - 75%",
        complexity: "Средняя",
        shortDescription: "Внедрение CRM с полной перестройкой бизнес-процессов",
        fullDescription: "Компания «СпецГрузТранс» работает на рынке логистики России уже более десяти лет, специализируясь на B2B-грузоперевозках для бизнес-клиентов по всей стране. До недавнего времени основной рабочий инструмент был Excel, а клиентская база данных существовала в разрозненных файлах у нескольких менеджеров. Отсутствовали чёткие стандарты управления сделками, что сильно тормозило рост.",
        results: {
            mql: "+45%",
            brandRecall: "+35%",
            sql: "+90%",
            winRate: "45% vs 20%",
            salesCycle: "16 дней vs 32 дня",
            profit: "+40%"
        }
    },
    {
        id: 2,
        title: "Amazon Business: Рост осведомленности о бренде на 590 б.п.",
        company: "Amazon Business",
        industry: ["Электронная коммерция"],
        metrics: ["CPM", "CTR", "CPL", "LTV", "NPS", "Brand Recall"],
        result: "100% - 75%",
        complexity: "Средняя",
        shortDescription: "Комплексная кампания по повышению узнаваемости бренда",
        fullDescription: "Крупнейшая платформа электронной коммерции запустила целенаправленную кампанию по увеличению узнаваемости бренда среди B2B-клиентов с использованием таргетированной рекламы, контент-маркетинга и партнерских программ.",
        results: {
            brandAwareness: "+590 б.п.",
            ctr: "+22%",
            ltv: "+35%",
            nps: "+40"
        }
    },
    {
        id: 3,
        title: "Внедрение сквозной аналитики для IT-компании",
        company: "TechSolutions Inc.",
        industry: ["IT"],
        metrics: ["ROI/ROMI", "CPL", "MQL", "SQL", "Sales Cycle"],
        result: "75% - 50%",
        complexity: "Высокая",
        shortDescription: "Настройка системы сквозной аналитики для отслеживания ROI",
        fullDescription: "Компания внедрила систему сквозной аналитики для точного отслеживания эффективности маркетинговых каналов и атрибуции конверсий.",
        results: {
            romi: "+180%",
            cpl: "-30%",
            salesCycle: "-25%"
        }
    },
    {
        id: 4,
        title: "Запуск корпоративного портала для производителя",
        company: "ПромТех",
        industry: ["Производство"],
        metrics: ["Customer Retention", "NPS", "Time to Response"],
        result: "100% - 75%",
        complexity: "Средняя",
        shortDescription: "Создание B2B-портала для клиентов",
        fullDescription: "Разработка и внедрение корпоративного портала для дилеров и оптовых покупателей с возможностью самостоятельного оформления заказов, отслеживания статусов и получения документов.",
        results: {
            retention: "+28%",
            nps: "+35",
            responseTime: "-65%"
        }
    },
    {
        id: 5,
        title: "Оптимизация маркетинговых процессов",
        company: "МаркетАналитика",
        industry: ["Маркетинг"],
        metrics: ["Process Automation Level", "Cost Reduction", "ROI/ROMI"],
        result: "50% - 25%",
        complexity: "Низкая",
        shortDescription: "Автоматизация рутинных маркетинговых задач",
        fullDescription: "Внедрение инструментов автоматизации для email-рассылок, сбора лидов и аналитики с целью сокращения ручного труда.",
        results: {
            automation: "+70%",
            costReduction: "-40%",
            timeSaved: "15 часов/неделю"
        }
    },
    {
        id: 6,
        title: "Новый проект",
        company: "Компания",
        industry: [],
        metrics: [],
        result: "Не указан",
        complexity: "Средняя",
        shortDescription: "Описание проекта",
        fullDescription: "Полное описание проекта будет добавлено позже.",
        results: {}
    }
];