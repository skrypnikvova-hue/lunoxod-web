# PUBLISH · веб-версия LunoXod + библиотека лунных дней (подготовлено 28.11, push ТОЛЬКО по слову владельца)

## Что готово (эта папка — самодостаточная, внешних зависимостей нет)
- `index.html` — 3D/2.5D-сцена «Луна над Землёй» (копия `LunoXod/app/src/main/assets/moon3d/index.html`) + вживлённая ссылка «📚 библиотека лунных дней» в шапке → `./library/`.
- `three.min.js`, `moon.jpg`, `earth.jpg`, `clouds.png` — копия ассетов сцены (оригиналы в Android не тронуты).
- `library/` — читалка (`index.html`), матрица (`lunar-library.js`), provenance (`provenance.js`), дни `days/day-01.js` … `days/day-04.js` (дни 2–4 — кросс-сверка 5 школ + geocult, status=verified; дни 3–4 добавлены 28.11, базовый слой матрицы для дней 3–4 исправлен по якорям), `sources/CATALOG.md`.
- Загрузчик дней: манифест `FULL=[2,3,4]` в `library/index.html` — при заполнении нового дня добавить номер в массив.

## Вариант A · подпапка мастерской (быстрее, Pages уже жив)
Цель: `https://skrypnikvova-hue.github.io/karusel-znaniy/lunar-library/`
```
xcopy /E /I /Y "C:\Users\Vladimir\AndroidStudioProjects\lunoxod-web\library" "C:\Users\Vladimir\AndroidStudioProjects\karusel-znaniy-site\lunar-library"
git -C "C:\Users\Vladimir\AndroidStudioProjects\karusel-znaniy-site" add lunar-library
git -C "C:\Users\Vladimir\AndroidStudioProjects\karusel-znaniy-site" commit -m "feat(site): lunar library reader + days 1-4 (verified schools cross-check)"
git -C "C:\Users\Vladimir\AndroidStudioProjects\karusel-znaniy-site" push origin main
```
Плюс якорная замена в карточке LunoXod витрины: добавить ссылку «библиотека лунных дней» (только добавление, строчные бейджи не трогать).
Сцена в вариант A не входит (витрина — не хост сцены); при желании сцена отдельной подпапкой `lunoxod/`.

## Вариант B · репо lunoxod-web (сцена + библиотека одним хостом)
Цель: `https://skrypnikvova-hue.github.io/lunoxod-web/` и `.../lunoxod-web/library/`
1. Владелец создаёт пустой публичный репо `skrypnikvova-hue/lunoxod-web` (без README).
2. Команды (после слова владельца):
```
git -C "C:\Users\Vladimir\AndroidStudioProjects\lunoxod-web" init -b main
git -C "C:\Users\Vladimir\AndroidStudioProjects\lunoxod-web" add -A
git -C "C:\Users\Vladimir\AndroidStudioProjects\lunoxod-web" commit -m "feat: LunoXod web scene + lunar library (days 1-4, schools cross-check)"
git -C "C:\Users\Vladimir\AndroidStudioProjects\lunoxod-web" remote add origin https://github.com/skrypnikvova-hue/lunoxod-web.git
git -C "C:\Users\Vladimir\AndroidStudioProjects\lunoxod-web" push -u origin main
```
3. Владелец включает Pages: Settings → Pages → Deploy from branch → main / (root).
4. Proof: `curl -s https://skrypnikvova-hue.github.io/lunoxod-web/library/ | findstr /C:"Библиотека"` и `/library/days/day-02.js` → 200.

## Автономия (autonomy-birth-rule)
- Цифры витрины и статусы публикации ведёт существующий контур KaruselVitrinaSync/Guard + watch-pdd.ps1 — НЕ дублировать.
- После публикации: новые дни библиотеки заполняются по шаблону day-01/02 (ингестия фактов → кросс-сверка школ → наши тексты → provenance verified → манифест FULL), коммит локальный, push по слову владельца.
- Мобильный апгрейд LunoXod — позже НА ОСНОВЕ этой веб-версии; живую 3D-сцену в моб не переносить; Android-ассеты не менять без закрытой Studio и слова владельца.

## Локальная проверка (доказательство 28.11)
- `node --check` lunar-library.js / day-02.js / provenance.js — ок.
- Полнота day-02: сферы 38/38, знаки 12, overview 9/9 полей, пустых ячеек нет.
- HTTP-смоук: / , /library/ , /library/days/day-02.js , /three.min.js , /moon.jpg → 200.
- Дни 3–4 добавлены 28.11 (ингестия 5 школ + geocult, verified). `node --check` для day-03/04 и HTTP-смоук /library/days/day-03.js, day-04.js — выполнить после восстановления shell (в сеансе 28.11 shell блокировался spawn EPERM).
