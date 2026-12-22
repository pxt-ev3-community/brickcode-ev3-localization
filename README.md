# BrickCode Localization (Crowdin)

Файлы локализации и строковые ресурсы для [BrickCode (MakeCode for LEGO MINDSTORMS EV3)](https://github.com/pxt-ev3-community/pxt-ev3).

---

## 🎯 Архитектурный принцип

1. **Единая структура языков:**
   * Все языки, включая исходный английский (`en`), хранятся симметрично внутри папки `translations/`.
   * **`translations/en/ev3/`** — исходные оригинальные файлы для перевода (Source для Crowdin).
   * **`translations/<код>/ev3/`** — переводы на другие языки (Target в Crowdin).
2. **Только наш таргет:**
   * В Crowdin загружаются **только файлы BrickCode/EV3** (моторы, датчики, экран, специфичный UI — 34 файла, ~1 712 ключей).
   * Файлы ядра MakeCode (`strings.json`, `webstrings.json`, `skillmap-strings.json`) в Crowdin **не загружаются** — они автоматически подтягиваются скриптом `compile` из официального апстрима MakeCode при сборке.

---

## 📁 Структура репозитория

```text
brickcode-ev3-localization/
├── translations/                   # Все языковые ресурсы
│   ├── en/ev3/                     # Исходный оригинал (Source в Crowdin - 34 файла)
│   │   ├── target-strings.json     # Кастомный интерфейс EV3
│   │   ├── sim-strings.json        # Строки симулятора
│   │   ├── base-strings.json       # Тексты блоков базовой библиотеки
│   │   ├── base-jsdoc-strings.json # Описания и подсказки блоков
│   │   └── ... (файлы библиотек моторов, сенсоров и экрана)
│   │
│   ├── ru/ev3/                     # Русский
│   ├── de/ev3/                     # Немецкий
│   ├── ja/ev3/                     # Японский
│   ├── fr/ev3/                     # Французский
│   ├── fi/ev3/                     # Финский
│   └── zh-CN/ev3/                  # Китайский (упрощенный)
│
├── locales/                        # Генерируется локально (.gitignore) для сборки редактора
│   ├── ru/                         # (strings.json [upstream] + target-strings.json + bundled-strings.json)
│   ├── de/
│   └── ...
│
├── crowdin.yml                     # Конфигурационный файл для Crowdin CLI
├── loc-tools.js                    # Утилита управления и синхронизации локализаций
└── README.md
```

---

## 🌐 Интеграция с Crowdin

### Вариант А: Через веб-интерфейс Crowdin
1. Создайте проект на [Crowdin](https://crowdin.com/):
   * **Source Language**: `English`
   * **Target Languages**: `Russian`, `German`, `French` и др.
2. В разделе **Files** (Файлы) загрузите папку `ev3` из каталога:
   `translations/en/ev3/`
   *(В проекте появится папка `ev3` с 32 английскими файлами).*
3. Для добавления уже существующих переводов (например, русского):
   * Откройте язык **Russian** в проекте.
   * Нажмите `...` вверху справа → **Upload Translations**.
   * Выберите файлы из `translations/ru/ev3/`.

### Вариант Б: Через Crowdin GitHub App (Рекомендуется)
1. В настройках проекта [BrickCode на Crowdin](https://crowdin.com/project/brickcode) подключите **Integrations → GitHub** и выберите репозиторий `pxt-ev3-community/brickcode-ev3-localization`.
2. Благодаря `crowdin.yml` Crowdin автоматически сопоставит:
   * Источник в репозитории: `/translations/en/ev3/*.json` → `/ev3/%original_file_name%` на Crowdin
   * Переводы: `/translations/%locale%/ev3/%original_file_name%`

---

## 🛠 Утилита `loc-tools.js`

Команды управления:

```powershell
# Показать текущий статус и процент перевода таргета EV3
node loc-tools.js status

# Повторно выгрузить актуальные английские строки EV3 из ../pxt-ev3 (при изменении блоков)
node loc-tools.js export

# Загрузить исходники и существующие переводы в ваш проект Crowdin (требуется CROWDIN_PERSONAL_TOKEN)
node loc-tools.js crowdin-push

# Показать прогресс перевода на Crowdin
node loc-tools.js crowdin-status

# Скачать официальные переводы таргета с MakeCode API (например, для испанского и итальянского)
node loc-tools.js download it es-ES

# Скомпилировать переводы в ./locales:
# (Объединяет библиотеки в bundled-strings.json + автоматически скачивает свежий strings.json ядра)
node loc-tools.js compile

# Принудительно обновить кэш официальных переводов ядра (strings.json):
node loc-tools.js compile --refresh-core

# Скопировать скомпилированные локали в ../pxt-ev3/sim/public/locales (для локального pxt serve)
node loc-tools.js compile --to-sim
```

---

## 🏗 Использование при сборке BrickCode

При сборке статического пакета BrickCode из репозитория `pxt-ev3`:

```powershell
# 1. В brickcode-ev3-localization собираем локали:
node loc-tools.js compile

# 2. В pxt-ev3 собираем статический сайт:
npx pxt staticpkg --locs --locs-src ../brickcode-ev3-localization/locales
```
