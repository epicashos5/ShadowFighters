# Shadow Fighters · أبطال الظلام

A small duel game built with [Expo](https://expo.dev) and React Native. You play as **ملك البلازما** (Plasma King) against **الساموراي** (the Samurai) in **ساحة القمر الأحمر** (Red Moon Arena).

لعبة مبارزة صغيرة مبنية باستخدام [Expo](https://expo.dev) و React Native. تلعب بدور **ملك البلازما** ضد **الساموراي** في **ساحة القمر الأحمر**.

The game interface is in Arabic. Each section below is written in English and Arabic.

واجهة اللعبة باللغة العربية. كل قسم أدناه مكتوب بالإنجليزية والعربية.

## Gameplay · طريقة اللعب

- **◀ ▶** move left and right across the arena (five positions).
- **هجوم ⚔️ (Attack)** deals 15 damage, but only when you are standing next to the enemy. Move closer first, otherwise the game asks you to.
- **دفاع (Defend)** restores 5 of your health, up to 100.
- Each fighter starts with 100 health. Reduce the Samurai to 0 to win.
- **جولة جديدة (New round)** appears when the fight ends and starts the next round.

- **◀ ▶** للتحرك يمينًا ويسارًا داخل الساحة (خمس خانات)
- **هجوم ⚔️** يُلحق 15 نقطة ضرر، لكن فقط عندما تكون ملاصقًا للخصم؛ وإلا تطلب منك اللعبة أن تقترب أولًا
- **دفاع** يستعيد 5 نقاط من صحتك، بحد أقصى 100
- يبدأ كل مقاتل بـ 100 نقطة صحة. اخفض صحة الساموراي إلى صفر لتفوز
- يظهر زر **جولة جديدة** عند انتهاء القتال، ويبدأ الجولة التالية

## Requirements · المتطلبات

- Node.js 22.13+, 24.3+, or 26+ (the versions Expo SDK 58 supports; this project was set up with Node 26)
- npm
- The Expo Go app on a phone, or a development build (the project includes `expo-dev-client`)

- Node.js 22.13 أو 24.3 أو 26 أو أحدث (الإصدارات التي يدعمها Expo SDK 58)
- npm
- تطبيق Expo Go على الهاتف، أو نسخة تطوير (development build)؛ المشروع يتضمن `expo-dev-client`

## Getting started · البدء

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for Android, `i` for iOS, or `w` for the web.

امسح رمز QR باستخدام Expo Go، أو اضغط `a` لنظام Android، أو `i` لنظام iOS، أو `w` للمتصفح.

| Command · الأمر | What it does | ما الذي يفعله |
| --- | --- | --- |
| `npm run android` | Start the dev server and open Android | تشغيل خادم التطوير وفتح Android |
| `npm run ios` | Start the dev server and open iOS | تشغيل خادم التطوير وفتح iOS |
| `npm run web` | Start the dev server and open the browser | تشغيل خادم التطوير وفتح المتصفح |
| `npm run lint` | Run ESLint | تشغيل ESLint |

## Building with EAS · البناء عبر EAS

The project is linked to EAS (owner `ashoss-team`, Android package `com.ashoss.team.shadowfighters`). Build profiles are defined in `eas.json`: `development` (dev client), `preview` (internal), and `production`.

المشروع مرتبط بـ EAS (المالك `ashoss-team`، وحزمة Android هي `com.ashoss.team.shadowfighters`). ملفات البناء معرّفة في `eas.json` وهي: `development` (نسخة تطوير) و `preview` (داخلي) و `production` (إنتاج).

```bash
npx eas-cli@latest build --platform android --profile development
npx eas-cli@latest build --platform all --profile production
npx eas-cli@latest submit --platform all --profile production
```

## Project layout · بنية المشروع

| Path · المسار | What it is | ما هو |
| --- | --- | --- |
| `App.js` | The whole game: state, rules, and styles | اللعبة كاملة: الحالة والقواعد والتنسيقات |
| `index.js` | Entry point, registers the root component | نقطة الدخول، تسجّل المكوّن الرئيسي |
| `app.json` | Expo config (name, icons, landscape orientation, EAS project) | إعدادات Expo (الاسم والأيقونات والاتجاه الأفقي ومشروع EAS) |
| `eas.json` | EAS build and submit profiles | ملفات البناء والنشر في EAS |
| `assets/` | App icon, Android adaptive icons, splash icon, favicon | أيقونة التطبيق وأيقونات Android وأيقونة شاشة البداية وأيقونة المتصفح |
| `ios/`, `android/` | Generated native projects (do not edit by hand) | مشاريع النظام الأصلية المولَّدة (لا تعدّلها يدويًا) |

## Tech · التقنيات

- Expo SDK 58
- React Native 0.88, React 19 · React Native 0.88 و React 19
- `expo-status-bar`

## License · الترخيص

MIT. The `LICENSE` file is the one that ships with the Expo template and still carries Expo's copyright line; change it if you want the project credited to you.

MIT. ملف `LICENSE` هو الملف الذي يأتي مع قالب Expo وما زال يحمل اسم Expo في سطر حقوق النشر؛ غيّره إذا أردت أن يكون المشروع باسمك.
