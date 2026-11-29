# الربط النهائي على Vercel (مشروع واحد، مجاني ومن غير فيزا)

**الوضع دلوقتي:** عندك مشروع على Vercel اسمه `cs309-project`، مربوط بالريبو (branch `main`) ومربوط بـ MongoDB Atlas.
**ده المشروع الوحيد اللي محتاجينه.** الموقع والـ API هيبقوا على نفس الرابط:

```
https://<رابط-مشروعك>.vercel.app          ← الموقع (React)
https://<رابط-مشروعك>.vercel.app/api/...  ← السيرفر (Express)، ملف api/index.js
```

عشان كده مش محتاج مشروع تاني، ولا `REACT_APP_API_URL`، ولا CORS.

---

## 1) الإعدادات في Vercel (مرة واحدة)
افتح المشروع → **Settings** → **Environment Variables**، واتأكد إن المتغيرات دي موجودة:

| Key | القيمة | ملاحظة |
|---|---|---|
| `MONGODB_URI` | رابط Atlas | **غالبًا اتعمل لوحده** لما ربطت الداتا بيز من Vercel. لو موجود باسم `MONGO_URI` برضه شغال. |
| `JWT_SECRET` | أي كلام طويل عشوائي (30 حرف أو أكتر) | **لازم تزوده بنفسك.** |
| `STAFF_SIGNUP_CODE` | كود تختاره، مثلًا `LF-OFFICE-2026` | اختياري: من غيره محدش يقدر يسجل staff جديد (حسابات الـ staff التجريبية هتشتغل عادي). |

اختار **Production** و**Preview** للمتغيرات دي.

> **Root Directory** و**Framework Preset** سيبهم زي ما هم: `./` و**Create React App**.

## 2) MongoDB Atlas
- من **Network Access** اتأكد إن فيه `0.0.0.0/0` (Allow access from anywhere). الربط من Vercel غالبًا بيعملها لوحده، بس اتأكد.
- اسم الداتا بيز بيتحدد في الكود لوحده (`campus_lost_found`)، فمش لازم تعدل في الرابط.

## 3) الأعضاء يرفعوا شغلهم
كل عضو يرفع الفولدر بتاعه من `project system 02` ويعمل Pull Request على `main` **بالترتيب ده**:

1. **العضو 1**
2. **العضو 5**
3. **الأعضاء 2 و3 و4**
4. **العضو 6 في الآخر**، لأن ملفاته (`api/index.js` و`vercel.json` و`package.json`) هي اللي بتشغل السيرفر على Vercel.

مع كل merge على `main`، Vercel بيعمل deploy لوحده. ولما العضو 6 يعمل merge، الموقع كله هيبقى مربوط.

## 4) البيانات التجريبية (مرة واحدة)
1. في Vercel → **Settings** → **Environment Variables** → جنب `MONGODB_URI` دوس على العين 👁 وانسخ القيمة.
2. على جهازك:
   ```bash
   cd server
   copy .env.example .env
   ```
   افتح `server/.env` وحط `MONGODB_URI` = القيمة اللي نسختها، و`JWT_SECRET` = أي كلام.
3. وبعدين شغّل:
   ```bash
   npm install
   npm run seed
   ```
   هيضيف 4 حسابات و7 بوستات تجريبية في نفس الداتا بيز اللي Vercel بيستخدمها. الحسابات مكتوبة في `README.md`.

## 5) اتأكد إن كله شغال
- افتح `https://<رابط-مشروعك>.vercel.app/api/health`، المفروض يظهر `{"status":"ok"}`.
- افتح الموقع، واعمل login بحساب تجريبي، وجرب الـ Final Demo.

## تشغيل على الجهاز (للتطوير)
```bash
# terminal 1: السيرفر
cd server
npm install
npm run dev            # http://localhost:5000

# terminal 2: الموقع (من فولدر المشروع الرئيسي)
npm install
npm start              # http://localhost:3000، وطلبات /api بتتحول للسيرفر لوحدها
```

## مشاكل ممكن تقابلك
| المشكلة | السبب والحل |
|---|---|
| `/api/health` بيفتح صفحة الموقع بدل `{"status":"ok"}` | ملفات العضو 6 لسه ما اتعملهاش merge على `main`. |
| `JWT_SECRET is not set` | زوّده في Environment Variables، وبعدين اعمل **Redeploy**. |
| `Database connection failed` | اتأكد من `MONGODB_URI` ومن إن Network Access فيه `0.0.0.0/0`. |
| غيرت Environment Variable ومفيش حاجة اتغيرت | Vercel بيقرا المتغيرات وقت الـ deploy: **Deployments** → آخر deployment → **⋯** → **Redeploy**. |
| الـ login بيقول "Wrong email or password" للحسابات التجريبية | لسه ما شغلتش `npm run seed`، أو شغلته بقيمة `MONGODB_URI` مختلفة عن اللي في Vercel. |
| الـ Build فشل على Vercel | افتح الـ deployment → **Build Logs** وابعتلي آخر جزء فيه. |

## المطلوب في تسليم أسبوع 3
- رابط GitHub
- رابط الموقع (هو نفسه رابط الـ API وفي آخره `/api`)
- `README.md` (حط الرابط الحقيقي بدل `<your-app>`)
- الحسابات التجريبية (موجودة في الـ README)
- **ما ترفعوش** `node_modules` ولا ملفات `.env`. الـ `.gitignore` بيمنعهم.
