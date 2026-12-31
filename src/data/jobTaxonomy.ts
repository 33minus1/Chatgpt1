export type JobProfession = { name: string; skills: string[] }
export type JobGroup = { name: string; professions: JobProfession[] }
export type JobDomain = { name: string; groups: JobGroup[] }
export const jobTaxonomy: JobDomain[] = [
  {
    "name": "تولید و صنعت",
    "groups": [
      {
        "name": "پوشاک و نساجی",
        "professions": [
          {
            "name": "چرخکار",
            "skills": [
              "راسته‌دوزی",
              "سردوزی",
              "دوسوزنه",
              "زیگزاگ"
            ]
          },
          {
            "name": "برشکار",
            "skills": [
              "قیچی عمودبر",
              "قیچی نواری",
              "چیدمان الگو"
            ]
          },
          {
            "name": "الگوساز",
            "skills": ["الگوسازی دستی","درجه‌بندی سایز","اصلاح الگو"]
          },
          {
            "name": "اتوکار",
            "skills": ["اتو صنعتی","تنظیم دما و بخار","کنترل ظاهر پوشاک"]
          },
          {
            "name": "کنترل کیفیت",
            "skills": ["بازرسی محصول","ثبت ایراد","اندازه‌گیری و کنترل ابعاد"]
          },
          {
            "name": "بسته‌بند",
            "skills": ["بسته‌بندی کالا","کنترل برچسب","شمارش و تفکیک سفارش"]
          }
        ]
      },
      {
        "name": "صنایع غذایی",
        "professions": [
          {
            "name": "اپراتور تولید",
            "skills": []
          },
          {
            "name": "بسته‌بند مواد غذایی",
            "skills": []
          }
        ]
      },
      {
        "name": "فلزکاری",
        "professions": [
          {
            "name": "جوشکار",
            "skills": ["جوشکاری برق","جوشکاری CO2","خواندن نقشه فنی","ایمنی جوشکاری"]
          },
          {
            "name": "تراشکار",
            "skills": []
          },
          {
            "name": "مونتاژکار",
            "skills": []
          }
        ]
      },
      {
        "name": "چوب و مبلمان",
        "professions": [
          {
            "name": "نجار",
            "skills": ["برش چوب","مونتاژ مصنوعات چوبی","کار با ابزار نجاری"]
          },
          {
            "name": "کابینت‌ساز",
            "skills": []
          },
          {
            "name": "رنگ‌کار",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "فروش و بازرگانی",
    "groups": [
      {
        "name": "خرده‌فروشی",
        "professions": [
          {
            "name": "فروشنده",
            "skills": [
              "ارتباط با مشتری",
              "فروش حضوری",
              "چیدمان کالا"
            ]
          },
          {
            "name": "صندوقدار",
            "skills": []
          },
          {
            "name": "مدیر فروشگاه",
            "skills": []
          }
        ]
      },
      {
        "name": "عمده‌فروشی و پخش",
        "professions": [
          {
            "name": "ویزیتور",
            "skills": []
          },
          {
            "name": "بازاریاب",
            "skills": []
          },
          {
            "name": "مسئول پخش",
            "skills": []
          }
        ]
      },
      {
        "name": "تجارت آنلاین",
        "professions": [
          {
            "name": "فروشنده اینترنتی",
            "skills": []
          },
          {
            "name": "مدیر فروش آنلاین",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "ساختمان و عمران",
    "groups": [
      {
        "name": "اجرای ساختمان",
        "professions": [
          {
            "name": "بنا",
            "skills": []
          },
          {
            "name": "آرماتوربند",
            "skills": []
          },
          {
            "name": "قالب‌بند",
            "skills": []
          }
        ]
      },
      {
        "name": "نازک‌کاری",
        "professions": [
          {
            "name": "کاشی‌کار",
            "skills": []
          },
          {
            "name": "نقاش ساختمان",
            "skills": []
          },
          {
            "name": "گچ‌کار",
            "skills": []
          }
        ]
      },
      {
        "name": "تأسیسات",
        "professions": [
          {
            "name": "لوله‌کش",
            "skills": []
          },
          {
            "name": "برقکار ساختمان",
            "skills": []
          },
          {
            "name": "نصاب تهویه",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "تعمیرات و خدمات فنی",
    "groups": [
      {
        "name": "خودرو",
        "professions": [
          {
            "name": "مکانیک خودرو",
            "skills": []
          },
          {
            "name": "برقکار خودرو",
            "skills": []
          },
          {
            "name": "صافکار",
            "skills": []
          }
        ]
      },
      {
        "name": "لوازم و الکترونیک",
        "professions": [
          {
            "name": "تعمیرکار لوازم خانگی",
            "skills": []
          },
          {
            "name": "تعمیرکار موبایل",
            "skills": []
          }
        ]
      },
      {
        "name": "ماشین‌آلات",
        "professions": [
          {
            "name": "تکنسین تعمیرات",
            "skills": []
          },
          {
            "name": "مکانیک صنعتی",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "حمل‌ونقل و لجستیک",
    "groups": [
      {
        "name": "رانندگی",
        "professions": [
          {
            "name": "راننده سواری",
            "skills": ["رانندگی ایمن شهری","آشنایی با مسیرهای شهری","رعایت قوانین راهنمایی و رانندگی","نگهداری اولیه خودرو"]
          },
          {
            "name": "راننده کامیون",
            "skills": ["رانندگی خودرو سنگین","بارگیری ایمن","ثبت بارنامه","کنترل فنی پیش از حرکت"]
          },
          {
            "name": "راننده تاکسی",
            "skills": ["مسیرشناسی شهری","برخورد با مسافر","رانندگی ایمن","کار با مسیریاب"]
          }
        ]
      },
      {
        "name": "انبار و ارسال",
        "professions": [
          {
            "name": "انباردار",
            "skills": ["ثبت ورود و خروج کالا","انبارگردانی","چیدمان و کدگذاری کالا"]
          },
          {
            "name": "پیک",
            "skills": ["مسیریابی","تحویل مرسوله","کار با نقشه موبایل"]
          },
          {
            "name": "باربر",
            "skills": []
          },
          {
            "name": "مسئول ارسال",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "رستوران و صنایع غذایی",
    "groups": [
      {
        "name": "آشپزخانه",
        "professions": [
          {
            "name": "آشپز",
            "skills": ["آماده‌سازی غذا","بهداشت مواد غذایی","پخت غذا"]
          },
          {
            "name": "کمک‌آشپز",
            "skills": []
          },
          {
            "name": "فست‌فودکار",
            "skills": []
          }
        ]
      },
      {
        "name": "نانوایی و شیرینی",
        "professions": [
          {
            "name": "نانوا",
            "skills": []
          },
          {
            "name": "قناد",
            "skills": []
          }
        ]
      },
      {
        "name": "پذیرایی",
        "professions": [
          {
            "name": "پیشخدمت",
            "skills": []
          },
          {
            "name": "باریستا",
            "skills": ["تهیه قهوه","کار با اسپرسوساز","خدمات مشتری"]
          }
        ]
      }
    ]
  },
  {
    "name": "کشاورزی و دامپروری",
    "groups": [
      {
        "name": "زراعت",
        "professions": [
          {
            "name": "کشاورز",
            "skills": []
          },
          {
            "name": "کارگر مزرعه",
            "skills": []
          },
          {
            "name": "راننده تراکتور",
            "skills": []
          }
        ]
      },
      {
        "name": "دام و طیور",
        "professions": [
          {
            "name": "دامدار",
            "skills": []
          },
          {
            "name": "مرغدار",
            "skills": []
          }
        ]
      },
      {
        "name": "باغ و گلخانه",
        "professions": [
          {
            "name": "باغبان",
            "skills": []
          },
          {
            "name": "گلخانه‌دار",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "سلامت و درمان",
    "groups": [
      {
        "name": "درمان",
        "professions": [
          {
            "name": "پرستار",
            "skills": []
          },
          {
            "name": "بهیار",
            "skills": []
          },
          {
            "name": "پزشک",
            "skills": []
          }
        ]
      },
      {
        "name": "پشتیبانی درمان",
        "professions": [
          {
            "name": "منشی درمانگاه",
            "skills": []
          },
          {
            "name": "تکنسین آزمایشگاه",
            "skills": []
          },
          {
            "name": "دستیار دندانپزشک",
            "skills": []
          }
        ]
      },
      {
        "name": "مراقبت",
        "professions": [
          {
            "name": "مراقب سالمند",
            "skills": []
          },
          {
            "name": "مراقب بیمار",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "آموزش و تدریس",
    "groups": [
      {
        "name": "مدرسه و خصوصی",
        "professions": [
          {
            "name": "معلم",
            "skills": []
          },
          {
            "name": "مدرس خصوصی",
            "skills": []
          }
        ]
      },
      {
        "name": "آموزش مهارت",
        "professions": [
          {
            "name": "مربی فنی",
            "skills": []
          },
          {
            "name": "مدرس زبان",
            "skills": []
          },
          {
            "name": "مربی کودک",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "فناوری اطلاعات",
    "groups": [
      {
        "name": "نرم‌افزار",
        "professions": [
          {
            "name": "برنامه‌نویس",
            "skills": [
              "جاوااسکریپت",
              "تایپ‌اسکریپت",
              "پایگاه داده"
            ]
          },
          {
            "name": "طراح وب",
            "skills": []
          },
          {
            "name": "آزمونگر نرم‌افزار",
            "skills": []
          }
        ]
      },
      {
        "name": "زیرساخت",
        "professions": [
          {
            "name": "تکنسین شبکه",
            "skills": ["کابل‌کشی شبکه","پیکربندی روتر","عیب‌یابی شبکه"]
          },
          {
            "name": "پشتیبان رایانه",
            "skills": []
          }
        ]
      },
      {
        "name": "داده",
        "professions": [
          {
            "name": "تحلیلگر داده",
            "skills": []
          },
          {
            "name": "کارشناس هوش مصنوعی",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "هنر، طراحی و رسانه",
    "groups": [
      {
        "name": "گرافیک",
        "professions": [
          {
            "name": "طراح گرافیک",
            "skills": []
          },
          {
            "name": "طراح تبلیغات",
            "skills": []
          }
        ]
      },
      {
        "name": "رسانه",
        "professions": [
          {
            "name": "عکاس",
            "skills": []
          },
          {
            "name": "فیلمبردار",
            "skills": []
          },
          {
            "name": "تدوینگر",
            "skills": []
          },
          {
            "name": "تولیدکننده محتوا",
            "skills": []
          }
        ]
      },
      {
        "name": "هنرهای دستی",
        "professions": [
          {
            "name": "هنرمند صنایع دستی",
            "skills": []
          },
          {
            "name": "خیاط هنری",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "مالی و حسابداری",
    "groups": [
      {
        "name": "حسابداری",
        "professions": [
          {
            "name": "حسابدار",
            "skills": [
              "ثبت سند",
              "اکسل",
              "حقوق و دستمزد"
            ]
          },
          {
            "name": "کمک‌حسابدار",
            "skills": []
          },
          {
            "name": "حسابرس",
            "skills": []
          }
        ]
      },
      {
        "name": "خدمات مالی",
        "professions": [
          {
            "name": "کارشناس مالیات",
            "skills": []
          },
          {
            "name": "کارشناس بیمه",
            "skills": []
          },
          {
            "name": "صندوقدار",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "اداری و مدیریتی",
    "groups": [
      {
        "name": "اداری",
        "professions": [
          {
            "name": "منشی",
            "skills": []
          },
          {
            "name": "مسئول دفتر",
            "skills": []
          },
          {
            "name": "کارمند اداری",
            "skills": []
          }
        ]
      },
      {
        "name": "مدیریت",
        "professions": [
          {
            "name": "مدیر اجرایی",
            "skills": []
          },
          {
            "name": "سرپرست تولید",
            "skills": []
          },
          {
            "name": "کارشناس منابع انسانی",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "حقوقی و مشاوره",
    "groups": [
      {
        "name": "حقوقی",
        "professions": [
          {
            "name": "وکیل",
            "skills": []
          },
          {
            "name": "کارشناس حقوقی",
            "skills": []
          },
          {
            "name": "تنظیم‌کننده قرارداد",
            "skills": []
          }
        ]
      },
      {
        "name": "مشاوره",
        "professions": [
          {
            "name": "مشاور کسب‌وکار",
            "skills": []
          },
          {
            "name": "کارشناس ثبت شرکت",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "زیبایی و آرایش",
    "groups": [
      {
        "name": "آرایش",
        "professions": [
          {
            "name": "آرایشگر زنانه",
            "skills": []
          },
          {
            "name": "آرایشگر مردانه",
            "skills": []
          }
        ]
      },
      {
        "name": "مراقبت زیبایی",
        "professions": [
          {
            "name": "ناخن‌کار",
            "skills": []
          },
          {
            "name": "متخصص مراقبت پوست",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "خدمات عمومی و خانگی",
    "groups": [
      {
        "name": "خدمات",
        "professions": [
          {
            "name": "نظافتچی",
            "skills": []
          },
          {
            "name": "سرایدار",
            "skills": []
          },
          {
            "name": "نیروی خدماتی",
            "skills": []
          }
        ]
      },
      {
        "name": "مراقبت در منزل",
        "professions": [
          {
            "name": "پرستار کودک",
            "skills": []
          },
          {
            "name": "مراقب سالمند",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "حراست و ایمنی",
    "groups": [
      {
        "name": "حفاظت",
        "professions": [
          {
            "name": "نگهبان",
            "skills": []
          },
          {
            "name": "مسئول حراست",
            "skills": []
          }
        ]
      },
      {
        "name": "ایمنی",
        "professions": [
          {
            "name": "کارشناس ایمنی",
            "skills": []
          },
          {
            "name": "آتش‌نشان",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "گردشگری و اقامت",
    "groups": [
      {
        "name": "اقامت",
        "professions": [
          {
            "name": "پذیرشگر هتل",
            "skills": []
          },
          {
            "name": "خانه‌دار هتل",
            "skills": []
          }
        ]
      },
      {
        "name": "سفر",
        "professions": [
          {
            "name": "راهنمای گردشگری",
            "skills": []
          },
          {
            "name": "کارمند آژانس",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "ورزش و تناسب اندام",
    "groups": [
      {
        "name": "مربیگری",
        "professions": [
          {
            "name": "مربی بدنسازی",
            "skills": []
          },
          {
            "name": "مربی ورزش",
            "skills": []
          },
          {
            "name": "داور",
            "skills": []
          }
        ]
      },
      {
        "name": "باشگاه",
        "professions": [
          {
            "name": "مدیر باشگاه",
            "skills": []
          },
          {
            "name": "پذیرشگر باشگاه",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "محیط زیست و منابع طبیعی",
    "groups": [
      {
        "name": "فضای سبز",
        "professions": [
          {
            "name": "باغبان شهری",
            "skills": []
          },
          {
            "name": "کارگر فضای سبز",
            "skills": []
          }
        ]
      },
      {
        "name": "پسماند",
        "professions": [
          {
            "name": "کارگر بازیافت",
            "skills": []
          },
          {
            "name": "کارشناس محیط زیست",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "خدمات اجتماعی و فرهنگی",
    "groups": [
      {
        "name": "فرهنگ",
        "professions": [
          {
            "name": "کتابدار",
            "skills": []
          },
          {
            "name": "مجری رویداد",
            "skills": []
          }
        ]
      },
      {
        "name": "اجتماعی",
        "professions": [
          {
            "name": "مددکار اجتماعی",
            "skills": []
          },
          {
            "name": "فعال خدمات خیریه",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "مخابرات و ارتباطات",
    "groups": [
      {
        "name": "شبکه ارتباطی",
        "professions": [
          {
            "name": "نصاب فیبر نوری",
            "skills": []
          },
          {
            "name": "تکنسین مخابرات",
            "skills": []
          }
        ]
      },
      {
        "name": "پشتیبانی",
        "professions": [
          {
            "name": "کارشناس ارتباطات",
            "skills": []
          },
          {
            "name": "تکنسین تجهیزات",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "انرژی و تأسیسات صنعتی",
    "groups": [
      {
        "name": "برق",
        "professions": [
          {
            "name": "برقکار صنعتی",
            "skills": []
          },
          {
            "name": "تکنسین تابلو برق",
            "skills": []
          }
        ]
      },
      {
        "name": "تأسیسات",
        "professions": [
          {
            "name": "تکنسین موتورخانه",
            "skills": []
          },
          {
            "name": "نصاب پنل خورشیدی",
            "skills": []
          }
        ]
      }
    ]
  },
  {
    "name": "کارهای عمومی و بدون تخصص",
    "groups": [
      {
        "name": "کار عمومی",
        "professions": [
          {
            "name": "کارگر ساده",
            "skills": []
          },
          {
            "name": "کمک‌کار تولید",
            "skills": []
          },
          {
            "name": "کارگر بسته‌بندی",
            "skills": []
          }
        ]
      },
      {
        "name": "خدمات و یادگیری",
        "professions": [
          {
            "name": "نیروی خدماتی",
            "skills": []
          },
          {
            "name": "کارآموز",
            "skills": []
          },
          {
            "name": "کمک‌انباردار",
            "skills": []
          }
        ]
      }
    ]
  }
]
