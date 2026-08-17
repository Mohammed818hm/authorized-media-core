# Authorized Media Core

<p align="center"><strong>منظومة مفتوحة المصدر للمصادر والملفات المصرح بها</strong><br>مكتبة JavaScript · كتالوج رسمي · إضافة Chrome محلية</p>

<p align="center"><a href="https://github.com/Mohammed818hm/authorized-media-core/blob/main/docs/index.html">الصفحة الرسمية</a> · <a href="https://github.com/Mohammed818hm/authorized-media-core">المستودع</a> · <a href="downloads/authorized-media-downloader-v1.2.0.zip">تنزيل إضافة Chrome</a></p>

مكتبة JavaScript صغيرة للمتصفح وNode.js لتنزيل **ملفات الوسائط المباشرة التي يملك المستخدم حق تنزيلها**. تستخدم طلبات HTTP Range عند دعم الخادم لذلك، وتعيد `Blob` يمكن حفظه محليًا في تطبيق المتصفح أو تمريره إلى طبقة التنزيل الخاصة بالتطبيق.

هذه المكتبة ليست مستخرجًا لروابط يوتيوب، ولا تتعامل مع تدفقات يوتيوب المحمية، وترفض عمدًا روابط `youtube.com` و`youtu.be`. لا توجد مزودات خارجية أو مفاتيح API أو خدمة مدفوعة.

## التثبيت

```bash
npm install @mohoai/authorized-media-core
```

## الاستخدام

```js
import { probe, download } from "@mohoai/authorized-media-core";

const url = "https://cdn.example.com/my-authorized-video.mp4";
const metadata = await probe(url);

const result = await download(url, {
  parts: 8,
  concurrency: 4,
  onProgress: ({ completedBytes, totalBytes }) => {
    console.log(`${Math.round(completedBytes / totalBytes * 100)}%`);
  }
});

const objectUrl = URL.createObjectURL(result.blob);
// اربط objectUrl بعنصر <a download> في تطبيقك، ثم ألغِه بعد الانتهاء.
```

## API

تتحقق `probe(url)` من الرابط وتعيد نوع المحتوى والحجم ودعم Range وETag. أما `download(url, options)` فتعيد كائنًا يحتوي على `blob` و`parts` و`ranged` و`metadata`. يقبل الخيار `parts` عددًا بين 1 و30، ويقبل `concurrency` عددًا بين 1 و8. إذا لم يدعم الخادم Range أو لم يرسل حجمًا معروفًا، تعود المكتبة إلى تنزيل عادي بــ Blob واحد.

يمكن تمرير `fetchImpl` للاختبار، و`AbortSignal` عبر `signal` للإلغاء. يجب أن يملك التطبيق إذن الوصول إلى المصدر وأن يتعامل مع CORS وفق إعدادات الخادم.

## الكتالوج

يتضمن المستودع ملفي `CATALOG.md` و`catalog.json` لفهرسة **41 مسارًا رسميًا أو مصرحًا**، منها YouTube Studio وGoogle Takeout وYouTube Data/Analytics/Reporting/Live APIs وIFrame Player وSubscribe Button وPush Notifications ومكتبات العملاء والأمثلة الرسمية، إضافةً إلى هذه المكتبة. لا يدرج الكتالوج أدوات استخراج تدفقات يوتيوب العامة أو مشاريع تطلب ملفات تعريف الارتباط أو تدعي تجاوز القيود.

## العلاقة بإضافة Chrome

يحتوي مجلد `extension/` على إضافة Chrome المحلية الإصدار 1.2.0. بعد فك المستودع، افتح `chrome://extensions`، فعّل Developer mode، واختر Load unpacked ثم حدد مجلد `extension/`. تتضمن الإضافة نقل الرابط تلقائيًا، نسخ الرابط، فتح YouTube Studio وGoogle Takeout، والبحث في الكتالوج المحلي مع روابط المصادر الرسمية. زر «تنزيل مصرح» ينقل رابط الصفحة الحالي إلى حقل الإضافة للمرجع، لكنه لا يحوّل رابط يوتيوب إلى رابط تنزيل ولا يتجاوز قيود المنصة.

## التطوير

```bash
npm test
npm run pack:check
```

## الترخيص

MIT. لا يمنح الترخيص حق تنزيل أي محتوى لا يملكه المستخدم أو لا يملك تصريحًا به.
