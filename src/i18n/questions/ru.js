// Bun questions (ru), from the standalone question bank.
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
    "explanation": "Bun.$`cmd` в стиле $`-шаблона даёт текучий shell (cwd/env/quiet/nothrow/text/json) поверх механизма Bun.spawn.",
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
  }
];
