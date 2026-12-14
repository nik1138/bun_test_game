// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Что такое Bun в одном предложении?",
    "options": [
      "JavaScript-фреймворк только для браузера, построенный на V8",
      "Плагин для Node.js, который только ускоряет npm install",
      "JavaScript-рантайм, пакетный менеджер, бандлер, транспилятор и тестовый раннер, построенные вокруг движка JavaScriptCore",
      "CSS-препроцессор, компилирующий стили в JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Bun объединяет рантайм, управление пакетами, бандлинг, транспиляцию и тестирование в одном быстром бинарном файле.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Какой JavaScript-движок Bun использует под капотом?",
    "options": [
      "V8 — движок, используемый Chrome и Node.js",
      "JavaScriptCore (JSC) — движок, также используемый Safari/WebKit",
      "SpiderMonkey — движок, используемый Firefox",
      "Hermes — движок, используемый React Native"
    ],
    "correctIndex": 1,
    "explanation": "Bun написан на Zig и встраивает JavaScriptCore вместо V8, поэтому его старт и производительность JavaScript отличаются от Node.js.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Доступ к чему даёт глобальный объект Bun?",
    "options": [
      "Только к строке версии и больше ни к чему",
      "К браузерным DOM API, таким как document и window",
      "К замене каждого встроенного модуля Node.js",
      "К рантайм-API, таким как Bun.file, Bun.write, Bun.serve, Bun.spawn, Bun.build и Bun.env"
    ],
    "correctIndex": 3,
    "explanation": "Глобальный объект Bun объединяет множество специфичных для Bun API — от работы с файлами и HTTP-сервера до порождения процессов и сборки бандлов.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Как прочитать версию работающего Bun из кода?",
    "options": [
      "Bun.version",
      "process.bunVersion",
      "import.meta.bun",
      "globalThis.__bun_version__"
    ],
    "correctIndex": 0,
    "explanation": "Bun.version отдаёт текущую версию Bun в виде строки, что удобно для поведения, зависящего от версии, и для логирования.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Какое соотношение между Bun.env и process.env?",
    "options": [
      "Bun.env содержит только переменные из файлов .env, а process.env — никогда",
      "Bun.env доступен только для чтения, а process.env не связан с ним",
      "Они ссылаются на одни и те же переменные окружения; Bun.env — это представление-алиас process.env",
      "Bun.env нужно заполнять вручную перед использованием"
    ],
    "correctIndex": 2,
    "explanation": "В Bun Bun.env и process.env отдаёт одни и те же значения, поэтому существующий код в стиле Node, читающий process.env, продолжает работать.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Какая команда запускает TypeScript-файл напрямую в Bun, без отдельного шага компиляции?",
    "options": [
      "bun compile index.ts",
      "bun run index.ts",
      "bun transpile index.ts",
      "bun build --run index.ts"
    ],
    "correctIndex": 1,
    "explanation": "Bun транспиллирует TypeScript на лету во время запуска, поэтому bun run работает напрямую с файлами .ts и .tsx.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Проверяет ли Bun типы в вашем TypeScript при запуске файла .ts?",
    "options": [
      "Да, bun run падает при любой ошибке типов, как tsc",
      "Да, но только для обобщений (generics), а не для обычных аннотаций",
      "Только в production-режиме с NODE_ENV=production",
      "Нет. Bun удаляет типы при транспиляции, но не проверяет типы; для проверки используйте tsc или bunx tsc --noEmit"
    ],
    "correctIndex": 3,
    "explanation": "Транспилятор Bun удаляет аннотации типов ради скорости и не выполняет проверку типов, поэтому отдельная проверка типов по-прежнему необходима.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Что происходит с TypeScript-интерфейсом или алиасом типа в рантайме Bun?",
    "options": [
      "Он полностью стирается; типы существуют только на бумаге на этапе компиляции",
      "Он становится JavaScript-классом, который можно создавать через new",
      "Он превращается в схему валидации в рантайме",
      "Он сохраняется в выводе как комментарий"
    ],
    "correctIndex": 0,
    "explanation": "Bun стирает интерфейсы и алиасы типов при транспиляции, потому что у них нет представления в рантайме.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Что встроенный транспилятор Bun делает с современным синтаксисом JavaScript, таким как optional chaining или top-level await?",
    "options": [
      "Автоматически переписывает всё в ES5",
      "Отклоняет любой синтаксис новее ES2015",
      "Обычно оставляет современный синтаксис как есть для рантаймов, которые его поддерживают, вместо того чтобы понижать всё, как Babel с пресетами",
      "Транспиллирует только TypeScript, а не обычный JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Bun транспиллирует TypeScript и JSX, а для JavaScript сохраняет современный синтаксис без изменений, потому что целевые рантаймы его поддерживают.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Как можно транспиллировать строку кода программно в Bun?",
    "options": [
      "С помощью Bun.transpile(code), возвращающего файл на диске",
      "С помощью new Bun.Transpiler({ loader: 'ts' }).transformSync(code)",
      "С помощью require('typescript').transpile из стандартной библиотеки",
      "Только с помощью Bun.build; строки транспиллировать нельзя"
    ],
    "correctIndex": 1,
    "explanation": "Класс Bun.Transpiler преобразует исходные строки в памяти, например с loader 'ts' для TypeScript на входе.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Что требуется для top-level await в модуле в стиле Bun/Node?",
    "options": [
      "Обернуть весь файл в объявление async-функции",
      "Сначала вызвать Bun.serve",
      "Он разрешён только внутри тестовых файлов",
      "В Bun ничего особенного: top-level await работает в модулях, таких как файлы .ts/.mjs"
    ],
    "correctIndex": 3,
    "explanation": "Bun поддерживает top-level await в ES-модулях, поэтому операторы верхнего уровня могут напрямую ждать промисы через await.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Какая команда устанавливает все зависимости, объявленные в package.json?",
    "options": [
      "bun install",
      "bun add .",
      "bun run install-deps",
      "bun link all"
    ],
    "correctIndex": 0,
    "explanation": "bun install читает package.json (и workspaces) и устанавливает объявленные зависимости в node_modules, используя lockfile, если он есть.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Что делает `bun add lodash`, чего не делает обычный `bun install`?",
    "options": [
      "Он только скачивает lodash, не трогая package.json",
      "Он устанавливает lodash глобально по умолчанию",
      "Он устанавливает lodash и добавляет его в dependencies в package.json",
      "Он заменяет npm в качестве запуска скриптов для скриптов lodash"
    ],
    "correctIndex": 2,
    "explanation": "bun add устанавливает пакет и записывает его в package.json, тогда как bun install устанавливает то, что уже объявлено.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Как добавить пакет как devDependency с помощью Bun?",
    "options": [
      "bun add --global <package>",
      "bun add -d <package> (или --dev)",
      "bun add --production <package>",
      "bun add --save-dev-exact <package>"
    ],
    "correctIndex": 1,
    "explanation": "Флаг -d/--dev записывает пакет в devDependencies вместо dependencies.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Как называется lockfile Bun в текущих релизах?",
    "options": [
      "package-lock.json, общий с npm",
      "yarn.lock, общий с Yarn",
      "bun-modules.json",
      "bun.lock — текстовый lockfile (в более ранних версиях использовался бинарный bun.lockb)"
    ],
    "correctIndex": 3,
    "explanation": "Недавние версии Bun записывают читаемый человеком текстовый lockfile bun.lock; в старых проектах может всё ещё встречаться бинарный bun.lockb.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Зачем запускать `bun install --frozen-lockfile` в CI?",
    "options": [
      "Он падает, если lockfile не синхронизирован с package.json, вместо того чтобы молча его обновить",
      "Он удаляет node_modules перед установкой ради чистого кэша",
      "Он полностью пропускает запуск postinstall-скриптов",
      "Он устанавливает пакеты в алфавитном порядке"
    ],
    "correctIndex": 0,
    "explanation": "--frozen-lockfile делает установки в CI воспроизводимыми и громко падает, когда package.json и lockfile расходятся.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Где Bun кэширует скачанные пакеты, чтобы последующие установки были быстрыми?",
    "options": [
      "Только внутри папки node_modules/.cache каждого проекта",
      "В npm-кэше по пути ~/.npm/_cacache",
      "В глобальном кэше по пути ~/.bun/install/cache, с жёсткой привязкой/копированием в node_modules",
      "Нигде; каждая установка скачивает всё заново"
    ],
    "correctIndex": 2,
    "explanation": "Bun хранит тарболы в глобальном для машины кэше и привязывает их к проектам, что делает переустановку в свежей папке очень быстрой.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Для чего используется bunx?",
    "options": [
      "Для установки самого Bun",
      "Для запуска исполняемого файла/бинарника пакета без предварительной установки его как зависимости проекта (похоже на npx)",
      "Для бандлинга проекта в один файл",
      "Для запуска тестов в watch-режиме"
    ],
    "correctIndex": 1,
    "explanation": "bunx скачивает и выполняет бинарник пакета по требованию, например bunx tsc или bunx create-vite, не добавляя его в зависимости.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Какие две точки входа предоставляют бандлер Bun?",
    "options": [
      "Только плагин для webpack",
      "Только команда bunx bundler",
      "Bun.build() в Node.js и tsc в Bun",
      "CLI bun build и JavaScript API Bun.build()"
    ],
    "correctIndex": 3,
    "explanation": "Бандлить можно из терминала командой bun build или из кода через await Bun.build({ entrypoints, outdir }).",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Какая цель (target) по умолчанию у Bun.build, если вы её не указываете?",
    "options": [
      "browser",
      "bun",
      "node",
      "deno"
    ],
    "correctIndex": 0,
    "explanation": "Bun.build по умолчанию использует target 'browser', отдавая приоритет браузерному условию экспорта (export condition); используйте target 'bun' для кода рантайма Bun и 'node' для бандлов Node.js.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Что означает tree shaking в бандлере Bun?",
    "options": [
      "Бандл автоматически разбивается на один файл на импорт",
      "Модули Node удаляются из вывода",
      "Неиспользуемые экспорты и мёртвый код отбрасываются из бандла, когда можно доказать, что они не используются",
      "CSS-файлы объединяются в JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Bun по умолчанию выполняет устранение мёртвого кода и tree shaking, поэтому импорт одной функции из библиотеки не обязательно означает отправку всей библиотеки.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Как исключить пакет из бандла Bun и вместо этого импортировать его в рантайме?",
    "options": [
      "Добавить его в devDependencies",
      "Перечислить его в опции external, например external: ['lodash']",
      "Передать target: 'external'",
      "Tree shaking удалит его автоматически"
    ],
    "correctIndex": 1,
    "explanation": "Опция external оставляет такие импорты как есть в выводе вместо того, чтобы встраивать код пакета.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Что контролирует опция minify у Bun.build?",
    "options": [
      "Количество файлов в node_modules",
      "Проверяются ли типы TypeScript",
      "HTTP-сжатие отдаваемых файлов",
      "Минификацию вывода: пробельных символов, переименование идентификаторов и/или синтаксиса"
    ],
    "correctIndex": 3,
    "explanation": "Bun.build({ minify: true }) включает минификацию пробелов, идентификаторов и синтаксиса, чтобы уменьшить продакшен-бандлы.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Какие загрузчики бандлер Bun по умолчанию применяет к JSON-импортам?",
    "options": [
      "JSON-файлы разбираются и встраиваются в бандл как JavaScript-объекты",
      "JSON-импорты завершаются ошибкой и требуют плагина",
      "JSON копируется в выходную директорию без изменений",
      "JSON преобразуется в CSS-файл"
    ],
    "correctIndex": 0,
    "explanation": "Импорт файла .json в бандлируемом коде встраивает его разобранное значение; файлы .txt аналогично по умолчанию встраиваются как строки.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Во что может вклиниться плагин бандлера Bun?",
    "options": [
      "Только в HTTP-запросы к dev-серверу",
      "Только в npm install-скрипты",
      "В разрешение и загрузку модулей через колбэки build.onResolve и build.onLoad",
      "Исключительно в обработку CSS.postcss"
    ],
    "correctIndex": 2,
    "explanation": "Плагины, зарегистрированные через Bun.plugin, используют колбэки setup(build), такие как onLoad/onResolve, чтобы настраивать разрешение и загрузку модулей; они общие для бандлера и рантайма.",
    "docUrl": "https://bun.sh/docs/bundler/plugins",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Как минимально запустить HTTP-сервер в Bun?",
    "options": [
      "Bun.listen(3000, handler)",
      "Bun.serve({ fetch(req) { return new Response('OK'); } })",
      "require('bun:http').createServer(handler)",
      "new Bun.Server({ port: 3000 })"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve принимает fetch-обработчик, получающий стандартный Request и возвращающий Response; он сразу начинает слушать.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Какой порт слушает Bun.serve, когда порт не настроен и не задана переменная окружения вида PORT?",
    "options": [
      "8080",
      "80",
      "5000",
      "3000"
    ],
    "correctIndex": 3,
    "explanation": "Bun.serve по умолчанию использует порт 3000 и учитывает переменные окружения вида $PORT/$BUN_PORT/$NODE_PORT, если они заданы.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Что делает передача port: 0 в Bun.serve?",
    "options": [
      "ОС назначает случайный свободный порт, который после этого можно прочитать из server.port",
      "Отключает сеть и разрешает только unix-сокеты",
      "Слушает каждый порт начиная с 0 вверх",
      "Бросает ошибку, потому что 0 недопустим"
    ],
    "correctIndex": 0,
    "explanation": "port: 0 выбирает эфемерный порт; server.port и server.url подскажут, какой именно был выбран, что полезно в тестах.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Какой стандартный веб-объект API должен возвращать fetch-обработчик Bun.serve?",
    "options": [
      "Node ServerResponse, на котором вызывается res.end()",
      "Обычную строку, которую Bun отклоняет",
      "Response (или промис, разрешающийся в Response)",
      "Ничего; нужно вызвать req.respond()"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики Bun.serve используют Fetch API: получить Request, вернуть Response.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Как обработчик Bun.serve превращает HTTP-запрос в WebSocket-соединение?",
    "options": [
      "Вернуть new WebSocket(req.url) из fetch",
      "Вызвать server.upgrade(req, { data }) внутри fetch и определить объект websocket-обработчика в опциях Bun.serve",
      "Установить заголовок Upgrade: websocket на любой Response",
      "Bun.serve автоматически апгрейдит каждый запрос"
    ],
    "correctIndex": 1,
    "explanation": "server.upgrade(req) выполняет рукопожатие; затем обработчики websocket: { open, message, close } получают соединение.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Что такое ws.data в WebSocket-обработчике Bun?",
    "options": [
      "Последний текстовый фрейм, полученный от клиента",
      "Глобальное хранилище, общее для всех сокетов",
      "Только IP-адрес клиента",
      "Данные на соединение, переданные при апгрейде и прикреплённые к каждому сокету"
    ],
    "correctIndex": 3,
    "explanation": "Данные, переданные в server.upgrade(req, { data }), доступны как ws.data в колбэках open/message/close, например аутентифицированный пользователь.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Как отправить сообщение всем сокетам, подписанным на топик в Bun?",
    "options": [
      "ws.publish(topic, message) из сокета или server.publish(topic, message)",
      "Bun.broadcast(topic, message)",
      "globalThis.publishAll(message)",
      "Socket.emit(topic, message) на клиенте"
    ],
    "correctIndex": 0,
    "explanation": "Подписка через ws.subscribe(topic) группирует сокеты; ws.publish/server.publish затем отправляют сообщение подписчикам этого топика.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Что возвращает Bun.file(path)?",
    "options": [
      "Содержимое файла как строку немедленно",
      "Объект Node fs.Stats",
      "Ленивый хэндл в стиле BunFile/Blob; с диска ничего не читается, пока вы не дождётесь text()/arrayBuffer()/stream() и т. д.",
      "Промис, который всегда отклоняется, пока его не дождались"
    ],
    "correctIndex": 2,
    "explanation": "Bun.file создаёт ленивую ссылку на файл; чтение происходит, когда вы вызываете .text(), .json(), .arrayBuffer(), .stream() или передаёте его в Response/Bun.write.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Что делает await Bun.write(destination, data)?",
    "options": [
      "Пишет только в stdout",
      "Записывает данные (строку, Blob, ArrayBuffer, Response, BunFile...) в место назначения, при необходимости создавая родительские директории, и разрешается в количество записанных байт",
      "Удаляет целевой файл после записи",
      "Требует, чтобы файл уже существовал"
    ],
    "correctIndex": 1,
    "explanation": "Bun.write — это высокоуровневый API записи Bun: он принимает множество типов источников, создаёт родительские папки и разрешается числом записанных байт.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Как проверить, существует ли BunFile, не читая его?",
    "options": [
      "bunFile.exists — синхронное логическое свойство",
      "В Bun обязателен fs.existsSync",
      "Bun.file бросает ошибку при создании, если пути нет",
      "await bunFile.exists()"
    ],
    "correctIndex": 3,
    "explanation": "exists() возвращает Promise<boolean>; само создание BunFile ни читает, ни проверяет файл.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Какое свойство BunFile сообщает MIME/тип содержимого, угаданный по расширению?",
    "options": [
      "file.type",
      "file.mime",
      "только file.contentTypeHeader",
      "file.kind"
    ],
    "correctIndex": 0,
    "explanation": "BunFile.type — это MIME-тип, выведенный из расширения файла, что удобно при отдаче файлов через Response.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Как открыть базу данных SQLite встроенным клиентом Bun?",
    "options": [
      "import sqlite from 'node:sqlite' через npm better-sqlite3",
      "Bun.openDatabase('app.db')",
      "import { Database } from 'bun:sqlite'; new Database('app.db')",
      "new SQLite.Database(url) из bun:sql"
    ],
    "correctIndex": 2,
    "explanation": "bun:sqlite встроен в Bun; конструирование Database создаёт/открывает файл (или используйте ':memory:' для базы в памяти).",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Что дают операторы запросов, возвращаемые db.query(sql) в bun:sqlite?",
    "options": [
      "Только .exec() для сырых SQL-строк",
      "Многоразовые подготовленные операторы с методами .get(), .all() и .run()",
      "Полноценный ORM-слой моделей",
      "Только потоковые курсоры"
    ],
    "correctIndex": 1,
    "explanation": "db.query один раз готовит оператор; .get возвращает одну строку, .all возвращает все строки, а .run выполняет вставки/обновления/удаления.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Как безопасно передавать значения в запрос bun:sqlite?",
    "options": [
      "Конкатенировать значения в SQL-строку",
      "Использовать шаблонные литералы, вычисляемые самой SQLite",
      "Отправлять значения как JSON-тело в базу данных",
      "Использовать плейсхолдеры ? (или именованные $params) и передавать значения аргументами"
    ],
    "correctIndex": 3,
    "explanation": "Привязанные параметры предотвращают SQL-инъекции и позволяют SQLite переиспользовать план подготовленного оператора.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Какие .env-файлы Bun загружает автоматически при запуске скрипта?",
    "options": [
      ".env, .env.local и .env.<NODE_ENV>, например .env.production, когда NODE_ENV задан соответствующим образом",
      "Только .env.production",
      "Никакие; нужно вызвать dotenv.config()",
      ".env нужно импортировать с --require dotenv"
    ],
    "correctIndex": 0,
    "explanation": "Bun автоматически загружает .env-файлы на основе NODE_ENV (по умолчанию development) до того, как ваш код прочитает process.env/Bun.env.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Если переменная задана и в вашей оболочке, и в .env, какое значение побеждает в Bun?",
    "options": [
      ".env-файл всегда переопределяет оболочку",
      "Тот файл, который изменялся последним",
      "Побеждает значение, уже присутствующее в реальном окружении (оболочка/CI); .env-файлы его не переопределяют",
      "Они конкатенируются через запятую"
    ],
    "correctIndex": 2,
    "explanation": "Переменные, уже заданные в окружении процесса, имеют приоритет над .env-файлами, что важно для секретов в CI.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Как загрузить один конкретный дополнительный env-файл с помощью CLI Bun?",
    "options": [
      "bun run --dotenv .env.staging server.ts",
      "bun --env-file=.env.staging run server.ts",
      "import '.env.staging' в начале входного файла",
      "set NODE_ENV=dotenv-staging"
    ],
    "correctIndex": 1,
    "explanation": "Флаг --env-file загружает дополнительный явный env-файл для этого запуска.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Как запустить тестовый раннер Bun?",
    "options": [
      "bun run test (если не определён скрипт с именем test)",
      "Обязательно нужен npx jest",
      "Только bun --test",
      "bun test"
    ],
    "correctIndex": 3,
    "explanation": "`bun test` находит и запускает тестовые файлы встроенным раннером Bun, совместимым с Jest.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Какие шаблоны файлов bun test находит по умолчанию?",
    "options": [
      "Файлы *.test.*, *_test.* и *.spec.* (js/ts/jsx/tsx/mjs/cjs/mts/cts)",
      "Только файлы с буквальным именем test.js в корне",
      "Только файлы в директории tests/",
      "Все .ts-файлы в src/"
    ],
    "correctIndex": 0,
    "explanation": "Bun рекурсивно находит файлы *.test.*, *_test.* и *.spec.* среди поддерживаемых расширений.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Откуда берутся test/expect/describe в bun:test?",
    "options": [
      "Только из пакета 'jest'",
      "Их нужно установить из @bun/test",
      "import { test, expect, describe } from 'bun:test' (глобальные версии тоже доступны)",
      "Сначала нужно вызвать Bun.injectGlobals()"
    ],
    "correctIndex": 2,
    "explanation": "bun:test экспортирует test, expect, describe, хуки и моки; Bun также предоставляет их как глобальные в тестовых файлах по умолчанию.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "В чём разница между expect(x).toBe(y) и .toEqual(y)?",
    "options": [
      "toBe работает только с числами, toEqual — только со строками",
      "toBe использует тождество/равенство Object.is для примитивов и ссылок; toEqual рекурсивно сравнивает структурное равенство объектов",
      "toEqual проверяет тождество ссылок, toBe глубоко сравнивает",
      "В Bun они идентичны"
    ],
    "correctIndex": 1,
    "explanation": "toBe строг (Object.is), поэтому два внешне равных, но разных объекта не пройдут; toEqual глубоко сравнивает содержимое объектов.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Какой тайм-аут по умолчанию на один тест в bun test?",
    "options": [
      "Полностью отсутствует",
      "Всегда 1000 мс",
      "Всегда 30 секунд",
      "5000 мс (5 секунд), настраивается через --timeout или опции на уровне теста"
    ],
    "correctIndex": 3,
    "explanation": "Bun помечает тест как проваленный, если он превышает тайм-аут, по умолчанию 5000 мс.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Для чего нужен bun:ffi?",
    "options": [
      "Для вызова функций в нативных разделяемых библиотеках (.so/.dylib/.dll) напрямую из JavaScript без написания аддона Node-API",
      "Для компиляции JavaScript в нативный бинарный файл",
      "Для мокинга чужих сетевых API в тестах",
      "Только для подключения к базам данных, совместимым с FFI"
    ],
    "correctIndex": 0,
    "explanation": "bun:ffi загружает разделяемые библиотеки через dlopen и вызывает их экспортированные C-функции через типизированные сигнатуры.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Что возвращает dlopen из bun:ffi?",
    "options": [
      "Просто число, представляющее хэндл",
      "Промис, разрешающийся в модуль WebAssembly",
      "Объект с symbols (вызываемыми функциями) и методом close",
      "Ничего; функции становятся глобальными"
    ],
    "correctIndex": 2,
    "explanation": "const lib = dlopen(path, { sum: { args: ['i32','i32'], returns: 'i32' } }); затем вызывается lib.symbols.sum(1, 2).",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Насколько зрелой в целом является совместимость Bun с Node.js?",
    "options": [
      "Bun запускает только Hello World; Node API не поддерживаются",
      "Широкая: работает большинство встроенных модулей Node (fs, path, http, events, streams, crypto...) и экосистема npm, хотя некоторые краевые API неполны",
      "100% API каждой версии Node реализовано идентично",
      "Работают только браузерные API; импорты node: бросают ошибки"
    ],
    "correctIndex": 1,
    "explanation": "Bun нацелен на совместимость с Node.js для распространённых встроенных модулей и пакетов, при этом документируя пробелы в менее используемых API.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Что напечатается при выполнении в Bun? console.log(typeof Bun.version)",
    "options": [
      "'undefined'",
      "'number'",
      "'object'",
      "'string' — Bun.version является строкой вида \"1.x.x\""
    ],
    "correctIndex": 3,
    "explanation": "Bun.version хранит версию как строку, поэтому typeof сообщает 'string'.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Дано: .env содержит `NAME=from-env`, а в оболочке NAME нет. Что напечатает `console.log(process.env.NAME)` при запуске под `bun run app.ts`?",
    "options": [
      "from-env",
      "undefined",
      "Bun упадёт из-за отсутствующего dotenv",
      "Буквальный текст 'process.env.NAME'"
    ],
    "correctIndex": 0,
    "explanation": "Bun автоматически загружает .env перед запуском, поэтому process.env.NAME читает это значение.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Что возвращает `db.query('SELECT * FROM users').all()` в bun:sqlite, когда в таблице 2 строки?",
    "options": [
      "Один объект строки",
      "Промис, разрешающийся в строки",
      "Массив из 2 объектов строк",
      "undefined, пока вы не вызовете .run()"
    ],
    "correctIndex": 2,
    "explanation": ".all() выполняет подготовленный оператор и возвращает каждую подходящую строку как обычный объект.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "После `db.query('INSERT INTO t VALUES (?)').run(42)` что описывает возвращаемый объект?",
    "options": [
      "Вставленные значения, возвращённые обратно как объект",
      "Сколько строк изменилось (changes) и rowid последней вставленной строки",
      "Ничего; .run возвращает void/undefined",
      "Новый подготовленный оператор"
    ],
    "correctIndex": 1,
    "explanation": "Statement.run возвращает метаданные, такие как { changes: 1, lastInsertRowid: ... }, для выполненного оператора.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Какой HTTP-ответ даёт этот обработчик на любой запрос? Bun.serve({ fetch() { return Response.json({ ok: true }); } })",
    "options": [
      "500, потому что fetch должен принимать req",
      "Обычный текст 'ok' со статусом 201",
      "Он зависает, потому что Response.json работает только асинхронно",
      "200 OK с JSON-телом {\"ok\":true} и JSON-типом содержимого"
    ],
    "correctIndex": 3,
    "explanation": "Response.json сериализует объект, устанавливает тип содержимого application/json и по умолчанию использует статус 200.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "В Bun.serve({ port: 0, fetch(req){...} }) как узнать выбранный порт?",
    "options": [
      "server.port (и server.url) на объекте, возвращённом Bun.serve",
      "req.port внутри обработчика",
      "Bun.env.PORT автоматически устанавливается в него",
      "Узнать нельзя; 0 остаётся 0"
    ],
    "correctIndex": 0,
    "explanation": "При port 0 ОС выбирает свободный порт, доступный как server.port на возвращаемом значении Bun.serve.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Дано успешное `server.upgrade(req, { data: { user: 'Ada' } })`: что такое `ws.data.user` в обработчиках open/message?",
    "options": [
      "undefined; данные читаются только в fetch",
      "Весь объект Request",
      "'Ada' — данные, прикреплённые при апгрейде к этому сокету",
      "'Ada' только на самом первом сообщении"
    ],
    "correctIndex": 2,
    "explanation": "Данные апгрейда сопровождают соединение и предоставляются websocket-колбэкам как ws.data.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Что делает `await Bun.file('note.txt').text()`, если note.txt содержит `hi`?",
    "options": [
      "Возвращает сам BunFile",
      "Разрешается в строку \"hi\", прочитанную из файла",
      "Бросает ошибку, потому что Bun.file работает только синхронно",
      "Возвращает Uint8Array байт"
    ],
    "correctIndex": 1,
    "explanation": ".text() асинхронно читает ленивый BunFile и декодирует его как строку UTF-8.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Что возвращает `await Bun.write('a/b/c.txt', 'hello')`?",
    "options": [
      "undefined; Bun.write возвращает void",
      "Строку 'OK'",
      "Бросает ошибку, потому что a/b не существует",
      "Количество записанных байт (5) с созданием папок a/b при необходимости"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write разрешается числом байт и автоматически создаёт отсутствующие родительские директории.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Пройдёт ли этот тест в bun:test? expect(2 + 2).toBe(4)",
    "options": [
      "Да, toBe проходит для равных примитивов",
      "Нет, bun:test нужны async-функции",
      "Нет, сначала нужно дождаться expect через await",
      "Он падает, потому что toBe существует только в Jest"
    ],
    "correctIndex": 0,
    "explanation": "2 + 2 вычисляется в 4, и Object.is(4, 4) истинно, поэтому тест проходит.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Пройдёт ли это? const a = { x: 1 }; expect(a).toBe({ x: 1 });",
    "options": [
      "Да, toBe глубоко сравнивает объекты",
      "Да, потому что оба объекта одинаково stringify-ятся",
      "Нет — toBe сравнивает по ссылке (Object.is), а два объектных литерала — разные ссылки",
      "Это бросает специфичную для Bun ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Используйте toEqual для структурного сравнения; toBe требует именно ту же самую ссылку.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Что успешно запускается под `bun run app.ts`? const n: number = 'oops' as unknown as number; console.log('ran');",
    "options": [
      "Это падает с ошибкой TypeScript до запуска",
      "Печатается 'ran' — Bun удаляет типы и не проверяет типы, несмотря на небезопасное приведение",
      "Печатается undefined, потому что n стёрт",
      "Bun вставляет проверку в рантайме и бросает ошибку"
    ],
    "correctIndex": 1,
    "explanation": "Аннотации типов и приведения стираются; лживое приведение не валидируется в рантайме при bun run.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Какой код примерно содержит `new Bun.Transpiler({loader:'ts'}).transformSync('const x: number = 1;').code`?",
    "options": [
      "Исходный TypeScript без изменений",
      "Код ES5 с var и обёртками функций",
      "Строку с ошибкой рантайма",
      "JavaScript без аннотации `: number`, например `const x = 1;`"
    ],
    "correctIndex": 3,
    "explanation": "Транспилятор удаляет аннотации типов и возвращает обычный JavaScript-код.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Вы запускаете `bun add -d vitest` в проекте. Что меняется в package.json?",
    "options": [
      "\"vitest\" появляется в devDependencies",
      "\"vitest\" появляется в dependencies",
      "Ничего; -d только скачивает быстрее",
      "package.json заменяется на bun.lockb"
    ],
    "correctIndex": 0,
    "explanation": "Флаг -d записывает пакет как devDependency во время его установки.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "При Bun.build({ entrypoints:['./a.ts'], outdir:'./out', external:['pg'] }) что происходит с `import pg from 'pg'` в a.ts в выходном бандле?",
    "options": [
      "pg бандлится и подвергается tree shaking",
      "Сборка падает, потому что pg не указан как entrypoint",
      "Импорт остаётся внешним импортом, разрешаемым в рантайме",
      "pg заменяется пустой заглушкой"
    ],
    "correctIndex": 2,
    "explanation": "external исключает эти модули из бандла, чтобы они загружались при запуске бандла.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Что даёт `new Response('hello', { status: 201 })` в качестве ответа Bun.serve?",
    "options": [
      "Статус 200, потому что Bun его переопределяет",
      "Статус 201 с телом 'hello'",
      "Ошибку: статус нужно устанавливать на сервере",
      "Тело 'hello' со статусом 201 только в тестах"
    ],
    "correctIndex": 1,
    "explanation": "Опции Response переносят статус/заголовки/тело через Fetch API без изменений.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Даны маршруты: { '/users/:id': req => new Response(req.params.id) }. Какое тело вернётся для GET /users/42?",
    "options": [
      "Буквально ':id'",
      "undefined (params работают только с роутерной библиотекой)",
      "404, потому что маршруты с :id требуют Express",
      "'42'"
    ],
    "correctIndex": 3,
    "explanation": "Шаблоны маршрутов Bun.serve предоставляют параметры пути на req.params.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "В fetch-обработчике Bun.serve как прочитать JSON-тело запроса?",
    "options": [
      "await req.json()",
      "req.json() синхронно возвращает разобранный объект",
      "Bun.parseBody(req), затем req.body",
      "req.body.json() без await"
    ],
    "correctIndex": 0,
    "explanation": "Тела запросов — это потоки; req.json() асинхронен, его нужно ждать через await.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "NODE_ENV=production, а .env.production задаёт MODE=prod, тогда как .env задаёт MODE=dev. При bun run что такое process.env.MODE?",
    "options": [
      "dev — общий .env всегда побеждает",
      "Оба значения конкатенированы",
      "prod — файл, специфичный для NODE_ENV, побеждает общий .env для этого ключа",
      "undefined, если не передан --env-file"
    ],
    "correctIndex": 2,
    "explanation": "Bun загружает .env.<NODE_ENV> в дополнение к .env, при этом специфичный файл имеет приоритет.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Что даёт `import.meta.dir` в Bun (и в современном Node)?",
    "options": [
      "Имя текущей рабочей директории всегда",
      "Абсолютный путь директории текущего файла модуля",
      "Объект, специфичный для Bun, со списком загруженных модулей",
      "URL документации Bun"
    ],
    "correctIndex": 1,
    "explanation": "import.meta.dir — это директория, содержащая текущий модуль, что полезно для разрешения соседних файлов.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Что создаёт `new Database(':memory:')` из bun:sqlite?",
    "options": [
      "Файл с буквальным именем :memory: в корне проекта",
      "Базу данных, общую для всех процессов на машине",
      "Ошибку; требуется имя файла",
      "Приватную базу данных в памяти, исчезающую при закрытии соединения"
    ],
    "correctIndex": 3,
    "explanation": "':memory:' — специальное имя SQLite для эфемерной базы данных в памяти, обычное в тестах.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Что делает db.transaction(fn)() в bun:sqlite, когда fn бросает ошибку?",
    "options": [
      "Все записи внутри fn откатываются, и ошибка распространяется дальше",
      "Записи до ошибки остаются закоммиченными",
      "Bun логирует и проглатывает ошибку",
      "Он автоматически повторяет fn 3 раза"
    ],
    "correctIndex": 0,
    "explanation": "Помощник транзакции коммитит при успехе и откатывает при исключении, обеспечивая атомарные многооператорные обновления.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Дано dlopen с returns:'i32', args:['i32','i32'] для `sum`: во что вычисляется lib.symbols.sum(2, 3) для C-функции sum?",
    "options": [
      "'5' как строка",
      "Промис, разрешающийся в 5",
      "5, как JavaScript-число",
      "undefined, если не дождаться через await"
    ],
    "correctIndex": 2,
    "explanation": "Вызовы FFI синхронны и преобразуют C-результат int32 в JS-число.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Зачем объявлять FFIType.cstring для функции, возвращающей char* в bun:ffi?",
    "options": [
      "cstring требуется для всех аргументов, включая числа",
      "Чтобы Bun автоматически преобразовал возвращаемый C-указатель на строку в JavaScript-строку",
      "Он выделяет разделяемую библиотеку",
      "Без него функцию вообще нельзя вызвать"
    ],
    "correctIndex": 1,
    "explanation": "Тип возврата cstring говорит Bun прочитать строку с завершающим нулём по указателю и вернуть JS-строку.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Что возвращает new Bun.Glob('*.ts').match('app.ts')?",
    "options": [
      "'app.ts'",
      "undefined",
      "Бросает ошибку, потому что match работает только асинхронно",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Glob.match синхронно проверяет один путь на соответствие шаблону.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Как перечислить файлы, совпадающие с '**/*.test.ts', с помощью Bun.Glob?",
    "options": [
      "for await (const path of glob.scan({ cwd: '.' })) ...",
      "Только glob.scan().then(paths => ...)",
      "Bun.Glob.list('**/*.test.ts') возвращает строку",
      "fs.readdir — единственная опция в Bun"
    ],
    "correctIndex": 0,
    "explanation": "Glob.scan возвращает асинхронный итератор совпадающих путей; его обрабатывают через for await...of.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Что возвращает Bun.hash('hello')?",
    "options": [
      "Hex-строку, как криптографические хэши",
      "Promise<number>, который нужно ждать",
      "Число (быстрый некриптографический хэш, по умолчанию wyhash)",
      "undefined; для хэширования нужен node:crypto"
    ],
    "correctIndex": 2,
    "explanation": "Bun.hash — это синхронный, очень быстрый 32-битный хэш для хэш-карт/кэшей — не для паролей или секретных токенов.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "В Bun: что такое `typeof Bun` в обычном серверном/браузерно-таргетном коде, выполняемом под Bun?",
    "options": [
      "'undefined'; глобальный Bun существует только в CLI",
      "'object' — глобальное пространство имён Bun присутствует",
      "'function', потому что Bun вызываем",
      "Это бросает ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "Под рантаймом Bun глобальный объект Bun существует; проверку на наличие выполняйте через typeof Bun !== 'undefined'.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Что делает await $`echo hello`.text() в оболочке Bun?",
    "options": [
      "Печатает hello и возвращает только объект shell-процесса",
      "Бросает ошибку, потому что $ нужен shell-плагин",
      "Возвращает 'hello\\n' с всегда сохраняемым завершающим переносом строки",
      "Запускает echo через оболочку Bun и разрешается в обрезанную строку stdout 'hello'"
    ],
    "correctIndex": 3,
    "explanation": "Bun.$ — это оболочка на базе tagged template; .text() собирает stdout как строку (обрезанную).",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Как помешать падающей shell-команде в Bun.$ бросать ошибку?",
    "options": [
      "Цепочкой вызвать .nothrow() перед await, затем осмотреть exitCode",
      "Единственный способ — try/catch",
      "Передать { throws: false } первым аргументом",
      "Bun.$ никогда не бросает при ненулевом коде выхода"
    ],
    "correctIndex": 0,
    "explanation": "По умолчанию Bun.$ бросает ошибку при ненулевом коде выхода; .nothrow() возвращает ShellOutput, чтобы вы могли проверить result.exitCode.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Как главный поток отправляет значение в Bun Worker, созданный через new Worker('./w.ts')?",
    "options": [
      "worker.send(value) — специфичный для Bun метод",
      "Записью в worker.stdin",
      "worker.postMessage(value); воркер слушает через self.onmessage",
      "Для любого сообщения требуется SharedArrayBuffer"
    ],
    "correctIndex": 2,
    "explanation": "Воркеры используют стандартный обмен сообщениями postMessage/onmessage с клонированием между потоками.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Что происходит, когда fetch-обработчик Bun.serve бросает непойманную ошибку, а обработчик ошибок не задан?",
    "options": [
      "Весь процесс Bun немедленно падает",
      "Bun возвращает ответ 500 на этот запрос и логирует ошибку; сервер продолжает работать",
      "Запрос зависает до idleTimeout",
      "Bun автоматически перезапускает воркер"
    ],
    "correctIndex": 1,
    "explanation": "Непойманные ошибки обработчика становятся ответами 500 (настраиваемыми через опцию error), а не убивают сервер.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Как корректно завершить сервер Bun.serve в коде?",
    "options": [
      "server.close() только как в node:http",
      "Единственный способ — process.exit()",
      "Bun.shutdown(server)",
      "await server.stop()"
    ],
    "correctIndex": 3,
    "explanation": "server.stop() прекращает приём новых соединений и (по умолчанию) позволяет выполняющимся запросам завершиться; stop(true) принудительно закрывает соединения.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "В обработчике сообщений websocket как ответить только отправителю ws?",
    "options": [
      "ws.send(message)",
      "server.publish('*', message)",
      "ws.emit('reply', message)",
      "ws.reply(message) (такого метода нет)"
    ],
    "correctIndex": 0,
    "explanation": "ws.send доставляет сообщение именно этому одному сокету; publish/subscribe рассылает участникам топика.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Что делает ws.close() без аргументов в Bun?",
    "options": [
      "Отправляет буквальный текст 'close'",
      "Отписывает от всех топиков, но сохраняет сокет открытым",
      "Закрывает соединение с кодом закрытия по умолчанию (1000 — нормальное закрытие)",
      "Бросает ошибку, потому что код обязателен"
    ],
    "correctIndex": 2,
    "explanation": "ws.close() корректно завершает соединение с кодом 1000, когда код/причина не указаны.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Что возвращает await Bun.file('data.json').json() для файла с содержимым {\"a\":1}?",
    "options": [
      "Сырую строку '{\"a\":1}'",
      "Разобранный объект { a: 1 }",
      "Снова BunFile",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": ".json() читает и JSON-парсит содержимое BunFile, отклоняясь при недопустимом JSON.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Bun.file('./logo.png') передаётся напрямую в new Response(...) из Bun.serve. Какой тип содержимого будет отправлен?",
    "options": [
      "Всегда application/octet-stream",
      "text/html",
      "Для файлов тип содержимого не устанавливается",
      "Тип image/png, выведенный из расширения .png (file.type)"
    ],
    "correctIndex": 3,
    "explanation": "BunFile переносит выведенный MIME-тип в Response, поэтому статические файлы отдаются корректно.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Что делает `bun run`, когда ему дают имя скрипта из package.json вместо файла? Пример: bun run dev",
    "options": [
      "Он выполняет команду скрипта 'dev' из scripts в package.json, как npm run",
      "Он бандлит проект и отдаёт его",
      "Он запускает файл dev.js в корне",
      "Он падает; bun run принимает только файлы"
    ],
    "correctIndex": 0,
    "explanation": "bun run <script> повторяет npm run, выполняя скрипты из package.json (включая удобства жизненного цикла).",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "В CI вы запускаете `bun install` в корне монорепозитория с workspaces. Что устанавливается?",
    "options": [
      "Только собственные зависимости корневого пакета",
      "Ничего, пока вы не перейдёте в каждый workspace",
      "Зависимости корня и всех workspace-пакетов, связанные в общую схему node_modules",
      "Только продакшен-зависимости"
    ],
    "correctIndex": 2,
    "explanation": "Bun понимает поле workspaces и устанавливает всё дерево workspace одной операцией.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Что возвращает Bun.build({ entrypoints:['./index.ts'] }), если outdir опущен?",
    "options": [
      "Ошибку: outdir обязателен",
      "Результат, чей массив outputs хранит бандл(ы) в памяти как Blob-ы, без записи файлов",
      "Файлы, записанные по умолчанию в ./dist",
      "undefined; нужно использовать CLI"
    ],
    "correctIndex": 1,
    "explanation": "Без outdir ничего не попадает на диск; программно обрабатывайте result.outputs (или result.logs при неудаче).",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Файл .tsx с JSX запускается через bun run. Что преобразует JSX?",
    "options": [
      "Ничего; JSX оставляется браузеру для разбора",
      "Отдельный шаг Babel, который Bun запускает автоматически",
      "Сам React в рантайме",
      "Транспилятор Bun, по умолчанию использующий автоматический JSX-рантайм (настраивается через настройки jsx в tsconfig/jsconfig)"
    ],
    "correctIndex": 3,
    "explanation": "Bun транспиллирует JSX при загрузке файлов .tsx, уважая настройки в стиле jsx: react-jsx из tsconfig.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Дано test('x', () => { expect(mockFn).toHaveBeenCalledTimes(1); }) после одного вызова mockFn(), где mockFn = mock(() => {}): что происходит?",
    "options": [
      "Утверждение проходит; mock() записывает вызовы",
      "Оно падает, потому что моки bun:test требуют Jest",
      "Оно проходит только если mockFn асинхронна",
      "toHaveBeenCalledTimes не поддерживается в Bun"
    ],
    "correctIndex": 0,
    "explanation": "mock() из bun:test создаёт вызываемый мок, отслеживающий вызовы/экземпляры для утверждений вроде toHaveBeenCalledTimes.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Что делает добавление --watch к `bun test`?",
    "options": [
      "Запускает тесты параллельно по ядрам",
      "Запускает только тесты, изменившиеся с последнего коммита, один раз",
      "Перезапускает затронутые тесты при каждом изменении наблюдаемых файлов",
      "Включает отчёт о покрытии"
    ],
    "correctIndex": 2,
    "explanation": "--watch удерживает раннер запущенным и перезапускает тесты при изменениях файлов, как bun run --watch.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "В Bun: работает ли `import fs from 'node:fs'` для типичных файловых операций?",
    "options": [
      "Нет, импорты node: всегда бросают ошибки в Bun",
      "Да — node:fs реализован в Bun (синхронный и промисный API широко поддерживаются)",
      "Работает только fs.readFileSync; всё остальное бросает ошибки",
      "Для fs нужно установить npm-шим"
    ],
    "correctIndex": 1,
    "explanation": "Bun реализует распространённые встроенные модули Node, включая node:fs, поэтому код в стиле Node обычно запускается без изменений.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Вы заменяете `ts-node server.ts` в Node-проекте на Bun. Каков прямой эквивалент?",
    "options": [
      "bun build server.ts, затем node dist.js",
      "Всё ещё требуется bunx ts-node server.ts",
      "Сначала скомпилировать tsc, затем запустить JS через bun run",
      "bun run server.ts (или просто bun server.ts)"
    ],
    "correctIndex": 3,
    "explanation": "Bun запускает TypeScript напрямую, убирая шаг загрузчика ts-node/tsx.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Что производит `bun build ./cli.ts --compile --outfile mycli`?",
    "options": [
      "Автономный нативный исполняемый файл, содержащий вашу точку входа плюс копию рантайма Bun",
      "Zip-архив node_modules",
      "JavaScript-бандл, для запуска которого нужен установленный Bun",
      "Docker-образ"
    ],
    "correctIndex": 0,
    "explanation": "--compile встраивает рантайм, поэтому одиночный бинарник запускается без установленного Bun на целевой машине.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Код читает process.env.PORT ?? 3000 на платформе, которая внедряет PORT=8080. Какой порт фактически использует Bun.serve({fetch}), если вы не передаёте порт? ",
    "options": [
      "3000 всегда, Bun.serve игнорирует переменные окружения",
      "Он падает, потому что PORT не является числом, которое Bun распознаёт",
      "Примерно 8080: сам Bun.serve также учитывает $PORT, когда порт опущен",
      "0 (случайный), потому что PORT побеждает значения по умолчанию странным образом"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve читает $BUN_PORT/$PORT/$NODE_PORT для порта по умолчанию, что соответствует распространённому поведению PaaS.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "fetch-обработчик: return new Response(null, { status: 204 }) — какое тело получит клиент?",
    "options": [
      "Строку 'null'",
      "Пустое тело со статусом 204 No Content",
      "Bun бросает ошибку, потому что тело не может быть null",
      "204 преобразуется Bun.serve в 200"
    ],
    "correctIndex": 1,
    "explanation": "Null-тело при 204 — допустимое использование Fetch API для ответов без содержимого.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "db.query('SELECT ? AS v').get(7) возвращает какую форму?",
    "options": [
      "7 напрямую, без обёртки",
      "[{ v: 7 }], как .all()",
      "Promise<{v:7}>",
      "{ v: 7 } — один объект строки (или пустое значение в стиле null/undefined, когда строки не совпадают)"
    ],
    "correctIndex": 3,
    "explanation": ".get() возвращает один объект строки, ключи которого — имена колонок, для первой подходящей строки.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Что такое Bun.argv[0] при `bun run app.ts hello`?",
    "options": [
      "Путь/имя исполняемого файла Bun (argv[0] — бинарник рантайма, а не ваш скрипт)",
      "'app.ts'",
      "'hello'",
      "'run'"
    ],
    "correctIndex": 0,
    "explanation": "Как и в Node, argv[0] — это исполняемый файл; путь вашего скрипта — argv[1], а пользовательские аргументы следуют далее.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Почему старт Bun часто быстрее, чем Node, для малых скриптов?",
    "options": [
      "Bun навсегда предкомпилирует каждый скрипт на диске",
      "Bun полностью отключает JIT-движок",
      "Нативный бинарник на Zig с JavaScriptCore, быстрая транспиляция и отсутствие отдельного процесса загрузчика/инструментария для TS",
      "Bun запускает скрипты в браузерном движке"
    ],
    "correctIndex": 2,
    "explanation": "Архитектура Bun — одиночный нативный бинарник, JSC и транспиляция на лету — удерживает накладные расходы на холодный старт низкими.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Какой из этих глобальных API специфичен для Bun, а не стандартен для веба/Node?",
    "options": [
      "fetch()",
      "Bun.password.hash() для хэширования паролей",
      "TextEncoder",
      "setTimeout"
    ],
    "correctIndex": 1,
    "explanation": "Bun.password (хэширование bcrypt/argon2 и др.) — это встроенный API Bun без прямого стандартного эквивалента в Node/вебе.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Что делает Bun.main?",
    "options": [
      "Это функция для перезапуска главного потока",
      "Это содержимое главного package.json",
      "Это имя главной ветки в git",
      "Это разрешённый путь модуля-точки входа, который в данный момент выполняется"
    ],
    "correctIndex": 3,
    "explanation": "Bun.main повторяет import.meta.path для входного файла и удобен для поиска ресурсов относительно него.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Как Bun разрешает алиасы путей из tsconfig, такие как @/*, во время bun run?",
    "options": [
      "Он читает paths/baseUrl из tsconfig.json и разрешает их в рантайме",
      "Алиасы не работают; нужно сначала бандлить",
      "Поддерживаются только webpack-алиасы",
      "Алиасам нужен рантайм-плагин"
    ],
    "correctIndex": 0,
    "explanation": "Разрешение модулей Bun учитывает paths из tsconfig, поэтому импорты @/ работают без бандлера в типичных настройках.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Нужен ли Bun файл tsconfig.json для запуска файла .ts?",
    "options": [
      "Да, bun run завершается ошибкой без tsconfig.json",
      "Только для JSX-проектов он должен существовать и это строго проверяется",
      "Нет — предполагается разумная конфигурация по умолчанию; tsconfig.json используется, когда присутствует, для корректировки поведения",
      "tsconfig.json сначала нужно сгенерировать через bunx tsc --init"
    ],
    "correctIndex": 2,
    "explanation": "Bun запускает TS с настройками по умолчанию и по случаю подхватывает tsconfig.json ради paths/опций JSX.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Напарник говорит: «Bun умеет TypeScript, поэтому CI больше не нужен tsc». В чём подвох?",
    "options": [
      "Bun проверяет типы, но только по вторникам в CI",
      "Bun удаляет типы без их проверки, поэтому ошибки типов не провалят CI, если вы по-прежнему не запускаете tsc/bunx tsc --noEmit",
      "tsc нужен только для .tsx, Bun проверяет .ts",
      "Проверщик Bun игнорирует строгий режим по умолчанию только в CI"
    ],
    "correctIndex": 1,
    "explanation": "Транспиляция в рантайме — это не проверка типов; сохраняйте явный шаг tsc --noEmit ради гарантий.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Каково следствие транспиляции в стиле isolatedModules для транспилятора Bun?",
    "options": [
      "Bun загружает весь граф программы до запуска любого файла",
      "Все файлы после транспиляции имеют одну общую область видимости",
      "Экспорты только типов становятся рантайм-импортами ради безопасности",
      "Каждый файл транспиллируется независимо, без информации о типах всей программы, поэтому это быстро, но не позволяет делать межфайловые трюки с удалением типов"
    ],
    "correctIndex": 3,
    "explanation": "Пофайловая транспиляция — это компромисс, делающий Bun (и esbuild/SWC) быстрым: никакого межфайлового анализа.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Какие имена загрузчиков принимает Bun.Transpiler для TypeScript/JSX-входа?",
    "options": [
      "'ts' для TypeScript и 'tsx' для TypeScript с JSX (а также 'js'/'jsx')",
      "Только длинные имена 'typescript' и 'javascript'",
      "'node' и 'browser'",
      "Имена загрузчиков — расширения файлов вида '.ts' с точкой"
    ],
    "correctIndex": 0,
    "explanation": "Загрузчик выбирает, как разбирать исходник: ts удаляет типы, tsx также преобразует JSX.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Что меняет `target: 'bun'` в Bun.build по сравнению с браузерным значением по умолчанию?",
    "options": [
      "Транспиллирует в ES5 для старых браузеров",
      "Принудительно задаёт вывод CommonJS",
      "Разрешение модулей предпочитает условия Bun, глобальные Bun/встроенные bun:* сохраняются, а вывод помечается для рантайма Bun прагмой // @bun",
      "Удаляет весь код из node_modules"
    ],
    "correctIndex": 2,
    "explanation": "Target выбирает условия экспорта и предположения о рантайме; target 'bun' оптимизирует под запуск непосредственно в Bun.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Что включает разбиение кода (`splitting: true`) в Bun.build?",
    "options": [
      "Каждый импорт по умолчанию становится отдельным HTTP-запросом",
      "Общий код между точками входа выносится в chunk-файлы, загружаемые по требованию",
      "CSS разбивается по компонентам",
      "Объявления типов генерируются на каждый chunk"
    ],
    "correctIndex": 1,
    "explanation": "Splitting избегает дублирования общих модулей между бандлами точек входа, испуская общие chunks.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Какая опция внедряет константы времени сборки, такие как замены process.env.NODE_ENV?",
    "options": [
      "envReplace: ['NODE_ENV']",
      "globals: { NODE_ENV: 'production' }",
      "inject: { NODE_ENV: 'production' }",
      "define: { 'process.env.NODE_ENV': '\"production\"' }"
    ],
    "correctIndex": 3,
    "explanation": "define отображает идентификаторы/глобальные пути в сниппеты кода, встраиваемые на этапе бандлинга, что включает устранение мёртвого кода.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Какие варианты sourcemap предлагает Bun.build?",
    "options": [
      "'none' (по умолчанию), 'linked', 'external' и 'inline'",
      "Только 'inline'",
      "Только внешние файлы с именем .map.js",
      "Никаких — Bun не поддерживает sourcemaps"
    ],
    "correctIndex": 0,
    "explanation": "sourcemap управляет тем, испускаются ли и как .map-файлы рядом с бандлами для отладки.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Как заставить бандлер Bun встроить импорт .txt как строку?",
    "options": [
      "Импорт .txt всегда завершается ошибкой без плагина",
      "Используйте target:'bun', чтобы включить текстовые импорты",
      "Он делает это по умолчанию с text-загрузчиком; или настройте loader: { '.txt': 'text' }",
      "Сначала переименуйте файл в .json"
    ],
    "correctIndex": 2,
    "explanation": "Текстовые файлы встраиваются как строки text-загрузчиком по умолчанию в бандлируемом коде.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Что контролирует пара опций naming/publicPath у Bun.build?",
    "options": [
      "Имена HTTP-маршрутов в Bun.serve",
      "Имена выходных файлов (токены вида [name]-[hash].[ext]) и URL-префикс, добавляемый к ссылкам на ресурсы/chunks",
      "Именование npm-пакетов в bun.lock",
      "Шаблоны именования тестовых файлов"
    ],
    "correctIndex": 1,
    "explanation": "naming задаёт шаблоны имён генерируемых файлов; publicPath добавляет префикс к ссылкам на ресурсы/chunks, например указывая на CDN.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "К какому имени хоста по умолчанию привязывается Bun.serve?",
    "options": [
      "Только 127.0.0.1",
      "localhost, разрешаемое через DNS при каждом старте",
      "Имя хоста машины из os.hostname()",
      "0.0.0.0 (все IPv4-интерфейсы), если не задан hostname"
    ],
    "correctIndex": 3,
    "explanation": "По умолчанию Bun.serve слушает 0.0.0.0; задайте hostname: '127.0.0.1', чтобы ограничить только loopback.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Что контролирует опция idleTimeout у Bun.serve?",
    "options": [
      "Сколько секунд соединение может простаивать (ничего не отправляется/не принимается), прежде чем Bun его закроет; по умолчанию 10, 0 отключает",
      "Сколько fetch-обработчики могут выполняться суммарно, жёсткий предел",
      "TCP keep-alive только для исходящих вызовов fetch()",
      "Исключительно интервал ping WebSocket"
    ],
    "correctIndex": 0,
    "explanation": "idleTimeout защищает от зависших/медленных клиентов; долгоживущим потокам обычно нужно его увеличить или отключить на запрос.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Как обработчик Bun.serve может эффективно отдавать статический файл?",
    "options": [
      "Обязательно: прочитать файл как текст и вручную обернуть в Response",
      "Только через express.static middleware",
      "Вернуть Bun.file(path) как тело Response; Bun установит тип/длину содержимого и может использовать sendfile",
      "Редиректить на node:http-сервер для статических файлов"
    ],
    "correctIndex": 2,
    "explanation": "Возврат BunFile позволяет Bun стримить/отправлять файл с корректными заголовками, не загружая его как строку.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Что даёт server.url после старта Bun.serve?",
    "options": [
      "URL последнего полученного запроса",
      "Объект URL с базовым адресом сервера, например http://localhost:3000/",
      "Строку, которую нужно передавать в fetch() как единственный допустимый аргумент",
      "undefined, если порт не был задан явно"
    ],
    "correctIndex": 1,
    "explanation": "server.url отражает фактические привязанные протокол/хост/порт, включая случайный порт, выбранный при port: 0.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "В объекте routes у Bun.serve как выражаются обработчики для каждого метода?",
    "options": [
      "Только строки вида routes: { 'GET /api/posts': handler }",
      "Нужно использовать отдельный if (req.method) chain; routes не могут различаться по методу",
      "Маршруты по методам требуют, чтобы опция routes была массивом",
      "routes: { '/api/posts': { GET: handler, POST: handler } }"
    ],
    "correctIndex": 3,
    "explanation": "Карта routes поддерживает как обычные обработчики, так и объекты обработчиков по HTTP-методу.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Что делает wildcard-маршрут вида '/api/*' в routes у Bun.serve?",
    "options": [
      "Совпадает с любым путём под /api/, который не перехватили более ранние, более специфичные маршруты",
      "Совпадает только с буквальным путём '/api/*'",
      "Бросает ошибку при старте; wildcard-ам нужна роутерная библиотека",
      "Совпадает с каждым URL, включая другие префиксы"
    ],
    "correctIndex": 0,
    "explanation": "Wildcard-шаблоны дают запасной вариант catch-all внутри своего префикса после попыток более специфичных маршрутов.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Как задать пользовательский ответ на выброшенные ошибки в Bun.serve?",
    "options": [
      "Оборачивать каждый обработчик в try/catch — опции нет",
      "Только задать process.on('uncaughtException')",
      "Передать обработчик error(error) в опциях Bun.serve, возвращающий Response",
      "Ошибки нельзя настраивать; Bun всегда отправляет свою страницу по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "Опция error централизует ответы на ошибки, например логирование и возврат JSON 500.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Что происходит, если server.upgrade(req) вызывается на обычном HTTP-запросе, не WebSocket?",
    "options": [
      "Он всегда синхронно бросает ошибку",
      "Он возвращает false, и соединение не апгрейдится; ваш обработчик должен перейти к обычному Response",
      "Он всё равно апгрейдится с пустым сокетом",
      "Bun роняет воркер"
    ],
    "correctIndex": 1,
    "explanation": "upgrade() сообщает об успехе/неудаче своим логическим возвратом; проверяйте его, прежде чем считать, что сокет существует.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Что делает ws.subscribe(topic)?",
    "options": [
      "Подписывает сервер на сетевой фид",
      "Регистрирует топик в ОС",
      "Бросает ошибку, если вызван не только внутри open",
      "Добавляет этот сокет в группу топика, чтобы вызовы publish для этого топика его достигали"
    ],
    "correctIndex": 3,
    "explanation": "Подписки на топики — это механизм группировки pub/sub для рассылки Bun WebSocket.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Какие виды полезных нагрузок может принимать ws.send в Bun?",
    "options": [
      "Строки, Buffer-ы/TypedArray-ы, ArrayBuffer-ы и Blob-ы",
      "Только JSON-объекты с авто-строкификацией",
      "Только строки; для бинарных данных нужен второй API",
      "Функции, стримящие chunks"
    ],
    "correctIndex": 0,
    "explanation": "ws.send принимает текстовые или бинарные типы данных; объекты нужно сериализовать самостоятельно (например, JSON.stringify).",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Как Bun.write сравнивается с node:fs writeFile в типичном коде приложений?",
    "options": [
      "Идентичен по сигнатуре во всех случаях",
      "Bun.write не умеет писать строки",
      "Более высокоуровневый: принимает источники Blob/Response/BunFile, создаёт родительские директории, возвращает число записанных байт",
      "node:fs не существует в Bun, поэтому Bun.write — единственная опция"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write — эргономичный нативный писатель Bun; node:fs остаётся доступным для совместимого кода.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "На каком базовом веб-стандарте построен BunFile?",
    "options": [
      "Только на Node fs.ReadStream",
      "На Blob API — BunFile расширяет/использует семантику Blob, отсюда .text()/.arrayBuffer()/.stream()/.type/.size",
      "Только на File System Access API из браузеров",
      "Только на JSON-хранилище"
    ],
    "correctIndex": 1,
    "explanation": "BunFile — это Blob, имеющий файл-путь в основе, поэтому он встраивается в Response и тела fetch.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Что сообщает BunFile.size?",
    "options": [
      "Длину строки пути",
      "Количество строк в файле",
      "undefined, пока файл не прочитан",
      "Размер файла в байтах (из stat, без чтения содержимого)"
    ],
    "correctIndex": 3,
    "explanation": "size — это метаданные из файловой системы, доступные без загрузки содержимого.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Что делает db.query(sql).all() для защиты от SQL-инъекций, когда sql содержит плейсхолдеры '?'?",
    "options": [
      "Значения, переданные в .all(...), привязываются как параметры и никогда не вставляются в текст SQL",
      "Значения конкатенируются в строку, а затем Bun их заключает в кавычки",
      "Плейсхолдеры переписываются в строковые литералы до разбора",
      "'.all' проходит через санитайзер, экранирующий кавычки"
    ],
    "correctIndex": 0,
    "explanation": "Подготовленные операторы с привязанными параметрами — безопасный от инъекций паттерн в bun:sqlite.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Что делает опция `readonly` у new Database?",
    "options": [
      "Делает кэш в памяти доступным только для чтения",
      "Отключает WAL-режим",
      "Открывает базу данных только для чтения; записи будут бросать ошибку",
      "Создаёт файл при отсутствии, затем блокирует его"
    ],
    "correctIndex": 2,
    "explanation": "readonly: true полезно для реплик/инструментов, которые никогда не должны изменять файл базы данных.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Как выполнить многооператорную настройку схемы в bun:sqlite?",
    "options": [
      "db.query(...).all() неявно выполняет DDL",
      "db.exec('CREATE TABLE ...; CREATE INDEX ...') (или db.run для одиночных операторов)",
      "await db.migrate()` встроен",
      "На Database разрешён только один оператор за всё время"
    ],
    "correctIndex": 1,
    "explanation": "exec выполняет возможно многооператорный SQL, что удобно для миграций/инициализации схемы.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Зачем не коммитить .env-файлы с секретами в git?",
    "options": [
      "Bun отказывается запускаться, если .env закоммичен",
      ".env-файлы переопределяют CI-секреты, делая репозитории безопаснее",
      "Git по умолчанию шифрует .env только с Bun",
      "Секреты утекут ко всем, у кого есть доступ к репозиторию; Bun автоматически загружает .env, поэтому их легко случайно отправить"
    ],
    "correctIndex": 3,
    "explanation": "Коммитьте шаблоны .env.example с плейсхолдерами и держите реальные .env (и секреты) вне контроля версий.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Что предзагружается перед пользовательским кодом при запуске Bun, помимо .env?",
    "options": [
      "Необязательно скрипты, переданные через --preload/-r из CLI или поле preload в bunfig.toml",
      "Всё дерево node_modules",
      "Пакет dotenv автоматически",
      "Ничего никогда; preload — это функция Jest"
    ],
    "correctIndex": 0,
    "explanation": "--preload/setup-файлы (также настраиваются в bunfig.toml) выполняются перед точкой входа, обычно для настройки тестов или правок окружения.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Что делает `bun install --production`?",
    "options": [
      "Принудительно устанавливает production NODE_ENV в .env-файлах",
      "Устанавливает пакеты из продакшен-зеркала реестра",
      "Устанавливает только dependencies (пропускает devDependencies) — типично для продакшен-деплоев",
      "Падает, если в package.json есть devDependencies"
    ],
    "correctIndex": 2,
    "explanation": "--production обрезает dev-only пакеты из установки, облегчая образы CI/продакшена.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Почему Bun отказывается/падает при несоответствии lockfile с --frozen-lockfile в CI?",
    "options": [
      "Потому что обновление lockfile-ов в CI физически невозможно",
      "Чтобы гарантировать, что установленное дерево точно соответствует закоммиченному lockfile, а не дрейфует",
      "Frozen-режим отключает кэш",
      "Это функция безопасности только против вредоносных реестров"
    ],
    "correctIndex": 1,
    "explanation": "Воспроизводимые установки рано выявляют дрейф между package.json и lockfile в конвейерах.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Как установить пакет глобально с помощью пакетного менеджера Bun?",
    "options": [
      "bun install --global-all",
      "Единственный поддерживаемый способ — npm i -g",
      "bun link <package> устанавливает глобально",
      "bun add -g <package> (исполняемый файл попадает в глобальную bin-папку Bun)"
    ],
    "correctIndex": 3,
    "explanation": "-g устанавливает в глобальное место установки Bun, делая его бинарники доступными в PATH.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Что делает `bun update`?",
    "options": [
      "Обновляет зависимости в пределах диапазонов из package.json и переписывает lockfile",
      "Переписывает все диапазоны версий в package.json на latest",
      "Обновляет только сам Bun",
      "Удаляет node_modules и отказывается переустанавливать"
    ],
    "correctIndex": 0,
    "explanation": "bun update обновляет установленные версии согласно семвер-диапазонам и соответствующим образом обновляет lockfile.",
    "docUrl": "https://bun.sh/docs/pm/cli/update",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Какой хук жизненного цикла выполняется один раз перед всеми тестами в файле в bun:test?",
    "options": [
      "beforeEach",
      "setupSuite",
      "beforeAll",
      "preTest"
    ],
    "correctIndex": 2,
    "explanation": "beforeAll выполняется один раз для блока; beforeEach/afterEach оборачивают каждый тест, afterAll выполняется в конце.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Как утвердить, что async-функция отклоняется (rejects) в bun:test?",
    "options": [
      "expect(promise).fails вместо await",
      "await expect(promise).rejects.toThrow('...')",
      "Единственный поддерживаемый паттерн — try/catch (мэтчера нет)",
      ".rejects.toBeRejected() — специфичный для Bun мэтчер"
    ],
    "correctIndex": 1,
    "explanation": "Модификаторы в стиле Jest .rejects/.resolves работают с ожидаемыми промисами/утверждениями через await.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Что делает test.concurrent в bun:test?",
    "options": [
      "Запускает весь файл в отдельном процессе",
      "Проверяет, что тест синхронен",
      "Пропускает тест в CI",
      "Помечает тест для параллельного запуска с другими concurrent-тестами в том же файле"
    ],
    "correctIndex": 3,
    "explanation": "По умолчанию тесты в файле выполняются последовательно; test.concurrent включает параллельное выполнение для независимых async-тестов.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Что даёт spyOn(obj, 'method') из bun:test?",
    "options": [
      "Мок, оборачивающий obj.method, который записывает вызовы и по умолчанию вызывает оригинал",
      "Замену, которая всегда является no-op заглушкой",
      "Снапшот формы объекта",
      "Доступен только через глобальные Jest"
    ],
    "correctIndex": 0,
    "explanation": "spyOn оборачивает метод, записывает вызовы и вызывает оригинал, если только вы не зададите замену через mockImplementation.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Как обновляются снапшоты в bun:test?",
    "options": [
      "Вручную удалять папку __snapshots__ каждый раз (флага не существует)",
      "Снапшоты автоматически обновляются при каждом запуске",
      "Запустить bun test --update-snapshots (алиас -u), чтобы переписать сохранённые снапшоты",
      "Только задавать UPDATE_SNAPS=1"
    ],
    "correctIndex": 2,
    "explanation": "Флаг -u/--update-snapshots перегенерирует файлы снапшотов, чтобы проверенные изменения стали новой базовой линией.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Что даёт передача FFIType.fun в сигнатуре bun:ffi?",
    "options": [
      "Помечает функцию как устаревшую",
      "Объявляет аргумент или возврат в виде указателя на функцию (callback), например для C-колбэков, принимающих JS-функции",
      "Преобразует имя символа в нижний регистр",
      "Это сокращение только для строк типа 'function'"
    ],
    "correctIndex": 1,
    "explanation": "callback/FFIType.fun позволяет вызывать JS-функции из нативного кода во время вызова.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Как читать/писать сырую память вокруг FFI-указателя в Bun?",
    "options": [
      "Только через вызовы других C-функций; JS не может трогать указатели",
      "new SharedArrayBuffer автоматически оборачивает каждый указатель",
      "Только в отладочных сборках",
      "Помощниками вида ptr(), toArrayBuffer(ptr, byteOffset, length) и чтением C-строк через FFIType.cstring"
    ],
    "correctIndex": 3,
    "explanation": "bun:ffi предоставляет утилиты для указателей, но предпочитайте типизированные сигнатуры (i32/f64/cstring/ptr) ручному ковырянию в памяти.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Когда следует предпочитать bun:ffi написанию нативного аддона Node-API?",
    "options": [
      "Для быстрых/достаточно безопасных вызовов в существующие C-библиотеки без компиляции аддона и разбора .node-сборок под ABI каждой платформы",
      "Всегда, даже для сложных C++-объектов с состоянием",
      "FFI во всех случаях заменяет новые модули WebAssembly",
      "Нативные аддоны Bun вообще не может загрузить"
    ],
    "correctIndex": 0,
    "explanation": "dlopen + типизированные сигнатуры — лёгкий путь для C-библиотек; сложным жизненным циклам объектов может всё ещё понадобиться настоящий аддон.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Bun сообщает о совместимости с Node в основном через какой механизм для нативных аддонов?",
    "options": [
      "Bun запускает V8 для размещения Node-аддонов",
      "Аддоны должны быть транспиллированы в чистый JS",
      "Поддержка Node-API (N-API), поэтому многие готовые .node-аддоны загружаются в Bun",
      "Нативные аддоны полностью заблокированы"
    ],
    "correctIndex": 2,
    "explanation": "Bun реализует Node-API, поэтому ABI-стабильные предсборки часто работают без перекомпиляции.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Какой известный класс Node API неполон или частичен в Bun?",
    "options": [
      "fs.readFile и path.join не поддерживаются",
      "Менее распространённые углы, такие как части node:http2, некоторые детали inspector/worker_threads и редко используемые встроенные модули",
      "Отсутствуют все API node:",
      "Частичен только crypto; всё остальное — 100%"
    ],
    "correctIndex": 1,
    "explanation": "Bun документирует пробелы совместимости в нишевых API, при этом хорошо покрывая часто используемую поверхность.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Node-приложение использует express. Каков обычный путь миграции сервера на Bun?",
    "options": [
      "Express не может запускаться на Bun ни при каких обстоятельствах",
      "Обязательно заменить express на Bun.serve до того, как что-либо заработает",
      "Использовать bun:ffi для моста к express",
      "Сохранить express (node:http работает под Bun) или переписать обработчики как fetch-обработчики Bun.serve ради нативной производительности"
    ],
    "correctIndex": 3,
    "explanation": "Express обычно запускается на Bun благодаря совместимости с node:http; переход на Bun.serve — это оптимизация, а не предпосылка.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Какие флаги/задачи Node имеют прямые эквиваленты в Bun при миграции?",
    "options": [
      "--watch (замена nodemon), --env-file, bunfig.toml для конфигурации и bun test для Jest-подобных наборов",
      "Никакие; миграция требует переписывания всего инструментария",
      "Нужно сохранять nodemon и ts-node точно как есть",
      "Bun намеренно убирает watch-режим"
    ],
    "correctIndex": 0,
    "explanation": "Bun встраивает watch-режим, загрузку окружения и запуск тестов, чтобы убрать отдельные dev-инструменты.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Какое семейство официальных Docker-образов существует для Bun-приложений?",
    "options": [
      "Единственный способ — node:alpine с вручную скопированным Bun",
      "Образы bun/formal напрямую от Docker Inc.",
      "Образы oven/bun (например, oven/bun:1) на базе вариантов Debian/Alpine",
      "Официального образа Bun нет"
    ],
    "correctIndex": 2,
    "explanation": "oven/bun — опубликованный образ для запуска Bun в контейнерах, повторяющий инструментарий oven-sh.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "На PaaS, который внедряет $PORT, чего следует избегать в серверном коде с Bun.serve?",
    "options": [
      "Вообще читать process.env.PORT",
      "Безусловно жёстко задавать port: 3000; опускайте порт или читайте $PORT, чтобы использовался назначенный платформой порт",
      "Вообще использовать Bun.serve на PaaS",
      "Привязываться только к hostname 127.0.0.1"
    ],
    "correctIndex": 1,
    "explanation": "Маршрутизация PaaS ожидает ваше приложение на внедрённом $PORT; Bun.serve уже берёт порт по умолчанию из $PORT, когда порт опущен.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Что выведется? console.log(Bun.env === process.env)",
    "options": [
      "false — это отдельные копии",
      "false — Bun.env равен undefined",
      "Выбросится исключение, потому что оба нельзя прочитать",
      "true — Bun.env и process.env предоставляют в Bun один и тот же объект переменных"
    ],
    "correctIndex": 3,
    "explanation": "Они ссылаются на одно и то же окружение, поэтому сравнение по идентичности истинно.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Bun запускает этот .ts-файл без ошибки, а затем tsc --noEmit жалуется. Почему разница? const x: string = 42; console.log(x);",
    "options": [
      "Bun только удаляет типы; tsc на самом деле проверяет их и отмечает number-not-assignable-to-string",
      "Bun кэширует файл навсегда",
      "tsc и Bun расходятся, потому что Bun транспилирует в JS со строками",
      "Bun автоматически исправляет литерал на '42' во время выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Транспиляция — это не проверка типов: bun run выполняет код, tsc проверяет его.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Что меняет loader:'tsx' по сравнению с loader:'ts' в Bun.Transpiler?",
    "options": [
      "ts на самом деле включает JSX, а tsx отключает его",
      "loader влияет только на расширения .tsx-файлов на диске",
      "tsx также преобразует синтаксис JSX; ts трактует '<' как общий оператор и не ожидает JSX",
      "tsx проверяет типы, а ts — нет"
    ],
    "correctIndex": 2,
    "explanation": "Выбирайте tsx, когда исходный код содержит JSX, чтобы элементы преобразовывались в вызовы времени выполнения.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Bun.build({entrypoints:['./index.ts'], outdir:'./out', minify:true}) — что верно для out/index.js?",
    "options": [
      "Он содержит только неизменённый index.ts",
      "Это минимизированный бандл (сокращённые идентификаторы/пробелы), по-прежнему запускаемый в Bun или браузерах в зависимости от target",
      "Он зашифрован",
      "Для его выполнения требуется --compile"
    ],
    "correctIndex": 1,
    "explanation": "minify уменьшает размер вывода, сохраняя семантику.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "result = await Bun.build({entrypoints:['./missing.ts']}) — что происходит?",
    "options": [
      "Он молча записывает пустой бандл",
      "Он скачивает missing.ts",
      "Bun автоматически создаёт заглушку точки входа",
      "Bun.build отклоняет промис/возвращает сообщения об ошибке (result.success равен false), не записывая вывод"
    ],
    "correctIndex": 3,
    "explanation": "Ошибки сборки проявляются как логи/ошибки с информацией о файле и строке; проверяйте result.success/logs.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Обработчик: fetch(req){ return new Response(req.method); } — GET /anything возвращает тело:",
    "options": [
      "'GET'",
      "undefined",
      "404, потому что обязательны маршруты",
      "Строку 'fetch'"
    ],
    "correctIndex": 0,
    "explanation": "req.method — это HTTP-метод; любой маршрут попадает в этот резервный обработчик fetch.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "routes {'/users/:id': req=>new Response(req.params.id)} и запрос /users/abc/posts — что совпадает?",
    "options": [
      "Params.id становится 'abc/posts'",
      "/users/:id совпадает по префиксу и игнорирует остаток",
      "Нет совпадения с этим шаблоном (лишний сегмент), поэтому применяется резервный fetch или обработка 404",
      "Выбрасывается ошибка маршрутизации при запуске"
    ],
    "correctIndex": 2,
    "explanation": "Шаблон /users/:id содержит ровно два сегмента; для более длинных путей нужны подстановочный шаблон или другой шаблон.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "async fetch(req){ const body = await req.json(); return Response.json(body); } с POST {\"n\":5} возвращает:",
    "options": [
      "Поток сырого Request",
      "200 JSON {\"n\":5}, повторяющий распарсенное тело",
      "Результат req.json() без сериализации как текст",
      "Ошибку, потому что Response.json нужен статус"
    ],
    "correctIndex": 1,
    "explanation": "await разбирает поток; Response.json сериализует его обратно.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "open(ws){ ws.subscribe('room'); ws.send('hi'); } message(ws,msg){ ws.publish('room', msg); } — кто получает опубликованные сообщения?",
    "options": [
      "Только отправитель",
      "Никто; publish нужен server.publish",
      "Подписчики каждого топика",
      "Все сокеты, подписанные на 'room', включая этот, если применяется поведение publishToSelf, как задокументировано для ws.publish (отправитель включён, если подписан)"
    ],
    "correctIndex": 3,
    "explanation": "Публикация по топику рассылается подписанным сокетам; по документации ws.publish также отправляет самому себе, если он подписан (publishToSelf по умолчанию true).",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "server.upgrade(req) возвращает false. Что должен делать fetch дальше?",
    "options": [
      "Вернуть обычный Response (например, в стиле 400/426), а не считать, что сокет уже есть",
      "Всё равно вызвать ws.send",
      "Намеренно выбросить исключение, чтобы уронить обработчик",
      "Повторять upgrade в цикле"
    ],
    "correctIndex": 0,
    "explanation": "false означает, что запрос не является корректным запросом на обновление (неверные заголовки), поэтому отвечайте по HTTP обычным образом.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "await Bun.write('out.txt', Bun.file('in.txt')) что делает?",
    "options": [
      "Записывает буквальную строку пути 'in.txt'",
      "Удаляет in.txt после копирования",
      "Копирует содержимое in.txt в out.txt, не загружая его как строку в пользовательском коде",
      "Выбрасывает исключение; BunFile не может быть источником"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write принимает источник BunFile и потоково копирует его в назначение.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "const f = Bun.file('nope.txt'); console.log(typeof f.text) — что выведется и когда появится ошибка отсутствующего файла?",
    "options": [
      "Создание BunFile сразу выбрасывает исключение, поэтому ничего не выводится",
      "'function' — создание BunFile лениво; чтение через .text() и вызывает ошибку ENOENT",
      "'undefined', пока файл не существует",
      "Выводится 'object', а чтение возвращает содержимое 'nope.txt' из кэша"
    ],
    "correctIndex": 1,
    "explanation": "BunFile откладывает ввод-вывод; ошибки возникают при ожидаемом чтении, а не при создании.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "db.query('SELECT 1 AS one').get() возвращает:",
    "options": [
      "1 (голое число)",
      "[{ one: 1 }]",
      "undefined",
      "{ one: 1 }"
    ],
    "correctIndex": 3,
    "explanation": "Метод .get() возвращает один объект строки с ключами по алиасам столбцов.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "db.query('INSERT INTO t(name) VALUES (?)').run('Ada'), затем lastInsertRowid — чему он равен после первой вставки в пустую таблицу с автоприростом?",
    "options": [
      "Обычно 1 (первый rowid), доступен в результате run",
      "'Ada'",
      "Всегда undefined",
      "Новая строка UUID"
    ],
    "correctIndex": 0,
    "explanation": "Rowid в SQLite для первой строки начинаются с 1; метод .run предоставляет lastInsertRowid.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Небезопасный паттерн: db.query(`SELECT * FROM u WHERE id=${id}`).all() с id='1 OR 1=1' — итог?",
    "options": [
      "Bun автоматически экранирует шаблонные литералы",
      "SQLite отклоняет числа в позициях в стиле LIMIT",
      "Внедрённый SQL выполняется и может вернуть все строки — классическая SQL-инъекция; используйте заполнители ?",
      "Ничего не происходит; .all() выбрасывает исключение на интерполяции"
    ],
    "correctIndex": 2,
    "explanation": "SQL, собранный строками, подвержен инъекциям; безопасный API — привязанные параметры через ?.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Shell: API_URL=https://shell.example bun run app.ts; в .env есть API_URL=https://env.example. process.env.API_URL равен:",
    "options": [
      "https://env.example — выигрывает .env",
      "https://shell.example — существующее окружение выигрывает у .env",
      "Оба значения, объединённые запятой",
      "undefined, потому что дубли отбрасываются"
    ],
    "correctIndex": 1,
    "explanation": "Реальные переменные окружения имеют приоритет над значениями из файла .env.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Bun.env.MISSING ?? 'fallback' вычисляется в:",
    "options": [
      "undefined (?? для отсутствующего ключа выбрасывает исключение)",
      "Выбрасывает ReferenceError",
      "Строку 'undefined'",
      "'fallback'"
    ],
    "correctIndex": 3,
    "explanation": "Отсутствующие ключи окружения читаются как undefined, поэтому объединение с null ?? подставляет запасное значение.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Свежий клон содержит package.json + bun.lock, но нет node_modules. Команда для установки точно по lockfile:",
    "options": [
      "bun install --frozen-lockfile (или обычный bun install соблюдает lockfile)",
      "bun add . --frozen",
      "Только npm install --ignore-scripts",
      "bun update --lockfile-only"
    ],
    "correctIndex": 0,
    "explanation": "Режим frozen lockfile устанавливает зафиксированное дерево и завершается с ошибкой при расхождении — идеально для CI.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "bun add react@18 — что записывается и устанавливается?",
    "options": [
      "Последний react 19, спецификация @18 игнорируется",
      "react только в node_modules, package.json не изменяется",
      "react@^18 (диапазон) в dependencies, версия 18.x устанавливается по lockfile",
      "URL git-зависимости"
    ],
    "correctIndex": 2,
    "explanation": "Спецификаторы версий в bun add соблюдаются и записываются в package.json.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Плагин setup(build){ build.onLoad({filter:/\\.md$/}, async args => ({ contents: ..., loader:'text' })) } — эффект?",
    "options": [
      "Регистрирует HTTP-маршрут для .md-файлов",
      "Загрузка импортов .md запускает колбэк и использует возвращённые им contents/loader вместо обработки по умолчанию",
      "Автоматически устанавливает markdown-пакеты",
      "Плагины работают только под bun test"
    ],
    "correctIndex": 1,
    "explanation": "Хуки onLoad/onResolve перехватывают загрузку модулей в бандлере (и в системе плагинов времени выполнения), чтобы настраивать содержимое.",
    "docUrl": "https://bun.sh/docs/bundler/plugins",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Bun.serve({port:3000, fetch(){return new Response('x')}}), запущенный дважды на одной машине, — второй экземпляр?",
    "options": [
      "Молча выбирает 3001",
      "Оба через SO_REUSEPORT автоматически делят порт для HTTP",
      "Ядро случайно маршрутизирует между ними",
      "Вторая привязка завершается с ошибкой в стиле EADDRINUSE, потому что порт 3000 уже занят"
    ],
    "correctIndex": 3,
    "explanation": "Два сервера не могут привязаться к одному порту (без reuseport); ожидайте ошибку address-in-use.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "idleTimeout: 0 в Bun.serve означает:",
    "options": [
      "Простаивающие соединения никогда не получают тайм-аут от Bun (отключено)",
      "Соединения получают тайм-аут мгновенно",
      "Обработчики могут выполняться не более 0 секунд",
      "WebSocket отключены"
    ],
    "correctIndex": 0,
    "explanation": "0 полностью отключает тайм-аут простоя — осторожно используйте для SSE/долгоживущих потоков.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Что возвращают/как работает ожидание у `Bun.sleep(100)`?",
    "options": [
      "Блокирует поток синхронно на 100 мс",
      "Сразу возвращает число миллисекунд ожидания",
      "Промис, разрешающийся примерно через 100 мс (хелпер на основе setTimeout)",
      "undefined; используйте только setTimeout"
    ],
    "correctIndex": 2,
    "explanation": "Bun.sleep — это асинхронное удобство, возвращающее промис; ожидание отдаёт цикл событий.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Паттерн expect(async () => { throw new Error('boom'); }).toThrow() — правильный стиль Bun/Jest?",
    "options": [
      "expect(fn).toThrow() автоматически перехватывает асинхронные отклонения",
      "await expect(promise).rejects.toThrow('boom') — или expect(fn).toThrow только для синхронных выбросов",
      ".rejects работает без await в любом контексте",
      "Bun требует колбэки done для асинхронных ошибок"
    ],
    "correctIndex": 1,
    "explanation": "Для асинхронных сбоев нужен .rejects (с ожиданием); синхронный .toThrow не наблюдает отклонённый промис.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "beforeEach(() => { counter = 0; }) при test1, устанавливающем counter=5, — test2 видит counter:",
    "options": [
      "5 — состояние всегда протекает между тестами",
      "undefined, потому что хуки не запускаются в Bun",
      "Выбрасывает исключение, потому что переприсваивать внешний let запрещено",
      "0 — beforeEach сбрасывает состояние перед каждым тестом"
    ],
    "correctIndex": 3,
    "explanation": "Хуки запускаются вокруг каждого теста, изолируя подготовленное состояние.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "const fn = mock(() => 7); fn(); fn(); expect(fn).toHaveBeenCalledTimes(2) — результат?",
    "options": [
      "Пройдено — записано 2 вызова; а fn() возвращает 7",
      "Провалено — mock записывает не более 1 вызова",
      "Провалено — в bun:test нет матчера подсчёта вызовов",
      "Проходит только если fn асинхронна"
    ],
    "correctIndex": 0,
    "explanation": "Реализация mock() выполняется, и метаданные вызовов накапливаются для утверждений.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Тестовый файл math.test.ts с падающим expect приводит код выхода `bun test` к:",
    "options": [
      "0 всегда, если нет --bail",
      "Код выхода равен числу пройденных тестов",
      "Ненулевому (ошибка), пригодному для гейтинга в CI",
      "Bun печатает ошибку, но выходит с 0"
    ],
    "correctIndex": 2,
    "explanation": "Ошибки тестов приводят к ненулевому коду выхода процесса, поэтому CI падает.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "dlopen('./libm.so', { sqrt: { args:['f64'], returns:'f64' } }), затем lib.symbols.sqrt(9) для C sqrt:",
    "options": [
      "Строка '3'",
      "3 (число JS) при условии, что библиотека/символ существуют",
      "Промис Promise<number>",
      "undefined, потому что FFI загружается асинхронно"
    ],
    "correctIndex": 1,
    "explanation": "Типизированные вызовы FFI синхронны с преобразованием в число JS для f64.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Почему для непрозрачных C-дескрипторов передавать args:['ptr'] / returns:'ptr'?",
    "options": [
      "ptr означает, что значение — строка",
      "Аргументы ptr копируются в объекты кучи JS",
      "ptr только для колбэков",
      "Чтобы передавать/возвращать сырые указатели как числа JS (адреса), не заставляя Bun разыменовывать их"
    ],
    "correctIndex": 3,
    "explanation": "Непрозрачные дескрипторы ходят как адреса; типизированные числовые/строковые сигнатуры обрабатывают разыменование там, где объявлено.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Код: import { join } from 'node:path'; join('a','b') в Bun даёт:",
    "options": [
      "'a/b' в POSIX (правила разделителя платформы, как в Node)",
      "Выбрасывает исключение — node:path не реализован",
      "Всегда 'a\\b' в стиле Windows",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "node:path реализован с соблюдением соглашений платформы, как в Node.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Проект сейчас: nodemon --exec ts-node src/index.ts. Родной для Bun цикл замены — это:",
    "options": [
      "bun build --watch нужно сочетать с node",
      "Оставить nodemon; у Bun нет режима watch",
      "bun --watch src/index.ts (Bun запускает TS и следит за файлами)",
      "bun run --hot src/index.ts обязательно компилирует TS при каждой перезагрузке"
    ],
    "correctIndex": 2,
    "explanation": "bun --watch перезапускается при изменениях; --hot — это вариант dev-сервера/HMR для Bun.serve/fullstack-приложений.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Dockerfile: FROM oven/bun:1 / WORKDIR /app / COPY . . / RUN bun install --production / CMD ['bun','run','index.ts'] — назначение --production?",
    "options": [
      "Автоматически запускать с NODE_ENV=production",
      "Пропустить devDependencies при установке в образ",
      "Пропустить проверку lockfile",
      "Устанавливать только пакеты, чьи имена содержат prod"
    ],
    "correctIndex": 1,
    "explanation": "Production-установки отсекают dev-инструменты/зависимости из артефактов деплоя.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "bun build --compile --target=bun против обычного bun build — требование к среде выполнения вывода?",
    "options": [
      "Обычный бандл тоже автономно нативен",
      "Скомпилированный вывод только для браузеров",
      "Оба требуют node_modules во время выполнения",
      "Скомпилированный бинарь работает автономно без установленного Bun; обычный бандл всё равно требует JS-среду выполнения (Bun/браузер/node в зависимости от target)"
    ],
    "correctIndex": 3,
    "explanation": "--compile встраивает среду выполнения Bun + точку входа в один исполняемый файл.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "new Bun.Glob('src/**/*.ts').scan({cwd:'.'}) возвращает пути с разделителями — шаблон '**/' означает:",
    "options": [
      "Совпадает с файлами во вложенных каталогах на любой глубине (включая прямых потомков в семантике glob Bun для **/)",
      "Только буквальную папку с именем **",
      "Ровно два уровня каталогов",
      "Совпадает исключительно со скрытыми файлами"
    ],
    "correctIndex": 0,
    "explanation": "** пересекает границы каталогов в glob-шаблонах.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Два вызова Bun.hash('same-input') в одном процессе возвращают:",
    "options": [
      "Разные случайные числа при каждом вызове",
      "Промис при каждом вызове",
      "Одно и то же число — хэширование детерминировано для одинаковых алгоритма/входа",
      "Объекты, которые нужно сравнивать по ссылке"
    ],
    "correctIndex": 2,
    "explanation": "Хэш-функции чисты/детерминированы; случайность разрушила бы ключи кэша.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Worker публикует {n:5}; основной обработчик self.onmessage читает e.data.n — значение?",
    "options": [
      "undefined; postMessage отправляет только строки",
      "5 — полезно структурированно-клонируемые полезные нагрузки прибывают целыми",
      "Сам объект Worker",
      "Выбрасывает исключение, потому что объектам нужен JSON.stringify"
    ],
    "correctIndex": 1,
    "explanation": "postMessage использует структурированное клонирование для объектов, в отличие от send у WebSocket.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "new Response(Bun.file('big.bin')).body — это:",
    "options": [
      "Строка всего файла, всегда загружаемого в обработчик",
      "undefined; Response не могут потоково отдавать файлы",
      "Снова BunFile",
      "ReadableStream с содержимым файла (или null в зависимости от семантики тела для пустого), пригодный для потребления механизмом fetch"
    ],
    "correctIndex": 3,
    "explanation": "Тела Response — это веб-потоки; Bun может потоково отдавать файлы без ручной нарезки на чанки в пользовательском коде.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "const out = await $`git rev-parse --abbrev-ref HEAD`.text(); затем out — это:",
    "options": [
      "Строка имени текущей ветки (обрезанная), shell по умолчанию выбрасывает исключение при ненулевом коде выхода",
      "Число кода выхода",
      "Поток чанков stdout",
      "undefined — используйте только Bun.spawn"
    ],
    "correctIndex": 0,
    "explanation": "Хелперы shell в виде шаблонных тегов возвращают собранный вывод в запрошенной форме.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Поведение stdout по умолчанию у Bun.spawn(['echo','hi']) против Bun.$?",
    "options": [
      "spawn всегда печатает в терминал, как $",
      "Оба — одинаковые API",
      "spawn возвращает дескриптор процесса; важны значения stdio по умолчанию — stdout направляется в pipe только при настройке (['pipe','inherit','ignore'])",
      "spawn возвращает текстовую строку напрямую"
    ],
    "correctIndex": 2,
    "explanation": "Bun.spawn — это низкоуровневый API процессов; Bun.$ — это эргономичная shell-обёртка со сбором вывода.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "tsconfig paths {'@/*': ['./src/*']} и import x from '@/util' при запуске через bun run разрешается в:",
    "options": [
      "Завершается ошибкой; алиасам нужна сборка",
      "<project>/src/util(.ts/.js...) через разрешение с учётом tsconfig в Bun",
      "node_modules/@/util",
      "npm-пакет с именем '@/util'"
    ],
    "correctIndex": 1,
    "explanation": "Bun читает пути tsconfig при разрешении модулей для прямых запусков.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Импорт JSON-файла: import cfg from './cfg.json' с семантикой { type: 'json' } в среде выполнения Bun — cfg это:",
    "options": [
      "Строка с сырым текстом JSON всегда",
      "Дескриптор BunFile",
      "undefined, если загрузчик не настроен (импорт в среде выполнения работает)",
      "Распарсенный объект/значение JSON"
    ],
    "correctIndex": 3,
    "explanation": "Bun нативно импортирует JSON как распарсенные данные во время выполнения (бандлер встраивает аналогично).",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Shebang #!/usr/bin/env bun на исполняемом .ts-файле, запускаемом как ./app.ts, делает:",
    "options": [
      "Выполняет файл напрямую через Bun (транспилируя TS на лету)",
      "Всегда завершается ошибкой, потому что shebang должен быть node",
      "Требует chmod +x, который Bun автоматически забывает",
      "Запускается через V8 через прокладку env"
    ],
    "correctIndex": 0,
    "explanation": "env находит bun в PATH; затем Bun запускает точку входа на TS.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Обработчик возвращает Bun.file('./index.html') для '/' — браузер видит content-type:",
    "options": [
      "application/javascript",
      "application/octet-stream",
      "text/html (выводится из .html)",
      "404, потому что файлам нужен хелпер sendFile"
    ],
    "correctIndex": 2,
    "explanation": "BunFile.type из расширения определяет content-type у Response.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Разбор запроса: new URL(req.url).searchParams.get('q') для /s?q=bun возвращает:",
    "options": [
      "'?q=bun'",
      "'bun'",
      "undefined, потому что Bun отрезает строки запроса",
      "Объект {q:'bun'} напрямую"
    ],
    "correctIndex": 1,
    "explanation": "Стандартный URL API доступен в запросах Bun.serve.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "test.todo('later', () => {...}) в bun test сообщается как:",
    "options": [
      "Ошибка до реализации",
      "Пройден молча, как если бы утверждение выполнилось",
      "Полностью вырезается при компиляции до обнаружения",
      "Todo/пропущено — не запускается как жёсткое проходящее утверждение по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "test.todo помечает запланированные тесты, не выполняя их колбэк как требование.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "const stmt = db.query('SELECT * FROM t WHERE id=?'); stmt.get(1); stmt.get(2); — польза переиспользования?",
    "options": [
      "Подготовлено один раз, выполняется дважды с разными связанными значениями (переиспользование плана, безопасно от инъекций)",
      "Каждый get одинаково заново разбирает SQL с нуля",
      "Переиспользование невозможно; query() автоматически истекает",
      "Значения запоминаются из предыдущего вызова get, если опущены"
    ],
    "correctIndex": 0,
    "explanation": "db.query кэширует подготовленное выражение для повторного параметризованного выполнения.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "bun --env-file=.env.staging run app.ts, где в .env.staging SECRET=s1, а в shell SECRET не задан => process.env.SECRET:",
    "options": [
      "undefined; --env-file влияет только на сборку",
      "Выбрасывает исключение, потому что .env и --env-file фатально конфликтуют",
      "s1 — явно указанный env-файл загружается",
      "s1 только в production-сборках"
    ],
    "correctIndex": 2,
    "explanation": "--env-file добавляет этот файл в автоматически загружаемый набор окружения для запуска.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "import type { User } from './types.ts' в коде Bun — эффект во время выполнения?",
    "options": [
      "Импортирует класс времени выполнения User",
      "Никакого: импорты только-типов стираются, модулю не нужны экспорты времени выполнения для User",
      "Всегда загружает types.ts ради побочных эффектов",
      "Завершается ошибкой, если types.ts не экспортирует значение User"
    ],
    "correctIndex": 1,
    "explanation": "import type полностью вырезается при транспиляции.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Транспилятор с loader 'jsx' преобразует <div>hi</div> в:",
    "options": [
      "HTML-строку, автоматически записываемую в ./out",
      "Определение класса компонента React",
      "Ничего; JSX требует смонтированного React DOM",
      "Вызовы JSX времени выполнения (например, jsx()/_jsx()), создающие значение JS, в соответствии с настроенной средой выполнения JSX"
    ],
    "correctIndex": 3,
    "explanation": "Обработка JSX бандлером/транспилятором выдаёт вызовы создания элементов с использованием настроек automatic/classic среды выполнения.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "define {'process.env.NODE_ENV':'\"production\"'} + minify — ветки if(false) по NODE_ENV обычно:",
    "options": [
      "Вырезаются как мёртвый код из бандла (ветка известна как false во время сборки)",
      "Всегда сохраняются дословно",
      "Преобразуются в if времени выполнения по Bun.env",
      "Вызывают ошибку сборки"
    ],
    "correctIndex": 0,
    "explanation": "Подстановка define + minify включает удаление мёртвого кода для веток окружения.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Для чего используется bunfig.toml?",
    "options": [
      "Замена package.json только для зависимостей",
      "Формат lockfile",
      "Файл конфигурации проекта Bun (настройки по умолчанию install/test/run, такие как preload, registry, тайм-ауты), автоматически читаемый из корня проекта",
      "Таблицы маршрутизации сервера для Bun.serve"
    ],
    "correctIndex": 2,
    "explanation": "bunfig.toml централизует настройки CLI/инструментов Bun, которые иначе были бы флагами/env во многих местах.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Какой глобальный объект Bun помогает порождать и запускать shell-команды в виде шаблонного тега?",
    "options": [
      "Только строковый API Bun.exec()",
      "Bun.$ (тег shell-шаблона)",
      "Bun.runShell",
      "process.$"
    ],
    "correctIndex": 1,
    "explanation": "Запись $`-style Bun.$`cmd` даёт удобный shell (cwd/env/quiet/nothrow/text/json) поверх механизма Bun.spawn.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Для чего нужен Bun.file().stream()?",
    "options": [
      "Сжимать файл на диске",
      "Следить за изменениями файла",
      "Записывать файл обратно вызовами .stream()",
      "Потоково отдавать содержимое файла чанками (ReadableStream), а не загружать весь файл"
    ],
    "correctIndex": 3,
    "explanation": "Потоковое чтение подходит большим файлам/логам без буферизации всего в памяти.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Для чего оптимизирован Bun.hash.optimised по сравнению с криптографическими хэшами?",
    "options": [
      "Скорость для несекретных применений, таких как хэш-таблицы, ключи кэша и контрольные суммы, где риск коллизий управляется",
      "Хранение паролей вместо bcrypt",
      "Безопасное по умолчанию подписывание JWT",
      "Генерация случайных токенов"
    ],
    "correctIndex": 0,
    "explanation": "Быстрые некриптографические хэши жертвуют стойкостью к коллизиям ради скорости и не должны защищать пароли/токены.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Какой API Bun разбирает/создаёт URL и UUID стандартно-совместимыми способами?",
    "options": [
      "Существует только нестандартная функция Bun.uuid()",
      "В Bun нет поддержки UUID",
      "Стандартные веб-API (URL, crypto.randomUUID()) поддерживаются наряду с утилитами Bun",
      "URL только для браузера и отсутствует в Bun"
    ],
    "correctIndex": 2,
    "explanation": "Bun реализует современные веб-стандарты (URL, crypto.randomUUID, fetch, потоки), поэтому стандартный код работает.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Что даёт `bunx tsc --noEmit`, чего не даёт `bun run`?",
    "options": [
      "Сборку в dist/",
      "Настоящую проверку типов по всему проекту с использованием вашего tsconfig с ошибкой при ошибках типов",
      "Иную транспиляцию JSX",
      "Постоянную установку TypeScript как зависимости"
    ],
    "correctIndex": 1,
    "explanation": "Запускайте tsc (через bunx или devDependency) для проверки; bun run только удаляет типы.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Почему Bun может запускать .tsx, а браузер не может потреблять его напрямую?",
    "options": [
      "Браузеры блокируют расширения .tsx по закону о MIME",
      "Синтаксис TypeScript — валидный HTML script",
      "Bun автоматически переписывает отдаваемые .tsx-файлы на сервере для браузеров",
      "Браузеры запускают обычный JS; типы TS/JSX должны быть предварительно транспированы средой выполнения/бандлером Bun"
    ],
    "correctIndex": 3,
    "explanation": "Dev-серверы/бандлеры транспилируют TSX в JS до того, как браузер вообще его увидит.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Bun.Transpiler transformSync возвращает объект в форме:",
    "options": [
      "{ code, map? } — строка транспилированного исходника (и необязательная sourcemap в зависимости от опций)",
      "{ path, size } как stat файла",
      "Просто строку, никогда не объект",
      "Всегда Promise<code>"
    ],
    "correctIndex": 0,
    "explanation": "transformSync синхронен и возвращает code (плюс map, если запрошен).",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Почему Bun не нужны @swc/core или ts-node в типичном TS CLI-проекте?",
    "options": [
      "TS-файлы нативно выполняются движком браузера",
      "Bun скачивает SWC внутри при первом запуске",
      "Транспиляция TS/JSX встроена в загрузчик среды выполнения",
      "TypeScript компилируется заранее при установке"
    ],
    "correctIndex": 2,
    "explanation": "Встроенная транспиляция заменяет отдельные инструменты loader/register для запуска TS.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Когда Bun.build предпочтительнее простого запуска исходника через bun run?",
    "options": [
      "Никогда; сборка в Bun устарела",
      "Для браузерных бандлов, сплиттинга/минификации, externals, плагинов или поставки одного артефакта без TS-загрузчиков",
      "Только для проектов на Node.js",
      "Сборка автоматически проверяет типы, поэтому tsc можно выбросить"
    ],
    "correctIndex": 1,
    "explanation": "Запуск исходника удобен для разработки; сборка оформляет production-артефакты и цели.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Что означает entrypoints в Bun.build?",
    "options": [
      "Точки входа HTTP-маршрутов для Bun.serve",
      "Только npm bin точки входа",
      "Функции входа, вызываемые для каждого теста",
      "Входные файлы, с которых начинается сборка; по одной сборке (или набору сборок) на точку входа"
    ],
    "correctIndex": 3,
    "explanation": "Entrypoints запускают обход графа модулей для бандлера.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Что по умолчанию происходит с импортами CSS в бандле Bun?",
    "options": [
      "CSS собирается/извлекается в .css-вывод в outdir (с загрузчиками для ассетов)",
      "Импорты CSS выбрасывают исключение при браузерной цели",
      "CSS встраивается только как строки JS",
      "CSS нужно импортировать через Bun.file во время выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Бандлер Bun обрабатывает CSS вместе с JS для веб-целей.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Для чего нужен обработчик onResolve у плагина Bun?",
    "options": [
      "Обрабатывать HTTP-запросы",
      "Разрешать DNS для fetch()",
      "Настраивать/перехватывать разрешение спецификаторов модулей (возвращать решения path/namespace/external)",
      "Подписывать пакеты при bun install"
    ],
    "correctIndex": 2,
    "explanation": "onResolve решает, куда указывает импорт, прежде чем onLoad предоставит содержимое.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Чем Bun.serve отличается от node:http createServer?",
    "options": [
      "Bun.serve — только статический файловый сервер",
      "Обработчики в стиле Fetch (Request на входе, Response на выходе) вместо эмиттеров событий req/res",
      "node:http недоступен в Bun",
      "Обработчики Bun.serve получают тройки middleware (req,res,next)"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve говорит на Fetch API; серверы node:http в Bun тоже работают для совместимости/стеков middleware.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Что возвращает server.requestIP(req) в Bun.serve?",
    "options": [
      "Распарсенный объект заголовка API-ключа",
      "Строку DNS-хоста всегда",
      "undefined в Bun (Node использует req.socket.remoteAddress)",
      "Адрес сокета клиента {address, port} или null для закрытых/unix-сокетных запросов"
    ],
    "correctIndex": 3,
    "explanation": "Используйте requestIP для логирования/ограничения скорости по IP клиента без копания в сокетах.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Что такое pendingRequests на сервере Bun.serve?",
    "options": [
      "Число HTTP-запросов в обработке прямо сейчас",
      "Запросы, ожидающие в очереди потока worker",
      "Всего запросов с запуска",
      "Только WebSocket, ожидающие upgrade"
    ],
    "correctIndex": 0,
    "explanation": "pendingRequests (и pendingWebSockets) предоставляют метрики живой нагрузки для health-эндпоинтов.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Чем статические маршруты в routes у Bun.serve отличаются от обработчиков?",
    "options": [
      "Статическим маршрутам всё равно нужны функции fetch(req)",
      "Строки автоматически трактуются как пути файлов",
      "Статические ответы/файлы (Response, BunFile, строка) совпадают без запуска функции на запрос",
      "Статическое означает, что Bun кэширует навсегда"
    ],
    "correctIndex": 2,
    "explanation": "Значения routes могут быть предсобранными Response/BunFile/HTML-импортами с нулевыми затратами функции на запрос.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Что должен вернуть обработчик fetch, если хочет, чтобы Bun в собранном режиме отдавал импорт HTML-файла?",
    "options": [
      "Обязательно вручную обёрнутую строку HTML из fs.readFileSync",
      "Импортированное значение HTML-бандла из routes/fetch у Bun.serve, разрешаемое обработкой HTML-импортов в Bun",
      "Редирект на статический сервер",
      "Ничего; HTML-импорты выполняются только на сервере"
    ],
    "correctIndex": 1,
    "explanation": "HTML-импорты связывают ассеты бандлера с routes у Bun.serve для fullstack-приложений.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Что нужно учитывать про максимальный размер полезной нагрузки WebSocket по умолчанию в обработчиках Bun?",
    "options": [
      "Полезные нагрузки безлимитны по дизайну без опции",
      "Сообщения всегда ограничены 1 КБ",
      "Бинарные сообщения не могут превышать лимиты текста, отличающиеся недокументированно",
      "Обработчики могут задать maxPayloadLength; большие кадры сверх лимитов/обратного давления — задокументированное ограждение к настройке"
    ],
    "correctIndex": 3,
    "explanation": "Bun предоставляет настройки maxPayloadLength/обратного давления; не считайте размеры сообщений неограниченными в production.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "К чему относится обработчик websocket drain?",
    "options": [
      "Управление потоком: вызывается, когда сокет, ранее под обратным давлением, снова может принимать отправки",
      "Закрытие простаивающих сокетов",
      "Очистка списков подписчиков при завершении",
      "Только дренаж HTTP-ответов"
    ],
    "correctIndex": 0,
    "explanation": "Обратное давление отправки (ws.send возвращает статус) снимается колбэками drain в broadcast с управлением потоком.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Когда node:fs предпочтительнее Bun.file/Bun.write в коде Bun?",
    "options": [
      "Никогда; fs выбрасывает исключение в Bun",
      "Bun.file не может читать текстовые файлы",
      "Для API, которых нет у BunFile (вотчеры, подробные операции с fd), или для общего кода/внутренностей библиотек, нацеленных на Node",
      "Только в браузерных целях бандлера"
    ],
    "correctIndex": 2,
    "explanation": "Свободно смешивайте: API Bun для кода приложения, node:fs там, где нужна его поверхность (watch, потоки, chmod...), или где код изоморфен.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Чего достигает передача BunFile в fetch() в качестве тела?",
    "options": [
      "Сначала читает его в строку JS в пользовательском коде",
      "Загружает/потоково отдаёт файл как тело запроса с его MIME-типом",
      "Автоматически прикрепляет его как multipart-поле (это не так)",
      "Завершается ошибкой; тела fetch принимают только строки"
    ],
    "correctIndex": 1,
    "explanation": "Тела Blob/BunFile эффективно потоково отдаются в fetch.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Bun.write(here, response), где response — это fetch Response, — пишет/использует?",
    "options": [
      "Пишет текст только заголовков ответа",
      "Выбрасывает исключение; Response не является валидным источником",
      "Сохраняет объект Response, сериализованный в JSON",
      "Записывает байты тела ответа в here (обычно для загрузок/кэшей), разрешаясь числом записанных байтов"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write принимает источники Response, делая загрузку-на-диск однострочниками.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Что означает открытие bun:sqlite с ':memory:' для нескольких экземпляров Database?",
    "options": [
      "Каждый экземпляр получает свою отдельную базу в памяти",
      "Все экземпляры делят одну глобальную базу в памяти",
      "Они автоматически делят данные через файлы в /tmp",
      "Второй экземпляр выбрасывает исключение"
    ],
    "correctIndex": 0,
    "explanation": "Базы в памяти привязаны к соединению; для общих фикстур нужен временный файл или одно соединение.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Что даёт stmt.values() по сравнению с .all()?",
    "options": [
      "Значения с заменёнными SQL-заполнителями",
      "Только первый столбец",
      "Сырые массивы значений столбцов по строкам вместо объектов с ключами по именам столбцов",
      "Промис строк"
    ],
    "correctIndex": 2,
    "explanation": "values() — это кортежная форма с меньшими затратами; all() отображает строки в объекты.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Столбцы BLOB в bun:sqlite возвращаются как какой тип JS?",
    "options": [
      "Автоматически строки Base64",
      "Значения Uint8Array (типизированный массив), которые можно далее передать в Response/Bun.write",
      "Всегда ArrayBuffer (не представления)",
      "Исключительно Node Buffer"
    ],
    "correctIndex": 1,
    "explanation": "Бинарные данные проявляются как Uint8Array; явно преобразуйте, если нужны base64/ArrayBuffer.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Какие env-файлы загружаются при NODE_ENV=test (например, в контексте bun test)?",
    "options": [
      "Только .env.test, общие файлы полностью пропускаются",
      "Во время тестов по дизайну не загружается ни один env-файл",
      "Вместо этого загружается .env.production",
      ".env, .env.local и .env.test входят в загружаемый набор по правилам загрузки Bun на основе NODE_ENV"
    ],
    "correctIndex": 3,
    "explanation": "Загрузка выполняется слоями по NODE_ENV, при этом .env.local по документации всегда включён; переопределения, специфичные для test, выигрывают.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Какое эквивалентное dotenv поведение встроено в Bun, которого по умолчанию нет в Node (до node с --env-file)?",
    "options": [
      "Автоматическая загрузка .env при bun run без импорта пакета dotenv или вызова config()",
      "В Node вообще нет переменных окружения",
      "Bun изобретает process.env (в Node его нет)",
      "Bun загружает .env только в production"
    ],
    "correctIndex": 0,
    "explanation": "Bun автоматически загружает слоистые .env-файлы — удобство миграции, которое пользователи Node заменяют dotenv/--env-file.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Какие файлы, кроме package.json, консультирует `bun install` для точных версий?",
    "options": [
      "Только последние метаданные реестра",
      ".env-файлы с версиями",
      "Lockfile (bun.lock/bun.lockb legacy), когда присутствует",
      "node_modules/.package-lock.json"
    ],
    "correctIndex": 2,
    "explanation": "Lockfile фиксируют разрешённое дерево, чтобы установки воспроизводились на разных машинах/в CI.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "bun add <git-url-or-github-spec> устанавливает зависимость какого вида?",
    "options": [
      "npm-пакет с этим буквальным именем из реестра",
      "Git/GitHub-зависимость, разрешённую до коммита и записанную в package.json/lockfile",
      "Ничего; git-спецификации отклоняются Bun",
      "Только глобальный бинарь"
    ],
    "correctIndex": 1,
    "explanation": "Bun поддерживает спецификации реестра, версий/тегов, file:, link: и git-стиля, как npm.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "От чего защищает `bun install --ignore-scripts`?",
    "options": [
      "Обновлений lockfile",
      "Ошибок типов в вашем коде",
      "Отравления кэша путём пропуска тарболлов",
      "Выполнения скриптов жизненного цикла (preinstall/install/postinstall) в зависимостях во время установки"
    ],
    "correctIndex": 3,
    "explanation": "Игнорирование скриптов полезно для герметичных/изолированных установок недоверенных деревьев.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Как bun test обрабатывает отчётность --coverage?",
    "options": [
      "bun test --coverage выдаёт текстовый (и необязательно lcov) отчёт о покрытии; это инструментация среды выполнения, а не tsc",
      "Для покрытия всегда отдельно нужен Istanbul",
      "Покрытие работает только в режиме watch",
      "--coverage проверяет типы файлов"
    ],
    "correctIndex": 0,
    "explanation": "Встроенный --coverage сообщает о покрытии строк/функций репортерами вроде text/lcov.",
    "docUrl": "https://bun.sh/docs/test",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Что делает группировка в блоке describe в bun:test?",
    "options": [
      "Автоматически запускает тесты блока параллельно",
      "Пропускает тесты, когда имя набора совпадает с фильтром",
      "Организует тесты под именованным набором, ограничивая хуки (beforeEach и т. д.) вложенными тестами",
      "Создаёт отдельный процесс на каждый describe"
    ],
    "correctIndex": 2,
    "explanation": "describe — это организация/ограничение области, а не изоляция или параллелизм сам по себе.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Для чего используется mock.module в bun:test?",
    "options": [
      "Только мокирование HTTP-ответов",
      "Замена экспортов модуля для впоследствии загружаемого кода в тестах (мокирование модулей)",
      "Создание мок-баз данных",
      "Удаление node_modules во время тестов"
    ],
    "correctIndex": 1,
    "explanation": "mock.module перехватывает разрешение модулей в тестовом процессе, чтобы заглушать зависимости.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Чем помогает toArrayBuffer(ptr, offset, byteLength) в bun:ffi?",
    "options": [
      "Автоматически преобразовывать строки JS в строки C",
      "Выделять разделяемые библиотеки",
      "Регистрировать колбэки",
      "Создавать представление JS ArrayBuffer поверх родной памяти по указателю/смещению, чтобы JS мог читать/писать байты"
    ],
    "correctIndex": 3,
    "explanation": "Ручной доступ к памяти возможен, но для обычных вызовов предпочтительны типизированные сигнатуры.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Пересекают ли вызовы bun:ffi границу потока/async автоматически?",
    "options": [
      "Нет — вызовы синхронны в вызывающем потоке; долгие родные вызовы блокируют его",
      "Каждый вызов автоматически порождает worker",
      "Вызовы FFI ставятся в очередь в цикл событий",
      "Им требуется родитель Worker"
    ],
    "correctIndex": 0,
    "explanation": "Родные вызовы выполняются инлайн; держите их короткими или тщательно выносите работу/поток.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Как Bun обрабатывает `require()` ES-модуля в смешанных кодовых базах?",
    "options": [
      "require ESM в Bun всегда выбрасывает ERR_REQUIRE_ESM",
      "Работает только ESM .js при type:module, больше ничего",
      "Взаимодействие require в CommonJS и import в ESM в целом работает, включая require многих ESM-пакетов из CJS и наоборот",
      "Bun заставляет конвертировать все файлы в TS"
    ],
    "correctIndex": 2,
    "explanation": "Загрузчик Bun снисходителен между системами модулей по сравнению с историческими ограничениями Node — проверяйте критичные края.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Что подразумевает introspection в стиле process.report / process.cpuUsage?",
    "options": [
      "Объект process отсутствует в Bun",
      "Большая часть глобального process реализована для наблюдаемости/совместимости с инструментами, некоторые поля частичны",
      "Существует только process.env",
      "Все API process — точные клоны Node"
    ],
    "correctIndex": 1,
    "explanation": "process в целом совместим; экзотические поля/методы могут отличаться — проверяйте критичные для библиотек использования.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Использование node:http createServer в Bun — ожидания по производительности?",
    "options": [
      "node:http быстрее Bun.serve в Bun",
      "Оба — идентичные реализации",
      "node:http по умолчанию выбрасывает исключение в Bun",
      "Работает через слой совместимости; обработчики fetch у Bun.serve — это нативный быстрый путь"
    ],
    "correctIndex": 3,
    "explanation": "Пути совместимости работают, но нативный Bun.serve оптимизирован под среду выполнения Bun.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Миграция тестового набора Jest на bun:test — главный рычаг совместимости?",
    "options": [
      "bun:test повторяет API test/expect/mock и глобальные объекты Jest, поэтому многие наборы работают при смене импортов/минимальных правках",
      "Переписать каждое утверждение под API-гейты, специфичные для Bun",
      "Jest нельзя заменить; запускать оба навсегда",
      "Bun test внутренне вызывает Jest"
    ],
    "correctIndex": 0,
    "explanation": "Jest-совместимая поверхность API (плюс возможности в стиле node:test в новых настройках) упрощает миграцию; пробелы snapshot/mock могут потребовать внимания.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Миграция шага сборки Webpack/esbuild на Bun — эквивалент?",
    "options": [
      "Конфигурация Webpack нативно читается Bun.build без изменений",
      "Bun не может собирать браузерные приложения",
      "Заменить на bun build / Bun.build, сохраняя плагины через API плагинов Bun, где нужно",
      "Использовать tsc для сборки браузерного кода"
    ],
    "correctIndex": 2,
    "explanation": "Bun.build покрывает entrypoints/targets/minify/splitting/plugins, хотя webpack-специфичным загрузчикам нужны эквиваленты.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Замена nodemon в dev-воркфлоу Bun — это:",
    "options": [
      "Ничего; ручные перезапуски по циклу",
      "bun --watch run <entry/script> (встроенное отслеживание файлов/перезапуск)",
      "Bun.serve --hot для каждого CLI-скрипта",
      "nodemon всё равно нужен для TS"
    ],
    "correctIndex": 1,
    "explanation": "Режим watch встроен в команды run/test/build.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Для деплоя небольшого HTTP API какова история Bun с одним бинарём?",
    "options": [
      "Нужно всегда поставлять node_modules + бинарь Bun отдельно",
      "Один бинарь работает только на macOS",
      "Скомпилированные бинари интерпретируют исходник при запуске с диска",
      "bun build --compile создаёт один исполняемый файл (со встроенной средой выполнения), запускаемый без установки Bun/Node на цели"
    ],
    "correctIndex": 3,
    "explanation": "--compile — главный упроститель деплоя для исполняемых CLI/API.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Какие actions/команды обычно используют воспроизводимые CI-установки в GitHub Actions с Bun?",
    "options": [
      "oven-sh/setup-bun для установки Bun, затем bun install --frozen-lockfile, затем шаги bun test/run build",
      "actions/setup-node с npm ci обязателен для проектов Bun",
      "Bun устанавливается только через npm-пакет",
      "CI не может использовать lockfile с Bun"
    ],
    "correctIndex": 0,
    "explanation": "setup-bun + frozen-установка — стандартный паттерн пайплайна.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "При graceful-деплое за балансировщиком поведение Bun.serve server.stop() по умолчанию — это:",
    "options": [
      "Всегда немедленно уничтожать все сокеты",
      "Бесконечно ждать, пока WebSocket закроются сами",
      "Прекратить принимать новые соединения, закрыть простаивающие keep-alive, дать выполняющимся запросам завершиться (не мгновенное убийство)",
      "Требует SIGKILL процессу, чтобы подействовать"
    ],
    "correctIndex": 2,
    "explanation": "Семантика graceful-stop важна для rolling-деплоев без простоя; существует принудительный вариант.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "deployment",
      "http-server"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Каковы три выбора stdio для потоков Bun.spawn?",
    "options": [
      "Когда-либо разрешён только 'pipe'",
      "'pipe', 'inherit' и 'ignore' на каждый fd stdout/stderr/stdin",
      "Перечисления 'file', 'socket', 'stream'",
      "stdio нельзя настроить"
    ],
    "correctIndex": 1,
    "explanation": "Настраивайте, как stdio дочернего процесса подключается: захват (pipe), общий терминал (inherit) или отброс (ignore).",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Для чего Worker в Bun вместо async/await в главном потоке?",
    "options": [
      "Заменять промисы для сетевых вызовов",
      "Запускать второй HTTP-сервер на worker (обязательно)",
      "Worker делят кучу JS с главным потоком",
      "CPU-нагруженная/долгая работа вне главного потока; async обрабатывает ожидание ввода-вывода без потока"
    ],
    "correctIndex": 3,
    "explanation": "Потоки распараллеливают CPU-работу; async в цикле событий достаточен для задач, ограниченных вводом-выводом.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Glob-шаблон 'src/*.{ts,tsx}' демонстрирует:",
    "options": [
      "Раскрытие фигурных скобок с совпадением любого расширения в одном шаблоне",
      "Группы захвата regex, сохраняемые в params",
      "Только .ts-файлы, потому что запятая означает ошибку альтернации",
      "Расширение shell операционной системой до того, как Bun его увидит"
    ],
    "correctIndex": 0,
    "explanation": "Bun.Glob поддерживает *, **, ? и альтернацию в фигурных скобках, как micromatch-стильные шаблоны.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Bun разрешает относительные импорты без расширения вроде './util', пробуя:",
    "options": [
      "Завершение ошибкой; расширения в Bun обязательны",
      "Только .js-файлы",
      "Известные расширения (.ts/.tsx/.js/.jsx/.json и т. д.) и index-файлы каталогов, как Node/бандлеры",
      "Сначала корень файловой системы"
    ],
    "correctIndex": 2,
    "explanation": "Импорты без расширения работают благодаря зондированию резолвером Bun поддерживаемых расширений/index-файлов.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Что делает Bun.gc(force?)",
    "options": [
      "Сразу освобождает конкретный объект, как C free()",
      "Запрашивает сборку мусора кучи JavaScript (необязательно форсируя сбор) — подсказку движку, а не ручной free()",
      "Уплотняет node_modules",
      "Перезапускает среду выполнения Bun в процессе"
    ],
    "correctIndex": 1,
    "explanation": "Bun.gc просит JavaScriptCore собрать мусор; детерминированного ручного освобождения памяти из JS нет.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Что выведется? console.log(Bun.main.endsWith('app.ts')), когда файл точки входа — app.ts",
    "options": [
      "false — Bun.main это функция",
      "Выбрасывает исключение, потому что Bun.main равен undefined в модулях",
      "false — main всегда 'index.js'",
      "true — Bun.main это путь точки входа"
    ],
    "correctIndex": 3,
    "explanation": "Bun.main разрешается в путь файла главного модуля.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "const { file } = Bun; await file('x.txt').text() — почему деструктуризация работает/сохраняет поведение?",
    "options": [
      "API Bun спроектированы так, чтобы работать без привязки к объекту пространства имён Bun",
      "Деструктуризация выбрасывает исключение; Bun.* нужно вызывать с квалификатором",
      "Она привязывает this к globalThis, что ломает file()",
      "Работает только в strict mode"
    ],
    "correctIndex": 0,
    "explanation": "Функции пространства имён Bun не зависят от динамического this, поэтому деструктуризация здесь безопасна.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Файл: export const f = (n:number) => n+1; console.log(f(1)) при bun run печатает:",
    "options": [
      "'number1' (типы протекают в вывод)",
      "Ошибка компиляции TS7006 implicit any (при строгом tsc)",
      "2",
      "undefined, потому что удаление параметров стрелочной функции ломает вызовы"
    ],
    "correctIndex": 2,
    "explanation": "Типы удаляются чисто; JS времени выполнения вычисляет 2.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "enum Animal { Dog } в .ts-файле в Bun — итог во время выполнения?",
    "options": [
      "Перечисления стираются, оставляя Animal всегда undefined",
      "Транспилятор Bun обрабатывает перечисления TS, выдавая объект времени выполнения (перечисления — не чисто типовой синтаксис)",
      "Bun отклоняет перечисления; используйте только строковые объединения",
      "Перечисления становятся классами"
    ],
    "correctIndex": 1,
    "explanation": "В отличие от интерфейсов, у перечислений есть выдача во время выполнения, и Bun поддерживает это преобразование.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "new Bun.Transpiler({loader:'ts'}).transformSync('let x: string = `a`;').code содержит:",
    "options": [
      "let x: string = `a`; без изменений",
      "var x = 'a'; всегда понижено до ES5",
      "Выбрасывает исключение, потому что шаблонам нужен loader js",
      "let x = `a`; (аннотация исчезла, шаблон цел)"
    ],
    "correctIndex": 3,
    "explanation": "Удаляется только аннотация типа.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Bun.build({entrypoints:['./in.ts'], outdir:'./out', target:'node'}) вывод точки входа начинается с прагмы?",
    "options": [
      "Нет прагмы // @bun (она помечает target bun); target node отдаёт приоритет условиям экспорта node",
      "Всегда // @bun независимо от target",
      "Прагма // @deno",
      "Прагма — это shebang #!/usr/bin/env node, вставляемый автоматически"
    ],
    "correctIndex": 0,
    "explanation": "Выводы с target bun несут // @bun, чтобы среда выполнения пропускала повторную транспиляцию; target-ы node/browser отличаются.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "external:['*'] при import _ from 'lodash' — выходной бандл:",
    "options": [
      "Собирает только lodash",
      "Завершает сборку ошибкой, потому что * недопустим",
      "Оставляет import _ from 'lodash' внешним во время выполнения вместо сборки lodash",
      "Заменяет lodash заглушкой"
    ],
    "correctIndex": 2,
    "explanation": "Wildcard external делает (почти) все импорты пакетов разрешаемыми во время выполнения.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "minify:{identifiers:true, whitespace:false, syntax:false} минифицирует только:",
    "options": [
      "Всё (как minify:true)",
      "Имена идентификаторов (переименование локальных), сохраняя выборы whitespace/syntax",
      "Ничего; гранулярный объект отключает minify",
      "Только пробелы"
    ],
    "correctIndex": 1,
    "explanation": "Гранулярные опции minify независимо переключают каждое преобразование.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "import txt from './note.txt'; console.log(txt) в бандле Bun, note.txt='hello', печатает собранное значение:",
    "options": [
      "Объект BunFile во время выполнения в браузерном бандле",
      "undefined",
      "Путь './note.txt'",
      "hello (текстовый загрузчик встраивает содержимое файла как строку)"
    ],
    "correctIndex": 3,
    "explanation": "Загрузчик текста по умолчанию встраивает содержимое .txt.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "splitting:true, entry-a и entry-b оба импортируют shared.ts — вывод включает:",
    "options": [
      "entry-a, entry-b, плюс общий файл-чанк с общим кодом",
      "shared.ts, продублированный дословно в обеих точках входа",
      "Никакого чанка; splitting делит только CSS",
      "Ошибку, потому что splitting нужен HTML"
    ],
    "correctIndex": 0,
    "explanation": "Общие модули выносятся в чанки, чтобы избежать дублирования.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Bun.serve({fetch(req){ return new Response(Bun.file('./missing.txt')); }}) для / — клиент получает:",
    "options": [
      "200 с пустым телом всегда",
      "Буквальную строку пути './missing.txt' как тело",
      "Ответ в стиле 404/ошибку, когда Bun пытается отправить отсутствующий файл (BunFile по отсутствующему пути завершается ошибкой при отправке)",
      "Падение сервера при запуске из-за отсутствующего файла при создании serve"
    ],
    "correctIndex": 2,
    "explanation": "BunFile ленив; ошибки отсутствующего файла проявляются, когда производится ответ.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "routes {'/': new Response('home')} плюс резервный fetch — GET /other попадает в:",
    "options": [
      "Снова 'home'",
      "Резервный обработчик fetch (маршруты проверяются первыми, несовпавшие проходят дальше)",
      "Автоматический выброс 404",
      "Bun.serve отказывается запускаться без маршрута catch-all"
    ],
    "correctIndex": 1,
    "explanation": "Точные/статические маршруты совпадают первыми; оставшиеся запросы уходят в fetch.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "routes {'/api/*': Response.json({message:'Not found'},{status:404})} GET /api/nope возвращает:",
    "options": [
      "200 текст 'Not found'",
      "Нужно прочитать req.params['*'] в обработчике, иначе ошибка",
      "Совпадает только с самим /api/",
      "404 JSON {\"message\":\"Not found\"}"
    ],
    "correctIndex": 3,
    "explanation": "Wildcard-маршрут — готовый JSON-запасной вариант (сопоставление по шаблону поддерева /api/).",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Карта методов {'/items':{GET:()=>new Response('list'), POST:async req=>Response.json(await req.json(),{status:201})}} POST /items {\"a\":1} =>",
    "options": [
      "201 JSON {\"a\":1}",
      "405, потому что объект обработчика POST не поддерживается",
      "200 текст 'list' для всех методов",
      "req.json() возвращает строку, отражённую как текст"
    ],
    "correctIndex": 0,
    "explanation": "Обработчики по методам диспетчеризуются по методу запроса; выполняется ветка POST.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Клиент new WebSocket('ws://localhost:3000/chat') против upgraded-сокета Bun.serve, эхом отвечающего в message(ws,msg){ws.send(msg)} — отправка 'ping' даёт:",
    "options": [
      "Сервер должен использовать server.publish, чтобы ответить отправителю",
      "Клиент получает, только если подписался на топик",
      "Клиент получает 'ping' обратно от серверного сокета",
      "Эхо требует ws.publish('ping-topic', msg)"
    ],
    "correctIndex": 2,
    "explanation": "ws.send отвечает напрямую этому соединению.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "ws.send(new Uint8Array([1,2,3])) с сервера — клиентский onmessage получает:",
    "options": [
      "Текст '[1,2,3]'",
      "Бинарные данные (Blob/ArrayBuffer по API клиента) с байтами 1,2,3",
      "Автоматически JSON-строку",
      "Выбрасывает исключение; бинарям нужен отдельный вызов ws.sendBinary()"
    ],
    "correctIndex": 1,
    "explanation": "Бинарные полезные нагрузки — первоклассные в отправке WebSocket в Bun.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "await Bun.write('copy.bin', await Bun.file('orig.bin').arrayBuffer()) — гарантии результата?",
    "options": [
      "Копия с добавленными BOM/новой строкой",
      "orig.bin удаляется после записи",
      "Выбрасывает исключение, потому что источники ArrayBuffer не поддерживаются",
      "copy.bin побайтово идентичен orig.bin; разрешает число записанных байтов"
    ],
    "correctIndex": 3,
    "explanation": "arrayBuffer+write обеспечивает точный круговорот бинарей.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "const t = await Response(Bun.file('a.txt')).text() после того, как Bun.file существует с 'A' =>",
    "options": [
      "'A'",
      "'a.txt'",
      "Объект BunFile",
      "Promise<BunFile>"
    ],
    "correctIndex": 0,
    "explanation": "Response, обёрнутый вокруг BunFile, предоставляет его содержимое через стандартные ридеры тела.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "db.run('CREATE TABLE t(id INTEGER)') — возврат/использование?",
    "options": [
      "Возвращает подготовленное выражение, которому нужен .all()",
      "Выбрасывает исключение, потому что DDL нужен query()",
      "Выполняет DDL; у Database есть хелперы run/exec и для запросов без выборки",
      "Работает только внутри transaction()"
    ],
    "correctIndex": 2,
    "explanation": "db.run/exec выполняют выражения, не возвращающие строки.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "stmt.all() с именованным параметром: db.query('SELECT * FROM t WHERE name=$name').all({$name:'Ada'}) возвращает что?",
    "options": [
      "Выбрасывает исключение, потому что именованным параметрам нужны только ?",
      "Возвращает строки, где name='Ada', используя привязку именованным объектом",
      "Трактует {$name} как столбец для вставки",
      "Возвращает сам объект"
    ],
    "correctIndex": 1,
    "explanation": "Именованные параметры привязываются из аргумента-объекта с ключом $param.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "При .env.local PORT=4000, .env PORT=3000, shell PORT не задан, bun run загружает PORT как:",
    "options": [
      "3000 — порядок загрузки всегда алфавитный по файлам",
      "Undefined из-за дублирующихся ключей",
      "Конкатенирует '3000,4000'",
      "4000 — .env.local переопределяет .env для того же ключа"
    ],
    "correctIndex": 3,
    "explanation": "Более поздние/более специфичные env-файлы выигрывают в порядке загрузки Bun (.env.local после .env).",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "process.env.NODE_ENV, когда не задан и запуск через bun run, — типичное значение Bun по умолчанию:",
    "options": [
      "'development' устанавливается для запуска (влияя на выбор .env.<NODE_ENV>)",
      "Всегда undefined в Bun",
      "По умолчанию 'production'",
      "Пустая строка, ломающая выбор .env"
    ],
    "correctIndex": 0,
    "explanation": "Bun по умолчанию ставит NODE_ENV в development для запусков, когда он не задан, определяя, какой слоистый файл загрузится.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "bun add -g cowsay, затем в другой оболочке `cowsay hi` работает, потому что -g:",
    "options": [
      "Скопировал cowsay в каждый проект",
      "Вручную добавил cowsay в ~/.bashrc",
      "Установил cowsay глобально и слинковал его bin в глобальный bin Bun в PATH",
      "Сделал cowsay devDependency везде"
    ],
    "correctIndex": 2,
    "explanation": "Глобальные установки открывают бинари по всей машине через каталог install/bin Bun.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "bun install в папке без package.json и без lockfile:",
    "options": [
      "Скачивает весь индекс реестра npm",
      "Создаёт каркас package.json/lockfile и ничего не устанавливает (или предупреждает) — зависимости не объявлены",
      "Всегда фатально завершается ошибкой",
      "По умолчанию демо устанавливает react"
    ],
    "correctIndex": 1,
    "explanation": "Без манифеста устанавливать нечего; Bun инициализирует минимальные файлы проекта.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "expect([1,2]).toEqual([1,2]) — результат?",
    "options": [
      "Провалено — разные ссылки на массивы",
      "Провалено — toEqual только для объектов",
      "Проходит только с toBe",
      "Пройдено — глубокое равенство сравнивает содержимое массивов"
    ],
    "correctIndex": 3,
    "explanation": "toEqual рекурсивно сравнивает массивы/объекты структурно.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "test('async', async () => { expect(await Promise.resolve(3)).toBe(3); }) проходит, потому что:",
    "options": [
      "Колбэк теста возвращает промис, который Bun ждёт перед оценкой пройдено/провалено",
      "Асинхронные тесты автоматически пропускаются в Bun",
      "expect внутри async-функций выполняется синхронно при регистрации",
      "Bun опрашивает глобальное состояние, пока не появится 3"
    ],
    "correctIndex": 0,
    "explanation": "Раннер ждёт async-функции тестов.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "const fn = mock(() => 1); fn.mockImplementation(() => 2); console.log(fn()) печатает:",
    "options": [
      "1 — исходная реализация неизменяема",
      "undefined — моки становятся заглушками после первого вызова",
      "2 — mockImplementation заменяет реализацию",
      "Выбрасывает исключение в Bun; используйте только jest.fn"
    ],
    "correctIndex": 2,
    "explanation": "Мок-функции поддерживают динамическую смену реализации.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "bun test --timeout 20 при тесте, спящем 100 мс перед утверждением =>",
    "options": [
      "Тест проходит, потому что тайм-аут носит рекомендательный характер",
      "Тест проваливается по тайм-ауту (~20 мс), хотя утверждение позже прошло бы",
      "Весь запуск виснет до завершения теста, затем проходит",
      "Флаг тайм-аута игнорируется в Bun"
    ],
    "correctIndex": 1,
    "explanation": "Тайм-аут на тест (по умолчанию 5000 мс, здесь 20) проваливает превысившие время тесты.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "dlopen('./x.so', {}) без определений символов — lib.symbols содержит:",
    "options": [
      "Каждый экспорт автоматически обёрнут без типов",
      "Только функцию 'close'",
      "Выбрасывает исключение, потому что сигнатуры обязательны и непусты",
      "Никаких вызываемых символов (пусто), пока вы не объявите сигнатуры во втором аргументе"
    ],
    "correctIndex": 3,
    "explanation": "Вы объявляете сигнатуры FFI, которые собираетесь вызывать; пустые определения = нет символов.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "C-функция принимает колбэк void(*)(int); объявление args:[FFIType.fun(...)]/callback передаёт JS-функцию, которую родной код вызывает с:",
    "options": [
      "Аргументами, преобразованными по объявленным типам сигнатуры C (например, число JS для int)",
      "Сырым целым указателем без каких-либо преобразований когда-либо",
      "BunFile",
      "Ничем; колбэки не могут получать аргументы"
    ],
    "correctIndex": 0,
    "explanation": "Типизированные сигнатуры колбэков преобразуют значения, пересекающие границу.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "import { createServer } from 'node:http'; createServer((req,res)=>res.end('ok')).listen(0) в Bun:",
    "options": [
      "Выбрасывает ERR_NOT_IMPLEMENTED для listen(0)",
      "listen(0) вместо этого привязывает порт 3000",
      "Работает — server.address().port даёт эфемерный порт, как в Node",
      "Требует адаптер express, чтобы вообще запускаться"
    ],
    "correctIndex": 2,
    "explanation": "Совместимость node:http покрывает createServer/listen для кода приложения.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "const buf = Buffer.from('hi'); buf.toString() в Bun печатает:",
    "options": [
      "Выбрасывает ReferenceError: Buffer не определён",
      "hi — глобальный Node Buffer реализован",
      "Отладочная форма '<Buffer hi>'",
      "undefined, потому что Bun использует только поверхность API Uint8Array"
    ],
    "correctIndex": 1,
    "explanation": "Bun предоставляет Buffer, совместимый с Node, для кода экосистемы.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Скрипты: {\"dev\":\"ts-node src/index.ts\"} минимально мигрированы: dev поменять на что в Bun?",
    "options": [
      "\"dev\": \"node --loader ts-node/esm src/index.ts\" без изменений",
      "\"dev\": \"bun build src/index.ts\" (build — это не запуск)",
      "Требуется обёртка \"dev\": \"bunx nodemon\"",
      "\"dev\": \"bun --watch src/index.ts\" (или bun run --watch src/index.ts)"
    ],
    "correctIndex": 3,
    "explanation": "Замените раннер на нативные TS+watch у Bun в скрипте.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "jest.config.ts с преобразованием ts-jest — миграция на Bun test что делает с конфигурацией преобразования?",
    "options": [
      "Для TS-тестов ничего не нужно: bun test нативно транспилирует TS; оставьте конфигурацию только для Jest",
      "ts-jest должен остаться установленным, иначе тесты не разберутся",
      "Bun требует конфигурацию трансформера Jest на SWC",
      "Bun test автоматически читает преобразование из jest.config"
    ],
    "correctIndex": 0,
    "explanation": "Нативная транспиляция убирает шаг преобразования ts-jest/Babel.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "bun build ./server.ts --compile --outfile server && ./server — целевая машина без Bun:",
    "options": [
      "Внутри бинаря завершается с 'bun: command not found'",
      "Нужен рядом node server.js",
      "Работает — исполняемый файл встраивает среду выполнения Bun и точку входа сервера",
      "Работает только если также скопирован server.ts"
    ],
    "correctIndex": 2,
    "explanation": "Скомпилированные исполняемые файлы автономны (среда выполнения включена).",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Шаг CI: bun install --production && bun run migrate && bun server.ts — devDeps (vitest) в этом образе:",
    "options": [
      "Присутствуют, но не используются",
      "Отсутствуют — --production пропускает devDependencies, поэтому импорт vitest во время выполнения завершился бы ошибкой",
      "Автоматически устанавливаются глобально",
      "Вызвали пропуск шага migrate"
    ],
    "correctIndex": 1,
    "explanation": "Production-установки по дизайну исключают dev-инструменты.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "[...new Bun.Glob('*.md').scanSync({cwd:'.'})] в папке с a.md,b.txt,c.md =>",
    "options": [
      "Только ['b.txt']",
      "Выбрасывает исключение, потому что scanSync не существует в семействе API Bun",
      "Все файлы, включая игнорирующий шаблон .txt",
      "['a.md','c.md'] в порядке сканирования"
    ],
    "correctIndex": 3,
    "explanation": "Сканирование glob возвращает только совпадения с шаблоном; существует синхронный вариант сканирования для инструментов/скриптов.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Использование Bun.hash('token') для хранения верификаторов паролей — это:",
    "options": [
      "Небезопасно — быстрый некриптографический хэш; используйте Bun.password.hash (класса bcrypt/argon2) или криптографический KDF",
      "Безопасно — Bun.hash под капотом bcrypt",
      "Безопасно, если хэшировать дважды",
      "Эквивалентно node:crypto scrypt"
    ],
    "correctIndex": 0,
    "explanation": "Быстрые хэши — для кэшей/карт, а не для хранения учётных данных.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Main: const w=new Worker('./w.ts'); w.postMessage('go'); w.onmessage=e=>console.log(e.data), где worker эхом отвечает 'done', логирует:",
    "options": [
      "go (эхо — это автоматически эхо ввода postMessage)",
      "undefined до w.terminate()",
      "done",
      "Выбрасывает исключение, потому что Worker нужен только префикс node:worker_threads"
    ],
    "correctIndex": 2,
    "explanation": "События сообщений несут данные, отправленные партнёром, в обе стороны.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "const s = Bun.file('big.log').stream() отдаёт ридеру чанки, которые являются:",
    "options": [
      "Строками, автоматически разделёнными по новой строке",
      "Чанками Uint8Array данных файла по порядку",
      "Весь файл одним строковым чанком",
      "Объектами {chunk, offset}"
    ],
    "correctIndex": 1,
    "explanation": "stream() у Blob выдаёт бинарные чанки через ридер ReadableStream.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "await $`echo ${'a b'}`.text() — интерполяция Bun shell значения 'a b' трактуется как:",
    "options": [
      "Два отдельных shell-слова (разделение слов на аргументы a и b)",
      "Сырая инъекция в строку shell-команды без экранирования",
      "Выбрасывает исключение, потому что пробелы недопустимы в $-шаблонах",
      "Один аргумент с пробелом, безопасно закавыченным/экранированным (без разделения слов на два аргумента)"
    ],
    "correctIndex": 3,
    "explanation": "Bun shell экранирует интерполированные значения, чтобы ввод пользователя оставался одним аргументом, — безопасный паттерн.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "const r = await $`false`.nothrow(); r.exitCode равен:",
    "options": [
      "1 (ненулевой выход захвачен без исключения)",
      "0, потому что nothrow проглатывает до успеха",
      "undefined; exitCode только у Bun.spawn",
      "Всё равно выбрасывает исключение; nothrow только для spawn"
    ],
    "correctIndex": 0,
    "explanation": "nothrow возвращает ShellOutput; явно проверяйте exitCode/stderr/stdout.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "import './setup.ts' — импорт ради побочных эффектов в точке входа запускает верхнеуровневый setup.ts перед остальным телом модуля точки входа, потому что:",
    "options": [
      "Bun лениво запускает setup.ts при первом вызове функции",
      "Сначала выполняется тело точки входа, импорты — лишь регистрации с поднятием",
      "Импорты ESM выполняют зависимости перед телом импортирующего модуля (в глубину)",
      "Импорты ради побочных эффектов игнорируются в Bun"
    ],
    "correctIndex": 2,
    "explanation": "Графы модулей сначала вычисляют импорты — основа паттернов preload/setup.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Условие экспорта 'bun' в package.json зависимости: бандл с целью bun против браузерного бандла разрешается:",
    "options": [
      "'bun' всегда выигрывает при любой цели",
      "Выбирается условие 'bun' для цели bun; условие browser для цели browser (условия определяют разрешение)",
      "Bun.build игнорирует условия экспорта",
      "Читается только условие 'bun', остальные вызывают ошибку"
    ],
    "correctIndex": 1,
    "explanation": "Условные экспорты позволяют пакетам поставлять специфичные для среды выполнения точки входа; цели их выбирают.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "await Bun.password.hash('hunter2') возвращает:",
    "options": [
      "'hunter2', захэшированный быстрым хэшем Bun.hash",
      "Число",
      "undefined; для хэширования паролей в Bun нужен npm-пакет bcrypt",
      "Строку солёного хэша пароля (по умолчанию класса bcrypt в Bun.password), проверяемую позже, — не открытый текст"
    ],
    "correctIndex": 3,
    "explanation": "Bun.password предоставляет надлежащие значения по умолчанию для хэширования паролей; никогда не изобретайте быстрые хэши для учётных данных.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "import { $ } from 'bun' против глобального Bun.$ — эквивалентны?",
    "options": [
      "Да, shell-тег Bun.$ также экспортируется из модуля \"bun\" для явных импортов",
      "$ существует только как глобальный магический идентификатор",
      "Импорт $ выбрасывает исключение; shell только для CLI",
      "Модуль \"bun\" экспортирует только информацию о версии"
    ],
    "correctIndex": 0,
    "explanation": "Поверхность модуля bun:/bun повторяет глобальные API Bun для импортируемого доступа.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Объявление ambient-типов declare module '*.svg' в .d.ts — эффект на bun run?",
    "options": [
      "Bun регистрирует загрузчик SVG из объявлений",
      "Bun завершается ошибкой, если объявление отсутствует во время выполнения",
      "Только редактор/tsc; Bun запускает импорты независимо от ambient-объявлений (без проверки типов)",
      "Ambient-типы выполняются как JS"
    ],
    "correctIndex": 2,
    "explanation": "Объявления .d.ts информируют инструменты; загрузка во время выполнения — отдельное поведение бандлера/загрузчика.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "server.stop(true) отличается от server.stop() тем, что:",
    "options": [
      "Останавливает только простаивающие keep-alive",
      "Принудительно закрывает активные соединения (WebSocket код 1001) вместо дренажа выполняющейся работы",
      "Не оказывает эффекта на HTTP, только на TLS",
      "Требует аргумент-колбэк"
    ],
    "correctIndex": 1,
    "explanation": "Булев флаг заставляет немедленное закрытие; stop по умолчанию graceful.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "const move = db.transaction((from,to,amt)=>{ db.query('UPDATE a SET n=n-? WHERE id=?').run(amt,from); db.query('UPDATE a SET n=n+? WHERE id=?').run(amt,to); }); move(1,2,50); если второе обновление выбрасывает исключение, результат:",
    "options": [
      "Первый дебет фиксируется, второй теряется (деньги уничтожены)",
      "move() повторяет, пока оба не успешны",
      "Bun логирует ошибку и переходит к следующему выражению",
      "Оба обновления откатываются — ни один баланс не меняется, потому что транзакция атомарна"
    ],
    "correctIndex": 3,
    "explanation": "db.transaction оборачивает fn в BEGIN/COMMIT и откатывается при исключении.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "routes: { '/old': Response.redirect('/new', 301) } — GET /old, клиент получает:",
    "options": [
      "301 Moved Permanently с заголовком Location: /new",
      "200 с телом '/new'",
      "404, потому что редиректам нужна функция-обработчик",
      "Bun следует за редиректом на сервере и возвращает содержимое /new напрямую"
    ],
    "correctIndex": 0,
    "explanation": "Response.redirect строит ответ-редирект, пригодный как статический маршрут.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Какой глобальный объект Bun возвращает монотонную метку времени с высоким разрешением в наносекундах, подходящую для измерения прошедшего времени?",
    "options": [
      "Date.now(), которая возвращает наносекунды с полуночи UTC",
      "Bun.nanoseconds() — монотонные часы, чьё абсолютное начало произвольно: значимы только разности между двумя показаниями",
      "performance.timeOrigin, который Bun обновляет при каждом вызове",
      "Bun.Date.now() в наносекундах, основанная на системных часах"
    ],
    "correctIndex": 1,
    "explanation": "Bun.nanoseconds() — монотонный таймер с высоким разрешением для измерения длительностей; как и performance.now(), его начало произвольно, поэтому из двух показаний вычитают одно из другого. Часы на основе даты могут скакать при корректировке системного времени, поэтому для измерения интервалов они не подходят.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Что делает Bun.which('git'), когда git установлен, и что возвращает, когда его нет в PATH?",
    "options": [
      "Возвращает строку 'git' без изменений, если найден, и бросает ENOENT, если отсутствует",
      "Запускает git --version и возвращает его stdout, а если отсутствует — пустую строку",
      "Возвращает абсолютный путь к исполняемому файлу git, если найден, и null, когда исполняемого файла с именем git нет в PATH",
      "Возвращает Promise, разрешающийся в путь, а при отсутствии отклоняющийся с ошибкой"
    ],
    "correctIndex": 2,
    "explanation": "Bun.which ищет в PATH (синхронно, как оболочка which) и возвращает разрешённый путь к исполняемому файлу или null, чтобы вызывающий код мог проверить наличие инструмента перед его запуском. Сама команда при этом не выполняется.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis",
      "process-and-shell"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Когда уместно применять Bun.escapeHTML(value)?",
    "options": [
      "При минификации HTML-вывода для удаления устаревших тегов",
      "При разборе HTML в дерево DOM внутри обработчика Bun.serve",
      "При установке заголовка Content-Type в text/html на Response",
      "При подстановке недоверенной строки в HTML-разметку, чтобы символы вроде <, >, & и кавычек становились HTML-сущностями, а не разметкой"
    ],
    "correctIndex": 3,
    "explanation": "escapeHTML нейтрализует символы, которые позволили бы значению вырваться из своего HTML-контекста; остальные варианты описывают минификацию, разбор (для которого у Bun нет встроенного парсера DOM) и заголовки — ничего из этого экранирование не делает.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Что делает оператор TypeScript 'satisfies' во время выполнения под Bun?",
    "options": [
      "Ничего во время выполнения: выражение сохраняет обычное значение JavaScript, а satisfies — лишь проверка во время компиляции, что значение соответствует заданному типу",
      "Оборачивает значение в проверку типа во время выполнения, которая бросает исключение, если тип не совпал",
      "Замораживает объект, чтобы его свойства нельзя было переназначить позже",
      "Преобразует литерал объекта в экземпляр класса именованного типа"
    ],
    "correctIndex": 0,
    "explanation": "Транспилятор стирает satisfies, как и любой другой синтаксис уровня типов; значение не изменяется. Проверка во время выполнения или заморозка потребовали бы явного кода, который satisfies не генерирует.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Какой синтаксис TypeScript заставляет транспилятор Bun генерировать настоящий код времени выполнения, в отличие от интерфейсов и алиасов типов, которые просто стираются?",
    "options": [
      "Алиасы типов вида type Id = string, которые становятся брендированными объектами времени выполнения",
      "Перечисления (enums): обычное перечисление становится настоящим объектом JavaScript, отображающим имена в значения во время выполнения",
      "Интерфейсы, которые излучаются как абстрактные базовые классы",
      "Утверждения as const, которые замораживают значение во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Только перечисления (и свойства-параметры классов) имеют след во время выполнения; интерфейсы, алиасы и as const стираются полностью. Поэтому значения перечислений можно читать в обычном JavaScript после транспиляции.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Каков эффект во время выполнения у ambient-объявления с 'declare', например declare const VERSION: string; в файле .ts, запущенном в Bun?",
    "options": [
      "Bun создаёт привязку со значением undefined и выводит предупреждение",
      "Bun излучает объявление JavaScript const VERSION, инициализированное пустой строкой",
      "Ничего не излучается: declare лишь сообщает проверяющему типы, что привязка существует где-то ещё, поэтому чтение VERSION во время выполнения завершится ошибкой, если настоящий код её не определит",
      "Объявление преобразуется в обращение к process.env во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "declare — это чисто утверждение системы типов, и оно стирается; привязки JavaScript оно не создаёт. Ambient-объявления описывают глобальные объекты, предоставленные другими скриптами, а не предоставляют их сами.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "В bun:test когда хук afterAll выполняется относительно тестов в его файле или блоке describe?",
    "options": [
      "Перед каждым тестом, сбрасывая общее состояние между тестами",
      "Только когда хотя бы один тест в области завершился неудачно",
      "Сразу после завершения первого теста, после чего пропускается",
      "Один раз, после завершения всех тестов в этой области, независимо от того, прошли они или провалились"
    ],
    "correctIndex": 3,
    "explanation": "afterAll — это парная к beforeAll операция очистки: он выполняется ровно один раз, когда тесты области завершены, и хуки области выполняются, даже если отдельные тесты провалились. Пос-тестовый сброс — работа beforeEach/afterEach.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Какой матчер bun:test утверждает, что мок-функция была вызвана с определёнными аргументами?",
    "options": [
      "expect(fn).toHaveBeenCalledWith(arg1, arg2), сравнивающий записанные аргументы вызовов (глубоко для объектов)",
      "expect(fn).toHaveBeenCalled(arg1) проверяет только количество аргументов, а не значения",
      "expect(fn).withArgs(arg1) регистрирует ожидаемые аргументы для будущих вызовов",
      "expect(fn).toBeCalled(arg1) проходит, если мок вообще когда-либо вызывался, игнорируя аргументы"
    ],
    "correctIndex": 0,
    "explanation": "toHaveBeenCalledWith проверяет аргументы хотя бы одного записанного вызова; остальные имена либо не существуют в bun:test, либо проверяют что-то более слабое, например сам факт вызова.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Код во время выполнения присваивает process.env.FEATURE_X = 'on', а затем читает Bun.env.FEATURE_X. Какое значение будет прочитано?",
    "options": [
      "undefined, пока объект не будет перезагружен из файлов .env на диске",
      "'on' — записи через одно имя видны через другое, потому что это представления одного хранилища окружения",
      "Значение, изначально загруженное из .env, потому что Bun.env — замороженный снимок",
      "Только значение оболочки, потому что записи во время выполнения уходят в приватную копию"
    ],
    "correctIndex": 1,
    "explanation": "В Bun у Bun.env и process.env одно общее хранилище, поэтому изменения через любой из них сразу видны через оба. Ни один не является снимком, сделанным при запуске.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Файл .env содержит строку EMPTY= и ничего после знака равенства. Что хранит process.env.EMPTY под Bun?",
    "options": [
      "undefined, в точности как если бы переменная отсутствовала",
      "null, обозначающий явно сброшенную переменную",
      "Пустую строку '' — переменная задана, со значением пустой строки",
      "Литеральный текст '=' в качестве значения"
    ],
    "correctIndex": 2,
    "explanation": "Пустое присваивание всё равно определяет переменную со значением ''. Различать '' и undefined важно: 'EMPTY' in process.env истинно, а отсутствующая переменная читается как undefined.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Почему опасно также выполнять COPY . в образ Docker, чей контекст сборки содержит локальный файл .env, даже если приложение читает секреты из окружения времени выполнения?",
    "options": [
      "Docker объединяет .env в метаданные образа и отдаёт его по HTTP-порту контейнера",
      "Bun отказывается запускаться в контейнере, обнаружив файл .env в образе",
      "Сборка образа завершается ошибкой, потому что bun install проверяет отсутствие файла .env",
      "Файл .env запекается в слой образа, который любой, у кого есть образ, может извлечь, навсегда утекая эти секреты, включая слои, позже перезаписанные"
    ],
    "correctIndex": 3,
    "explanation": "Файлы, скопированные в слой, остаются извлекаемыми из истории/архива образа, даже если более поздний слой их удаляет. Секреты должны находиться в переменных окружения, передаваемых во время выполнения, а .env в контексте следует исключать через .dockerignore.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment",
      "deployment"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Что возвращает BunFile.slice(start, end), следуя расширяемому им Web Blob?",
    "options": [
      "Новое ленивое представление Blob/BunFile только над диапазоном байтов [start, end) без чтения всего файла в память",
      "Копию файла на диске, обрезанную до заданного диапазона байтов",
      "ReadableStream, отдающий только полные строки в пределах диапазона",
      "ArrayBuffer с нарезанными байтами, прочитанный немедленно"
    ],
    "correctIndex": 0,
    "explanation": "slice() следует семантике Blob: он создаёт представление поддиапазона, которое по-прежнему лениво читает из исходного файла при обращении. Он не записывает новый файл и не читает немедленно в ArrayBuffer.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Для большого бинарного файла какой метод чтения BunFile потоково отдаёт содержимое по частям, вместо того чтобы загружать всё в память сразу?",
    "options": [
      "file.arrayBuffer() с опцией streaming: true",
      "file.stream(), который возвращает ReadableStream из чанков Uint8Array, прогоняемых через reader или далее по конвейеру",
      "file.bytes() в цикле await по размеру файла",
      "file.text(), многократно вызываемый с аргументом размера чанка"
    ],
    "correctIndex": 1,
    "explanation": "stream() — это потоковый путь чтения; arrayBuffer() и text() материализуют всё содержимое целиком, и ни один не принимает перечисленных потоковых опций. Для больших данных используйте stream() (или передайте BunFile в Response/fetch).",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Чем await Bun.write('logs/app.log', data, { append: true }) отличается от поведения Bun.write по умолчанию?",
    "options": [
      "Он пишет данные дважды: один раз в файл и один раз в stdout",
      "Он откладывает запись до завершения процесса, объединяя её с более поздними записями",
      "Он дописывает данные в конец существующего файла вместо усечения и замены его содержимого",
      "Он создаёт файл доступным только для чтения, чтобы более поздние записи сразу завершались ошибкой"
    ],
    "correctIndex": 2,
    "explanation": "Опция append переключает Bun.write с усечения-и-замены на дописывание в конец — обычный выбор для файлов журналов. Родительские каталоги при этом по-прежнему создаются при необходимости, как при обычной записи.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Чем Bun.spawnSync отличается от Bun.spawn для той же команды?",
    "options": [
      "spawnSync запускает команду в потоке Worker, чтобы цикл событий оставался свободным",
      "spawnSync поддерживает только встроенные команды оболочки, а spawn — настоящие исполняемые файлы",
      "spawnSync возвращает Promise, который разрешается быстрее, потому что пропускает создание процесса",
      "spawnSync блокирует цикл событий, пока дочерний процесс не завершится, и напрямую возвращает его вывод; spawn асинхронен и потоково отдаёт события"
    ],
    "correctIndex": 3,
    "explanation": "Суффикс Sync означает синхронность: удобно для мелких разовых поисков при запуске, вредно в сервере, потому что за это время ничего другого не выполняется. spawn возвращает управление сразу с дескриптором подпроцесса, который можно await-ить или читать потоково.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Что контролирует опция cwd в Bun.spawn и Bun.$?",
    "options": [
      "Рабочий каталог, в котором стартует дочерний процесс, без изменения собственного рабочего каталога родительского процесса",
      "Каталог, из которого Bun загружает файлы .env для родительского процесса",
      "Папку, куда Bun пишет stdout дочернего процесса при перенаправлении в файл",
      "Каталог, который уже должен содержать исполняемый файл, который затем разрешается относительно него"
    ],
    "correctIndex": 0,
    "explanation": "cwd задаёт начальный каталог дочернего процесса (по умолчанию — каталог родителя); process.chdir в родителе был бы глобальным побочным эффектом, влияющим на всё. Поиск исполняемого файла при этом по-прежнему использует PATH как обычно.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Как главный поток правильно останавливает Bun Worker, который больше не нужен?",
    "options": [
      "Вызывает worker.close(), который сначала корректно завершает текущую очередь сообщений",
      "Вызывает worker.terminate(), который останавливает поток Worker; его обработчик onmessage для этого Worker больше не сработает",
      "Отправляет специальное сообщение 'terminate' и ждёт ответа Worker",
      "Удаляет все ссылки на Worker и позволяет сборке мусора его остановить"
    ],
    "correctIndex": 1,
    "explanation": "terminate() — стандартное завершение Web Worker: он немедленно убивает поток. У Worker нет close() и нет протокола на сообщениях — Worker, просто перестающий получать сообщения, продолжает работать.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "При отправке сообщения Worker со списком передачи, например worker.postMessage(buffer, [buffer]), что происходит с ArrayBuffer на стороне отправителя?",
    "options": [
      "Буфер копируется в Worker и также помечается доступным только для чтения на стороне отправителя",
      "Буфер сериализуется в JSON и снова разбирается в Worker",
      "Право владения передаётся Worker: буфер отсоединяется на стороне отправителя (его byteLength становится 0), а Worker получает его целиком, без копирования",
      "Ничего не меняется, пока Worker не ответит, после чего обе стороны разделяют одну память"
    ],
    "correctIndex": 2,
    "explanation": "Передача делает буфер отправителя пустым (neuter), чтобы ту же память можно было передать без копирования, — классический путь zero-copy для больших данных. Обычный postMessage без списка передачи вместо этого клонирует (копирует) данные.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Что делает bun remove <package> с package.json, lock-файлом и node_modules?",
    "options": [
      "Удаляет только папку из node_modules и оставляет package.json нетронутым",
      "Архивирует пакет в глобальный кэш, чтобы его можно было восстановить офлайн",
      "Удаляет пакет только из node_modules и помечает его необязательным в package.json",
      "Удаляет пакет из зависимостей в package.json, обновляет bun.lock и удаляет его из node_modules, если он больше никому не нужен"
    ],
    "correctIndex": 3,
    "explanation": "remove — обратное к add: манифест, lock-файл и установленное дерево обновляются согласованно. Ручное удаление node_modules оставляет устаревшие записи манифеста, которые более поздняя установка восстановит.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Почему Bun просит доверять пакетам со скриптами жизненного цикла (postinstall) перед их запуском и как это доверие обычно записывается?",
    "options": [
      "Скрипты жизненного цикла недоверенных пакетов блокируются при установке; выполнение bun pm trust <pkg> (или указание в trustedDependencies в package.json) явно одобряет их",
      "Скрипты жизненного цикла всегда запускаются, но Bun показывает предупреждающий баннер для недоверенных пакетов",
      "Доверие нужно только пакетам, опубликованным до определённой даты; новые доверяются автоматически",
      "Доверие пакету заставляет bun install пропустить его загрузку и использовать локальный кэш"
    ],
    "correctIndex": 0,
    "explanation": "Bun не запускает молча install-скрипты произвольных пакетов; одобрение производится явно, чтобы скомпрометированная или typosquatted-зависимость не могла выполнить код при установке без вашего согласия.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Что записывает bun add --exact <package> в package.json по сравнению с обычным bun add?",
    "options": [
      "Git-URL, закреплённый на коммите, актуальном на момент установки",
      "Точную установленную версию без префиксов ^ или ~, чтобы будущие установки не могли сместиться к более новому совместимому релизу",
      "Пакет и в dependencies, и в devDependencies, чтобы гарантировать доступность",
      "Хеш целостности вместо semver-диапазона для пакета"
    ],
    "correctIndex": 1,
    "explanation": "--exact (кратко -E) пишет голую строку версии; обычный bun add пишет диапазон с кареткой, позволяющий установкам смещаться в пределах основной версии. Он не меняет, откуда пакет загружается, и не обходит lock-файл.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Во что разворачиваются токены [name], [ext] и [hash] в опцию naming у Bun.build в именах выходных файлов?",
    "options": [
      "Заменяемые корзины целевых форматов, в которых излучается бандл (esm, cjs, iife)",
      "Токены, заменяемые значениями переменных process.env с этими именами во время сборки",
      "Плейсхолдеры на каждый вывод: базовое имя входного файла, его расширение и хеш содержимого излученного файла, например naming: '[name]-[hash].[ext]'",
      "Фиксированные сегменты, которые Bun автоматически вставляет между outdir и именем выходного файла"
    ],
    "correctIndex": 2,
    "explanation": "naming управляет именами выходных файлов с токенами имени входа, расширения и хеша содержимого (удобно для сброса кэша). Переменные окружения подставляются через define, а не naming.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Что выбирает опция format у Bun.build ('esm', 'cjs' или 'iife')?",
    "options": [
      "Структуру вывода выходного каталога на диске (плоские файлы против вложенных папок)",
      "Излучаются ли source maps инлайн или отдельными файлами .map",
      "Пресет минификации, применяемый к идентификаторам, пробельным символам и синтаксису",
      "Модульную систему излучаемого бандла: синтаксис ES-модулей, CommonJS require/exports или единый немедленно вызываемый скрипт без экспортов модулей"
    ],
    "correctIndex": 3,
    "explanation": "format выбирает обёртку/синтаксис вывода, чтобы он загружался в целевой среде; разбиение кода работает только с выводом esm. Минификация и source maps управляются собственными опциями.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Почему splitting: true в Bun.build требует format: 'esm' (значение по умолчанию), чтобы вступить в силу?",
    "options": [
      "Разбиение кода излучает несколько чанков, импортирующих друг друга, что может выразить только ES-модульный вывод; выводы cjs/iife — одиночные самодостаточные файлы",
      "Потому что целевой браузер форсит ESM, а разбиение учитывается только для браузерных бандлов",
      "Разбиение отключено в формате cjs/iife чисто как лицензионное ограничение бандлера",
      "Чанки можно лениво загружать только при включённой также минификации, которая по умолчанию esm"
    ],
    "correctIndex": 0,
    "explanation": "Общие чанки — это отдельные файлы, на которые ссылаются операторы import, поэтому однофайловый формат вроде cjs или iife не может их представить. Это ограничение возможностей формата, а не ограничение target или minify.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Что возвращает transpiler.scanImports(code) и зачем использовать его вместо transformSync?",
    "options": [
      "Трансформированный бандл со всеми импортами, встроенными отдельными выходными чанками",
      "Список спецификаторов импортов, найденных в исходнике (без его трансформации), например чтобы дёшево построить граф зависимостей",
      "Promise для объекта пространства имён модуля, который код экспортировал бы при выполнении",
      "Диагностику о том, какие импорты небезопасны или устарели"
    ],
    "correctIndex": 1,
    "explanation": "scanImports лишь разбирает достаточно, чтобы сообщить об импортах, — трансформированный вывод не производится. Это быстрый путь, когда нужны граф/спецификаторы, а не преобразованный код.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "На что влияет опция target у new Bun.Transpiler({ target: 'bun' | 'node' | 'browser' })?",
    "options": [
      "На расширение имени файла, под которым транспилятор возвращает результат",
      "На то, выполняется ли transformSync синхронно или возвращает Promise",
      "Какие глобальные объекты/встроенные возможности платформы транспилятор вправе предполагать существующими и какие условия импорта он разрешает, в соответствии со средой, где будет выполняться вывод",
      "Формат source map, прикреплённой к преобразованному коду"
    ],
    "correctIndex": 2,
    "explanation": "Target сообщает транспилятору, какие возможности среды выполнения безопасно излучать и как разрешаются голые спецификаторы (например, условие bun). Форму API он не меняет: transformSync остаётся синхронным для любого target.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Как передать опции файлам JSX через Bun.Transpiler, помимо выбора загрузчика 'tsx'?",
    "options": [
      "Через комментарий-прагму на первой строке исходной строки, который ищет транспилятор",
      "Только через tsconfig.json на диске; конструктор Transpiler не принимает настроек JSX",
      "Через опцию define с ключом 'jsx.runtime' для выбора трансформации",
      "Через опцию jsx, например { runtime: 'automatic', importSource: 'preact' }, управляющую тем, становится ли JSX вызовами jsx()/jsxs(), импортируемыми из этой среды выполнения"
    ],
    "correctIndex": 3,
    "explanation": "Bun.Transpiler принимает настройки jsx, зеркалящие поля jsx/importSource из tsconfig, поэтому строковые трансформации могут использовать автоматическую или классическую среду без файла tsconfig. Загрузчик 'tsx' лишь включает разбор JSX.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Какие дополнительные флаги можно сочетать с bun build --compile, чтобы уменьшить и отладить одиночный исполняемый файл?",
    "options": [
      "Например --minify для меньшего вывода и --sourcemap, чтобы поставлять source maps рядом с бинарием; результат по-прежнему — один самодостаточный исполняемый файл",
      "Сочетать можно только --outfile; любой другой флаг заставляет --compile завершиться ошибкой",
      "--target несовместим с --compile, поэтому кросс-компиляция никогда невозможна",
      "Требуется флаг --splitting, иначе компилятор откажется от общих чанков"
    ],
    "correctIndex": 0,
    "explanation": "--compile превращает бандл в автономный исполняемый файл и сочетается с обычными флагами сборки, такими как --minify, --sourcemap и --target для кросс-компиляции. Разбиение внутри одного бинаря неуместно.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Для чего нужен target 'baseline' в скомпилированных исполняемых файлах Bun (например --target=bun-linux-x64-baseline)?",
    "options": [
      "Он компилирует для 32-битного x86, чтобы бинарь запускался на очень старом оборудовании",
      "Он нацелен на процессоры x86-64 без инструкций AVX2, жертвуя небольшой производительностью ради совместимости со старыми/виртуализированными машинами, которые иначе падали бы",
      "Он вырезает движок JavaScriptCore, чтобы уменьшить размер бинаря ниже фиксированного лимита",
      "Он заставляет бинарь выполняться интерпретируемо (без JIT) ради максимальной переносимости"
    ],
    "correctIndex": 1,
    "explanation": "Целевой x64 по умолчанию может использовать AVX2; на процессорах без него процесс умирает с SIGILL. Сборка baseline избегает этих инструкций, чтобы тот же бинарь запускался на старых хостах, с некоторой ценой в скорости.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "После старта const server = Bun.serve({ port: 8080, fetch }) какие свойства описывают, где он слушает?",
    "options": [
      "Только server.listenAddress, поскольку port потребляется из объекта опций",
      "server.address() в стиле node:http, возвращающий объект { port, family }",
      "server.port (8080) и server.hostname, а также server.url для полного origin",
      "Ничего: возвращаемое значение Bun.serve не несёт информации о прослушивании"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve возвращает объект Server с port, hostname, url и pendingRequests; метода address() в стиле node:http нет. server.url объединяет hostname и port в пригодный URL.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Что контролирует опция maxRequestBodySize у Bun.serve?",
    "options": [
      "Размер внутреннего буфера, который Bun использует при потоковой отправке Response клиенту",
      "Максимальное число запросов, поставленных в очередь, пока обработчик fetch занят",
      "Размер тела ответа, выше которого Bun автоматически включает сжатие gzip",
      "Наибольшее тело запроса (в байтах), которое сервер примет; большие тела отклоняются вместо буферизации без ограничений"
    ],
    "correctIndex": 3,
    "explanation": "maxRequestBodySize ограничивает входящую буферизацию тел как защиту от злоупотребляющих загрузок (по умолчанию значение щедрое — 128 МБ). Исходящая потоковая отправка и очереди соединений регулируются другими механизмами.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Как заставить Bun.serve самому терминировать TLS вместо обычного HTTP?",
    "options": [
      "Передать опции tls, например Bun.serve({ tls: { key: <приватный ключ>, cert: <сертификат> }, fetch }), и клиенты подключаются по https:// к тому же серверу",
      "Установить process.env.HTTPS = '1' перед вызовом Bun.serve, и Bun сам предоставит сертификат",
      "Обернуть Response обработчика fetch в Bun.tls(response), чтобы модернизировать каждое соединение",
      "Bun.serve не может терминировать TLS; TLS всегда должен обрабатывать обратный прокси перед ним"
    ],
    "correctIndex": 0,
    "explanation": "Bun.serve принимает tls: { key, cert, ca, passphrase ... } подобно опциям node:https, поэтому сервер Bun может отдавать HTTPS напрямую. Обратный прокси по-прежнему распространён, но не обязателен.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Что делает server.reload({ fetch: newFetch }) с запущенным сервером Bun.serve?",
    "options": [
      "Перезапускает весь процесс и заново читает входной файл с диска",
      "Подменяет новый обработчик fetch (и другие опции) на том же прослушивающем сокете, чтобы новые запросы использовали newFetch без сброса порта или соединений в полёте",
      "Перезагружает все файлы .env и перезапускает прослушивание на новом случайном порту",
      "Повторно играет ожидающие запросы, поступившие, пока старый обработчик был занят"
    ],
    "correctIndex": 1,
    "explanation": "reload горячей подменой меняет логику обработчиков в процессе — сокет, порт и живые соединения WebSocket сохраняются. Это не перезапуск процесса и не перечитывание env-файлов или файлов с диска.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "В объекте routes у Bun.serve запрос соответствует и '/users/new', и '/users/:id'. Какой обработчик выполняется?",
    "options": [
      "Тот ключ, который первым встретился в записанном вами литерале объекта",
      "Параметрический маршрут, потому что обработчики :id проверяются раньше статических",
      "Точный статический маршрут '/users/new' — Bun предпочитает более конкретный (статический) сегмент совпадению по параметру",
      "Bun бросает ошибку неоднозначности при запуске, перечисляя оба конфликтующих маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Приоритет маршрутизации определяется специфичностью, а не порядком объявления: статические сегменты бьют :параметры, те бьют шаблоны-wildcard. Поэтому /users/new можно безопасно регистрировать рядом с /users/:id.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Какой шаблон маршрута является универсальным откатом (catch-all) в объекте routes у Bun.serve и каково его место в приоритете?",
    "options": [
      "'' (ключ пустой строки) соответствует каждому запросу, который пропустили другие маршруты",
      "Запись routes с именем 'default' получает запросы, не совпавшие ни по одному шаблону",
      "Понятия universal нет; без обработчика fetch несовпавшие пути зависают",
      "'/*' (голый wildcard) соответствует любому пути, не совпавшему с более конкретным маршрутом, выступая откатом, когда его не обрабатывает fetch"
    ],
    "correctIndex": 3,
    "explanation": "Маршрут-wildcard вроде '/*' — это совпадение с самым низким приоритетом и потому идиоматичный откат (часто в паре со статическим обработчиком). Определение ключей вроде '' или 'default' особого значения не имеет.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Какие аргументы может принимать ws.close(code, reason) сверх значения по умолчанию без аргументов и что они сообщают?",
    "options": [
      "Необязательный числовой код закрытия WebSocket (например, 1008 нарушение политики) и короткую строку причины в UTF-8, передаваемые событию close другой стороны",
      "Полезную нагрузку сообщения, отправляемую последним текстовым кадром перед закрытием соединения",
      "Имя темы, от которой сокет отписывается при закрытии",
      "Объект опций { drain: boolean }, управляющий сбросом буферизованных данных"
    ],
    "correctIndex": 0,
    "explanation": "close(code, reason) выполняет рукопожатие закрытия WebSocket с этим кодом/причиной (по умолчанию 1000 и ''). Сообщение приложения оно не отправляет; отписка — отдельная операция.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "На что обменивается установка perMessageDeflate: true в websocket-опциях Bun.serve?",
    "options": [
      "Полностью отключает сжатие, так что каждый кадр отправляется несжатым",
      "Сжатие DEFLATE на сообщение кадров WebSocket: меньше трафика для больших/повторяющихся сообщений ценой CPU на сообщение и небольшой задержки",
      "Он пакетно собирает сообщения за фиксированный интервал перед сбросом, уменьшая накладные расходы мелких пакетов",
      "Он шифрует кадры ключами, производными от zlib, которые другая сторона должна согласовать"
    ],
    "correctIndex": 1,
    "explanation": "perMessageDeflate включает стандартное расширение permessage-deflate: хорошо для больших текстовых нагрузок, расточительно для крошечных частых сообщений. Это сжатие, а не шифрование или пакетная отправка.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Что делает db.exec(sql) в bun:sqlite такого, чего не делает db.query(sql)?",
    "options": [
      "Готовит SQL и возвращает statement, чей .all() асинхронно потоково отдаёт строки",
      "Выполняет SQL внутри транзакции и коммитит только если колбэк разрешится",
      "Выполняет один или несколько сырых SQL-операторов (включая многооператорные схемы и PRAGMAs) без подготовки повторно используемого statement и без возврата строк",
      "Проверяет SQL по текущей схеме и немедленно бросает SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "exec — путь fire-and-forget для DDL/PRAGMA/многооператорных строк; query() готовит один параметризуемый statement для повторных вызовов .get/.all/.run.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Что происходит при открытии ещё не существующего файла базы bun:sqlite через new Database('app.db') с опциями по умолчанию?",
    "options": [
      "Бросается ошибка, пока вы не вызовете db.exec('CREATE DATABASE app.db')",
      "Bun лениво создаёт файл при первой записи, а чтения ведут себя как пустой набор таблиц",
      "Конструктор бросает ENOENT, если явно не передан { create: true }",
      "SQLite создаёт файл (и соединение работает сразу); создание пустых баз — поведение по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "SQLite открывается с включённым созданием по умолчанию: отсутствующий файл создаётся пустым, готовым к CREATE TABLE. Передайте { create: false } (или readonly), если хотите, чтобы отсутствующий файл был ошибкой.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Что происходит, если колбэк db.transaction(fn) сам вызывает ещё одну транзакцию, пока внешняя выполняется в bun:sqlite?",
    "options": [
      "Внутренняя транзакция выполняется как SAVEPOINT внутри внешней, поэтому коммит/откат внешней по-прежнему управляет обеими",
      "Bun бросает 'transaction already active', а внутренние записи отбрасываются",
      "Внутренний вызов молча становится no-op, а его fn никогда не выполняется",
      "SQLite рано коммитит внешнюю транзакцию, ломая атомарность оставшихся операторов"
    ],
    "correctIndex": 0,
    "explanation": "Вложенные хелперы транзакций отображаются в savepoint-ы: внутренняя неудача откатывается к своему savepoint-у, а должным образом делает всё только самый внешний коммит. Это сохраняет компоновочность многошаговых хелперов.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "В bun:ffi какой тип JavaScript возвращает сигнатура с returns: 'u64' (или 'i64')?",
    "options": [
      "Обычное число, молча округлённое до ближайшего представимого double",
      "BigInt, потому что 64-битные целые превышают диапазон, точно представимый числами JavaScript",
      "Строку десятичных цифр, которую нужно разбирать самостоятельно",
      "Массив из двух элементов [high, low] из 32-битных целых"
    ],
    "correctIndex": 1,
    "explanation": "64-битные результаты FFI преобразуются в BigInt, чтобы точность не терялась; обратно также передавайте значения BigInt. 32-битные типы вроде i32 возвращают обычные числа.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Что делает помощник CString из bun:ffi с числовым указателем на завершающуюся нулём C-строку?",
    "options": [
      "Пишет строку JavaScript в только что выделенную память и возвращает её указатель",
      "Преобразует само значение указателя в десятичную строку",
      "Читает байты по этому указателю до завершающего NUL и возвращает их как строку JavaScript (пустую строку для null-указателя)",
      "Регистрирует указатель, чтобы Bun освободил C-строку при работе сборщика мусора"
    ],
    "correctIndex": 2,
    "explanation": "CString(ptr) — удобство чтения для данных char*; запись строк использует буферы TextEncoder.encodeInto/toArrayBuffer, которыми вы управляете. Память C она никогда не выделяет и не освобождает за вас.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Что гарантирует при Bun импорт встроенного модуля с префиксом node: (например, import { join } from 'node:path')?",
    "options": [
      "Модуль будет загружен из реестра Node.js при первом использовании и закэширован",
      "Bun прогоняет код через слой трансляции в чистый браузерный JavaScript",
      "Во время выполнения будет подставлен TypeScript-стаб только для типов",
      "Будет загружен встроенный модуль Node (его реализация совместимости в Bun), никогда не npm-пакет, случайно носящий то же имя"
    ],
    "correctIndex": 3,
    "explanation": "Схема node: форсит разрешение встроенных модулей, поэтому она и предпочтительна в переносимом коде. Bun реализует эти встроенные модули нативно; ничего не загружается и не транспиллируется прочь.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "При Bun почему process.version может сообщать что-то вроде 'v24.x.x', пока Bun.version сообщает настоящий релиз Bun?",
    "options": [
      "Проверки возможностей в package.json/зависимостях часто завязаны на process.version в ожидании релиза Node, поэтому Bun сообщает там совместимую строку версии Node, а свою версию хранит в Bun.version",
      "Bun встраивает настоящую среду выполнения Node.js, используемую только для запросов process.version",
      "process.version кэшируется от последнего вызова Node.js на машине",
      "Bun.version устанавливается из версии последнего пакета, установленного через bun add -g"
    ],
    "correctIndex": 0,
    "explanation": "process.version — это шим совместимости, чтобы пользовательские проверки возможностей, написанные для Node, продолжали работать; Bun.version — правдивая версия среды выполнения, по которой стоит ветвиться для поведения, специфичного Bun.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility",
      "migration-from-node"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "У Node-проекта есть скрипты вида { \"start\": \"node dist/index.js\", \"dev\": \"node --watch src/index.ts\" }. Какова минимальная миграция этих скриптов на Bun?",
    "options": [
      "Переименовать каждый скрипт в специфичное Bun имя и удалить раздел scripts в package.json",
      "Заменить node на bun: \"start\": \"bun dist/index.js\" или просто \"bun run start\", а \"dev\": \"bun --watch src/index.ts\" — те же имена скриптов продолжают работать через bun run",
      "Оставить node в скриптах, но добавить поле \"bun\", переопределяющее каждую команду",
      "Bun игнорирует скрипты package.json, поэтому start/dev должны переехать в раздел tasks в bunfig.toml"
    ],
    "correctIndex": 1,
    "explanation": "Bun — это drop-in запускатель команд: bun run <script> выполняет скрипты package.json точно как npm run, а сам bun запускает файлы, которые запускал Node. Для обычных случаев переименования скриптов или дополнительной конфигурации не нужно.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Какие devDependencies обычно становятся ненужными после миграции TypeScript CLI с Node на Bun?",
    "options": [
      "Все devDependencies, поскольку Bun поставляет собственные копии тестовых фреймворков",
      "Сам TypeScript, потому что bun run выполняет полную проверку типов вместо tsc",
      "Загрузчики в стиле ts-node/tsx/esbuild-register (и часто отдельный шаг транспиляции), потому что bun run напрямую выполняет .ts/.tsx",
      "В частности nodemon, потому что у bun run нет эквивалента, а режим watch не поддерживается"
    ],
    "correctIndex": 2,
    "explanation": "Встроенный транспилятор Bun убирает необходимость в TS-загрузчике во время выполнения; проверка типов по-прежнему принадлежит tsc в CI. Режим наблюдения покрывает bun --watch, поэтому остальные утверждения не выдерживают критики.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "typescript"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "В шаблоне Bun.Glob в чём разница между '*' и '**' как сегментами пути?",
    "options": [
      "'*' соответствует и поперёк каталогов; '**' — просто алиас, сохранённый для совместимости",
      "'**' соответствует ровно двум сегментам пути, где '*' — одному",
      "'*' — литеральная звёздочка в шаблонах Glob; шаблоном действует только '**'",
      "'*' соответствует любым символам внутри одного сегмента пути (никогда не пересекая '/'), а сегмент '**' соответствует нулю или более целым сегментам пути"
    ],
    "correctIndex": 3,
    "explanation": "Glob следует обычной семантике minimatch: * остаётся внутри одного сегмента, ** охватывает сегменты (поэтому 'src/**/*.ts' также соответствует файлам прямо в src/). Описания литеральной звёздочки и фиксированного числа неверны.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Что меняет второй (seed) аргумент Bun.hash(value, seed) в результате?",
    "options": [
      "Он задаёт зерно алгоритму хеширования, поэтому один и тот же ввод даёт разные числа при разных seed — полезно избегать коллизий hash-flooding, подобранных против известного значения по умолчанию",
      "Он дописывает seed к входной строке перед хешированием, а seed 0 отключает хеширование",
      "Он выбирает криптографический алгоритм вроде sha256, когда seed — строка",
      "Ненулевой seed заставляет Bun.hash возвращать hex-строку вместо числа"
    ],
    "correctIndex": 0,
    "explanation": "Bun.hash принимает необязательное числовое зерно, которое возмущает (по-прежнему некриптографический, по-прежнему 32-битный) хеш. Это не выбор алгоритма, и хеш никогда не становится безопасным для паролей.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "В package.json зависимости что делает условие \"bun\" внутри её карты \"exports\", когда Bun разрешает импорт?",
    "options": [
      "Помечает пакет как только для Bun и заставляет другие среды выполнения отказаться его устанавливать",
      "Разрешатель Bun выбирает цель экспорта под условием \"bun\" (предпочтительно перед общими/по умолчанию условиями), позволяя пакетам поставлять точку входа специально для Bun",
      "Указывает Bun упаковывать этот пакет через Bun.build, даже если в другом месте он помечен external",
      "Ограничивает пакет браузерными бандлами, собираемыми только во время сборки с target: 'bun'"
    ],
    "correctIndex": 1,
    "explanation": "Условия экспорта сопоставляются во время разрешения с активной целью/ средой выполнения: под Bun побеждает условие bun, в браузерном бандле побеждают условия browser/default. Никакого ограничения при установке это не подразумевает.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Когда Bun разрешает относительный импорт каталога вида import x from './lib', какие запасные варианты он пробует после точных файлов?",
    "options": [
      "Сразу бросает ERR_MODULE_NOT_FOUND, потому что импорты каталогов не поддерживаются",
      "Перенаправляет поиск в node_modules, трактуя './lib' как имя пакета",
      "Проверяет расширения файлов (такие как .ts/.tsx/.js/.jsx/.mjs/.cjs и .json), а затем точки входа каталога вида ./lib/index.* и поля входа package.json",
      "Пробует только './lib/index.js', в точности как устаревшее разрешение CommonJS в Node"
    ],
    "correctIndex": 2,
    "explanation": "Разрешатель Bun учитывает расширения и индексы (надмножество правил Node ESM), поэтому импорты без расширения и каталогов работают под bun run. Для относительных спецификаторов он не проваливается в node_modules.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Что выводится? const out = await $`printf 'a\\nb\\n'`.text(); console.log(JSON.stringify(out))",
    "options": [
      "\"a\\nb\\n\" — .text() точно сохраняет stdout, включая завершающий перевод строки",
      "\"a b\" — переводы строк в stdout сворачиваются методом .text() в пробелы",
      "undefined — вывод printf уходит в stderr оболочки, а не в stdout",
      "\"a\\nb\" — .text() возвращает обрезанный stdout, поэтому завершающий перевод строки исчез, а внутренний остался"
    ],
    "correctIndex": 3,
    "explanation": ".text() собирает stdout и обрезает окружающие пробельные символы, что объясняет отсутствие завершающего перевода строки; внутренний перевод строки — это данные, а не обрезка. printf пишет в stdout, как и echo.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "const p = Bun.spawn(['sleep', '5']); p.kill(); await p.exited; — к чему разрешится p.exited и насколько быстро?",
    "options": [
      "Разрешится быстро (не через 5 с) в сигнал убийства, например строку 'SIGTERM', поскольку дочерний процесс был завершён",
      "Разрешится через полные 5 секунд с кодом выхода 0, потому что kill() лишь запрашивает завершение при выходе",
      "Отклонится с Error, потому что убийство процесса заставляет exited отклониться",
      "Никогда не разрешится; убитый процесс нужно вместо этого собирать через spawnSync"
    ],
    "correctIndex": 0,
    "explanation": "kill() завершает дочерний процесс, поэтому exited устанавливается сразу с сигналом, его завершившим (по умолчанию SIGTERM), а не кодом выхода. sleep никогда не завершится.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "export const add = (a: number, b: number) => a + b; console.log(add(2, 3)); — под bun run это выводит:",
    "options": [
      "undefined — стрелочные функции с типизированными параметрами стираются",
      "5 — аннотации сняты, и стрелочная функция выполняется как обычный JavaScript",
      "ReferenceError, потому что Bun не находит экспортированную привязку",
      "TypeError при запуске, потому что числовым аннотациям нужна схема времени выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Транспиляция удаляет аннотации : number и нормально выполняет функцию; 2 + 3 равно 5. Стирание затрагивает только типы, никогда не значения времени выполнения.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "const s = 'x' satisfies string; console.log(typeof s); под bun run выводит:",
    "options": [
      "\"object\" — satisfies оборачивает значение в объект-дескриптор типа",
      "undefined — s стёрта как объявление только типов",
      "\"string\" — satisfies оставляет значение нетронутым, поэтому s по-прежнему строка 'x'",
      "Бросает исключение при запуске, потому что satisfies требует строгого режима tsconfig"
    ],
    "correctIndex": 2,
    "explanation": "satisfies не выполняет преобразований во время выполнения: привязка хранит исходную строку. Проверяет её против типа только компилятор; во время выполнения ничего не оборачивается, не стирается и не зависит от строгого режима.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "test('cleanup', () => { expect(log).toEqual(['start', 'done']); }) после log.push('start'); log.push('done'); — результат?",
    "options": [
      "Провал — toEqual работает только для обычных объектов, а не массивов",
      "Провал — массивы нужно сравнивать вместо этого с toContainEqual поэлементно",
      "Проходит только если log заморожен, иначе toEqual сравнивает по ссылке",
      "Проходит — toEqual глубоко сравнивает содержимое массива, и обе стороны — ['start', 'done']"
    ],
    "correctIndex": 3,
    "explanation": "toEqual выполняет рекурсивное структурное равенство, включая массивы; идентичность ссылок — работа toBe. Требования заморозки нет.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "const f = mock((x: number) => x * 2); f(21); expect(f).toHaveBeenCalledWith(42); — что происходит?",
    "options": [
      "Утверждение проваливается — мок был вызван с 21 (его аргументом), а не с его возвращаемым значением 42",
      "Утверждение проходит — toHaveBeenCalledWith сравнивает с возвращаемыми значениями",
      "Утверждение проваливается при разборе, потому что моки не могут принимать типизированные параметры",
      "Утверждение проходит только после await f, поскольку вызовы моков записываются асинхронно"
    ],
    "correctIndex": 0,
    "explanation": "toHaveBeenCalledWith проверяет записанные аргументы вызовов: f был вызван с 21. Типизированные параметры стираются до записи моком чего-либо, а запись синхронна.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "afterAll(() => { cleaned = true; }); test('a', () => {}); test('b', () => { expect(cleaned).toBe(false); }); — что происходит?",
    "options": [
      "Тест b проваливается, потому что afterAll по умолчанию выполняется перед каждым тестом в файле",
      "Оба теста проходят: afterAll ещё не выполнялся во время выполнения теста b, поэтому cleaned там по-прежнему false",
      "Тест b проходит, но cleaned проверяется снова после набора и проваливает весь файл",
      "Файл даёт ошибку при сборе, потому что afterAll должен быть внутри блока describe"
    ],
    "correctIndex": 1,
    "explanation": "afterAll выполняется один раз после завершения всех тестов в своей области, поэтому во время теста b он ещё не выполнялся. Его можно регистрировать на уровне файла; обёртка describe не требуется.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "При файле .env с A=1 и B=$A под bun run чему равен process.env.B?",
    "options": [
      "Литеральной строке '$A' — значения .env никогда не разворачиваются",
      "undefined — B отбрасывается, потому что ссылается на другую переменную",
      "\"1\" — Bun разворачивает ссылки $A в значениях .env, используя уже загруженные переменные",
      "Ошибке при запуске: разворачивание переменных в .env не поддерживается и роняет Bun"
    ],
    "correctIndex": 2,
    "explanation": "Загрузчик dotenv в Bun разворачивает ссылки $VAR в значениях относительно уже построенного окружения, в традиции dotenv. Поэтому B в итоге становится '1', а не сырым текстом $A.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "`EMPTY= bun run app.ts` (EMPTY задана пустой строкой в оболочке) при .env, содержащем EMPTY=from-file — process.env.EMPTY равен:",
    "options": [
      "\"from-file\" — .env всегда переопределяет окружение оболочки",
      "undefined — пустые переменные оболочки удаляются перед загрузкой Bun .env",
      "\"from-file\" только если NODE_ENV=development, иначе пусто",
      "\"\" — переменная, уже присутствующая в настоящем окружении (даже пустая), побеждает файлы .env"
    ],
    "correctIndex": 3,
    "explanation": "Присутствие, а не непустота, решает приоритет: экспортированная пустая переменная по-прежнему считается заданной, поэтому значение .env её не перезаписывает. Это соответствует правилу «оболочка побеждает» и для непустых значений.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "await Bun.write('dir/sub/out.txt', 'x'); await Bun.file('dir/sub/out.txt').text(); — во второй await разрешится в:",
    "options": [
      "\"x\" — Bun.write создал родительские каталоги, записал файл, а ленивый BunFile затем читает его обратно",
      "Отклонится с ENOENT, потому что Bun.write не создаёт промежуточные каталоги",
      "\"x\" только после Bun.sleep(0), поскольку записи асинхронно сбрасываются по таймеру",
      "Сам дескриптор BunFile, потому что .text() на только что записанном файле сокращается"
    ],
    "correctIndex": 0,
    "explanation": ".text() выполняет настоящее чтение файла, созданного Bun.write (с автоматическим созданием родительских каталогов). Искусственной задержки между писателем и читателем в одном процессе нет.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "const f = Bun.file('data.bin'); console.log(f.size); выполнено, когда data.bin — файл из 4 байтов — выводит:",
    "options": [
      "undefined — size доступен только после await .arrayBuffer()",
      "4 — BunFile.size сообщает длину в байтах из метаданных файловой системы без чтения содержимого",
      "Promise для размера, поскольку все чтения BunFile асинхронны",
      "Строку '4 bytes', отформатированную для отображения"
    ],
    "correctIndex": 1,
    "explanation": "size — синхронное свойство-метаданные ленивого BunFile (в стиле stat), поэтому выводится число 4. Асинхронная часть — чтение содержимого, а не метаданные.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "const r = await $`echo out; exit 3`.nothrow(); console.log(r.exitCode, r.stdout.toString()); — выводит:",
    "options": [
      "Строка всё равно бросает, потому что nothrow() подавляет только вывод stderr",
      "0 и 'out\\n' — nothrow() маскирует настоящий код выхода под успех",
      "3, затем 'out\\n' — nothrow() возвращает ShellOutput вместо броска при ненулевом выходе",
      "3, затем undefined — stdout доступен только при успешном завершении команды"
    ],
    "correctIndex": 2,
    "explanation": "nothrow() превращает ненулевой выход в проверяемый результат: присутствуют и exitCode 3, и захваченный stdout 'out\\n'. Без nothrow() Bun.$ вместо этого бросает ShellError.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "New Worker('./job.ts'), где job.ts содержит self.onmessage = (e) => { /* тяжёлая CPU-работа */ }; главный поток вызывает w.postMessage('go') и сразу логирует 'main free' — порядок событий?",
    "options": [
      "Строка лога ждёт завершения Worker, потому что postMessage блокируется до обработки",
      "Бросается ошибка, потому что Worker не могут запускать входные файлы TypeScript",
      "Главный поток также выполняет работу, дублированную на обоих потоках",
      "'main free' логируется сразу; тяжёлая работа выполняется на потоке Worker, не блокируя цикл событий главного потока"
    ],
    "correctIndex": 3,
    "explanation": "postMessage — асинхронный fire-and-forget: главный поток сразу продолжается, пока Worker параллельно выполняет свой onmessage. Worker напрямую принимают исходники .ts.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Главный поток: const buf = new ArrayBuffer(8); w.postMessage(buf, [buf]); console.log(buf.byteLength); в главном потоке — выводит:",
    "options": [
      "0 — передача буфера отсоединила его на стороне отправителя, хотя Worker получил целые 8 байтов",
      "8 — postMessage всегда клонирует, списки передачи Bun игнорирует",
      "8, но буфер заморожен, и любая запись в него бросает исключение",
      "Бросается TypeError, потому что передача ArrayBuffer требует SharedArrayBuffer"
    ],
    "correctIndex": 0,
    "explanation": "Список передачи переносит владение: буфер отправителя делается пустым (byteLength 0), пока Worker владеет полными данными. SharedArrayBuffer — механизм разделения без передачи и не требует передачи через postMessage.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "const stream = Bun.file('big.log').stream(); const reader = stream.getReader(); const { value } = await reader.read(); — value это:",
    "options": [
      "Весь файл, декодированный одной строкой, потому что stream() буферизует внутри",
      "Чанк файла в виде Uint8Array произвольного, выбранного реализацией размера (не обязательно весь файл и не строка)",
      "BunFile, представляющий только этот чанк, на котором затем снова вызывают .text()",
      "undefined при первом чтении, когда файл большой; чанки начинаются только после reader.ready"
    ],
    "correctIndex": 1,
    "explanation": ".stream() отдаёт бинарные чанки (Uint8Array) размером, определяемым средой выполнения; сборку текста или полного буфера вы делаете сами через reader или приёмник. Никакого барьера .ready не существует.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "for await (const chunk of Bun.file('big.log').stream()) { total += chunk.byteLength; } — total в итоге равен:",
    "options": [
      "Числу чанков, потому что chunk.byteLength для файловых потоков всегда 1",
      "Только размеру первого чанка, поскольку цикл останавливается после одной итерации",
      "Точному размеру big.log в байтах, просуммированному по всем чанкам, как бы их ни решила разделить среда выполнения",
      "undefined, потому что асинхронная итерация по файловым потокам не поддерживается"
    ],
    "correctIndex": 2,
    "explanation": "Длины чанков в байтах суммируются в размер файла независимо от границ чанков, которые являются деталью реализации. byteLength — настоящая длина каждого чанка, а не константа.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "const w = new Worker('./w.ts'); w.onmessage = (e) => console.log('got', e.data); w.postMessage({ n: 7 }); Worker отвечает, отправив 'pong' — главный поток логирует:",
    "options": [
      "'got', затем исходный объект { n: 7 }, автоматически возвращённый эхом",
      "Ничего — onmessage на главном потоке срабатывает только при ошибках, ответам нужен addEventListener('message')",
      "Ошибку, потому что объекты отправлять нельзя, только строки",
      "'got pong' — обработчик получает событие, чьё data — то, что Worker отправил обратно, здесь строка 'pong'"
    ],
    "correctIndex": 3,
    "explanation": "Сообщения Worker — симметричное событийное структурированное клонирование: в обе стороны можно отправлять всё клонируемое (включая объекты). onmessage — это и есть канал ответов.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "bun remove cowsay в проекте, где cowsay указан в зависимостях и установлен — после этого:",
    "options": [
      "cowsay исчез из зависимостей package.json, из bun.lock, а его папка удалена из node_modules",
      "cowsay остаётся в node_modules до следующего bun install, но package.json обновляется сразу",
      "Меняется только bun.lock; package.json командой remove никогда не редактируется",
      "Bun отказывается, потому что глобально установленные пакеты нельзя удалять из проекта"
    ],
    "correctIndex": 0,
    "explanation": "remove за одну операцию обновляет манифест, lock-файл и установленное дерево, как npm uninstall. Папка не остаётся на текущую сессию.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "В package.json есть \"trustedDependencies\": [\"esbuild\"], и вы выполняете bun install — что происходит с postinstall-скриптом esbuild?",
    "options": [
      "Bun по-прежнему его пропускает; trustedDependencies влияет только на вывод bun pm trust",
      "Bun выполняет скрипт жизненного цикла esbuild при установке, потому что пакет явно доверен в манифесте",
      "Bun выполняет скрипты каждого пакета, потому что одна доверенная запись глобально включает скрипты",
      "Скрипт выполняется только в глобальных установках, а не в проектных"
    ],
    "correctIndex": 1,
    "explanation": "Указание пакета в trustedDependencies — декларативный, коммитящийся способ одобрить его скрипты жизненного цикла; скрипты пакетов, не указанных в списке, остаются заблокированы. Доверие — попакетное, а не глобальное.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./a.ts', './b.ts'], outdir: './out' }), где a.ts импортирует shared.ts, а b.ts — нет, при выключенном splitting в out/ содержится:",
    "options": [
      "Один объединённый файл, объединяющий обе точки входа в единый бандл",
      "a.js плюс отдельный общий файл чанка, который b.js также импортирует во время выполнения",
      "Два выходных файла точек входа (a.js и b.js), каждый самодостаточен, с общим кодом, встроенным только в a.js",
      "Ничего, потому что несколько точек входа требуют splitting: true"
    ],
    "correctIndex": 2,
    "explanation": "Без разбиения каждая точка входа упаковывается независимо (встраивая то, что импортирует); несколько точек входа — норма, дополнительный флаг не нужен. Общие чанки — то, что добавляет splitting.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./i.ts'], outdir: './out', format: 'cjs' }) — out/i.js начинается с обёрток модулей на основе:",
    "options": [
      "Синтаксиса ESM import/export с расширением .js, идентичного выводу по умолчанию",
      "Обёртки iife, присваивающей всё в window или globalThis",
      "Объявлений TypeScript, излучаемых рядом с JavaScript для каждого модуля",
      "CommonJS exports/require: упакованные модули используют require() и module.exports вместо операторов import/export"
    ],
    "correctIndex": 3,
    "explanation": "format: 'cjs' излучает CommonJS, чтобы обычный node/bun require() мог загрузить бандл без type: module. Объявления не являются частью вывода Bun.build.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "import msg from './msg.txt' с загрузчиком для .txt, заданным как 'text' (по умолчанию в бандле), msg.txt содержит 'hi' — упакованный код видит msg как:",
    "options": [
      "Строку 'hi', встроенную во время сборки",
      "Дескриптор BunFile, на котором нужно await-ить .text() во время выполнения",
      "Имя файла './msg.txt' как строку URL для fetch",
      "Объект { default: 'hi' }, требующий деструктуризации во всех случаях"
    ],
    "correctIndex": 0,
    "explanation": "Текстовый загрузчик встраивает содержимое файла как строковую константу (с экспортом по умолчанию, импортируется как само значение). Дескрипторы BunFile — API времени выполнения, а не то, что производит упакованный текстовый импорт.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'ts' }).transformSync(\"import x from './x'; export const y: number = 1;\").code содержит:",
    "options": [
      "require('./x'), переписанный CommonJS, потому что транспилятор по умолчанию целится в CJS",
      "\"export const y = 1;\" (типы сняты) и оператор импорта, сохранённый как import, поскольку он уже валидный JavaScript",
      "Только экспортированное значение, с импортами, удалёнными как мёртвый код",
      "Исходный TypeScript без изменений, потому что transformSync только минифицирует пробелы"
    ],
    "correctIndex": 1,
    "explanation": "Транспилятор снимает типы и оставляет модульный синтаксис как есть (цели bun/node способны на ESM); он не понижает до require() и не отбрасывает импорты с побочными эффектами.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'tsx', jsx: { runtime: 'automatic', importSource: 'react' } }).transformSync('<div/>;').code использует:",
    "options": [
      "React.createElement, потому что автоматическая среда применяется только внутри .tsx-файлов на диске",
      "Вызовы h() из 'preact' независимо от importSource",
      "Вызовы jsx(), импортируемые из 'react/jsx-runtime', потому что автоматическая среда излучает вызовы фабрики вместо React.createElement",
      "Сырой JSX, оставленный в выводе для трансформации браузером"
    ],
    "correctIndex": 2,
    "explanation": "Опции jsx полностью определяют излучение для строковых трансформаций: автоматическая среда + importSource react означают вызовы jsx()/jsxs() из react/jsx-runtime — одинаково в памяти и из файлов.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "FROM oven/bun:1 AS base ... финальный образ COPY --from=base /app/node_modules ./node_modules — зачем копировать node_modules отдельным слоем?",
    "options": [
      "Потому что Bun не может устанавливать в финальный образ; node_modules должен строиться только в базовой стадии",
      "Чтобы спрятать node_modules от приложения во время выполнения, монтируя его только для чтения",
      "Чтобы финальный образ полностью пропускал bun install, даже когда зависимости были добавлены",
      "Слои зависимостей меняются редко, поэтому Docker повторно использует закэшированный слой установки, пока не изменятся package.json/bun.lock, делая быстрыми пересборки и деплои без изменений зависимостей"
    ],
    "correctIndex": 3,
    "explanation": "Смысл — в кэшировании слоёв: сначала копируются манифесты и установка происходит в собственном слое, так что только изменения исходников пересобирают дешёвые верхние слои. Новые зависимости инвалидируют этот слой и переустанавливаются как обычно.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "bun build --compile ./main.ts --outfile app && ./app выводит вывод программы и завершается с 0 на машине без установленного Bun — бинарь содержит:",
    "options": [
      "Упакованный JavaScript плюс встроенную среду выполнения Bun/JavaScriptCore, поэтому выполняется автономно без бинаря bun",
      "Только байткод, который по-прежнему запускает исполняемый файл bun, разрешаемый из PATH во время выполнения",
      "Скомпилированный нативный перевод TypeScript через инструментарий компилятора C++",
      "Исходный main.ts с шебангом #!/usr/bin/env bun, полагаясь на то, что ОС найдёт Bun"
    ],
    "correctIndex": 0,
    "explanation": "--compile производит один исполняемый файл со встроенными средой выполнения и бандлом; он самодостаточен (поэтому такие бинари и сравнительно велики). Bun в PATH не нужен.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Bun.serve({ port: 3000, fetch(req) { return new Response('port:' + req.url.includes(':3000')); } }), при обращении по http://localhost:3000/x возвращает тело:",
    "options": [
      "'port:false' — req.url никогда не содержит порт, только путь и запрос",
      "'port:true' — строка URL запроса включает authority :3000, на который он был отправлен",
      "Бросает исключение, потому что req.url — объект URL без includes()",
      "Тело — 'port:' плюс undefined, поскольку includes() возвращает undefined для отсутствующего текста"
    ],
    "correctIndex": 1,
    "explanation": "req.url — полная строка URL запроса (схема, хост, порт, путь), поэтому includes(':3000') истинно для запроса на порт 3000. Объектам URL понадобились бы .href/.toString(), но Request.url в Fetch API — строка.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "routes: { '/files/:name.:ext': (req) => new Response(req.params.name + '|' + req.params.ext) } — GET /files/report.pdf возвращает:",
    "options": [
      "'report.pdf|' — в сегменте захватывается только первый :параметр, :ext остаётся пустым",
      "'undefined|undefined' — params требуют, чтобы сегмент был ровно одним параметром",
      "'report|pdf' — шаблон захватывает два параметра внутри одного сегмента, разделённых точкой",
      "404, потому что точки в шаблонах маршрутов трактуются маршрутизатором Bun как расширения файлов"
    ],
    "correctIndex": 2,
    "explanation": "Шаблоны маршрутов Bun поддерживают несколько :параметров в одном сегменте, разделённых буквальным текстом (здесь точкой); оба захвата заполняют req.params. Точки в routes не имеют особого суффиксного значения.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Bun.serve({ routes: { '/a': new Response('A') }, fetch: () => new Response('fallback') }) — GET /b возвращает:",
    "options": [
      "'A' — первый статический маршрут побеждает для каждого несовпавшего пути",
      "404 с пустым телом, потому что routes отключает откат fetch",
      "'A' только для GET и зависание для других методов на несовпавших путях",
      "'fallback' — несовпавшие пути проваливаются в обработчик fetch, когда он предоставлен"
    ],
    "correctIndex": 3,
    "explanation": "Статические маршруты проверяются первыми; всё, что они пропустили, уходит в fetch, если он определён (иначе Bun отвечает 404). routes и fetch дополняют, а не исключают друг друга.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "const u = new URL(req.url); u.searchParams.get('q') для GET /s?q=bun+test возвращает:",
    "options": [
      "'bun test' — URLSearchParams декодирует '+' как пробел в строке запроса",
      "'bun+test' — searchParams возвращает сырое закодированное значение запроса",
      "null — '+' недопустим в значении запроса, и get() отклоняет пару",
      "'bun test' только после ручного применения decodeURIComponent к результату"
    ],
    "correctIndex": 0,
    "explanation": "searchParams.get уже URL-декодирует (включая '+' → пробел по application/x-www-form-urlencoded). Повторное применение decodeURIComponent привело бы к двойному декодированию, например неверно превратив '%2520'.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "В обработчике message(ws, message) эхо через ws.send(message), когда message пришло текстом — что видит клиент в onmessage?",
    "options": [
      "Сообщение, разосланное каждому подписанному сокету, включая отправителя",
      "Текстовое сообщение с тем же строковым содержимым, доставленное только отправителю ws",
      "Blob, потому что эхо от сервера всегда приходит бинарным",
      "Ничего — для эха нужен ws.publish('direct', message)"
    ],
    "correctIndex": 1,
    "explanation": "ws.send адресует ровно тот сокет и сохраняет текстовую/бинарную природу нагрузки (строка отправляется текстом). Рассылка — территория publish/subscribe.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "ws.send(new TextEncoder().encode('héllo')) с сервера — браузерный клиент получает:",
    "options": [
      "Текстовое сообщение 'héllo', потому что Bun обнаруживает UTF-8 в нагрузках Uint8Array",
      "Ошибку: ws.send в Bun принимает только строки",
      "Бинарные данные (ArrayBuffer/Blob в onmessage), декодирующиеся в UTF-8 байты 'héllo', а не текстовое сообщение",
      "Литеральное строковое представление массива, вроде '[104,195,169]'"
    ],
    "correctIndex": 2,
    "explanation": "Нагрузки Uint8Array по замыслу отправляются бинарными кадрами; получатель их декодирует. ws.send одинаково принимает строки, ArrayBuffer-ы и типизированные массивы.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Клиентский сокет вызывает ws.close(4001, 'going away') в Bun — что наблюдает серверный обработчик close?",
    "options": [
      "Только код 1000, потому что пользовательские коды нормализуются Bun.serve",
      "Обработчик close никогда не срабатывает при закрытиях, инициированных клиентом, только при остановке сервера",
      "close срабатывает с текстом последнего сообщения вместо кода/причины",
      "Семантику ws.close(ws, code, reason): колбэк close получает код 4001 и причину 'going away' для этого соединения"
    ],
    "correctIndex": 3,
    "explanation": "Колбэк close(ws, code, reason) показывает код и причину другой стороны (4001 входит в прикладной диапазон 4000-4999). Закрытия, инициированные клиентом, — нормальный случай.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "db.query('SELECT ? AS v').get('x') — возвращаемый объект строки:",
    "options": [
      "{ v: 'x' } — привязанный параметр становится значением столбца под своим алиасом SELECT",
      "{ '?': 'x' } — столбцы без алиаса сохраняют имена плейсхолдеров",
      "['x'] — .get() возвращает позиционные массивы, если не задан .asObject (такой вещи нет)",
      "null, потому что SELECT без FROM не может вернуть строку в bun:sqlite"
    ],
    "correctIndex": 0,
    "explanation": "SQLite нормально вычисляет SELECT-ы только из параметров, а строка — обычный объект, ключуемый именами столбцов/алиасами, как каждая строка bun:sqlite. Деструктуризация { v } даёт 'x'.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "const insert = db.query('INSERT INTO t VALUES (?)'); insert.run(1); insert.run(2); SELECT id FROM t — повторное использование statement означает:",
    "options": [
      "Только вторую строку, потому что повторный запуск подготовленного statement заменяет первую",
      "Две строки (1 и 2), вставленные при одной подготовке: SQLite разбирает/планирует один раз, а каждый .run() привязывает свежие значения",
      "Ошибку на втором .run(): подготовленные statement в bun:sqlite одноразовые",
      "Оба запуска вставляют значение 1, потому что привязки липнут от первого вызова"
    ],
    "correctIndex": 1,
    "explanation": "Подготовленные statement созданы для повторного использования со свежими привязками на каждый вызов; именно в этом их смысл производительности. Ничего от первой привязки во второй .run() не переносится.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "dlopen('./libm.so', { hypot: { args: ['f64', 'f64'], returns: 'f64' } }), затем lib.symbols.hypot(3, 4) для C hypot — результат:",
    "options": [
      "Бросает исключение, потому что возвратам f64 нужны вызовы конструктора FFIType.f64()",
      "undefined, пока вы не объявите символ сначала через FFIType.fun",
      "5 как число JavaScript — f64 маршалится в тип JS-числа в обе стороны",
      "BigInt 5n, потому что все плавающие результаты FFI расширяются до BigInt"
    ],
    "correctIndex": 2,
    "explanation": "Двойные числа с плавающей точкой напрямую отображаются в JS-числа; строковых имён типов в сигнатуре достаточно, обёртка FFIType.fun для обычной функции не нужна. BigInt — для 64-битных целых.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Передача JS-колбэка в bun:ffi для C-функции, принимающей void (*cb)(int): при args, объявленных типом колбэка, JS-функция получает:",
    "options": [
      "Дескриптор-указатель, который нужно разыменовать через toArrayBuffer перед чтением int",
      "Promise, потому что колбэки автоматически пересекают асинхронную границу",
      "Возвратный адрес C-функции строкой вместо значения int",
      "Обычное число JavaScript для аргумента int, синхронно вызываемое из нативного вызова, например cb(41) вызывает ваш (n) => ... с n === 41"
    ],
    "correctIndex": 3,
    "explanation": "Колбэки FFI синхронно маршалят аргументы по объявленным типам; int приходит числом JS. Указатели-как-числа появляются, только когда объявленный тип — указательный.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "const lib = dlopen('./x.so', { f: { args: [], returns: 'void' } }); lib.close(); затем lib.symbols.f() — поведение:",
    "options": [
      "Бросает ошибку, потому что библиотека закрыта (dlclose), и её символы больше нельзя вызывать",
      "Продолжает работать — close() отключает только перечисление символов, а не вызовы",
      "Молча возвращает undefined, поскольку закрытая библиотека трактуется как заглушка",
      "Роняет процесс segfault-ом, который нельзя поймать"
    ],
    "correctIndex": 0,
    "explanation": "close() выгружает разделяемую библиотеку, поэтому вызов через устаревший символ — это ошибка, которую Bun поднимает, а не undefined behavior. Защиты существуют именно чтобы этого не было segfault.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "import { Readable } from 'node:stream'; Readable.from(['a', 'b']), потребляемый через for await под Bun, выдаёт:",
    "options": [
      "Ничего — node:stream не реализован под Bun и бросает исключение при импорте",
      "'a', затем 'b' — взаимосовместимость потоков Node работает, асинхронная итерация отдаёт строки-чанки",
      "Один склеенный чанк 'ab', потому что Bun буферизует чтения потоков",
      "Бесконечный цикл пустых строк, пока итератор не будет закрыт вручную"
    ],
    "correctIndex": 1,
    "explanation": "Bun реализует поверхность потоков Node, используемую обычным кодом, включая Readable.from и асинхронную итерацию. Чанки приходят поэлементно по мере производства.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "const e = new EventEmitter(); e.on('x', (v) => console.log(v)); e.emit('x', 9); под Bun выводит:",
    "options": [
      "Ничего — emit() является no-op, когда Bun не обнаруживает прикреплённого I/O-дескриптора",
      "Бросает ERR_EVENT_EMITTER_NOT_IMPLEMENTED для имени события 'x'",
      "9 — семантика node:events EventEmitter реализована, слушатели синхронно срабатывают с излучёнными аргументами",
      "9, но только после await-тика, потому что emit планируется асинхронно"
    ],
    "correctIndex": 2,
    "explanation": "emit у EventEmitter синхронен и в Node, и в Bun; слушатель выполняется во время вызова emit(). Голому эмиттеру I/O-дескриптор не нужен.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "import fs from 'node:fs'; fs.readFileSync('./cfg.json', 'utf8') под Bun:",
    "options": [
      "Бросает исключение, потому что в Bun реализован только асинхронный API fs/promises",
      "Возвращает Promise, который нужно await-ить, несмотря на суффикс Sync",
      "Возвращает BunFile вместо строки, потому что node:fs шиммируется на Bun.file",
      "Работает синхронно и возвращает содержимое файла строкой — node:fs относится к реализованным встроенным модулям"
    ],
    "correctIndex": 3,
    "explanation": "Синхронные API node:fs реализованы (API BunFile — идиоматичный быстрый путь, а не шим, навязанный вызывающим node:). readFileSync напрямую возвращает декодированную строку.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Скрипт package.json \"dev\": \"nodemon --exec ts-node src/index.ts\", мигрированный на Bun, обычно становится просто:",
    "options": [
      "\"dev\": \"bun --watch src/index.ts\" — Bun напрямую запускает TS-точку входа и перезапускает её при изменении файла, заменяя и nodemon, и ts-node",
      "\"dev\": \"bunx nodemon --exec bun src/index.ts\" — nodemon по-прежнему нужен как наблюдатель",
      "\"dev\": \"node --watch src/index.ts\" — содержимое скриптов при миграции на Bun никогда не меняется",
      "\"dev\": \"bun run --transpile-only src/index.ts\" — флаг ts-node, который Bun сохранил для совместимости"
    ],
    "correctIndex": 0,
    "explanation": "bun --watch — встроенный запускатель режима наблюдения, а Bun транспиллирует .ts на лету, поэтому два внешних инструмента выпадают. Эмуляции ts-node с --transpile-only не требуется.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "jest.config.js с трансформацией ts-jest, мигрированный на bun test — что происходит с настройкой трансформации?",
    "options": [
      "ts-jest нужно сохранить и зарегистрировать через раздел [test] transform в bunfig.toml",
      "Она становится ненужной: bun test нативно транспиллирует TS-тестовые файлы, а глобальные объекты/матчеры в стиле Jest, используемые вашими тестами, продолжают работать через совместимость bun:test",
      "Bun test отказывается от .ts-тестов, если запись трансформации ts-jest не переименовать в bun-transform",
      "Весь конфиг нужно преобразовать в vitest.config.ts, чтобы Bun запустил набор"
    ],
    "correctIndex": 1,
    "explanation": "Конвейер трансформации не нужен, потому что транспиляция присуща среде выполнения; важные концепции Jest-конфига (глобалы, матчеры, моки) предоставляет bun:test. Написание vitest-конфига было бы сменой фреймворков, а не миграцией.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "bun-test"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Приложение Express, минимально мигрированное на Bun, сохраняет свои маршруты; наименьшее изменение серверной точки входа обычно:",
    "options": [
      "Переписать каждый обработчик маршрута на Fetch API, потому что Express нельзя импортировать под Bun",
      "Заменить express() на Bun.serve() и полностью удалить зависимость Express",
      "Запустить ту же точку входа через bun (bun run index.js / bun index.ts) или заменить вызов прослушивания на Bun.serve — сам Express работает при совместимости Bun с Node",
      "Ничего не может остаться: у Bun вообще нет совместимости HTTP-сервера"
    ],
    "correctIndex": 2,
    "explanation": "Bun реализует достаточно node:http и прочего, чтобы Express запускался как есть; команды внедряют Bun.serve инкрементально для новых эндпоинтов. Утверждение, что Express нельзя даже импортировать, противоречит его слою совместимости с Node.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "http-server"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "[...new Bun.Glob('*.{js,ts}').scanSync({ cwd: '.' })] в папке с a.js, b.ts, c.json, sub/d.ts — результат (порядок aside):",
    "options": [
      "['a.js', 'b.ts', 'sub/d.ts'] — '*' по умолчанию пересекает подкаталоги",
      "['a.js', 'b.ts', 'c.json'] — скобочные группы соответствуют любому расширению в папке",
      "[] — scanSync работает только с шаблонами '**'",
      "['a.js', 'b.ts'] — развёртывание скобок соответствует обоим расширениям, а '*' не спускается в sub/"
    ],
    "correctIndex": 3,
    "explanation": "Скобки разворачиваются в альтернативы (js или ts) внутри одного сегмента; спуск требует '**/', а c.json не соответствует ни одной альтернативе. scanSync — синхронный вариант сканирования.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Bun.hash('a') === Bun.hash('a') и Bun.hash('a') !== Bun.hash('b') (за исключением подлинной 32-битной коллизии) — эта детерминированность делает Bun.hash подходящим для:",
    "options": [
      "Ключей кэша, шардирования и обнаружения изменений внутри запуска — быстрого, стабильного, некриптографического отпечатка, никогда не для хранения секретов или паролей",
      "Проверки паролей, потому что детерминированные хеши можно сравнивать для входа",
      "Цифровых подписей, поскольку любой может пересчитать хеш для проверки авторства",
      "Соли, потому что сам вывод хеша служит случайным секретом на каждый запуск приложения"
    ],
    "correctIndex": 0,
    "explanation": "Хеш по умолчанию — быстрый 32-битный отпечаток: тот же ввод, тот же вывод, тривиально подделываемый и склонный к коллизиям. Такой профиль подходит кэшам/картам, и только состязательные машинные настройки требуют вместо этого настоящего KDF/хеша.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "new Bun.Glob('SRC/*.ts').match('src/app.ts') возвращает false по умолчанию, потому что:",
    "options": [
      "match() приводит шаблоны к нижнему регистру, а пути сохраняют регистр, поэтому пути со смешанным регистром никогда не совпадают",
      "Сопоставление Glob чувствительно к регистру, если не передана опция caseSensitive: false — 'SRC' не соответствует 'src'",
      "Шаблоны Glob должны быть абсолютными путями; относительные работают только с scan()",
      "match() требует, чтобы шаблон начинался с '**/', чтобы попытаться хоть какое-то сравнение"
    ],
    "correctIndex": 1,
    "explanation": "Опции Glob включают caseSensitive (семантика по умолчанию true): SRC/*.ts соответствует SRC/app.ts, а не src/app.ts. match() вполне способен на относительные шаблоны.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "При tsconfig \"paths\": { \"@lib/*\": [\"./src/lib/*\"] } import { x } from '@lib/util' под bun run импортирует:",
    "options": [
      "Пакет с буквальным именем @lib из node_modules, потому что node_modules бьёт пути tsconfig",
      "Ошибку: Bun не поддерживает пути tsconfig во время выполнения, их понимает только tsc",
      "./src/lib/util (разрешён через сопоставление путей tsconfig относительно расположения tsconfig) с обычным зондированием расширений Bun",
      "util.ts из корня проекта, потому что пути разрешаются относительно process.cwd() независимо от расположения tsconfig"
    ],
    "correctIndex": 2,
    "explanation": "Bun читает пути tsconfig (и baseUrl) и применяет их при разрешении модулей во время выполнения, заякоренные на каталоге tsconfig, затем зондирует расширения как обычно. Пакеты в стиле Node консультируются только для голых спецификаторов без совпадения путей.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "import data from './big.json' assert { type: 'json' } (устаревший синтаксис) или с { type: 'json' } в модуле, запущенном Bun — data это:",
    "options": [
      "Сырой текст файла, который нужно JSON.parse самому",
      "BunFile, указывающий на big.json, на котором нужно await-ить .json()",
      "undefined — импорты JSON требуют атрибутов импорта, которые Bun ещё не поддерживает",
      "Разобранный объект JSON (верхнеуровневое значение файла), загруженный как модуль при обработке JSON в Bun"
    ],
    "correctIndex": 3,
    "explanation": "Bun нативно поддерживает импорты JSON-модулей: экспорт по умолчанию — разобранное значение. Сырой текст — то, что дают загрузчик 'text' или Bun.file().text(), другой инструмент.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Импорт пакета, чей package.json имеет \"main\": \"cjs.js\" и \"module\": \"esm.js\" — под bun run запись \"module\":",
    "options": [
      "Предпочтительна: Bun (как другие современные разрешатели/бандлеры) предпочитает ESM-запись 'module' устаревшей CommonJS 'main' для операторов import",
      "Игнорируется: main всегда побеждает в каждой среде выполнения, module — лишь подсказка бандлеру для webpack",
      "Выбирается только когда импортирующий файл имеет расширение .ts",
      "Никогда не используется под Bun, который разрешает голые спецификаторы напрямую в main"
    ],
    "correctIndex": 0,
    "explanation": "При ESM-first-разрешении Bun чтит поле module (и условия exports) раньше main; main остаётся откатом для require(). Расширение импортирующего файла выбор поля не ограничивает.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Как Bun.password.verify(password, hash) понимает, был ли сохранённый хеш сделан с argon2id или bcrypt?",
    "options": [
      "Нужно передать имя алгоритма третьим аргументом, иначе verify всегда завершается неудачей",
      "Bun перехеширует пароль всеми поддерживаемыми алгоритмами и принимает совпадение любого из них",
      "verify поддерживает только bcrypt, поэтому хеши argon2id нужно проверять собственным пакетом argon2",
      "Алгоритм закодирован в самой строке хеша (формат PHC для argon2, Modular Crypt Format для bcrypt), и verify определяет его по хешу"
    ],
    "correctIndex": 3,
    "explanation": "Bun.password.hash встраивает выбранный алгоритм и его параметры в выходной хеш (по умолчанию argon2id). verify разбирает эти метаданные и направляет в соответствующий верификатор, возвращая булево значение. До bcrypt Bun также предварительно хеширует SHA-512 пароли длиннее 72 байтов, а не молча их обрезая.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Что даёт инкрементное хеширование с Bun.CryptoHasher по сравнению с хешированием в Bun.hash?",
    "options": [
      "Коллизии невозможны, потому что CryptoHasher распределяет каждое обновление по отдельному потоку",
      "Bun.hash работает только с целыми строками, а CryptoHasher принимает секретный ключ и вычисляет HMAC",
      "CryptoHasher хранит текущее состояние на диске, чтобы упавший процесс мог позже возобновить хеширование",
      "new Bun.CryptoHasher('sha256') принимает последовательные вызовы update(), а digest() затем возвращает хеш всего введённого на данный момент (по умолчанию Uint8Array или строка вроде 'hex'), поэтому данные можно хешировать по мере поступления потоком"
    ],
    "correctIndex": 3,
    "explanation": "CryptoHasher — инкрементный криптографический хешер Bun: update() можно вызывать многократно со строками или бинарными данными, а digest() финализирует результат, опционально как 'hex' или 'base64'. Эта потоковая форма — то, чего Bun.hash (быстрый некриптографический отпечаток) не предлагает, а передача ключа конструктору превращает его в HMAC.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Что проверяет Bun.semver.satisfies(version, range)?",
    "options": [
      "Является ли строка версии вообще валидным semver, игнорируя аргумент диапазона",
      "Является ли запущенная версия Bun новее заданной версии",
      "Говорит ли обычное сравнение строк, что version сортируется после range по алфавиту",
      "Удовлетворяет ли конкретная версия (вроде '1.2.3') semver-диапазону (вроде '^1.0.0'), возвращая булево значение — '^' разрешает изменения, не трогающие левый ненулевой компонент"
    ],
    "correctIndex": 3,
    "explanation": "Bun.semver реализует проверку диапазонов в стиле npm: satisfies('1.2.3', '^1.0.0') истинно, а '2.0.0' не удовлетворяет '^1.0.0'. Это парная к разбору простой версии проверка диапазона, удобная для определения возможностей зависимости или версии среды выполнения без подключения пакета semver.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Свойства-параметры TypeScript вида constructor(private name: string) {} в отличие от обычных аннотаций типов в Bun. Почему?",
    "options": [
      "Они генерируют настоящий код времени выполнения: транспилятор излучает this.name = name внутри конструктора, создавая настоящее свойство экземпляра",
      "Они стираются вместе с типом, и свойство молча не существует во время выполнения",
      "Они делают свойство приватным полем #name, недоступным из JavaScript",
      "Они требуют, чтобы перед запуском файла был излучен хелпер декоратора"
    ],
    "correctIndex": 0,
    "explanation": "Свойство-параметр — синтаксис с побочным эффектом во время выполнения, поэтому транспилятор Bun не может его просто стереть: он излучает присваивание, создающее свойство. У обычных аннотаций, интерфейсов и алиасов типов следа во время выполнения нет, поэтому свойства-параметры (и перечисления) ведут себя иначе после транспиляции.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Класс, объявленный abstract в TypeScript, инстанцируется через new Shape() в файле .ts, запущенном Bun. Что происходит во время выполнения?",
    "options": [
      "Bun бросает TypeError, потому что абстрактные классы нельзя инстанцировать",
      "Ключевое слово abstract стирается, как другой синтаксис только для типов, поэтому создаётся обычный класс JavaScript, и new Shape() успешно выполняется — Bun никогда не проверяет файл по типам",
      "Bun преобразует его в интерфейс, и new Shape() возвращает прокси-объект",
      "Инстанцирование успешно только если класс экспортируется из файла .d.ts"
    ],
    "correctIndex": 1,
    "explanation": "abstract — модификатор только времени компиляции, поэтому транспилятор его удаляет и оставляет обычный класс. tsc отклонил бы инстанцирование, но Bun только транспиллирует, поэтому среда выполнения охотно конструирует объект. По той же причине bun run не останавливают другие статические ошибки (неверные типы аргументов, отсутствующие методы).",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Что делает test.skip('name', fn) в bun:test?",
    "options": [
      "Выполняет fn один раз, чтобы проверить, что он компилируется, затем сообщает тест как пропущенный",
      "Выполняет fn, но не засчитывает его утверждения в проход/провал",
      "Сообщает тест как пропущенный и никогда не выполняет fn, поэтому его тело (и любые побочные эффекты в нём) не запускается",
      "Откладывает fn до следующего перезапуска bun test --watch"
    ],
    "correctIndex": 2,
    "explanation": "skip помечает тест как намеренно не запускаемый: запускатель сообщает его в счётчике пропущенных, а колбэк вообще не вызывается. Это инструмент, чтобы припарковать тест, чьи предусловия недоступны, в отличие от test.todo, который записывает ещё не написанные случаи.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Как запустить из CLI только тесты bun:test, чьи имена соответствуют шаблону?",
    "options": [
      "bun test --only='checkout' никак не влияет на имена; фильтрация возможна только по пути к файлу",
      "Фильтра по именам нет: нужно переместить совпадающие тесты в собственный файл",
      "bun test --grep='checkout' сопоставляет имена тестов с этой подстрокой",
      "bun test --test-name-pattern='checkout' запускает только тесты, чьё полное имя соответствует шаблону, пропуская остальные"
    ],
    "correctIndex": 3,
    "explanation": "Флаг --test-name-pattern фильтрует во время выполнения: выполняются тесты, чьё (возможно вложенное в describe) имя соответствует шаблону, остальные пропускаются. Он дополняет аргументы-пути к файлам у bun test, которые выбирают файлы, а не отдельные тесты внутри них.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "NODE_ENV=production, а в проекте есть .env, .env.local, .env.production и .env.production.local, все определяющие MODE. В оболочке MODE нет. Какой файл побеждает при Bun?",
    "options": [
      ".env.production.local — самый конкретный файл (.env.<NODE_ENV>.local) имеет наивысший приоритет среди файлов .env",
      ".env — базовый файл всегда переопределяет остальные",
      ".env.local — локальные файлы бьют файлы, специфичные для окружения",
      "Зависимости разрешаются по алфавиту, поэтому побеждает .env.production"
    ],
    "correctIndex": 0,
    "explanation": "Bun загружает файлы .env от наименее к наиболее конкретному, и .env.<NODE_ENV>.local превосходит .env.<NODE_ENV>, .env.local и .env — но каждый файл всё равно проигрывает переменной, уже присутствующей в настоящем окружении. Поэтому продакшн-сборке нужно также держать NODE_ENV заданным на платформе, без предсуществующего MODE, чтобы этот приоритет применялся.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Строка .env читается: export GREETING=\"hi there\"  # a comment. Что Bun кладёт в process.env.GREETING?",
    "options": [
      "Всю правую часть включая ключевое слово export: 'export GREETING=\"hi there\"  # a comment'",
      "hi there — префикс export принимается, окружающие двойные кавычки снимаются, а завершающий комментарий игнорируется",
      "hi there\"  # a comment — кавычки снимаются только в самом конце строки",
      "undefined, потому что строки, начинающиеся с 'export', недопустимы в парсере dotenv в Bun"
    ],
    "correctIndex": 1,
    "explanation": "Загрузчик dotenv в Bun принимает обычный префикс export и снимает совпадающие одинарные или двойные кавычки вокруг значения, поэтому пробелы сохраняются целиком; комментарий # после значения не является его частью. Результат — обычная строка hi there, идентичная записи GREETING=hi there.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Что делает await Bun.write(Bun.stdout, Bun.file('input.txt'))?",
    "options": [
      "Пишет строковый путь BunFile 'input.txt' в stdout",
      "Отклоняется с ошибкой, потому что Bun.write принимает только назначения на диске",
      "Потоково отправляет содержимое файла в stdout процесса (быстрый путь в стиле cat) и разрешается с числом записанных байтов",
      "Копирует input.txt в файл, буквально названный 'stdout' в рабочем каталоге"
    ],
    "correctIndex": 2,
    "explanation": "Bun предоставляет stdin, stdout и stderr как экземпляры BunFile, и Bun.write принимает их как назначения: запись файла в Bun.stdout — это то, как Bun реализует эффективный cat, используя sendfile, где доступно, вместо предварительного чтения файла в память. Promise разрешается в число записанных байтов.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Для чего нужен FileSink, возвращаемый Bun.file(path).writer()?",
    "options": [
      "Читать файл назад от конца блоками",
      "Сжимать записываемые данные zlib перед попаданием на диск",
      "Инкрементно удалять файл чанками, чтобы избежать долгих блокирующих удалений",
      "Инкрементная запись: write() буферизует чанки, flush() pushes буферизованные байты на диск, а end() сбрасывает и закрывает — забытый end() держит процесс живым, если не вызван unref()"
    ],
    "correctIndex": 3,
    "explanation": "BunFile.writer() даёт FileSink для дописывания многих чанков без переоткрытия файла на каждую запись: чанки буферизуются в памяти (автоматически сбрасываясь на высокой отметке), flush() форсирует байты наружу, а end() финализирует. Поскольку открытый sink по умолчанию держит цикл событий живым, забытый end() — классическая причина «процесс не завершается»; unref() отказывается от этого.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "В Bun.$ что меняет вызов .quiet() на оболоччной команде?",
    "options": [
      "Подавляет вывод команды по умолчанию в терминальные stdout/stderr, а ожидаемый результат по-прежнему несёт захваченный вывод",
      "Предотвращает запуск команды вообще и только разбирает её",
      "Удаляет stderr команды из объекта результата, оставляя только stdout",
      "Заставляет команду выполняться в фоне без её ожидания"
    ],
    "correctIndex": 0,
    "explanation": "Ожидаемая команда $ по умолчанию печатает свой вывод; .quiet() отключает это эхо. Захваченные stdout/stderr по-прежнему доступны на результате (а .text(), .json() и .lines() подразумевают quiet), поэтому quiet — про терминальный шум, а не про отбрасывание данных.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Запускает ли Bun.$ вашу команду через /bin/sh (или cmd.exe на Windows)?",
    "options": [
      "Да, он порождает платформенную оболочку и передаёт ей команду в кавычках",
      "Только для простых команд; конвейеры откатываются к встроенному интерпретатору",
      "Нет — Bun Shell это встроенный bash-подобный интерпретатор, выполняющийся в том же процессе, со встроенными командами вроде cd, ls, rm и echo, поэтому он кроссплатформенный",
      "Он запускает команду через PowerShell на каждой платформе"
    ],
    "correctIndex": 2,
    "explanation": "Bun Shell не вызывает системную оболочку: он разбирает и выполняет шаблон собственным интерпретатором на Rust в процессе, экранирует интерполированные значения как одиночные буквальные аргументы (предотвращая инъекцию команд) и нативно реализует обычные команды, чтобы скрипты одинаково вели себя на Windows, macOS и Linux.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Bun Worker бросает необработанное исключение в своём обработчике onmessage. Что по умолчанию наблюдает главный поток?",
    "options": [
      "Главный поток падает с тем же стеком трейса",
      "Ничего: ошибки Worker молча глотаются, если не опрашивать errorCount",
      "Главный поток получает событие 'error' на объекте Worker (с ошибкой/сообщением) и продолжает работать — сам Worker находится в ошибочном состоянии",
      "Bun повторно бросает ошибку в следующем микрозадании главного потока"
    ],
    "correctIndex": 2,
    "explanation": "Worker следуют веб-модели: необработанная ошибка в коде Worker всплывает как событие error на дескрипторе Worker главного потока, а не роняет хост-процесс. Код, никогда не слушающий это событие, фактически игнорирует сбои Worker, поэтому долгоживущим Worker стоит регистрировать обработчик ошибок.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Вы отправляете значение-функцию в Bun Worker через postMessage. Что происходит?",
    "options": [
      "Функция клонируется в Worker и может вызываться там",
      "Функция сериализуется через toString() и повторно вычисляется в Worker",
      "Сообщение ставится в очередь, пока Worker не определит совпадающую глобальную функцию",
      "Бросается DataCloneError: функции (как и узлы DOM) не клонируются структурно, поэтому через postMessage могут пересекать только данные"
    ],
    "correctIndex": 3,
    "explanation": "postMessage использует структурированное клонирование, которое копирует обычные данные (объекты, массивы, типизированные массивы, Map, Date и так далее), но не может клонировать поведение: функции, символы и экземпляры классов с методами путешествие не переживают, а попытка отправить функцию поднимает DataCloneError. Код Worker поэтому должен определяться в собственном файле Worker.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "В монорепо Bun workspaces зависимость между вашими собственными пакетами (корень зависит от packages/a по имени) — как packages/a устанавливается в node_modules?",
    "options": [
      "Как символическая ссылка в node_modules, указывающая на packages/a, поэтому правки a живы без переустановки",
      "Как tarball, загруженный из реестра npm с опубликованной версией a",
      "Как полная копия файлов packages/a, обновляемая только при каждом bun install",
      "Он не устанавливается; нужно вручную добавить зависимость file:"
    ],
    "correctIndex": 0,
    "explanation": "Bun линкует локальные пакеты workspace в node_modules символическими ссылками на их исходные каталоги, поэтому корневой проект импортирует рабочую копию packages/a, а не устаревший снимок. Копии из реестра используются только для пакетов, не входящих в workspace.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Что делает поле \"overrides\" в корневом package.json во время bun install?",
    "options": [
      "Переопределяет версии ваших devDependencies версиями, перечисленными там",
      "Форсит конкретную версию (обычно транзитивной) зависимости везде в дереве, даже если диапазон родительского пакета просит другую",
      "Заменяет lock-файл для этого одного пакета закреплённой версией",
      "Заставляет bun install пропускать пакеты, перечисленные под overrides"
    ],
    "correctIndex": 1,
    "explanation": "overrides позволяет корневому проекту диктовать версию зависимости — обычно транзитивной, которую нельзя отредактировать напрямую, — а установщик Bun разрешает эту форсированную версию для каждого потребителя в дереве. Это поддерживаемый запасной выход, например, чтобы закрепить уязвимый транзитивный пакет на исправленном релизе.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Что контролирует опция root у Bun.build?",
    "options": [
      "Каталог, трактуемый как корень проекта при вычислении выходных путей/имён, вместо общего предка точек входа",
      "Префикс URL, добавляемый к абсолютным импортам в бандле",
      "package.json, который Bun.build читает для своей записи 'main'",
      "Каталог-песочницу, за пределы которого Bun.build отказывается читать файлы"
    ],
    "correctIndex": 0,
    "explanation": "По умолчанию Bun.build выводит относительные пути вывода из общего предка точек входа; root позволяет задать эту базу явно, что решает, как вложенные точки входа отображаются в outdir (так src/deep/index.ts может излучаться как deep/index.js, а не src/deep/index.js). Разрешение модулей и импорты это не меняет.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Чем опция loader у Bun.build отличается от написания плагина с onLoad?",
    "options": [
      "loader лишь переименовывает выходные файлы; плагины обязательны для трансформации любого содержимого файлов",
      "loader выбрасывает содержимое файлов и заменяет их заглушками",
      "loader отображает расширение файла во встроенный загрузчик (например { '.md': 'text' }), чтобы совпадающие импорты использовали этот загрузчик, а onLoad плагина получает путь к файлу и возвращает произвольные содержимое/загрузчик на файл",
      "loader нужно сочетать с плагином: один onLoad не может вернуть имя загрузчика"
    ],
    "correctIndex": 2,
    "explanation": "Опция loader декларативна и основана на расширениях: она назначает встроенные загрузчики Bun (text, file, json, toml и так далее) расширениям. Плагин — программируемый запасной выход — его обработчик onLoad видит каждый совпадающий путь и может синтезировать содержимое из чего угодно, чего статическая карта расширений сделать не может.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Что такое макрос Bun, импортируемый как import { getHash } from './build-info.ts' с { type: 'macro' }?",
    "options": [
      "getHash выполняется во время упаковки в отдельном потоке, а его (дожданное) возвращаемое значение встраивается в бандл вместо вызова — сама функция никогда не поставляется",
      "getHash — макрос минификатора, который разворачивает только проход minify у Bun.build и только в продакшн-сборках",
      "getHash выполняется при каждом вызове во время выполнения, но Bun кэширует его после первого вызова",
      "getHash должен быть чистой функцией своих аргументов; макросы с I/O отклоняются"
    ],
    "correctIndex": 0,
    "explanation": "Импорт макроса помечает функцию как код времени упаковки: транспилятор Bun вызывает её при сборке (макросы могут быть асинхронными, могут читать файлы, запускать git или делать fetch), сериализует JSON-совместимый результат и вставляет его в AST там, где был вызов. Код внутри node_modules не может вызывать макросы, но ваш собственный код может импортировать их из пакетов.",
    "docUrl": "https://bun.sh/docs/bundler/macros",
    "topics": [
      "transpiler",
      "bundler"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Вы кросс-компилируете на macOS командой bun build --compile --target=bun-linux-x64 ./main.ts. Что вы произвели?",
    "options": [
      "Бинарь macOS, который также работает на Linux через слой совместимости",
      "Автономный исполняемый файл Linux x86-64, который работает на машинах Linux без установленного Bun — и не работает на вашем Mac",
      "Скрипт оболочки, который загружает Bun при первом запуске на любой ОС",
      "Fat-бинарь, содержащий и сборку macOS, и Linux, выбирающую при запуске"
    ],
    "correctIndex": 1,
    "explanation": "--target вместе с --compile выбирает ОС/архитектуру, для которой строится однофайловый исполняемый файл: bun-linux-x64 даёт Linux-бинарь со встроенной средой выполнения Bun, запускаемый на хостах Linux без установки Bun. Кросс-компиляция — это как раз производство артефакта, который ваша сборочная машина может быть неспособна выполнить.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Обработчик fetch у Bun.serve сходит с конца и возвращает undefined (ни разу не возвращает Response). Что получает клиент?",
    "options": [
      "Пустой ответ 200 без тела",
      "Запрос висит, пока idleTimeout не закроет соединение",
      "Ответ с ошибкой 500 — Bun.serve ожидает от fetch Response (или promise на него), а возврат ничего — ошибка обработчика",
      "Bun отдаёт index.html из рабочего каталога как откат"
    ],
    "correctIndex": 2,
    "explanation": "Контракт fetch у Bun.serve — Request на входе, Response на выходе: возврат undefined его нарушает, и Bun отвечает ошибкой 500, а не вешает сокет. Поведение fallthrough принадлежит объекту routes (где fetch — откат), а не fetch, вернувшему ничего.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "У Bun.serve есть routes: { '/search': ... }. Приходит запрос на /search?q=bun. Совпадает ли маршрут?",
    "options": [
      "Нет — весь URL включая строку запроса должен равняться ключу маршрута",
      "Только если fetch также вернёт undefined для этого запроса",
      "Только с маршрутом с завершающим wildcard '/search*'",
      "Да — сопоставление маршрутов использует pathname, поэтому строка запроса игнорируется при сопоставлении (читайте её через new URL(req.url).searchParams)"
    ],
    "correctIndex": 3,
    "explanation": "Маршруты сопоставляются только по компоненту пути запроса; строка запроса никогда не участвует в сопоставлении, поэтому '/search' соответствует '/search?q=bun', а обработчик читает q из объекта URL. Сегменты шаблона вроде :параметров также извлекаются из pathname.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing",
      "http-server"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Что делает опция websocket idleTimeout у Bun.serve (websocket: { idleTimeout: ... })?",
    "options": [
      "Закрывает соединения WebSocket, простаивающие (без кадров) дольше заданного времени, в секундах (0 отключает таймаут)",
      "Задерживает рукопожатие WebSocket до прибытия первого сообщения",
      "Ставит на паузу heartbeat пинг/понг между сервером и клиентом",
      "Ограничивает, как долго вызов ws.send() может блокироваться перед сбросом сообщения"
    ],
    "correctIndex": 0,
    "explanation": "idleTimeout ограничивает, как долго модернизированный WebSocket может молчать, прежде чем Bun его уберёт, зеркаля HTTP idleTimeout для обычных запросов. Долгоживущие, но болтливые соединения не затрагиваются; соединения, замолкшие дольше лимита, закрываются обычным событием close.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Вам нужна проверка иностранных ключей в bun:sqlite. Что истинно о PRAGMA foreign_keys?",
    "options": [
      "Она включена по умолчанию, как только какая-либо таблица объявит предложение REFERENCES",
      "Это настройка на соединение, выключенная по умолчанию, поэтому вы включаете её один раз на Database через db.exec('PRAGMA foreign_keys = ON')",
      "Её нужно записать в заголовок файла базы CLI sqlite3 прежде, чем Bun сможет её использовать",
      "Bun включает её автоматически для баз, открытых с { strict: true }"
    ],
    "correctIndex": 1,
    "explanation": "SQLite держит проверку иностранных ключей выключенной по умолчанию ради исторической совместимости, а прагма — это состояние на соединение, а не свойство, хранимое в файле. Приложению bun:sqlite, полагающемуся на REFERENCES ради целостности, нужно выполнить PRAGMA foreign_keys = ON на своём соединении (транзакция/вызов db.exec) или обеспечивать проверки в коде.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "В bun:sqlite какие значения JavaScript возвращаются для столбцов INTEGER, REAL и NULL?",
    "options": [
      "INTEGER как строка, REAL как строка, NULL как undefined",
      "INTEGER и REAL как строки, NULL как null, поэтому вызывающие должны сами разбирать числа",
      "INTEGER и REAL как числа JavaScript, а SQL NULL как null (не undefined) — BLOB-ы исключение, приходят как Uint8Array",
      "INTEGER как число, REAL как число лишь пока не превысит 2^53, затем как строка"
    ],
    "correctIndex": 2,
    "explanation": "bun:sqlite отображает классы хранения SQLite в естественные типы JS: целые и вещественные становятся числами, текст — строками, NULL — null, а BLOB-ы — Uint8Array. Поскольку null здесь отличен от undefined, 'v === null' — надёжный тест SQL-NULL на возвращённых строках.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Вы объявляете аргумент FFI как 'cstring' и передаёте строку JavaScript. Что с ней делает bun:ffi?",
    "options": [
      "Передаёт указатель на внутреннее UTF-16 хранилище JS-строки, которое C-функция может сохранить после возврата",
      "Отклоняет строки и требует Uint8Array из ASCII-байтов",
      "Интернирует строку как литерал C-строки, выдавая постоянный общий указатель",
      "Кодирует строку в UTF-8 во временный буфер, завершающийся NUL, который живёт на время вызова и освобождается после — C-сторона не должна сохранять указатель"
    ],
    "correctIndex": 3,
    "explanation": "Передача JS-строки в параметр cstring заставляет Bun маршалить временную копию в UTF-8, завершающуюся NUL, на время вызова и освобождать её при возврате вызова. C-код, откладывающий char* для позднего использования, поэтому читает освобождённую память; постоянные строки нужно выделять и управлять явно (например, записываемым ArrayBuffer под вашим контролем).",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "dlopen('./missing.so', { f: {...} }) из bun:ffi, где missing.so не существует. Когда всплывает неудача?",
    "options": [
      "Немедленно: dlopen бросает ошибку во время загрузки, потому что библиотеку нельзя открыть — до доступа к символам дело не доходит",
      "Лениво, при первом вызове через lib.symbols.f",
      "Только когда вызовут lib.close()",
      "Никогда: Bun подставляет пустые заглушки-функции для отсутствующих библиотек"
    ],
    "correctIndex": 0,
    "explanation": "dlopen на самом деле открывает разделяемую библиотеку, поэтому отсутствующий или незагружаемый путь проваливается прямо там с брошенной ошибкой. Это поведение fail-fast объясняет, почему разрешение пути (относительно рабочего каталога или абсолютное) важно при запуске, а не при первом нативном вызове.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Под Bun работает ли import { readFileSync } from 'fs' (без префикса node:)?",
    "options": [
      "Нет — Bun чтит только префикс node: и трактует голый 'fs' как npm-пакет с именем fs",
      "Да — голые имена встроенных модулей вроде 'fs', 'path' и 'events' разрешаются в те же встроенные модули, что и их формы с префиксом node: (префикс лишь делает намерение явным и обходит затенение node_modules)",
      "Только внутри файлов CommonJS с require('fs')",
      "Только в упакованном выводе; bun run отклоняет встроенные модули без префикса"
    ],
    "correctIndex": 1,
    "explanation": "Bun разрешает встроенные модули Node с префиксом node: и без него, зеркаля собственное поведение Node для ядерных имён модулей. Префикс остаётся хорошей практикой, потому что он однозначно выбирает встроенный модуль вместо любого пользовательского пакета, случайно носящего то же имя.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Что даёт await once(emitter, 'event') из node:events под Bun?",
    "options": [
      "Promise, разрешающийся информацией о регистрации 'newListener' эмиттера при следующем добавлении любого слушателя",
      "Массив каждого значения, с которым событие когда-либо излучалось, поставленного в очередь с запуска процесса",
      "Promise, разрешающийся в массив аргументов следующего излучения 'event' — основанный на promise эквивалент emitter.once, отклоняющийся, если эмиттер сначала ошибётся",
      "Сам эмиттер, синхронно возвращаемый для цепочки"
    ],
    "correctIndex": 2,
    "explanation": "once() из node:events оборачивает колбэк-API EventEmitter в promise: он разрешается массивом аргументов следующего излучения и отклоняется при излучении 'error', поэтому асинхронный код может await-ить события без самодельных конструкторов Promise. Bun реализует ту же семантику Node.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Мигрируется ESM-приложение Node, использовавшее __dirname через fileURLToPath(import.meta.url): что меняется под Bun?",
    "options": [
      "__dirname по-прежнему undefined в ESM; обходной путь fileURLToPath нужно сохранить дословно",
      "Bun полностью убирает __dirname, и существует только import.meta.dir",
      "__dirname работает только в файлах CommonJS; ESM-файлы должны использовать import.meta.dirname (написание Node 21+)",
      "Bun предоставляет __dirname (и __filename) глобалами в модулях, включая ESM, поэтому мигрированный код может использовать их напрямую — хотя import.meta.dir остаётся переносимым написанием"
    ],
    "correctIndex": 3,
    "explanation": "В отличие от ESM в Node, Bun вставляет знакомые глобалы __dirname/__filename в модули, поэтому многое из CJS-кода эпохи выполняется без изменений. import.meta.dir — стандартизированный эквивалент и лучшая долгосрочная привычка, но миграция не требует переписывания каждого использования __dirname.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "migration-from-node",
      "node-compatibility"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Что даёт запуск голого `bun` без аргументов (и без TTY-скрипта) как цель миграции для `node`?",
    "options": [
      "Интерактивный REPL, вычисляющий JavaScript/TypeScript с доступными глобалами Bun — прямой аналог открытия REPL node",
      "Ошибку использования со списком подкоманд, потому что bun требует аргумент-файл",
      "Пустой процесс, сразу завершающийся с кодом 0",
      "UI наблюдения Bun.bundler"
    ],
    "correctIndex": 0,
    "explanation": "Голый `bun` открывает REPL Bun, зеркаля голый `node`: можно вычислять выражения, интерактивно пробовать Bun.file/Bun.$ и импортировать модули. Это быстрейшая проверка ощущения при миграции, до касания любых файлов проекта.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Опции сканирования Bun.Glob включают onlyFiles. Каково его значение по умолчанию и что изменяется при onlyFiles: false?",
    "options": [
      "По умолчанию false; каталоги включаются, если не выбрать результаты только файлов",
      "По умолчанию true; scan() возвращает только файлы, а onlyFiles: false дополнительно возвращает совпадающие каталоги как записи",
      "По умолчанию true, но onlyFiles: false заставляет scan() вместо этого возвращать абсолютные пути",
      "onlyFiles управляет тем, сканируются ли скрытые dot-файлы, независимо от каталогов"
    ],
    "correctIndex": 1,
    "explanation": "onlyFiles по умолчанию true, поэтому сканирование выдаёт только файлы — совпадающие имена каталогов обходятся, но не излучаются. Установка false включает сами каталоги в результаты, что нужно, когда шаблон призван перечислять дерево, а не только его листья. Dot-файлами управляет отдельно опция dot.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "В расширенных шаблонах Bun.Glob что означают префиксы в '@(a|b)', '+(a|b)', '?(a|b)' и '!(a|b)'?",
    "options": [
      "Они буквальные: скобки в шаблоне всегда буквальные символы",
      "Они работают только в scan(), никогда в match()",
      "@(a|b) соответствует ровно одному из a/b, +(a|b) — одному или более, ?(a|b) — нулю или одному, а !(a|b) соответствует чему угодно в сегменте, кроме a/b",
      "Они — группы захвата regex, и match() возвращает захваченный текст"
    ],
    "correctIndex": 2,
    "explanation": "Bun.Glob поддерживает квантификаторы в стиле extglob: ?, *, +, @ или ! прямо перед альтернацией в скобках говорит, сколько альтернатив может появиться, — @ ровно одну, + один-или-больше, ? ноль-или-один, а ! отрицает. Голые скобки без такого префикса буквальные, а match() по-прежнему возвращает булево значение, никогда захваты.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "package.json содержит \"imports\": { \"#util\": \"./src/util.ts\" }. Что делает import x from '#util' под Bun?",
    "options": [
      "Завершается ошибкой: спецификаторы с префиксом # только для путей TypeScript, а не импортов package.json",
      "Импортирует util.ts из node_modules под скоуповым именем #util",
      "Разрешает сопоставление приватного подпути относительно package.json, содержащего поле imports, загружая ./src/util.ts",
      "Трактует '#util' как фрагмент URL и возвращает пустой модуль"
    ],
    "correctIndex": 2,
    "explanation": "Поле imports определяет приватные сопоставления подпутей (спецификаторы, начинающиеся с #), ограниченные пакетом, который их declares. Bun разрешает '#util' через эту карту в ./src/util.ts, давая алиас, внутренний для пакета, который не могут импортировать нижестоящие потребители, — стандартизированный ответ голым путям tsconfig для внутрипакетных импортов.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "В отличие от Node ESM (который отклоняет), что делает import { x } from './util.ts' под Bun?",
    "options": [
      "Загружает ./util.ts напрямую: Bun принимает явные расширения .ts/.tsx, транспиллирует файл и не требует зондирования расширений для этого спецификатора",
      "Даёт ошибку ERR_UNKNOWN_FILE_EXTENSION, потому что Bun требует импорты без расширений",
      "Загружает util.ts только когда импортирующий файл тоже TypeScript",
      "Перенаправляет в util.js, если существуют и util.ts, и util.js"
    ],
    "correctIndex": 0,
    "explanation": "Bun разрешает (и его документация привычно использует) явные расширения TypeScript в спецификаторах импорта при прямом запуске исходников — без зондирования, без прохода компилятора. Чистый Node ESM отклонил бы расширение .ts начисто, поэтому код, написанный для `bun run`, не всегда запускаем под обычным node без загрузчика.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution",
      "typescript"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Что такое import.meta.main в Bun и где оно истинно?",
    "options": [
      "true, когда модуль — запускаемая точка входа (bun run entry.ts), и false в модулях, которые импортирует эта точка входа",
      "true в любом модуле, чьё имя файла содержит 'main'",
      "Объект, описывающий цикл событий главного потока",
      "true только когда NODE_ENV не production"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.main — тест точки входа в Bun: истинно оно только в верхнеуровневом модуле, с которого стартовал процесс bun, и ложно во всём, что модуль импортирует. Это делает идиоматичную охрану «запуск как скрипт против импорта как библиотека» — if (import.meta.main) { /* CLI-код */ } — работающей без ручного сравнения import.meta.path с Bun.main.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Пространство имён TypeScript, содержащее значения, namespace NS { export const x = 1; }, запускается Bun. Что существует во время выполнения?",
    "options": [
      "Ничего: пространства имён стираются полностью, как интерфейсы",
      "Только ambient-объявление, доступное исключительно через типы NS.x",
      "Настоящий объект JavaScript NS с x === 1: содержащие значения пространства имён излучают код времени выполнения, аналог перечислений для пространств имён",
      "Класс с именем NS, который нужно инстанцировать, прежде чем можно будет прочитать x"
    ],
    "correctIndex": 2,
    "explanation": "Пространства имён, содержащие значения, — не синтаксис только для типов, поэтому транспилятор излучает объект (в классическом выводе объединяемый через IIFE) с экспортированными значениями — в точности как перечисления и в отличие от интерфейсов или алиасов, которые исчезают. Пространства имён только типов, напротив, ничего не оставляют.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Хук beforeEach объявлен внутри describe('A', ...) в bun:test. Какие тесты он оборачивает?",
    "options": [
      "Каждый тест в файле, независимо от describe",
      "Только первый тест, объявленный после него в этом describe",
      "Тесты, позже помеченные concurrent в том же файле",
      "Только тесты внутри describe('A') (включая вложенные describe) — тесты в соседних describe не затрагиваются"
    ],
    "correctIndex": 3,
    "explanation": "Хуки, зарегистрированные внутри блока describe, ограничены поддеревом этого блока: они выполняются вокруг каждого теста в 'A' и его вложенных describe, но не вокруг тестов в других describe того же файла. Объявление хука на верхнем уровне файла — вот что делает его файлошироким.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "В Bun.$ что делает $.env({ FOO: 'bar' }) (вызванное на самой функции $, а не одной команде)?",
    "options": [
      "Меняет окружение по умолчанию для всех последующих $ команд (per-command .env({...}) по-прежнему переопределяет его для той одной команды), без мутации process.env",
      "Устанавливает FOO в process.env для всего процесса Bun, навсегда",
      "Влияет только на самую следующую команду, затем откатывается к process.env",
      "Передаёт FOO аргументом командной строки следующей встроенной команде оболочки"
    ],
    "correctIndex": 0,
    "explanation": "$.env() задаёт ambient-окружение Bun Shell: команды наследуют его по умолчанию (вместо копии process.env), цепочный .env() на одной команде локально его переопределяет, а $.env() без аргументов его сбрасывает. В сам process.env оно не пишет.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Bun.file('data.json', { type: 'application/json' }) — что меняет второй аргумент?",
    "options": [
      "Форсирует Bun.file разбирать файл как JSON немедленно",
      "Ничего не делает, если файла также нет; type игнорируется для отсутствующих файлов",
      "Переопределяет MIME-тип, угаданный по расширению, поэтому f.type сообщает application/json (с charset при применимости) независимо от настоящего имени файла",
      "Задаёт Content-Type, который Bun будет использовать при обратной записи файла через Bun.write"
    ],
    "correctIndex": 2,
    "explanation": "file.type обычно угадывается по расширению пути (с откатом к text/plain;charset=utf-8), а опция { type } переопределяет эту догадку — стандартный трюк для временных файлов без расширения или нагрузок, чей настоящий тип вам известен. Она влияет на сообщаемый тип BunFile (а значит и на заголовки Response, построенные из него), а не на то, как читаются байты.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Внутри шаблона Bun.$ вам нужна подстановка команд: вывод одной команды, вставленный в другую. Какой синтаксис работает?",
    "options": [
      "Подстановка обратными кавычками, как в bash: $`echo `echo hi`` (вложенные обратные кавычки)",
      "Синтаксис $(...), например $`echo $(printf hi)` — Bun использует сырые строки шаблона, поэтому вложенные обратные кавычки — буквальный текст, а не подстановка",
      "${$`echo hi`.text()} — единственный механизм подстановки",
      "Оба работают одинаково; Bun разбирает вложенные обратные кавычки как подстановку"
    ],
    "correctIndex": 1,
    "explanation": "Bun Shell следует подстановке команд $(...) из bash, вставляя вывод внутренней команды текстом (поэтому REV=$(git rev-parse HEAD) работает внутри многострочного $ скрипта). Вложенные обратные кавычки работать не могут, потому что $ получает сырые строки шаблона — разделители, нужные для подстановки, закрывают внешний шаблон.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Bun Worker и главный поток оба объявляют let counter = 0. Если главный поток инкрементирует свою копию, что видит counter Worker?",
    "options": [
      "Обновлённое значение: Worker по умолчанию разделяют кучу главного потока",
      "Обновлённое значение, но только после следующего круглого похода postMessage, синхронизирующего память",
      "0, без изменений: каждый Worker работает в собственном realm/куче, а значения пересекают только (структурированно клонированные) сообщения — разделяемого изменяемого состояния нет",
      "Какое бы значение Worker ни объявил последним в своём собственном файле, разделяемое через process.env"
    ],
    "correctIndex": 2,
    "explanation": "Worker — изолированные контексты со своими глобалами и кучей; единственный мост — структурированное клонирование postMessage, которое копирует данные (или передаёт буферы). Инкремент одноимённой переменной в главном потоке поэтому внутри Worker не оказывает никакого эффекта — состояние нужно явно отправлять с каждым сообщением.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Корневой package.json объявляет \"workspaces\": [\"packages/*\"]. Что это сообщает установщику Bun?",
    "options": [
      "Каждый каталог, соответствующий packages/*, — пакет workspace: его зависимости устанавливаются из корня, а пакеты линкуется в node_modules по имени",
      "Только packages/a — workspace; глоб неправилен, и установка трактует остальные как продакшн-зависимости",
      "Bun опубликует каждый соответствующий пакет в реестр при установке",
      "Глоб игнорируется Bun; workspace нужно перечислять по одному"
    ],
    "correctIndex": 0,
    "explanation": "Массив workspaces (глобы разрешены) регистрирует каждый соответствующий каталог как пакет-член: корневой bun install устанавливает объединение зависимостей всех членов в поднятый корневой node_modules и линкует членов по имени. Члены также разделяют один lock-файл в корне.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Bun.build получает format: 'iife' (с globalName). Какую форму принимает выходной бандл?",
    "options": [
      "Бандл CommonJS, присваивающий module.exports",
      "Бандл ESM с операторами import/export, разбитый по точкам входа",
      "Один файл, обёрнутый в немедленно вызываемое функциональное выражение, выставляющий свои экспорты свойствами именованного глобала (например, непрерывность window для классических тегов <script>), с приватными верхнеуровневыми именами",
      "Бандл, который не может выполняться без загрузчика, вроде модулей .wasm"
    ],
    "correctIndex": 2,
    "explanation": "Формат IIFE — для сред без модульной системы: Bun оборачивает весь бандл в (function(){ ... })(), чтобы внутренние объявления не могли столкнуться со страницей, а globalName называет объект, к которому прикрепляются экспорты точки входа. Это устаревший браузерно-скриптовый аналог форматов esm и cjs.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "При классической среде JSX (jsx: { runtime: 'classic' }) что транспилятор Bun излучает для <div>hi</div>?",
    "options": [
      "Нативный DOM-вызов вроде document.createElement('div')",
      "Вызовы настроенной фабрики/фрагмента, по умолчанию React.createElement('div', null, 'hi'), требующие React (или вашу фабрику) в области видимости",
      "Статические HTML-строки, склеенные во время сборки",
      "Вызов хелпера jsx() автоматической среды, импортируемого из react/jsx-runtime"
    ],
    "correctIndex": 1,
    "explanation": "Классическая среда означает классическую семантику: JSX компилируется в вызовы фабрики — React.createElement и React.Fragment по умолчанию или то, что настроят jsx.factory/jsx.fragment, — и этот идентификатор должен существовать во время выполнения. Автоматическая среда вместо этого излучает вызовы jsx(), импортируемые из модуля jsx-runtime, что описывают соседние варианты 446.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "bun build --compile превращает server.ts в один исполняемый файл. Что ещё нужно сделать с файлом data.txt, который приложение читает во время выполнения через Bun.file('./data.txt')?",
    "options": [
      "Ничего: --compile встраивает весь каталог проекта, включая data.txt, в бинарь",
      "Ничего, если data.txt импортируется где-либо в бандле; иначе поместите/импортируйте его так, чтобы он был упакован — файлы, просто читаемые с диска по пути, автоматически не встраиваются",
      "Ничего: скомпилированные исполняемые файлы читают соседние файлы по исходному пути сборочной машины",
      "--compile завершится ошибкой, если каждый читаемый во время выполнения файл не перечислен в files в package.json"
    ],
    "correctIndex": 1,
    "explanation": "Скомпилированный исполняемый файл встраивает упакованный JavaScript (и активы, притянутые через граф модулей, вроде импортированных файлов/текста), но файл, открываемый по пути во время выполнения, ожидается существующим рядом с бинарём на целевой машине. Деплой только бинаря поэтому работает, только если такие файлы импортированы в бандл или поставляются рядом с ним.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "filesystem"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Обработчик fetch у Bun.serve возвращает new Response(readableStream), где поток со временем ставит чанки в очередь. Что испытывает клиент?",
    "options": [
      "Чанки потоковоprogressively по мере постановки в очередь (chunked transfer) без предварительной буферизации Bun всего тела",
      "Bun отклоняет тела Response не-строки/не-BunFile ошибкой 500",
      "Bun собирает весь поток, прежде чем что-либо отправить, нивелируя потоковость",
      "Отправляется только первый чанк; остальные отбрасываются при возврате обработчика"
    ],
    "correctIndex": 0,
    "explanation": "ReadableStream — валидное тело Response в Bun.serve: среда выполнения прокачивает то, что поток ставит в очередь, напрямую в сокет, поэтому долгоживущие или порождаемые генератором тела доходят до клиента инкрементно. Это — а не возврат предсобранной строки — путь потокового ответа на веб-стандартных API Bun.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server",
      "workers-and-streams"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "routes: { '/greet/:name': ... } получает GET /greet/Jane%20Doe. Что такое req.params.name?",
    "options": [
      "'Jane%20Doe' — параметры — сырые срезы pathname",
      "'Jane Doe' — параметры маршрута, извлечённые Bun, URL-декодируются перед чтением",
      "'Jane+Doe' — %20 преобразуется в знак плюс",
      "undefined: закодированные символы заставляют маршрут не совпасть, с откатом в fetch"
    ],
    "correctIndex": 1,
    "explanation": "Bun декодирует параметры пути при заполнении req.params, поэтому %20 приходит настоящим пробелом, а %2F пришёл бы слэшем внутри значения одного сегмента. Приложениям, которым нужна сырая форма, можно прочитать её обратно из new URL(req.url).pathname, но документированное значение параметра — декодированное.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Внутри обычного HTTP (не WebSocket) обработчика fetch Bun.serve как разослать каждому сокету, подписанному на тему 'news'?",
    "options": [
      "ws.publish('news', msg) — вызываемо из любого обработчика, включая fetch",
      "server.publish('news', msg) на объекте сервера Bun.serve; ws.publish — эквивалент, доступный внутри websocket-обработчика для контекста одного сокета",
      "Bun.publish('news', msg) на глобале Bun",
      "Серверной рассылки нет; каждый сокет нужно отслеживать и отправлять индивидуально"
    ],
    "correctIndex": 2,
    "explanation": "server.publish(topic, data) отправляет всем подписчикам темы извне обработчика сокета — HTTP-обработчик (или обычный код) аналог ws.publish внутри websocket-колбэков. Оба рассылают по подпискам pub/sub в Bun без отслеживания вами отдельных объектов сокетов.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets",
      "http-server"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "bun run app.ts alpha beta, а app.ts содержит console.log(JSON.stringify(Bun.argv.slice(2))). Что выводится?",
    "options": [
      "\"bun run app.ts alpha beta\" — slice(2) сохраняет всю командную строку",
      "\"alpha\" — slice(2) сохраняет только первый пользовательский аргумент",
      "\"app.ts alpha beta\" — slice(2) удаляет только node/bun и run",
      "[\"alpha\",\"beta\"] — Bun.argv это [bunPath, scriptPath, ...userArgs], поэтому slice(2) — ровно пользовательские аргументы"
    ],
    "correctIndex": 3,
    "explanation": "Bun.argv[0] — исполняемый файл bun, Bun.argv[1] — путь скрипта точки входа, а собственные аргументы пользователя следуют далее — поэтому argv.slice(2) — стандартная идиома для CLI-флагов и позиционных аргументов. JSON.stringify этого среза выводит [\"alpha\",\"beta\"] и ничего больше.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "app.ts: import './lib.ts'; console.log('app', import.meta.main);  lib.ts: console.log('lib', import.meta.main); — запуск bun run app.ts выводит:",
    "options": [
      "lib false, затем app true — импорты вычисляются до собственного тела модуля точки входа, а import.meta.main истинно только в модуле точки входа",
      "app true, затем lib false",
      "lib true, затем app true — main распространяется на импорты",
      "app false, затем lib false — import.meta.main под bun run всегда false"
    ],
    "correctIndex": 0,
    "explanation": "Вычисление модулей сначала запускает lib.ts, где import.meta.main ложно, потому что lib.ts был импортирован, а не запущен; затем модуль точки входа app.ts выполняет своё тело с import.meta.main === true. Эта асимметрия — ровно то, на что полагается паттерн 'if (import.meta.main) run CLI'.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "class P { constructor(private x: number) {} } const p = new P(5); console.log(p.x); — под bun run это выводит:",
    "options": [
      "undefined, потому что приватные свойства-параметры стираются, как другой синтаксис типов",
      "5 — свойство-параметр генерирует this.x = x во время выполнения, а private в TypeScript — ограничение только времени компиляции, которое Bun не форсит",
      "TypeError: x недоступен снаружи класса",
      "5 только после добавления геттера, поскольку Bun излучает приватные поля #x"
    ],
    "correctIndex": 1,
    "explanation": "Свойства-параметры — исключение из стирания: Bun излучает настоящее присваивание this.x = x, поэтому свойство существует и хранит 5. Однако ключевое слово private — чисто правило доступа уровня tsc, поэтому чтение p.x при исполнении во вкусе обычного JavaScript работает — #поле не создаётся.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "const arr = [1, 2] as const; arr.push(3); console.log(arr.join(',')); — под bun run это выводит:",
    "options": [
      "1,2 — as const замораживает массив, поэтому push молча ничего не делает",
      "Ошибку при запуске: Bun проверяет типы as const и отклоняет push на readonly-кортеже",
      "1,2,3 — as const стирается во время выполнения (массив — обычный изменяемый массив), а Bun не проверяет push по типам",
      "1,2,3,undefined — push дописывает, но join показывает дыру"
    ],
    "correctIndex": 2,
    "explanation": "as const лишь сужает тип до readonly-кортежа; во время выполнения он ничего не излучает, оставляя обычный массив, который push может изменять. tsc пометил бы push, но Bun только транспиллирует, поэтому программа выполняется и выводит 1,2,3. Ничего не заморожено — для этого понадобился бы Object.freeze.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "let ran = false; test.skip('later', () => { ran = true; }); — после bun test ran равен, а тест сообщается как:",
    "options": [
      "true, и провалился, потому что пропущенные тесты по-прежнему выполняют свои тела",
      "true, и прошёл — skip лишь скрывает тест из сводки",
      "undefined в точке утверждения, потому что файл пропущен целиком",
      "false, и сообщается как пропущенный — колбэк никогда не вызывается"
    ],
    "correctIndex": 3,
    "explanation": "test.skip регистрирует случай, не запуская его: bun test считает его пропущенным, а тело — включая присваивание ran = true — никогда не выполняется. Это отличие от теста, который запустился и затем игнорируется, а также от случаев test.todo, которые никогда не были написаны.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "bun test --test-name-pattern='add' на файле с test('add works', ...) (проходящим) и test('delete works', () => { throw ... }) — что происходит?",
    "options": [
      "Запускается только 'add works' и проходит; 'delete works' пропущен фильтром по имени, поэтому запуск завершается с 0",
      "Запускаются оба; фильтр лишь переименовывает вывод, поэтому бросающий тест проваливает запуск",
      "Не запускается ни один, потому что --test-name-pattern требует также аргумент-файл",
      "'delete works' запускается первым по алфавиту независимо от шаблона"
    ],
    "correctIndex": 0,
    "explanation": "Шаблон имени выбирает тесты до выполнения: 'add works' совпадает и проходит, 'delete works' не совпадает и сообщается пропущенным, поэтому его бросок никогда не происходит, а код выхода отражает только выбранные тесты. Выбор пути к файлу и выбор по шаблону имени компонуются: путь выбирает файлы, шаблон — тесты внутри них.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": ".env содержит строку: export GREETING=\"hi there\" — а app.ts логирует process.env.GREETING под bun run. Выводит:",
    "options": [
      "export GREETING=\"hi there\" — строка берётся буквально",
      "hi there — export принимается, кавычки снимаются, а внутренний пробел сохраняется",
      "\"hi there\" включая символы кавычек",
      "undefined — строки, начинающиеся с export, пропускаются парсером Bun"
    ],
    "correctIndex": 1,
    "explanation": "Парсер dotenv в Bun принимает обычный префикс export и снимает один слой совпадающих кавычек вокруг значения, поэтому пробел внутри сохраняется, а кавычки — нет. Результат — голая строка hi there, в точности как если бы строка читалась GREETING=hi there.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "const out = await $`echo $FOO`.env({ ...process.env, FOO: 'bar' }).text(); console.log(out); — при FOO, не заданной в оболочке, выводит:",
    "options": [
      "bar — .env({...}) на этой одной команде поставляет FOO=bar в её окружение, переопределяя унаследованный process.env для той команды",
      "(пустая строка) — переменные оболочки в $ шаблонах всегда берутся из буквального текста шаблона, а не .env()",
      "Ошибку: .env() можно вызывать только на самой функции $, а не на команду",
      "$FOO — оболочка эхом выводит неразвёрнутое имя переменной"
    ],
    "correctIndex": 0,
    "explanation": "Per-command .env({...}) заменяет окружение, с которым стартует та одна команда, поэтому echo видит FOO=bar, хотя у родительского процесса FOO нет. Развёртывание process.env первым — обычный паттерн, когда нужно наследование плюс переопределения; сам process.env родителя не трогается.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "hi.txt содержит ровно hi (2 байта). const n = await Bun.write(Bun.stdout, Bun.file('hi.txt')); console.log('bytes:', n); — вывод:",
    "options": [
      "Ничего в stdout, кроме 'bytes: 2' как возвращаемого значения, напечатанного средой выполнения",
      "Ошибка, брошенная синхронно, потому что Bun.stdout доступен только для чтения как назначение",
      "hi.txt напечатан в stdout, и залоггирован bytes: 2",
      "hi, записанное Bun.write в stdout, запускает строку лога bytes: 2 — n разрешается в 2 записанных байта"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write принимает Bun.stdout как назначение и потоково отправляет туда BunFile (путь cat на sendfile), разрешаясь в число записанных байтов. Поэтому терминал показывает hi от самой записи, затем строку console.log, сообщающую 2.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "const w = Bun.file('out.txt').writer(); w.write('a'); w.write('b'); w.end(); — после этого out.txt содержит:",
    "options": [
      "ab — FileSink буферизует обе записи, а end() сбрасывает и закрывает файл с обоими чанками по порядку",
      "только b — каждый write() заменяет буферизованное содержимое",
      "a — сбрасывается только первый чанк; end() отбрасывает остальное",
      "Пустой файл — write() требует await, прежде чем что-либо буферизуется"
    ],
    "correctIndex": 0,
    "explanation": "FileSink.write() дописывает чанки в свой внутренний буфер (автоматически сбрасываясь на высокой отметке), а end() сбрасывает оставшееся и закрывает файл. Две записи с последующим end() поэтому дают конкатенацию ab без переоткрытия файла между чанками.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "console.log(Bun.file('blob', { type: 'application/json' }).type); — выводит:",
    "options": [
      "text/plain;charset=utf-8 — опция { type } игнорируется для путей без расширения",
      "application/json;charset=utf-8 — явная опция типа переопределяет догадку по расширению (чей откат был бы text/plain)",
      "application/json — в точности, charset никогда не дописывается",
      "undefined — type доступен только после чтения файла"
    ],
    "correctIndex": 1,
    "explanation": "Второй аргумент Bun.file переопределяет MIME-тип, угаданный по расширению; Bun сообщает заданный тип с его суффиксом charset, как в собственном примере документации (\"application/json;charset=utf-8\"). Без опции путь без расширения откатывается к text/plain;charset=utf-8.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "const r = await $`echo hi`.quiet(); console.log(JSON.stringify(r.stdout.toString())); — терминал показывает:",
    "options": [
      "hi, напечатанный оболочной командой, затем JSON-строку — quiet() является no-op при ожидании",
      "Вообще ничего: quiet() также отбрасывает захваченный stdout на результате",
      "Только залоггированное \"hi\\n\" — собственное эхо команды подавлено quiet(), но r.stdout по-прежнему хранит hi плюс перевод строки",
      "Ошибку: quiet() нельзя сочетать с деструктуризацией stdout"
    ],
    "correctIndex": 2,
    "explanation": "quiet() лишь останавливает Bun Shell от эха вывода команды в ваш терминал; ожидаемый результат по-прежнему несёт stdout как Buffer. Поэтому единственный вывод — строка JSON.stringify с \"hi\\n\" — обратите внимание, завершающий перевод строки присутствует в сыром буфере (только .text() его обрезает).",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "const data = await $`echo '{\"n\": 5}'`.json(); console.log(data.n); — выводит:",
    "options": [
      "{\"n\": 5} — .json() возвращает сырую строку stdout для вашего разбора",
      "undefined — .json() читает последний package.json вместо stdout",
      "Ошибку: вывод оболочки с кавычками Bun не может разобрать как JSON",
      "5 — .json() разбирает stdout как JSON, а обрезка в стиле .text() не применяется"
    ],
    "correctIndex": 3,
    "explanation": ".json() у Bun Shell читает stdout команды и разбирает его как JSON, возвращая результирующий объект, поэтому data.n — число 5. Это оболочный аналог .text() (строка) и .blob() (Blob), и как они подразумевает тихий вывод.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "w1.ts и w2.ts каждый содержат: let n = 0; self.onmessage = () => { n++; self.postMessage(n); }; Главный постит data обоим Worker, затем постит первому снова. Ответы:",
    "options": [
      "1 от w1, 1 от w2, затем 2 от w1 — у каждого Worker собственный n, начинающийся с 0",
      "1, 2, 3 — Worker разделяют один счётчик через кучу главного потока",
      "1, 1, 1 — postMessage копирует n по значению, поэтому инкременты никогда не накапливаются",
      "w2 никогда не отвечает: сообщения получает только первый созданный Worker"
    ],
    "correctIndex": 0,
    "explanation": "Каждый Worker — изолированный realm со своей копией n. Первый постинг поднимает приватный счётчик каждого Worker до 1; второй постинг в w1 поднимает только счётчик w1 до 2, пока w2 остаётся на 1. Разделение такого счётчика потребовало бы пересылки значения туда-сюда в сообщениях.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Монорепо: packages/a/package.json есть { \"name\": \"a\", \"version\": \"1.0.0\", \"main\": \"index.js\" }, корень зависит от \"a\": \"*\", и вы выполняете bun install, затем import x from 'a'. Что загружается?",
    "options": [
      "Опубликованный тарбол a@1.0.0, загруженный из реестра",
      "packages/a/index.js через символическую ссылку node_modules/a, которую Bun создаёт для локального пакета workspace",
      "Ошибка, пока a не будет опубликован, потому что workspace не могут удовлетворять диапазон реестра",
      "node_modules/a/index.js как жёсткая копия, обновляемая во время установки"
    ],
    "correctIndex": 1,
    "explanation": "Поскольку a — член workspace (совпадающий с объявлением workspaces корня/структурой верхнего уровня), Bun устанавливает его символической ссылкой из node_modules/a на packages/a, а не загружает копию из реестра. Правки внутри packages/a поэтому живы в корневом проекте без переустановки.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Корневой package.json имеет \"overrides\": { \"lodash\": \"4.17.21\" }, а зависимость требует lodash ^3.0.0. После bun install lodash в node_modules:",
    "options": [
      "3.x — overrides лишь предупреждают о несовпадении, диапазон родителя по-прежнему побеждает",
      "Вообще не установлен — overrides удаляет конфликтующие транзитивные зависимости",
      "4.17.21 — корневое переопределение форсит эту точную версию для каждого потребителя в дереве, вытесняя диапазон ^3.0.0 родителя",
      "Две копии рядом: вложенная 3.x и поднятая 4.17.21"
    ],
    "correctIndex": 2,
    "explanation": "overrides — указание разрешателю: где бы lodash ни появлялся в графе зависимостей, используется версия 4.17.21, даже если родительский пакет объявил ^3.0.0. В этом его назначение — латать транзитивную зависимость, которую вы не контролируете, ценой того, что родитель затем работает против основной версии, которую не просил.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./main.ts'], outdir: './out', format: 'iife', globalName: 'MyApp' }), где main.ts имеет export const answer = 42. Излучённый бандл:",
    "options": [
      "Есть ESM-файл, импортёры которого должны использовать операторы import",
      "Содержит верхнеуровневый export const answer, который классический тег <script> может прочитать напрямую",
      "Терпит неудачу, потому что формат iife вообще не может выставлять экспорты",
      "Оборачивает всё в IIFE и присваивает экспорты глобалу MyApp, поэтому window.MyApp.answer равен 42 без каких-либо верхнеуровневых экспортов в файле"
    ],
    "correctIndex": 3,
    "explanation": "Вывод IIFE — единый самодостаточный скрипт: Bun оборачивает бандл в немедленно вызываемую функцию (сохраняя внутренности приватными) и прикрепляет экспорты точки входа к глобалу, названному globalName. Обычное включение <script src> поэтому получает MyApp.answer без всякого модульного синтаксиса.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./i.ts'], outdir: './out', loader: { '.md': 'text' } }), где i.ts делает import md from './note.md', а note.md содержит '# Title'. Упакованный код видит md как:",
    "options": [
      "Строку '# Title' — опция loader отображает расширение .md в текстовый загрузчик Bun, поэтому импорт встраивает содержимое файла строкой",
      "Объект { default: '# Title', loader: 'text' }, который нужно деструктурировать",
      "Разобранный вывод преобразования markdown-в-HTML",
      "Bun.file('note.md') во время выполнения, читающий диск при запуске бандла"
    ],
    "correctIndex": 0,
    "explanation": "loader: { '.md': 'text' } назначает встроенный текстовый загрузчик файлам .md для этой сборки, поэтому импорт note.md даёт его сырое содержимое строковой константой в бандле. Плагин не нужен, потому что существующий загрузчик уже делает работу; плагины оправдываются, когда содержимое нужно синтезировать или трансформировать.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'jsx', jsx: { runtime: 'classic' } }).transformSync('const el = <div>hi</div>;').code содержит:",
    "options": [
      "Вызов document.createElement('div'), сгенерированный классической средой",
      "React.createElement(\"div\", null, \"hi\") (фабрика/фрагмент классической среды по умолчанию) — идентификатор React должен быть в области видимости во время выполнения",
      "Вызов jsx(), импортируемый из react/jsx-runtime",
      "Литеральную строку '<div>hi</div>', пропущенную без изменений"
    ],
    "correctIndex": 1,
    "explanation": "Классическая среда компилирует JSX в вызовы фабрики с React.createElement/React.Fragment по умолчанию, если jsx.factory/jsx.fragment не говорят иначе. Автоматическая среда вместо этого излучала бы вызовы jsx() на импортируемом модуле среды выполнения — путаница этих двух объясняет, почему код, транспиллированный классической средой, падает с 'React is not defined' в модулях без области видимости.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "build-info.ts: export function answer() { return 42; }  main.ts: import { answer } from './build-info.ts' with { type: 'macro' }; console.log(answer()); — после bun build ./main.ts бандл содержит:",
    "options": [
      "import { answer }, сохранённый и разрешаемый во время выполнения",
      "Тело функции макроса, скопированное рядом с вызовом",
      "console.log(42) с макросом, заменённым встроенным его возвращаемым значением 42 — сама функция в бандле не появляется",
      "Вызов answer() во время выполнения, который среда выполнения Bun никогда не может удовлетворить, падающий при запуске"
    ],
    "correctIndex": 2,
    "explanation": "Макросы выполняются во время упаковки: Bun вызывает answer() на своём потоке макросов, сериализует возвращённые 42 и вставляет их в AST вместо вызова. Упакованный вывод поэтому уже содержит литеральные 42 — выполнение работы функции (чтение файлов, git, fetch) во время сборки — в этом и смысл.",
    "docUrl": "https://bun.sh/docs/bundler/macros",
    "topics": [
      "transpiler",
      "bundler"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "На Mac вы запускаете: bun build --compile --target=bun-linux-x64 ./main.ts --outfile app — затем ./app на Mac и ./app на Linux-машине. Результаты:",
    "options": [
      "./app работает на обоих; --target влияет только на флаги оптимизации",
      "./app работает на Mac; на Linux падает, потому что ему нужен установленный Bun",
      "Оба падают: кросс-компилированные бинари — искалеченные заглушки",
      "./app не может выполниться на Mac (это Linux x86-64 ELF), но работает на Linux-машине без установленного Bun"
    ],
    "correctIndex": 3,
    "explanation": "--target=bun-linux-x64 вместе с --compile производит автономный исполняемый файл Linux со встроенной средой выполнения Bun для той платформы. Ваш Mac не может выполнить Linux ELF, а хост Linux запускает его напрямую — кросс-компиляция обменивает локальную запускаемость на поставку артефактов на целевую ОС деплоя.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Обработчик: fetch() { const s = new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode('a')); c.enqueue(new TextEncoder().encode('b')); c.close(); } }); return new Response(s); } — тело клиента:",
    "options": [
      "ab — оба поставленных в очередь чанка потоково отправлены клиенту и склеены HTTP-клиентом",
      "a — отправляется только первый чанк до возврата обработчика",
      "Пустое тело, потому что Response из потока требует опции streaming:false у Bun.serve",
      "Литеральный текст [object ReadableStream]"
    ],
    "correctIndex": 0,
    "explanation": "new Response(stream) — потоковое тело: Bun прокачивает каждый поставленный в очередь чанк в сокет по мере прибытия и завершает тело при close(), поэтому клиент пересобирает 'a' + 'b' в ab. Возврат потока не ждёт его завершения, прежде чем ответить, — в этом и смысл потоковых ответов.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server",
      "workers-and-streams"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "routes: { '/greet/:name': req => new Response(req.params.name) } — GET /greet/Jane%20Doe возвращает тело:",
    "options": [
      "Jane%20Doe — params несут сырой закодированный сегмент",
      "Jane Doe — извлечённый параметр URL-декодируется до попадания в req.params.name",
      "Jane+Doe — %20 декодируется как плюс",
      "404 от обработчика отката, потому что %20 не соответствует :name"
    ],
    "correctIndex": 1,
    "explanation": "Извлечение параметров маршрута URL-декодирует значение сегмента, поэтому %20 становится настоящим пробелом в req.params.name, а тело ответа — 'Jane Doe'. Сырая закодированная форма по-прежнему доступна в URL запроса, если обработчику когда-либо понадобится.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Два WebSocket-клиента подписаны на 'news'. HTTP-обработчик fetch выполняет server.publish('news', 'hello'). Что наблюдают клиенты?",
    "options": [
      "Ничего: server.publish работает только внутри websocket-обработчика сообщений",
      "Только клиент, чей запрос на апгрейд последним вызывал server.publish",
      "Оба клиента получают сообщение с данными 'hello', хотя publish был вызван из HTTP-обработчика без ws в области видимости",
      "Ошибку: publish требует хотя бы один аргумент ws"
    ],
    "correctIndex": 2,
    "explanation": "server.publish(topic, data) на объекте сервера Bun.serve рассылает каждому сокету, подписанному на эту тему, из любого кода, держащего ссылку на сервер, — включая HTTP-обработчики. Внутри websocket-обработчика та же рассылка доступна как ws.publish(topic, data).",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets",
      "http-server"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "db.exec('PRAGMA foreign_keys = ON'); CREATE TABLE child(parent_id INTEGER REFERENCES parent(id)); затем INSERT INTO child VALUES (999) при отсутствии родителя 999 — вставка:",
    "options": [
      "Молча успешно проходит, потому что bun:sqlite форсит ссылки только для таблиц, созданных с { strict: true }",
      "Проходит, но логирует предупреждение — bun:sqlite никогда не бросает constraint-ошибки",
      "Сохраняет NULL в parent_id вместо 999",
      "Бросает constraint-ошибку (FOREIGN KEY constraint failed) и ничего не вставляет, теперь, когда форсирование включено на этом соединении"
    ],
    "correctIndex": 3,
    "explanation": "При выполненной PRAGMA foreign_keys = ON на соединении SQLite проверяет предложения REFERENCES на каждой записи, поэтому вставка дочерней строки, указывающей на несуществующего родителя, бросает исключение вместо сохранения висячей ссылки. Без прагмы та же вставка охотно проходила бы — классический подвох SQLite, который эта строка существует чтобы избежать.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "db.query('SELECT NULL AS v').get() в bun:sqlite возвращает:",
    "options": [
      "{ v: null } — SQL NULL отображается в JavaScript null на возвращённых строках",
      "{ v: undefined } — bun:sqlite использует undefined для столбцов NULL",
      "{ v: '' } — NULL становится пустой строкой",
      "{} — столбцы NULL полностью опускаются из объектов строк"
    ],
    "correctIndex": 0,
    "explanation": "bun:sqlite материализует NULL как null (числа для INTEGER/REAL, строки для TEXT, Uint8Array для BLOB, null для NULL), поэтому строка — { v: null }, а 'v' in row истинно. Код, различающий отсутствующие столбцы от присутствующих-но-NULL, должен тестировать на null, а не undefined.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "dlopen('./libx.so', { len: { args: ['cstring'], returns: 'i32' } }) для C-функции в стиле size_t int len(const char*), затем lib.symbols.len('hello') — результат:",
    "options": [
      "Бросает исключение: аргументы cstring должны быть Uint8Array, JS-строки отклоняются",
      "5 — Bun маршалит 'hello' во временный буфер UTF-8, завершающийся NUL, на время вызова, а C-функция возвращает его длину",
      "Значение указателя временного буфера, как число",
      "9 — UTF-16 кодовые единицы JS-строки передаются включая NUL"
    ],
    "correctIndex": 1,
    "explanation": "Параметр 'cstring' маршалит строку JavaScript во временный буфер UTF-8, завершающийся NUL, валидный на время вызова; поэтому C-функция len видит hello и возвращает 5. Буфер освобождается при возврате, поэтому C-код должен копировать всё, что ему нужно сохранить.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "const lib = dlopen('./does-not-exist.so', { f: { args: [], returns: 'void' } }); console.log('loaded'); — что происходит?",
    "options": [
      "'loaded' печатается, а ошибка появляется только при первом вызове lib.symbols.f",
      "'loaded' печатается, а отсутствующие символы становятся заглушками no-op",
      "dlopen бросает исключение немедленно (нельзя открыть библиотеку), поэтому 'loaded' никогда не печатается",
      "Процесс молча завершается с кодом 0 до строки лога"
    ],
    "correctIndex": 2,
    "explanation": "dlopen открывает разделяемую библиотеку eagerly: несуществующий путь бросает исключение на вызове dlopen, до любого доступа к символам. Код, желающий терпеть необязательную нативную библиотеку, должен сам оборачивать dlopen в try/catch и откатываться к чисто JS-реализации.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "import { readFileSync } from 'fs'; console.log(readFileSync('./cfg.json', 'utf8')); под bun run (cfg.json существует) — результат:",
    "options": [
      "Ошибка: модуль не найден 'fs' — префикс node: обязателен под Bun",
      "Вместо этого читает node_modules/fs и падает, если такого пакета не установлено",
      "undefined — голый 'fs' разрешается, но является пустой заглушкой",
      "Содержимое файла строкой — голые имена встроенных модулей разрешаются в те же реализации, что и node:fs"
    ],
    "correctIndex": 3,
    "explanation": "Bun разрешает ядерные встроенные модули и голыми ('fs', 'path'), и с префиксом node:, с идентичными реализациями, поэтому readFileSync возвращает текст файла в точности как написание node:fs. Префикс — защита ясности/затенения, а не требование для работы импорта.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "const e = new EventEmitter(); const p = once(e, 'x'); e.emit('x', 9); console.log(JSON.stringify(await p)); — выводит:",
    "options": [
      "[9] — once() разрешается массивом аргументов следующего излучения",
      "9 — once() разрешается одиночным аргументом без обёртки",
      "undefined — once() разрешается только если слушатель был сначала прикреплён через e.once",
      "['x',9] — once() включает имя события в нагрузку"
    ],
    "correctIndex": 0,
    "explanation": "once() из node:events возвращает promise следующего излучения, разрешаясь массивом аргументов ([9] здесь), а не голым значением. Эта форма массива зеркалит rest-параметры, поэтому `const [value] = await once(emitter, 'x')` — идиоматичная деструктуризация.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "В ESM .ts-файле, запущенном Bun: console.log(typeof __dirname); — выводит:",
    "options": [
      "'undefined' — как Node ESM, Bun оставляет __dirname незаданным в модулях",
      "'string' — Bun предоставляет __dirname (__filename) глобалами даже в ESM-модулях, строкой является содержащий каталог",
      "'object' — __dirname под Bun является объектом URL",
      "Бросает ReferenceError: __dirname is not defined in ESM scope"
    ],
    "correctIndex": 1,
    "explanation": "Bun вставляет глобалы __dirname/__filename эпохи CommonJS в каждый модуль, включая ESM, поэтому typeof __dirname — 'string', а значение — каталог исходного файла. Node ESM здесь дал бы undefined и форсировал танец fileURLToPath(import.meta.url), который код на Bun может пропустить.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "server.ts логирует 'started v1'. Вы запускаете bun --watch run server.ts, затем редактируете строку лога на 'started v2' и сохраняете. Что происходит?",
    "options": [
      "Ничего: --watch следит только за тестовыми файлами, а не за целями run",
      "Печатается ошибка, и процесс завершается при первом изменении файла",
      "Bun обнаруживает изменение, завершает старый процесс и перезапускает server.ts, логируя 'started v2' — встроенная замена nodemon",
      "Правка загружается в запущенный процесс без перезапуска, поэтому старый обработчик продолжает отдавать код v1"
    ],
    "correctIndex": 2,
    "explanation": "bun --watch run <entry> следит за графом модулей точки входа, перезапускает процесс при изменениях и перезапускает его сверху — сохранённая правка поэтому даёт свежее выполнение 'started v2'. Это прямая замена оборачивания сервера в nodemon/ts-node при разработке.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Папка содержит a.txt и каталог sub/. [...new Bun.Glob('*').scanSync({ cwd: '.', onlyFiles: false })] включает:",
    "options": [
      "Только a.txt — scanSync всегда фильтрует каталоги независимо от onlyFiles",
      "Только sub — '*' предпочитает имя каталога",
      "Ничего: '*' с onlyFiles:false — недопустимая комбинация",
      "И 'a.txt', и 'sub' — при отключённом onlyFiles совпадающие каталоги возвращаются записями наряду с файлами"
    ],
    "correctIndex": 3,
    "explanation": "onlyFiles по умолчанию true и спрятал бы sub; установка false заставляет scanSync излучать и совпадающие каталоги, поэтому сканирование '*' по папке даёт и файл a.txt, и каталог sub. Шаблоны совпадения и опции компонуются: '*' выбирает имена, onlyFiles решает, какие виды записей выживают.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "const g = new Bun.Glob('@(a|b).ts'); console.log(g.match('b.ts'), g.match('c.ts')); — выводит:",
    "options": [
      "true false — @(a|b) это extglob 'ровно одно из', поэтому b.ts совпадает, а c.ts — нет",
      "true true — @(...) это группа захвата, соответствующая любому одиночному символу",
      "false false — скобки буквальные в шаблонах glob Bun",
      "true false, но match() возвращает захваченную 'b' и undefined вместо булевых значений"
    ],
    "correctIndex": 0,
    "explanation": "Префикс @ квантифицирует альтернацию как ровно-одно-из: 'b.ts' удовлетворяет @(a|b) с последующим .ts, а 'c.ts' — нет. match() возвращает булевы значения (true/false), никогда не захваченный текст — синтаксис шаблона (включая extglob) влияет только на то, какие строки совпадают.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "package.json: \"imports\": { \"#util\": \"./src/util.ts\" }. src/util.ts экспортирует const x = 1. import { x } from '#util' в соседнем модуле под bun run — x это:",
    "options": [
      "Ошибка: спецификаторам #-требуется плагин бандлера под Bun",
      "1 — приватное сопоставление imports разрешает '#util' в ./src/util.ts относительно того package.json",
      "undefined — поля imports чтит только TypeScript, а не во время выполнения",
      "Содержимое node_modules/#util, если присутствует, иначе 1"
    ],
    "correctIndex": 1,
    "explanation": "Bun реализует стандартное сопоставление подпутей поля imports: '#util' ищется в карте imports ближайшего package.json и разрешается в ./src/util.ts, поэтому x === 1. Сопоставление приватно для того пакета — нижестоящие потребители не могут импортировать '#util' извне него.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "util.ts содержит export const x = 7. entry.ts: import { x } from './util.ts'; console.log(x); — под bun run выводит:",
    "options": [
      "Ошибку: явные расширения .ts отклоняются, импорты должны быть без расширений",
      "undefined — спецификатор .ts разрешается в стаб только типов",
      "7 — Bun загружает явно названный .ts-файл напрямую, транспиллируя его, без нужного зондирования расширений",
      "7 только если также существует util.js как настоящий файл времени выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Bun принимает явные расширения .ts (и .tsx/.js/.jsx) в относительных импортах и загружает именно этот файл, транспиллируя на лету. Стиль без расширения тоже работает через зондирование, но явная форма однозначна — и это валидный код Bun, хотя чистый Node ESM отклонил бы расширение .ts.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution",
      "typescript"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "const h = new Bun.CryptoHasher('sha256'); h.update('hello'); console.log(h.digest('hex').slice(0, 8)); — выводит:",
    "options": [
      "b94d27b9 — это SHA-256 от 'hello world', поэтому update() дописал скрытый суффикс",
      "Дамп объекта вроде Uint8Array(32) [...] — digest('hex') игнорируется",
      "Пустую строку — digest() сначала нужно дождаться",
      "2cf24dba — первые 8 hex-символов SHA-256('hello'), возвращённые, потому что digest('hex') финализирует хешер hex-строкой"
    ],
    "correctIndex": 3,
    "explanation": "CryptoHasher.update() подаёт 'hello' в SHA-256, а digest('hex') возвращает полный строчный hex-дайджест, чьё начало — знакомое 2cf24dba для 'hello'. Префикс b94d27b9 принадлежит 'hello world' — различие границы слова, которое update() добросовестно захешировал бы, будь оно присутствующим.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing",
      "runtime-apis"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "const hash = await Bun.password.hash('pw'); console.log(await Bun.password.verify('pw', hash)); — выводит:",
    "options": [
      "true — hash() по умолчанию argon2id со свежей солью, закодированной в строку хеша, а verify() обнаруживает алгоритм по хешу и подтверждает совпадение",
      "false — verify нужен исходный объект параметров, переданный второй раз",
      "Саму строку хеша — verify возвращает сохранённый хеш при успехе",
      "Ошибку: Bun.password только синхронный"
    ],
    "correctIndex": 0,
    "explanation": "Bun.password.hash генерирует солёный хеш argon2id (алгоритм и параметры стоимости встроены в строку PHC), а verify() разбирает эти метаданные, пересчитывает и разрешается в true для правильного пароля. Аргумент алгоритма во время verify не нужен, потому что хеш его несёт.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "namespace NS { export const x = 1; } console.log(NS.x); — под bun run выводит:",
    "options": [
      "undefined — пространства имён стёрты, поэтому NS не существует во время выполнения",
      "1 — содержащее значение пространство имён излучает настоящий объект времени выполнения NS с экспортированными значениями",
      "TypeError: NS не экспортирован в глобальную область",
      "Ошибку при запуске: Bun не поддерживает пространства имён"
    ],
    "correctIndex": 1,
    "explanation": "Поскольку пространство имён объявляет значение, транспилятор излучает настоящий объект NS (классический паттерн IIFE-объединения) с x = 1, поэтому NS.x во время выполнения читается как 1. Исчезают при транспиляции только чисто типовые пространства имён; пространства значений в этом отношении ведут себя как перечисления.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "let n = 0; describe('A', () => { beforeEach(() => { n++; }); test('a1', () => console.log('a1', n)); test('a2', () => console.log('a2', n)); }); describe('B', () => { test('b1', () => console.log('b1', n)); }); — bun test логирует по порядку:",
    "options": [
      "a1 1, a2 1, b1 1 — ограниченный хук выполняется один раз на весь файл",
      "a1 0, a2 0, b1 0 — хуки, зарегистрированные в describe, никогда не выполняются",
      "a1 1, a2 2, b1 2 — beforeEach с областью describe инкрементирует n только перед каждым тестом A; тест B не запускает хук (n остаётся 2, не сбрасывается)",
      "a1 1, a2 2, b1 3 — хук файлоглобален и также оборачивает тест B"
    ],
    "correctIndex": 2,
    "explanation": "beforeEach живёт внутри describe('A'), поэтому выполняется перед a1 (n становится 1) и снова перед a2 (n становится 2). b1 из B находится вне этой области: хук для него не выполняется, но n — общая внешняя переменная, которую ничего не сбрасывает, поэтому читается по-прежнему 2. Область хуков управляет тем, какие тесты триггерят хук, а не копией внешнего состояния на describe.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "const fn = mock(() => 7); fn(); fn.mockClear(); expect(fn).toHaveBeenCalledTimes(0); console.log(fn()); — что происходит?",
    "options": [
      "expect проваливается: mockClear() также удаляет реализацию, поэтому утверждение о числе вызовов проверяется против стаба, который бросает исключение",
      "fn() возвращает undefined, а число вызовов 2 — mockClear() является no-op в bun:test",
      "Ошибка: mockClear не является API bun:test, и строка бросает TypeError",
      "expect проходит (история вызовов сброшена в ноль), а fn() затем возвращает 7 (реализация сохранена), печатая 7"
    ],
    "correctIndex": 3,
    "explanation": "mockClear() очищает записанные вызовы/результаты мока, оставляя реализацию на месте: ожидание нулевого числа вызовов проходит, а вызов fn() после по-прежнему возвращает 7 (записывая один свежий вызов). Удаление реализации заодно — работа mockReset в API, совместимом с Jest.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "$.env({ FOO: 'global' }); const out = await $`echo $FOO`.text(); console.log(out); const out2 = await $`echo $FOO`.env({ FOO: 'local' }).text(); console.log(out2); — выводит:",
    "options": [
      "global, затем local — $.env() задаёт ambient-значение оболочки по умолчанию, а per-command .env() переопределяет его только для той команды",
      "(пусто), затем local — ambient $.env применяется только к командам без собственного .env()",
      "global, затем global — per-command .env() игнорируется после вызова $.env()",
      "Ошибка: $.env можно вызывать только один раз на процесс"
    ],
    "correctIndex": 0,
    "explanation": "Вызов .env() на самой функции $ устанавливает окружение по умолчанию Bun Shell ('global' здесь); цепочный .env() на одной команде накладывает 'local' поверх этого значения по умолчанию только для той команды. Ни один вызов не пишет в process.env, а $.env() без аргументов сбрасывает значение по умолчанию оболочки.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "await Bun.write('tmp.txt', 'x'); await Bun.file('tmp.txt').delete(); console.log(await Bun.file('tmp.txt').exists()); — выводит:",
    "options": [
      "true — delete() удаляет только ссылку BunFile, а не файл",
      "false — delete() отлинковывает файл, а exists() затем разрешается в false для того же пути",
      "Бросает исключение: delete() на существующем файле — ошибка в Bun",
      "0 — exists() возвращает размер файла после удаления"
    ],
    "correctIndex": 1,
    "explanation": "BunFile.delete() удаляет лежащий в основе файл с диска; свежий Bun.file('tmp.txt') после сообщает exists() === false (и size 0), потому что каждый BunFile — просто ленивая ссылка на путь. Удаление — единственная мутирующая операция у в остальном ориентированного на чтение BunFile.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "const out = await $`echo $(printf hi)`.text(); console.log(out); — выводит:",
    "options": [
      "`echo hi` — обратные кавычки и $(...) оба буквальные в шаблонах Bun Shell",
      "$(printf hi) — подстановка команд в Bun.$ не поддерживается",
      "hi — $(...) запускает printf, вставляет его вывод hi во внешнюю команду echo, чей обрезанный stdout возвращает .text()",
      "Ошибка: вложенные команды внутри $ шаблонов не разрешены"
    ],
    "correctIndex": 2,
    "explanation": "Bun Shell реализует подстановку $(...) в стиле bash: внутренний printf hi запускается, его stdout ('hi') вставляется во внешнюю командную строку, echo его печатает, а .text() возвращает обрезанный результат 'hi'. Вложенные обратные кавычки не сработали бы — сырой шаблон заканчивается на внутренней обратной кавычке, — поэтому $(...) и есть форма подстановки.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "const w = new Worker('./w.ts'); w.onmessage = (e) => console.log('got', e.data); w.terminate(); w.postMessage('go'); — консоль показывает:",
    "options": [
      "got go — terminate() лишь ставит Worker на паузу до следующего сообщения",
      "got go, затем процесс зависает, потому что завершённый Worker не может завершиться",
      "Ошибка, синхронно брошенная самой строкой postMessage",
      "Ничего из onmessage — terminate() останавливает поток Worker немедленно, поэтому более поздний postMessage никогда не будет отвечен"
    ],
    "correctIndex": 3,
    "explanation": "worker.terminate() убивает поток Worker начисто: дальнейшие сообщения не обрабатываются, а пара его onmessage/postMessage молчит, поэтому строка 'got' никогда не печатается. Корректное завершение потребовало бы, чтобы Worker ответил на stop-сообщение перед завершением.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "console.log(Bun.semver.satisfies('1.2.3', '^1.0.0'), Bun.semver.satisfies('2.0.0', '^1.0.0')); — выводит:",
    "options": [
      "true false — 1.2.3 внутри ^1.0.0 (>=1.0.0 <2.0.0), а 2.0.0 пересекает границу основной версии, которую диапазон с кареткой запрещает",
      "true true — ^1.0.0 означает '1.x или новее' без верхней границы",
      "false false — satisfies() ожидает порядок аргументов (range, version)",
      "1.2.3 2.0.0 — satisfies возвращает совпадающую строку версии"
    ],
    "correctIndex": 0,
    "explanation": "Диапазон с кареткой ^1.0.0 допускает любую версию от 1.0.0 до (не включая) 2.0.0, поэтому 1.2.3 ему удовлетворяет, а 2.0.0 — нет, и Bun.semver.satisfies возвращает обычные булевы значения в порядке (version, range). Это та же логика диапазонов, что менеджеры пакетов используют для разрешения зависимостей.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./src/deep/index.ts'], root: './src', outdir: './out' }) излучает бандл по адресу:",
    "options": [
      "./out/index.js — root заставляет Bun.build сплющивать точки входа до их имён файлов",
      "./out/deep/index.js — выходные пути вычисляются относительно root ('./src'), поэтому src/ срезан, а deep/ сохраняется",
      "./out/src/deep/index.js — root добавляется префиксом к выходному пути",
      "./src/deep/index.js — root заменяет outdir как назначение"
    ],
    "correctIndex": 1,
    "explanation": "root задаёт базовый каталог, относительно которого делаются относительными выходные пути: с root './src' точка входа ./src/deep/index.ts попадает в out/deep/index.js. Без него Bun использовал бы общего предка точек входа — здесь тот же './src', но для нескольких точек входа, разбросанных по каталогам, root даёт явный контроль над этим отображением.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "NODE_ENV=production в оболочке (MODE там не задан). .env имеет MODE=base, .env.production имеет MODE=prod, а .env.production.local имеет MODE=prod-local. Под bun run process.env.MODE равен:",
    "options": [
      "base — .env всегда загружается последним и побеждает файлы, специфичные для окружения",
      "prod — .env.<NODE_ENV> превосходит .env.<NODE_ENV>.local",
      "prod-local — .env.production.local самый конкретный файл и загружается с наивысшим приоритетом среди файлов .env",
      "undefined — MODE нужно экспортировать в оболочке, чтобы его вообще можно было прочитать"
    ],
    "correctIndex": 2,
    "explanation": "Файлы загружаются от наименее к наиболее конкретному, а более поздние значения заменяют более ранние, поэтому .env.production.local побеждает с 'prod-local' при NODE_ENV=production и отсутствии MODE от оболочки. Любой MODE, уже находящийся в настоящем окружении, победил бы все четыре файла, но здесь оболочка оставляет его незаданным.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "main.ts при запуске делает await Bun.file('./data.txt').text(). Вы выполняете bun build --compile ./main.ts --outfile app, копируете только app на свежую машину и запускаете его. Запуск:",
    "options": [
      "Печатает содержимое data.txt — --compile автоматически встраивает каждый файл в каталоге проекта",
      "Печатает пустую строку и продолжается нормально, потому что text() на отсутствующем BunFile разрешается в '', а не бросает исключение",
      "Терпит неудачу во время сборки: --compile отказывается от точек входа, читающих файлы с дисковых путей",
      "Ожидаемый .text() отклоняется (ENOENT от отсутствующего пути) при запуске — файл никогда не был встроен, встроен был только упакованный код"
    ],
    "correctIndex": 3,
    "explanation": "Скомпилированный исполняемый файл встраивает упакованный JS (плюс активы, импортированные через граф модулей), а не произвольные файлы, которые программа открывает по пути во время выполнения. Копирование только бинаря на машину без data.txt оставляет BunFile указывающим на несуществующий путь, а поскольку создание BunFile лениво, неудача всплывает, когда ожидаемое чтение .text() натыкается на ENOENT. Предполагаемое исправление — импортировать актив в бандл или поставлять файл рядом с бинарём.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "filesystem"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Серверный обработчик websocket вызывает ws.close(1000, 'bye'). Событие close браузерного клиента наблюдает:",
    "options": [
      "код 1000 с причиной 'bye' — close(code, reason) доставляет именно эти значения событию close другой стороны",
      "код 1006 (аномальное закрытие) с пустой причиной — пользовательские коды срезаются Bun",
      "Никакого события close: клиентский сокет остаётся открытым до собственного idle-таймаута",
      "код 1000 с причиной 'bye', но только если клиент сначала отправит пинг"
    ],
    "correctIndex": 0,
    "explanation": "ws.close(code, reason) инициирует рукопожатие закрытия WebSocket с заданными кодом и причиной; событие close браузерной другой стороны показывает код 1000 и причину 'bye'. Вызов close() без аргументов по умолчанию даёт этому коду 1000 с пустой причиной.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Что возвращает `Bun.nanoseconds()` и для чего это нужно?",
    "options": [
      "Монотонную метку времени в наносекундах — ею измеряют elapsed-время, не опасаясь скачков часов",
      "Строку даты по местному времени в миллисекундах",
      "Случайное зерно для Math.random()",
      "Текущее время Unix-эпохи в секундах"
    ],
    "correctIndex": 0,
    "explanation": "Bun.nanoseconds() читает монотонные часы, поэтому разница между двумя вызовами надёжно показывает прошедшее время, даже если системные часы поправят.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Чем `Bun.deepEquals(a, b)` отличается от сравнения вручную через JSON.stringify?",
    "options": [
      "Он сравнивает только сами объекты через ===",
      "Он быстро выполняет глубокую проверку равенства по структуре и считает NaN равным самому себе",
      "Он сериализует оба значения и сравнивает строки, включая порядок ключей",
      "Для вложенных объектов он всегда возвращает false"
    ],
    "correctIndex": 1,
    "explanation": "Bun.deepEquals сравнивает структуры напрямую и корректно обрабатывает такие случаи, как NaN, где наивное сравнение через === или через строку после JSON.stringify ошибается.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Что даёт `Bun.peek(promise)`, если не хочется дожидаться новой цепочки промисов?",
    "options": [
      "Отменённую версию промиса",
      "Синхронно выброшенное отклонение для любого входа",
      "Разрешённое значение, если промис уже исполнился, или сам промис, если он ещё в ожидании",
      "Только строки, преобразованные в UTF-16"
    ],
    "correctIndex": 2,
    "explanation": "Bun.peek на месте разворачивает уже завершённый промис; если промис ещё в ожидании, он возвращает сам промис — вызывающий код по-прежнему может его дождаться.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Что делает `Bun.resolveSync(specifier, parent)`?",
    "options": [
      "Скачивает пакет из реестра npm",
      "Транспиллирует модуль и возвращает его код",
      "Удаляет устаревшую запись из кэша модулей",
      "Синхронно разрешает спецификатор модуля в абсолютный путь к файлу — так же, как это делает резолвер в bun run"
    ],
    "correctIndex": 3,
    "explanation": "Bun.resolveSync открывает доступ к собственному разрешению модулей в Bun: передаёте спецификатор и родительский путь — получаете путь, откуда модуль загрузился бы на самом деле.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Какой идентификатор сборки открывает `Bun.revision`?",
    "options": [
      "Короткий хэш коммита Git сборки Bun, запущенной сейчас",
      "Семантическую версию вашего проекта",
      "Ревизию ядра операционной системы",
      "Ревизию запущенного скрипта"
    ],
    "correctIndex": 0,
    "explanation": "Bun.revision указывает точную исходную сборку, что полезно в отчётах об ошибках вместе с Bun.version.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "В Bun на что указывает `process.execPath`, когда вы запускаете `bun run app.ts`?",
    "options": [
      "На входной файл app.ts",
      "На сам бинарный файл Bun, а не на файл app.ts",
      "На бинарный файл node, скачанный Bun",
      "На текущий рабочий каталог"
    ],
    "correctIndex": 1,
    "explanation": "process.execPath — это исполняемый файл, который на самом деле запускает код, поэтому в Bun это путь к бинарнику bun.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Какое утверждение о глобальном объекте `Bun` верно?",
    "options": [
      "Это стандартная глобальная сущность ECMAScript, которую предоставляет любой движок",
      "Его внедряет Vite в каждый браузерный бандл",
      "Его предоставляет рантайм Bun, и в обычной браузерной странице он недоступен",
      "Он доступен только внутри bun:test"
    ],
    "correctIndex": 2,
    "explanation": "API вида Bun.* существуют потому, что их размещает там рантайм Bun; коду, предназначенному для браузера и ссылающемуся на Bun, нужна проверка наличия или другая цель сборки.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Что можно делать с `Bun.stdin` в CLI-инструменте?",
    "options": [
      "Писать данные в терминал как stderr",
      "Читать файл скрипта обратно с диска",
      "Запускать дочерний процесс",
      "Читать переданный по каналу стандартный ввод как текст, байты или поток"
    ],
    "correctIndex": 3,
    "explanation": "Bun.stdin открывает стандартный ввод для CLI-инструментов — например, `await Bun.stdin.text()`, когда ввод передают по каналу.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Зачем Bun предоставляет и `globalThis.Bun`, и голый идентификатор `Bun` в модулях?",
    "options": [
      "Это один и тот же глобальный объект, предоставленный рантаймом",
      "Это два разных объекта, которые нужно держать в синхронности",
      "В модулях globalThis.Bun — пустая заглушка",
      "Голый идентификатор Bun существует только в CommonJS"
    ],
    "correctIndex": 0,
    "explanation": "Bun устанавливает один глобальный объект, доступный и как globalThis.Bun, и как голый идентификатор Bun в коде, запущенном через Bun.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Во что выливается `Object.hasOwn(Bun, 'version')` при запуске через bun run?",
    "options": [
      "false, потому что version живёт только в прототипе",
      "true",
      "Это бросает TypeError",
      "true только в bun:test"
    ],
    "correctIndex": 1,
    "explanation": "Bun.version — собственное свойство глобального объекта Bun, поэтому Object.hasOwn сообщает true.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Что расширение файла `.mts` сообщает загрузчику Bun о файле TypeScript?",
    "options": [
      "Считать его ES-модулем независимо от поля \"type\" в package.json",
      "Всегда транспиллировать его в CommonJS",
      "Проверять его типы перед запуском",
      "Отклонять его, если только tsconfig не разрешает ESM"
    ],
    "correctIndex": 0,
    "explanation": "Расширения .mts/.cts задают формат модуля в транспайлере принудительно — так же, как принято в TypeScript и Node.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Что расширение файла `.cts` сообщает загрузчику Bun?",
    "options": [
      "Считать его ES-модулем",
      "Считать его модулем CommonJS",
      "Вырезать JSX перед транспиляцией",
      "Запускать его только внутри bun:test"
    ],
    "correctIndex": 1,
    "explanation": "Подобно тому как .mts принудительно задаёт ESM, расширение .cts принудительно задаёт транспиляцию в CommonJS для этого файла.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Что происходит во время выполнения с конструкцией `implements` у класса в TypeScript?",
    "options": [
      "В конструкторе появляется проверка интерфейса во время выполнения",
      "Если не хватает нужного метода, выбрасывается ошибка",
      "Она полностью стирается — класс просто запускается",
      "Класс преобразуется в интерфейс"
    ],
    "correctIndex": 2,
    "explanation": "implements — чисто типовая информация, поэтому транспайлер Bun удаляет её, и проверки во время выполнения не остаётся.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Чем поле с ключевым словом `private` отличается во время выполнения в Bun от поля `#private`?",
    "options": [
      "Оба создают недоступные снаружи поля",
      "Поля `private` удаляются из экземпляра",
      "`#field` стирается, а `private` принудительно применяется",
      "`private` стирается (остаётся обычным свойством), а `#field` даёт настоящую приватность во время выполнения"
    ],
    "correctIndex": 3,
    "explanation": "Настоящую приватность, принудительно применяемую движком, получают только поля с префиксом #. Модификаторы доступа в TypeScript существуют только на уровне типов.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Какой эффект во время выполнения даёт модификатор `readonly` у свойства класса или массива?",
    "options": [
      "Никакого — значение остаётся изменяемым в JavaScript",
      "Объект замораживается через Object.freeze",
      "Присваивания начинают выбрасывать ошибки во время выполнения",
      "Массив преобразуется в Uint8Array"
    ],
    "correctIndex": 0,
    "explanation": "readonly — это договор на этапе компиляции, который Bun стирает, поэтому действует обычная изменяемость в JavaScript.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Что делает утверждение определённого присваивания `let x!: number` во время выполнения?",
    "options": [
      "Оно сразу присваивает x значение undefined",
      "Ничего — оно лишь сообщает проверке типов, что x будет присвоен до использования",
      "Оно объявляет x глобальной переменной",
      "Оно выбрасывает ошибку, пока x не будет впервые присвоен"
    ],
    "correctIndex": 1,
    "explanation": "Утверждение с ! — синтаксис только для типов, и при транспиляции оно исчезает.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Почему в файлах .tsx у обобщённых стрелочных функций обычно пишут `<T,>`, а не `<T>`?",
    "options": [
      "Bun всюду отклоняет обобщения без завершающей запятой",
      "Запятая включает создание обобщения во время выполнения",
      "`<T>` разобрался бы как начало JSX-элемента; завершающая запятая заставляет читать это как список параметров типа",
      "Это чисто стилистическое правило только для файлов .ts"
    ],
    "correctIndex": 2,
    "explanation": "В файлах, допускающих JSX, `<T>` выглядит как тег, поэтому запись `<T,>` однозначно показывает список параметров обобщения.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Что происходит со списком перегрузок функции (несколько сигнатур, одна реализация) в Bun?",
    "options": [
      "Все сигнатуры становятся проверками во время выполнения",
      "Вызов с типом вне перегрузок выбрасывает ошибку",
      "Перегрузки сохраняются как выполняющиеся комментарии",
      "Остаётся только реализация, а сигнатуры перегрузок стираются"
    ],
    "correctIndex": 3,
    "explanation": "Сигнатуры перегрузок — это типы, поэтому в транспиллированном выводе остаётся одна-единственная функция реализации.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Что Bun делает во время выполнения с импортом только типов, например `import type { User } from './types'`?",
    "options": [
      "Он полностью стирает импорт — модуль ради него вообще не загружается",
      "Он загружает модуль и открывает User как значение",
      "Он преобразует User в класс",
      "Он выбрасывает ошибку, если в types.ts нет также экспорта времени выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Импорт import type гарантированно стираем, поэтому Bun отбрасывает его, и файлы «types» остаются без побочных эффектов.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Коллеге нужна проверка во время выполнения от интерфейса TypeScript, используемого с разбором в стиле zod в Bun. Что верно?",
    "options": [
      "Bun автоматически превращает интерфейсы в валидаторы",
      "Интерфейсы исчезают во время выполнения, поэтому для проверки нужна настоящая библиотека схем времени выполнения",
      "Транспайлер излучает проверки по JSON-схеме",
      "Для интерфейсов включается проверка process.env"
    ],
    "correctIndex": 1,
    "explanation": "Раз Bun стирает интерфейсы, проверки во время выполнения должны делать библиотека или вручную написанный код, а не объявление типа.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Что делает `test.each` в bun:test?",
    "options": [
      "Один раз запускает тело теста для каждой строки случаев, передавая строку аргументами",
      "Пропускает каждый второй тест в файле",
      "Запускает тесты параллельно в отдельных процессах",
      "Повторяет упавший тест, пока он не пройдёт"
    ],
    "correctIndex": 0,
    "explanation": "test.each разворачивает таблицу входных данных в отдельные именованные случаи теста под одним определением.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Что делает модификатор `.not` в цепочке expect?",
    "options": [
      "Пропускает тест, если утверждение не проходит",
      "Инвертирует следующее за ним утверждение",
      "Отрицает только имя теста",
      "Заставляет тест выполниться дважды"
    ],
    "correctIndex": 1,
    "explanation": "expect(x).not.toBe(y) утверждает, что x не равен y, переворачивая следующий матчер.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Что делают `expect(promise).resolves` и `.rejects` в bun:test?",
    "options": [
      "Преобразуют промис в синхронное значение",
      "Повторяют промис, пока он не завершится",
      "Разворачивают промис и применяют следующий матчер к исполненному значению или к причине отклонения",
      "Помечают тест как конкурентный"
    ],
    "correctIndex": 2,
    "explanation": "resolves/rejects позволяют асинхронным утверждениям читаться так же, как синхронные, — по итоговому исходу.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Что `beforeAll` запускает один раз в bun:test?",
    "options": [
      "Перед каждым отдельным тестом",
      "Один раз на процесс файла теста и больше никогда",
      "После всех тестов — только для очистки",
      "Один раз перед первым тестом в своём блоке describe или файле"
    ],
    "correctIndex": 3,
    "explanation": "beforeAll — настройка уровня набора; сброс перед каждым тестом относится к beforeEach.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Что видит `afterEach` в bun:test, если объявлен внутри вложенного describe?",
    "options": [
      "Он оборачивает каждый тест в этом describe и во вложенных в него describe",
      "Он оборачивает только тесты, объявленные после него в файле",
      "Он запускается один раз после всего файла",
      "Он полностью заменяет beforeEach"
    ],
    "correctIndex": 0,
    "explanation": "Хуки следуют вложенности describe: внутренние хуки действуют на тесты в своём поддереве.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Как выбирается имя снимка, когда toMatchSnapshot() вызывают без аргументов в bun:test?",
    "options": [
      "При каждом запуске берётся случайный UUID",
      "Bun выводит стабильное имя из контекста теста и утверждения",
      "Нужно передать имя, иначе будет выброшена ошибка",
      "Берётся текущее время"
    ],
    "correctIndex": 1,
    "explanation": "Автоматически именованные снимки привязаны к месту вызова, поэтому последующие запуски находят сохранённый снимок и сравнивают с ним.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Что делает `mockReturnValue(v)` у мока в bun:test?",
    "options": [
      "Заставляет мок выбрасывать v",
      "Сохраняет v как первый аргумент вызова",
      "Заставляет каждый последующий вызов возвращать v, если не переопределён",
      "Создаёт новую функцию мока"
    ],
    "correctIndex": 2,
    "explanation": "mockReturnValue задаёт значение по умолчанию, которое возвращает этот мок при вызовах.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Что `spyOn(obj, 'method')` сохраняет из того, чего не даёт обычное присваивание мока?",
    "options": [
      "Он всегда заменяет метод пустой операцией",
      "Он замораживает объект",
      "Он удаляет метод из прототипа",
      "По умолчанию шпион вызывает исходную реализацию"
    ],
    "correctIndex": 3,
    "explanation": "Шпионы оборачивают настоящий метод и записывают вызовы, при этом всё равно его выполняют, если только не изменить реализацию.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "По чему в bun:test сопоставляет флаг `--test-name-pattern` из командной строки?",
    "options": [
      "По полному имени теста, включая префиксы describe",
      "Только по имени файла",
      "Только по телам тестов, а не по именам",
      "По номерам строк"
    ],
    "correctIndex": 0,
    "explanation": "Фильтрация идёт по имени теста, поэтому имена групп describe входят в то, с чем может совпасть шаблон.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Почему `expect(fn).toHaveBeenCalledWith(42)` безразличен к более ранним вызовам с другими аргументами?",
    "options": [
      "Он требует совпадения самого первого вызова",
      "Он проходит, если хотя бы один записанный вызов совпал с этими аргументами",
      "Он работает только сразу после одного вызова",
      "Он сравнивает только с последним вызовом"
    ],
    "correctIndex": 1,
    "explanation": "toHaveBeenCalledWith просматривает историю вызовов в поисках совпадающего обращения.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Относительно чего Bun разрешает файлы `.env` — входного файла или текущего рабочего каталога?",
    "options": [
      "Относительно текущего рабочего каталога в момент запуска процесса",
      "Относительно каталога входного файла",
      "Всегда относительно каталога с package.json",
      "Относительно домашнего каталога пользователя"
    ],
    "correctIndex": 0,
    "explanation": "Файлы окружения загружаются из рабочего каталога при запуске, поэтому запуск из подкаталога меняет то, какие файлы найдутся.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Какой тип имеет каждое значение в process.env в Bun?",
    "options": [
      "Number для значений, похожих на числа",
      "Всегда string (или undefined, если значения нет)",
      "Boolean для текста true/false",
      "Тип, записанный в файле .env"
    ],
    "correctIndex": 1,
    "explanation": "Переменные окружения — строки; числовой текст вроде PORT=3000 ваш код должен разобрать самостоятельно.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Что происходит, когда код присваивает число в process.env.X в Bun?",
    "options": [
      "Оно остаётся числом в process.env",
      "Выбрасывается TypeError",
      "При чтении оно приводится к своей строковой форме",
      "Оно молча отбрасывается"
    ],
    "correctIndex": 2,
    "explanation": "process.env приводит присвоенные значения к строкам, поэтому process.env.X читается обратно как '42', а не 42.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Что делает удаление ключа через `delete process.env.X`?",
    "options": [
      "Устанавливает строку 'undefined'",
      "Устанавливает пустую строку",
      "Влияет только на Bun.env, а не на process.env",
      "Удаляет переменную, и при чтении получается undefined"
    ],
    "correctIndex": 3,
    "explanation": "delete полностью удаляет запись, и при чтении это выглядит как undefined.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Как в файле .env в Bun обрабатываются пустые строки и строки, начинающиеся с #?",
    "options": [
      "Они игнорируются: это не переменные",
      "Они сохраняются как ключи '' и '#'",
      "Они считаются синтаксическими ошибками",
      "Они разбираются как значения пустой строки"
    ],
    "correctIndex": 0,
    "explanation": "Комментарии и пустые строки парсер в стиле dotenv пропускает.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Что делает префикс `export ` в строке .env?",
    "options": [
      "Он экспортирует переменную только дочерним оболочкам",
      "Он принимается и игнорируется; переменная всё равно загружается",
      "Он делает строку синтаксической ошибкой во время выполнения",
      "Он помечает значение как секрет"
    ],
    "correctIndex": 1,
    "explanation": "Строки вида `export KEY=val` в стиле оболочки принимаются парсером и ведут себя как обычные KEY=val.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Что происходит с повторяющимся ключом в одном файле .env?",
    "options": [
      "Bun выбрасывает ошибку о дублирующем ключе",
      "Побеждает первая строка, а последующие игнорируются",
      "Побеждает более поздняя строка",
      "Оба значения склеиваются"
    ],
    "correctIndex": 2,
    "explanation": "Когда ключ повторяется в одном файле, последнее присваивание перезаписывает более ранние.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Почему Bun ищет файлы .env по именам, зависящим от NODE_ENV?",
    "options": [
      "Чтобы автоматически шифровать секреты для продакшна",
      "Потому что в проекте может существовать только один файл .env",
      "Чтобы пропускать загрузку .env в продакшне",
      "Чтобы конфигурация для dev/test/prod лежала в отдельных коммитящихся шаблонах вместо одного перезаписываемого файла"
    ],
    "correctIndex": 3,
    "explanation": "Слоёные имена файлов позволяют окружениям переопределять общие значения по умолчанию, не правя один и тот же файл.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Чем опасно логировать при запуске весь объект process.env?",
    "options": [
      "Это может увести секреты, например токены, внедрённые платформой",
      "Это заметно замедляет запуск",
      "Это меняет окружение",
      "Это отключает загрузчик .env"
    ],
    "correctIndex": 0,
    "explanation": "Платформы внедряют учётные данные через переменные окружения, поэтому вывод process.env в логи обычно их раскрывает.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Как Bun обращается со значениями в одинарных кавычках в .env, например Q='a\\nb'?",
    "options": [
      "Экранированные последовательности разворачиваются, как в двойных кавычках",
      "Кавычки снимаются, а содержимое остаётся буквальным (без разворачивания экранирований)",
      "Одинарные кавычки становятся частью значения",
      "Строка отклоняется как некорректная"
    ],
    "correctIndex": 1,
    "explanation": "Значения в одинарных кавычках в dotenv — буквальные; разворачивание — поведение двойных кавычек (и значений без кавычек).",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Что `BunFile` расширяет в модели веб-платформы?",
    "options": [
      "Интерфейс Blob, добавляя путь и методы, учитывающие файловую систему",
      "Класс Buffer из Node",
      "Напрямую ReadableStream",
      "DOM-элемент для выбора файла"
    ],
    "correctIndex": 0,
    "explanation": "BunFile построен поверх Blob, поэтому size/type/slice ведут себя как у Blob, а чтение при этом обращается к файловой системе.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Что возвращает `await Bun.file(path).arrayBuffer()`?",
    "options": [
      "Строку с декодированным текстом",
      "ArrayBuffer с байтами файла",
      "ReadableStream из чанков",
      "Число байтов в файле"
    ],
    "correctIndex": 1,
    "explanation": "arrayBuffer() загружает файл целиком как бинарные данные и дополняет text() и stream().",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Что возвращает `BunFile.bytes()` (где доступно), чего не даёт text()?",
    "options": [
      "Строку base64",
      "Декодированный текст с символами замены",
      "Сырые байты как Uint8Array без декодирования",
      "Только количество байтов"
    ],
    "correctIndex": 2,
    "explanation": "bytes() отдаёт недекодированные данные Uint8Array, избегая замены недопустимых последовательностей при декодировании в UTF-8.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "Что делает `await Bun.file('bad.json').json()`, если в файле некорректный JSON?",
    "options": [
      "Он разрешает промис в null",
      "Он разрешает в сырой текст",
      "Он возвращает пустой объект",
      "Промис отклоняется / выбрасывается ошибка разбора"
    ],
    "correctIndex": 3,
    "explanation": "json() сначала читает файл, а затем разбирает содержимое, поэтому некорректный JSON проявляется как выброшенная ошибка разбора.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Что text() делает с байтами, которые не являются допустимым UTF-8?",
    "options": [
      "Декодирует их с символами замены (U+FFFD) в итоговой строке",
      "Выбрасывает TypeError",
      "Возвращает сырые байты как строку",
      "Сам определяет кодировку"
    ],
    "correctIndex": 0,
    "explanation": "Декодирование текста следует веб-стандарту: недопустимые последовательности становятся символами замены, а не ошибками.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Что возвращает `Bun.write(destination, data)`?",
    "options": [
      "Промис, разрешающийся в true",
      "Промис, разрешающийся в число записанных байтов",
      "Строку с путём назначения",
      "BunFile для нового файла"
    ],
    "correctIndex": 1,
    "explanation": "Bun.write разрешается количеством байтов, что удобно для журналирования и индикации прогресса.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Что по умолчанию происходит, когда Bun.write пишет по пути в несуществующий каталог?",
    "options": [
      "Выбрасывается ENOENT",
      "Запись вместо этого уходит в текущий каталог",
      "Родительские каталоги создаются автоматически",
      "Запись ставится в очередь, пока каталог не появится"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write создаёт родительские каталоги, поэтому вложенные пути вывода работают без ручного mkdir.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Для чего нужен `FileSink.flush()` у писателя BunFile?",
    "options": [
      "Сразу закрывает файл",
      "Читает файл обратно в память",
      "Обнуляет файл",
      "Отправляет записанное в буфере на диск, не завершая писателя"
    ],
    "correctIndex": 3,
    "explanation": "flush() принудительно записывает имеющиеся данные на диск и при этом оставляет писателя открытым для дальнейших записей.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Когда вместо того, чтобы сначала читать BunFile в память, его стоит передать телом загрузки в fetch()?",
    "options": [
      "Чтобы потоково отправлять файл с диска как тело запроса, не загружая его целиком",
      "Никогда — fetch не принимает BunFile",
      "Только для файлов меньше 1 КБ",
      "Только если сервер работает на той же машине"
    ],
    "correctIndex": 0,
    "explanation": "BunFile — это Blob, поэтому fetch отправляет его напрямую с диска, избегая копии в памяти.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Что сообщает свойство `type` у BunFile для файла `.html`?",
    "options": [
      "Всегда application/octet-stream",
      "MIME-тип, выведенный из расширения, например text/html",
      "Время последнего изменения файла",
      "Размер файла в байтах"
    ],
    "correctIndex": 1,
    "explanation": "Тип угадывается по расширению (или переопределяется вторым аргументом-параметром).",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Что `Bun.spawnSync(argv, opts)` возвращает синхронно — того, что Bun.spawn даёт только асинхронно?",
    "options": [
      "Сразу завершённый объект результата с stdout/stderr/exitCode",
      "Промис для кода выхода",
      "Только pid и ничего больше",
      "ReadableStream"
    ],
    "correctIndex": 0,
    "explanation": "spawnSync блокируется и возвращает полный результат (буферы плюс exitCode), жертвуя отзывчивостью ради простоты.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Что делает опция `cwd` у команды Bun.$?",
    "options": [
      "Меняет каталог установки оболочки",
      "Запускает команду из заданного каталога как её рабочего",
      "Задаёт, откуда Bun загружает .env",
      "Меняет каталог родительского процесса"
    ],
    "correctIndex": 1,
    "explanation": "Опция cwd для отдельной команды ставится в цепочку на вызов оболочки так же, как .env(), и на родителя не влияет.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Какие типы могут принимать параметры stdio у Bun.spawn для дочернего потока?",
    "options": [
      "Только 'pipe' и 'inherit'",
      "Только пути к файлам",
      "'pipe', 'inherit', 'ignore', номер файлового дескриптора или BunFile",
      "Только потоки, но никогда inherit"
    ],
    "correctIndex": 2,
    "explanation": "spawn принимает pipe/inherit/ignore, а также дескрипторы и файлы — в соответствии с тем, как вывод может перенаправляться.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Что меняет `.quiet()` у команды Bun.$?",
    "options": [
      "Полностью подавляет stdout команды",
      "Запускает команду в фоне",
      "Отбрасывает код выхода",
      "Прекращает вывод команды в терминал (stderr при этом не сообщает командную строку)"
    ],
    "correctIndex": 3,
    "explanation": "quiet() заставляет Bun прекратить эхо команды; команда всё равно выполняется, и её вывод всё равно захватывается.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Как интерполяция Bun.$ обращается со строкой с пробелами, например `echo ${'a b'}`?",
    "options": [
      "Она экранируется оболочкой как один аргумент \"a b\"",
      "Она разбивается на два аргумента a и b",
      "Она отклоняется как небезопасная",
      "Она передаётся как есть"
    ],
    "correctIndex": 0,
    "explanation": "Интерполяция в шаблонном теге экранирует значения, поэтому 'a b' остаётся одним аргументом — в отличие от сырого текста шаблона.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Что делает `proc.kill(signal)`, вызванный без аргумента сигнала в Bun.spawn?",
    "options": [
      "Сразу отправляет SIGKILL",
      "Отправляет сигнал завершения по умолчанию (SIGTERM в POSIX)",
      "Ничего не делает, пока не дождаться exited",
      "Работает только в Windows"
    ],
    "correctIndex": 1,
    "explanation": "kill() по умолчанию использует SIGTERM и даёт дочернему процессу шанс завершиться аккуратно.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Во что разрешается `proc.exited` после завершения запущенного процесса?",
    "options": [
      "В его stdout как текст",
      "В true при завершении",
      "В его код выхода",
      "В номер pid"
    ],
    "correctIndex": 2,
    "explanation": "exited — промис для числового кода выхода дочернего процесса.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Что управляет опция `env` у Bun.spawn?",
    "options": [
      "Только переменные, начинающиеся с BUN_",
      "Окружение родительского процесса после этого",
      "Глобально переменные для следующего вызова spawn",
      "Переменные окружения дочернего процесса, по умолчанию слитые с родительскими"
    ],
    "correctIndex": 3,
    "explanation": "Опция env у spawn заменяет или дополняет окружение дочернего процесса, не меняя родительское.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Что возвращает `Bun.$`, если вы дожидаетесь команду БЕЗ .nothrow(), а она завершилась с ненулевым кодом?",
    "options": [
      "Бросает ShellError с exitCode/stdout/stderr",
      "Разрешается с установленным exitCode",
      "Молча разрешается в undefined",
      "Повторяет команду один раз"
    ],
    "correctIndex": 0,
    "explanation": "Ожидание упавшей команды по умолчанию выбрасывает ошибку; .nothrow() позволяет вместо этого проверить результат.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Что делает `await $`echo hi`.text()` с завершающими переводами строки?",
    "options": [
      "Автоматически обрезает до \"hi\"",
      "Возвращает \"hi\\n\" — перевод строки сохраняется",
      "Возвращает Buffer",
      "Возвращает 'hi\\n' плюс код выхода"
    ],
    "correctIndex": 1,
    "explanation": "text() возвращает сырой stdout строкой, включая перевод строки; обрезку оставляют на вас.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Что выбирает опция `{ type: 'module' }` у `new Worker(url, ...)`?",
    "options": [
      "Загрузку воркера как ES-модуля, чтобы внутри работали import/export",
      "Запуск воркера в главном потоке",
      "Включение передачи только ArrayBuffer",
      "Превращение воркера в service worker"
    ],
    "correctIndex": 0,
    "explanation": "Модульные воркеры разбирают точку входа как ESM; в обычном классическом режиме операторов import/export нет.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Что происходит, когда обработчик Worker выбрасывает ошибку, а у воркера на главной стороне есть обработчик `error`?",
    "options": [
      "Главный поток всегда молча это игнорирует",
      "Событие/отчёт об ошибке воркера в главном потоке получает её, а воркер может продолжить работу или погибнуть — в зависимости от сбоя",
      "Весь процесс завершается с этой ошибкой",
      "Bun откатывается к выполнению кода в главном потоке"
    ],
    "correctIndex": 1,
    "explanation": "Ошибки воркеров сообщаются создателю через события error, а не приводят по умолчанию к падению родителя.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Что гарантирует структурированное клонирование для непередаваемого объекта, отправленного воркеру?",
    "options": [
      "Обе стороны используют одну и ту же ссылку на объект",
      "Объект сериализуется в текст JSON",
      "Воркер получает независимую копию; более поздние изменения с любой стороны невидимы другой",
      "Функции восстанавливаются на другой стороне"
    ],
    "correctIndex": 2,
    "explanation": "postMessage клонирует данные, поэтому после отправки ссылки расходятся, если объект не передан.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Для чего нужен `reader.releaseLock()` у ридера ReadableStream?",
    "options": [
      "Он закрывает поток",
      "Он отменяет ожидающие чтения с ошибкой",
      "Он сбрасывает забуферизованные чанки на диск",
      "Он снимает блокировку, чтобы другой ридер (или pipeTo) мог снова заблокировать поток"
    ],
    "correctIndex": 3,
    "explanation": "Снятие блокировки освобождает поток для нового потребителя после частичного чтения.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Что отмена ридера ReadableStream делает с источником?",
    "options": [
      "Она сигнализирует нижележащему источнику остановиться, и ожидающие/будущие чтения разрешаются как done",
      "Она выбрасывает ошибку в писателе",
      "Она ставит на паузу, но продолжает тянуть данные",
      "Она преобразует поток в строку"
    ],
    "correctIndex": 0,
    "explanation": "cancel() прекращает производство; последующие чтения сообщают done: true.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Что обратный вызов transform у TransformStream делает с каждым чанком?",
    "options": [
      "Он должен возвращать ровно один чанк на вход",
      "Он может отправить через контроллер ноль, один или много чанков на записываемую сторону",
      "Он пишет чанки напрямую в stdout",
      "Он завершает поток после каждого чанка"
    ],
    "correctIndex": 1,
    "explanation": "TransformStream — программируемый этап трубы: на каждый вход отправляется столько выходов, сколько нужно.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Что даёт `new Response(stream).body` в Bun?",
    "options": [
      "Полный текст, уже загруженный в память",
      "BunFile на диске",
      "ReadableStream, который можно читать по чанкам или передавать дальше по конвейеру",
      "Только заголовки ответа"
    ],
    "correctIndex": 2,
    "explanation": "Тела Response — потоки, что включает потоковое чтение и цепочки pipeThrough/pipeTo.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Почему для файлового потока предпочитать `for await...of` ручным циклам reader.read()?",
    "options": [
      "Он сначала загружает файл целиком",
      "Он быстрее, потому что избегает нарезки на чанки",
      "Он отключает обратное давление",
      "Он абстрагирует обработку lock/read/done и освобождает ридер, когда цикл завершается или прерывается"
    ],
    "correctIndex": 3,
    "explanation": "Асинхронный итератор берёт на себя блокировку и очистку, включая ранний выход через return().",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Что отправка сообщения со списком передачи делает с переданным ArrayBuffer у отправителя?",
    "options": [
      "Она его нейтрализует: byteLength становится 0 у отправителя, а данными владеет получатель",
      "Она копирует его и оставляет оригинал как есть",
      "Она передаёт только когда byteLength равен 0",
      "Она преобразует его в Uint8Array"
    ],
    "correctIndex": 0,
    "explanation": "Передача перемещает владение; ручка у отправителя отсоединяется (длина 0).",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Когда Worker предпочтительнее async/await в главном потоке для тяжёлой по процессору работы?",
    "options": [
      "Для любого чтения файла",
      "Когда работа блокировала бы цикл событий, например при тяжёлом разборе или сжатии",
      "Для последовательных запросов к базе данных",
      "Всякий раз, когда используются импорты ESM"
    ],
    "correctIndex": 1,
    "explanation": "Воркеры работают в собственном потоке, поэтому блокирующие вычисления не останавливают ввод-вывод главного потока.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Что делает `bun install --dry-run`?",
    "options": [
      "Сообщает, что было бы установлено/изменено, не меняя node_modules и lock-файл",
      "Устанавливает без скриптов жизненного цикла",
      "Запускает установку в песочной копии",
      "Сначала удаляет node_modules"
    ],
    "correctIndex": 0,
    "explanation": "Пробный запуск показывает план установки, чтобы CI мог безопасно посмотреть изменения.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Что в Bun контролирует бэкенд установки `backend` (hardlink/copyfile/clonefile/symlink)?",
    "options": [
      "Какие зеркала реестра используются",
      "Как кэшированные файлы пакетов материализуются в node_modules",
      "Текстовый lock-файл или бинарный",
      "Движок JavaScript для скриптов"
    ],
    "correctIndex": 1,
    "explanation": "Бэкенд решает, например, создавать ли жёсткие ссылки из глобального кэша или копировать файлы, балансируя между расходом диска и изоляцией.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Что даёт bunfig `[install] strategy = \"isolated\"`?",
    "options": [
      "Поднятую плоскую компоновку, как по умолчанию в npm",
      "Полный пропуск lock-файла",
      "Изолированную компоновку в стиле pnpm, где у каждой зависимости свой вид node_modules",
      "Установку только из исходников"
    ],
    "correctIndex": 2,
    "explanation": "Изолированная стратегия не поднимает всё в корень и тем самым избегает фантомных зависимостей.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Что делает `bun pm cache rm`?",
    "options": [
      "Удаляет node_modules в проекте",
      "Удаляет lock-файл",
      "Удаляет глобальные пакеты",
      "Очищает кэш скачанных пакетов Bun"
    ],
    "correctIndex": 3,
    "explanation": "Очистка кэша заставляет следующую установку скачивать пакеты заново.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Что происходит при `bun add ./vendor.tgz`?",
    "options": [
      "Локальный tarball устанавливается как эта зависимость",
      "Tarball публикуется в реестре",
      "Он распаковывается в корень проекта как попало",
      "Запускаются только его скрипты жизненного цикла"
    ],
    "correctIndex": 0,
    "explanation": "Спецификация локального tarball устанавливается так же, как из реестра, только источником служит файл.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Что регистрирует `bun link` (в каталоге пакета)?",
    "options": [
      "Символическую ссылку в системном файле hosts",
      "Этот пакет, чтобы другие проекты могли зависеть от него по имени через глобальный реестр ссылок",
      "Git-remote для пакета",
      "Системный бинарный файл"
    ],
    "correctIndex": 1,
    "explanation": "Команда bun link регистрирует именованный локальный пакет, который `bun link <name>` затем может использовать в другом месте.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Где по умолчанию живёт глобальный кэш пакетов Bun?",
    "options": [
      "Внутри node_modules каждого проекта",
      "В /usr/local/lib/node_modules",
      "В ~/.bun/install/cache в домашнем каталоге пользователя",
      "Во временном каталоге операционной системы"
    ],
    "correctIndex": 2,
    "explanation": "Один общий кэш на все проекты делает последующие установки быстрыми и экономными по месту на диске.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Что даёт запись версии вида `bun add react@18` в package.json?",
    "options": [
      "Ровно \"18\" без каретки и без патча",
      "URL Git на репозиторий React",
      "\"latest\" с разрешением во время установки",
      "Диапазон с кареткой для разрешённого релиза 18.x, например \"^18.x.y\""
    ],
    "correctIndex": 3,
    "explanation": "Спецификации версий разрешаются в конкретный релиз и сохраняются в dependencies как диапазон semver.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Почему `--frozen-lockfile` падает, когда в package.json появилась зависимость, а в lock-файле её нет?",
    "options": [
      "Потому что замороженная установка должна в точности воспроизводить lock-файл и отказывается его обновлять",
      "Потому что замороженный режим отключает доступ к сети",
      "Потому что lock-файлы не могут содержать новые пакеты",
      "Потому что правки package.json в CI игнорируются"
    ],
    "correctIndex": 0,
    "explanation": "Замороженные установки считают расхождение lock-файла ошибкой, а не молча разрешают зависимости заново.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Что делает `bun install` в подкаталоге пакета workspace?",
    "options": [
      "Устанавливает только этот пакет в изоляции",
      "Устанавливает весь workspace из корневого lock-файла",
      "Выдаёт ошибку: установки должны запускаться в корне",
      "Создаёт вложенный отдельный lock-файл"
    ],
    "correctIndex": 1,
    "explanation": "Установки workspace управляются из корня, поэтому подкаталоги используют общий корневой lock-файл.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "Во что при успехе разрешается `Bun.build` в его объекте результата?",
    "options": [
      "Объект с `success: true`, `outputs` (BunFiles) и `logs`",
      "Просто собранную строку в `code`",
      "Ручку запущенного сервера",
      "Только код выхода"
    ],
    "correctIndex": 0,
    "explanation": "Результат несёт выходы, которые можно записать, плюс все журналы сборки.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Что контролирует опция `packages` ('bundle' против 'external') у Bun.build?",
    "options": [
      "Какие цели поддерживаются",
      "Попадут ли пакеты из node_modules в бандл или останутся импортами времени выполнения",
      "Права на выходной файл",
      "Будут ли излучаться sourcemap"
    ],
    "correctIndex": 1,
    "explanation": "packages:'external' оставляет зависимости внешними целиком, вместо того чтобы перечислять каждую по отдельности.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Что контролирует `entryNaming`, чего не разделяет сокращённая запись `naming`?",
    "options": [
      "Права на файл точки входа",
      "Тег заголовка HTML",
      "Как именуются выходные файлы точек входа — независимо от чанков и активов",
      "Какие загрузчики запускаются первыми"
    ],
    "correctIndex": 2,
    "explanation": "Вложенность naming в шаблоны entry/chunk/asset даёт более тонкий контроль над выводом.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Для чего в Bun.build нужны `chunkNaming` и `assetNaming`?",
    "options": [
      "Шаблоны для сообщений об ошибках",
      "Имена входных точек входа",
      "Имена CSS-классов в выводе",
      "Соответственно шаблоны имён файлов для общих чанков и копируемых файлов активов"
    ],
    "correctIndex": 3,
    "explanation": "Отдельные шаблоны позволяют общим чанкам и активам иметь имена, удобные для кэширования.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Как Bun.build обращается с HTML-точкой входа, такой как './index.html'?",
    "options": [
      "Он собирает связанные скрипты/стили и излучает обработанный HTML-вывод",
      "Он копирует HTML как есть и игнорирует скрипты",
      "Он выдаёт ошибку: HTML — не JS-точка входа",
      "Он преобразует HTML в JSON"
    ],
    "correctIndex": 0,
    "explanation": "HTML-точки входа заставляют бандлер пройти по связанным активам и переписать разметку.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Что `target: 'browser'` меняет в разрешении условий exports в Bun.build?",
    "options": [
      "Он по умолчанию минимизирует",
      "Он разрешает условия `browser` пакета вместо условий `bun`/`node`",
      "Он принудительно задаёт format:'iife'",
      "Он отключает транспиляцию"
    ],
    "correctIndex": 1,
    "explanation": "Цель выбирает, какие условия exports применяются, поэтому браузерные сборки получают браузерные версии библиотек.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Что для импорта даёт запись `loader` для '.json', установленная в 'json' (по умолчанию)?",
    "options": [
      "Сырой текст файла строкой",
      "fetch к URL этого JSON",
      "Объект, разобранный из JSON-файла",
      "Ручку BunFile"
    ],
    "correctIndex": 2,
    "explanation": "Загрузчик json разбирает файл, и привязка импорта становится данными.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Теряется ли при `splitting: false` общий код между двумя точками входа?",
    "options": [
      "Нет, splitting влияет только на имена файлов",
      "Да, но общий код отбрасывается целиком",
      "Нет, Bun всегда излучает общий чанк",
      "Да, общие модули дублируются в каждый бандл точки входа"
    ],
    "correctIndex": 3,
    "explanation": "Без splitting каждая точка входа самодостаточна, и общий код дублируется от бандла к бандлу.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Что префиксит опция `publicPath` у Bun.build?",
    "options": [
      "URL/пути внутри бандла, ссылающиеся на излученные активы",
      "Пути входных точек входа",
      "Только пути файлов sourcemap",
      "Каталог вывода на диске"
    ],
    "correctIndex": 0,
    "explanation": "publicPath дописывается в начало URL активов, чтобы они разрешались при отдаче из другого корня.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Что делает `minify: { identifiers: true, whitespace: true, syntax: true }` сверх удаления пробелов?",
    "options": [
      "Также выполняет tree-shaking для node_modules",
      "Также переименовывает локальные идентификаторы и применяет синтаксические оптимизации",
      "Также шифрует вывод",
      "Также инлайнит все импорты как текст"
    ],
    "correctIndex": 1,
    "explanation": "Полная минимизация сочетает переименование, удаление пробелов и синтаксические преобразования.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "На что у `Bun.Transpiler` влияет опция `target`?",
    "options": [
      "Какой синтаксис понижается для целевого рантайма (bun/node/browser)",
      "Имя выходного файла",
      "Проверяются ли типы",
      "Какие пакеты загружаются из реестра"
    ],
    "correctIndex": 0,
    "explanation": "Цель сообщает транспайлеру, сколько современного синтаксиса можно оставить как есть.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Что возвращает `transpiler.scanImports(code)`?",
    "options": [
      "Строку транспиллированного кода",
      "Список спецификаторов import/require, найденных в коде, без транспиляции",
      "Список только экспортируемых имён",
      "Ошибки типов, найденные в коде"
    ],
    "correctIndex": 1,
    "explanation": "scanImports дёшево извлекает спецификаторы модулей для инструментов, строящих граф зависимостей.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Зачем инструменту сборки использовать scanImports вместо полного преобразования?",
    "options": [
      "scanImports также проверяет типы кода",
      "Преобразования не умеют разбирать импорты",
      "Ему нужен список зависимостей, без оплаты (или влияния) полной транспиляции",
      "scanImports возвращает минимизированный код"
    ],
    "correctIndex": 2,
    "explanation": "Для обхода графа достаточно перечислить импорты, поэтому лёгкого сканирования хватает.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Что в Bun.Transpiler меняет loader 'js' против 'ts'?",
    "options": [
      "'js' минимизирует, а 'ts' — нет",
      "'ts' запускает проверку типов",
      "'js' принимает только JSX",
      "'ts' вырезает типы TypeScript; 'js' ожидает обычный JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "Загрузчик объявляет диалект входа, чтобы парсер знал, разрешены ли аннотации.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Во что при автоматическом рантайме компилируется сокращённая запись JSX-фрагмента <>...</>?",
    "options": [
      "В вызов jsx(Fragment, ...) с импортированным Fragment",
      "В оборачивающий элемент <div>",
      "В обычный текст, склеенный через '+'",
      "В вызов React.createElement('')"
    ],
    "correctIndex": 0,
    "explanation": "Автоматический рантайм импортирует Fragment и излучает вызовы jsx также и для фрагментов.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Что `transformSync` возвращает для загрузчика 'ts' на коде, состоящем только из типов?",
    "options": [
      "Полностью пустую строку",
      "Объект, у которого `code` — тот же JS с удалёнными типами",
      "Исходный код без изменений",
      "Выброшенную ошибку"
    ],
    "correctIndex": 1,
    "explanation": "Код, состоящий только из типов, при транспиляции исчезает, оставляя остальной JavaScript.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "Чем импорт макросов отличается от обычных импортов во время транспиляции в Bun?",
    "options": [
      "Макросы загружаются во время выполнения, как воркеры",
      "Макросы работают только в bun:test",
      "Функции макросов выполняются при транспиляции, а их возвращаемые значения инлайнятся",
      "Макросы проверяются по типам, а затем стираются"
    ],
    "correctIndex": 2,
    "explanation": "При { type: 'macro' } вызовы выполняются во время сборки и результаты вшиваются в вывод.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "Что излучает `jsx: { runtime: 'automatic' }` для <div>hi</div>?",
    "options": [
      "Всегда React.createElement('div', null, 'hi')",
      "JSX-текст без изменений",
      "Вызовы document.createElement",
      "Вызовы jsx('div', { children: 'hi' }) с автоматически импортированной функцией jsxDEV/jsx"
    ],
    "correctIndex": 3,
    "explanation": "Автоматический рантайм не требует импортировать сам React и вызывает фабрику jsx.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Что транспайлер делает с числовым разделителем вида 1_000_000 при цели 'bun'?",
    "options": [
      "Оставляет как есть (допустимый современный JS)",
      "Выдаёт ошибку: разделители требуют цели es2015",
      "Всегда переписывает в 1000000",
      "Преобразует в строку"
    ],
    "correctIndex": 0,
    "explanation": "Bun/JSC поддерживают числовые разделители изначально, поэтому понижение не нужно.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Что `new Bun.Transpiler({ loader: 'ts' })` делает с объявлением `enum`?",
    "options": [
      "Стирает его, как интерфейс",
      "Излучает настоящий объект времени выполнения для перечисления",
      "Выбрасывает ошибку: перечислениям нужны const-утверждения",
      "Преобразует его в строковый union-тип"
    ],
    "correctIndex": 1,
    "explanation": "Перечисления, в отличие от типов, присутствуют во время выполнения, поэтому транспайлер генерирует код объекта перечисления.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Что образ `oven/bun:1-slim` даёт по сравнению с `oven/bun:1`?",
    "options": [
      "Меньший образ без лишних инструментов сборки, по-прежнему способный запускать приложения Bun",
      "Только оболочку, без рантайма Bun",
      "Образ на базе Windows",
      "Автоматическое завершение HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "Slim-варианты выбрасывают компиляторы и утилиты, которые не нужны продакшн-образам времени выполнения.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Зачем в Docker-образе копировать package.json и bun.lock до копирования дерева исходников?",
    "options": [
      "Потому что после COPY . . Bun их не прочитает",
      "Чтобы слой с `bun install` попадал в кэш и перезапускался только при изменении зависимостей",
      "Чтобы скрыть их из финального образа",
      "Чтобы хэши lock-файла совпали с хостом"
    ],
    "correctIndex": 1,
    "explanation": "Порядок слоёв сохраняет кэш установок при пересборках только исходников.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Что на сборке под Linux даёт `--target=bun-windows-x64`?",
    "options": [
      "Бинарник Linux с путями Windows",
      "Скрипт с shebang .exe",
      "Исполняемый файл Windows .exe",
      "Ошибку: кросс-компиляция не поддерживается"
    ],
    "correctIndex": 2,
    "explanation": "Bun умеет кросс-компилировать однофайловые исполняемые файлы для других платформ.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Что ещё нужно скомпилированному исполняемому файлу для файлов, читаемых во время выполнения по относительным путям, таким как ./data.txt?",
    "options": [
      "Ничего: встраивается весь каталог проекта",
      "Встраиваются только файлы из src/",
      "Bun автоматически встраивает каждый файл в cwd",
      "Эти файлы нужно встраивать или поставлять рядом; --compile встраивает код, а не произвольные чтения с диска"
    ],
    "correctIndex": 3,
    "explanation": "Чтения по относительным путям вне бандла обращаются к настоящей файловой системе, поэтому файлы данных нужно встраивать (например, текстовыми импортами) или копировать рядом с бинарником.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "Что делает `--minify` в сочетании с `--compile`?",
    "options": [
      "Минифицирует собранный код перед встраиванием в исполняемый файл",
      "Удаляет встроенный рантайм",
      "Вырезает все исходные файлы из бинарника",
      "Отключает sourcemap только в бинарнике"
    ],
    "correctIndex": 0,
    "explanation": "Минифицированные сборки --compile уменьшают полезную нагрузку, сохраняя автономный рантайм.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Для чего нужен вариант цели `baseline` (например, bun-linux-x64-baseline)?",
    "options": [
      "Только для более быстрых бинарников на современных машинах",
      "Для бинарников, запускающихся на старых процессорах без новых наборов инструкций, таких как AVX2",
      "Для сборок с эмуляцией ARM64",
      "Для статически слинкованных сборок musl"
    ],
    "correctIndex": 1,
    "explanation": "Baseline-цели жертвуют небольшой скоростью ради совместимости со старым железом.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "Почему скомпилированный исполняемый файл Bun может весить десятки мегабайт даже для крошечного скрипта?",
    "options": [
      "Он собирает node_modules целиком",
      "Он встраивает ядро ОС",
      "Он встраивает сам рантайм Bun, чтобы на цели не требовалась установка Bun",
      "Он хранит полную копию файловой системы"
    ],
    "correctIndex": 2,
    "explanation": "Автономность означает тащить с собой JSC и рантайм — отсюда и размер.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Что должно попасть в финальную стадию многостадийного Dockerfile, если приложение собрано с --compile?",
    "options": [
      "Полный образ oven/bun плюс node_modules",
      "Только package.json и lock-файл",
      "Дерево исходников для отладки",
      "Только скомпилированный бинарник (скопированный со стадии сборки), Bun не нужен"
    ],
    "correctIndex": 3,
    "explanation": "Скомпилированный бинарник работает на пустой/минимальной базе, потому что рантайм находится внутри него.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Что `bun build --compile` делает с импортами входного файла?",
    "options": [
      "Собирает их в единый исполняемый файл, как обычный Bun.build",
      "Оставляет операторы import разрешаться во время выполнения из node_modules",
      "Требует, чтобы каждый импорт был внешним",
      "Компилирует только один файл без импортов"
    ],
    "correctIndex": 0,
    "explanation": "Compile — это бандл плюс встраивание рантайма, поэтому импорты инлайнятся.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Зачем в Docker-образе Bun задавать USER не от root?",
    "options": [
      "Bun требует root для привязки портов",
      "Это ограничивает ущерб, если процесс приложения скомпрометируют",
      "Не-root включает hot reload",
      "Root не может читать файлы .env"
    ],
    "correctIndex": 1,
    "explanation": "Отказ от привилегий — стандартная гигиена контейнеров, к специфике Bun не относящаяся.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Что делает `server.timeout(req, 0)` для одного запроса?",
    "options": [
      "Отключает idle-тайм-аут только для этого запроса (например, для долгоживущих SSE-потоков)",
      "Отключает глобальный idleTimeout",
      "Сразу отменяет запрос",
      "Ставит дедлайн обработчику в 0 мс"
    ],
    "correctIndex": 0,
    "explanation": "Тайм-аут на запрос переопределяет значение сервера по умолчанию, чтобы потоковые ответы оставались живы.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Что делает `server.closeIdleConnections()`, не останавливая сервер?",
    "options": [
      "Прекращает принимать новые соединения",
      "Закрывает простаивающие keep-alive соединения и возвращает, сколько закрыл",
      "Также закрывает запросы в полёте",
      "Возвращает количество ожидающих запросов"
    ],
    "correctIndex": 1,
    "explanation": "Он собирает простаивающие сокеты, пока работа в полёте и WebSocket продолжаются.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Что контролируют `server.ref()` / `server.unref()`?",
    "options": [
      "Записываются ли запросы в журнал",
      "Возобновление TLS-сеансов",
      "Держит ли сервер процесс Bun живым",
      "Повторное использование соединений"
    ],
    "correctIndex": 2,
    "explanation": "unref() позволяет процессу завершиться, даже когда сервер слушает; ref() восстанавливает поведение по умолчанию — держать процесс живым.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Что делает опция `unix` у Bun.serve?",
    "options": [
      "Отдаёт файлы по unix-пути",
      "Включает HTTP/3 по UDP",
      "Пишет журналы в файл сокета",
      "Слушает Unix-сокет по пути вместо TCP-порта"
    ],
    "correctIndex": 3,
    "explanation": "Unix-сокеты обслуживают локальный IPC без сетевого порта.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Что возвращает `server.subscriberCount(topic)`?",
    "options": [
      "Сколько WebSocket-клиентов подписано на эту тему",
      "Ожидающие HTTP-запросы",
      "Всего открытые TCP-соединения",
      "Байты, опубликованные за эту минуту"
    ],
    "correctIndex": 0,
    "explanation": "Он считает подписчиков темы для метрик вроде показа числа пользователей онлайн.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Что открывает `server.pendingWebSockets`?",
    "options": [
      "Всего обслуженных запросов",
      "Число сейчас открытых WebSocket-соединений",
      "Простаивающие keep-alive сокеты",
      "Очередь исходящих сообщений"
    ],
    "correctIndex": 1,
    "explanation": "pendingWebSockets — живой указатель открытых сокетов на сервере.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Что происходит с запросом, чей обработчик никогда не пишет и проходит idleTimeout?",
    "options": [
      "Bun по умолчанию ждёт вечно",
      "Обработчик перезапускается",
      "Bun закрывает соединение; клиент видит сброс",
      "Автоматически отправляется 408"
    ],
    "correctIndex": 2,
    "explanation": "Idle-тайм-аут ограничивает зависшие обработчики, и это проявляется как разорванное соединение.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Что обработчик `error(error)` у Bun.serve получает и возвращает?",
    "options": [
      "Только запрос",
      "Ничего; он только журналирует",
      "Число с кодом статуса",
      "Выброшенную ошибку, а его возвращённый Response становится ответом"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик ошибок уровня serve превращает необработанные броски fetch в управляемый ответ.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Что `server.reload({ fetch })` НЕ позволяет менять?",
    "options": [
      "Обновлять можно только fetch/error/routes/websocket; порт/TLS остаются как при запуске",
      "Обработчик fetch",
      "Объект routes",
      "Обработчики websocket"
    ],
    "correctIndex": 0,
    "explanation": "Reload подменяет обработчики на лету; конфигурация прослушивания фиксируется при запуске.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Что даёт передача порта через CLI-флаг `--port`, когда в опциях порт опущен?",
    "options": [
      "Он переопределяет явную опцию порта",
      "Он становится портом прослушивания по умолчанию",
      "Он игнорируется при bun run",
      "Он действует только для bun --hot"
    ],
    "correctIndex": 1,
    "explanation": "Значения по умолчанию из CLI/окружения подставляются, когда объект опций порт не задаёт.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Как в маршрутах Bun.serve пути маршрутов сопоставляются с учётом регистра?",
    "options": [
      "С учётом регистра: /Users не совпадает с /users",
      "По умолчанию без учёта регистра",
      "Перед сопоставлением приводятся к нижнему регистру",
      "Зависит от файловой системы ОС"
    ],
    "correctIndex": 0,
    "explanation": "Пути URL чувствительны к регистру, поэтому отличающиеся регистром пути уходят в запасной обработчик.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Что делает карта маршрутов по методам, когда у метода запроса нет обработчика?",
    "options": [
      "Автоматически возвращает 405",
      "Уходит в запасной обработчик fetch",
      "Вызывает обработчик GET",
      "Выбрасывает ошибку маршрутизации"
    ],
    "correctIndex": 1,
    "explanation": "Отсутствие обработчика для метода означает отсутствие совпадения маршрута, поэтому запрос обрабатывает fetch.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Как статические маршруты Response в Bun.serve ведут себя при повторных обращениях?",
    "options": [
      "Каждый раз запускается свежий обработчик",
      "Response пересобирается на каждый запрос",
      "Один и тот же готовый Response отдаётся повторно, без повторного выполнения пользовательского кода",
      "Он преобразуется в перенаправление"
    ],
    "correctIndex": 2,
    "explanation": "Статические записи вообще пропускают вызов обработчика.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "Что содержит req.path у запроса Bun в маршрутах?",
    "options": [
      "Полный URL с запросом",
      "Только совпавший шаблон маршрута",
      "HTTP-метод",
      "Путь URL, например /users/42"
    ],
    "correctIndex": 3,
    "explanation": "req.path — это порция пути совпавшего запроса.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Влияет ли строка запроса на то, какой маршрут по пути совпадёт в Bun.serve?",
    "options": [
      "Нет; сопоставление использует pathname, а запрос доступен отдельно",
      "Да, ?q= меняет маршрут",
      "Только если шаблон включает ?",
      "Маршруты должны объявлять параметры запроса"
    ],
    "correctIndex": 0,
    "explanation": "Сопоставление маршрутов игнорирует строку запроса.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Что захватывает сегмент-шаблон в маршрутах Bun.serve, например '/static/*'?",
    "options": [
      "Ничего никогда не захватывается",
      "Остаток пути после префикса",
      "Только один сегмент, как :id",
      "HTTP-метод"
    ],
    "correctIndex": 1,
    "explanation": "Маршруты с подстановкой совпадают со всем оставшимся суффиксом.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Что делает маршрут каталога `'/static/*': { dir: './public' }` в Bun.serve?",
    "options": [
      "Копирует ./public в память при запуске serve()",
      "Превращает совпадения подстановки в 301-перенаправления на пути с диска",
      "Отдаёт разрешённые файлы из ./public по пути /static/, отклоняя выход за его пределы",
      "Отдаёт только файлы index.html"
    ],
    "correctIndex": 2,
    "explanation": "Маршруты каталогов отображают префикс URL на папку с удержанием внутри неё (без выхода по .. и без симлинков наружу) вместо рукописного обработчика.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Что происходит с percent-encoded символами в захвате :param?",
    "options": [
      "Остаётся кодировка %20",
      "Декодирование выбрасывает ошибку на %2F",
      "Становится сырым URL",
      "Значение параметра — декодированный текст"
    ],
    "correctIndex": 3,
    "explanation": "Параметры декодируются, поэтому Jane%20Doe приходит как 'Jane Doe'.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Что побеждает между статическим сегментом и :param на одной позиции?",
    "options": [
      "Статический (более специфичный) маршрут",
      "Маршрут :param",
      "Тот, что объявлен первым",
      "Порядок объявления в объекте"
    ],
    "correctIndex": 0,
    "explanation": "Пересечения разрешает специфичность, а не порядок объявления.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Что даёт помещение групп маршрутов в объект routes через спред?",
    "options": [
      "Отдельные серверы на каждую группу",
      "Одну общую таблицу маршрутизации из нескольких модулей",
      "Автоматическое слияние методов",
      "Ошибки о дублирующихся ключах при спреде"
    ],
    "correctIndex": 1,
    "explanation": "Обычный спред объекта компонует таблицы маршрутов из отдельных файлов.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Что возвращает `ws.send()` на сервере для успешно поставленного в очередь сообщения?",
    "options": [
      "Число отправленных (или поставленных в очередь) байтов, при этом -1 сигнализирует обратное давление, а 0 — отброшенную/пустую отправку",
      "Всегда true при успехе",
      "Сообщение, эхом вернувшееся обратно",
      "undefined во всех случаях"
    ],
    "correctIndex": 0,
    "explanation": "ServerWebSocket.send сообщает числовое состояние ServerWebSocketSendStatus, описывающее исход.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Чем `ws.terminate()` отличается от `ws.close()`?",
    "options": [
      "Вежливо отправляет кадр закрытия с кодом 1000",
      "Сразу закрывает TCP-соединение без рукопожатия закрытия WebSocket",
      "Только прекращает приём сообщений",
      "В Bun это пустая операция"
    ],
    "correctIndex": 1,
    "explanation": "terminate() резок; close() выполняет рукопожатие закрытия с кодом/причиной.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Что `ws.pause()` делает на WebSocket в Bun (серверном или клиентском)?",
    "options": [
      "Ставит на паузу только исходящие отправки",
      "Вместо этого буферизует сообщения в памяти JS",
      "Прекращает чтение из сокета, и партнёр видит TCP-обратное давление",
      "Закрывает соединение после задержки"
    ],
    "correctIndex": 2,
    "explanation": "pause()/resume() — расширения Bun, применяющие управление потоком на уровне сокета.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Что контролирует опция websocket `publishToSelf`?",
    "options": [
      "Включает ли server.publish всех",
      "Сжатие для publish",
      "Сохраняемость подписки на темы",
      "Доставляется ли ws.publish() также на сам публикующий сокет"
    ],
    "correctIndex": 3,
    "explanation": "По умолчанию publish исключает отправителя; publishToSelf снова включает доставку самому себе.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Что отключает `sendPings: false` в опциях websocket?",
    "options": [
      "Автоматический пинг Bun перед idle-тайм-аутом",
      "Все пинги клиента",
      "Обработчик drain",
      "Согласование сжатия"
    ],
    "correctIndex": 0,
    "explanation": "Без автопингов простаивающие соединения закрываются только по idleTimeout.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Что получает серверный обработчик `ping(ws, data)`?",
    "options": [
      "Только кадры pong",
      "Пинг-кадры, отправленные клиентом, с их полезной нагрузкой",
      "События подключения",
      "Причины закрытия"
    ],
    "correctIndex": 1,
    "explanation": "Клиентский ws.ping() проявляется в серверном обработчике ping.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "Что ограничивает `backpressureLimit` в WebSocket в Bun?",
    "options": [
      "Размер входящего сообщения",
      "Число тем на сокет",
      "Байты, забуферизованные на соединение, прежде чем отправки начнут отбрасываться/испытывать обратное давление",
      "Размер заголовков рукопожатия"
    ],
    "correctIndex": 2,
    "explanation": "Он ограничивает исходящую буферизацию в очередь на сокет.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Что `ws.cork(fn)` делает в серверных сокетах Bun?",
    "options": [
      "Шифрует сообщения внутри fn",
      "Ставит сокет на паузу на время выполнения fn",
      "Преобразует сообщения в бинарные",
      "Группирует отправки, сделанные внутри fn, чтобы они сбрасывались вместе и эффективно"
    ],
    "correctIndex": 3,
    "explanation": "Corking объединяет записи, похоже на группировку в стиле Nagle.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Какой код закрытия Bun отправляет, когда сообщение клиента превышает maxPayloadLength?",
    "options": [
      "1009 (сообщение слишком большое)",
      "1000 — нормальное закрытие",
      "1011 — внутренняя ошибка",
      "1002 — ошибка протокола"
    ],
    "correctIndex": 0,
    "explanation": "Слишком большие сообщения завершают соединение с кодом 1009.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "Чем `server.publish(topic, data)` отличается от `ws.publish(topic, data)` по сжатию по умолчанию?",
    "options": [
      "ws.publish всегда сжимает",
      "server.publish сжимает по умолчанию (когда согласовано); ws.publish — нет, если не передан true",
      "Ни тот ни другой никогда не сжимает",
      "Сжатие при publish невозможно"
    ],
    "correctIndex": 1,
    "explanation": "Исключение Server.publish состоит в том, что оно сжимает, если не сказано false.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Что делает `new Database(path)`, если файла нет и опции не заданы?",
    "options": [
      "Создаёт файл базы данных (create по умолчанию true)",
      "Выбрасывает ENOENT, пока не задан create:true",
      "Создаёт его только для чтения",
      "Ждёт первого запроса, чтобы создать его"
    ],
    "correctIndex": 0,
    "explanation": "Опции по умолчанию при открытии создают файл — в отличие от ручки, открывающей только существующую базу.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "Что меняет опция `readonly: true` у new Database?",
    "options": [
      "Скрывает таблицы от запросов",
      "Открывает файл только для чтения; записи выбрасывают ошибки",
      "Отключает транзакции",
      "Лишь не даёт создать отсутствующий файл"
    ],
    "correctIndex": 1,
    "explanation": "Режим только для чтения отказывает в изменениях и нужен, чтобы защищать общие файлы.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Что возвращает `db.query(sql)` по сравнению с обычным выполнением строки?",
    "options": [
      "Строки, разрешённые немедленно",
      "Функцию транзакции",
      "Подготовленный Statement, который можно запускать через run/get/all с привязанными параметрами",
      "Исходный SQL, эхом вернувшийся обратно"
    ],
    "correctIndex": 2,
    "explanation": "query() готовит повторно используемый оператор с привязкой параметров.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Что возвращает `stmt.values()`, чего не даёт `stmt.all()`?",
    "options": [
      "Только примитивные значения",
      "Поток изменений",
      "Только имена столбцов",
      "Строки массивами значений столбцов вместо объектов"
    ],
    "correctIndex": 3,
    "explanation": "values() пропускает построение объектов и отдаёт кортежи значений.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "В bun:sqlite столбцы BLOB возвращаются как значения какого JS-типа?",
    "options": [
      "Uint8Array",
      "Всегда ArrayBuffer",
      "Строка base64",
      "Только Buffer из node:buffer"
    ],
    "correctIndex": 0,
    "explanation": "Bun отображает блобы SQLite на представления Uint8Array.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Что принимает `db.exec(sql)`, чего не принимает `db.query(sql)`?",
    "options": [
      "Именованные параметры",
      "Несколько операторов и операторы без результирующего набора, такие как PRAGMA или DDL-скрипты",
      "Транзакции",
      "Только операторы SELECT"
    ],
    "correctIndex": 1,
    "explanation": "exec выполняет SQL в стиле скрипта; query готовит один оператор, дающий результат.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Что `db.close()` делает с последующими вызовами операторов?",
    "options": [
      "Сбрасывает, но оставляет ручку пригодной",
      "Удаляет файл базы данных",
      "Любое дальнейшее использование выбрасывает ошибку, потому что база закрыта",
      "Запускает новую транзакцию"
    ],
    "correctIndex": 2,
    "explanation": "Закрытие освобождает ручку; последующие запросы завершаются ошибкой.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Почему PRAGMA foreign_keys по умолчанию выключена в свежей базе bun:sqlite?",
    "options": [
      "Bun полностью отключает проверку FK",
      "Внешним ключам нужен CLI, чтобы включить их",
      "Она включена только для баз :memory:",
      "SQLite по умолчанию отключает её на соединение; Bun следует за SQLite"
    ],
    "correctIndex": 3,
    "explanation": "Проверка — прагма на соединение, которую включают добровольно через db.exec.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Что stmt.iterate() даёт поверх stmt.all() для огромных результатов?",
    "options": [
      "Строки по одной, без материализации всего массива",
      "Все строки плюс метаданные",
      "Промис строк",
      "Более быстрые вставки"
    ],
    "correctIndex": 0,
    "explanation": "Итераторы потоково отдают строки лениво, ограничивая память на больших наборах.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Что происходит при вложенных вызовах db.transaction(fn)() в bun:sqlite?",
    "options": [
      "Выбрасывается ошибка: транзакции не могут вкладываться",
      "Внутренние вызовы используют savepoint, поэтому сбой внутри откатывается к savepoint",
      "Внутренний вызов игнорируется",
      "Оба коммитятся независимо"
    ],
    "correctIndex": 1,
    "explanation": "Вложенность через savepoint делает составные транзакции безопасными.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Что делает `toCString(ptr)` из bun:ffi?",
    "options": [
      "Копирует завершённую нулём C-строку по адресу ptr в строку JavaScript",
      "Возвращает сырой номер указателя",
      "Записывает строку JS в память C",
      "Освобождает C-строку"
    ],
    "correctIndex": 0,
    "explanation": "toCString преобразует адрес char* в собственную копию строки JS.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Что даёт `ptr(buffer)` из bun:ffi?",
    "options": [
      "Строку JS из буфера",
      "Нативный указатель на байты буфера, пригодный в сигнатурах FFI",
      "Копию буфера в куче C",
      "Работает только с ArrayBuffer, но никогда с представлениями"
    ],
    "correctIndex": 1,
    "explanation": "ptr() открывает хранилище типизированного массива/ArrayBuffer как указатель C без копирования.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Что называют записи 'u8'/'i32'/'f64' в сигнатуре bun:ffi?",
    "options": [
      "Подтипы чисел JavaScript",
      "Типы столбцов SQLite",
      "Типы C ABI для аргументов/возвратов этой функции",
      "Классы HTTP-статусов"
    ],
    "correctIndex": 2,
    "explanation": "Имена FFIType отображают значения JS на машинные типы, ожидаемые функцией C.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Что даёт объявление returns:'cstring' для C-функции, возвращающей char*?",
    "options": [
      "Возвращает сырой адрес",
      "Выбрасывает ошибку: cstring только для входа",
      "Утекает указатель как число",
      "Bun автоматически преобразует возвращённый указатель в строку JS"
    ],
    "correctIndex": 3,
    "explanation": "Тип возврата cstring маршалит результаты char* в строки.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Что выражает FFIType.fun({ args, returns }, { threads: 'safe' })?",
    "options": [
      "Обратный вызов, который нативный код может безопасно вызывать с других потоков",
      "Асинхронный обратный вызов JS",
      "Обратный вызов, который никогда нельзя вызывать",
      "Указатель на функцию, хранящийся только в структуре"
    ],
    "correctIndex": 0,
    "explanation": "Потокобезопасные обратные вызовы можно вызывать с не-JS потоков (с документированными ограничениями).",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Во что на стороне JS отображается FFI-тип 'bool'?",
    "options": [
      "Только в числа 0/1",
      "В JavaScript true/false из байта булева значения C",
      "В строки 'true'/'false'",
      "В указатель"
    ],
    "correctIndex": 1,
    "explanation": "bool маршалится между булевыми значениями JS и значениями C _Bool.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Зачем передавать 'ptr' для непрозрачных ручек в C API?",
    "options": [
      "Потому что ptr копирует то, на что указывает указатель",
      "Потому что ручки всегда являются строками",
      "Потому что сторона JS только хранит/пересылает адрес и никогда его не разыменовывает",
      "ptr нужен для каждого аргумента"
    ],
    "correctIndex": 2,
    "explanation": "Непрозрачные указатели переносятся между вызовами нетронутыми.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "С чем помогает toArrayBuffer(ptr, offset, byteLength)?",
    "options": [
      "С освобождением памяти C",
      "С преобразованием строк JS в строки C",
      "С открытием общих библиотек",
      "С просмотром нативной памяти как окна ArrayBuffer"
    ],
    "correctIndex": 3,
    "explanation": "Он оборачивает диапазон нативного адреса, чтобы JS мог читать/писать его как байты.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Что происходит с обратным вызовом JS, переданным в C, после возврата принявшего его вызова FFI?",
    "options": [
      "Если его не удерживать живым (например, постоянный/потокобезопасный обратный вызов), его могут собрать — время жизни на совести вызывающего",
      "Bun держит все обратные вызовы вечно",
      "C автоматически его снимает",
      "Он становится зомби-указателем, который отслеживает Bun"
    ],
    "correctIndex": 0,
    "explanation": "Управление временем жизни обратных вызовов — ручная работа; анализ выхода из области не творит чудес.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "Когда dlopen('./lib.so', symbols) завершается ошибкой, если файла нет?",
    "options": [
      "Только при первом вызове символа",
      "Сразу, в момент вызова dlopen()",
      "Никогда: символы разрешаются лениво",
      "При завершении процесса"
    ],
    "correctIndex": 1,
    "explanation": "dlopen загружает eagerly и выбрасывает ошибку, когда библиотеку открыть нельзя.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Какие гарантии даёт импорт с префиксом `node:` в Bun?",
    "options": [
      "Он разрешается во встроенную реализацию модуля, совместимую с Node",
      "Он скачивает пакет из npm",
      "Он работает только в CommonJS",
      "Он эмулирует удалённый процесс Node"
    ],
    "correctIndex": 0,
    "explanation": "Спецификаторы node: всегда попадают во встроенные модули, исключая одноимённые пользовательские пакеты.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Почему process.version в Bun сообщает похожую на Node версию вида v24.x?",
    "options": [
      "Потому что Bun — форк Node",
      "Для совместимости с инструментами, вынюхивающими номер версии Node",
      "Bun.version устарел",
      "Это версия JSC"
    ],
    "correctIndex": 1,
    "explanation": "Bun подделывает строку версии Node, чтобы проверки версий в библиотеках проходили; настоящая версия — Bun.version.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Какой класс API Node чаще всего оказывается частичным в Bun?",
    "options": [
      "fs.readFile и path.join",
      "fetch и URL",
      "Глубокие внутренности process/кластеризации/инспектора, а не повседневные утилиты fs/path/http",
      "Основы Buffer"
    ],
    "correctIndex": 2,
    "explanation": "Основные утилиты полны; отстаёт экзотическая introspection рантайма.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Как Bun загружает `require()` ES-модуля в смешанных кодовых базах?",
    "options": [
      "Он всегда выбрасывает ERR_REQUIRE_ESM",
      "Он сначала транспиллирует его в CJS",
      "require удалён полностью",
      "Он может require-ить ESM и возвращает его namespace/exports"
    ],
    "correctIndex": 3,
    "explanation": "Загрузчик Bun соединяет require из CJS и модули ESM.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "На что отображается поддержка worker_threads в Bun?",
    "options": [
      "На слой совместимости поверх Bun Workers для распространённых API сообщений",
      "На отдельные процессы ОС для каждого потока",
      "Только на главный поток",
      "На пустую заглушку, которая выбрасывает ошибки"
    ],
    "correctIndex": 0,
    "explanation": "API worker_threads реализованы поверх Workers, где это практично.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Почему нативные дополнения Node-API часто работают в Bun без перекомпиляции?",
    "options": [
      "Дополнения запускаются под настоящими подпроцессами Node",
      "Bun реализует поверхность N-API, под которую компилируются авторы дополнений",
      "Дополнения транспиллируются из исходников",
      "Bun поставляет V8 для дополнений"
    ],
    "correctIndex": 1,
    "explanation": "Совместимость с N-API позволяет готовым бинарникам .node загружаться под JSC через прослойку Bun.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Что подразумевает возврат значений из `process.cpuUsage()` в Bun?",
    "options": [
      "Точное совпадение учёта ядра",
      "Использование CPU всегда равно нулю",
      "API introspection в форме Node присутствуют, даже если учёт под капотом иной",
      "Это выбрасывает ошибку в Bun"
    ],
    "correctIndex": 2,
    "explanation": "Bun заполняет API статистики процесса в форме Node собственными измерениями.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Какое безопасное предположение об obscure-причуде node:http в Bun?",
    "options": [
      "Node и Bun побайтово одинаковы всюду",
      "node:http не реализован",
      "Можно использовать только Bun.serve",
      "Проверьте это: повседневные API совпадают, редкие углы могут отличаться"
    ],
    "correctIndex": 3,
    "explanation": "Совместимость широка, но в длинном хвосте не универсально совершенна.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Что делает импорт 'fs' без префикса node: в Bun?",
    "options": [
      "Он разрешается во встроенную реализацию точно так же, как node:fs",
      "Он загружает npm-пакет с именем fs",
      "Он завершается ошибкой: префикс обязателен",
      "Он предпочитает ./fs.js в cwd"
    ],
    "correctIndex": 0,
    "explanation": "Голые имена встроенных модулей в Bun разрешаются во встроенные реализации.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Зачем библиотека может проверять `process.versions.bun` в Bun?",
    "options": [
      "Чтобы прочитать версию Node",
      "Чтобы конкретно обнаружить рантайм Bun",
      "Чтобы включить строгий режим",
      "Это поле существует только в браузерах"
    ],
    "correctIndex": 1,
    "explanation": "process.versions несёт запись bun, идентифицирующую рантайм.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Какое минимальное изменение нужно, чтобы запустить сервер на TypeScript из Node под Bun?",
    "options": [
      "Заменить запускалку: `bun server.ts` вместо обёртки ts-node/tsx",
      "Переписать все импорты на спецификаторы bun:",
      "Преобразовать проект в обработчики Bun.serve",
      "Добавить шаг сборки перед запуском"
    ],
    "correctIndex": 0,
    "explanation": "Совместимость означает, что большая часть кода Node запускается без изменений; замены запускалки обычно хватает.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Что происходит с shebang `#!/usr/bin/env node` при миграции TS-CLI на Bun?",
    "options": [
      "Оба рантайма игнорируют shebang",
      "Смените его на `#!/usr/bin/env bun`, чтобы файл выполнялся прямо под Bun",
      "Оставьте node: Bun делегирует бинарникам Node",
      "Добавьте вторую строку shebang"
    ],
    "correctIndex": 1,
    "explanation": "Исполняемым файлам TS нужен Bun в shebang, чтобы запускаться без загрузчика.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Какие флаги Node становятся ненужными при запуске TS через Bun?",
    "options": [
      "--watch (у Bun есть свой эквивалент)",
      "Вообще все CLI-флаги",
      "--experimental-strip-types / флаги регистрации ts-node",
      "Присваивания NODE_ENV"
    ],
    "correctIndex": 2,
    "explanation": "Bun транспиллирует TS изначально, поэтому флаги в стиле strip-types избыточны.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Что делать с dev-скриптом `node --watch` при миграции?",
    "options": [
      "Оставить nodemon и игнорировать Bun watch",
      "Добавить --experimental-watch",
      "Bun watch работает только в тестах",
      "Использовать `bun --watch run <file>`"
    ],
    "correctIndex": 3,
    "explanation": "bun --watch изначально перезапускает при изменениях.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Что происходит с преобразованиями ts-jest в конфиге Jest после перехода на bun test?",
    "options": [
      "Они становятся ненужными; Bun сам транспиллирует TS",
      "Их нужно оставить ради типов",
      "Bun буквально читает конфиг ts-jest",
      "Тесты нужно переписать на JS"
    ],
    "correctIndex": 0,
    "explanation": "Уберите transform; загрузчик bun:test сам обрабатывает исходники .ts.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Что во многих миграциях на Bun заменяет шаг сборки webpack/esbuild?",
    "options": [
      "Обязательный конфиг Rollup",
      "`bun build` (Bun.build) для сборки",
      "Всегда vite build",
      "Для браузерного кода сборка никогда не нужна"
    ],
    "correctIndex": 1,
    "explanation": "Бандлер Bun покрывает обычный шаг сборки; браузерные приложения могут по-прежнему использовать другие инструменты.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Каков путь миграции для точки входа приложения на Express?",
    "options": [
      "Express не может загружаться под Bun",
      "Обязательно переписать маршруты на Bun.serve",
      "Обычно он продолжает запускаться как есть под bun; при желании обработчики мигрируют на Bun.serve",
      "Добавить пакет-адаптер Express-to-Bun"
    ],
    "correctIndex": 2,
    "explanation": "Совместимость с Node http переносит фреймворки без изменений.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "Что открывает голый `bun` без аргументов в терминале?",
    "options": [
      "Только страницу справки",
      "Интерфейс пакетного менеджера",
      "Ошибку с требованием файла",
      "Bun REPL, аналогичный REPL в node"
    ],
    "correctIndex": 3,
    "explanation": "Голый bun опускается в REPL, как голый node.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Что обычно происходит с ts-node, nodemon и tsx в devDependencies после миграции скриптов на Bun?",
    "options": [
      "Их можно убрать из devDependencies",
      "Они должны остаться для проверки типов",
      "Bun устанавливает их автоматически",
      "Они конфликтуют и требуют закрепления версий"
    ],
    "correctIndex": 0,
    "explanation": "Смысл миграции — убрать инструменты-обёртки; tsc остаётся для проверки типов.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Зачем оставлять `tsc --noEmit` в CI даже после миграции рантайма на Bun?",
    "options": [
      "Типы Bun строже, чем у tsc",
      "Bun транспиллирует без проверки типов, поэтому ошибки типов нуждаются в отдельной проверке",
      "CI требует tsc, чтобы Bun мог установить зависимости",
      "Проверка типов в Bun идёт во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Типобезопасность по-прежнему даёт tsc; Bun только вырезает типы.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Какой алгоритм хэширования по умолчанию лежит в основе обычного `Bun.hash(value)`?",
    "options": [
      "Быстрый некриптографический 32-битный хэш (семейство wyhash), а не криптографический дайджест",
      "SHA-256, обрезанный до 32 бит",
      "MD5 в виде числа",
      "CRC32 (с теми же гарантиями, что у crypto)"
    ],
    "correctIndex": 0,
    "explanation": "Bun.hash нужен для быстрых отпечатков/ключей кэша; для криптографических нужд используйте Bun.CryptoHasher.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Что делает второй аргумент (seed) у Bun.hash(value, seed)?",
    "options": [
      "Делает слабый хэш криптографическим",
      "Меняет домен выходного хэша, так что одинаковые входы при разных seed хэшируются по-разному",
      "Дописывает текст seed к результату",
      "Сначала шифрует значение"
    ],
    "correctIndex": 1,
    "explanation": "Seed разделяет пространства хэшей, например seed хэша на каждую таблицу.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "В шаблонах Bun.Glob чем `**` как полный сегмент пути отличается от `*`?",
    "options": [
      "`**` совпадает ровно с двумя сегментами",
      "Они идентичны",
      "`**` совпадает с нулём или более сегментами пути; `*` остаётся внутри одного сегмента",
      "`*` пересекает разделители, а `**` — нет"
    ],
    "correctIndex": 2,
    "explanation": "Globstar охватывает каталоги; одиночная звезда никогда не пересекает '/'.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Что в Bun.Glob совпадают символьные классы вида `[a-z].ts`?",
    "options": [
      "Любое имя файла, заканчивающееся на .ts",
      "Файлы, начинающиеся с буквы",
      "Только буквальная строка '[a-z].ts'",
      "Один символ из набора/диапазона, а затем .ts"
    ],
    "correctIndex": 3,
    "explanation": "Классы ограничивают одну символьную позицию.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Как в Bun.Glob совпасть с буквальным символом звёздочки в имени файла?",
    "options": [
      "Экранировать его, например `\\*`",
      "Взять весь шаблон в кавычки",
      "Использовать `[*]`... на самом деле нужно экранирование",
      "Это невозможно"
    ],
    "correctIndex": 0,
    "explanation": "Обратная косая черта экранирует магические символы, и они трактуются буквально.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Что `scan({ absolute: true })` меняет в отдаваемых путях?",
    "options": [
      "Только файлы под корнем",
      "Они становятся абсолютными путями вместо относительных к cwd",
      "Отсортированные результаты",
      "Следование за симлинками"
    ],
    "correctIndex": 1,
    "explanation": "Абсолютное сканирование разрешает каждое совпадение относительно корня сканирования.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Что возвращает `new Bun.Glob('*.ts').match('sub/app.ts')` и почему?",
    "options": [
      "true — `*` охватывает каталоги",
      "Выбрасывает ошибку на разделителях",
      "false — `*` не пересекает разделитель '/'",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Одиночная звезда по замыслу локальна сегменту.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Почему пароли ни в коем случае нельзя проверять обычным Bun.hash?",
    "options": [
      "Bun.hash уже с солью",
      "Он по умолчанию возвращает hex",
      "Он детерминирован только в рамках процесса",
      "Это быстрый 32-битный отпечаток; хэшированию паролей нужна медленная KDF с солью (argon2id/bcrypt)"
    ],
    "correctIndex": 3,
    "explanation": "Быстрые хэши перебираются мгновенно при утечке; используйте Bun.password.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Что даёт CryptoHasher.update(), принимающий несколько чанков?",
    "options": [
      "Инкрементное хэширование потоковых данных без буферизации их целиком",
      "Шифрование чанков",
      "Автоматическое сжатие",
      "Генерацию соли"
    ],
    "correctIndex": 0,
    "explanation": "Подавайте чанки по мере поступления; digest() завершает хэш.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Что `digest('base64')` у CryptoHasher возвращает по сравнению с 'hex'?",
    "options": [
      "Другой (более слабый) хэш",
      "Те же байты дайджеста, закодированные текстом base64 вместо hex",
      "Байты плюс имя алгоритма",
      "Только для sha256"
    ],
    "correctIndex": 1,
    "explanation": "Опции кодирования перепаковывают одни и те же байты дайджеста.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Что Bun делает для голого спецификатора вида `import x from 'lodash'`?",
    "options": [
      "Поднимается по каталогам node_modules вверх от импортирующего файла",
      "Смотрит только в node_modules в cwd",
      "Скачивает его по требованию",
      "Выдаёт ошибку, если нет алиаса в tsconfig"
    ],
    "correctIndex": 0,
    "explanation": "Голые спецификаторы разрешаются через родительские папки node_modules.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Что поле `exports` в package.json с условием `bun` делает в Bun?",
    "options": [
      "Все рантаймы его игнорируют",
      "Bun при разрешении этого пакета выбирает запись для bun",
      "Оно принудительно задаёт CommonJS",
      "Оно влияет только на бандлинг, но никогда на bun run"
    ],
    "correctIndex": 1,
    "explanation": "Условия позволяют пакетам поставлять записи под конкретный рантайм; Bun выбирает свою.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "На что влияет условие `types` в exports?",
    "options": [
      "Какой JS-файл загружает Bun",
      "Цель транспиляции",
      "Только поиск объявлений в TypeScript, а не разрешение во время выполнения",
      "Загрузку CJS в Node"
    ],
    "correctIndex": 2,
    "explanation": "Условия types обслуживают проверку типов и во время выполнения невидимы.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Как Bun разрешает спецификатор `.js`, если существует только файл `.ts` (стиль TS ESM)?",
    "options": [
      "Он выбрасывает module-not-found",
      "Он скачивает сборку .js",
      "Он загружает index каталога",
      "Он откатывается к соседнему файлу .ts (и аналогичным подстановкам)"
    ],
    "correctIndex": 3,
    "explanation": "Bun зеркалит соглашения TS, и './util.js' может приземлиться на util.ts.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Что возвращает `import.meta.resolve(specifier)`?",
    "options": [
      "Разрешённую строку URL для этого спецификатора относительно текущего модуля",
      "Содержимое файла",
      "Промис модуля",
      "Работает только для голых имён пакетов"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.resolve выполняет разрешение, не загружая и не вычисляя модуль.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Что происходит при самоссылочном импорте под собственным именем пакета?",
    "options": [
      "Он всегда попадает в копии из node_modules",
      "Он разрешается через собственные exports пакета к его точке входа",
      "Он выбрасывает ошибки циклического импорта",
      "Он трактуется как относительный путь"
    ],
    "correctIndex": 1,
    "explanation": "Пакеты могут импортировать сами себя по имени, когда определены exports.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Что включает `imports` (с префиксом #) в package.json?",
    "options": [
      "Публичные глубокие импорты для потребителей",
      "Глобальные переменные",
      "Приватные алиасы подпутей внутри пакета, например import from '#util'",
      "Автоматическое преобразование в ESM"
    ],
    "correctIndex": 2,
    "explanation": "Спецификаторы с # — отображения, приватные для пакета, разрешаемые рантаймом.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Требует ли Bun расширений файлов у относительных ESM-импортов вида './util'?",
    "options": [
      "Да, только точных путей в стиле Node",
      "Проверяется только .js",
      "Только внутри bun:test",
      "Нет; он проверяет расширения и index-файлы"
    ],
    "correctIndex": 3,
    "explanation": "Относительные импорты без расширения разрешаются перебором, как в загрузчиках в стиле CJS.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "К чему откатывается импорт каталога './lib' после промаха по точному файлу?",
    "options": [
      "К файлам <dir>/index.* и main/module из package.json в этой папке",
      "К листингу родительского каталога",
      "К ближайшему package.json в корне",
      "К пустому модулю"
    ],
    "correctIndex": 0,
    "explanation": "Разрешение каталогов пробует index-файлы и записи манифеста.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Относительно чего в Bun разрешаются `paths` из tsconfig без `baseUrl`?",
    "options": [
      "Относительно cwd",
      "Относительно каталога файла tsconfig",
      "Относительно node_modules",
      "Относительно папки входного файла"
    ],
    "correctIndex": 1,
    "explanation": "Отображения paths привязаны к расположению tsconfig.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "```js\nconsole.log(typeof Bun.nanoseconds());\n```\nЧто выводится?",
    "options": [
      "\"bigint\"",
      "\"string\"",
      "\"number\"",
      "\"undefined\""
    ],
    "correctIndex": 2,
    "explanation": "Bun.nanoseconds() возвращает обычное число — количество наносекунд от монотонных часов.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "```js\nconsole.log(Bun.deepEquals({ a: [1, 2] }, { a: [1, 2] }));\n```\nЧто выводится?",
    "options": [
      "false",
      "undefined",
      "Выбрасывает ошибку, потому что объекты различаются по идентичности",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "deepEquals сравнивает структуру, поэтому два отдельно построенных объекта с одинаковыми вложенными значениями равны.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```js\nconst v = await Bun.peek(Promise.resolve(42));\nconsole.log(v);\n```\nЧто выводится?",
    "options": [
      "42",
      "42 (как строка)",
      "Promise { 42 }",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "peek возвращает уже доступное исполненное значение, и ожидание его всё равно даёт 42.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "```js\nconsole.log(Bun.resolveSync('./util.ts', '/app/src/main.ts'));\n```\nЕсли существует /app/src/util.ts, что выводится?",
    "options": [
      "\"./util.ts\"",
      "\"/app/src/util.ts\" (абсолютный путь)",
      "\"util\"",
      "Выбрасывает ошибку, потому что resolveSync только асинхронный"
    ],
    "correctIndex": 1,
    "explanation": "Разрешение идёт относительно родительского файла и возвращает абсолютный путь.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```js\nconsole.log(Bun.version.split('.').length >= 2);\n```\nЧто выводится?",
    "options": [
      "false",
      "undefined",
      "true",
      "Выбрасывает TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Bun.version — строка релиза с точками, например 1.2.3, поэтому разбиение по '.' даёт не менее двух частей.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "```js\nconsole.log(Object.hasOwn(globalThis, 'Bun'));\n```\nПри запуске через bun run что выводится?",
    "options": [
      "false",
      "\"true\"",
      "Выбрасывает ReferenceError",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Рантайм Bun устанавливает Bun как собственное свойство глобального объекта.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```js\nconsole.log(import.meta.url.startsWith('file://'));\n```\nВ файле, запущенном через bun run, что выводится?",
    "options": [
      "true",
      "false",
      "undefined",
      "Сам полный путь к файлу"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.url — файловый URL текущего модуля, поэтому проверка префикса даёт true.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "```js\nconst u = new TextEncoder().encode('héllo');\nconsole.log(u.byteLength);\n```\nПри запуске через bun run что выводится?",
    "options": [
      "5",
      "6",
      "7",
      "Выбрасывает ошибку на не-ASCII вводе"
    ],
    "correctIndex": 1,
    "explanation": "В UTF-8 символ é занимает два байта, поэтому строка из 5 символов занимает 6 байтов.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "```js\nconsole.log(typeof queueMicrotask);\n```\nПри запуске через bun run что выводится?",
    "options": [
      "\"undefined\"",
      "\"object\"",
      "\"function\"",
      "Выбрасывает ошибку, потому что у Bun нет очереди микротасок"
    ],
    "correctIndex": 2,
    "explanation": "queueMicrotask — стандартная глобальная сущность, которую реализует Bun.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 710,
    "type": "practical",
    "question": "```js\nconsole.log(Bun.deepEquals(NaN, NaN));\n```\nЧто выводится?",
    "options": [
      "false",
      "Выбрасывает TypeError",
      "undefined",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "deepEquals использует равенство по значению, при котором NaN равен NaN, в отличие от ===, сообщающего, что они не равны.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```ts\ninterface User { name: string }\nconst u: User = { name: 'Ada' };\nconsole.log(u.name);\n```\nПри запуске через bun run выводится:",
    "options": [
      "undefined",
      "{ name: 'Ada' }",
      "Ada",
      "Выбрасывает ошибку типов"
    ],
    "correctIndex": 2,
    "explanation": "Аннотация интерфейса стирается, и объектный литерал выполняется обычным образом.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "```ts\nclass Box<T> { constructor(private v: T) {} get() { return this.v; } }\nconsole.log(new Box<number>(7).get());\n```\nПри запуске через bun run выводится:",
    "options": [
      "undefined",
      "Выбрасывает ошибку, потому что обобщения нужно инстанцировать",
      "NaN",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Обобщения и private существуют только на уровне типов; конструктор сохраняет 7 как обычное свойство.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```ts\nenum Animal { Dog, Cat }\nconsole.log(Animal[0]);\n```\nПри запуске через bun run выводится:",
    "options": [
      "\"Dog\"",
      "undefined",
      "0",
      "Выбрасывает ошибку, потому что перечисления стираемы"
    ],
    "correctIndex": 0,
    "explanation": "Числовые перечисления существуют во время выполнения как объекты с обратными отображениями, поэтому Animal[0] — это 'Dog'.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "```ts\nenum Animal { Dog = 'dog' }\nconsole.log(Animal.Dog);\n```\nПри запуске через bun run выводится:",
    "options": [
      "\"Dog\"",
      "\"dog\"",
      "undefined",
      "Animal"
    ],
    "correctIndex": 1,
    "explanation": "Строковые перечисления сохраняют присвоенные им строковые значения как обычные свойства.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "```ts\nfunction greet(): string;\nfunction greet(): string { return 'hi'; }\nconsole.log(greet());\n```\nПри запуске через bun run выводится:",
    "options": [
      "Выбрасывает ошибку: перегрузкам нужен диспетчер",
      "undefined",
      "\"hi\"",
      "\"function greet\""
    ],
    "correctIndex": 2,
    "explanation": "После транспиляции остаётся только сигнатура реализации, поэтому greet() возвращает 'hi'.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "```ts\nclass Counter { private secret = 41; }\nconst c = new Counter() as unknown as { secret: number };\nconsole.log(c.secret + 1);\n```\nПри запуске через bun run выводится:",
    "options": [
      "undefined (private это скрывает)",
      "Выбрасывает TypeError приватности во время выполнения",
      "NaN",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "private стирается, поэтому secret — читаемое свойство со значением 41.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "```ts\nlet n!: number;\nn = 3;\nconsole.log(n * 2);\n```\nПри запуске через bun run выводится:",
    "options": [
      "6",
      "undefined",
      "Выбрасывает ошибку, потому что n никогда не была объявлена",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Утверждение определённого присваивания стирается; последующее присваивание работает обычным образом.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```ts\nconst v = 'x' as unknown as string;\nconsole.log(typeof v);\n```\nПри запуске через bun run выводится:",
    "options": [
      "\"undefined\"",
      "\"string\"",
      "\"unknown\"",
      "Выбрасывает ошибку приведения"
    ],
    "correctIndex": 1,
    "explanation": "Утверждения с `as` стираются, поэтому typeof видит действительное строковое значение.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "```ts\nconst xs: readonly number[] = [1, 2];\n(xs as number[]).push(3);\nconsole.log(xs.length);\n```\nПри запуске через bun run выводится:",
    "options": [
      "2, потому что readonly замораживает массивы",
      "Выбрасывает TypeError на push",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "readonly стирается, поэтому push успешен, а длина становится 3.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```ts\nimport type { Id } from './ids.ts';\nconst id: Id = 'u1';\nconsole.log(id);\n```\nЕсли ids.ts экспортирует только типы, при запуске через bun run выводится:",
    "options": [
      "Выбрасывает ошибку, потому что Id — не значение",
      "undefined, потому что импорты типов стирают переменную",
      "{}",
      "\"u1\""
    ],
    "correctIndex": 3,
    "explanation": "Импорт только типов и аннотация исчезают; присваивание строки работает нормально.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('len', () => { expect([1, 2, 3]).toHaveLength(3); });\n```\nРезультат:",
    "options": [
      "Завершается ошибкой, потому что toHaveLength проверяет байты",
      "Выбрасывает ошибку: у массивов нет матчера длины",
      "Тест проходит",
      "Он пропускается"
    ],
    "correctIndex": 2,
    "explanation": "toHaveLength утверждает, что свойство length равно 3, и это выполняется.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('contains', () => { expect([1, 2, 3]).toContain(2); });\n```\nРезультат:",
    "options": [
      "Завершается ошибкой: toContain работает только для строк",
      "Выбрасывает ошибку, потому что 2 — не объект",
      "Сообщается как todo",
      "Тест проходит"
    ],
    "correctIndex": 3,
    "explanation": "toContain находит элемент 2 в массиве, поэтому утверждение проходит.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('partial', () => { expect({ a: 1, b: 2 }).toMatchObject({ a: 1 }); });\n```\nРезультат:",
    "options": [
      "Тест проходит",
      "Завершается ошибкой, потому что b лишний",
      "Выбрасывает ошибку: toMatchObject нужны два объекта",
      "Он пропускается"
    ],
    "correctIndex": 0,
    "explanation": "toMatchObject проверяет только заданное подмножество свойств.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('nullish', () => { expect(null).toBeNull(); });\n```\nРезультат:",
    "options": [
      "Завершается ошибкой: null — это не undefined",
      "Тест проходит",
      "Выбрасывает ошибку, потому что toBeNull есть только в Jest",
      "Проходит только при повторе"
    ],
    "correctIndex": 1,
    "explanation": "toBeNull утверждает строгий null, и это совпадает.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('regex', () => { expect('hello bun').toMatch(/bun/); });\n```\nРезультат:",
    "options": [
      "Завершается ошибкой, потому что toMatch нужны равные строки",
      "Выбрасывает ошибку: строки нельзя сопоставлять",
      "Тест проходит",
      "Сообщается как пропущенный"
    ],
    "correctIndex": 2,
    "explanation": "toMatch проверяет подстроку/регулярное выражение по строке и находит 'bun'.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('gt', () => { expect(5).toBeGreaterThan(3); });\n```\nРезультат:",
    "options": [
      "Завершается ошибкой, потому что 5 не больше 3",
      "Выбрасывает ошибку: матчер только для строк",
      "Сообщается как todo",
      "Тест проходит"
    ],
    "correctIndex": 3,
    "explanation": "5 больше 3, поэтому утверждение проходит.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('async-ok', async () => { await expect(Promise.resolve(2)).resolves.toBe(2); });\n```\nРезультат:",
    "options": [
      "Тест проходит",
      "Завершается ошибкой: resolves нужно отклонение",
      "Выбрасывает ошибку, потому что тест не асинхронный",
      "Зависает до тайм-аута"
    ],
    "correctIndex": 0,
    "explanation": "resolves разворачивает исполненный промис до 2, и toBe(2) проходит.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 728,
    "type": "practical",
    "question": "```ts\nimport { expect, mock, test } from 'bun:test';\ntest('ret', () => { const f = mock(() => 1); f.mockReturnValue(9); expect(f()).toBe(9); });\n```\nРезультат:",
    "options": [
      "Завершается ошибкой, потому что исходная реализация возвращает 1",
      "Тест проходит",
      "Печатает 1 и завершается ошибкой",
      "Выбрасывает ошибку: mockReturnValue — не функция"
    ],
    "correctIndex": 1,
    "explanation": "mockReturnValue переопределяет результат реализации, поэтому f() — это 9.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('not', () => { expect(1).not.toBe(2); });\n```\nРезультат:",
    "options": [
      "Завершается ошибкой, потому что .not инвертирует в равенство",
      "Выбрасывает ошибку: .not работает только на моках",
      "Тест проходит",
      "Он пропускается"
    ],
    "correctIndex": 2,
    "explanation": "not.toBe(2) выполняется, потому что 1 — не 2.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest.each([1, 2])('n=%i', (n) => { expect(n).toBeGreaterThan(0); });\n```\nРезультат:",
    "options": [
      "Один тест запускается дважды",
      "Выбрасывает ошибку: test.each нужны объекты",
      "Оба теста завершаются ошибкой на втором случае",
      "Создаются два теста, оба проходят"
    ],
    "correctIndex": 3,
    "explanation": "Каждая строка становится отдельным тестом; и 1, и 2 больше 0.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 731,
    "type": "practical",
    "question": "```\n# comment\nGREETING=hello\nPORT=3000\n```\nПри .env в показанном виде и чистой оболочке что при запуске через bun run выводит `console.log(process.env.GREETING, typeof process.env.PORT)`?",
    "options": [
      "hello number",
      "undefined string",
      "hello string",
      "hello undefined"
    ],
    "correctIndex": 2,
    "explanation": "Значения загружаются как строки, поэтому PORT читается обратно с typeof 'string'.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "```\nSPACED    =    trimmed value\n```\nПри .env в показанном виде что такое process.env.SPACED?",
    "options": [
      "\"   trimmed value\"",
      "undefined",
      "\"SPACED    =    trimmed value\"",
      "\"trimmed value\""
    ],
    "correctIndex": 3,
    "explanation": "Парсер обрезает пробелы вокруг ключа и знака равенства.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 733,
    "type": "practical",
    "question": "```ts\nprocess.env.COUNT = 42 as any;\nconsole.log(typeof process.env.COUNT, process.env.COUNT);\n```\nЧто выводится?",
    "options": [
      "string 42",
      "number 42",
      "undefined 42",
      "boolean true"
    ],
    "correctIndex": 0,
    "explanation": "Присваивания в process.env приводятся к строкам.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "```ts\nprocess.env.TMP_X = '1';\ndelete process.env.TMP_X;\nconsole.log(process.env.TMP_X);\n```\nЧто выводится?",
    "options": [
      "\"null\"",
      "undefined",
      "\"\" (пустая строка)",
      "Выбрасывает ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "delete удаляет переменную, поэтому при чтении получается undefined.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```\nA=first\nA=second\n```\nПри .env в показанном виде что такое process.env.A?",
    "options": [
      "\"first\"",
      "\"firstsecond\"",
      "\"second\"",
      "Выбрасывает ошибку на дублирующихся ключах"
    ],
    "correctIndex": 2,
    "explanation": "В одном файле побеждает более позднее дублирующее присваивание.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "```\nEMPTYQ=\"\"\n```\nПри .env в показанном виде что такое process.env.EMPTYQ?",
    "options": [
      "undefined",
      "\"\\\"\\\"\" (два символа кавычки)",
      "Выбрасывает ошибку разбора",
      "\"\" (пустая строка)"
    ],
    "correctIndex": 3,
    "explanation": "Двойные кавычки снимаются, оставляя пустую строку.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "```\nBASE=one\nDERIVED=$BASE-two\n```\nПри .env в показанном виде что такое process.env.DERIVED?",
    "options": [
      "\"one-two\"",
      "\"$BASE-two\" (неразвёрнуто)",
      "undefined",
      "\"one\""
    ],
    "correctIndex": 0,
    "explanation": "Bun разворачивает ссылки $BASE на более ранние переменные файла.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "```ts\n// run from /app/sub with: bun run ../app.ts\n// /app/.env has MARKER=root ; /app/sub has no .env\nconsole.log(process.env.MARKER);\n```\nЧто выводится?",
    "options": [
      "\"root\"",
      "undefined",
      "Выбрасывает ошибку, потому что .env не найден",
      "\"sub\""
    ],
    "correctIndex": 1,
    "explanation": "Файлы окружения загружаются относительно рабочего каталога (/app/sub), а не каталога входного файла.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "```\nexport MODE=fast # trailing comment\n```\nПри .env в показанном виде что такое process.env.MODE?",
    "options": [
      "\"fast # trailing comment\"",
      "undefined",
      "\"fast\"",
      "\"export MODE\""
    ],
    "correctIndex": 2,
    "explanation": "Парсер принимает префикс export и отбрасывает незакавыченный хвостовой комментарий.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```\nMULTILINE=\"a\\nb\"\n```\nПри .env в показанном виде (backslash-n внутри двойных кавычек) что такое process.env.MULTILINE?",
    "options": [
      "Буквальный текст a\\nb с обратной косой чертой",
      "undefined",
      "\"a\" (обрезано на экранировании)",
      "Двухстрочная строка a\\nb (настоящий перевод строки)"
    ],
    "correctIndex": 3,
    "explanation": "Значения в двойных кавычках в dotenv разворачивают \\n в настоящий перевод строки.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```ts\nawait Bun.write('a.txt', 'héllo');\nconsole.log((await Bun.file('a.txt').arrayBuffer()).byteLength);\n```\nЧто выводится?",
    "options": [
      "5",
      "7",
      "6",
      "Выбрасывает ошибку, потому что текст нельзя записать"
    ],
    "correctIndex": 2,
    "explanation": "Символ é — два байта в UTF-8, поэтому 'héllo' занимает 6 байтов.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```ts\nawait Bun.write('arr.json', '[1,2,3]');\nconsole.log(await Bun.file('arr.json').json());\n```\nЧто выводится?",
    "options": [
      "\"[1,2,3]\" (строка)",
      "1",
      "Выбрасывает ошибку, потому что json() нужны объекты",
      "[ 1, 2, 3 ] (массив)"
    ],
    "correctIndex": 3,
    "explanation": "json() разбирает JSON-массивы так же, как и объекты.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "```ts\nawait Bun.write('x.txt', 'abcdef');\nconsole.log(await Bun.file('x.txt').slice(2, 4).text());\n```\nЧто выводится?",
    "options": [
      "\"cd\"",
      "\"ab\"",
      "\"cdef\"",
      "\"\" (пустая строка)"
    ],
    "correctIndex": 0,
    "explanation": "slice(start, end) следует семантике Blob: байты 2..3 строки 'abcdef' — это 'cd'.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "```ts\nawait Bun.write('empty.txt', '');\nconsole.log(Bun.file('empty.txt').size);\n```\nЧто выводится?",
    "options": [
      "undefined",
      "0",
      "-1",
      "Выбрасывает ошибку для пустых файлов"
    ],
    "correctIndex": 1,
    "explanation": "Пустой файл сообщает размер 0.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```ts\nconst w = Bun.file('out.txt').writer();\nw.write('a');\nawait w.flush();\nw.write('b');\nw.end();\nconsole.log(await Bun.file('out.txt').text());\n```\nЧто выводится?",
    "options": [
      "\"a\" (flush завершает писателя)",
      "\"b\"",
      "\"ab\"",
      "Выбрасывает ошибку, потому что flush закрыл файл"
    ],
    "correctIndex": 2,
    "explanation": "flush отправляет 'a', не завершая писателя, затем 'b' дописывается и получается 'ab'.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 746,
    "type": "practical",
    "question": "```ts\nconsole.log(Bun.file('page.html', { type: 'text/html' }).type);\n```\nЧто выводится?",
    "options": [
      "\"text/html;charset=utf-8\" всегда",
      "\"application/octet-stream\"",
      "undefined",
      "\"text/html\""
    ],
    "correctIndex": 3,
    "explanation": "Явно заданная опция типа используется дословно как тип BunFile.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```ts\nawait Bun.write('n.bin', new Uint8Array([104, 105]));\nconsole.log(await Bun.file('n.bin').text());\n```\nЧто выводится?",
    "options": [
      "\"hi\"",
      "undefined",
      "Выбрасывает ошибку: бинарное не может быть текстом",
      "\"104,105\""
    ],
    "correctIndex": 0,
    "explanation": "Байты 104 и 105 декодируются как ASCII 'h' и 'i'.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "```ts\nawait Bun.write('bad.json', 'not json');\ntry { await Bun.file('bad.json').json(); console.log('ok'); }\ncatch { console.log('threw'); }\n```\nЧто выводится?",
    "options": [
      "ok",
      "threw",
      "not json",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Некорректный JSON заставляет json() отклониться, что и сообщает catch.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 749,
    "type": "practical",
    "question": "```ts\nconst n = await Bun.write('five.txt', 'hello');\nconsole.log(n);\n```\nЧто выводится?",
    "options": [
      "true",
      "\"hello\"",
      "5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write разрешается числом записанных байтов.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "```ts\nconsole.log(Bun.file('pic.png').type);\n```\nДля пути .png что выводится?",
    "options": [
      "\"application/octet-stream\"",
      "\"text/png\"",
      "undefined",
      "\"image/png\""
    ],
    "correctIndex": 3,
    "explanation": "Bun угадывает MIME-тип по расширению .png.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "```ts\nconst r = Bun.spawnSync(['echo', 'hi']);\nconsole.log(r.stdout.toString().trim(), r.exitCode);\n```\nЧто выводится?",
    "options": [
      "undefined 0",
      "hi undefined",
      "hi 0",
      "Выбрасывает ошибку: у spawnSync нет stdout"
    ],
    "correctIndex": 2,
    "explanation": "spawnSync возвращает stdout как Buffer вместе с exitCode 0.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```ts\nconst out = await $`pwd`.cwd(import.meta.dir).text();\nconsole.log(out.trim() === import.meta.dir);\n```\nЧто выводится?",
    "options": [
      "false",
      "undefined",
      "Выбрасывает ошибку: cwd только для spawn",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Цепочный .cwd() запускает pwd внутри каталога модуля.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "```js\nconst p = Bun.spawn(['echo', 'hi']);\nconsole.log(typeof p.pid);\n```\nЧто выводится для успешно запущенного процесса?",
    "options": [
      "\"number\"",
      "\"string\"",
      "\"undefined\"",
      "\"bigint\""
    ],
    "correctIndex": 0,
    "explanation": "Запущенные процессы сразу отдают числовой pid.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "```ts\nconst out = await $`echo ${4 + 2}`.text();\nconsole.log(out.trim());\n```\nЧто выводится?",
    "options": [
      "\"4 + 2\"",
      "6",
      "undefined",
      "Выбрасывает ошибку на интерполяции чисел"
    ],
    "correctIndex": 1,
    "explanation": "Интерполированные числа приводятся к строкам и экранируются в команду.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "```ts\nconst out = await $`echo ${['a', 'b']}`.text();\nconsole.log(out.trim());\n```\nЧто выводится?",
    "options": [
      "[a,b]",
      "\"a\"",
      "a b",
      "Выбрасывает ошибку: массивы не могут интерполироваться"
    ],
    "correctIndex": 2,
    "explanation": "Массивы интерполируются как экранированные аргументы, соединённые пробелами.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "```ts\nconst out = await $`echo ${\"$HOME\"}`.text();\nconsole.log(out.trim());\n```\nЧто выводится?",
    "options": [
      "Домашний каталог пользователя",
      "undefined",
      "(пустая строка)",
      "$HOME"
    ],
    "correctIndex": 3,
    "explanation": "Интерполяция экранируется/закавычивается, поэтому эхом выводится буквальный текст $HOME.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```ts\nconst p = Bun.spawn(['cat'], { stdin: 'pipe', stdout: 'pipe' });\np.stdin.write('hi');\np.stdin.end();\nconsole.log(await new Response(p.stdout).text());\n```\nЧто выводится?",
    "options": [
      "hi",
      "\"\" (ничего, cat не получил stdin)",
      "Выбрасывает ошибку: stdin не записываем",
      "hi\\n только если эхо"
    ],
    "correctIndex": 0,
    "explanation": "Запись в pipe stdin дочернего процесса и его завершение заставляют cat вывести 'hi'.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 758,
    "type": "practical",
    "question": "```ts\nconst r = await $`printf x`.bytes();\nconsole.log(r.length);\n```\nЧто выводится?",
    "options": [
      "2",
      "1",
      "undefined",
      "Выбрасывает ошибку: bytes() только для Response"
    ],
    "correctIndex": 1,
    "explanation": "ShellPromise.bytes() разрешается байтами stdout; 'x' — один байт.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "```ts\nconst r = await $`false`.quiet().nothrow();\nconsole.log(r.exitCode);\n```\nЧто выводится?",
    "options": [
      "0",
      "undefined",
      "1",
      "Выбрасывает ошибку, несмотря на .nothrow()"
    ],
    "correctIndex": 2,
    "explanation": "Команда false завершается с кодом 1, а nothrow возвращает результат вместо ошибки.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "```ts\ntry { await $`exit 3`; console.log('ok'); } catch (e: any) { console.log(e.exitCode); }\n```\nЧто выводится?",
    "options": [
      "ok",
      "undefined",
      "1",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Без nothrow ненулевой выход выбрасывает ShellError с exitCode 3.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "```ts\n// w.ts\nself.onmessage = (e) => { const d = e.data as Date; self.postMessage(d.getTime()); };\n// main\nconst w = new Worker('./w.ts', { type: 'module' });\nw.onmessage = (e) => console.log(e.data);\nw.postMessage(new Date(0));\n```\nЧто выводится?",
    "options": [
      "undefined",
      "Объект Date",
      "0",
      "Thu Jan 01 1970..."
    ],
    "correctIndex": 2,
    "explanation": "Структурированное клонирование сохраняет Date на стороне воркера; getTime() отвечает 0.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "```ts\nconst rs = new ReadableStream({\n  start(c) { c.enqueue(new TextEncoder().encode('a')); c.enqueue(new TextEncoder().encode('b')); c.close(); }\n});\nconsole.log(await new Response(rs).text());\n```\nЧто выводится?",
    "options": [
      "Только \"a\"",
      "Выбрасывает ошибку: Response нужна строка",
      "undefined",
      "\"ab\""
    ],
    "correctIndex": 3,
    "explanation": "Response потребляет чанки потока по порядку и даёт 'ab'.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 763,
    "type": "practical",
    "question": "```ts\nconst chunks: string[] = [];\nconst ws = new WritableStream({ write(chunk) { chunks.push(chunk); } });\nconst writer = ws.getWriter();\nawait writer.write('x');\nawait writer.close();\nconsole.log(chunks.join(''));\n```\nЧто выводится?",
    "options": [
      "\"x\"",
      "\"\" (close отбрасывает записи)",
      "undefined",
      "Выбрасывает ошибку: WritableStream только для браузера"
    ],
    "correctIndex": 0,
    "explanation": "Писатель доставляет 'x' в приёмник до закрытия.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 764,
    "type": "practical",
    "question": "```ts\nconst ts = new TransformStream({ transform(chunk, c) { c.enqueue(String(chunk).toUpperCase()); } });\nconst out = new Response(new Blob(['ab']).stream().pipeThrough(ts));\nconsole.log(await out.text());\n```\nЧто выводится?",
    "options": [
      "\"ab\" без изменений",
      "\"AB\"",
      "Выбрасывает ошибку: pipeThrough нужен ридер",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Преобразование переводит каждый чанк в верхний регистр до того, как он достигнет ответа.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "```ts\nconst reader = new Blob(['hé']).stream().getReader();\nlet total = 0;\nfor (;;) { const { done, value } = await reader.read(); if (done) break; total += value.byteLength; }\nconsole.log(total);\n```\nЧто выводится?",
    "options": [
      "2",
      "5",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Символ é — два байта UTF-8, поэтому поток блоба несёт всего 3 байта.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "```ts\nconst rs = new ReadableStream({ start(c) { c.enqueue(1); } });\nconst reader = rs.getReader();\nawait reader.cancel();\nconsole.log((await reader.read()).done);\n```\nЧто выводится?",
    "options": [
      "false",
      "Выбрасывает ошибку: нельзя читать после cancel",
      "undefined",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "После cancel() дальнейшие чтения разрешаются с done: true.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```ts\n// module worker\nimport { helper } from './helper.ts';\nself.onmessage = () => self.postMessage(helper());\nconsole.log('worker with type module loaded');\n```\nВоркер, созданный с { type: 'module' },:",
    "options": [
      "Запускается — импорты внутри модульного воркера разрешаются",
      "Завершается ошибкой: воркеры не могут импортировать",
      "Запускается только в браузерах",
      "Выбрасывает ошибку, потому что type:'module' недопустим"
    ],
    "correctIndex": 0,
    "explanation": "Модульные воркеры поддерживают импорты ESM так же, как граф модулей главной стороны.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 768,
    "type": "practical",
    "question": "```ts\nconst w = new Worker('./w.ts');\nw.terminate();\nw.terminate();\nconsole.log('ok');\n```\nЧто выводится?",
    "options": [
      "Выбрасывает ошибку на втором terminate",
      "ok",
      "undefined",
      "Зависает в ожидании воркера"
    ],
    "correctIndex": 1,
    "explanation": "terminate() идемпотентен; вызов дважды безвреден.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "```ts\nlet total = 0;\nfor await (const chunk of new Blob(['ab', 'cde']).stream()) total += chunk.byteLength;\nconsole.log(total);\n```\nЧто выводится?",
    "options": [
      "2",
      "3",
      "5",
      "Выбрасывает ошибку: потокам Blob нужен ридер"
    ],
    "correctIndex": 2,
    "explanation": "Итерация по потоку блоба суммирует 2 + 3 = 5 байтов.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "```ts\nconst s = new Blob(['hi']).stream();\nconst r1 = s.getReader();\nr1.releaseLock();\nconst r2 = s.getReader();\nconsole.log(typeof r2.read);\n```\nЧто выводится?",
    "options": [
      "Выбрасывает ошибку: поток можно заблокировать только один раз за всё время",
      "\"undefined\"",
      "\"object\"",
      "\"function\""
    ],
    "correctIndex": 3,
    "explanation": "После releaseLock поток может снова заблокировать новый ридер.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 771,
    "type": "practical",
    "question": "```\n$ bun install --dry-run\n```\nВ свежем клоне с lock-файлом после этого:",
    "options": [
      "node_modules полностью установлен",
      "Lock-файл был удалён",
      "node_modules по-прежнему отсутствует; был напечатан только план",
      "Запустились скрипты жизненного цикла"
    ],
    "correctIndex": 2,
    "explanation": "Пробный запуск ничего на диске не меняет.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "```json\n{ \"dependencies\": { \"left-pad\": \"1.3.0\" } }\n```\nПосле `bun add left-pad@1.3.0` в package.json left-pad записывается как:",
    "options": [
      "Ровно \"1.3.0\", если не передан --exact",
      "\"latest\"",
      "URL tarball",
      "Диапазон, разрешённый из 1.3.0 (по умолчанию диапазон с кареткой)"
    ],
    "correctIndex": 3,
    "explanation": "Обычный add сохраняет диапазон с кареткой; чтобы закрепить голую версию, нужен --exact.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 773,
    "type": "practical",
    "question": "```\n$ bun add ./vendor.tgz\n```\nПосле этого импорт поставленного пакета из node_modules:",
    "options": [
      "Работает, как любая установленная зависимость",
      "Завершается ошибкой: tarball-ы нужно распаковывать вручную",
      "Работает только внутри bun:test",
      "Требует перезапуска оболочки"
    ],
    "correctIndex": 0,
    "explanation": "Установки tarball-ов попадают в node_modules с обычным разрешением.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 774,
    "type": "practical",
    "question": "```\n$ bun pm cache rm\n$ bun install\n```\nПоследующая установка:",
    "options": [
      "Завершается ошибкой, потому что кэш обязателен",
      "Скачивает пакеты заново в свежий кэш",
      "Переиспользует node_modules и пропускает скачивания",
      "Удаляет package.json"
    ],
    "correctIndex": 1,
    "explanation": "Очистка кэша заставляет скачивать заново, но установки по-прежнему успешны.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "```toml\n[install]\nstrategy = \"isolated\"\n```\nС этим bunfig.toml команда `bun install` даёт:",
    "options": [
      "Одно плоское дерево в корне",
      "node_modules вообще нет",
      "Изолированные node_modules на каждый пакет вместо одного плоского поднятого дерева",
      "Только каталог изолированного lock-файла"
    ],
    "correctIndex": 2,
    "explanation": "Изолированная стратегия зеркалит покомпонентную компоновку pnpm.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 776,
    "type": "practical",
    "question": "```\n$ bun install --ignore-scripts\n```\nДля зависимости с скриптом postinstall этот скрипт:",
    "options": [
      "Запускается, но его вывод скрыт",
      "Запускается дважды ради надёжности",
      "Блокирует установку ошибкой",
      "Не выполняется во время этой установки"
    ],
    "correctIndex": 3,
    "explanation": "ignore-scripts пропускает скрипты жизненного цикла — полезно, когда им не доверяют или они не нужны.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 777,
    "type": "practical",
    "question": "```\n$ NODE_ENV=production bun install\n```\ndevDependencies, такие как vitest:",
    "options": [
      "Пропускаются, как при --production",
      "Всё равно устанавливаются",
      "Устанавливаются, но не линкуется",
      "Повышаются до dependencies"
    ],
    "correctIndex": 0,
    "explanation": "Продакшн-установки пропускают devDependencies даже без явного флага.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 778,
    "type": "practical",
    "question": "```\n# in packages/a of a monorepo\n$ bun install\n```\nЧто устанавливается?",
    "options": [
      "Только зависимости packages/a, с отдельной блокировкой",
      "Полный набор зависимостей корневого workspace по корневому lock-файлу",
      "Ничего: вне корня это ошибка",
      "Только продакшн-зависимости"
    ],
    "correctIndex": 1,
    "explanation": "Установки из подкаталогов делегируются корню workspace.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 779,
    "type": "practical",
    "question": "```\n$ bun add --exact lodash\n```\nВ package.json lodash записывается как:",
    "options": [
      "Диапазон \"^4.x\"",
      "\"latest\"",
      "Точная разрешённая версия без каретки",
      "\"*\""
    ],
    "correctIndex": 2,
    "explanation": "--exact закрепляет голую строку версии вместо диапазона с кареткой.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 780,
    "type": "practical",
    "question": "```\n$ bun link ../shared-lib\n```\nВ другом проекте последующий `bun link shared-lib` делает импорты shared-lib такими, что они:",
    "options": [
      "Копируют код в node_modules",
      "Скачиваются из реестра",
      "Завершаются ошибкой, если не опубликованы",
      "Разрешаются в файлы связанного каталога"
    ],
    "correctIndex": 3,
    "explanation": "Линковка подключает локальный каталог к разрешению по имени пакета.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 781,
    "type": "practical",
    "question": "```ts\nconst r = await Bun.build({ entrypoints: ['./a.ts'], outdir: './out' });\nconsole.log(r.success, r.outputs[0].path.endsWith('.js'));\n```\nПри допустимом a.ts что выводится?",
    "options": [
      "false true",
      "true undefined",
      "true true",
      "Выбрасывает ошибку: у outputs нет path"
    ],
    "correctIndex": 2,
    "explanation": "Успешная сборка сообщает success и путь выходного файла .js.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```ts\nconst r = await Bun.build({ entrypoints: ['./i.ts'], outdir: './out', entryNaming: '[name].bundle.js' });\n```\nТочка входа i.ts излучается в:",
    "options": [
      "out/i.js (entryNaming игнорируется)",
      "out/[name].bundle.js буквально",
      "Выдаёт ошибку: квадратные скобки нужно экранировать",
      "out/i.bundle.js"
    ],
    "correctIndex": 3,
    "explanation": "Токен [name] разворачивается в базовое имя точки входа без расширения.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```html\n<script type=\"module\" src=\"./app.ts\"></script>\n```\nПри Bun.build({ entrypoints: ['./index.html'], outdir: './out' }) вывод:",
    "options": [
      "Содержит собранный JS с переписанным тегом script",
      "HTML копируется дословно, app.ts игнорируется",
      "Выдаёт ошибку, потому что HTML-точки входа не поддерживаются",
      "Только JSON-манифест"
    ],
    "correctIndex": 0,
    "explanation": "HTML-точки входа собирают связанные активы и излучают переписанный HTML.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 784,
    "type": "practical",
    "question": "```ts\nawait Bun.build({ entrypoints: ['./a.ts', './b.ts'], outdir: './out', splitting: false });\n```\nИ a.ts, и b.ts импортируют shared.ts; вывод:",
    "options": [
      "Излучает один общий чанк, который импортируют оба",
      "Дублирует код shared.ts в оба — и в a.js, и в b.js",
      "Выбрасывает shared.ts из второго бандла",
      "Завершается ошибкой: для двух точек входа нужен splitting"
    ],
    "correctIndex": 1,
    "explanation": "Неразделённые сборки делают каждую точку входа самодостаточной.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 785,
    "type": "practical",
    "question": "```ts\nconst r = await Bun.build({ entrypoints: ['./i.ts'], outdir: './out', packages: 'external' });\n```\ni.ts импортирует 'lodash'; бандл:",
    "options": [
      "Инлайнит весь lodash в бандл",
      "Выдаёт ошибку, потому что lodash не перечислен",
      "Оставляет `import ... from 'lodash'` как импорт времени выполнения",
      "Скачивает lodash во время сборки"
    ],
    "correctIndex": 2,
    "explanation": "packages:'external' оставляет внешними все импорты пакетов.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "```ts\nawait Bun.build({ entrypoints: ['./i.ts'], outdir: './out', define: { 'process.env.DEBUG': 'false' }, minify: true });\n```\nКод `if (process.env.DEBUG) { expensive() }` в бандле:",
    "options": [
      "Запускает expensive(), потому что define работает только во время выполнения",
      "Выбрасывает ReferenceError для DEBUG",
      "Сохраняет ветку, но печатает предупреждение",
      "Удаляет мёртвую ветку в минификаторе"
    ],
    "correctIndex": 3,
    "explanation": "define подставляет false, а минификатор свёрткой убирает мёртвую ветку.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 787,
    "type": "practical",
    "question": "```ts\nimport cfg from './cfg.json';\nconsole.log(cfg.n);\n```\nВ сборке с загрузчиком json по умолчанию, при cfg.json = {\"n\": 5}, выводится:",
    "options": [
      "5",
      "\"{\\\"n\\\": 5}\" (сырой текст)",
      "undefined",
      "Выбрасывает ошибку: JSON нужен плагин"
    ],
    "correctIndex": 0,
    "explanation": "Загрузчик json по умолчанию разбирает файл в объект.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "```ts\nawait Bun.build({ entrypoints: ['./i.ts'], outdir: './out', target: 'browser' });\n```\ni.ts импортирует пакет с условиями exports browser и node; бандл использует:",
    "options": [
      "Условие bun",
      "Условие browser",
      "Всегда условие node",
      "Оба, продублировав"
    ],
    "correctIndex": 1,
    "explanation": "Браузерная цель разрешает условие exports browser.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 789,
    "type": "practical",
    "question": "```ts\nconst r = await Bun.build({ entrypoints: ['./i.ts'], root: './src', outdir: './out', naming: '[dir]/[name]-[hash].[ext]' });\n```\nДля src/pages/home.ts путь вывода содержит:",
    "options": [
      "home.js без каталога",
      "src/pages/home.js буквально",
      "pages/home-<hash>.js (токен dir сохранён)",
      "Выдаёт ошибку: [dir] нужен splitting"
    ],
    "correctIndex": 2,
    "explanation": "Токен [dir] зеркалит путь относительно корня.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "```ts\nawait Bun.build({ entrypoints: ['./i.ts'], outdir: './out', loader: { '.md': 'text' } });\n```\ni.ts: `import md from './note.md'`, при note.md = '# Hi' — значение md:",
    "options": [
      "Объект, разобранный из markdown",
      "Строка с путём файла",
      "undefined",
      "Строка \"# Hi\""
    ],
    "correctIndex": 3,
    "explanation": "Текстовый загрузчик превращает содержимое файла в строковую привязку.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 791,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'ts' });\nconsole.log(tr.transformSync('export interface U { a: number } const x = 1;').code.includes('interface'));\n```\nЧто выводится?",
    "options": [
      "true",
      "Выбрасывает ошибку на интерфейсах",
      "false",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Интерфейсы стираются из преобразованного кода.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'jsx' });\nconst { code } = tr.transformSync('const el = <>hi</>;');\nconsole.log(code.includes('Fragment'));\n```\nЧто выводится?",
    "options": [
      "false",
      "Выбрасывает ошибку: фрагментам нужен React 18",
      "undefined",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Фрагменты при автоматическом рантайме компилируются в вызовы jsx с Fragment.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 793,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'ts' });\nconsole.log(tr.scanImports(\"import a from './a'; import b from 'react';\"));\n```\nЧто выводится?",
    "options": [
      "[ './a', 'react' ]",
      "[ 'a', 'b' ]",
      "[] (пусто)",
      "Выбрасывает ошибку: scanImports нужен путь к файлу"
    ],
    "correctIndex": 0,
    "explanation": "scanImports перечисляет спецификаторы модулей в порядке исходника.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'ts' });\nconsole.log(tr.transformSync('enum E { A }').code.includes('E'));\n```\nЧто выводится?",
    "options": [
      "false",
      "true",
      "Выбрасывает ошибку на перечислениях",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Перечисления генерируют код времени выполнения, упоминающий E.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'tsx', jsx: { runtime: 'automatic', importSource: 'react' } });\nconsole.log(tr.transformSync('<span>x</span>').code.includes('jsx'));\n```\nЧто выводится?",
    "options": [
      "false",
      "React.createElement",
      "true",
      "Выбрасывает ошибку: автоматическому рантайму нужна классика"
    ],
    "correctIndex": 2,
    "explanation": "Автоматический рантайм излучает вызовы jsx().",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 796,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'js' });\nconsole.log(tr.transformSync('const n = 1_000;').code.includes('1_000'));\n```\nЧто выводится?",
    "options": [
      "false",
      "Выбрасывает ошибку: разделители не поддерживаются",
      "1000 как число",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Разделитель сохраняется для современных целей.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```ts\n// build-info.ts: export function answer() { return 42; }\nimport { answer } from './build-info.ts' with { type: 'macro' };\nconsole.log(answer);\n```\nПри запуске main.ts через bun run значение answer в выходном коде — это:",
    "options": [
      "Инлайненный литерал 42",
      "Функциональное значение во время выполнения",
      "Выброшенная ошибка макроса",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Вызовы макросов вычисляются во время транспиляции и инлайнят результат.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'tsx' });\nconst { code } = tr.transformSync('const el = <p>hi</p>;');\nconsole.log(code.includes('<p>'));\n```\nЧто выводится?",
    "options": [
      "true",
      "false",
      "Выбрасывает ошибку: загрузчику tsx нужны файлы",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "JSX преобразуется прочь, поэтому сырого тега не остаётся.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 799,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'ts' });\nconsole.log(tr.transformSync('type ID = string;').code.trim());\n```\nЧто выводится?",
    "options": [
      "\"type ID = string;\"",
      "undefined",
      "\"\" (пусто, код только типов стёрт)",
      "Выбрасывает ошибку на алиасах типов"
    ],
    "correctIndex": 2,
    "explanation": "Одинокий алиас типа транспиллируется в ничто.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'ts', target: 'browser' });\nconsole.log(tr.transformSync('const y = a?.b;').code.includes('?.'));\n```\nЧто выводится?",
    "options": [
      "true (никогда не понижается)",
      "Выбрасывает ошибку: цель browser не поддерживается",
      "undefined",
      "false (понижено для старых браузеров)"
    ],
    "correctIndex": 3,
    "explanation": "Браузерная цель транспиллирует необязательную цепочку в условное выражение.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```dockerfile\nFROM oven/bun:1-slim\nWORKDIR /app\nCOPY app ./app\nENTRYPOINT [\"./app\"]\n```\nЕсли ./app получен с хоста через `bun build --compile`, этот образ:",
    "options": [
      "Завершается ошибкой: в slim-образе нет бинарника bun",
      "Требует также скопировать node_modules",
      "Запускается без установки Bun внутрь",
      "Требует также скопировать дерево исходников"
    ],
    "correctIndex": 2,
    "explanation": "Скомпилированный бинарник несёт свой рантайм, поэтому slim-базы достаточно.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "```dockerfile\nCOPY package.json bun.lock ./\nRUN bun install --production\nCOPY . .\n```\nЕсли после этого скопировать только исходники (манифест не менялся), слой установки:",
    "options": [
      "Перезапускается, потому что COPY . . его затронул",
      "Завершается ошибкой из-за отсутствия bun.lock",
      "Скачивает всё заново",
      "Переиспользуется из кэша при пересборке"
    ],
    "correctIndex": 3,
    "explanation": "Порядок «сначала манифест» кэширует установки сквозь изменения кода.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "```bash\nbun build --compile --target=bun-windows-x64 ./main.ts --outfile app\n```\nНа сборочной машине под Linux полученный файл — это:",
    "options": [
      "Исполняемый файл Windows (PE), несмотря на отсутствие .exe в имени",
      "Бинарник Linux ELF",
      "Скрипт оболочки",
      "Ошибка: кросс-целям нужна форма --compile --outfile .exe"
    ],
    "correctIndex": 0,
    "explanation": "Кросс-компиляция целится в формат Windows независимо от имени выходного файла.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "```ts\nconst txt = await Bun.file('./data.txt').text();\nconsole.log(txt);\n```\nПосле `bun build --compile ./main.ts --outfile app` и копирования ТОЛЬКО app на чистую машину запуск ./app:",
    "options": [
      "Печатает содержимое файла, встроенное во время сборки",
      "Завершается ошибкой/ничего не читает для data.txt: он не был встроен",
      "Автоматически встраивает data.txt",
      "Читает data.txt по пути сборочной машины"
    ],
    "correctIndex": 1,
    "explanation": "Чтения с диска по относительным путям --compile не встраивает.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 805,
    "type": "practical",
    "question": "```ts\nimport txt from './data.txt' with { type: 'text' };\nconsole.log(txt);\n```\nСкомпилированный через `bun build --compile` и скопированный один на чистую машину, ./app:",
    "options": [
      "Завершается ошибкой точно так же, как относительное чтение",
      "Печатает путь к файлу",
      "По-прежнему печатает содержимое data.txt (встроено как текст)",
      "Печатает undefined"
    ],
    "correctIndex": 2,
    "explanation": "Текстовые импорты собираются в полезную нагрузку исполняемого файла.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "```bash\nbun build --compile --minify ./app.ts --outfile app\n./app\n```\nНа машине без Bun файл ./app:",
    "options": [
      "Завершается ошибкой: минификация требует Bun во время выполнения",
      "Печатает исходный код",
      "Требует node_modules рядом",
      "Запускает (минифицированную) программу обычным образом"
    ],
    "correctIndex": 3,
    "explanation": "Минификация — только время сборки; бинарник автономен.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```dockerfile\nFROM scratch\nCOPY app /app\nENTRYPOINT [\"/app\"]\n```\nС app из `bun build --compile` контейнер:",
    "options": [
      "Нормально работает на пустом базовом образе",
      "Завершается ошибкой: в scratch нет libc для Bun",
      "Всё равно нужен oven/bun в качестве базы",
      "Нужна оболочка для запуска"
    ],
    "correctIndex": 0,
    "explanation": "Скомпилированного исполняемого файла достаточно для базы scratch — он статически самодостаточен.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "```bash\nls -la app\n```\nПосле `bun build --compile ./tiny.ts --outfile app` для скрипта в 3 строки размер app обычно:",
    "options": [
      "Около 200 байтов, как у скрипта",
      "Десятки мегабайтов (встроенный рантайм)",
      "Ровно размер скрипта плюс 1 КБ",
      "0 байтов до первого запуска"
    ],
    "correctIndex": 1,
    "explanation": "Размер определяется ношением рантайма.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "```dockerfile\nFROM oven/bun:1\nUSER bun\nWORKDIR /app\n```\nСтрока USER:",
    "options": [
      "Создаёт пользователя bun, если его нет (иначе ошибка)",
      "Отключает разбор FROM",
      "Заставляет позднейшие команды/процессы работать от непривилегированного пользователя bun",
      "Требуется, чтобы COPY работал"
    ],
    "correctIndex": 2,
    "explanation": "Официальный образ поставляет пользователя bun; USER выбирает его ради меньших привилегий.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "```bash\nbun build --compile --target=bun-linux-x64-baseline ./main.ts --outfile app && ./app\n```\nПреимущество baseline-бинарника:",
    "options": [
      "Он быстрее на машинах с AVX2",
      "Он работает на ARM-машинах",
      "Он меньше современной цели",
      "Он работает на старых x64-процессорах без AVX2"
    ],
    "correctIndex": 3,
    "explanation": "Baseline избегает новых наборов инструкций ради совместимости с более широким железом.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```ts\nconst server = Bun.serve({ port: 3000, fetch: () => new Response('x') });\nconsole.log(server.port);\n```\nЧто выводится?",
    "options": [
      "undefined",
      "\"3000\" (строка)",
      "3000",
      "Выбрасывает ошибку: port только для записи"
    ],
    "correctIndex": 2,
    "explanation": "server.port отражает заданный/фактический порт прослушивания числом.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "```ts\nBun.serve({\n  fetch(req, server) {\n    server.timeout(req, 0);\n    return new Response('slow');\n  }\n});\n```\nЭффект server.timeout(req, 0):",
    "options": [
      "Весь сервер теряет тайм-аут",
      "Запрос сразу отменяется",
      "Ставит дедлайн обработчику в 0 секунд",
      "Этот запрос освобождается от idle-тайм-аута"
    ],
    "correctIndex": 3,
    "explanation": "Нулевое значение на запрос отключает idle-тайм-аут для потоковых обработчиков.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 813,
    "type": "practical",
    "question": "```ts\nconst server = Bun.serve({ fetch: () => new Response('x') });\nserver.unref();\nconsole.log('main done');\n```\nЕсли больше ничто не держит цикл живым, процесс:",
    "options": [
      "Завершается после печати, несмотря на слушающий сервер",
      "Вечно висит, обслуживая",
      "Падает с ошибкой unref",
      "Автоматически перезапускает сервер"
    ],
    "correctIndex": 0,
    "explanation": "unref снимает удерживаемый сервером «keep-alive» с цикла событий.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "```ts\nconst server = Bun.serve({ unix: '/tmp/app.sock', fetch: () => new Response('x') });\n```\nКлиенты достигают этот сервер,:",
    "options": [
      "http://localhost:3000",
      "Подключаясь к Unix-сокету /tmp/app.sock",
      "http://localhost:80",
      "По пути файла как хосту URL"
    ],
    "correctIndex": 1,
    "explanation": "Опция unix привязывает файл сокета вместо TCP-порта.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "```ts\nBun.serve({\n  error(e) { return new Response('boom', { status: 500 }); },\n  fetch() { throw new Error('kaput'); }\n});\n```\nЗапрос получает:",
    "options": [
      "Необработанную страницу краша",
      "200 пустой",
      "500 с телом 'boom'",
      "Висит до idle-тайм-аута"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик ошибок превращает бросок в ответ 500.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "```ts\nconst n = server.closeIdleConnections();\nconsole.log(n >= 0);\n```\nПосле закрытия простаивающих keep-alive выводится:",
    "options": [
      "false",
      "undefined",
      "Выбрасывает ошибку: методу нужен обратный вызов",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "closeIdleConnections возвращает количество, а оно >= 0.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 817,
    "type": "practical",
    "question": "```ts\nBun.serve({ fetch(req) { return new Response(req.headers.get('x-test') ?? 'none'); } });\n```\nЗапрос с заголовком `x-test: 42` получает тело:",
    "options": [
      "42",
      "none",
      "Выбрасывает ошибку: заголовкам нужен req.headers()",
      "42 как JSON"
    ],
    "correctIndex": 0,
    "explanation": "Заголовки читаются без учёта регистра через req.headers.get.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "```ts\nreturn Response.redirect('/login');\n```\nСтатус этого ответа:",
    "options": [
      "Всегда 301",
      "302 по умолчанию",
      "307 с сохранением тела",
      "200"
    ],
    "correctIndex": 1,
    "explanation": "Response.redirect по умолчанию даёт 302 Found.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "```ts\nreturn Response.json(null);\n```\nОтправляемое тело:",
    "options": [
      "\"\" (пустое)",
      "undefined",
      "null",
      "Выбрасывает ошибку на null"
    ],
    "correctIndex": 2,
    "explanation": "json(null) сериализуется в JSON-текст null.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "```ts\nconst server = Bun.serve({ fetch: () => new Response('x') });\nawait server.stop();\nawait fetch(`http://localhost:${server.port}/`);\n```\nFetch после stop():",
    "options": [
      "Возвращает 'x' из кэшированного сокета",
      "Висит вечно",
      "Возвращает 404",
      "Отклоняется (connection refused)"
    ],
    "correctIndex": 3,
    "explanation": "Остановленный сервер не принимает новые соединения.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 821,
    "type": "practical",
    "question": "```ts\nBun.serve({ routes: { '/users/:id': req => new Response(req.params.id) },\n  fetch: () => new Response('fallback', { status: 404 }) });\n```\nGET /USERS/42 возвращает:",
    "options": [
      "42",
      "Выбрасывает ошибку на путях в верхнем регистре",
      "404 'fallback' (промах по регистру)",
      "301 на /users/42"
    ],
    "correctIndex": 2,
    "explanation": "Пути чувствительны к регистру, поэтому маршрут не совпадает.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```ts\nroutes: { '/search': req => new Response(new URL(req.url).searchParams.get('q') ?? 'none') }\n```\nGET /search?q=bun+test возвращает тело:",
    "options": [
      "bun+test буквально",
      "none",
      "404 из-за запроса",
      "bun test"
    ],
    "correctIndex": 3,
    "explanation": "Маршрут совпадает по пути; '+' при декодировании запроса становится пробелом.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "```ts\nroutes: { '/items/:id.json': req => new Response(req.params.id) }\n```\nGET /items/42.json возвращает:",
    "options": [
      "42",
      "42.json",
      "items",
      "404: параметры не могут предшествовать суффиксам"
    ],
    "correctIndex": 0,
    "explanation": "Захват :id останавливается перед буквальным суффиксом .json.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "```ts\nroutes: { '/greet/:name': req => new Response(req.params.name) }\n```\nGET /greet/Jane%20Doe возвращает:",
    "options": [
      "Jane%20Doe",
      "Jane Doe",
      "Jane+Doe",
      "Выбрасывает ошибку на закодированном входе"
    ],
    "correctIndex": 1,
    "explanation": "Параметры percent-декодируются для обработчика.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```ts\nroutes: { '/files/:name': req => new Response(req.params.name) }\n```\nGET /files/a%2Fb возвращает параметр name:",
    "options": [
      "a%2Fb",
      "a",
      "a/b",
      "404 на закодированных слэшах"
    ],
    "correctIndex": 2,
    "explanation": "Декодирование %2F даёт слэш внутри значения параметра.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "```ts\nroutes: { '/a': new Response('A'), '/a/b': new Response('AB') }\n```\nGET /a?x=1 возвращает:",
    "options": [
      "404 fallback",
      "A?x=1",
      "Выбрасывает ошибку на строках запроса",
      "A (запрос игнорируется при сопоставлении)"
    ],
    "correctIndex": 3,
    "explanation": "Статический маршрут совпадает только по pathname.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 827,
    "type": "practical",
    "question": "```ts\nroutes: { '/static/*': req => new Response(req.path) }\n```\nGET /static/css/app.css возвращает тело:",
    "options": [
      "/static/css/app.css",
      "css/app.css",
      "static",
      "404: подстановка односегментная"
    ],
    "correctIndex": 0,
    "explanation": "req.path — это полный pathname запроса.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```ts\nroutes: { '/static/*': { dir: './public' } }\n```\nGET /static/../secret.txt возвращает:",
    "options": [
      "Содержимое ../secret.txt",
      "404 (неканонические сегменты .. отклоняются)",
      "301 на /secret.txt",
      "Отдаёт ./public/secret.txt"
    ],
    "correctIndex": 1,
    "explanation": "Маршруты каталогов один раз percent-декодируют и отклоняют с 404 пути с сегментами . или .., поэтому обход не может выйти из отдаваемого каталога.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 829,
    "type": "practical",
    "question": "```ts\nroutes: { '/t': { GET: () => new Response('get') } }, fetch: () => new Response('fb')\n```\nPOST /t возвращает:",
    "options": [
      "get",
      "405 автоматически от Bun",
      "fb (нет обработчика POST, уходит в запасной)",
      "Выбрасывает ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Карты методов без нужного глагола откатываются к fetch.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "```ts\nconst u = new URL(req.url);\nu.searchParams.get('tag');\n```\nДля GET /x?tag=a&tag=b значение get('tag') — это:",
    "options": [
      "\"b\" (последнее значение)",
      "\"a,b\"",
      "[\"a\", \"b\"]",
      "\"a\" (первое значение)"
    ],
    "correctIndex": 3,
    "explanation": "URLSearchParams.get возвращает первое совпадающее значение.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "```ts\nconst n = ws.send('hello');\nconsole.log(n);\n```\nНа здоровом открытом сокете n — это:",
    "options": [
      "-1",
      "true",
      "5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "send возвращает число байтов поставленного в очередь сообщения 'hello'.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "```ts\nwebsocket: { open(ws) { ws.terminate(); } }\n```\nКлиент наблюдает:",
    "options": [
      "Нормальное закрытие 1000 'bye'",
      "Ничего: terminate на сервере — пустая операция",
      "Кадр закрытия 1011",
      "Соединение рвётся без аккуратного закрытия 1000 (анормально/1006)"
    ],
    "correctIndex": 3,
    "explanation": "terminate() пропускает рукопожатие закрытия, поэтому браузеры сообщают об анормальном закрытии.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 833,
    "type": "practical",
    "question": "```ts\nfetch(req, server) { server.upgrade(req, { headers: { 'X-Room': '42' } }); }\n```\nОтвет рукопожатия клиенту включает:",
    "options": [
      "Заголовок x-room: 42",
      "Пользовательских заголовков при upgrade быть не может",
      "Вместо этого 302-перенаправление",
      "Выбрасывает ошибку: upgrade принимает только data"
    ],
    "correctIndex": 0,
    "explanation": "Заголовки upgrade прикрепляются к ответу 101 Switching Protocols.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 834,
    "type": "practical",
    "question": "```ts\nwebsocket: { message(ws, msg) { ws.pause(); console.log(ws.isPaused); ws.resume(); } }\n```\nЖурнал печатает:",
    "options": [
      "false",
      "true",
      "Выбрасывает ошибку: pause только для клиента",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Между pause() и resume() значение isPaused равно true.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "```ts\nconst socket = new WebSocket('ws://localhost:3000', { headers: { Authorization: 'Bearer t' } });\n```\nВ Bun этот клиент:",
    "options": [
      "Выбрасывает ошибку: браузеры всюду запрещают пользовательские заголовки",
      "Молча игнорирует заголовки",
      "Отправляет заголовок Authorization в запросе upgrade",
      "Вместо этого отправляет его первым сообщением"
    ],
    "correctIndex": 2,
    "explanation": "Клиент Bun принимает опцию headers, которой нет в браузерах.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```ts\nwebsocket: { close(ws, code, reason) { console.log(code, reason); } }\n// client: socket.close(4001, 'going away')\n```\nСервер журналирует:",
    "options": [
      "1000 (пусто)",
      "1006 (пользовательские коды срезаны)",
      "Никогда не срабатывает при закрытиях клиента",
      "4001 going away"
    ],
    "correctIndex": 3,
    "explanation": "close(code, reason) доставляет в обработчик закрытия именно эти значения.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "```ts\nws.cork(() => { ws.send('a'); ws.send('b'); });\n```\nКлиент получает:",
    "options": [
      "Оба сообщения 'a' и 'b', сброшенные после обратного вызова",
      "Только 'b' (побеждает последняя запись)",
      "Ничего до ручного следующего такта",
      "Одно слитое текстовое сообщение 'ab'"
    ],
    "correctIndex": 0,
    "explanation": "Corking группирует нижележащие записи; каждая отправка по-прежнему отдельное сообщение.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 838,
    "type": "practical",
    "question": "```ts\nwebsocket: { maxPayloadLength: 1024 }\n// client sends a 2048-byte message\n```\nСервер:",
    "options": [
      "Обрезает его до 1024 байтов",
      "Закрывает этот сокет с кодом 1009",
      "Доставляет его двумя сообщениями",
      "Выбрасывает ошибку только в обработчике message"
    ],
    "correctIndex": 1,
    "explanation": "Сообщения длиннее maxPayloadLength (по умолчанию 16 МБ) закрываются с 1009.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 839,
    "type": "practical",
    "question": "```ts\nconsole.log(ws.send(''));\n```\nОтправка пустой полезной нагрузки возвращает:",
    "options": [
      "-1",
      "false",
      "0",
      "Выбрасывает ошибку на пустых отправках"
    ],
    "correctIndex": 2,
    "explanation": "Пустые отправки успешны, но сообщают 0 байтов.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "```ts\n// client\nsocket.ping();\n// server websocket: { ping(ws, data) { console.log('ping', data.length); } }\n```\nСервер журналирует:",
    "options": [
      "pong 0",
      "Выбрасывает ошибку: клиенты не могут пинговать",
      "Ничего: ping только серверный",
      "ping 0"
    ],
    "correctIndex": 3,
    "explanation": "Клиенты Bun могут пинговать, и серверный обработчик ping срабатывает с (пустой) полезной нагрузкой.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```ts\nconst db = new Database(':memory:');\ndb.run('CREATE TABLE t(id INTEGER PRIMARY KEY, name TEXT)');\ndb.query('INSERT INTO t(name) VALUES (?)').run('Ada');\nconsole.log(db.query('SELECT name FROM t').get());\n```\nЧто выводится?",
    "options": [
      "[ 'Ada' ]",
      "undefined",
      "{ name: 'Ada' }",
      "Выбрасывает ошибку: get нужны параметры"
    ],
    "correctIndex": 2,
    "explanation": "get() возвращает первую строку объектом.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "```ts\nconsole.log(db.query('SELECT COUNT(*) AS n FROM t').get());\n```\nПри 3 строках в t что выводится?",
    "options": [
      "3",
      "{ count: 3 }",
      "undefined",
      "{ n: 3 }"
    ],
    "correctIndex": 3,
    "explanation": "Алиас n формирует возвращаемый объект.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```ts\nconst r = db.query('UPDATE t SET name=? WHERE id=?').run('x', 999);\nconsole.log(r.changes);\n```\nКогда строки с id 999 нет, changes равно:",
    "options": [
      "0",
      "1",
      "undefined",
      "Выбрасывает ошибку на обновлениях с нулевыми строками"
    ],
    "correctIndex": 0,
    "explanation": "run() сообщает, сколько строк изменилось: здесь ноль.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 844,
    "type": "practical",
    "question": "```ts\nconsole.log(db.query('SELECT 1 AS one WHERE 0').get());\n```\nЧто выводится?",
    "options": [
      "undefined",
      "null",
      "{ one: 1 }",
      "Выбрасывает ошибку"
    ],
    "correctIndex": 1,
    "explanation": "get() возвращает null, когда в результате нет строк.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 845,
    "type": "practical",
    "question": "```ts\nconst a = new Database(':memory:');\na.exec('CREATE TABLE t(x)');\nconst b = new Database(':memory:');\nconsole.log(b.query('SELECT * FROM t').all());\n```\nЧто происходит?",
    "options": [
      "Возвращает строки a",
      "Возвращает []",
      "Выбрасывает ошибку: в b нет такой таблицы",
      "Возвращает undefined"
    ],
    "correctIndex": 2,
    "explanation": "Каждая база :memory: — отдельная пустая база данных.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 846,
    "type": "practical",
    "question": "```ts\nconst db = new Database('app.db');\ndb.exec('PRAGMA journal_mode=WAL');\nconsole.log(db.query('PRAGMA journal_mode').get());\n```\nЧто выводится?",
    "options": [
      "{ journal_mode: 'delete' }",
      "undefined",
      "Выбрасывает ошибку: WAL нужен файл (он работает с файлами)",
      "{ journal_mode: 'wal' }"
    ],
    "correctIndex": 3,
    "explanation": "В базе на файле режим WAL вступает в силу, и прагма сообщает 'wal'.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 847,
    "type": "practical",
    "question": "```ts\nconst ins = db.query('INSERT INTO b(data) VALUES (?)');\nins.run(new Uint8Array([1, 2, 3]));\nconsole.log(db.query('SELECT data FROM b').get().data);\n```\nЧто выводится?",
    "options": [
      "Uint8Array(3) [ 1, 2, 3 ]",
      "\"\\x01\\x02\\x03\" строка",
      "ArrayBuffer",
      "Выбрасывает ошибку: блобам нужен Buffer"
    ],
    "correctIndex": 0,
    "explanation": "Блобы ходят туда-обратно как Uint8Array.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 848,
    "type": "practical",
    "question": "```ts\ndb.query('SELECT ? AS v').get(1.5);\nconsole.log(typeof db.query('SELECT 1.5 AS v').get().v);\n```\nЧто выводится?",
    "options": [
      "\"string\"",
      "\"number\"",
      "\"bigint\"",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Столбцы REAL возвращаются как числа JavaScript.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 849,
    "type": "practical",
    "question": "```ts\nfor (const row of db.query('SELECT n FROM t ORDER BY n').iterate()) console.log(row.n);\n```\nПри вставленных n = 1, 2 выводится:",
    "options": [
      "{ n: 1 }, затем { n: 2 } текстом",
      "Один массив",
      "1, затем 2",
      "Выбрасывает ошибку: iterate нужен async"
    ],
    "correctIndex": 2,
    "explanation": "iterate() отдаёт объекты строк по одной.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 850,
    "type": "practical",
    "question": "```ts\ndb.close();\nconsole.log(db.query('SELECT 1').get());\n```\nЧто происходит?",
    "options": [
      "Печатает { '1': 1 }",
      "Возвращает null",
      "Автоматически открывается заново",
      "Выбрасывает ошибку: база данных закрыта"
    ],
    "correctIndex": 3,
    "explanation": "Использование закрытой базы данных выбрасывает ошибку.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "```ts\nimport { dlopen, toCString } from 'bun:ffi';\n// C: const char* greeting() returns pointer to \"hi\"\nconst lib = dlopen('./x.so', { greeting: { args: [], returns: 'ptr' } });\nconsole.log(toCString(lib.symbols.greeting()));\n```\nЧто выводится (для этой C-функции)?",
    "options": [
      "Числовой адрес",
      "undefined",
      "hi",
      "Выбрасывает ошибку: возвраты ptr нельзя читать"
    ],
    "correctIndex": 2,
    "explanation": "toCString копирует строку, на которую указывает указатель, — 'hi'.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\nconst lib = dlopen('./m.so', { answer: { args: [], returns: 'u8' } });\nconsole.log(lib.symbols.answer());\n```\nДля C-функции, возвращающей (unsigned char)255, что выводится?",
    "options": [
      "-1",
      "\"255\"",
      "Заворачивается в 0",
      "255"
    ],
    "correctIndex": 3,
    "explanation": "u8 маршалит весь беззнаковый диапазон байта 0–255.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 853,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\nconst lib = dlopen('./m.so', { neg: { args: ['i32'], returns: 'i32' } });\nconsole.log(lib.symbols.neg(5));\n```\nДля C int neg(int x){ return -x; }, что выводится?",
    "options": [
      "-5",
      "5",
      "4294967291",
      "Выбрасывает ошибку на отрицательных"
    ],
    "correctIndex": 0,
    "explanation": "i32 знаковый, поэтому результат — -5.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```ts\nimport { dlopen, ptr } from 'bun:ffi';\nconst lib = dlopen('./s.so', { slen: { args: ['ptr'], returns: 'i32' } });\nconst buf = new TextEncoder().encode('hello\\0');\nconsole.log(lib.symbols.slen(ptr(buf)));\n```\nДля C int slen(const char*), что выводится?",
    "options": [
      "6",
      "5",
      "undefined",
      "Выбрасывает ошибку: ptr нужен только ArrayBuffer"
    ],
    "correctIndex": 1,
    "explanation": "ptr(buf) плюс завершающий NUL позволяют C strlen увидеть 'hello'.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\nconst lib = dlopen('./b.so', { yes: { args: [], returns: 'bool' } });\nconsole.log(lib.symbols.yes());\n```\nДля C bool yes(){ return true; }, что выводится?",
    "options": [
      "1",
      "\"true\"",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "bool возвращает булево значение JS.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\nconst lib = dlopen('./f.so', { half: { args: ['f32'], returns: 'f32' } });\nconsole.log(lib.symbols.half(5));\n```\nДля C float half(float x), что выводится (приблизительно)?",
    "options": [
      "2",
      "\"2.5\"",
      "Выбрасывает ошибку: f32 нужны аргументы f64",
      "2.5"
    ],
    "correctIndex": 3,
    "explanation": "f32 маршалит числа с одинарной точностью; 5/2 = 2.5.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 857,
    "type": "practical",
    "question": "```ts\nimport { dlopen, FFIType } from 'bun:ffi';\nconst calls: number[] = [];\nconst lib = dlopen('./c.so', { run: { args: [FFIType.fun({ args: ['i32'], returns: 'void' })], returns: 'void' } });\nlib.symbols.run((n: number) => calls.push(n));\n// C calls cb(3) then cb(4)\nconsole.log(calls.join(','));\n```\nЧто выводится?",
    "options": [
      "3,4",
      "undefined",
      "Выбрасывает ошибку: обратные вызовы JS только асинхронные",
      "Только 4"
    ],
    "correctIndex": 0,
    "explanation": "C-функция синхронно вызывает обратный вызов JS с 3, а затем с 4.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "```ts\nimport { dlopen, CString } from 'bun:ffi';\nconst lib = dlopen('./x.so', { name: { args: [], returns: 'ptr' } });\nconsole.log(new CString(lib.symbols.name()).toString());\n```\nДля C name(), возвращающей \"bun\", что выводится?",
    "options": [
      "Адрес как строку",
      "bun",
      "undefined",
      "Выбрасывает ошибку: CString только для входа"
    ],
    "correctIndex": 1,
    "explanation": "CString оборачивает указатель, а toString() читает его как строку JS.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\nconst lib = dlopen('./b.so', { code: { args: ['bool'], returns: 'i32' } });\nconsole.log(lib.symbols.code(true));\n```\nДля C int code(bool flag) { return flag ? 7 : 9; }, что выводится?",
    "options": [
      "9",
      "true",
      "7",
      "Выбрасывает ошибку: bool-аргументам нужен FFIType.bool"
    ],
    "correctIndex": 2,
    "explanation": "Объявление аргумента как 'bool' позволяет Bun смаршалить JS true в булево значение C, поэтому ветка C возвращает 7.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\ntry { dlopen('./does-not-exist.so', { f: { args: [], returns: 'void' } }); console.log('loaded'); }\ncatch { console.log('failed'); }\n```\nЧто выводится?",
    "options": [
      "loaded",
      "undefined",
      "Зависает",
      "failed"
    ],
    "correctIndex": 3,
    "explanation": "dlopen синхронно выбрасывает ошибку для отсутствующей библиотеки.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "```ts\nimport { basename, extname } from 'node:path';\nconsole.log(basename('/a/b/c.txt'), extname('app.test.ts'));\n```\nПри запуске через bun run выводится:",
    "options": [
      "c.txt app.test.ts",
      "a/b/c.txt .ts",
      "c.txt .ts",
      "Выбрасывает ошибку: node:path — заглушка"
    ],
    "correctIndex": 2,
    "explanation": "Вспомогательные функции path работают, как в Node.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "```ts\nimport { format } from 'node:util';\nconsole.log(format('%s-%d', 'a', 3));\n```\nЧто выводится?",
    "options": [
      "%s-%d a 3",
      "a 3",
      "Выбрасывает ошибку: util.format отсутствует",
      "a-3"
    ],
    "correctIndex": 3,
    "explanation": "util.format подставляет заполнители.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "```ts\nimport { createHash } from 'node:crypto';\nconsole.log(createHash('sha256').update('abc').digest('hex').slice(0, 8));\n```\nЧто выводится?",
    "options": [
      "ba7816bf",
      "e3b0c442",
      "5d41402a",
      "Выбрасывает ошибку: crypto нужен CLI OpenSSL"
    ],
    "correctIndex": 0,
    "explanation": "SHA-256 от 'abc' начинается с ba7816bf….",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 864,
    "type": "practical",
    "question": "```ts\nconsole.log(Buffer.concat([Buffer.from('a'), Buffer.from('b')]).toString());\n```\nПри запуске через bun run выводится:",
    "options": [
      "[object Object]",
      "ab",
      "a,b",
      "Выбрасывает ошибку: Buffer только для Node"
    ],
    "correctIndex": 1,
    "explanation": "Buffer работает в Bun, включая concat.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 865,
    "type": "practical",
    "question": "```ts\nimport { setTimeout as delay } from 'node:timers/promises';\nconsole.log(await delay(1, 'x'));\n```\nЧто выводится?",
    "options": [
      "undefined",
      "Выбрасывает ошибку: timers/promises отсутствует",
      "x",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "Промис разрешается переданным значением после задержки.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "```ts\nimport { promisify } from 'node:util';\nconst fn = (cb: any) => cb(null, 5);\nconsole.log(await promisify(fn)());\n```\nЧто выводится?",
    "options": [
      "undefined",
      "Выбрасывает ошибку на синхронных обратных вызовах",
      "null",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "promisify адаптирует обратный вызов к промису, разрешающемуся в 5.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```ts\nimport { parse } from 'node:querystring';\nconsole.log(parse('a=1&b=2'));\n```\nЧто выводится?",
    "options": [
      "{ a: '1', b: '2' }",
      "{ a: 1, b: 2 }",
      "\"a=1&b=2\"",
      "Выбрасывает ошибку: querystring удалён"
    ],
    "correctIndex": 0,
    "explanation": "При разборе querystring значения остаются строками.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "```ts\nimport { strict as assert } from 'node:assert';\nassert.equal(1 + 1, 2);\nconsole.log('ok');\n```\nЧто выводится?",
    "options": [
      "Вывод AssertionError",
      "ok",
      "Выбрасывает ошибку: assert в Bun отличается",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "assert проходит при истинном равенстве.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "```ts\nconst cjs = require('./cjs.js');\nconsole.log(cjs.x);\n```\nПри cjs.js = `module.exports = { x: 1 }` выводится:",
    "options": [
      "undefined",
      "Выбрасывает ошибку: require только для ESM",
      "1",
      "\"{ x: 1 }\""
    ],
    "correctIndex": 2,
    "explanation": "require модуля CJS возвращает его объект exports.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof process.pid);\n```\nПри запуске через bun run выводится:",
    "options": [
      "\"string\"",
      "\"undefined\"",
      "Выбрасывает ошибку: pid — внутренность Node",
      "\"number\""
    ],
    "correctIndex": 3,
    "explanation": "process.pid заполняется Bun.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "```json\n{ \"scripts\": { \"dev\": \"ts-node src/index.ts\" } }\n```\nМинимально мигрированный dev-скрипт:",
    "options": [
      "\"dev\": \"bun run dev\"",
      "\"dev\": \"node src/index.ts\"",
      "\"dev\": \"bun src/index.ts\"",
      "Без изменений: ts-node пересылает в Bun"
    ],
    "correctIndex": 2,
    "explanation": "Замените запускалку; входной файл остаётся.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "```json\n{ \"scripts\": { \"dev\": \"nodemon --exec ts-node src/index.ts\" } }\n```\nМиграция с наблюдателем Bun:",
    "options": [
      "\"dev\": \"bun run nodemon\"",
      "\"dev\": \"node --watch src/index.ts\"",
      "\"dev\": \"bunx nodemon\"",
      "\"dev\": \"bun --watch src/index.ts\""
    ],
    "correctIndex": 3,
    "explanation": "bun --watch заменяет nodemon+ts-node в одном флаге.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof __dirname);\n```\nВ файле .ts в формате ESM, запущенном в Bun, выводится:",
    "options": [
      "\"string\"",
      "\"undefined\"",
      "Выбрасывает ошибку: __dirname только для CJS",
      "\"object\""
    ],
    "correctIndex": 0,
    "explanation": "Bun предоставляет __dirname для модулей, в отличие от чистого ESM в Node.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "```bash\n#!/usr/bin/env node\n```\nДля исполняемого TS-CLI, мигрированного на Bun, shebang становится:",
    "options": [
      "#!/usr/bin/env ts-node",
      "#!/usr/bin/env bun",
      "Удалить строку shebang",
      "#!/usr/local/bin/node (без изменений)"
    ],
    "correctIndex": 1,
    "explanation": "Запускалка через env должна называть bun для прямого выполнения.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 875,
    "type": "practical",
    "question": "```ts\nimport express from 'express';\nconst app = express();\napp.listen(3000);\n```\nЗапуск этого файла через `bun app.ts` (минимальная миграция):",
    "options": [
      "Выбрасывает ошибку: express нужен node:http от Node",
      "Требует переписывания на Bun.serve",
      "Обслуживает точно так же, как под Node",
      "Завершается ошибкой без экспериментальных флагов"
    ],
    "correctIndex": 2,
    "explanation": "Express продолжает работать благодаря совместимости с Node.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "```json\n{ \"scripts\": { \"start\": \"node dist/index.js\" } }\n```\nЭквивалентный start-скрипт под Bun:",
    "options": [
      "\"start\": \"bun run start\"",
      "\"start\": \"node dist/index.js\" (без изменений, обязателен)",
      "\"start\": \"bunx dist/index.js\"",
      "\"start\": \"bun dist/index.js\""
    ],
    "correctIndex": 3,
    "explanation": "Обычный JS запускается под bun после замены запускалки.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 877,
    "type": "practical",
    "question": "```ts\n// server.ts\nconsole.log('started v1');\n```\nЗапущен через `bun --watch server.ts`, затем строка журнала правится на v2 и сохраняется:",
    "options": [
      "Процесс перезапускается и печатает started v2",
      "Ничего не происходит без nodemon",
      "Выдаёт ошибку: watch нужно собирать",
      "Требует ручного перезапуска"
    ],
    "correctIndex": 0,
    "explanation": "bun --watch перезапускается при изменениях файлов.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "```json\n{ \"jest\": { \"transform\": { \"^.+\\\\.ts$\": \"ts-jest\" } } }\n```\nПосле миграции тестов на bun test это преобразование:",
    "options": [
      "Нужно сохранить дословно",
      "Удаляется; bun test изначально транспиллирует .ts",
      "Заставляет bun test запускать Jest",
      "Автоматически преобразуется в плагин bunfig"
    ],
    "correctIndex": 1,
    "explanation": "Настройки преобразования не нужны.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "```dockerfile\nFROM node:22\n```\nМигрированный эквивалентный базовый образ Bun:",
    "options": [
      "FROM bun:1 (официального образа нет)",
      "FROM node:22 с bun, установленным через apt",
      "FROM oven/bun:1",
      "FROM scratch"
    ],
    "correctIndex": 2,
    "explanation": "oven/bun — официальное семейство образов Bun.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```json\n{ \"scripts\": { \"typecheck\": \"tsc --noEmit\" } }\n```\nПосле миграции рантайма на Bun этот скрипт:",
    "options": [
      "Удаляется: bun run проверяет типы",
      "Становится bun build --noEmit",
      "Заменяется только на bun test",
      "Остаётся — Bun не проверяет типы"
    ],
    "correctIndex": 3,
    "explanation": "Проверка типов по-прежнему остаётся шагом tsc.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "```ts\nconst g = new Bun.Glob('[a-c].ts');\nconsole.log(g.match('b.ts'), g.match('d.ts'));\n```\nЧто выводится?",
    "options": [
      "true true",
      "false false",
      "true false",
      "true undefined"
    ],
    "correctIndex": 2,
    "explanation": "b входит в [a-c]; d — нет.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "```ts\nconsole.log(new Bun.Glob('*.ts').match('sub/app.ts'));\n```\nЧто выводится?",
    "options": [
      "true",
      "Выбрасывает ошибку на '/'",
      "undefined",
      "false"
    ],
    "correctIndex": 3,
    "explanation": "`*` не пересекает разделители пути.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 883,
    "type": "practical",
    "question": "```ts\nconsole.log(new Bun.Glob('**/*.ts').match('app.ts'));\n```\nЧто выводится?",
    "options": [
      "true",
      "false",
      "undefined",
      "Выбрасывает ошибку: ** нужен подкаталог"
    ],
    "correctIndex": 0,
    "explanation": "`**/` совпадает с нулём каталогов, поэтому корневой файл совпадает.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "```ts\nconsole.log(new Bun.Glob('\\\\*.ts').match('*.ts'));\n```\nПри шаблоне с экранированной звездой что выводится?",
    "options": [
      "false",
      "true",
      "Выбрасывает ошибку на экранированиях",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Экранированный \\* совпадает с буквальной звёздочкой в имени.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 885,
    "type": "practical",
    "question": "```ts\nconst h1 = new Bun.CryptoHasher('sha256');\nh1.update('hel'); h1.update('lo');\nconst h2 = new Bun.CryptoHasher('sha256');\nh2.update('hello');\nconsole.log(h1.digest('hex') === h2.digest('hex'));\n```\nЧто выводится?",
    "options": [
      "false",
      "Выбрасывает ошибку: update дважды запрещён",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Пофрагментные обновления равны одноразовым.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```ts\nconsole.log(new Bun.Glob('+(a|b).ts').match('ab.ts'));\n```\nЧто выводится?",
    "options": [
      "false",
      "Выбрасывает ошибку на extglob +",
      "undefined",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "`+(...)` означает одну или более из альтернатив.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 887,
    "type": "practical",
    "question": "```ts\nconsole.log(Bun.hash('data', 1) === Bun.hash('data', 2));\n```\nЧто выводится (без редкой коллизии)?",
    "options": [
      "false",
      "true",
      "Выбрасывает ошибку: seed должен быть строкой",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Разные seed помещают один и тот же вход в разные домены хэша.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "```ts\nfor await (const p of new Bun.Glob('**/*.md').scan({ cwd: '.', absolute: true })) console.log(p.startsWith('/'));\n```\nПри путях macOS/Linux каждая строка печатает:",
    "options": [
      "false",
      "true",
      "Выбрасывает ошибку: scan только синхронный",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "absolute:true отдаёт абсолютные пути, начинающиеся с '/'.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "```ts\nconst h = new Bun.CryptoHasher('sha256');\nh.update('hello');\nconsole.log(h.digest('hex').length);\n```\nЧто выводится?",
    "options": [
      "32",
      "40",
      "64",
      "Выбрасывает ошибку: digest нужны байты"
    ],
    "correctIndex": 2,
    "explanation": "Hex-кодировка SHA-256 — 64 символа.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof Bun.hash(''));\n```\nЧто выводится?",
    "options": [
      "\"string\"",
      "\"bigint\"",
      "undefined",
      "\"number\""
    ],
    "correctIndex": 3,
    "explanation": "Bun.hash возвращает 32-битное число.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```ts\n// util.ts: export const x = 7;\nimport { x } from './util.js';\nconsole.log(x);\n```\nЗапуск через bun run (существует только util.ts), что выводится?",
    "options": [
      "Выбрасывает ошибку: util.js не существует",
      "undefined",
      "7",
      "{}"
    ],
    "correctIndex": 2,
    "explanation": "Bun отображает спецификатор .js на util.ts.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "```ts\nimport { readFileSync } from 'fs';\nconsole.log(readFileSync('./cfg.json', 'utf8'));\n```\nПри существующем cfg.json запуск через bun run:",
    "options": [
      "Выбрасывает ошибку: 'fs' нужен префикс node:",
      "Печатает undefined",
      "Требует --preload",
      "Печатает содержимое файла"
    ],
    "correctIndex": 3,
    "explanation": "Голые имена встроенных модулей разрешаются во встроенные реализации, совместимые с Node.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 893,
    "type": "practical",
    "question": "```ts\nconsole.log(import.meta.resolve('./util.ts').endsWith('util.ts'));\n```\nЗапуск из папки с util.ts, что выводится?",
    "options": [
      "true",
      "false",
      "Выбрасывает ошибку: resolve возвращает путь, а не URL",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.resolve возвращает файловый URL, заканчивающийся на util.ts.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "```ts\n// src/deep/entry.ts imports 'pkg'; root node_modules/pkg exists\nimport 'pkg';\nconsole.log('loaded');\n```\nКогда pkg есть только в node_modules корня проекта, bun run:",
    "options": [
      "Выбрасывает module-not-found",
      "Загружает pkg, поднимаясь по предкам",
      "Загружает пакет из cwd, только если cwd — корень",
      "Скачивает pkg из реестра"
    ],
    "correctIndex": 1,
    "explanation": "node_modules предков просматриваются вверх.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "```ts\n// package.json: { \"imports\": { \"#util\": \"./src/util.ts\" } }\n// src/util.ts: export const x = 1;\nimport { x } from '#util';\nconsole.log(x);\n```\nПри bun run выводится:",
    "options": [
      "Выбрасывает ошибку: импорты с # только для бандлера",
      "undefined",
      "1",
      "Ищет node_modules/#util"
    ],
    "correctIndex": 2,
    "explanation": "Карта imports разрешает #util внутри пакета.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "```ts\nimport cfg from './cfg.json';\nconsole.log(cfg.n);\n```\nПри cfg.json = {\"n\": 5} и обычном bun run выводится:",
    "options": [
      "Выбрасывает ошибку: JSON нужен assert {type:'json'}",
      "\"{\\\"n\\\":5}\" сырой текст",
      "undefined",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "Импорты JSON в рантайме Bun просто работают.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```ts\n// lib/index.ts: export const y = 9;\nimport { y } from './lib';\nconsole.log(y);\n```\nКогда существует только lib/index.ts, что выводится?",
    "options": [
      "9",
      "Выбрасывает ошибку: импортам каталогов нужен файл",
      "undefined",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "Импорты каталогов откатываются к index-файлам.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "```ts\n// package.json name \"mypkg\", exports { \".\": \"./main.ts\" }\nimport { z } from 'mypkg';\nconsole.log(typeof z);\n```\nВнутри самого mypkg при запуске через bun run:",
    "options": [
      "Выбрасывает ошибку: самоссылки запрещены",
      "Разрешается в ./main.ts (самоссылка); печатает typeof z",
      "Загружает node_modules/mypkg",
      "Печатает \"undefined\""
    ],
    "correctIndex": 1,
    "explanation": "Самоссылка разрешается через собственные exports.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```ts\n// tsconfig in /app: { \"compilerOptions\": { \"paths\": { \"@lib/*\": [\"./src/lib/*\"] } } }\nimport { x } from '@lib/util';\nconsole.log(x);\n```\nКогда /app/src/lib/util.ts экспортирует x=3, что выводится?",
    "options": [
      "Выбрасывает ошибку: paths нужно собирать",
      "undefined",
      "3",
      "Ищет в node_modules/@lib"
    ],
    "correctIndex": 2,
    "explanation": "Алиасы paths из tsconfig разрешаются во время выполнения в Bun.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "```ts\n// src/util.ts exists; entry in src/deep imports '../util.ts'\nimport { x } from '../util.ts';\nconsole.log(x);\n```\nОтносительные импорты родителя разрешаются:",
    "options": [
      "Всегда относительно cwd",
      "Только от корня проекта",
      "Никогда с расширениями .ts",
      "Относительно места импортирующего файла"
    ],
    "correctIndex": 3,
    "explanation": "Относительные спецификаторы привязаны к файлу-импортёру.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  }
];
