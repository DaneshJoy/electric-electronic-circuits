---
title: "قانون اهم و مدارهای مقاومتی"
pageClass: circuits-lesson
aside: false
---

# قانون اهم و مدارهای مقاومتی

## اهداف یادگیری

در پایان جلسه، دانشجو باید بتواند:

- مفهوم **ولتاژ، جریان و مقاومت** را توضیح دهد.
- رابطه بین این سه کمیت را با **قانون اهم** بیان کند.
- جریان یا ولتاژ یک مقاومت را محاسبه کند.
- توان الکتریکی یک مقاومت را محاسبه و تفسیر کند.
- تفاوت **منبع ولتاژ** و **منبع جریان** را درک کند.
- یک مدار مقاومتی ساده را تحلیل کند.
- مقاومت‌های **Through-Hole، SMD، متغیر، Thermistor و LDR** را از هم تشخیص دهد.
- مقدار مقاومت‌های رنگی و کدهای رایج SMD را بخواند.

---

## نقشه مفهومی جلسه

```mermaid
flowchart TD
    A["مدار الکتریکی"] --> B["ولتاژ V"]
    A --> C["جریان I"]
    A --> D["مقاومت R"]

    B --> E["قانون اهم"]
    C --> E
    D --> E

    E --> F["V = IR"]

    F --> G["تحلیل مدار"]
    G --> H["توان P"]
    H --> I["P = VI"]
    H --> J["P = I²R"]
    H --> K["P = V²/R"]

    D --> L["انواع مقاومت"]
    L --> M["Through-Hole"]
    L --> N["SMD"]
    L --> O["Variable"]
    L --> P["Thermistor / LDR"]

    G --> Q["منبع ولتاژ"]
    G --> R["منبع جریان"]
```

---

## ۱. مقاومت الکتریکی $R$

<figure class="lesson-figure fig-md">
  <img src="./img/01/resistor.png" alt="نماد و نمونهٔ مقاومت الکتریکی" loading="lazy" width="557" height="319">
  <figcaption>نماد و نمونهٔ یک مقاومت.</figcaption>
</figure>

مقاومت میزان مخالفت یک عنصر با عبور جریان الکتریکی است.

واحد مقاومت:

$$
\Omega \quad \text{(Ohm)}
$$

مقدار مقاومت یک هادی به جنس، طول و سطح مقطع آن وابسته است:

$$
R=\rho\frac{L}{A}
$$

| نماد | مفهوم |
| ---: | ---: |
| $R$ | مقاومت |
| $\rho$ | مقاومت ویژه ماده |
| $L$ | طول هادی |
| $A$ | سطح مقطع |

---

## ۲. قانون اهم

رابطه بنیادی بین ولتاژ، جریان و مقاومت:

### $V = IR$

از این رابطه می‌توان نوشت:

$$
I=\frac{V}{R}
$$

و:

$$
R=\frac{V}{I}
$$

### مثال

اگر یک مقاومت $1\,k\Omega$ به منبع $5\,V$ متصل شود:

$$
I=\frac{5}{1000}=5\,mA
$$

پس:

$$
\boxed{I=5\,mA}
$$

---

## یک شهود مهم

اگر ولتاژ ثابت باشد:

$$
I\propto\frac{1}{R}
$$

بنابراین با افزایش مقاومت، جریان کاهش پیدا می‌کند.

مثلاً اگر مقاومت از $1\,k\Omega$ به $2\,k\Omega$ برسد، در همان ولتاژ، جریان **نصف** می‌شود.

---

## ۳. قرارداد علامت و جهت جریان

برای یک مقاومت از قرارداد علامت غیرفعال (**Passive Sign Convention**) استفاده می‌کنیم:

اگر جریان وارد ترمینال مثبت مقاومت شود:

$$
V=IR
$$

و مقاومت توان را **جذب** می‌کند.

---

## ۴. توان الکتریکی

توان نشان می‌دهد یک عنصر با چه سرعتی انرژی الکتریکی را مصرف یا تحویل می‌دهد.

واحد توان:

$$
W \quad \text{(Watt)}
$$

برای مقاومت:

$$
P=VI
$$

با استفاده از قانون اهم:

$$
\boxed{P=I^2R}
$$

و:

$$
\boxed{P=\frac{V^2}{R}}
$$

پس سه فرم مهم:

$$
\boxed{P=VI=I^2R=\frac{V^2}{R}}
$$

برای مقاومت ایده‌آل، توان معمولاً به صورت **گرما** تلف می‌شود.

### مثال

برای مقاومت $1\,k\Omega$ با ولتاژ $5\,V$:

$$
P=\frac{V^2}{R}
=\frac{25}{1000}
=25\,mW
$$

> این مفهوم بعداً هنگام صحبت درباره **مصرف توان ترانزیستورها و گیت‌های CMOS** اهمیت زیادی پیدا می‌کند.

---

## ۵. منابع ولتاژ و جریان

<figure class="lesson-figure">
  <svg class="schematic" viewBox="0 0 640 400" role="img" aria-label="نماد منبع ولتاژ و منبع جریان">
    <g stroke="#3a3a3a" stroke-width="6" stroke-linecap="round" fill="none">
      <line x1="170" y1="16" x2="170" y2="118"/>
      <line x1="170" y1="218" x2="170" y2="300"/>
      <line x1="470" y1="16" x2="470" y2="118"/>
      <line x1="470" y1="218" x2="470" y2="300"/>
    </g>
    <g fill="#fff" stroke="#3a3a3a" stroke-width="5">
      <circle cx="170" cy="16" r="7"/>
      <circle cx="170" cy="168" r="50"/>
      <circle cx="470" cy="16" r="7"/>
    </g>
    <circle cx="470" cy="168" r="50" fill="#fbdada" stroke="#3a3a3a" stroke-width="5"/>
    <g stroke="#d23b3b" stroke-width="7" stroke-linecap="round">
      <line x1="156" y1="150" x2="184" y2="150"/>
      <line x1="170" y1="136" x2="170" y2="164"/>
    </g>
    <line x1="156" y1="186" x2="184" y2="186" stroke="#2f6fe0" stroke-width="7" stroke-linecap="round"/>
    <g stroke="#2b2b2b" stroke-width="6" stroke-linecap="round" fill="#2b2b2b">
      <line x1="470" y1="196" x2="470" y2="142"/>
      <polygon points="470,126 454,152 486,152"/>
    </g>
    <g font-family="inherit" text-anchor="middle">
      <rect x="45" y="300" width="250" height="88" rx="16" fill="#e9f2fd"/>
      <rect x="345" y="300" width="250" height="88" rx="16" fill="#fdeaea"/>
      <text x="170" y="340" font-size="25" fill="#1f1f1f" direction="rtl">منبع ولتاژ</text>
      <text x="170" y="372" font-size="21" fill="#4a4a4a">(Voltage Source)</text>
      <text x="470" y="340" font-size="25" fill="#1f1f1f" direction="rtl">منبع جریان</text>
      <text x="470" y="372" font-size="21" fill="#4a4a4a">(Current Source)</text>
    </g>
  </svg>
  <figcaption>نماد منبع ولتاژ (چپ) و منبع جریان (راست).</figcaption>
</figure>

### منبع ولتاژ

منبع ولتاژ تلاش می‌کند اختلاف پتانسیل مشخصی را برقرار کند.

مثلاً:

$$
V_s=5V
$$

نمونه‌های آشنا:

- باتری
- منبع تغذیه
- خروجی یک مدار تغذیه

### منبع جریان

منبع جریان تلاش می‌کند جریان مشخصی را در مدار برقرار کند.

مثلاً:

$$
I_s=2mA
$$

> در این جلسه فقط مفهوم منابع کافی است؛ تحلیل دقیق‌تر آن‌ها در جلسات **KCL/KVL** انجام خواهد شد.

---

## ۶. مثال ساده

<figure class="lesson-figure fig-lg">
  <img src="./img/01/circuit-simple.png" alt="مدار ساده شامل منبع ۵ ولت و مقاومت ۱ کیلواهم" loading="lazy" width="569" height="340">
  <figcaption>مدار ساده: منبع ۵ ولت و مقاومت ۱ کیلواهم.</figcaption>
</figure>

### سؤال ۱ — جریان چقدر است؟

$$
I=\frac{V}{R}
=\frac{5}{1000}
=5\,mA
$$

### سؤال ۲ — توان مصرفی مقاومت چقدر است؟

$$
P=VI
=(5)(5\,mA)
=25\,mW
$$

### سؤال ۳ — اگر مقاومت دو برابر شود چه اتفاقی می‌افتد؟

$$
I=\frac{V}{R}=\frac{5}{2000}=2.5\,mA
$$

$$
P=VI=(5)(2.5\,mA)=12.5\,mW
$$

با ثابت بودن ولتاژ، جریان و توان مصرفی مقاومت، **نصف** می‌شوند.

---

## ۷. انواع مقاومت

مقاومت‌ها از نظر شکل، پکیج و عملکرد انواع مختلفی دارند.

| نوع | نام | ویژگی اصلی | کاربرد |
| ---: | ---: | ---: | ---: |
| <strong>Through-Hole (DIP)</strong> | مقاومت پایه‌دار | دو پایه، نصب در سوراخ PCB | آموزش، Prototype |
| <strong>SMD</strong> | مقاومت سطحی | نصب مستقیم روی سطح PCB | موبایل، لپ‌تاپ، بردهای مدرن |
| <strong>Power</strong> | مقاومت توان بالا | تحمل توان و حرارت بیشتر | منابع تغذیه و مدارهای قدرت |
| <strong>Variable</strong> | پتانسیومتر/تریمر | مقاومت متغیر سه‌پایه | تنظیمات و کنترل |
| <strong>Thermistor</strong> | ترمیستور | وابسته به دما | سنجش دما |
| <strong>LDR</strong> | مقاومت نوری | وابسته به نور | سنجش نور |

> برای این درس، **Through-Hole و SMD** مهم‌ترین انواع از نظر آشنایی با سخت‌افزار هستند؛ سایر موارد بیشتر در حد معرفی اولیه مطرح می‌شوند.

---

## ۸. مقاومت پایه‌دار و کد رنگی

### ۸.۱. مقاومت Through-Hole

مقاومت‌های پایه‌دار معمولاً روی بدنه خود **نوارهای رنگی** دارند.

نمونه:

<div class="resistor-bands" dir="ltr" role="img" aria-label="مقاومت چهار نواری با رنگ‌های قهوه‌ای، مشکی، قرمز و طلایی">
  <span class="lead"></span>
  <span class="band" style="background:#8b4513"></span>
  <span class="band" style="background:#111"></span>
  <span class="band" style="background:#d32f2f"></span>
  <span class="band" style="background:#d4af37"></span>
  <span class="lead"></span>
</div>

چهار نوار معمولاً به این صورت خوانده می‌شوند:

| نوار ۴ | نوار ۳ | نوار ۲ | نوار ۱ |
| :--: | :--: | :--: | :--: |
| تلرانس (درصد خطا) | ضریب (توان 10) | رقم دوم (یکان) | رقم اول (دهگان) |

برای مقاومت‌های پایه‌دار معمولاً از **۴، ۵ یا ۶ نوار رنگی** استفاده می‌شود.

### ۸.۲. جدول رنگ‌ها

<figure class="lesson-figure fig-md">
  <img src="./img/01/resistor-colors.png" alt="جدول کدهای رنگی مقاومت" loading="lazy" width="363" height="541">
  <figcaption>جدول کدهای رنگی مقاومت.</figcaption>
</figure>

> **نکته:** برای خواندن مقاومت‌های ۴ نواری، دو نوار اول رقم‌های اصلی، نوار سوم ضریب و نوار چهارم تلرانس است.

### ۸.۳. فرمول مقاومت ۴ نواری

$$
R=(10D_1+D_2)\times10^{D_3}
$$

#### مثال: قهوه‌ای – مشکی – قرمز – طلایی

<div class="resistor-bands" dir="ltr" role="img" aria-label="مقاومت چهار نواری با رنگ‌های قهوه‌ای، مشکی، قرمز و طلایی">
  <span class="lead"></span>
  <span class="band" style="background:#8b4513"></span>
  <span class="band" style="background:#111"></span>
  <span class="band" style="background:#d32f2f"></span>
  <span class="band" style="background:#d4af37"></span>
  <span class="lead"></span>
</div>

<figure class="lesson-figure fig-lg">
  <img src="./img/01/resistor-color-codes.png" alt="مقاومت با چهار نوار رنگی" loading="lazy" width="591" height="343">
  <figcaption>نمونهٔ مقاومت با چهار نوار رنگی.</figcaption>
</figure>

$$
R=10\times10^2
$$

بنابراین:

$$
\boxed{R=1000\Omega=1\,k\Omega\pm5\%}
$$

یعنی مقدار واقعی مقاومت تقریباً می‌تواند بین 950 تا 1050 اهم باشد.

#### مثال: زرد – بنفش – قرمز – طلایی

<div class="resistor-bands" dir="ltr" role="img" aria-label="مقاومت چهار نواری با رنگ‌های زرد، بنفش، قرمز و طلایی">
  <span class="lead"></span>
  <span class="band" style="background:#fbc02d"></span>
  <span class="band" style="background:#7b1fa2"></span>
  <span class="band" style="background:#d32f2f"></span>
  <span class="band" style="background:#d4af37"></span>
  <span class="lead"></span>
</div>

$$
R=47\times10^2
$$

بنابراین:

$$
\boxed{R=4.7\,k\Omega\pm5\%}
$$

---

## ۹. مقاومت‌های SMD

در مقاومت‌های **SMD** معمولاً نوارهای رنگی وجود ندارد و مقدار مقاومت به‌صورت یک **کد عددی** روی قطعه درج می‌شود.

<figure class="lesson-figure fig-lg">
  <img src="./img/01/resistors-smd.png" alt="مقاومت‌های SMD با کد عددی روی بدنه" loading="lazy" width="611" height="359">
  <figcaption>مقاومت‌های SMD و کد مقدار روی بدنه.</figcaption>
</figure>

در کد سه‌رقمی:

- دو رقم اول = ارقام اصلی
- رقم سوم = تعداد صفرها

بنابراین:

$$
103=10\times10^3
$$

و:

$$
\boxed{103=10\,k\Omega}
$$

برای مقادیر با دقت بالاتر ممکن است از کد چهاررقمی استفاده شود.

سه رقم اول عدد اصلی و رقم چهارم تعداد صفرهاست:

$$
470\times10^1
$$

پس:

$$
\boxed{4701=4.7\,k\Omega}
$$

### مقاومت SMD بدون نوشته

در برخی مقاومت‌های SMD بسیار کوچک ممکن است **هیچ کدی روی قطعه درج نشده باشد**.

در این حالت مقدار را می‌توان از موارد زیر به دست آورد:

- شماتیک
- BOM (Bill of Materials)
- Datasheet
- اندازه‌گیری با مولتی‌متر

> در بردهای واقعی مانند مادربرد، لپ‌تاپ و موبایل با مقاومت‌های بسیار کوچک SMD بدون نوشته نیز مواجه می‌شویم.

---

## ۱۰. مقاومت متغیر — Potentiometer/Trimmer

پتانسیومتر یا تریمر یک مقاومت متغیر سه‌پایه است.

<figure class="lesson-figure fig-lg">
  <img src="./img/01/potentiometer.png" alt="پتانسیومتر سه‌پایه" loading="lazy" width="645" height="396">
  <figcaption>پتانسیومتر سه‌پایه؛ پایهٔ وسط Wiper است.</figcaption>
</figure>

- دو پایه انتهایی: دو سر مقاومت
- پایه وسط: **Wiper**

مثلاً یک پتانسیومتر $10\,k\Omega$ می‌تواند تقریباً از صفر تا $10\,k\Omega$ تنظیم شود.

کاربردها:

- کنترل Volume
- تنظیم شدت نور
- تنظیم ولتاژ
- Calibration

---

## ۱۱. مقاومت‌های وابسته به محیط

### Thermistor

مقاومت وابسته به دما است.

<figure class="lesson-figure fig-md">
  <img src="./img/01/thermistor.png" alt="ترمیستور" loading="lazy" width="372" height="284">
  <figcaption>ترمیستور؛ مقاومتی که با دما تغییر می‌کند.</figcaption>
</figure>

#### NTC

**Negative Temperature Coefficient**

با افزایش دما:

$$
T\uparrow \quad\Rightarrow\quad R\downarrow
$$

#### PTC

**Positive Temperature Coefficient**

با افزایش دما:

$$
T\uparrow \quad\Rightarrow\quad R\uparrow
$$

### LDR

**Light Dependent Resistor** یا فوتوسل

<figure class="lesson-figure fig-xl">
  <img src="./img/01/ldr.png" alt="فتوسل و نماد شماتیک آن" loading="lazy" width="1000" height="500">
  <figcaption>فتوسل (LDR) و نماد شماتیک آن.</figcaption>
</figure>

مقاومت وابسته به نور است.

به‌طور معمول:

$$
\text{light}\uparrow
\quad\Rightarrow\quad
R\downarrow
$$

کاربردها:

- سنسور نور
- روشنایی خودکار
- سیستم‌های هوشمند مبتنی بر نور

---

## ۱۲. جمع‌بندی انواع مقاومت

```mermaid
flowchart TD
    R["Resistors"] --> A["Fixed"]
    R --> B["Variable"]
    R --> C["Environment-dependent"]

    A --> A1["DIP"]
    A --> A2["SMD"]
    A --> A3["Power"]

    B --> B1["Potentiometer"]
    B --> B2["Trimmer"]

    C --> C1["Thermistor"]
    C --> C2["LDR"]
```

---

## سه نکته‌ای که باید از جلسه به خاطر بماند

### ۱. قانون اهم

$$
\boxed{V=IR}
$$

### ۲. توان

$$
\boxed{P=VI=I^2R=\frac{V^2}{R}}
$$

### ۳. مقاومت واقعی

**مقدار + تلرانس + نوع پکیج**
