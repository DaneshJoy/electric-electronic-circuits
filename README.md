# electric-electronic-circuits — مدارهای الکتریکی و الکترونیکی

دوره‌ی VitePress با سه جلسه‌ی آغازین: قانون اهم و مقاومت‌ها، قطعات الکترونیکی (دیود، BJT، MOSFET) و مسیر ترانزیستور تا گیت‌های منطقی CMOS. صفحه‌ی فرود flat-paper در ریشه‌ی مخزن از `course.json` ساخته می‌شود؛ درس‌ها در `docs/lessons/` هستند و با KaTeX و Mermaid رندر می‌شوند. تصاویر همه محلی‌اند.

## اجرا

از ریشه‌ی Workspace:

```bash
python3 workspace-tools/serve.py
```

سپس `http://127.0.0.1:8000/courses/electric-electronic-circuits/`.

Build مستقیم همین مخزن:

```bash
npm install
npm run build   # خروجی در .vitepress/dist
```

`preview.py` هنگام سرو، اگر منابع درس از آخرین Build جدیدتر باشند، خودش `npm run build` را اجرا می‌کند.

`index.html` را با `file://` باز نکنید؛ `course.json` با `fetch` خوانده می‌شود و به سرور نیاز دارد.
