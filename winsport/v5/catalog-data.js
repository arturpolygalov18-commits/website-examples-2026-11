const catalogCategories = [
  {
    "id": "basketball",
    "name": "Баскетбольные стойки",
    "url": "https://sportmon.ru/product/basketbol/stoyki/"
  },
  {
    "id": "volleyball",
    "name": "Волейбольные стойки",
    "url": "https://sportmon.ru/product/voleybol/stoyki-i-zashchitnye-protektory/"
  },
  {
    "id": "football",
    "name": "Ворота для мини-футбола и гандбола",
    "url": "https://sportmon.ru/product/gandbol-i-minifutbol/vorota-dlya-mini-futbola-i-gandbola/"
  },
  {
    "id": "gymnastics",
    "name": "Гимнастическое оборудование",
    "url": "https://sportmon.ru/product/gimnasticheskoe-oborudovanie/"
  },
  {
    "id": "workout",
    "name": "Воркаут",
    "url": "https://sportmon.ru/product/vorkaut-gimnasticheskie-kompleksy/vorkaut/"
  },
  {
    "id": "outdoor",
    "name": "Уличные тренажёры",
    "url": "https://sportmon.ru/product/ulichnoe-sportivnoe-oborudovanie/trenazhery/"
  },
  {
    "id": "hockey",
    "name": "Хоккейные ворота",
    "url": "https://sportmon.ru/product/khokkey/vorota-hockey/"
  },
  {
    "id": "surface",
    "name": "Спортивные покрытия",
    "url": "https://sportmon.ru/product/ulichnoe-sportivnoe-pokrytie-i-blagoustroystvo/"
  }
];

const catalogProducts = [
  {
    "group": "basketball",
    "title": "Баскетбольная стойка с выносом 2,25 м",
    "code": "WS 020309",
    "image": "basket-225.jpg",
    "url": "https://sportmon.ru/product/basketbol/stoyki/stoyka-basketbolnaya-bl-st-035/",
    "specs": [
      [
        "Вынос щита",
        "2,25 м"
      ],
      [
        "Установка",
        "Бетонирование, 1–1,2 м"
      ]
    ]
  },
  {
    "group": "basketball",
    "title": "Мобильная баскетбольная стойка",
    "code": "WS 020313",
    "image": "basket-mobile.jpg",
    "url": "https://sportmon.ru/product/basketbol/stoyki/basketbolnaya-stoyka-bl-st-031/",
    "specs": [
      [
        "Вынос щита",
        "До 2,25 м"
      ],
      [
        "Щит",
        "1,8 × 1,05 м"
      ]
    ]
  },
  {
    "group": "volleyball",
    "title": "Пристенные волейбольные стойки",
    "code": "WS 040307",
    "image": "volley-wall.jpg",
    "url": "https://sportmon.ru/product/voleybol/stoyki-i-zashchitnye-protektory/voleybolnye-stoyki-ws040107/",
    "specs": [
      [
        "Высота от основания",
        "2 650 мм"
      ],
      [
        "Установка",
        "К стене и полу"
      ]
    ]
  },
  {
    "group": "volleyball",
    "title": "Волейбольные стойки с гильзами",
    "code": "WS 040304",
    "image": "volley-sleeves.jpg",
    "url": "https://sportmon.ru/product/voleybol/stoyki-i-zashchitnye-protektory/voleybolnye-stoyki-ws040104/",
    "specs": [
      [
        "Высота от основания",
        "2 650 мм"
      ],
      [
        "Установка",
        "Гильзы бетонируются"
      ]
    ]
  },
  {
    "group": "football",
    "title": "Свободностоящие ворота для мини-футбола",
    "code": "WS 060103",
    "image": "goal-free.jpg",
    "url": "https://sportmon.ru/product/gandbol-i-minifutbol/vorota-dlya-mini-futbola-i-gandbola/vorota-dlya-mini-futbola-i-gandbola-ws050103/",
    "specs": [
      [
        "Размер проёма",
        "3 × 2 м"
      ],
      [
        "Установка",
        "Свободностоящие"
      ]
    ]
  },
  {
    "group": "football",
    "title": "Ворота для мини-футбола с гильзами",
    "code": "WS 060113",
    "image": "goal-sleeves.jpg",
    "url": "https://sportmon.ru/product/gandbol-i-minifutbol/vorota-dlya-mini-futbola-i-gandbola/vorota-dlya-mini-futbola-i-gandbola-ws050113/",
    "specs": [
      [
        "Размер ворот",
        "3 × 2 м"
      ],
      [
        "Установка",
        "Стационарные, с гильзами"
      ]
    ]
  },
  {
    "group": "gymnastics",
    "title": "Шведская стенка 2,8 × 0,8 м",
    "code": "WS 070603",
    "image": "wall-bars.jpg",
    "url": "https://sportmon.ru/product/gimnasticheskoe-oborudovanie/stenki/shvedskaya-stenka-2-8kh0-8-m/",
    "specs": [
      [
        "Высота",
        "2,8 м"
      ],
      [
        "Ширина",
        "0,8 м"
      ]
    ]
  },
  {
    "group": "gymnastics",
    "title": "Гимнастическая скамья 3 м",
    "code": "WS 070504",
    "image": "bench.jpg",
    "url": "https://sportmon.ru/product/gimnasticheskoe-oborudovanie/skameyka-gimnasticheskaya/skameyka-gimnasticheskaya-ga-sk-020/",
    "specs": [
      [
        "Длина",
        "3 м"
      ],
      [
        "Ширина × высота",
        "250 × 300 мм"
      ]
    ]
  },
  {
    "group": "workout",
    "title": "Воркаут-комплекс из трёх турников",
    "code": "WS 050116",
    "image": "pull-up.jpg",
    "url": "https://sportmon.ru/product/vorkaut-gimnasticheskie-kompleksy/vorkaut/vorkaut-kompleks-iz-3-turnikov/",
    "specs": [
      [
        "Габариты (Д × Ш × В)",
        "1 401 × 1 205 × 2 600 мм"
      ],
      [
        "Установка",
        "Бетонирование"
      ]
    ]
  },
  {
    "group": "workout",
    "title": "Рукоходы и три турника",
    "code": "WS 050126",
    "image": "monkey-bars.jpg",
    "url": "https://sportmon.ru/product/vorkaut-gimnasticheskie-kompleksy/vorkaut/vorkaut-kompleks-rukokhod-v-podyem-rukokhod-klassicheskiy-i-3-turnika/",
    "specs": [
      [
        "Габариты (Д × Ш × В)",
        "5 120 × 1 401 × 2 600 мм"
      ],
      [
        "Установка",
        "Бетонирование"
      ]
    ]
  },
  {
    "group": "outdoor",
    "title": "Уличный тренажёр «Велосипед и твистер»",
    "code": "WS 1303220",
    "image": "bike-twist.jpg",
    "url": "https://sportmon.ru/product/ulichnoe-sportivnoe-oborudovanie/trenazhery/trenazher-ulichnyy-velo-tvist/",
    "specs": [
      [
        "Габариты (Д × Ш × В)",
        "0,7 × 1,7 × 1,3 м"
      ],
      [
        "Установка",
        "Анкеры или закладные"
      ]
    ]
  },
  {
    "group": "outdoor",
    "title": "Уличный тренажёр «Степпер и подтягивание»",
    "code": "WS 1303228",
    "image": "step-pull.jpg",
    "url": "https://sportmon.ru/product/ulichnoe-sportivnoe-oborudovanie/trenazhery/trenazher-ulichnyy-step-podtyagivanie-dlya-dvoikh/",
    "specs": [
      [
        "Габариты (Д × Ш × В)",
        "0,9 × 1,2 × 1,9 м"
      ],
      [
        "Установка",
        "Анкеры или закладные"
      ]
    ]
  },
  {
    "group": "hockey",
    "title": "Ворота для хоккея с шайбой",
    "code": "WS 160102",
    "image": "hockey-goal.jpg",
    "url": "https://sportmon.ru/product/khokkey/vorota-hockey/khokkeynye-vorota-kh-v-001/",
    "specs": [
      [
        "Рама",
        "Труба Ø 50 мм"
      ],
      [
        "Установка",
        "Штыри для фиксации во льду"
      ]
    ]
  },
  {
    "group": "hockey",
    "title": "Ворота для мини-хоккея",
    "code": "WS 160103",
    "image": "mini-hockey.jpg",
    "url": "https://sportmon.ru/product/khokkey/vorota-hockey/vorota-mini-khokkey/",
    "specs": [
      [
        "Размер (Ш × В × Г)",
        "600 × 500 × 300 мм"
      ],
      [
        "Комплектация",
        "Сетка входит"
      ]
    ]
  },
  {
    "group": "surface",
    "title": "Резиновое покрытие Rubblex Sport",
    "code": "",
    "image": "sport-rubber.jpg",
    "url": "https://sportmon.ru/product/ulichnoe-sportivnoe-pokrytie-i-blagoustroystvo/sportivnoe-pokrytie-dlya-zala/pokrytie-rubblex-sport-/",
    "specs": [
      [
        "Назначение",
        "Спортивные залы и воркаут"
      ],
      [
        "Применение",
        "Постоянное или временное"
      ]
    ]
  },
  {
    "group": "surface",
    "title": "Резиновое покрытие Rubblex Active",
    "code": "",
    "image": "active-rubber.jpg",
    "url": "https://sportmon.ru/product/ulichnoe-sportivnoe-pokrytie-i-blagoustroystvo/ulichnoe-sportivnoe-pokrytie/rezinovoe-pokrytie-rubblex-active/",
    "specs": [
      [
        "Назначение",
        "Детские игровые площадки"
      ],
      [
        "Плотность",
        "1 050 кг/м³"
      ]
    ]
  }
];
