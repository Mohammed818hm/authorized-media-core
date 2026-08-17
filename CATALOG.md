# كتالوج المسارات الرسمية والمصرح بها

## نتيجة التحقق

صفحة مساعدة YouTube الرسمية تذكر أن تنزيل ملفات MP4 متاح للفيديوهات التي سبق للمستخدم أن حمّلها إلى YouTube، عبر YouTube Studio، كما تذكر Google Takeout لتنزيل كل الفيديوهات التي حمّلها المستخدم. وتذكر الصفحة صراحةً أنه لا يمكن تنزيل فيديوهات المستخدمين الآخرين، مع وجود قيود تشغيلية مثل حد التنزيل اليومي لبعض الفيديوهات.

الرابط الرسمي: https://support.google.com/youtube/answer/56100?hl=ar

توثيق YouTube Data API يصف موارد مثل الفيديوهات والقنوات والتعليقات والقوائم والتسميات التوضيحية، ويعرض عملية `captions.download` لتنزيل مسار ترجمة يملكه المستخدم أو يملك صلاحية الوصول إليه. لا يظهر في مرجع الموارد الرسمي مورد عام لتنزيل ملف الفيديو نفسه؛ لذلك لا ينبغي تقديم YouTube Data API على أنه Video File Downloader.

الرابط الرسمي: https://developers.google.com/youtube/v3/docs

## العناصر الرسمية والمصرح بها

1. **YouTube Studio** — تنزيل الفيديوهات التي رفعها صاحب الحساب نفسه. تنزيل ملف فيديو: **نعم**. المصادقة/المسار: `حساب Google المالك للقناة`. الرابط: https://studio.youtube.com/.
2. **Google Takeout** — تصدير فيديوهات وبيانات حساب المستخدم نفسه. تنزيل ملف فيديو: **نعم**. المصادقة/المسار: `حساب Google المالك للبيانات`. الرابط: https://takeout.google.com/settings/takeout/custom/youtube.
3. **YouTube Data API** — إدارة وقراءة البيانات الوصفية والموارد وفق الصلاحيات. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `API key أو OAuth 2.0 بحسب العملية`. الرابط: https://developers.google.com/youtube/v3/docs.
4. **@mohoai/authorized-media-core** — تنزيل روابط ملفات مباشرة يصرح المستخدم بتنزيلها. تنزيل ملف فيديو: **نعم**. المصادقة/المسار: `تصريح المصدر المباشر وحقوق المستخدم`. الرابط: https://github.com/MOHOAI/authorized-media-core.
5. **Authorized Media Downloader** — واجهة Chrome وإدارة تنزيل الروابط المصرح بها. تنزيل ملف فيديو: **نعم**. المصادقة/المسار: `تأكيد المستخدم وحقوق المصدر المباشر`. الرابط: https://github.com/MOHOAI/authorized-media-core/tree/main/extension.
6. **YouTube Analytics API** — استعلامات موجهة عن إحصاءات القنوات والفيديوهات وبيانات الجمهور. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `OAuth 2.0 لمالك القناة أو المحتوى`. الرابط: https://developers.google.com/youtube/analytics.
7. **YouTube Reporting API** — إنشاء وتنزيل تقارير مجمعة لمالك القناة أو المحتوى. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `OAuth 2.0 لمالك القناة أو المحتوى`. الرابط: https://developers.google.com/youtube/reporting/v1/reports.
8. **Google API Client Library for JavaScript** — تسهيل استدعاء YouTube Data API من JavaScript. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `API key أو OAuth 2.0 بحسب العملية`. الرابط: https://developers.google.com/youtube/v3/libraries.
9. **Google API Client Library for Python** — تسهيل استدعاء YouTube Data API من Python. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `API key أو OAuth 2.0 بحسب العملية`. الرابط: https://developers.google.com/youtube/v3/libraries.
10. **Google API Client Library for Node.js** — عميل Node.js مدرج في توثيق مكتبات YouTube Data API. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `API key أو OAuth 2.0 بحسب العملية`. الرابط: https://developers.google.com/youtube/v3/libraries.
11. **YouTube API Samples** — أمثلة رسمية للتعامل مع YouTube APIs. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `تتبع نموذج المصادقة في كل عينة`. الرابط: https://github.com/youtube/api-samples.
12. **YouTube Data API videos.list** — قراءة بيانات فيديوهات يملك المستخدم صلاحية الوصول إليها. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/videos/list.
13. **YouTube Data API videos.insert** — رفع فيديو يملكه المستخدم إلى قناته. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/docs/videos/insert.
14. **YouTube Data API videos.update** — تحديث بيانات فيديو يملكه المستخدم. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/docs/videos/update.
15. **YouTube Data API captions.download** — تنزيل مسار ترجمة يملك المستخدم صلاحية الوصول إليه. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/docs/captions/download.
16. **YouTube Data API captions.insert** — رفع مسار ترجمة إلى فيديو يملكه المستخدم. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/docs/captions/insert.
17. **YouTube Data API playlists.list** — قراءة قوائم التشغيل المسموح بها. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/playlists/list.
18. **YouTube Data API playlistItems.list** — قراءة عناصر قائمة تشغيل مصرح بها. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/playlistItems/list.
19. **YouTube Data API channels.list** — قراءة بيانات قناة عامة أو قناة المستخدم. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/channels/list.
20. **YouTube Data API comments.list** — قراءة التعليقات المتاحة وفق الصلاحيات. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/comments/list.
21. **YouTube Data API commentThreads.list** — قراءة سلاسل التعليقات المتاحة. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/commentThreads/list.
22. **YouTube Data API subscriptions.list** — قراءة اشتراكات المستخدم بعد OAuth. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/docs/subscriptions/list.
23. **YouTube Data API activities.list** — قراءة نشاط قناة مصرح بها. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/activities/list.
24. **YouTube Data API search.list** — البحث في موارد YouTube العامة عبر API الرسمي. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/search/list.
25. **YouTube Data API videoCategories.list** — قراءة تصنيفات الفيديو الرسمية. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/videoCategories/list.
26. **YouTube Data API channelSections.list** — قراءة أقسام قناة مصرح بها. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/channelSections/list.
27. **YouTube Data API thumbnails.set** — رفع صورة مصغرة لفيديو يملكه المستخدم. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/docs/thumbnails/set.
28. **YouTube Live Streaming broadcasts.list** — قراءة البثوث الحية المصرح بها. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/live/docs/liveBroadcasts/list.
29. **YouTube Live Streaming broadcasts.insert** — إنشاء إعداد بث حي يملكه المستخدم. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/live/docs/liveBroadcasts/insert.
30. **YouTube Live Streaming streams.list** — قراءة إعدادات تدفق بث يملكه المستخدم. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/live/docs/liveStreams/list.
31. **YouTube Live Streaming streams.insert** — إنشاء إعداد تدفق بث يملكه المستخدم. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/live/docs/liveStreams/insert.
32. **YouTube Live Chat messages.list** — قراءة محادثة بث مصرح بها. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/live/docs/liveChatMessages/list.
33. **YouTube Live Chat messages.insert** — إرسال رسالة في محادثة بث يملك المستخدم صلاحيتها. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/live/docs/liveChatMessages/insert.
34. **YouTube Members.list** — قراءة أعضاء قناة وفق برنامج الصلاحيات. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/members.
35. **YouTube MembershipsLevels.list** — قراءة مستويات العضوية لقناة مصرح بها. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-only`. الرابط: https://developers.google.com/youtube/v3/docs/membershipsLevels/list.
36. **YouTube i18nLanguages.list** — قراءة اللغات المدعومة في YouTube API. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/i18nLanguages/list.
37. **YouTube i18nRegions.list** — قراءة المناطق المدعومة في YouTube API. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/i18nRegions/list.
38. **YouTube videoAbuseReportReasons.list** — قراءة أسباب الإبلاغ الرسمية. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `oauth-or-key`. الرابط: https://developers.google.com/youtube/v3/docs/videoAbuseReportReasons/list.
39. **YouTube IFrame Player API** — تضمين المشغل والتحكم فيه دون تنزيل ملف الفيديو. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `no-developer-key-for-embed`. الرابط: https://developers.google.com/youtube/iframe_api_reference.
40. **YouTube Subscribe Button** — إضافة زر اشتراك مضمّن رسمي. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `no-developer-key-for-button`. الرابط: https://developers.google.com/youtube/youtube_subscribe_button.
41. **YouTube Push Notifications** — تلقي إشعارات رفع أو تحديث فيديو عبر WebSub. تنزيل ملف فيديو: **لا**. المصادقة/المسار: `no-developer-key-for-hub`. الرابط: https://developers.google.com/youtube/v3/guides/push_notifications.

## معايير الاستبعاد

يُستبعد أي مشروع يدعي تنزيل أي فيديو يوتيوب من رابط عام، أو يستخرج روابط `googlevideo.com` أو تدفقات DASH/HLS من صفحة المشاهدة، أو يطلب ملفات تعريف الارتباط/جلسة المستخدم، أو يعلن تجاوز القيود/الإعلانات/الحماية، أو لا يملك مسارًا رسميًا للتحقق من ملكية المحتوى.

## ملاحظات المصادقة

تُستخدم عبارة `oauth-only` عندما يتطلب المسار موافقة OAuth من صاحب الحساب، و`oauth-or-key` عندما يذكر التوثيق API key أو OAuth بحسب العملية. أما المسارات الموسومة `no-developer-key-*` فهي أدوات مضمّنة أو WebSub لا تتطلب مفتاح مطور، مع استمرار تطبيق شروط الاستخدام والصلاحيات المناسبة. لا تُفسَّر كلمة «مجاني» على أنها تجاوز لمتطلبات الحساب أو الحصة أو المصادقة.

## حالة النشر

لم يتم تعديل مستودع GitHub أو دفع ملفات جديدة بعد. يلزم عرض النسخة النهائية وطلب تأكيد جديد قبل إنشاء/دفع المستودع العام.

## مراجع البحث

- https://support.google.com/youtube/answer/56100?hl=ar
- https://developers.google.com/youtube/v3/docs
- https://developers.google.com/youtube/v3/libraries
- https://developers.google.com/youtube/analytics
- https://developers.google.com/youtube/v3/live/registering_an_application
- https://developers.google.com/youtube/iframe_api_reference
- https://developers.google.com/youtube/youtube_subscribe_button
- https://developers.google.com/youtube/v3/guides/uploading_a_video
- https://developers.google.com/youtube/v3/guides/push_notifications
- https://github.com/youtube/api-samples
