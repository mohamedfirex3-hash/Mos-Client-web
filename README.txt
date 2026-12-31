Mos Client Web

ارفع محتويات المجلد إلى مستودع GitHub بتاع الموقع، بما فيها index.html وapi وlib وcatalog.json وdownloads وvercel.json.
في Vercel اختار Other وسيب إعدادات البناء الافتراضية، وبعدها اعمل Deploy.

لتفعيل الإحصائيات
1. أنشئ قاعدة Redis في Upstash.
2. من إعدادات مشروع Vercel افتح Environment Variables وأضف
   UPSTASH_REDIS_REST_URL
   UPSTASH_REDIS_REST_TOKEN
   بالقيم الموجودة في صفحة قاعدة البيانات عندك.
3. اعمل Redeploy بعد حفظ المتغيرات.

ماتحطش التوكن في index.html أو في GitHub.
التحميل شغال حتى لو الإحصائيات مش متفعلة. الإحصائيات بتبدأ من أول طلب بعد تفعيل التخزين.
العدد المميز تقدير للمتصفحات من خلال ملف تعريف ارتباط، وممكن يختلف عن عدد الأشخاص الفعلي.
العداد بيحسب طلبات التحميل من زر الموقع. تنزيل الملف مباشرة من رابط downloads مش بيتحسب.
فتح index.html من الجهاز يسمح بالتحميل المحلي، لكن الإحصائيات محتاجة نشر الموقع على Vercel.

لإضافة إصدار جديد، ضيف ملف JAR إلى downloads وحدّث catalog.json وبيانات releases في index.html بنفس القيم.
