# DARNA MALL

**La marketplace tunisienne — Le marché près de vous.**

DARNA MALL rapproche les clients des boutiques, créateurs et petits projets tunisiens. L’application est une PWA responsive en français (langue par défaut) et en arabe.

## Structure du projet

- `index.html` — application shell, SEO et navigation légale.
- `styles.css` — identité visuelle et mise en page responsive.
- `app.js` — marketplace, espace vendeur, commandes, chat et traductions.
- `firebase-auth.js` — authentification Google et accès Firestore.
- `firestore.rules` — règles de sécurité Firestore à publier depuis Firebase Console.
- `manifest.webmanifest` — nom, langue, icônes et configuration installable.
- `sw.js` — cache PWA : réseau d’abord pour HTML/JS, stale-while-revalidate pour images et polices.
- `Icondarnamall-192.png`, `Icondarnamall-512.png` — icônes PWA générées.
- `Logodanrnamall.png`, `Logodanrnamall.webp` — logo optimisé.

## Firebase

Le projet utilise Firebase `darna-mall-216`.

- **Authentication** : Google Sign-In avec persistance locale lorsque le navigateur le permet.
- **Firestore** :
  - `users/{uid}` — profil client.
  - `stores/{uid}` — informations publiques du magasin (sans numéro الهاتف).
  - `stores/{uid}/private/contact` — رقم هاتف صاحب المتجر، قابل للقراءة من صاحبه فقط.
  - `stores/{uid}/products/{productId}` — المنتجات.
  - `stores/{uid}/ratings/{uid}` — تقييمات المتجر.
  - `orders/{orderId}` — الطلبات؛ يقرأها الزبون المعني وصاحب المتجر المعني والإدارة النشطة.
  - `conversations/{storeId_customerUid}/messages/{messageId}` — محادثات ورسائل أطرافها فقط.
  - `reports/{reportId}` — بلاغات المتاجر؛ الإنشاء للمستخدم المسجل والقراءة للإدارة النشطة.
  - `admins/{uid}` — حسابات الإدارة، تدار خارج التطبيق ولا يمكن إنشاؤها من المتصفح.

### نقل أرقام المتاجر القديمة

عند حفظ صاحب المتجر لإعداداته بعد هذا التحديث، ينقل التطبيق رقم الهاتف من وثيقة المتجر العامة إلى `stores/{uid}/private/contact` ويحذف الحقل العام. المتاجر القديمة التي لم يحفظ أصحابها إعداداتها بعد قد تظل وثائقها تحتوي على رقم قديم؛ راجعها في Firestore أو اطلب من كل صاحب متجر فتح «إعدادات المتجر» وحفظها مرة واحدة قبل اعتبار ترحيل بيانات الاتصال مكتملاً.

### نشر قواعد Firestore

1. افتح Firebase Console ثم مشروع `darna-mall-216`.
2. افتح Firestore Database → Rules.
3. انسخ محتوى `firestore.rules` كاملاً والصقه في المحرر.
4. اضغط **Publish**.
5. اختبر بحساب زبون وحساب صاحب متجر وحساب إدارة قبل اعتماد التحديث في الإنتاج.

> قواعد Firestore لا تُنشر تلقائياً عند تحديث هذا المستودع. يجب نشرها من Firebase Console.

## Favoris synchronisés

- Les favoris des visiteurs non connectés restent stockés localement sur leur appareil.
- Après connexion, les favoris locaux sont fusionnés avec les favoris Firestore du compte.
- Les favoris du compte connecté sont synchronisés entre les appareils via `users/{uid}/favorites/{storeId_productId}`.
- La règle Firestore correspondante doit être publiée depuis Firebase Console pour activer la synchronisation distante.

## Cloudinary

صور المنتجات تُرفع إلى Cloudinary باستخدام:

- Cloud name: `qdzd5qtq`
- Upload preset: `darna_mall_upload`
- مجلد الرفع: `darna-mall`
- الصيغ التي يقبلها التطبيق: JPG وPNG وWebP.
- الحد الحالي في واجهة الرفع: 8 MB.

يجب ضبط حدود الحجم والصيغ والمجلد في إعدادات Upload Preset داخل Cloudinary أيضاً؛ تحقق الواجهة وحده ليس بديلاً عن إعدادات المزود.

## تطوير واختبار

- اللغة الافتراضية: الفرنسية (من اليسار إلى اليمين)، والعربية متاحة عبر زر تبديل اللغة (من اليمين إلى اليسار).
- التصفح عام، بينما إنشاء الطلبات والدردشة وإدارة المتجر تتطلب تسجيل الدخول.
- لتثبيت التطبيق افتح رابط GitHub Pages في Chrome أو Safari، وليس متصفح Facebook أو Instagram الداخلي.
- يتم التحقق من صياغة JavaScript بواسطة GitHub Actions عبر `node --check app.js` و`node --input-type=module --check < firebase-auth.js`.
