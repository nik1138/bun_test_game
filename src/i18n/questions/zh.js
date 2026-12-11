// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "用一句话来说，Bun 是什么？",
    "options": [
      "一种基于 V8 构建、仅在浏览器中运行的 JavaScript 框架",
      "一个只能加快 npm install 的 Node.js 插件",
      "一种围绕 JavaScriptCore 引擎构建的 JavaScript 运行时、包管理器、打包器、转译器和测试运行器",
      "一种将样式表编译为 JavaScript 的 CSS 预处理器"
    ],
    "correctIndex": 2,
    "explanation": "Bun 将运行时、包管理、打包、转译和测试整合到一个快速的单一二进制文件中。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Bun 底层使用的是哪种 JavaScript 引擎？",
    "options": [
      "V8，即 Chrome 和 Node.js 使用的引擎",
      "JavaScriptCore (JSC)，Safari/WebKit 也使用的引擎",
      "SpiderMonkey，即 Firefox 使用的引擎",
      "Hermes，即 React Native 使用的引擎"
    ],
    "correctIndex": 1,
    "explanation": "Bun 使用 Zig 编写，嵌入的是 JavaScriptCore 而不是 V8，这也是其启动速度和 JavaScript 性能与 Node.js 不同的原因之一。",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Bun 全局对象能让你访问哪些内容？",
    "options": [
      "仅一个版本字符串，别无其他",
      "document 和 window 等浏览器 DOM API",
      "每个 Node.js 内置模块的替代品",
      "Bun.file、Bun.write、Bun.serve、Bun.spawn、Bun.build 和 Bun.env 等运行时 API"
    ],
    "correctIndex": 3,
    "explanation": "Bun 全局对象命名了许多 Bun 专属 API，从文件 I/O 和 HTTP 服务到启动进程和构建 bundle 应有尽有。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "如何从代码中读取当前运行的 Bun 版本？",
    "options": [
      "Bun.version",
      "process.bunVersion",
      "import.meta.bun",
      "globalThis.__bun_version__"
    ],
    "correctIndex": 0,
    "explanation": "Bun.version 以字符串形式暴露当前 Bun 发行版本，便于按版本进行行为区分和日志记录。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Bun.env 与 process.env 之间是什么关系？",
    "options": [
      "Bun.env 只包含 .env 文件中的变量，process.env 从来不包含",
      "Bun.env 是只读的，process.env 与之无关",
      "它们指的是同一组环境变量；Bun.env 是 process.env 的别名视图",
      "使用 Bun.env 前必须手动填充它"
    ],
    "correctIndex": 2,
    "explanation": "在 Bun 中，Bun.env 和 process.env 暴露的是相同的值，因此已有读取 process.env 的 Node 风格代码仍可正常工作。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "哪个命令可以在不经过单独编译步骤的情况下，用 Bun 直接运行 TypeScript 文件？",
    "options": [
      "bun compile index.ts",
      "bun run index.ts",
      "bun transpile index.ts",
      "bun build --run index.ts"
    ],
    "correctIndex": 1,
    "explanation": "Bun 在运行 TypeScript 文件时会即时转译，因此 bun run 可以直接作用于 .ts 和 .tsx 文件。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Bun 在运行 .ts 文件时，会对其进行类型检查吗？",
    "options": [
      "会，bun run 会像 tsc 一样在任何类型错误时失败",
      "会，但只检查泛型，不检查普通注解",
      "仅在 NODE_ENV=production 的生产模式下会",
      "不会。Bun 在转译时只会剥离类型，不做类型检查；请用 tsc 或 bunx tsc --noEmit 进行检查"
    ],
    "correctIndex": 3,
    "explanation": "Bun 的转译器为了追求速度会移除类型注解，且不执行任何类型检查，因此仍需要单独的类型检查步骤。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "TypeScript 的 interface 或类型别名在 Bun 的运行时会发生什么？",
    "options": [
      "会被完全擦除；类型仅在编译时以纸面形式存在",
      "会变成可以实例化的 JavaScript 类",
      "会被转换为运行时的校验 schema",
      "会被保留在输出中成为注释"
    ],
    "correctIndex": 0,
    "explanation": "Bun 在转译时会擦除 interface 和类型别名，因为它们在运行时没有对应的表示形式。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Bun 的内置转译器如何处理可选链或顶层 await 等现代 JavaScript 语法？",
    "options": [
      "它会自动将一切重写为 ES5",
      "它会拒绝任何比 ES2015 更新的语法",
      "对于支持这些语法的运行时，它通常会原样保留现代语法，而不是像带预设的 Babel 那样把所有内容都降级处理",
      "它只转译 TypeScript，从不处理纯 JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Bun 会转译 TypeScript 和 JSX；对于 JavaScript，由于其目标运行时都支持现代语法，它会保持现代语法原样。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "如何在 Bun 中以编程方式转译一段代码字符串？",
    "options": [
      "用 Bun.transpile(code)，返回磁盘上的一个文件",
      "用 new Bun.Transpiler({ loader: 'ts' }).transformSync(code)",
      "用标准库中的 require('typescript').transpile",
      "只能用 Bun.build；字符串无法被转译"
    ],
    "correctIndex": 1,
    "explanation": "Bun.Transpiler 类可以在内存中转换源码字符串，例如用 loader 'ts' 处理 TypeScript 输入。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "在 Bun/Node 风格的模块中，顶层 await 需要什么条件？",
    "options": [
      "把整个文件包裹在一个 async 函数声明中",
      "必须先调用 Bun.serve",
      "它只允许出现在测试文件中",
      "在 Bun 中不需要任何特殊条件：模块（如 .ts/.mjs 文件）中可以直接使用顶层 await"
    ],
    "correctIndex": 3,
    "explanation": "Bun 支持 ES 模块中的顶层 await，因此顶层语句可以直接 await Promise。",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "哪个命令可以安装 package.json 中声明的全部依赖？",
    "options": [
      "bun install",
      "bun add .",
      "bun run install-deps",
      "bun link all"
    ],
    "correctIndex": 0,
    "explanation": "bun install 会读取 package.json（以及 workspaces），并利用 lockfile（如果存在）将声明的依赖安装到 node_modules 中。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "`bun add lodash` 做了什么普通 `bun install` 不会做的事？",
    "options": [
      "它只下载 lodash，不改动 package.json",
      "它默认将 lodash 全局安装",
      "它安装 lodash，并把它加入 package.json 的 dependencies",
      "它取代 npm，成为运行 lodash 脚本的脚本运行器"
    ],
    "correctIndex": 2,
    "explanation": "bun add 会安装包并将其记录到 package.json 中；而 bun install 只会安装已经声明好的内容。",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "如何用 Bun 将一个包添加为 devDependency？",
    "options": [
      "bun add --global <package>",
      "bun add -d <package>（或 --dev）",
      "bun add --production <package>",
      "bun add --save-dev-exact <package>"
    ],
    "correctIndex": 1,
    "explanation": "-d/--dev 标志会将该包记录到 devDependencies 而不是 dependencies 中。",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "在当前版本中，Bun 的 lockfile 叫什么？",
    "options": [
      "package-lock.json，与 npm 共享",
      "yarn.lock，与 Yarn 共享",
      "bun-modules.json",
      "bun.lock，一种文本 lockfile（早期版本使用二进制的 bun.lockb）"
    ],
    "correctIndex": 3,
    "explanation": "较新的 Bun 版本会写入可读的文本 lockfile bun.lock；较旧的项目中可能仍留有二进制的 bun.lockb。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "为什么要在 CI 中运行 `bun install --frozen-lockfile`？",
    "options": [
      "当 lockfile 与 package.json 不一致时它会失败，而不是默默更新 lockfile",
      "它会在安装前删除 node_modules 以清理缓存",
      "它会完全跳过 postinstall 脚本的运行",
      "它会按字母顺序安装包"
    ],
    "correctIndex": 0,
    "explanation": "--frozen-lockfile 能让 CI 安装更具可重现性，并在 package.json 与 lockfile 不一致时明确报错。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Bun 将下载的包缓存在哪里，以便后续安装更快？",
    "options": [
      "仅在每个项目的 node_modules/.cache 文件夹中",
      "在 npm 缓存 ~/.npm/_cacache 中",
      "在 ~/.bun/install/cache 的全局缓存中，并以硬链接/复制方式放入 node_modules",
      "哪里都不存；每次安装都会重新下载一切"
    ],
    "correctIndex": 2,
    "explanation": "Bun 将 tarball 存放在机器全局缓存中并链接到各个项目里，因此在新文件夹中重装会非常快。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "bunx 是用来做什么的？",
    "options": [
      "安装 Bun 本身",
      "在未先将其安装为项目依赖的情况下，运行某个包的可执行文件/二进制文件（类似于 npx）",
      "将项目打包成单个文件",
      "以监听模式运行测试"
    ],
    "correctIndex": 1,
    "explanation": "bunx 会按需获取并执行包的二进制文件，例如 bunx tsc 或 bunx create-vite，而不会把它加入 dependencies。",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "哪些两个入口暴露了 Bun 的打包器？",
    "options": [
      "仅一个 webpack 插件",
      "仅 bunx bundler 命令",
      "Node.js 中的 Bun.build() 和 Bun 中的 tsc",
      "bun build 命令行和 Bun.build() JavaScript API"
    ],
    "correctIndex": 3,
    "explanation": "你既可以在终端用 bun build 进行打包，也可以从代码中用 await Bun.build({ entrypoints, outdir }) 进行打包。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "未指定目标时，Bun.build 的默认 target 是什么？",
    "options": [
      "browser",
      "bun",
      "node",
      "deno"
    ],
    "correctIndex": 0,
    "explanation": "Bun.build 默认使用 target 'browser'，优先使用 browser 导出条件；Bun 运行时代码应使用 target 'bun'，Node.js 打包应使用 'node'。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Bun 打包器中的 tree shaking 是什么意思？",
    "options": [
      "打包结果会被自动拆分，每个 import 对应一个文件",
      "输出中会被移除 node_modules",
      "当能证明未使用时，未使用的导出和死代码会被从 bundle 中删除",
      "CSS 文件会被合并进 JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Bun 默认会执行死代码消除和 tree shaking，因此从库中仅导入一个函数不必把整个库一并打包进来。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "如何让某个包不进入 Bun 的 bundle，而是在运行时再导入？",
    "options": [
      "把它加入 devDependencies",
      "将其列入 external 选项，例如 external: ['lodash']",
      "传入 target: 'external'",
      "tree shaking 会自动将其移除"
    ],
    "correctIndex": 1,
    "explanation": "external 选项会让那些 import 在输出中保持原样，而不是内联包的代码。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Bun.build 的 minify 选项控制什么？",
    "options": [
      "node_modules 中的文件数量",
      "TypeScript 类型是否会被检查",
      "所服务文件的 HTTP 压缩",
      "输出的空白压缩、标识符重命名和/或语法压缩"
    ],
    "correctIndex": 3,
    "explanation": "Bun.build({ minify: true }) 会启用空白、标识符和语法压缩，以缩小生产 bundle。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "默认情况下，Bun 的打包器如何处理 JSON 导入？",
    "options": [
      "JSON 文件会被解析，并以内联 JavaScript 对象的形式进入 bundle",
      "JSON 导入会失败，必须由插件处理",
      "JSON 会原封不动地复制到输出目录",
      "JSON 会被转换为 CSS 文件"
    ],
    "correctIndex": 0,
    "explanation": "在打包代码中导入 .json 文件会内联其解析后的值；.txt 文件默认同样会以字符串形式内联。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Bun 打包器插件可以挂钩到哪些环节？",
    "options": [
      "只能挂钩开发服务器的 HTTP 请求",
      "只能挂钩 npm install 脚本",
      "通过 build.onResolve 和 build.onLoad 回调挂钩模块解析和加载",
      "仅挂钩 CSS 的 postcss 处理"
    ],
    "correctIndex": 2,
    "explanation": "用 Bun.plugin 注册的插件通过 setup(build) 中的 onLoad/onResolve 等回调来自定义模块的解析和加载方式，且在打包器和运行时之间共享。",
    "docUrl": "https://bun.sh/docs/bundler/plugins",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "在 Bun 中启动 HTTP 服务器最简洁的方式是什么？",
    "options": [
      "Bun.listen(3000, handler)",
      "Bun.serve({ fetch(req) { return new Response('OK'); } })",
      "require('bun:http').createServer(handler)",
      "new Bun.Server({ port: 3000 })"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve 接收一个 fetch 处理器，它接收标准的 Request 并返回一个 Response；它会立即开始监听。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "未配置端口且未设置任何类似 PORT 的环境变量时，Bun.serve 默认监听哪个端口？",
    "options": [
      "8080",
      "80",
      "5000",
      "3000"
    ],
    "correctIndex": 3,
    "explanation": "Bun.serve 默认使用端口 3000；若存在 $PORT/$BUN_PORT/$NODE_PORT 之类的环境变量，则会尊重这些变量。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "向 Bun.serve 传入 port: 0 会发生什么？",
    "options": [
      "操作系统会分配一个随机的空闲端口，之后可从 server.port 读取",
      "它会禁用网络，只允许使用 unix 套接字",
      "它会监听从 0 开始的每一个端口",
      "它会抛错，因为 0 不是合法端口"
    ],
    "correctIndex": 0,
    "explanation": "port: 0 会选择一个临时端口；server.port 和 server.url 会告诉你最终选中的端口，这在测试中很有用。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Bun.serve 的 fetch 处理器会返回哪种标准 Web API 对象？",
    "options": [
      "一个 Node 的 ServerResponse，你要在其上调用 res.end()",
      "一个纯字符串，Bun 会拒绝它",
      "一个 Response（或解析为 Response 的 Promise）",
      "什么都不返回；你必须调用 req.respond()"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve 处理器使用 Fetch API：接收一个 Request，返回一个 Response。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Bun.serve 处理器如何将一个 HTTP 请求变成 WebSocket 连接？",
    "options": [
      "在 fetch 中 return new WebSocket(req.url)",
      "在 fetch 中调用 server.upgrade(req, { data })，并在 Bun.serve 选项中定义一个 websocket 处理器对象",
      "在任意 Response 上设置 Upgrade: websocket 头",
      "Bun.serve 会对每个请求自动升级"
    ],
    "correctIndex": 1,
    "explanation": "server.upgrade(req) 会执行握手；随后 websocket: { open, message, close } 处理器会接收到该连接。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Bun 的 WebSocket 处理器中的 ws.data 是什么？",
    "options": [
      "客户端发来的最后一个文本帧",
      "所有套接字共享的一个全局存储",
      "仅是客户端的 IP 地址",
      "升级时提供的、绑定到每个套接字的按连接数据"
    ],
    "correctIndex": 3,
    "explanation": "传给 server.upgrade(req, { data }) 的数据可以在 open/message/close 回调中通过 ws.data 获得，例如已认证的用户信息。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "在 Bun 中，如何向订阅了某个主题的所有套接字广播一条消息？",
    "options": [
      "从某个套接字调用 ws.publish(topic, message)，或调用 server.publish(topic, message)",
      "Bun.broadcast(topic, message)",
      "globalThis.publishAll(message)",
      "在客户端调用 Socket.emit(topic, message)"
    ],
    "correctIndex": 0,
    "explanation": "用 ws.subscribe(topic) 把套接字分组；随后 ws.publish/server.publish 会向该主题的订阅者发送消息。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Bun.file(path) 返回什么？",
    "options": [
      "立即以字符串形式返回文件内容",
      "一个 Node 的 fs.Stats 对象",
      "一个惰性的 BunFile/类 Blob 的句柄；在你 await text()/arrayBuffer()/stream() 等之前不会从磁盘读取任何内容",
      "一个 Promise，除非被 await，否则始终被拒绝"
    ],
    "correctIndex": 2,
    "explanation": "Bun.file 创建的是一个惰性的文件引用；只有在调用 .text()、.json()、.arrayBuffer()、.stream()，或将其传给 Response/Bun.write 时才会真正读取文件。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "await Bun.write(destination, data) 会做什么？",
    "options": [
      "只写入 stdout",
      "将数据（字符串、Blob、ArrayBuffer、Response、BunFile 等）写入目标位置，按需创建父目录，并以写入的字节数兑现",
      "写入后删除目标文件",
      "要求文件已经存在"
    ],
    "correctIndex": 1,
    "explanation": "Bun.write 是 Bun 的高级写入 API：它接受多种来源类型、创建父级文件夹，并以已写入的字节数兑现。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "如何在不读取 BunFile 内容的情况下判断它是否存在？",
    "options": [
      "bunFile.exists 是一个同步布尔属性",
      "在 Bun 中必须使用 fs.existsSync",
      "路径不存在时，Bun.file 在创建时就会抛错",
      "await bunFile.exists()"
    ],
    "correctIndex": 3,
    "explanation": "exists() 返回 Promise<boolean>；创建 BunFile 本身既不读取也不检查该文件。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "BunFile 的哪个属性告诉你根据扩展名推测出的 MIME/内容类型？",
    "options": [
      "file.type",
      "file.mime",
      "仅 file.contentTypeHeader",
      "file.kind"
    ],
    "correctIndex": 0,
    "explanation": "BunFile.type 是根据文件扩展名推断的 MIME 类型，在用 Response 提供文件服务时很有用。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "如何用 Bun 内置的客户端打开 SQLite 数据库？",
    "options": [
      "通过 npm 的 better-sqlite3 并 import sqlite from 'node:sqlite'",
      "Bun.openDatabase('app.db')",
      "import { Database } from 'bun:sqlite'; new Database('app.db')",
      "从 bun:sql 使用 new SQLite.Database(url)"
    ],
    "correctIndex": 2,
    "explanation": "bun:sqlite 是 Bun 内置的；构造 Database 会创建/打开该文件（或用 ':memory:' 创建内存数据库）。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "在 bun:sqlite 中，db.query(sql) 返回的查询语句提供了什么？",
    "options": [
      "只有用于原始 SQL 字符串的 .exec()",
      "带 .get()、.all() 和 .run() 方法的可复用预处理语句",
      "完整的 ORM 模型层",
      "只能使用流式游标"
    ],
    "correctIndex": 1,
    "explanation": "db.query 会预先准备好一条语句；.get 返回一行，.all 返回所有行，.run 则执行插入/更新/删除操作。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "如何安全地向 bun:sqlite 查询传值？",
    "options": [
      "把值拼接到 SQL 字符串中",
      "使用由 SQLite 本身求值的模板字面量",
      "把值以 JSON 请求体的形式发给数据库",
      "使用 ? 占位符（或命名的 $params），并把值作为参数传入"
    ],
    "correctIndex": 3,
    "explanation": "绑定参数可以防止 SQL 注入，并让 SQLite 重用预处理语句的执行计划。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "运行脚本时 Bun 会自动加载哪些 .env 文件？",
    "options": [
      ".env、.env.local，以及当 NODE_ENV 相应设置时如 .env.production 的 .env.<NODE_ENV>",
      "仅 .env.production",
      "不加载任何文件；你必须调用 dotenv.config()",
      "必须用 --require dotenv 导入 .env"
    ],
    "correctIndex": 0,
    "explanation": "Bun 会在你的代码读取 process.env/Bun.env 之前，根据 NODE_ENV（默认为 development）自动加载 .env 文件。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "如果一个变量同时在 shell 和 .env 中设置，在 Bun 中以哪个为准？",
    "options": [
      ".env 文件始终覆盖 shell",
      "以最后修改的那个文件为准",
      "真实环境（shell/CI）中已存在的值优先；.env 文件不会覆盖它",
      "两者用逗号拼接"
    ],
    "correctIndex": 2,
    "explanation": "进程环境中已设置的变量优先于 .env 文件，这对 CI 中的密钥很重要。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "如何用 bun 命令行加载某个特定的额外 env 文件？",
    "options": [
      "bun run --dotenv .env.staging server.ts",
      "bun --env-file=.env.staging run server.ts",
      "在入口文件顶部 import '.env.staging'",
      "设置 NODE_ENV=dotenv-staging"
    ],
    "correctIndex": 1,
    "explanation": "--env-file 标志会为本次运行额外加载一个明确指定的 env 文件。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "如何运行 Bun 的测试运行器？",
    "options": [
      "bun run test（除非定义了一个名为 test 的脚本）",
      "必须使用 npx jest",
      "只能用 bun --test",
      "bun test"
    ],
    "correctIndex": 3,
    "explanation": "`bun test` 会利用 Bun 内置的、兼容 Jest 的运行器发现并运行测试文件。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "bun test 默认会发现哪些文件模式？",
    "options": [
      "*.test.*、*_test.* 和 *.spec.* 文件（js/ts/jsx/tsx/mjs/cjs/mts/cts）",
      "只有根目录下字面名为 test.js 的文件",
      "只有 tests/ 目录下的文件",
      "src/ 中的所有 .ts 文件"
    ],
    "correctIndex": 0,
    "explanation": "Bun 会在支持的扩展名中递归查找 *.test.*、*_test.* 和 *.spec.* 文件。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "在 bun:test 中，test/expect/describe 来源于哪里？",
    "options": [
      "只能来自 'jest' 包",
      "必须从 @bun/test 安装",
      "import { test, expect, describe } from 'bun:test'（也提供全局变量）",
      "必须先调用 Bun.injectGlobals()"
    ],
    "correctIndex": 2,
    "explanation": "bun:test 导出 test、expect、describe、钩子和模拟功能；Bun 默认还在测试文件中把它们作为全局变量提供。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "expect(x).toBe(y) 和 .toEqual(y) 有什么区别？",
    "options": [
      "toBe 只能用于数字，toEqual 只能用于字符串",
      "toBe 对原始值和引用使用 Object.is 的恒等/相等比较；toEqual 递归比较对象的结构相等性",
      "toEqual 检查引用恒等，toBe 做深度比较",
      "它们在 Bun 中完全相同"
    ],
    "correctIndex": 1,
    "explanation": "toBe 是严格比较（Object.is），所以两个看起来相等但不同的对象会失败；toEqual 则深度比较对象内容。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "bun test 中每个测试的默认超时是多少？",
    "options": [
      "完全没有超时限制",
      "始终为 1000 ms",
      "始终为 30 秒",
      "5000 ms（5 秒），可通过 --timeout 或每个测试的选项配置"
    ],
    "correctIndex": 3,
    "explanation": "如果测试超过超时时间，Bun 会将其标记为失败，默认超时为 5000 ms。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "bun:ffi 是用来做什么的？",
    "options": [
      "直接从 JavaScript 调用原生共享库（.so/.dylib/.dll）中的函数，无需编写 Node-API 插件",
      "把 JavaScript 编译成本地二进制文件",
      "在测试中模拟外部网络 API",
      "只能连接兼容 FFI 的数据库"
    ],
    "correctIndex": 0,
    "explanation": "bun:ffi 用 dlopen 加载共享库，并通过带类型的签名调用其导出的 C 函数。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "bun:ffi 的 dlopen 返回什么？",
    "options": [
      "只返回一个表示句柄的数字",
      "一个解析为 WebAssembly 模块的 Promise",
      "一个包含 symbols（可调用函数）和 close 方法的对象",
      "什么都不返回；函数会变成全局变量"
    ],
    "correctIndex": 2,
    "explanation": "const lib = dlopen(path, { sum: { args: ['i32','i32'], returns: 'i32' } }); 然后调用 lib.symbols.sum(1, 2)。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "总体而言，Bun 的 Node.js 兼容性成熟度如何？",
    "options": [
      "Bun 只能运行 Hello World；Node API 不被支持",
      "很广泛：大多数 Node 内置模块（fs、path、http、events、streams、crypto 等）和 npm 生态都能正常工作，仅有少部分边缘 API 尚不完整",
      "每个 Node 版本的 100% API 都以完全相同的方式实现",
      "只有浏览器 API 可以工作；node: 导入会抛错"
    ],
    "correctIndex": 1,
    "explanation": "Bun 以常见内置模块和包的 Node.js 兼容性为目标，同时记录了某些较少用 API 的缺口。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "在 Bun 中运行这段代码会打印什么？console.log(typeof Bun.version)",
    "options": [
      "'undefined'",
      "'number'",
      "'object'",
      "'string' —— Bun.version 是类似 \"1.x.x\" 的字符串"
    ],
    "correctIndex": 3,
    "explanation": "Bun.version 以字符串形式保存发布版本，因此 typeof 报告为 'string'。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "给定 .env 包含 `NAME=from-env` 且 shell 中没有 NAME，在 `bun run app.ts` 下 `console.log(process.env.NAME)` 会打印什么？",
    "options": [
      "from-env",
      "undefined",
      "由于缺少 dotenv，Bun 会崩溃",
      "'process.env.NAME' 的字面文本"
    ],
    "correctIndex": 0,
    "explanation": "Bun 在运行前会自动加载 .env，因此 process.env.NAME 能读到该值。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "在 bun:sqlite 中，当表有 2 行时，`db.query('SELECT * FROM users').all()` 返回什么？",
    "options": [
      "一个单行对象",
      "一个解析为这些行的 Promise",
      "一个包含 2 个行对象的数组",
      "在调用 .run() 之前为 undefined"
    ],
    "correctIndex": 2,
    "explanation": ".all() 会执行预处理语句，并将每一匹配行以普通对象的形式返回。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "在执行 `db.query('INSERT INTO t VALUES (?)').run(42)` 之后，返回的对象描述了什么？",
    "options": [
      "被插入的值，以对象形式原样回显",
      "改变的行数（changes）以及最后插入的行 id",
      "什么都没有；.run 返回 void/undefined",
      "一条新的预处理语句"
    ],
    "correctIndex": 1,
    "explanation": "Statement.run 会返回已执行语句的元信息，例如 { changes: 1, lastInsertRowid: ... }。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "这个处理器对任意请求会产生什么样的 HTTP 响应？Bun.serve({ fetch() { return Response.json({ ok: true }); } })",
    "options": [
      "返回 500，因为 fetch 必须接受 req 参数",
      "纯文本 'ok'，状态码 201",
      "由于 Response.json 只能异步使用，它会挂起",
      "200 OK，响应体为 {\"ok\":true}，内容类型为 JSON"
    ],
    "correctIndex": 3,
    "explanation": "Response.json 会将对象序列化，设置 application/json 内容类型，并默认使用状态码 200。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "在 Bun.serve({ port: 0, fetch(req){...} }) 中，如何得知最终选中的端口？",
    "options": [
      "查看 Bun.serve 返回对象上的 server.port（以及 server.url）",
      "查看处理器内的 req.port",
      "Bun.env.PORT 会被自动设置为该端口",
      "无法得知；0 依然是 0"
    ],
    "correctIndex": 0,
    "explanation": "当端口为 0 时，操作系统会选一个空闲端口，并通过 Bun.serve 返回值的 server.port 暴露出来。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "给定 `server.upgrade(req, { data: { user: 'Ada' } })` 成功，在 open/message 处理器中 `ws.data.user` 是什么？",
    "options": [
      "undefined；data 只能在 fetch 中读取",
      "整个 Request 对象",
      "'Ada' —— 升级时为该套接字附加的数据",
      "仅在第一条消息时为 'Ada'"
    ],
    "correctIndex": 2,
    "explanation": "升级时的数据会随连接传递，并通过 ws.data 暴露给 websocket 回调。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "如果 note.txt 内容为 `hi`，`await Bun.file('note.txt').text()` 会做什么？",
    "options": [
      "返回 BunFile 本身",
      "兑现为从文件读取的字符串 \"hi\"",
      "因为 Bun.file 仅支持同步操作而抛错",
      "返回字节的 Uint8Array"
    ],
    "correctIndex": 1,
    "explanation": ".text() 会异步读取惰性的 BunFile，并将其解码为 UTF-8 字符串。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "`await Bun.write('a/b/c.txt', 'hello')` 返回什么？",
    "options": [
      "undefined；Bun.write 返回 void",
      "字符串 'OK'",
      "因为 a/b 不存在而抛错",
      "已写入的字节数（5），并在需要时创建 a/b 文件夹"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write 会兑现为写入的字节数，并自动创建缺失的父目录。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "在 bun:test 中，这个测试会通过吗？expect(2 + 2).toBe(4)",
    "options": [
      "会，toBe 对相等的原始值通过",
      "不会，bun:test 需要 async 函数",
      "不会，expect 必须先被 await",
      "它会失败，因为 toBe 是 Jest 专属的"
    ],
    "correctIndex": 0,
    "explanation": "2 + 2 的计算结果为 4，且 Object.is(4, 4) 为 true，因此测试通过。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "这个测试会通过吗？const a = { x: 1 }; expect(a).toBe({ x: 1 });",
    "options": [
      "会，toBe 会深度比较对象",
      "会，因为两个对象的字符串化结果相同",
      "不会 —— toBe 按引用比较（Object.is），而两个对象字面量是不同的引用",
      "它会抛出 Bun 专属的错误"
    ],
    "correctIndex": 2,
    "explanation": "结构比较请使用 toEqual；toBe 要求完全是同一个引用。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "在 `bun run app.ts` 下运行这段代码会成功吗？const n: number = 'oops' as unknown as number; console.log('ran');",
    "options": [
      "它会在运行前因 TypeScript 错误而失败",
      "它会打印 'ran' —— 尽管存在不安全的强制类型转换，Bun 也只剥离类型不做类型检查",
      "它会打印 undefined，因为 n 被擦除了",
      "Bun 会插入运行时检查并抛错"
    ],
    "correctIndex": 1,
    "explanation": "类型注解和强制类型转换都会被擦除；bun run 在运行时不会校验这种撒谎的强制转换是否安全。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "`new Bun.Transpiler({loader:'ts'}).transformSync('const x: number = 1;').code` 大致包含什么代码？",
    "options": [
      "未改动的原始 TypeScript",
      "带有 var 和 function 包装的 ES5 代码",
      "一个运行时错误字符串",
      "去掉 `: number` 注解后的 JavaScript，例如 `const x = 1;`"
    ],
    "correctIndex": 3,
    "explanation": "转译器会剥离类型注解，并返回纯 JavaScript 代码。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "在项目中运行 `bun add -d vitest` 后，package.json 会有什么变化？",
    "options": [
      "\"vitest\" 会出现在 devDependencies 中",
      "\"vitest\" 会出现在 dependencies 中",
      "什么都不变；-d 只是下载得更快",
      "package.json 会被 bun.lockb 取代"
    ],
    "correctIndex": 0,
    "explanation": "-d 标志会把该包记录为 devDependency，同时完成安装。",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "使用 Bun.build({ entrypoints:['./a.ts'], outdir:'./out', external:['pg'] }) 时，a.ts 中的 `import pg from 'pg'` 在输出 bundle 中会怎样？",
    "options": [
      "pg 会被打包并 tree-shaking",
      "由于 pg 未被列为入口点，构建会失败",
      "该导入会保留为外部导入，在运行时解析",
      "pg 会被替换为一个空的桩对象"
    ],
    "correctIndex": 2,
    "explanation": "external 会把这些模块排除在 bundle 之外，在 bundle 运行时再去加载它们。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "`new Response('hello', { status: 201 })` 作为 Bun.serve 回复时会产生什么？",
    "options": [
      "由于 Bun 覆盖了它，状态码为 200",
      "状态码为 201，响应体为 'hello'",
      "会报错：状态码必须在服务器上设置",
      "仅在测试中响应体 'hello' 的状态码才是 201"
    ],
    "correctIndex": 1,
    "explanation": "Response 的选项会把状态码/头/响应体原封不动地通过 Fetch API 传递。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "给定路由：{ '/users/:id': req => new Response(req.params.id) }，GET /users/42 会返回什么响应体？",
    "options": [
      "字面上的 ':id'",
      "undefined（params 只能配合路由库使用）",
      "404，因为 :id 路由需要 Express",
      "'42'"
    ],
    "correctIndex": 3,
    "explanation": "Bun.serve 的路由模式会把路径参数暴露在 req.params 上。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "在 Bun.serve 的 fetch 处理器中，如何读取 JSON 请求体？",
    "options": [
      "await req.json()",
      "req.json() 同步返回解析后的对象",
      "Bun.parseBody(req)，然后读取 req.body",
      "不 await 就调用 req.body.json()"
    ],
    "correctIndex": 0,
    "explanation": "请求体是流；req.json() 是异步的，必须被 await。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "NODE_ENV=production 且 .env.production 设置 MODE=prod，而 .env 设置 MODE=dev。用 bun run 时 process.env.MODE 是什么？",
    "options": [
      "dev —— 通用 .env 始终优先",
      "两个值被拼接起来",
      "prod —— 对该键而言，特定于 NODE_ENV 的文件优先于通用 .env",
      "除非传入 --env-file，否则为 undefined"
    ],
    "correctIndex": 2,
    "explanation": "Bun 会在加载 .env 的同时加载 .env.<NODE_ENV>，且特定文件优先级更高。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "在 Bun（以及现代 Node）中，`import.meta.dir` 给你的是什么？",
    "options": [
      "始终是当前工作目录的名称",
      "当前模块文件所在的绝对目录路径",
      "一个 Bun 专属的、列出已加载模块的对象",
      "Bun 文档的 URL"
    ],
    "correctIndex": 1,
    "explanation": "import.meta.dir 是当前模块所在的目录，适合用来定位同目录下的文件。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "来自 bun:sqlite 的 `new Database(':memory:')` 创建了什么？",
    "options": [
      "项目根目录下一个字面名为 :memory: 的文件",
      "本机所有进程共享的一个数据库",
      "会报错；必须提供文件名",
      "一个私有的内存数据库，连接关闭后即消失"
    ],
    "correctIndex": 3,
    "explanation": "':memory:' 是 SQLite 用于临时内存数据库的特殊名称，常用于测试。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "在 bun:sqlite 中，当 fn 抛错时 db.transaction(fn)() 会做什么？",
    "options": [
      "fn 内部所做的所有写入都会回滚，错误会继续向外传播",
      "抛错之前的写入会保持已提交",
      "Bun 会记录错误并将其吞掉",
      "它会自动重试 fn 三次"
    ],
    "correctIndex": 0,
    "explanation": "事务辅助函数在成功时会提交、在异常时会回滚，从而让多语句更新具有原子性。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "给定 dlopen 中 returns:'i32'、args:['i32','i32'] 的 `sum` 函数，对于 C 语言的 sum 函数，lib.symbols.sum(2, 3) 的计算结果是什么？",
    "options": [
      "字符串 '5'",
      "一个解析为 5 的 Promise",
      "5，作为 JavaScript 数字",
      "在 await 之前为 undefined"
    ],
    "correctIndex": 2,
    "explanation": "FFI 调用是同步的，会把 C 的 int32 结果转换为 JS 数字。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "为什么在 bun:ffi 中要为返回 char* 的函数声明 FFIType.cstring？",
    "options": [
      "所有参数包括数字都需要 cstring",
      "这样 Bun 能自动把返回的 C 字符串指针转换成 JavaScript 字符串",
      "它负责分配共享库",
      "没有它，函数完全无法被调用"
    ],
    "correctIndex": 1,
    "explanation": "cstring 返回类型会告诉 Bun 读取指针处以空字符结尾的字符串，并将其作为 JS 字符串返回。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "`new Bun.Glob('*.ts').match('app.ts')` 返回什么？",
    "options": [
      "'app.ts'",
      "undefined",
      "它会抛错，因为 match 只能异步使用",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Glob.match 会同步把单个路径与模式进行匹配测试。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "如何用 Bun.Glob 列出匹配 '**/*.test.ts' 的文件？",
    "options": [
      "for await (const path of glob.scan({ cwd: '.' })) ...",
      "只能用 glob.scan().then(paths => ...)",
      "Bun.Glob.list('**/*.test.ts') 返回字符串",
      "在 Bun 中只能用 fs.readdir"
    ],
    "correctIndex": 0,
    "explanation": "Glob.scan 返回匹配路径的异步迭代器；用 for await...of 来消费它。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Bun.hash('hello') 返回什么？",
    "options": [
      "类似加密哈希的十六进制字符串",
      "一个必须 await 的 Promise<number>",
      "一个数字（快速的非加密哈希，默认是 wyhash）",
      "undefined；哈希需要 node:crypto"
    ],
    "correctIndex": 2,
    "explanation": "Bun.hash 是一个同步、非常快的 32 位哈希，适用于哈希映射/缓存，不能用于密码或安全令牌。",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "在 Bun 下运行的普通服务器/面向浏览器目标的代码中，`typeof Bun` 是什么？",
    "options": [
      "'undefined'；Bun 全局对象只存在于命令行中",
      "'object' —— Bun 全局命名空间存在",
      "'function'，因为 Bun 是可调用的",
      "它会抛出 ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "在 Bun 运行时下，Bun 全局对象是存在的；可以通过 typeof Bun !== 'undefined' 进行特性检测。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "在 Bun shell 中，await $`echo hello`.text() 会做什么？",
    "options": [
      "打印 hello，并且仅返回 shell 进程对象",
      "因为 $ 需要 shell 插件而抛错",
      "返回 'hello\\n'，始终保留尾随换行",
      "通过 Bun 的 shell 运行 echo，并兑现为已去除空白的 stdout 字符串 'hello'"
    ],
    "correctIndex": 3,
    "explanation": "Bun.$ 是一个以标签模板字面量方式工作的 shell；.text() 以字符串形式收集 stdout（已去除首尾空白）。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "如何阻止 Bun.$ 中失败的 shell 命令抛错？",
    "options": [
      "在 await 前链式调用 .nothrow()，然后检查 exitCode",
      "唯一方法是使用 try/catch 包裹",
      "把 { throws: false } 作为第一个参数传入",
      "Bun.$ 在非零退出时从不抛错"
    ],
    "correctIndex": 0,
    "explanation": "默认情况下，Bun.$ 在非零退出时会抛错；.nothrow() 会返回 ShellOutput，以便你检查 result.exitCode。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "主线程如何向用 new Worker('./w.ts') 创建的 Bun Worker 发送值？",
    "options": [
      "worker.send(value) 是 Bun 专属的方法",
      "向 worker.stdin 写入",
      "worker.postMessage(value)；Worker 通过 self.onmessage 监听",
      "任何消息都需要使用 SharedArrayBuffer"
    ],
    "correctIndex": 2,
    "explanation": "Worker 使用标准的 postMessage/onmessage 消息机制，在线程之间传递克隆后的数据。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "当 Bun.serve 的 fetch 处理器抛出未捕获错误且未设置错误处理器时，会发生什么？",
    "options": [
      "整个 Bun 进程立即崩溃",
      "Bun 对该请求返回 500 响应并记录错误；服务器继续运行",
      "该请求会一直挂起，直到 idleTimeout 触发",
      "Bun 会自动重启该 Worker"
    ],
    "correctIndex": 1,
    "explanation": "未捕获的处理器错误会变成 500 响应（可通过 error 选项自定义），而不会把服务器打挂。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "如何在代码中优雅地关闭 Bun.serve 服务器？",
    "options": [
      "像 node:http 一样调用 server.close()，这是唯一方法",
      "只能调用 process.exit()",
      "Bun.shutdown(server)",
      "await server.stop()"
    ],
    "correctIndex": 3,
    "explanation": "server.stop() 会停止接受新连接，并（默认情况下）让进行中的请求完成；stop(true) 则会强制关闭连接。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "在 websocket 消息处理器中，如何只回复发送者 ws 本人？",
    "options": [
      "ws.send(message)",
      "server.publish('*', message)",
      "ws.emit('reply', message)",
      "ws.reply(message)（不存在这样的方法）"
    ],
    "correctIndex": 0,
    "explanation": "ws.send 只投递给那一个套接字；publish/subscribe 则向主题成员广播。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "在 Bun 中无参数调用 ws.close() 会做什么？",
    "options": [
      "发送字面文本 'close'",
      "从所有主题退订但保持套接字打开",
      "使用默认关闭码（1000，正常关闭）关闭连接",
      "因为必须提供关闭码，所以会抛错"
    ],
    "correctIndex": 2,
    "explanation": "未提供关闭码/原因时，ws.close() 会以 1000 代码优雅地结束连接。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "对于包含 {\"a\":1} 的文件，await Bun.file('data.json').json() 返回什么？",
    "options": [
      "原始字符串 '{\"a\":1}'",
      "解析后的对象 { a: 1 }",
      "再次返回一个 BunFile",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": ".json() 会读取并做 JSON 解析 BunFile 的内容；如果 JSON 无效则会拒绝。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "在 Bun.serve 中将 Bun.file('./logo.png') 直接传给 new Response(...) 时，会发送什么内容类型？",
    "options": [
      "始终是 application/octet-stream",
      "text/html",
      "对文件不设置内容类型",
      "根据 .png 扩展名推断的 image/png（file.type）"
    ],
    "correctIndex": 3,
    "explanation": "BunFile 会把推断出的 MIME 类型带入 Response，因此静态文件能被正确地提供服务。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "`bun run` 在拿到的是 package.json 脚本名而不是文件时做什么？例如：bun run dev",
    "options": [
      "它会像 npm run 一样，执行 package.json scripts 中 'dev' 脚本的命令",
      "它会打包项目并对其提供服务",
      "它会运行根目录下的 dev.js 文件",
      "它会失败；bun run 只接受文件"
    ],
    "correctIndex": 0,
    "explanation": "bun run <script> 与 npm run 等价，会执行 package.json 中的脚本（包括生命周期便利功能）。",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "在 CI 中，你在带有 workspaces 的 monorepo 根目录运行 `bun install`。会安装哪些内容？",
    "options": [
      "只安装根包自身的依赖",
      "在你 cd 进入每个 workspace 之前什么都不装",
      "根目录和所有 workspace 包的依赖，都会链接到共享的 node_modules 布局中",
      "只安装生产依赖"
    ],
    "correctIndex": 2,
    "explanation": "Bun 理解 workspaces 字段，并一次性安装整个 workspace 树。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "如果省略 outdir，Bun.build({ entrypoints:['./index.ts'] }) 返回什么？",
    "options": [
      "一个错误：outdir 是必填项",
      "一个结果对象，其 outputs 数组保存了内存中的 bundle（以 Blob 形式），不会写入文件",
      "默认写入到 ./dist 的文件",
      "undefined；你必须使用命令行"
    ],
    "correctIndex": 1,
    "explanation": "未设置 outdir 时不会写入磁盘；请在程序中消费 result.outputs（或失败时的 result.logs）。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "带有 JSX 的 .tsx 文件在 bun run 下运行时，由什么来转换 JSX？",
    "options": [
      "什么都不转换；JSX 留给浏览器解析",
      "Bun 自动启动的一个独立 Babel 步骤",
      "React 本身在运行时的转换",
      "Bun 的转译器，默认使用自动 JSX 运行时（可通过 tsconfig/jsconfig 的 jsx 设置配置）"
    ],
    "correctIndex": 3,
    "explanation": "Bun 在加载 .tsx 文件时会转译 JSX，并遵守 tsconfig 中的 jsx: react-jsx 等风格设置。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "给定 test('x', () => { expect(mockFn).toHaveBeenCalledTimes(1); })，此前已调用过一次 mockFn()，且 mockFn = mock(() => {})，会发生什么？",
    "options": [
      "断言通过；mock() 记录了调用次数",
      "它会失败，因为 bun:test 的 mocks 需要 Jest",
      "仅当 mockFn 是 async 时才会通过",
      "Bun 不支持 toHaveBeenCalledTimes"
    ],
    "correctIndex": 0,
    "explanation": "来自 bun:test 的 mock() 会创建可调用的模拟函数，跟踪调用次数/实例，以供 toHaveBeenCalledTimes 之类的断言使用。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "给 `bun test` 添加 --watch 会做什么？",
    "options": [
      "跨 CPU 核心并行运行测试",
      "仅运行自上次提交以来变更的测试一次",
      "每当被监听的文件变更时，重新运行受影响的测试",
      "启用覆盖率报告"
    ],
    "correctIndex": 2,
    "explanation": "--watch 会让运行器保持存活，并在文件变更时重新运行测试，就像 bun run --watch 一样。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "在 Bun 中，`import fs from 'node:fs'` 对于典型的文件操作能工作吗？",
    "options": [
      "不能，node: 导入在 Bun 中始终会抛错",
      "能 —— Bun 已实现 node:fs（同步和 promises API 都得到广泛支持）",
      "只有 fs.readFileSync 能工作，其余都会抛错",
      "你必须为 fs 安装一个 npm 垫片"
    ],
    "correctIndex": 1,
    "explanation": "Bun 实现了包括 node:fs 在内的常见 Node 内置模块，因此 Node 风格的代码通常可以原样运行。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "把 Node 项目中的 `ts-node server.ts` 替换为 Bun 时，直接的等价写法是什么？",
    "options": [
      "bun build server.ts 然后 node dist.js",
      "仍然需要 bunx ts-node server.ts",
      "先用 tsc 编译，再用 bun run 运行 JS",
      "bun run server.ts（或仅 bun server.ts）"
    ],
    "correctIndex": 3,
    "explanation": "Bun 可以直接运行 TypeScript，省去了 ts-node/tsx 加载器的步骤。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "`bun build ./cli.ts --compile --outfile mycli` 生成什么？",
    "options": [
      "一个独立的原生可执行文件，包含你的入口点以及一份 Bun 运行时的副本",
      "一个 node_modules 的 zip 压缩包",
      "一个需要安装 Bun 才能运行的 JavaScript bundle",
      "一个 Docker 镜像"
    ],
    "correctIndex": 0,
    "explanation": "--compile 会嵌入运行时，使得单个二进制文件在目标机器上未安装 Bun 时也能运行。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "代码在会注入 PORT=8080 的平台上读取 process.env.PORT ?? 3000。如果不传入端口，Bun.serve({fetch}) 实际会用哪个端口？ ",
    "options": [
      "始终是 3000，Bun.serve 会忽略环境变量",
      "它会崩溃，因为 PORT 对于 Bun 不可识别、不是一个数字",
      "大概是 8080：当省略端口时，Bun.serve 本身也会尊重 $PORT",
      "会是 0（随机端口），因为 PORT 以奇怪的方式覆盖默认值"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve 会读取 $BUN_PORT/$PORT/$NODE_PORT 作为默认端口，与常见的 PaaS 行为一致。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "fetch 处理器：return new Response(null, { status: 204 }) —— 客户端会收到什么样的响应体？",
    "options": [
      "字符串 'null'",
      "状态码 204 No Content，响应体为空",
      "由于响应体不能为 null，Bun 会抛错",
      "Bun.serve 会把 204 转换为 200"
    ],
    "correctIndex": 1,
    "explanation": "响应体为 null 且状态码为 204 是 Fetch API 中表示无内容的合法用法。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "db.query('SELECT ? AS v').get(7) 返回哪种形态？",
    "options": [
      "直接返回未被包裹的 7",
      "像 .all() 一样返回 [{ v: 7 }]",
      "Promise<{v:7}>",
      "{ v: 7 } —— 一个单行对象（当没有匹配行时则为空一类的 null/undefined）"
    ],
    "correctIndex": 3,
    "explanation": ".get() 返回第一个匹配行中以列名作为键的行对象。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "在 `bun run app.ts hello` 下，Bun.argv[0] 是什么？",
    "options": [
      "Bun 可执行文件的路径/名称（argv[0] 是运行时二进制文件，不是你的脚本）",
      "'app.ts'",
      "'hello'",
      "'run'"
    ],
    "correctIndex": 0,
    "explanation": "和 Node 一样，argv[0] 是可执行文件；你的脚本路径是 argv[1]，之后才是用户参数。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "为什么 Bun 在运行小型脚本时，其启动速度往往比 Node 更快？",
    "options": [
      "Bun 会永久地把每个脚本预编译到磁盘上",
      "Bun 完全禁用了 JIT 引擎",
      "使用 Zig 编写的原生二进制、JavaScriptCore、快速的转译，以及对 TypeScript 无需单独的加载器/工具进程",
      "Bun 使用浏览器引擎运行脚本"
    ],
    "correctIndex": 2,
    "explanation": "Bun 的设计 —— 单一原生二进制、JSC 以及即时转译 —— 使得冷启动的开销保持很低。",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "以下哪一个是 Bun 专属的全局 API，而不是标准的 Web/Node API？",
    "options": [
      "fetch()",
      "用于密码哈希的 Bun.password.hash()",
      "TextEncoder",
      "setTimeout"
    ],
    "correctIndex": 1,
    "explanation": "Bun.password（bcrypt/argon2 哈希等）是 Bun 内置的，没有直接等价的 Node/Web 标准对应物。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Bun.main 有何作用？",
    "options": [
      "一个重启主线程的函数",
      "主 package.json 的内容",
      "git 中主分支的名称",
      "当前正在执行的入口模块的解析后路径"
    ],
    "correctIndex": 3,
    "explanation": "Bun.main 与入口文件的 import.meta.path 等价，便于相对其位置定位资源文件。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "在 bun run 期间，Bun 如何解析来自 tsconfig 的路径别名（如 @/*）？",
    "options": [
      "它读取 tsconfig.json 中的 paths/baseUrl，并在运行时解析这些别名",
      "别名会失效；你必须先打包",
      "只支持 webpack 别名",
      "别名需要一个运行时插件"
    ],
    "correctIndex": 0,
    "explanation": "Bun 的模块解析会遵循 tsconfig 中的 paths，因此在典型配置下，@/ 导入无需使用打包器即可工作。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Bun 运行 .ts 文件需要 tsconfig.json 吗？",
    "options": [
      "需要，没有 tsconfig.json 时 bun run 会报错",
      "仅对 JSX 项目强制要求存在 tsconfig.json",
      "不需要 —— 它默认采用一套合理的配置；存在 tsconfig.json 时会用它来调整行为",
      "必须先由 bunx tsc --init 生成 tsconfig.json"
    ],
    "correctIndex": 2,
    "explanation": "Bun 会以默认配置运行 TypeScript，并可顺带读取已有的 tsconfig.json 以获得 paths/JSX 选项。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "队友说 'Bun 支持 TypeScript，所以 CI 不再需要 tsc 了'。这里的陷阱是什么？",
    "options": [
      "Bun 确实检查类型，只是 CI 里只在周二检查",
      "Bun 只剥离类型而不检查类型，因此除非你仍然运行 tsc/bunx tsc --noEmit，否则类型错误不会让 CI 失败",
      "tsc 只对 .tsx 需要，Bun 会检查 .ts",
      "Bun 的检查器默认仅在 CI 中忽略严格模式"
    ],
    "correctIndex": 1,
    "explanation": "运行时转译不等于类型检查；为了获得保证，请保留一个明确的 tsc --noEmit 步骤。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "对 Bun 的转译器而言，isolatedModules 风格的转译有什么含义？",
    "options": [
      "在任何文件运行之前，Bun 会加载整个程序图",
      "转译后所有文件共享一个作用域",
      "仅类型的重新导出为了安全会变成运行时导入",
      "每个文件都独立转译，不使用全程序的类型信息，这正是它快但无法进行跨文件类型移除小技巧的原因"
    ],
    "correctIndex": 3,
    "explanation": "逐文件转译是 Bun（以及 esbuild/SWC）快的代价：不做跨文件分析。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Bun.Transpiler 接受哪些 loader 名称来处理 TypeScript/JSX 输入？",
    "options": [
      "'ts' 表示 TypeScript，'tsx' 表示带 JSX 的 TypeScript（另有 'js'/'jsx'）",
      "只接受较长的名字 'typescript' 和 'javascript'",
      "'node' 和 'browser'",
      "loader 名称是带点的扩展名，如 '.ts'"
    ],
    "correctIndex": 0,
    "explanation": "loader 决定如何解析源码：ts 会剥离类型，tsx 还会转换 JSX。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "与浏览器默认目标相比，Bun.build 中的 `target: 'bun'` 改变了什么？",
    "options": [
      "它会为旧浏览器转译到 ES5",
      "它会强制使用 CommonJS 输出",
      "模块解析优先选用 Bun 条件，保留 Bun 全局对象/bun:* 内置模块，输出会标记为 Bun 运行时并加上 // @bun 注释",
      "它会删除 node_modules 中的全部代码"
    ],
    "correctIndex": 2,
    "explanation": "target 决定导出条件和运行时假设；target 'bun' 会针对在 Bun 本身下运行进行优化。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Bun.build 中的代码分割（`splitting: true`）启用了什么？",
    "options": [
      "默认情况下每一次导入都会变成一个单独的 HTTP 请求",
      "多个入口点之间的共享代码会被抽取为按需加载的 chunk 文件",
      "CSS 按组件拆分",
      "每个 chunk 都会生成类型声明"
    ],
    "correctIndex": 1,
    "explanation": "代码分割通过输出公共 chunk，避免在各入口 bundle 中重复共享模块。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "哪个选项可以注入诸如 process.env.NODE_ENV 替换这样的构建时常量？",
    "options": [
      "envReplace: ['NODE_ENV']",
      "globals: { NODE_ENV: 'production' }",
      "inject: { NODE_ENV: 'production' }",
      "define: { 'process.env.NODE_ENV': '\"production\"' }"
    ],
    "correctIndex": 3,
    "explanation": "define 会把标识符/全局路径映射为打包时内联的代码片段，从而启用死代码消除。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Bun.build 提供哪些 sourcemap 选项？",
    "options": [
      "'none'（默认）、'linked'、'external' 和 'inline'",
      "只有 'inline'",
      "只有名为 .map.js 的外部文件",
      "没有 —— Bun 不支持 sourcemap"
    ],
    "correctIndex": 0,
    "explanation": "sourcemap 控制是否/如何把 .map 文件输出到 bundle 旁边以便调试。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "如何让 Bun 的打包器把 .txt 导入内联为字符串？",
    "options": [
      "没有插件时导入 .txt 始终会报错",
      "使用 target:'bun' 启用文本导入",
      "默认的 text loader 已经这样做了；或可配置 loader: { '.txt': 'text' }",
      "先把文件重命名为 .json"
    ],
    "correctIndex": 2,
    "explanation": "在打包代码中，文本文件会被默认的 text loader 内联为字符串。",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Bun.build 的 naming/publicPath 这对选项控制什么？",
    "options": [
      "Bun.serve 中的 HTTP 路由名称",
      "输出文件名（如 [name]-[hash].[ext] 这类标记）以及资源/chunk 引用前附加的 URL 前缀",
      "bun.lock 中的 npm 包命名",
      "测试文件的命名模式"
    ],
    "correctIndex": 1,
    "explanation": "naming 模板决定生成的文件名；publicPath 为资源/chunk 的引用添加前缀，例如指向 CDN。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Bun.serve 默认绑定到的主机名是什么？",
    "options": [
      "仅 127.0.0.1",
      "每次启动时通过 DNS 解析的 localhost",
      "来自 os.hostname() 的机器主机名",
      "0.0.0.0（所有 IPv4 接口），除非设置了 hostname"
    ],
    "correctIndex": 3,
    "explanation": "默认情况下，Bun.serve 会监听 0.0.0.0；若要仅限本机回环，请设置 hostname: '127.0.0.1'。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Bun.serve 的 idleTimeout 选项控制什么？",
    "options": [
      "一个连接在没有数据发送/接收的情况下可以空闲多久，之后 Bun 才会关闭它；默认 10，0 表示禁用",
      "fetch 处理器总共可以运行多长时间的硬上限",
      "仅对外发出的 fetch() 调用的 TCP 保活",
      "仅 WebSocket 的 ping 间隔"
    ],
    "correctIndex": 0,
    "explanation": "idleTimeout 防范挂起或慢速客户端；长连接的流通常需要调大它或按请求禁用。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Bun.serve 处理器如何高效地提供静态文件？",
    "options": [
      "必须把文件读为文本再手动包装成 Response",
      "只能使用 express.static 中间件",
      "把 Bun.file(path) 作为 Response 体返回；Bun 会设置内容类型/长度，并可使用 sendfile",
      "对静态文件重定向到 node:http 服务器"
    ],
    "correctIndex": 2,
    "explanation": "返回 BunFile 能让 Bun 以正确的头信息流式发送/发送该文件，而不必把内容作为字符串加载进来。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Bun.serve 启动后 server.url 给你什么？",
    "options": [
      "最后一个接收到的请求的 URL",
      "表示服务器基础地址的 URL 对象，例如 http://localhost:3000/",
      "一个必须作为 fetch() 唯一合法参数传入的字符串",
      "除非端口明确给出，否则为 undefined"
    ],
    "correctIndex": 1,
    "explanation": "server.url 反映实际绑定的协议/主机/端口，包括 port: 0 时随机选中的端口。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "在 Bun.serve 的 routes 对象中，按方法分发的处理器如何表达？",
    "options": [
      "routes: { 'GET /api/posts': handler }，只能是字符串键",
      "你必须使用一个单独的 if (req.method) 链；routes 不能按方法区分",
      "按方法路由要求 routes 选项是数组",
      "routes: { '/api/posts': { GET: handler, POST: handler } }"
    ],
    "correctIndex": 3,
    "explanation": "routes 映射同时支持普通处理器和按 HTTP 方法区分的处理器对象。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "像 '/api/*' 这样的通配符路由在 Bun.serve 的 routes 中做什么？",
    "options": [
      "匹配 /api/ 下未被更早、更具体路由命中的任何路径",
      "仅匹配字面路径 '/api/*'",
      "启动时抛错；通配符需要路由库",
      "匹配包括其他前缀在内的所有 URL"
    ],
    "correctIndex": 0,
    "explanation": "通配符模式在尝试具体路由之后，为其前缀提供一个兜底的 catch-all。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "如何在 Bun.serve 中为抛出的错误自定义错误响应？",
    "options": [
      "把每一个处理器都用 try/catch 包裹 —— 没有相关选项",
      "仅设置 process.on('uncaughtException')",
      "在 Bun.serve 选项中传入一个返回 Response 的 error(error) 处理器",
      "错误无法自定义；Bun 始终会发送其默认页面"
    ],
    "correctIndex": 2,
    "explanation": "error 选项会集中处理错误响应，例如记录日志并返回 JSON 格式的 500。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "如果对非 WebSocket 的 HTTP 请求调用 server.upgrade(req) 会发生什么？",
    "options": [
      "它总会同步地抛错",
      "它会返回 false，且连接不会被升级；你的处理器应当回落到一个普通 Response",
      "它仍会升级为一个空套接字",
      "Bun 会导致 Worker 崩溃"
    ],
    "correctIndex": 1,
    "explanation": "upgrade() 会通过布尔返回值报告成功/失败；在假定套接字存在之前先检查它。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "ws.subscribe(topic) 做什么？",
    "options": [
      "让服务器订阅一个网络信息源",
      "向操作系统注册一个主题",
      "除非只在 open 内调用，否则抛错",
      "把当前套接字加入一个主题组，使针对该主题的 publish 调用能送达它"
    ],
    "correctIndex": 3,
    "explanation": "主题订阅是 Bun WebSocket 广播所使用的发布/订阅分组机制。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "在 Bun 中，ws.send 可以接受哪些负载类型？",
    "options": [
      "字符串、Buffer/TypedArray、ArrayBuffer 和 Blob",
      "只接受 JSON 对象并自动字符串化",
      "只接受字符串；二进制数据需要另一个 API",
      "流式发送分块的函数"
    ],
    "correctIndex": 0,
    "explanation": "ws.send 接受文本或二进制数据类型；对象必须由你自行序列化（例如 JSON.stringify）。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "对于典型应用代码，Bun.write 与 node:fs 的 writeFile 相比如何？",
    "options": [
      "在所有场景下签名都完全相同",
      "Bun.write 不能写入字符串",
      "层次更高：接受 Blob/Response/BunFile 来源，创建父目录，并返回已写入的字节数",
      "node:fs 在 Bun 中不存在，因此 Bun.write 是唯一选择"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write 是更符合人体工学的 Bun 原生写入器；node:fs 仍可用于兼容性代码。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "BunFile 建立在哪个底层 Web 标准之上？",
    "options": [
      "仅 Node 的 fs.ReadStream",
      "Blob API —— BunFile 扩展/使用 Blob 语义，因此才有 .text()/.arrayBuffer()/.stream()/.type/.size",
      "仅浏览器中的 File System Access API",
      "仅 JSON 存储"
    ],
    "correctIndex": 1,
    "explanation": "BunFile 是以文件路径为支撑的 Blob，这正是它能接入 Response 和 fetch 请求体的原因。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "BunFile.size 报告什么？",
    "options": [
      "路径字符串的长度",
      "文件中的行数",
      "在文件被读取之前为 undefined",
      "文件的字节大小（来自 stat，无需读取内容）"
    ],
    "correctIndex": 3,
    "explanation": "size 是来自文件系统的元数据，无需加载内容即可获得。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "当 sql 含有 '?' 占位符时，db.query(sql).all() 如何处理 SQL 注入？",
    "options": [
      "传入 .all(...) 的值会被绑定为参数，绝不会被拼入 SQL 文本",
      "值会被字符串拼接，然后由 Bun 加上引号",
      "占位符会在解析前被重写为字符串字面量",
      "'.all' 会经过一个转义引号的消毒器"
    ],
    "correctIndex": 0,
    "explanation": "在 bun:sqlite 中，带绑定参数的预处理语句是防注入的正确模式。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "new Database 的 `readonly` 选项做什么？",
    "options": [
      "让内存缓存变为只读",
      "禁用 WAL 模式",
      "以只读方式打开数据库；写入会抛错",
      "如果文件不存在则创建，然后将其锁定"
    ],
    "correctIndex": 2,
    "explanation": "readonly: true 适用于绝不能修改数据库文件的副本/工具。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "如何在 bun:sqlite 中运行多语句的 schema 初始化？",
    "options": [
      "db.query(...).all() 会隐式运行 DDL",
      "db.exec('CREATE TABLE ...; CREATE INDEX ...')（单语句可用 db.run）",
      "`await db.migrate()` 是内置功能",
      "每个 Database 终生只允许一条语句"
    ],
    "correctIndex": 1,
    "explanation": "exec 可运行可能包含多条语句的 SQL，适合迁移/初始化 schema 时使用。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "为什么要避免把含有密钥的 .env 文件提交到 git？",
    "options": [
      "如果 .env 被提交，Bun 会拒绝运行",
      ".env 文件会覆盖 CI 密钥，让仓库更安全",
      "Git 只在使用 Bun 时默认加密 .env",
      "任何能访问仓库的人都能看到泄露的密钥；而且 Bun 会自动加载 .env，很容易不小心把它们一起打包发送出去"
    ],
    "correctIndex": 3,
    "explanation": "请提交带有占位符的 .env.example 模板，并把真实的 .env（及密钥）排除在版本控制之外。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "除 .env 外，Bun 运行时在用户代码前还会预加载什么？",
    "options": [
      "可选地，通过命令行 --preload/-r 或 bunfig.toml 的 preload 字段传入的脚本",
      "整个 node_modules 树",
      "自动加载的 dotenv 包",
      "什么都不会；preload 是 Jest 的功能"
    ],
    "correctIndex": 0,
    "explanation": "--preload/初始化文件（也可在 bunfig.toml 中配置）会在入口点前运行，通常用于测试初始化或调整环境变量。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "`bun install --production` 做什么？",
    "options": [
      "在 .env 文件中强制使用生产环境的 NODE_ENV",
      "从生产注册表的镜像安装包",
      "只安装 dependencies（省略 devDependencies）—— 这是生产部署的典型做法",
      "如果 package.json 中有 devDependencies 则会失败"
    ],
    "correctIndex": 2,
    "explanation": "--production 会从安装中剪除仅开发用的包，从而精简 CI/生产镜像。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "为什么 Bun 在 CI 中用 --frozen-lockfile 时会因 lockfile 不匹配而拒绝/失败？",
    "options": [
      "因为在 CI 中更新 lockfile 物理上不可能",
      "为了保证安装结果与已提交的 lockfile 完全一致，而不是任由它漂移",
      "冻结模式会禁用缓存",
      "它仅是一种防恶意注册表的安全功能"
    ],
    "correctIndex": 1,
    "explanation": "可重现的安装能在流水线早期就发现 package.json 与 lockfile 的不一致。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "如何用 Bun 的包管理器全局安装一个包？",
    "options": [
      "bun install --global-all",
      "npm i -g 是唯一受支持的方式",
      "bun link <package> 全局安装",
      "bun add -g <package>（可执行文件会落到 Bun 的全局 bin 文件夹中）"
    ],
    "correctIndex": 3,
    "explanation": "-g 会安装到 Bun 的全局安装位置，使其二进制文件可通过 PATH 使用。",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "`bun update` 做什么？",
    "options": [
      "在 package.json 的版本范围内更新依赖，并重写 lockfile",
      "把 package.json 中所有的版本范围都改写为 latest",
      "仅更新 Bun 本身",
      "删除 node_modules 并拒绝重装"
    ],
    "correctIndex": 0,
    "explanation": "bun update 会根据语义化版本范围刷新已安装版本，并相应更新 lockfile。",
    "docUrl": "https://bun.sh/docs/pm/cli/update",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "在 bun:test 中，哪个生命周期钩子会在一个文件的所有测试之前运行一次？",
    "options": [
      "beforeEach",
      "setupSuite",
      "beforeAll",
      "preTest"
    ],
    "correctIndex": 2,
    "explanation": "beforeAll 会为该代码块运行一次；beforeEach/afterEach 包裹每个测试，afterAll 则在结束时运行。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "如何在 bun:test 中断言异步函数会拒绝？",
    "options": [
      "用 expect(promise).fails 代替 await",
      "await expect(promise).rejects.toThrow('...')",
      "try/catch 是唯一受支持的模式（没有 matcher）",
      ".rejects.toBeRejected() 是 Bun 专属的 matcher"
    ],
    "correctIndex": 1,
    "explanation": "Jest 风格的 .rejects/.resolves 修饰符可配合已 await 的 Promise/期望使用。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "在 bun:test 中，test.concurrent 做什么？",
    "options": [
      "在单独的进程中运行整个文件",
      "断言该测试是同步的",
      "在 CI 上跳过该测试",
      "把该测试标记为与同一文件中的其他并发测试并行运行"
    ],
    "correctIndex": 3,
    "explanation": "默认情况下同一文件中的测试顺序执行；test.concurrent 让相互独立的异步测试选择并行执行。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "来自 bun:test 的 spyOn(obj, 'method') 给你什么？",
    "options": [
      "一个包裹 obj.method 的 mock，它记录调用并默认穿透调用原方法",
      "一个始终为无操作桩的替代实现",
      "对象形状的快照",
      "仅通过 Jest 全局变量可用"
    ],
    "correctIndex": 0,
    "explanation": "spyOn 会包裹该方法、记录调用，并默认穿透调用，除非你用 mockImplementation 替换它。",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "在 bun:test 中如何更新快照？",
    "options": [
      "每次都手动删除 __snapshots__ 文件夹（不存在任何标志）",
      "快照会在每次运行时自动更新",
      "运行 bun test --update-snapshots（别名 -u）来重写已存储的快照",
      "仅设置 UPDATE_SNAPS=1"
    ],
    "correctIndex": 2,
    "explanation": "-u/--update-snapshots 标志会重新生成快照文件，使经审查的变更成为新的基准。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "在 bun:ffi 签名中传入 FFIType.fun 有何作用？",
    "options": [
      "把该函数标记为已弃用",
      "声明一个函数指针（回调）参数或返回值，例如在接受 JS 函数的 C 回调场景中使用",
      "把符号名转换为小写",
      "它只是 'function' 类型字符串的简写"
    ],
    "correctIndex": 1,
    "explanation": "回调函数/FFIType.fun 让 JS 函数能在调用期间被原生代码调用。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "在 Bun 中如何围绕 FFI 指针读写原始内存？",
    "options": [
      "只能再调用更多的 C 函数；JS 不能碰指针",
      "new SharedArrayBuffer 会自动包裹每个指针",
      "只能在调试构建中使用",
      "ptr()、toArrayBuffer(ptr, byteOffset, length) 等辅助函数，以及通过 FFIType.cstring 读取 C 字符串"
    ],
    "correctIndex": 3,
    "explanation": "bun:ffi 暴露了指针工具函数，但应优先使用带类型的签名（i32/f64/cstring/ptr），而非手动捅内存。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "什么时候应该优先选用 bun:ffi 而不是编写 Node-API 原生插件？",
    "options": [
      "当你需要快速、相对安全地调用已有的 C 库，无需编译插件，也无需处理每个平台 ABI 的 .node 构建时",
      "始终选它，哪怕面对复杂的有状态 C++ 对象也一样",
      "FFI 在所有情况下都能取代新的 WebAssembly 模块",
      "原生插件根本无法被 Bun 加载"
    ],
    "correctIndex": 0,
    "explanation": "dlopen 加带类型签名是供 C 库使用的轻量路径；复杂的对象生命周期可能仍需要真正的插件。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Bun 报告其对 Node 的兼容性主要是通过支持原生插件的哪种机制实现的？",
    "options": [
      "Bun 在 V8 中托管 Node 插件",
      "插件必须被转译为纯 JS",
      "Node-API (N-API) 支持，因此许多预构建的 .node 插件都能在 Bun 中加载",
      "原生插件被完全阻止"
    ],
    "correctIndex": 2,
    "explanation": "Bun 实现了 Node-API，所以 ABI 稳定的预构建版本往往无需重新编译即可工作。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "哪些类别的 Node API 是 Bun 中已知不完整或仅部分实现的？",
    "options": [
      "不支持 fs.readFile 和 path.join",
      "较为少见的角落，例如 node:http2 的部分内容、某些 inspector/worker_threads 细节以及很少使用的内置模块",
      "所有的 node: API 都缺失",
      "只有 crypto 是部分实现的，其余都是 100%"
    ],
    "correctIndex": 1,
    "explanation": "Bun 记录了在小众 API 上的兼容性缺口，同时对常用面覆盖良好。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "一个 Node 应用使用了 express。服务器通常的 Bun 迁移路径是什么？",
    "options": [
      "express 在任何情况下都不能在 Bun 上运行",
      "在任何东西运行之前，必须把 express 替换为 Bun.serve",
      "用 bun:ffi 桥接 express",
      "保留 express（node:http 在 Bun 下可以工作），或者把处理器重写为 Bun.serve 的 fetch 处理器以获得原生性能"
    ],
    "correctIndex": 3,
    "explanation": "Express 通常能通过 node:http 的兼容性在 Bun 上运行；采用 Bun.serve 是一项优化，而不是前提条件。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "迁移期间，哪些 Node 的标志/关注点在 Bun 中有直接等价物？",
    "options": [
      "--watch（nodemon 的替代品）、--env-file、用 bunfig.toml 配置、以及用于 Jest 风格套件的 bun test",
      "没有；迁移需要重写所有工具",
      "你必须原样保留 nodemon 和 ts-node",
      "Bun 特意移除了 watch 模式"
    ],
    "correctIndex": 0,
    "explanation": "Bun 内置了 watch 模式、环境文件加载和测试运行，以削减单独的开发工具。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Bun 应用的官方 Docker 镜像系列是什么？",
    "options": [
      "唯一的办法是使用 node:alpine 并手动拷贝 Bun",
      "由 Docker Inc. 直接发布的 bun/formal 镜像",
      "基于 Debian/Alpine 变体的 oven/bun 镜像（例如 oven/bun:1）",
      "不存在官方 Bun 镜像"
    ],
    "correctIndex": 2,
    "explanation": "oven/bun 是用于在容器中运行 Bun 的已发布镜像，与 oven-sh 的工具保持一致。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "在会注入 $PORT 的 PaaS 上，服务器代码在使用 Bun.serve 时应该避免什么？",
    "options": [
      "完全不读取 process.env.PORT",
      "无条件地硬编码 port: 3000；应省略 port 或读取 $PORT，以便使用平台分配的端口",
      "在 PaaS 上根本不要使用 Bun.serve",
      "仅绑定主机名 127.0.0.1"
    ],
    "correctIndex": 1,
    "explanation": "PaaS 路由希望你的应用位于其注入的 $PORT 上；省略 port 时，Bun.serve 会默认从 $PORT 取得端口。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "会输出什么？console.log(Bun.env === process.env)",
    "options": [
      "false —— 它们是两份独立的副本",
      "false —— Bun.env 是 undefined",
      "会抛错，因为两者都不能读取",
      "true —— 在 Bun 中，Bun.env 和 process.env 暴露的是同一个环境变量对象"
    ],
    "correctIndex": 3,
    "explanation": "两者指向同一环境，因此恒等比较为真。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Bun 运行这个 .ts 文件没有报错，但 tsc --noEmit 报错。差异原因是什么？const x: string = 42; console.log(x);",
    "options": [
      "Bun 只剥离类型；tsc 会真正检查类型，并指出number不可赋给string",
      "Bun 永远缓存了这个文件",
      "tsc 和 Bun 结论不同，是因为 Bun 转译成 JS 后用了字符串",
      "Bun 在运行时把字面量自动修正成 '42'"
    ],
    "correctIndex": 0,
    "explanation": "转译不是类型检查——bun run 只执行代码，而 tsc 负责验证类型。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "在 Bun.Transpiler 中，loader:'tsx' 与 loader:'ts' 相比改变了什么？",
    "options": [
      "ts 实际会启用 JSX，而 tsx 会禁用它",
      "loader 只影响磁盘上的 .tsx 文件扩展名",
      "tsx 还会转译 JSX 语法；ts 把 '<' 当作普通符号处理，不预期 JSX",
      "tsx 会做类型检查，ts 不会"
    ],
    "correctIndex": 2,
    "explanation": "当源码包含 JSX 时应选择 tsx，以便把元素转换成运行时调用。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Bun.build({entrypoints:['./index.ts'], outdir:'./out', minify:true}) —— out/index.js 有何特点？",
    "options": [
      "它只包含未经修改的 index.ts",
      "它是经过压缩的 bundle（标识符/空白已缩短），仍可按 target 由 Bun 或浏览器运行",
      "它是加密的",
      "它需要 --compile 才能执行"
    ],
    "correctIndex": 1,
    "explanation": "minify 在保持语义不变的情况下缩小输出体积。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "result = await Bun.build({entrypoints:['./missing.ts']}) —— 会发生什么？",
    "options": [
      "它会悄悄写出一个空 bundle",
      "它会去下载 missing.ts",
      "Bun 会自动创建一个存根入口",
      "Bun.build 会 reject/返回失败日志（result.success 为 false 并附消息），而不是写出输出"
    ],
    "correctIndex": 3,
    "explanation": "构建失败会以带文件/行号信息的日志或错误形式呈现；应检查 result.success/logs。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Handler：fetch(req){ return new Response(req.method); } —— GET /anything 返回的响应体是：",
    "options": [
      "'GET'",
      "undefined",
      "404，因为必须定义 routes",
      "字符串 'fetch'"
    ],
    "correctIndex": 0,
    "explanation": "req.method 是 HTTP 方法；任何路由都会进入这个兜底的 fetch 处理器。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "routes {'/users/:id': req=>new Response(req.params.id)}，请求 /users/abc/posts —— 匹配情况如何？",
    "options": [
      "params.id 变成 'abc/posts'",
      "/users/:id 匹配前缀并忽略其余部分",
      "该模式不匹配（多了个路径段），因此走 fallback fetch 或 404 处理",
      "启动时会抛路由错误"
    ],
    "correctIndex": 2,
    "explanation": "模式 /users/:id 正好有两个路径段；更长的路径需要通配符或不同的模式。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "async fetch(req){ const body = await req.json(); return Response.json(body); }，当 POST {\"n\":5} 时返回：",
    "options": [
      "原始 Request 流",
      "200 JSON {\"n\":5}，回显解析后的请求体",
      "未序列化的 req.json() 结果作为文本",
      "报错，因为 Response.json 需要状态码"
    ],
    "correctIndex": 1,
    "explanation": "await 会解析请求流；Response.json 把它重新序列化回去。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "open(ws){ ws.subscribe('room'); ws.send('hi'); } message(ws,msg){ ws.publish('room', msg); } —— 发布的消息由谁接收？",
    "options": [
      "只有发送者",
      "没有人；publish 需要用 server.publish",
      "所有主题的订阅者",
      "所有订阅了 'room' 的 socket，包括按文档中 ws.publish 的 publishToSelf 行为（已订阅时包含发送者自己）"
    ],
    "correctIndex": 3,
    "explanation": "按主题发布会风扇式送达订阅的 socket；文档说明 ws.publish 在已订阅时会同时发送给自己（publishToSelf 默认 true）。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "server.upgrade(req) 返回 false。fetch 接下来应做什么？",
    "options": [
      "返回一个普通 Response（例如 400/426 风格），而不是假设已有 socket",
      "仍然调用 ws.send",
      "故意抛错让处理器崩溃",
      "循环重试 upgrade"
    ],
    "correctIndex": 0,
    "explanation": "false 表示不是合法的升级请求（请求头不对），因此应走普通 HTTP 响应。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "await Bun.write('out.txt', Bun.file('in.txt')) 做了什么？",
    "options": [
      "写入字面量路径字符串 'in.txt'",
      "复制后删除 in.txt",
      "把 in.txt 的内容复制到 out.txt，用户代码无需把内容加载成字符串",
      "抛错；BunFile 不能用作来源"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write 接受 BunFile 作为来源，并把它流式/复制到目标位置。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "const f = Bun.file('nope.txt'); console.log(typeof f.text) —— 输出什么？文件不存在的错误何时出现？",
    "options": [
      "创建 BunFile 时就抛错，什么都不会输出",
      "'function' —— 创建 BunFile 是惰性的；通过 .text() 读取时才会失败（ENOENT）",
      "文件不存在前一直是 'undefined'",
      "输出 'object'，读取时从缓存返回 'nope.txt' 的内容"
    ],
    "correctIndex": 1,
    "explanation": "BunFile 会推迟 I/O；错误出现在 await 读取时，而不是构造时。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "db.query('SELECT 1 AS one').get() 返回：",
    "options": [
      "1（裸数字）",
      "[{ one: 1 }]",
      "undefined",
      "{ one: 1 }"
    ],
    "correctIndex": 3,
    "explanation": ".get() 返回按别名作为键的单个行对象。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "db.query('INSERT INTO t(name) VALUES (?)').run('Ada') 后查看 lastInsertRowid —— 首次向空的自增表插入时它是什么？",
    "options": [
      "通常是 1（第一行行号 rowid），记录在 run 的结果上",
      "'Ada'",
      "一直是 undefined",
      "一个新的 UUID 字符串"
    ],
    "correctIndex": 0,
    "explanation": "SQLite 的 rowid 从第一行开始为 1；.run 会暴露 lastInsertRowid。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "不安全的写法：db.query(`SELECT * FROM u WHERE id=${id}`).all()，其中 id='1 OR 1=1' —— 结果如何？",
    "options": [
      "Bun 会自动对模板字面量做清洗",
      "SQLite 会拒绝 LIMIT 这类位置中的数字",
      "注入的 SQL 会执行，并可能返回所有行 —— 经典的 SQL 注入；应使用 ? 占位符",
      "什么也不会发生；.all() 遇到插值会抛错"
    ],
    "correctIndex": 2,
    "explanation": "用字符串拼装 SQL 是可注入的；使用 ? 的绑定参数才是安全的做法。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Shell：API_URL=https://shell.example bun run app.ts；.env 中有 API_URL=https://env.example。process.env.API_URL 是：",
    "options": [
      "https://env.example —— .env 获胜",
      "https://shell.example —— 已存在的环境变量优先于 .env",
      "两者用逗号拼接",
      "undefined，因为重复键被丢弃"
    ],
    "correctIndex": 1,
    "explanation": "真实环境变量优先于 .env 文件中的值。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Bun.env.MISSING ?? 'fallback' 的结果是：",
    "options": [
      "undefined（对缺失的键使用 ?? 会抛错）",
      "抛 ReferenceError",
      "'undefined' 字符串",
      "'fallback'"
    ],
    "correctIndex": 3,
    "explanation": "缺失的环境变量键读取为 undefined，因此空值合并会提供兜底值。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "全新克隆的项目有 package.json + bun.lock，但没有 node_modules。按 lockfile 精确安装的命令是：",
    "options": [
      "bun install --frozen-lockfile（或普通 bun install 也会遵循 lockfile）",
      "bun add . --frozen",
      "仅 npm install --ignore-scripts",
      "bun update --lockfile-only"
    ],
    "correctIndex": 0,
    "explanation": "冻结 lockfile 模式会安装提交时的依赖树，并在不一致时失败 —— 适合 CI。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "bun add react@18 —— 记录和安装了什么？",
    "options": [
      "忽略 @18 规格，装最新版 react 19",
      "只在 node_modules 里有 react，package.json 不动",
      "dependencies 里记录 react@^18（范围），按 lockfile 安装 18.x 版本",
      "一个 git 依赖 URL"
    ],
    "correctIndex": 2,
    "explanation": "bun add 中的版本指定会被尊重，并写入 package.json。",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "某插件 setup(build){ build.onLoad({filter:/\\.md$/}, async args => ({ contents: ..., loader:'text' })) } —— 效果是什么？",
    "options": [
      "它为 .md 文件注册了一条 HTTP 路由",
      "加载 .md 的 import 会运行该回调，并使用其返回的 contents/loader，而不是默认处理",
      "它会自动安装 markdown 相关的包",
      "插件只能在 bun test 下运行"
    ],
    "correctIndex": 1,
    "explanation": "onLoad/onResolve 钩子会拦截 bundler（以及运行时插件系统）中的模块加载，从而自定义内容。",
    "docUrl": "https://bun.sh/docs/bundler/plugins",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Bun.serve({port:3000, fetch(){return new Response('x')}}) 在同一台机器上运行两次 —— 第二个实例会怎样？",
    "options": [
      "它会悄悄改用 3001 端口",
      "两者会通过 SO_REUSEPORT 自动共享该端口（HTTP）",
      "内核会在两者之间随机路由",
      "第二次绑定会以 EADDRINUSE 风格的错误失败，因为端口 3000 已被占用"
    ],
    "correctIndex": 3,
    "explanation": "两个服务器无法绑定同一个端口（除非启用 reuseport）；应预期地址被占用的错误。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Bun.serve 中 idleTimeout: 0 表示：",
    "options": [
      "Bun 永不让空闲连接超时（已禁用）",
      "连接会立刻超时",
      "处理器最多只能运行 0 秒",
      "WebSocket 被禁用"
    ],
    "correctIndex": 0,
    "explanation": "0 会完全禁用空闲超时 —— 对 SSE/长连接流使用时需谨慎。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "`Bun.sleep(100)` 的返回值/等待行为是什么？",
    "options": [
      "它会同步阻塞线程 100ms",
      "立刻返回睡眠过的毫秒数（数字）",
      "返回一个 Promise，在约 100ms 后 resolve（基于 setTimeout 的辅助函数）",
      "返回 undefined；只能用 setTimeout"
    ],
    "correctIndex": 2,
    "explanation": "Bun.sleep 是一个异步便利工具，返回 Promise；await 它会让出事件循环。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "expect(async () => { throw new Error('boom'); }).toThrow() 这种写法 —— Bun/Jest 的正确风格是？",
    "options": [
      "expect(fn).toThrow() 能自动捕获异步 rejection",
      "await expect(promise).rejects.toThrow('boom') —— 或者仅对同步抛错使用 expect(fn).toThrow",
      ".rejects 在任何上下文都无需 await 就能工作",
      "Bun 对异步错误要求用 done 回调"
    ],
    "correctIndex": 1,
    "explanation": "异步失败需要（被 await 的）.rejects；同步的 .toThrow 观察不到被 reject 的 Promise。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "beforeEach(() => { counter = 0; })，test1 把 counter 设为 5 —— test2 看到的 counter 是：",
    "options": [
      "5 —— 状态总是跨测试泄漏",
      "undefined，因为 Bun 中钩子不运行",
      "抛错，因为重新赋值外层 let 被禁止",
      "0 —— beforeEach 在每个测试前重置状态"
    ],
    "correctIndex": 3,
    "explanation": "钩子会在每个测试周围运行，从而隔离准备好的状态。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "const fn = mock(() => 7); fn(); fn(); expect(fn).toHaveBeenCalledTimes(2) —— 结果？",
    "options": [
      "通过 —— 记录了 2 次调用；且 fn() 返回 7",
      "失败 —— mock 最多只记录 1 次调用",
      "失败 —— bun:test 没有调用次数匹配器",
      "只有 fn 是异步函数才通过"
    ],
    "correctIndex": 0,
    "explanation": "mock() 实现会被运行，调用元数据会累积起来供断言使用。",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "测试文件 math.test.ts 中有一个失败的 expect，`bun test` 的退出码是：",
    "options": [
      "除非用了 --bail，否则总是 0",
      "退出码等于通过的测试数量",
      "非零（失败），适合用作 CI 门禁",
      "Bun 会打印失败但退出码仍为 0"
    ],
    "correctIndex": 2,
    "explanation": "测试失败会让进程以非零码退出，使 CI 失败。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "dlopen('./libm.so', { sqrt: { args:['f64'], returns:'f64' } }) 后，C 库的 sqrt 对应 lib.symbols.sqrt(9) 的结果：",
    "options": [
      "字符串 '3'",
      "3（JS 数字），前提是库/符号存在",
      "Promise<number>",
      "undefined，因为 FFI 是异步加载"
    ],
    "correctIndex": 1,
    "explanation": "带类型的 FFI 调用是同步的，并把 f64 结果转换成 JS 数字。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "为什么对不透明的 C 句柄要传 args:['ptr'] / returns:'ptr'？",
    "options": [
      "ptr 表示该值是一个字符串",
      "ptr 参数会被复制到 JS 堆对象中",
      "ptr 只能用于回调",
      "为了以 JS 数字（地址）形式传递/返回原始指针，而不让 Bun 解引用它们"
    ],
    "correctIndex": 3,
    "explanation": "不透明句柄以地址形式传递；声明为数值/字符串类型时，解引用才在声明处发生。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "代码：import { join } from 'node:path'; 在 Bun 下 join('a','b') 的结果：",
    "options": [
      "在 POSIX 下为 'a/b'（与 Node 一样遵循平台分隔符规则）",
      "抛错 —— node:path 未实现",
      "总是 'a\\\\b'，Windows 风格",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "node:path 已按与 Node 相同的平台约定实现。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "项目当前是：nodemon --exec ts-node src/index.ts。Bun 原生的替代循环是：",
    "options": [
      "bun build --watch 必须与 node 结合使用",
      "继续用 nodemon；Bun 没有 watch 模式",
      "bun --watch src/index.ts（Bun 直接运行 TS 并监听变化）",
      "bun run --hot src/index.ts，每次重载都必须编译 TS"
    ],
    "correctIndex": 2,
    "explanation": "bun --watch 会在文件变化时重新运行；--hot 是面向 Bun.serve/全栈应用的开发服务器/HMR 模式。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Dockerfile：FROM oven/bun:1 / WORKDIR /app / COPY . . / RUN bun install --production / CMD ['bun','run','index.ts'] —— --production 的作用？",
    "options": [
      "自动在生产 NODE_ENV 下运行",
      "镜像安装时省略 devDependencies",
      "跳过 lockfile 校验",
      "只安装名称含 prod 的包"
    ],
    "correctIndex": 1,
    "explanation": "生产安装会从部署产物中裁掉开发工具/依赖。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "bun build --compile --target=bun 与普通 bun build 的区别 —— 输出的运行时要求是什么？",
    "options": [
      "普通 bundle 也是独立的原生可执行文件",
      "编译输出只能在浏览器运行",
      "两者运行时都依赖 node_modules",
      "编译后的二进制可在未安装 Bun 时独立运行；普通 bundle 仍需要 JS 运行时（按 target 而定为 Bun/浏览器/node）"
    ],
    "correctIndex": 3,
    "explanation": "--compile 把 Bun 运行时 + 入口打包在一个可执行文件里。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "new Bun.Glob('src/**/*.ts').scan({cwd:'.'}) 返回的路径包含分隔符 —— 模式 '**/' 的含义：",
    "options": [
      "匹配任意深度的嵌套目录中的文件（在 Bun glob 语义下，**/ 包括直接子文件）",
      "只匹配字面名为 ** 的文件夹",
      "正好只匹配两级目录",
      "专门只匹配隐藏文件"
    ],
    "correctIndex": 0,
    "explanation": "** 在 glob 模式中可以跨越目录边界。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "在同一进程中两次调用 Bun.hash('same-input') 返回：",
    "options": [
      "每次调用都返回不同的随机数",
      "每次都返回一个 Promise",
      "同一个数字 —— 同一算法/输入下哈希是确定的",
      "必须按引用比较的对象"
    ],
    "correctIndex": 2,
    "explanation": "哈希函数是纯的/确定的；随机性会破坏缓存键的用途。",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Worker 发送 {n:5}；主线程的 self.onmessage 处理器读取 e.data.n —— 值是多少？",
    "options": [
      "undefined；postMessage 只能发送字符串",
      "5 —— 可结构化克隆的载荷会原样到达",
      "Worker 对象本身",
      "抛错，因为对象需要 JSON.stringify"
    ],
    "correctIndex": 1,
    "explanation": "postMessage 对对象使用结构化克隆，与 WebSocket 的 send 不同。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "new Response(Bun.file('big.bin')).body 是：",
    "options": [
      "总是已在处理器中整文件加载的字符串",
      "undefined；Response 不能流式传文件",
      "又是一个 BunFile",
      "文件内容的可读流 ReadableStream（空文件时依语义可能为 null），可供 fetch 机制消费"
    ],
    "correctIndex": 3,
    "explanation": "Response 体是 Web 流；Bun 可在用户代码无需手动分块的情况下流式发送文件。",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "const out = await $`git rev-parse --abbrev-ref HEAD`.text(); 之后 out 是：",
    "options": [
      "当前分支名字符串（已 trim），默认在非零退出时 shell 抛错",
      "退出码数字",
      "stdout 分块组成的流",
      "undefined —— 只能用 Bun.spawn"
    ],
    "correctIndex": 0,
    "explanation": "标签模板 shell 辅助函数会以所请求的形式返回收集到的输出。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Bun.spawn(['echo','hi']) 默认 stdout 行为与 Bun.$ 相比如何？",
    "options": [
      "spawn 总像 $ 一样打印到终端",
      "两者是完全相同的 API",
      "spawn 返回进程句柄；stdio 默认值很关键 —— 只有配置后（['pipe','inherit','ignore']）stdout 才会被管道化",
      "spawn 直接返回文本字符串"
    ],
    "correctIndex": 2,
    "explanation": "Bun.spawn 是底层的进程 API；Bun.$ 是带输出收集的便捷 shell 包装。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "tsconfig 路径 {'@/*': ['./src/*']}，在 bun run 下 import x from '@/util' 解析为：",
    "options": [
      "失败；别名需要打包",
      "<project>/src/util(.ts/.js...)，通过 Bun 的 tsconfig 感知解析",
      "node_modules/@/util",
      "名为 '@/util' 的 npm 包"
    ],
    "correctIndex": 1,
    "explanation": "Bun 在直接运行时会读取 tsconfig 路径进行模块解析。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "导入 JSON 文件：import cfg from './cfg.json'，在 Bun 运行时带 { type: 'json' } 语义 —— cfg 是：",
    "options": [
      "总是包含原始 JSON 文本的字符串",
      "一个 BunFile 句柄",
      "undefined，除非配置 loader（运行时导入可工作）",
      "解析后的 JSON 对象/值"
    ],
    "correctIndex": 3,
    "explanation": "Bun 在运行时原生把 JSON 导入为已解析的数据（bundler 的内联方式类似）。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "可执行 .ts 文件开头带 shebang #!/usr/bin/env bun，以 ./app.ts 方式运行会：",
    "options": [
      "直接用 Bun 执行该文件（边运行边转译 TS）",
      "总是失败，因为 shebang 必须是 node",
      "Bun 会自动处理被忘记的 chmod +x 步骤",
      "通过 env 垫片用 V8 运行"
    ],
    "correctIndex": 0,
    "explanation": "env 会在 PATH 中找到 bun；随后 Bun 运行这个 TS 入口。",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "处理器对 '/' 返回 Bun.file('./index.html') —— 浏览器看到的 content-type 是：",
    "options": [
      "application/javascript",
      "application/octet-stream",
      "text/html（从 .html 推断）",
      "404，因为文件需要 sendFile 辅助函数"
    ],
    "correctIndex": 2,
    "explanation": "BunFile.type 来自扩展名，决定了 Response 的 content type。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "查询串解析：对 /s?q=bun，new URL(req.url).searchParams.get('q') 返回：",
    "options": [
      "'?q=bun'",
      "'bun'",
      "undefined，因为 Bun 会剥掉查询串",
      "直接返回对象 {q:'bun'}"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve 请求上可以使用标准 URL API。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "bun test 中的 test.todo('later', () => {...}) 会被报告为：",
    "options": [
      "在实现之前一直算失败",
      "像断言通过一样悄悄通过",
      "在发现阶段之前就被完全编译掉",
      "Todo/跳过 —— 默认不会作为通过的硬断言来运行"
    ],
    "correctIndex": 3,
    "explanation": "test.todo 标记待办的测试，不要求执行其回调。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "const stmt = db.query('SELECT * FROM t WHERE id=?'); stmt.get(1); stmt.get(2); —— 复用的好处？",
    "options": [
      "预编译一次，用不同的绑定值执行两次（计划复用，防注入）",
      "每次 get 都从头以完全相同的方式重新解析 SQL",
      "复用不可能；query() 会自动过期",
      "若省略参数，会沿用上一次 get 的值"
    ],
    "correctIndex": 0,
    "explanation": "db.query 会缓存预编译语句，供带参数的重复执行。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "bun --env-file=.env.staging run app.ts，其中 .env.staging 有 SECRET=s1 且 shell 未设置 SECRET => process.env.SECRET 是：",
    "options": [
      "undefined；--env-file 只影响打包",
      "抛错，因为 .env 与 --env-file 致命冲突",
      "s1 —— 显式指定的 env 文件被加载",
      "仅在生产构建中才是 s1"
    ],
    "correctIndex": 2,
    "explanation": "--env-file 把该文件加入本次运行自动加载的 env 集合。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Bun 代码中 import type { User } from './types.ts' —— 运行时效果？",
    "options": [
      "它导入一个运行时类 User",
      "没有效果：仅类型导入会被擦除，模块无需为 User 提供运行时导出",
      "它总是为了副作用而加载 types.ts",
      "除非 types.ts 导出了值 User，否则会失败"
    ],
    "correctIndex": 1,
    "explanation": "import type 在转译时会被完全省略。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "loader 为 'jsx' 的转译器把 <div>hi</div> 转成：",
    "options": [
      "自动写入 ./out 的 HTML 字符串",
      "一个 React 组件类定义",
      "什么都没有；JSX 需要挂载 React DOM",
      "运行时 JSX 调用（例如 jsx()/_jsx()），按配置的 JSX 运行时产生 JS 值"
    ],
    "correctIndex": 3,
    "explanation": "Bundler/转译器的 JSX 处理会按自动/经典运行时设置发出元素创建调用。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "define {'process.env.NODE_ENV':'\"production\"'} + minify —— 基于 NODE_ENV 的 if(false) 分支通常会：",
    "options": [
      "作为死代码从 bundle 中消除（构建时已知该分支为假）",
      "总是原样保留",
      "转换成针对 Bun.env 的运行时 if",
      "导致构建失败"
    ],
    "correctIndex": 0,
    "explanation": "define 内联 + minify 可以对环境分支进行死代码消除。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "bunfig.toml 用于什么？",
    "options": [
      "只替代 dependencies 的 package.json",
      "一种 lockfile 格式",
      "Bun 的项目配置文件（例如 preload、registry、超时等 install/test/run 默认值），会从项目根自动读取",
      "Bun.serve 的服务器路由表"
    ],
    "correctIndex": 2,
    "explanation": "bunfig.toml 集中存放原本要在多处写 flag/环境变量的 Bun CLI/工具设置。",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "哪个 Bun 全局对象能以标签模板方式生成并运行 shell 命令？",
    "options": [
      "只有 Bun.exec() 字符串 API",
      "Bun.$（shell 标签模板）",
      "Bun.runShell",
      "process.$"
    ],
    "correctIndex": 1,
    "explanation": "$`...` 风格的 Bun.$`cmd` 在 Bun.spawn 机制之上提供了流畅的 shell（cwd/env/quiet/nothrow/text/json）。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Bun.file().stream() 用于什么？",
    "options": [
      "在磁盘上压缩文件",
      "监听文件变化",
      "用 .stream() 调用把文件写回去",
      "以分块方式流式读取文件内容（ReadableStream），避免一次加载整个文件"
    ],
    "correctIndex": 3,
    "explanation": "流式读取适合大文件/日志，无需在内存中缓冲全部内容。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "与密码学哈希相比，Bun.hash.optimised 优化的目标是什么？",
    "options": [
      "用于哈希表、缓存键和校验和等非安全用途的速度，碰撞风险在可控范围内",
      "替代 bcrypt 进行密码存储",
      "默认安全地签署 JWT",
      "随机令牌生成"
    ],
    "correctIndex": 0,
    "explanation": "快速的非密码学哈希以牺牲抗碰撞性换取速度，绝不能用来保护密码/令牌。",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "哪个 API 以标准兼容方式解析/创建 URL 和 UUID？",
    "options": [
      "只存在非标准的 Bun.uuid()",
      "Bun 不支持 UUID",
      "支持标准 Web API（URL、crypto.randomUUID()），并配合 Bun 工具函数",
      "URL 仅限浏览器，Bun 中没有"
    ],
    "correctIndex": 2,
    "explanation": "Bun 实现了现代 Web 标准（URL、crypto.randomUUID、fetch、streams），使标准代码可直接运行。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "`bunx tsc --noEmit` 比 `bun run` 多做了什么？",
    "options": [
      "打包输出到 dist/",
      "按你的 tsconfig 对整个项目做真正的类型检查，在类型错误时失败",
      "以不同方式转译 JSX",
      "把 TypeScript 永久安装为依赖"
    ],
    "correctIndex": 1,
    "explanation": "用 tsc（经 bunx 或 devDependency）做检查；bun run 只剥离类型。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "为什么 Bun 能运行 .tsx，而浏览器无法直接使用它？",
    "options": [
      "浏览器按 MIME 规定禁止 .tsx 扩展名",
      "TypeScript 语法是合法的 HTML script",
      "Bun 会在服务器端自动重写提供给浏览器的 .tsx 文件",
      "浏览器只运行纯 JS；类型/JSX 必须先由 Bun 的运行时/bundler 转译掉"
    ],
    "correctIndex": 3,
    "explanation": "开发服务器/bundler 会在浏览器见到之前就把 TSX 转译成 JS。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Bun.Transpiler 的 transformSync 返回的形状是：",
    "options": [
      "{ code, map? } —— 转译后的源码字符串（以及视选项决定是否附带 sourcemap）",
      "{ path, size }，像文件 stat 那样",
      "只有字符串，永远不是对象",
      "总是 Promise<code>"
    ],
    "correctIndex": 0,
    "explanation": "transformSync 是同步的，返回 code（请求时还有 map）。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "为什么典型的 TS CLI 项目中 Bun 不需要 @swc/core 或 ts-node？",
    "options": [
      "TS 文件会被浏览器引擎原生执行",
      "Bun 首次运行时会在内部下载 SWC",
      "TS/JSX 的转译已内置在运行时加载器中",
      "TypeScript 会在安装时提前编译"
    ],
    "correctIndex": 2,
    "explanation": "内置转译取代了运行 TS 所需的单独 loader/register 工具。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "什么时候用 Bun.build 比直接用 bun run 运行源码更合适？",
    "options": [
      "从不；Bun 里打包已过时",
      "需要浏览器 bundle、拆分/压缩、externals、插件，或交付不带 TS loader 的单个产物时",
      "只在 Node.js 项目中",
      "打包会自动做类型检查，所以可以弃掉 tsc"
    ],
    "correctIndex": 1,
    "explanation": "运行源码对开发友好；打包则塑造面向生产的产物和目标。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Bun.build 中的 entrypoints 是指什么？",
    "options": [
      "Bun.serve 的 HTTP 路由入口",
      "仅 npm bin 入口",
      "每个测试调用的入口函数",
      "打包所从其开始的输入文件；每个入口产生一个 bundle（或一组 bundle）"
    ],
    "correctIndex": 3,
    "explanation": "入口点是 bundler 遍历模块图时所用的种子。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Bun bundle 默认如何处理 CSS import？",
    "options": [
      "CSS 被打包/提取为 outdir 中的 .css 输出（连同资源 loader）",
      "浏览器 target 下 CSS import 会抛错",
      "CSS 只内联为 JS 字符串",
      "CSS 必须在运行时通过 Bun.file 导入"
    ],
    "correctIndex": 0,
    "explanation": "Bun 的 bundler 会与 JS 一起处理 Web 目标中的 CSS。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Bun 插件的 onResolve 处理器用于什么？",
    "options": [
      "处理 HTTP 请求",
      "为 fetch() 解析 DNS",
      "自定义/拦截模块说明符解析（返回 path/namespace/external 等决策）",
      "在 bun install 时签署包"
    ],
    "correctIndex": 2,
    "explanation": "onResolve 在 onLoad 提供内容之前决定一个 import 指向哪里。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Bun.serve 与 node:http 的 createServer 有何不同？",
    "options": [
      "Bun.serve 只是一个静态文件服务器",
      "它用 Fetch 风格处理器（传入 Request，返回 Response），而非 req/res 事件发射器",
      "Bun 里 node:http 不可用",
      "Bun.serve 处理器接收 (req,res,next) 中间件三元组"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve 使用 Fetch API；node:http 服务器在 Bun 里也能为兼容/中间件栈工作。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Bun.serve 中的 server.requestIP(req) 返回什么？",
    "options": [
      "已解析的 API key 请求头对象",
      "总是 DNS 主机名字符串",
      "在 Bun 中为 undefined（Node 用 req.socket.remoteAddress）",
      "客户端 socket 地址 {address, port}，已关闭/Unix socket 请求时为 null"
    ],
    "correctIndex": 3,
    "explanation": "用 requestIP 可以按客户端 IP 做日志/限流，无需钻进 socket 里挖信息。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Bun.serve 服务器上的 pendingRequests 是什么？",
    "options": [
      "当前正在处理的进行中 HTTP 请求数",
      "等待 worker 线程的排队请求",
      "自启动以来的总请求数",
      "仅等待升级的 WebSocket"
    ],
    "correctIndex": 0,
    "explanation": "pendingRequests（以及 pendingWebSockets）暴露实时负载指标，供健康端点使用。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Bun.serve routes 中的静态路由与处理器有何区别？",
    "options": [
      "静态路由仍然需要 fetch(req) 函数",
      "字符串会被自动解释为文件路径",
      "静态 Response/文件（Response、BunFile、字符串）无需每请求运行一个函数即可匹配",
      "静态即被 Bun 永久缓存"
    ],
    "correctIndex": 2,
    "explanation": "routes 的值可以是预构建的 Response/BunFile/HTML import，以实现每请求零函数开销。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "fetch 处理器想在构建模式下让 Bun 提供某个 HTML 文件 import 时必须返回什么？",
    "options": [
      "必须手动用 fs.readFileSync 包裹 HTML 字符串",
      "从 Bun.serve routes/fetch 导出的、经 Bun 的 HTML import 处理解析的 HTML bundle 值",
      "重定向到静态服务器",
      "什么都不返回；HTML import 只在服务器端执行"
    ],
    "correctIndex": 1,
    "explanation": "HTML import 把 bundler 资产与 Bun.serve 的 routes 连接起来，支撑全栈应用。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Bun 处理器中关于默认最大 WebSocket 载荷大小需要考虑什么？",
    "options": [
      "载荷设计上无限大且没有选项",
      "消息总是上限 1KB",
      "二进制消息不能超过未文档化的、与文本不同的大小限制",
      "处理器可设 maxPayloadLength；超出限制的帧/背压是文档化的防护栏，需按需配置"
    ],
    "correctIndex": 3,
    "explanation": "Bun 暴露了 maxPayloadLength/背压设置；生产环境切勿假设消息大小无界。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "websocket 的 drain 处理器与什么有关？",
    "options": [
      "流控：当某个此前受背压的 socket 又能接受发送时被调用",
      "关闭空闲 socket",
      "关机时排空订阅者列表",
      "仅 HTTP 响应排干"
    ],
    "correctIndex": 0,
    "explanation": "发送背压（ws.send 返回状态）通过流控广播中的 drain 回调来解除。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "在 Bun 代码中，什么时候 node:fs 比 Bun.file/Bun.write 更合适？",
    "options": [
      "从不；fs 在 Bun 中会抛错",
      "Bun.file 无法读取文本文件",
      "需要 BunFile 没有的 API（watcher、细粒度的 fd 操作），或是共享的面向 Node 的代码/库内部实现时",
      "只在 bundler 的浏览器 target 中"
    ],
    "correctIndex": 2,
    "explanation": "可以混用：应用代码用 Bun API，需要其表面（watch、streams、chmod 等）时或代码同构时用 node:fs。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "把 BunFile 作为请求体传给 fetch() 有什么效果？",
    "options": [
      "先在用户代码里把它读进 JS 字符串",
      "以流方式上传文件作为请求体，并带上它的 MIME 类型",
      "它会自动把它变成 multipart 字段（实际不会）",
      "失败；fetch 请求体只接受字符串"
    ],
    "correctIndex": 1,
    "explanation": "Blob/BunFile 请求体在 fetch 中高效流式发送。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Bun.write(here, response)，其中 response 是 fetch 的 Response —— 用途/效果？",
    "options": [
      "只把响应头写成文本",
      "抛错；Response 不是合法来源",
      "把 Response 对象序列化为 JSON 存起来",
      "把响应体字节写到 here（常用于下载/缓存），并 resolve 写出的字节数"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write 接受 Response 来源，使下载到磁盘成为一行代码。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "用 ':memory:' 打开 bun:sqlite 对多个 Database 实例意味着什么？",
    "options": [
      "每个实例得到自己独立的内存数据库",
      "所有实例共享一个全局内存 DB",
      "它们通过 /tmp 中的文件自动共享数据",
      "第二个实例会抛错"
    ],
    "correctIndex": 0,
    "explanation": "内存数据库按连接隔离；需要共享固定数据时应用临时文件或单个连接。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "stmt.values() 与 .all() 相比提供什么？",
    "options": [
      "已替换 SQL 占位符后的值",
      "只有第一列",
      "每行一组原始列值数组，而不是按列名成键的对象",
      "一行的 Promise"
    ],
    "correctIndex": 2,
    "explanation": "values() 是开销更低的元组形式；all() 把行映射成对象。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "bun:sqlite 中 BLOB 列以什么 JS 类型返回？",
    "options": [
      "自动返回 Base64 字符串",
      "Uint8Array（类型化数组），你可继续传给 Response/Bun.write",
      "总是 ArrayBuffer（不是视图）",
      "只用 Node Buffer"
    ],
    "correctIndex": 1,
    "explanation": "二进制数据以 Uint8Array 出现；需要 base64/ArrayBuffer 时显式转换。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "NODE_ENV=test 时（例如 bun test 上下文）会加载哪些 env 文件？",
    "options": [
      "只有 .env.test，通用文件完全跳过",
      "测试期间设计上不加载任何 env 文件",
      "改加载 .env.production",
      ".env、.env.local 和 .env.test 在 Bun 的基于 NODE_ENV 的加载规则下属于已加载集合"
    ],
    "correctIndex": 3,
    "explanation": "加载由 NODE_ENV 分层，文档说 .env.local 总会包含；测试专用的会胜出。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Bun 内置了 Node 默认（--env-file 的 Node 出现之前）所没有的哪种 dotenv 等价行为？",
    "options": [
      "bun run 时自动加载 .env，无需导入 dotenv 包或调用 config()",
      "Node 根本没有环境变量",
      "Bun 发明了 process.env（Node 没有）",
      "Bun 只在生产环境加载 .env"
    ],
    "correctIndex": 0,
    "explanation": "Bun 自动加载分层的 .env 文件，这是 Node 用户用 dotenv/--env-file 替代的迁移便利。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "除了 package.json，`bun install` 还会参考哪些文件来确定精确版本？",
    "options": [
      "只看 registry 的最新元数据",
      ".env 文件中的版本",
      "存在时的 lockfile（bun.lock/遗留的 bun.lockb）",
      "node_modules/.package-lock.json"
    ],
    "correctIndex": 2,
    "explanation": "Lockfile 固定解析出的依赖树，使安装在各机器/CI 间可复现。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "bun add <git-url-or-github-spec> 安装的是哪一种？",
    "options": [
      "从 registry 安装同名字符的 npm 包",
      "解析为某个 commit 的 git/GitHub 依赖，并记入 package.json/lockfile",
      "什么都不装；git 规格被 Bun 拒绝",
      "只装一个全局二进制"
    ],
    "correctIndex": 1,
    "explanation": "Bun 支持 registry、版本/tag、file:、link: 以及像 npm 那样的 git 式规格。",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "`bun install --ignore-scripts` 防范什么？",
    "options": [
      "Lockfile 更新",
      "你代码中的类型错误",
      "跳过 tarball 以防缓存投毒",
      "依赖在安装期间执行生命周期脚本（preinstall/install/postinstall）"
    ],
    "correctIndex": 3,
    "explanation": "忽略脚本适合对不受信任依赖树做可复现/沙盒化安装。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "bun test 如何处理 --coverage 报告？",
    "options": [
      "bun test --coverage 输出文本（可选 lcov）覆盖率报告；这是运行时插桩，不是 tsc",
      "覆盖率总是需要单独的 Istanbul",
      "覆盖率只在 watch 模式可用",
      "--coverage 会对文件做类型检查"
    ],
    "correctIndex": 0,
    "explanation": "内置的 --coverage 以 text/lcov 等报告器报告行/函数覆盖率。",
    "docUrl": "https://bun.sh/docs/test",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "bun:test 中 describe 块分组的作用是什么？",
    "options": [
      "自动并行运行该块内的测试",
      "当套件名匹配过滤器时跳过测试",
      "在命名套件下组织测试，并把钩子（beforeEach 等）限定在嵌套测试内",
      "每个 describe 新建一个进程"
    ],
    "correctIndex": 2,
    "explanation": "describe 是组织/作用域工具，本身不带来隔离或并行。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "bun:test 中 mock.module 用于什么？",
    "options": [
      "只 mock HTTP 响应",
      "在测试中替换某模块的导出，供后续加载的代码使用（模块 mock）",
      "创建 mock 数据库",
      "测试期间删除 node_modules"
    ],
    "correctIndex": 1,
    "explanation": "mock.module 拦截测试进程中的模块解析来存根依赖。",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "bun:ffi 中的 toArrayBuffer(ptr, offset, byteLength) 有何帮助？",
    "options": [
      "把 JS 字符串自动转成 C 字符串",
      "分配共享库",
      "注册回调",
      "在指针/偏移处创建原生内存上的 JS ArrayBuffer 视图，使 JS 可读写字节"
    ],
    "correctIndex": 3,
    "explanation": "可以手动访问内存，但普通调用更推荐带类型的签名。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "bun:ffi 调用会自动跨越线程/异步边界吗？",
    "options": [
      "不会 —— 调用在调用线程上同步执行；长时间的原生调用会阻塞它",
      "每次调用都会自动新建一个 worker",
      "FFI 调用排队在事件循环上",
      "需要父级 Worker"
    ],
    "correctIndex": 0,
    "explanation": "原生调用内联运行；应保持简短，或慎重地把工作转移到别处/线程。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "在混合代码库中，Bun 如何处理对 ES 模块的 `require()`？",
    "options": [
      "Bun 中 require ESM 总会抛 ERR_REQUIRE_ESM",
      "只有 type:module 下的 .js ESM 能用，其余都不行",
      "CommonJS 的 require 与 ESM 的 import 广泛互通，包括许多从 CJS 中 require ESM 包，以及反之亦然",
      "Bun 强制把所有文件都改成 TS"
    ],
    "correctIndex": 2,
    "explanation": "与 Node 历史上的限制相比，Bun 的加载器对模块系统更宽松 —— 关键边界仍应测试。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "process.report / process.cpuUsage 这类内省意味着什么？",
    "options": [
      "Bun 中没有 process 对象",
      "process 全局的大部分已为可观测性/工具兼容而实现，部分字段不完整",
      "只存在 process.env",
      "所有 process API 都是 Node 的精确克隆"
    ],
    "correctIndex": 1,
    "explanation": "process 大体兼容；冷门字段/方法可能不同 —— 库关键用法应验证。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "在 Bun 下使用 node:http createServer —— 性能预期如何？",
    "options": [
      "node:http 在 Bun 上比 Bun.serve 更快",
      "两者实现完全相同",
      "node:http 在 Bun 下默认会抛错",
      "它通过兼容层工作；Bun.serve 的 fetch 处理器才是原生快路径"
    ],
    "correctIndex": 3,
    "explanation": "兼容路径能跑，但原生的 Bun.serve 针对 Bun 运行时做了优化。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "把 Jest 测试套件迁到 bun:test —— 主要的兼容抓手是什么？",
    "options": [
      "bun:test 镜像了 Jest 的 test/expect/mock API 和全局，许多套件只需改 import/做最小编辑就能跑",
      "把每个断言都重写成 Bun 专用的 API 门禁",
      "Jest 无法替换；两者永远一起跑",
      "Bun test 内部会调用 Jest"
    ],
    "correctIndex": 0,
    "explanation": "类 Jest 的 API 面（以及较新配置中 node:test 风格的可能）让迁移变简单；快照/mock 的缺口可能需要注意。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Webpack/esbuild 构建步骤迁移到 Bun —— 等价方案？",
    "options": [
      "Bun.build 会原封不动地原生读取 Webpack 配置",
      "Bun 不能打包浏览器应用",
      "换成 bun build / Bun.build，需要时通过 Bun 插件 API 保留插件",
      "用 tsc 打包浏览器代码"
    ],
    "correctIndex": 2,
    "explanation": "Bun.build 覆盖 entrypoints/targets/压缩/拆分/插件，但 Webpack 专属的 loader 需要等价物。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Bun 开发流程中 nodemon 的替代是：",
    "options": [
      "没有替代；靠手动重启循环",
      "bun --watch run <entry/script>（内置文件监听/重运行）",
      "每个 CLI 脚本都用 Bun.serve --hot",
      "TS 仍然需要 nodemon"
    ],
    "correctIndex": 1,
    "explanation": "watch 模式已内置在 run/test/build 命令中。",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "对一个小型 HTTP API 部署，Bun 的单二进制部署故事是什么？",
    "options": [
      "必须总是单独交付 node_modules + Bun 二进制",
      "单二进制只能在 macOS 上工作",
      "编译后的二进制会从磁盘解释源码启动",
      "bun build --compile 产生一个可执行文件（内含运行时），在目标上无需安装 Bun/Node 即可运行"
    ],
    "correctIndex": 3,
    "explanation": "--compile 是 CLI/API 可执行文件的头条部署简化手段。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "GitHub Actions 中用 Bun 做可复现 CI 安装，通常用哪些 actions/命令？",
    "options": [
      "oven-sh/setup-bun 安装 Bun，然后 bun install --frozen-lockfile，再跑 bun test/run build 步骤",
      "Bun 项目必须用 actions/setup-node 配 npm ci",
      "Bun 只通过 npm 包安装",
      "Bun 在 CI 中无法使用 lockfile"
    ],
    "correctIndex": 0,
    "explanation": "setup-bun + 冻结安装是标准流水线模式。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "负载均衡器后做优雅部署时，Bun.serve 的 server.stop() 默认行为是：",
    "options": [
      "总是立即销毁所有 socket",
      "无限等待 WebSocket 自己关闭",
      "停止接受新连接，关闭空闲 keep-alive，让进行中的请求完成（不会秒杀）",
      "需要对进程发 SIGKILL 才生效"
    ],
    "correctIndex": 2,
    "explanation": "优雅停止的语义对零停机滚动部署很重要；还有强制变体。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "deployment",
      "http-server"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Bun.spawn 流的三种 stdio 选择是什么？",
    "options": [
      "总是只允许 'pipe'",
      "每个 fd（stdout/stderr/stdin）可用的 'pipe'、'inherit' 与 'ignore'",
      "'file'、'socket'、'stream' 枚举",
      "stdio 无法配置"
    ],
    "correctIndex": 1,
    "explanation": "配置子进程的 stdio 如何连接：捕获（pipe）、共享终端（inherit）或丢弃（ignore）。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Bun 中的 Worker 与主线程的 async/await 相比用于什么？",
    "options": [
      "替代网络调用的 promises",
      "每个 worker 必须跑一个第二个 HTTP 服务器",
      "Worker 与主线程共享 JS 堆",
      "CPU 密集/长耗时工作放到主线程之外；async 以无线程方式处理 I/O 等待"
    ],
    "correctIndex": 3,
    "explanation": "线程并行处理 CPU 工作；I/O 密集任务在事件循环上用 async 就够了。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Glob 模式 'src/*.{ts,tsx}' 展示了：",
    "options": [
      "花括号展开，在一个模式中匹配任一扩展名",
      "正则捕获组保存到 params",
      "只有 .ts 文件，因为逗号意味着或运算错误",
      "OS 在 Bun 看到之前就做的 shell 展开"
    ],
    "correctIndex": 0,
    "explanation": "Bun.Glob 支持 *, **, ? 以及类似 micromatch 风格的花括号或运算。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Bun 解析无扩展名的相对导入如 './util' 时会尝试：",
    "options": [
      "失败；Bun 中扩展名必填",
      "只尝试 .js 文件",
      "已知扩展名（.ts/.tsx/.js/.jsx/.json 等）以及目录索引文件，如同 Node/bundler",
      "先尝试文件系统根目录"
    ],
    "correctIndex": 2,
    "explanation": "无扩展名导入可通过 Bun 解析器对支持的扩展名/索引文件的探测来工作。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Bun.gc(force?) 做什么？",
    "options": [
      "像 C 的 free() 那样立刻释放某个对象",
      "请求对 JavaScript 堆进行垃圾回收（可选强制收集）—— 给引擎的提示，不是手动 free()",
      "压缩 node_modules",
      "在进程内重启 Bun 运行时"
    ],
    "correctIndex": 1,
    "explanation": "Bun.gc 请 JavaScriptCore 回收；JS 无法确定性地手动释放内存。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "当入口文件是 app.ts 时，console.log(Bun.main.endsWith('app.ts')) 会输出什么？",
    "options": [
      "false —— Bun.main 是一个函数",
      "抛错，因为模块中 Bun.main 是 undefined",
      "false —— main 总是 'index.js'",
      "true —— Bun.main 是入口文件路径"
    ],
    "correctIndex": 3,
    "explanation": "Bun.main 解析为主模块文件的路径。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "const { file } = Bun; await file('x.txt').text() —— 为什么解构能工作/保持行为？",
    "options": [
      "Bun API 被设计为可以脱离 Bun 命名空间对象解绑使用",
      "解构会抛错；Bun.* 必须带限定调用",
      "它把 this 绑到 globalThis，从而破坏 file()",
      "只有严格模式下才行"
    ],
    "correctIndex": 0,
    "explanation": "Bun 命名空间函数不依赖动态 this，因此这里解构是安全的。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "文件：export const f = (n:number) => n+1; 在 bun run 下 console.log(f(1)) 输出：",
    "options": [
      "'number1'（类型泄漏到输出中）",
      "编译错误 TS7006 implicit any（在严格 tsc 下）",
      "2",
      "undefined，因为擦除箭头参数会破坏调用"
    ],
    "correctIndex": 2,
    "explanation": "类型干净地剥离；运行时 JS 计算得出 2。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": ".ts 文件中 enum Animal { Dog } 在 Bun 下的运行时结果？",
    "options": [
      "枚举被擦除，Animal 永远是 undefined",
      "Bun 的转译器会处理 TS 枚举并发出运行时对象（枚举不是纯粹的类型语法）",
      "Bun 拒绝枚举；只能用 union 字符串",
      "枚举会变成类"
    ],
    "correctIndex": 1,
    "explanation": "与接口不同，枚举有运行时输出，Bun 支持这一转换。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "new Bun.Transpiler({loader:'ts'}).transformSync('let x: string = `a`;').code 包含：",
    "options": [
      "let x: string = `a`; 未作改变",
      "var x = 'a'; 总是降级到 ES5",
      "抛错，因为模板需要 loader js",
      "let x = `a`;（标注去掉，模板保留）"
    ],
    "correctIndex": 3,
    "explanation": "只有类型标注被剥离。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Bun.build({entrypoints:['./in.ts'], outdir:'./out', target:'node'}) 输出的入口开头有 pragma 吗？",
    "options": [
      "没有 // @bun pragma（那是 target bun 的标志）；node target 优先 node 的导出条件",
      "不论 target 如何总是 // @bun",
      "// @deno pragma",
      "pragma 是自动插入的 shebang #!/usr/bin/env node"
    ],
    "correctIndex": 0,
    "explanation": "Target bun 的输出带有 // @bun，让运行时跳过重复转译；node/浏览器 target 不同。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "external:['*'] 时 import _ from 'lodash' —— 输出 bundle：",
    "options": [
      "只打包 lodash",
      "因为 * 不合法而构建失败",
      "在运行时保留 import _ from 'lodash' 为外部引用，而不是打包 lodash",
      "把 lodash 替换成存根"
    ],
    "correctIndex": 2,
    "explanation": "通配符 external 使（几乎）所有包 import 都在运行时解析。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "minify:{identifiers:true, whitespace:false, syntax:false} 只压缩：",
    "options": [
      "全部（与 minify:true 相同）",
      "标识符名称（重命名局部变量），保留空白/语法选择",
      "什么都不压缩；细粒度对象会禁用 minify",
      "只有空白"
    ],
    "correctIndex": 1,
    "explanation": "细粒度 minify 选项可独立开关每种转换。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "在 Bun bundle 中 import txt from './note.txt'; console.log(txt)，note.txt='hello' 时打印的打包值：",
    "options": [
      "浏览器 bundle 运行时里的 BunFile 对象",
      "undefined",
      "路径 './note.txt'",
      "hello（text loader 把文件内容内联成字符串）"
    ],
    "correctIndex": 3,
    "explanation": "默认 text loader 会内联 .txt 内容。",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "splitting:true，entry-a 与 entry-b 都 import shared.ts —— 输出包含：",
    "options": [
      "entry-a、entry-b，再加上一个含共享代码的共享 chunk 文件",
      "shared.ts 在两个入口中逐字重复",
      "没有 chunk；splitting 只拆分 CSS",
      "报错，因为 splitting 需要 HTML"
    ],
    "correctIndex": 0,
    "explanation": "共享模块会被提炼成 chunk，以避免重复。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Bun.serve({fetch(req){ return new Response(Bun.file('./missing.txt')); }}) 对 / 发请求 —— 客户端得到：",
    "options": [
      "总是 200 空响应体",
      "字面量路径字符串 './missing.txt' 作为响应体",
      "Bun 尝试发送缺失文件时给出 404 风格/错误响应（缺失路径的 BunFile 在发送时失败）",
      "创建 serve 时因文件缺失在启动崩溃"
    ],
    "correctIndex": 2,
    "explanation": "BunFile 是惰性的；缺失文件的错误在产生响应时才显现。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "routes {'/': new Response('home')} 加上 fetch fallback —— GET /other 命中：",
    "options": [
      "再次返回 'home'",
      "fallback 的 fetch 处理器（先查 routes，未匹配的请求穿过）",
      "自动抛 404",
      "没有 catch-all 路由时 Bun.serve 拒绝启动"
    ],
    "correctIndex": 1,
    "explanation": "精确/静态路由先匹配；其余请求进入 fetch。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "routes {'/api/*': Response.json({message:'Not found'},{status:404})}，GET /api/nope 返回：",
    "options": [
      "200 'Not found' 文本",
      "必须读取 handler 的 req.params['*']，否则报错",
      "它只匹配 /api/ 本身",
      "404 JSON {\"message\":\"Not found\"}"
    ],
    "correctIndex": 3,
    "explanation": "通配路由是现成的 JSON 兜底（匹配 /api/ 子树）。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "方法映射 {'/items':{GET:()=>new Response('list'), POST:async req=>Response.json(await req.json(),{status:201})}}，POST /items {\"a\":1} =>",
    "options": [
      "201 JSON {\"a\":1}",
      "405，因为不支持 POST 处理器对象",
      "所有方法都返回 200 文本 'list'",
      "req.json() 返回字符串，作为文本回显"
    ],
    "correctIndex": 0,
    "explanation": "按方法分别定义了处理器，依请求方法分发；会运行 POST 分支。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "客户端 new WebSocket('ws://localhost:3000/chat') 连到已升级、并在 message(ws,msg){ws.send(msg)} 中回显的 Bun.serve socket —— 发送 'ping' 后得到：",
    "options": [
      "服务器必须用 server.publish 才能回复发送者",
      "客户端订阅了主题才能收到",
      "客户端从服务器 socket 收到 'ping' 回显",
      "回显需要 ws.publish('ping-topic', msg)"
    ],
    "correctIndex": 2,
    "explanation": "ws.send 直接回复那条连接。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "服务器 ws.send(new Uint8Array([1,2,3])) —— 客户端 onmessage 收到：",
    "options": [
      "文本 '[1,2,3]'",
      "二进制数据（按客户端 API 为 Blob/ArrayBuffer），字节为 1,2,3",
      "自动 JSON 字符串",
      "抛错；二进制需要单独的 ws.sendBinary() 调用"
    ],
    "correctIndex": 1,
    "explanation": "二进制载荷是 Bun WebSocket send 的一等公民。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "await Bun.write('copy.bin', await Bun.file('orig.bin').arrayBuffer()) —— 结果保证？",
    "options": [
      "复制后加上 BOM/换行",
      "写入后删除 orig.bin",
      "抛错，因为不支持 ArrayBuffer 来源",
      "copy.bin 与 orig.bin 逐字节相同；resolve 写出的字节数"
    ],
    "correctIndex": 3,
    "explanation": "arrayBuffer+write 可以精确往返二进制。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Bun.file 存在且内容为 'A' 时，const t = await Response(Bun.file('a.txt')).text() =>",
    "options": [
      "'A'",
      "'a.txt'",
      "BunFile 对象",
      "Promise<BunFile>"
    ],
    "correctIndex": 0,
    "explanation": "把 BunFile 包进 Response 后，可通过标准响应体 reader 读取其内容。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "db.run('CREATE TABLE t(id INTEGER)') —— 返回/用法？",
    "options": [
      "返回需要 .all() 的预编译语句",
      "抛错，因为 DDL 需要 query()",
      "直接执行 DDL；Database 也有面向非查询语句的 run/exec 辅助函数",
      "只能在 transaction() 内工作"
    ],
    "correctIndex": 2,
    "explanation": "db.run/exec 会执行不返回行的语句。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "带命名参数的 stmt.all()：db.query('SELECT * FROM t WHERE name=$name').all({$name:'Ada'}) 返回什么？",
    "options": [
      "抛错，因为命名参数只能用 ?",
      "用命名对象绑定，返回 name='Ada' 的行",
      "把 {$name} 当成要插入的列",
      "返回对象本身"
    ],
    "correctIndex": 1,
    "explanation": "命名参数从按 $param 为键的对象参数中绑定。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "已有 .env.local PORT=4000、.env PORT=3000、shell 未设 PORT 时，bun run 加载的 PORT 是：",
    "options": [
      "3000 —— 加载顺序总是按文件字母序",
      "undefined，因为重复的键冲突",
      "它拼接成 '3000,4000'",
      "4000 —— .env.local 覆盖了同一键的 .env"
    ],
    "correctIndex": 3,
    "explanation": "在 Bun 的加载顺序里，后面的/更具体的 env 文件在同一键上胜出（.env.local 在 .env 之后）。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "bun run 未设置时 process.env.NODE_ENV 的典型 Bun 默认值：",
    "options": [
      "本次运行设置为 'development'（影响 .env.<NODE_ENV> 的选择）",
      "在 Bun 中总是 undefined",
      "默认 'production'",
      "空字符串，会破坏 .env 的选择"
    ],
    "correctIndex": 0,
    "explanation": "Bun 在未设置时把 NODE_ENV 默认设为 development，从而决定加载哪个分层文件。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "bun add -g cowsay 后在另一个 shell 里 `cowsay hi` 能工作，因为 -g：",
    "options": [
      "把 cowsay 复制进了每个项目",
      "手动把 cowsay 加进了 ~/.bashrc 文件",
      "全局安装 cowsay，并把其 bin 链接到 PATH 上 Bun 的全局 bin 目录",
      "到处把 cowsay 做成了 devDependency"
    ],
    "correctIndex": 2,
    "explanation": "全局安装通过 Bun 的 install/bin 目录在全机器暴露二进制。",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "在既没有 package.json 也没有 lockfile 的文件夹里 bun install：",
    "options": [
      "下载整个 npm registry 索引",
      "创建 package.json/lockfile 脚手架且不安装任何东西（或警告）—— 没有声明依赖",
      "总是致命失败",
      "默认装 demo 用的 react"
    ],
    "correctIndex": 1,
    "explanation": "没有清单就没可安装的东西；Bun 会初始化最小的项目文件。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "expect([1,2]).toEqual([1,2]) —— 结果？",
    "options": [
      "失败 —— 数组引用不同",
      "失败 —— toEqual 只适用于对象",
      "只有用 toBe 才能通过",
      "通过 —— 深层相等比较数组内容"
    ],
    "correctIndex": 3,
    "explanation": "toEqual 对数组/对象做递归的结构比较。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "test('async', async () => { expect(await Promise.resolve(3)).toBe(3); }) 通过的原因：",
    "options": [
      "测试回调返回一个 Promise，Bun 在判定通过/失败前先 await 它",
      "Bun 中异步测试会自动跳过",
      "异步函数内的 expect 在注册时就同步运行",
      "Bun 会轮询全局状态直到 3 出现"
    ],
    "correctIndex": 0,
    "explanation": "运行程序会 await 异步测试函数。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "const fn = mock(() => 1); fn.mockImplementation(() => 2); console.log(fn()) 输出：",
    "options": [
      "1 —— 原实现不可变",
      "undefined —— mock 第一次调用后就变成存根",
      "2 —— mockImplementation 替换了实现",
      "在 Bun 中抛错；只能用 jest.fn"
    ],
    "correctIndex": 2,
    "explanation": "mock 函数支持动态变更实现。",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "bun test --timeout 20，测试在断言前 sleep 100ms =>",
    "options": [
      "测试通过，因为超时只是建议",
      "测试在超时时失败（约 20ms），尽管断言之后会通过",
      "整轮运行挂起直到测试完成然后通过",
      "Bun 中忽略 timeout 标志"
    ],
    "correctIndex": 1,
    "explanation": "每个测试的超时（默认 5000ms，这里 20）会让超时的测试失败。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "dlopen('./x.so', {}) 不提供任何符号定义 —— lib.symbols 包含：",
    "options": [
      "每个导出都被自动无类型包裹",
      "只有 'close' 函数",
      "抛错，因为签名必须非空",
      "没有可调用符号（为空），直到你在第二个参数里声明签名"
    ],
    "correctIndex": 3,
    "explanation": "你要声明打算调用的 FFI 签名；定义为空就没有符号。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "C 函数接收回调 void(*)(int)；用 args:[FFIType.fun(...)]/callback 声明时，传给原生回调的 JS 函数会收到：",
    "options": [
      "按声明的 C 签名类型转换的参数（例如 int 对应 JS 数字）",
      "从不转换的原始指针整数",
      "一个 BunFile",
      "什么都收不到；回调不能接收参数"
    ],
    "correctIndex": 0,
    "explanation": "带类型的回调签名会转换跨边界传递的值。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "import { createServer } from 'node:http'; 在 Bun 下 createServer((req,res)=>res.end('ok')).listen(0)：",
    "options": [
      "listen(0) 抛 ERR_NOT_IMPLEMENTED",
      "listen(0) 改绑端口 3000",
      "能工作 —— server.address().port 给出临时端口，如同 Node",
      "必须经 express adapter 才能运行"
    ],
    "correctIndex": 2,
    "explanation": "node:http 的兼容涵盖 createServer/listen，以服务应用代码。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "const buf = Buffer.from('hi'); 在 Bun 下 buf.toString() 输出：",
    "options": [
      "抛 ReferenceError，Buffer 未定义",
      "hi —— Node 的 Buffer 全局已实现",
      "'<Buffer hi>' 调试形式",
      "undefined，因为 Bun 只使用 Uint8Array API 面"
    ],
    "correctIndex": 1,
    "explanation": "Bun 提供与 Node 兼容的 Buffer，以服务生态代码。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Scripts：{\"dev\":\"ts-node src/index.ts\"} 最小迁移：Bun 下 dev 改成什么？",
    "options": [
      "\"dev\": \"node --loader ts-node/esm src/index.ts\" 不变",
      "\"dev\": \"bun build src/index.ts\"（build 不是运行）",
      "需要 \"dev\": \"bunx nodemon\" 包装",
      "\"dev\": \"bun --watch src/index.ts\"（或 bun run --watch src/index.ts）"
    ],
    "correctIndex": 3,
    "explanation": "在脚本里把运行器换成 Bun 原生的 TS+watch。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "带 ts-jest transform 的 jest.config.ts —— 迁到 Bun test 时如何处理 transform 配置？",
    "options": [
      "TS 测试无需处理：bun test 原生转译 TS；配置只为 Jest 保留",
      "必须保留 ts-jest 安装，否则测试无法解析",
      "Bun 需要 SWC 的 jest transformer 配置",
      "Bun test 会自动读取 jest.config 的 transform"
    ],
    "correctIndex": 0,
    "explanation": "原生转译消除了 ts-jest/Babel 的 transform 步骤。",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "bun build ./server.ts --compile --outfile server && ./server —— 目标机器没有装 Bun 时：",
    "options": [
      "二进制内报错 'bun: command not found'",
      "旁边还需要 node server.js",
      "能运行 —— 可执行文件内嵌了 Bun 运行时和服务器入口",
      "只有把 server.ts 也复制过去才能工作"
    ],
    "correctIndex": 2,
    "explanation": "编译出的可执行文件是自包含的（运行时已包含）。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "CI 步骤：bun install --production && bun run migrate && bun server.ts —— 该镜像里的 devDeps（vitest）：",
    "options": [
      "存在但未被使用",
      "不存在 —— --production 省略了 devDependencies，所以运行时导入 vitest 会失败",
      "自动全局安装",
      "导致 migrate 步骤被跳过"
    ],
    "correctIndex": 1,
    "explanation": "按设计，生产安装会排除开发工具。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "[...new Bun.Glob('*.md').scanSync({cwd:'.'})] 在有 a.md、b.txt、c.md 的文件夹里 =>",
    "options": [
      "只有 ['b.txt']",
      "抛错，因为 Bun API 家族中不存在 scanSync",
      "所有文件（含被模式忽略的 .txt）",
      "['a.md','c.md']，按扫描顺序"
    ],
    "correctIndex": 3,
    "explanation": "Glob 扫描只返回模式匹配项；同步扫描变体面向工具/脚本存在。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "用 Bun.hash('token') 保存密码校验值是：",
    "options": [
      "不安全 —— 快速非密码学哈希；应用 Bun.password.hash（bcrypt/argon2 级）或密码学级 KDF",
      "安全 —— Bun.hash 底层就是 bcrypt",
      "哈希两次就安全",
      "等价于 node:crypto 的 scrypt"
    ],
    "correctIndex": 0,
    "explanation": "快速哈希用于缓存/映射，不用于凭据存储。",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "主线程：const w=new Worker('./w.ts'); w.postMessage('go'); w.onmessage=e=>console.log(e.data)，worker 回显 'done' 时日志输出：",
    "options": [
      "go（回显会自动成为 postMessage 输入的回显）",
      "undefined，必须先 w.terminate()",
      "done",
      "抛错，因为 Worker 只能用 node:worker_threads 前缀"
    ],
    "correctIndex": 2,
    "explanation": "消息事件双向携带对端发送的数据。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "const s = Bun.file('big.log').stream() 产生的 reader 分块是：",
    "options": [
      "按换行自动切分的字符串",
      "按顺序的文件数据 Uint8Array 分块",
      "单块的完整文件字符串",
      "对象 {chunk, offset}"
    ],
    "correctIndex": 1,
    "explanation": "Blob 的 stream() 经 ReadableStream reader 发出二进制分块。",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "await $`echo ${'a b'}`.text() —— Bun shell 对 'a b' 的插值处理是：",
    "options": [
      "分成两个 shell 词（拆词成参数 a 与 b）",
      "原始注入进 shell 命令字符串且不转义",
      "抛错，因为 $ 模板里空格不合法",
      "一个参数，空格被安全地加引号/转义（不会拆成两个参数）"
    ],
    "correctIndex": 3,
    "explanation": "Bun shell 会转义插值的值，使用户输入保持单个参数 —— 这是安全模式。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "const r = await $`false`.nothrow(); 时 r.exitCode 是：",
    "options": [
      "1（捕获了非零退出且未抛错）",
      "0，因为 nothrow 会吞成成功",
      "undefined；exitCode 只在 Bun.spawn 上才有",
      "仍会抛错；nothrow 仅 spawn 可用"
    ],
    "correctIndex": 0,
    "explanation": "nothrow 返回 ShellOutput；应显式检查 exitCode/stderr/stdout。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "入口中的副作用 import './setup.ts' 在入口模块其余主体之前运行 setup.ts 的顶层代码，因为：",
    "options": [
      "Bun 在首次函数调用时才惰性运行 setup.ts",
      "入口主体先运行，import 只是提升的注册",
      "ESM 的 import 会先执行被导入模块，再执行导入模块的主体（深度优先）",
      "副作用 import 在 Bun 中被忽略"
    ],
    "correctIndex": 2,
    "explanation": "模块图先求值 import —— 这是 preload/setup 模式的基础。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "依赖 package.json 中的 exports 条件 'bun'：target bun 的 bundle 与浏览器 bundle 的解析：",
    "options": [
      "'bun' 在每个 target 里都总是胜出",
      "target bun 时选 'bun' 条件；target browser 时选浏览器条件（条件驱动解析）",
      "Bun.build 忽略 exports 条件",
      "只读 'bun' 条件，其他的会报错"
    ],
    "correctIndex": 1,
    "explanation": "条件导出让包能按运行时提供不同入口；target 负责选择它们。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "await Bun.password.hash('hunter2') 返回：",
    "options": [
      "'hunter2' 经 Bun.hash 快速哈希后的值",
      "一个数字",
      "undefined；Bun 里密码哈希需要 bcrypt npm 包",
      "一个带盐的密码哈希字符串（Bun.password 默认 bcrypt 级），之后可校验 —— 不是明文"
    ],
    "correctIndex": 3,
    "explanation": "Bun.password 提供合适的密码哈希默认值；切勿为凭据自制快速哈希。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "import { $ } from 'bun' 与全局 Bun.$ —— 等价吗？",
    "options": [
      "是，Bun.$ shell 标签也从 \"bun\" 模块导出以供显式导入",
      "$ 只以全局魔法标识存在",
      "导入 $ 会抛错；shell 仅限 CLI",
      "\"bun\" 模块只导出版本信息"
    ],
    "correctIndex": 0,
    "explanation": "bun: / bun 模块表面镜像了全局 Bun API，供可导入访问。",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": ".d.ts 中 declare module '*.svg' 的环境类型对 bun run 的效果？",
    "options": [
      "Bun 会从声明注册一个 SVG loader",
      "缺声明时 Bun 在运行时失败",
      "仅对编辑器/tsc；无论环境声明如何，Bun 都照常运行 import（不做类型检查）",
      "环境类型会作为 JS 执行"
    ],
    "correctIndex": 2,
    "explanation": ".d.ts 声明供工具使用；运行时加载是分离的 bundler/loader 行为。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "server.stop(true) 与 server.stop() 的区别：",
    "options": [
      "只停空闲 keep-alive",
      "强制关闭活动连接（WebSocket code 1001），而不是排空进行中的工作",
      "对 HTTP 无效，只影响 TLS",
      "需要一个回调参数"
    ],
    "correctIndex": 1,
    "explanation": "这个布尔标志强制立即关闭；默认的 stop 是优雅的。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "const move = db.transaction((from,to,amt)=>{ db.query('UPDATE a SET n=n-? WHERE id=?').run(amt,from); db.query('UPDATE a SET n=n+? WHERE id=?').run(amt,to); }); move(1,2,50); 若第二次 update 抛错，结果是：",
    "options": [
      "第一次借记提交，第二次丢失（钱被销毁）",
      "move() 重试直到两者都成功",
      "Bun 记录错误后继续执行下一条语句",
      "两次更新都回滚 —— 两个余额都不变，因为事务是原子的"
    ],
    "correctIndex": 3,
    "explanation": "db.transaction 把 fn 包在 BEGIN/COMMIT 中，抛错时回滚。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "routes: { '/old': Response.redirect('/new', 301) } —— GET /old 时客户端收到：",
    "options": [
      "301 Moved Permanently，带 Location: /new 请求头",
      "200，响应体 '/new'",
      "404，因为重定向需要 handler 函数",
      "Bun 在服务器端跟随重定向，直接返回 /new 内容"
    ],
    "correctIndex": 0,
    "explanation": "Response.redirect 构建的重定向响应可用作静态路由。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "哪个 Bun 全局函数返回以纳秒为单位的高分辨率单调时间戳，适合测量经过的时间？",
    "options": [
      "Date.now()，它返回自 UTC 午夜以来的纳秒数",
      "Bun.nanoseconds()，一种单调时钟，其绝对起点是任意的——只有两次读取之差才有意义",
      "performance.timeOrigin，Bun 会在每次调用时更新它",
      "Bun.Date.now() 以纳秒为单位，基于墙钟"
    ],
    "correctIndex": 1,
    "explanation": "Bun.nanoseconds() 是用于测量时长的单调高分辨率计时器；和 performance.now() 一样，其起点是任意的，所以要把两次读取相减。基于日期的时钟在系统时钟被调整时会跳变，因此不适合测量时间间隔。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "当 git 已安装时，Bun.which('git') 做什么？当 git 不在 PATH 中时，它又返回什么？",
    "options": [
      "找到时原样返回字符串 'git'，缺失时抛 ENOENT",
      "运行 git --version 并返回其 stdout，缺失时返回空字符串",
      "找到时返回 git 可执行文件的绝对路径，当 PATH 中没有名为 git 的可执行文件时返回 null",
      "返回一个 Promise，解析为该路径，缺失时以错误拒绝"
    ],
    "correctIndex": 2,
    "explanation": "Bun.which 会搜索 PATH（同步进行，和 shell 的 which 一样），返回解析出的可执行文件路径或 null，这样调用方可以在启动工具之前先检测它是否存在。它从不运行该命令。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis",
      "process-and-shell"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "什么时候适合用 Bun.escapeHTML(value)？",
    "options": [
      "压缩 HTML 输出、去掉已弃用的标签时",
      "在 Bun.serve 处理函数里把 HTML 解析为 DOM 树时",
      "给 Response 设置 Content-Type 为 text/html 请求头时",
      "把不受信任的字符串插值进 HTML 标记中时，这样 <、>、& 和引号等字符会变成 HTML 实体，而不是标记"
    ],
    "correctIndex": 3,
    "explanation": "escapeHTML 会中和那些能让值跳出其 HTML 上下文的字符；其他选项描述的是压缩、解析（Bun 没有内置 DOM 解析器）和请求头，都不是转义的作用。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "TypeScript 的 'satisfies' 操作符在 Bun 运行时有什么效果？",
    "options": [
      "运行时什么都不做：表达式保留其普通的 JavaScript 值，satisfies 只是编译时检查，确保值符合给定类型",
      "把值包装成运行时类型守卫，不符合类型时抛错",
      "冻结该对象，使其属性之后不能重新赋值",
      "把对象字面量转换成具名类型的类实例"
    ],
    "correctIndex": 0,
    "explanation": "satisfies 和其他类型层面的语法一样会被转译器擦除；值不会被动过。运行时检查或冻结需要显式代码，而 satisfies 不会生成这类代码。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "哪种 TypeScript 语法会迫使 Bun 的转译器生成真正的运行时代码，而不是像接口和类型别名那样被简单擦除？",
    "options": [
      "type Id = string 这类类型别名，会变成带品牌的运行时对象",
      "枚举：普通 enum 在运行时会变成一个真实的 JavaScript 对象，把名称映射到值",
      "接口，会被生成为抽象基类",
      "as-const 断言，会在运行时冻结该值"
    ],
    "correctIndex": 1,
    "explanation": "只有枚举（以及类参数属性）有运行时 footprint；接口、别名和 as-const 都被完全擦除。这就是为什么转译后可以在普通 JavaScript 中读取枚举值。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "在被 Bun 运行的 .ts 文件中，declare const VERSION: string; 这类 'declare' 环境声明的运行时效果是什么？",
    "options": [
      "Bun 会以 undefined 值创建该绑定，并记录一条警告",
      "Bun 会生成一个 JavaScript const VERSION 声明，初始化为空字符串",
      "什么也不会生成：declare 只是告诉类型检查器绑定存在于别处，所以运行时读取 VERSION 会失败，除非有真正的代码定义它",
      "该声明在运行时会被转换成 process.env 的查找"
    ],
    "correctIndex": 2,
    "explanation": "declare 纯粹是类型系统的语句，会被擦除；它不创建任何 JavaScript 绑定。环境声明描述的是由其他代码提供的全局变量，它们本身不提供这些变量。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "在 bun:test 中，afterAll 钩子相对于其所在文件或 describe 块中的测试何时运行？",
    "options": [
      "在每个测试之前运行，在测试之间重置共享状态",
      "仅当该作用域内至少有一个测试失败时运行",
      "在第一个测试完成后立即运行，之后跳过",
      "在该作用域内所有测试都结束后运行一次，无论通过还是失败"
    ],
    "correctIndex": 3,
    "explanation": "afterAll 是 beforeAll 的清理对应项：它在该作用域的测试完成后恰好运行一次，即使个别测试失败，作用域内的钩子也会运行。逐测试重置是 beforeEach/afterEach 的工作。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "哪个 bun:test 匹配器断言 mock 函数曾以特定参数被调用？",
    "options": [
      "expect(fn).toHaveBeenCalledWith(arg1, arg2)，它比较已记录的调用参数（对象为深比较）",
      "expect(fn).toHaveBeenCalled(arg1) 只检查参数个数，不检查值",
      "expect(fn).withArgs(arg1) 为未来的调用登记预期参数",
      "expect(fn).toBeCalled(arg1) 只要 mock 曾经被调用过就通过，忽略参数"
    ],
    "correctIndex": 0,
    "explanation": "toHaveBeenCalledWith 会检查至少一次已记录调用的参数；其他名字要么不存在于 bun:test，要么检查的是更弱的东西，比如只是被调用过。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "代码在运行时设置 process.env.FEATURE_X = 'on'，然后读取 Bun.env.FEATURE_X。会读到什么值？",
    "options": [
      "在从磁盘上的 .env 文件重新加载对象之前都是 undefined",
      "'on'——通过一个名字写入的值能通过另一个名字看到，因为它们是同一环境存储的视图",
      "最初从 .env 加载的值，因为 Bun.env 是冻结的快照",
      "只有 shell 的值，因为运行时写入的是私有副本"
    ],
    "correctIndex": 1,
    "explanation": "在 Bun 中，Bun.env 和 process.env 共享同一个底层存储，所以通过任一方进行的修改都能立即在两者中看到。两者都不是在启动时拍的快照。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": ".env 文件包含一行 EMPTY=，等号之后什么都没有。在 Bun 下 process.env.EMPTY 保存什么？",
    "options": [
      "undefined，完全等同于变量不存在",
      "null，表示该变量被显式清除了",
      "空字符串 ''——该变量已设置，值为空",
      "字面文本 '=' 作为其值"
    ],
    "correctIndex": 2,
    "explanation": "空赋值仍会把变量定义为值 ''。区分 '' 和 undefined 很重要：'EMPTY' in process.env 为 true，而缺失的变量读取起来是 undefined。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "为什么把 .env 一并 COPY 进构建上下文包含本地 .env 文件的 Docker 镜像是危险的，即使应用从运行时环境读取密钥？",
    "options": [
      "Docker 会把 .env 合并进镜像元数据，并通过容器的 HTTP 端口对外提供",
      "当 Bun 发现镜像中存在 .env 文件时，会拒绝在容器内启动",
      "构建会失败，因为 bun install 会校验不存在 .env 文件",
      ".env 文件被烘焙进镜像层，任何拿到镜像的人都能提取出来，从而永久泄漏这些密钥，包括之后被覆盖的层中的密钥"
    ],
    "correctIndex": 3,
    "explanation": "被复制进某层的文件即使之后被下一层删除，也能从镜像历史/归档中恢复出来。密钥应该放在运行时注入的环境变量里，上下文中的 .env 应通过 .dockerignore 排除。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment",
      "deployment"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "BunFile.slice(start, end) 会产生什么，遵循它所扩展的 Web Blob？",
    "options": [
      "一个新的惰性 Blob/BunFile 视图，只覆盖字节范围 [start, end)，而不把整个文件读入内存",
      "磁盘上一个被截断到给定字节范围的文件副本",
      "一个 ReadableStream，只产出该范围内的完整行",
      "一个 ArrayBuffer，包含切片的字节，是急切读取的"
    ],
    "correctIndex": 0,
    "explanation": "slice() 遵循 Blob 语义：它创建一个子范围视图，被消费时仍从底层文件惰性读取。它不会写新文件，也不会急切地读进 ArrayBuffer。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "对于大二进制文件，哪种 BunFile 读取方法会逐块流式输出内容，而不是一次性全部加载进内存？",
    "options": [
      "带 streaming: true 选项的 file.arrayBuffer()",
      "file.stream()，它返回一个 Uint8Array 块组成的 ReadableStream，你可以用 reader 泵送它或把它管道到别处",
      "在文件大小上循环 await 的 file.bytes()",
      "带块大小参数反复调用的 file.text()"
    ],
    "correctIndex": 1,
    "explanation": "stream() 是流式读取路径；arrayBuffer() 和 text() 会把全部内容实例化，两者都不接受所列的流式选项。大载荷时用 stream()（或把 BunFile 直接传给 Response/fetch）。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "await Bun.write('logs/app.log', data, { append: true }) 与默认的 Bun.write 行为有什么不同？",
    "options": [
      "它会写两次数据：一次写文件，一次写 stdout",
      "它会把写入推迟到进程退出时，与之后的写入合并",
      "它把数据追加到现有文件末尾，而不是截断并替换其内容",
      "它把文件创建为只读，之后的写入会快速失败"
    ],
    "correctIndex": 2,
    "explanation": "append 选项把 Bun.write 从截断替换切换为末尾追加语义，这是日志文件的通常选择。父目录仍会按需创建，和普通写入一样。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "对同一命令，Bun.spawnSync 与 Bun.spawn 有何不同？",
    "options": [
      "spawnSync 在 Worker 线程中运行命令，所以事件循环保持空闲",
      "spawnSync 只支持 shell 内置命令，而 spawn 支持真正的可执行文件",
      "spawnSync 返回一个 Promise，因为跳过了进程创建而解析得更快",
      "spawnSync 会阻塞事件循环直到子进程结束，并直接返回其输出；而 spawn 是异步的，并流式传输事件"
    ],
    "correctIndex": 3,
    "explanation": "Sync 后缀表示同步：适用于启动时的小型一次性查询，但在服务器里有害，因为其间什么都跑不了。spawn 会立即返回子进程句柄供你 await 或流式读取。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "在 Bun.spawn 和 Bun.$ 中，cwd 选项控制什么？",
    "options": [
      "子进程启动时的工作目录，不改变父进程自身的工作目录",
      "Bun 为父进程从中加载 .env 文件的目录",
      "当子进程 stdout 被重定向到文件时，Bun 写入该文件的文件夹",
      "一个必须已包含该可执行文件的目录，可执行文件会相对于它解析"
    ],
    "correctIndex": 0,
    "explanation": "cwd 设置子进程的初始目录（默认为父进程的目录）；在父进程里用 process.chdir 会是影响一切的全局副作用。可执行文件查找仍按惯例使用 PATH。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "主线程如何恰当地停止不再需要的 Bun Worker？",
    "options": [
      "调用 worker.close()，它会先优雅地处理完当前的消息队列",
      "调用 worker.terminate()，它停止该 Worker 线程；之后其 onmessage 处理函数不会再为该 Worker 触发",
      "发送一条特殊 'terminate' 消息，并等待 Worker 回复",
      "删除对该 Worker 的所有引用，让垃圾回收停掉它"
    ],
    "correctIndex": 1,
    "explanation": "terminate() 是标准 Web Worker 的关闭方式：它立即杀掉线程。Worker 上没有 close()，也没有基于消息的协议——仅仅不再收到消息的 Worker 会继续运行。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "用转移列表给 Worker 发消息，例如 worker.postMessage(buffer, [buffer])，发送端的那块 ArrayBuffer 会怎样？",
    "options": [
      "该缓冲区会被复制到 Worker，发送端同时被标为只读",
      "该缓冲区会被序列化为 JSON，并在 Worker 里重新解析",
      "所有权转移到 Worker：缓冲区在发送端被分离（byteLength 变为 0），Worker 完整接收它，避免了一次拷贝",
      "在 Worker 回复之前什么都不会变，回复后两边共享同一内存"
    ],
    "correctIndex": 2,
    "explanation": "转移会让发送端的缓冲区失效，这样同一块内存可以不经拷贝直接交给对方——这就是经典的零拷贝大块数据路径。不带转移列表的普通 postMessage 则会克隆（拷贝）数据。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "bun remove <package> 对 package.json、锁文件和 node_modules 做了什么？",
    "options": [
      "它只删除 node_modules 里的文件夹，package.json 不动",
      "它把该包归档进全局缓存，以便离线恢复",
      "它只从 node_modules 移除该包，并在 package.json 中把它标为可选",
      "它从 package.json 的 dependencies 中移除该包，更新 bun.lock，并在没有其他需要时从 node_modules 中删除它"
    ],
    "correctIndex": 3,
    "explanation": "remove 是 add 的逆操作：清单、锁文件和已安装的树都会被一致地更新。手动删除 node_modules 会留下过期的清单条目，之后安装又会把它们恢复出来。",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "为什么 Bun 要求在运行带生命周期（postinstall）脚本的包之前先信任它们，那种信任通常如何记录？",
    "options": [
      "未受信任的包其生命周期脚本在安装时被阻止；运行 bun pm trust <pkg>（或在 package.json 的 trustedDependencies 里列出它）可显式批准它们",
      "生命周期脚本总是会运行，但 Bun 会给未受信任的包显示警告横幅",
      "只有某个日期之前发布的包需要信任，新包会自动受信任",
      "信任某个包会让 bun install 跳过下载，改用本地缓存"
    ],
    "correctIndex": 0,
    "explanation": "Bun 不会默默执行任意包的安装脚本；批准是显式选择的，这样被攻陷或抢注的依赖就不能在未经理你同意时在安装期运行代码。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "与普通的 bun add 相比，bun add --exact <package> 在 package.json 中记录什么？",
    "options": [
      "一个 git URL，固定到安装时当前的那个提交",
      "已安装的精确版本，不带 ^ 或 ~ 前缀，这样未来的安装就不会漂移到更新的兼容版本",
      "同一包同时放在 dependencies 和 devDependencies 中，以保证可用",
      "用完整性哈希代替该包的 semver 范围"
    ],
    "correctIndex": 1,
    "explanation": "--exact（简写 -E）写入裸版本字符串；普通 bun add 写入 caret 范围，允许安装在大版本内移动。它不改变包的获取位置，也不绕过锁文件。",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Bun.build 的 naming 选项中，[name]、[ext] 和 [hash] 这几个标记在输出文件名里展开成什么？",
    "options": [
      "对应 bundle 输出目标格式（esm、cjs、iife）的占位桶",
      "在构建时被替换为同名 process.env 变量的值的标记",
      "每个输出各自的占位符：入口文件的基本名、它的扩展名，以及输出文件的内容哈希，例如 naming: '[name]-[hash].[ext]'",
      "Bun 自动插在 outdir 与输出文件名之间的固定段"
    ],
    "correctIndex": 2,
    "explanation": "naming 用入口名、扩展名和内容哈希的标记来控制输出文件名（对缓存刷新很有用）。环境变量是通过 define 替换的，不是用 naming。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Bun.build 的 format 选项（'esm'、'cjs' 或 'iife'）选择什么？",
    "options": [
      "输出目录在磁盘上的布局（扁平文件还是嵌套文件夹）",
      "source map 是内联输出，还是作为单独的 .map 文件",
      "应用到标识符、空白和语法的压缩预设",
      "输出 bundle 的模块系统：ES 模块语法、CommonJS 的 require/exports，或没有模块导出的单个立即调用脚本"
    ],
    "correctIndex": 3,
    "explanation": "format 选择输出的外层包装/语法，使其能在目标环境中加载；代码分割只在 esm 输出时才有效。压缩和 source map 由各自的选项控制。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "为什么 Bun.build 中的 splitting: true 需要 format: 'esm'（默认值）才能生效？",
    "options": [
      "代码分割会生成多个互相 import 的块，只有 ES 模块输出能表达这一点；cjs/iife 输出都是单个自包含文件",
      "因为 browser 目标会强制 ESM，分割只对浏览器 bundle 生效",
      "cjs/iife 格式下禁用分割纯粹是打包器的许可限制",
      "块只能在同时开启 minify 时惰性加载，而 minify 默认是 esm"
    ],
    "correctIndex": 0,
    "explanation": "共享块是被 import 语句引用的独立文件，所以 cjs 或 iife 这样的单文件格式无法表示它们。这是格式的能力限制，不是目标或压缩的限制。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "transpiler.scanImports(code) 返回什么，为什么用它代替 transformSync？",
    "options": [
      "一个转换后的 bundle，所有 import 都被内联为单独的输出块",
      "在源码中找到的 import 说明符列表（不转换它），例如为了低成本构建依赖图",
      "代码若被执行会导出的模块命名空间对象的 Promise",
      "描述哪些 import 不安全或已弃用的诊断信息"
    ],
    "correctIndex": 1,
    "explanation": "scanImports 只解析到足以报告 import 为止——不产生转译输出。当你需要图/说明符而不是转换后的代码时，它是快速路径。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "new Bun.Transpiler({ target: 'bun' | 'node' | 'browser' }) 的 target 选项影响什么？",
    "options": [
      "转译器在其下返回结果字符串的文件名扩展名",
      "transformSync 是同步运行，还是返回 Promise",
      "转译器可以假设哪些平台全局/内置存在，以及它解析哪些 import 条件，与输出将运行的环境相匹配",
      "附到转换后代码上的 source map 格式"
    ],
    "correctIndex": 2,
    "explanation": "target 告诉转译器哪些运行时功能可以安全生成，以及裸说明符如何解析（例如 bun 条件）。它不改变 API 形态：transformSync 对每个 target 都保持同步。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "除了选择 loader 'tsx' 之外，如何通过 Bun.Transpiler 给 JSX 文件传选项？",
    "options": [
      "通过源码字符串第一行上的指令注释，由转译器扫描找到",
      "只能通过磁盘上的 tsconfig.json；Transpiler 构造函数不接受 JSX 设置",
      "通过 define 选项，用键 'jsx.runtime' 选择转换方式",
      "通过 jsx 选项，如 { runtime: 'automatic', importSource: 'preact' }，控制 JSX 是变成从该运行时导入的 jsx()/jsxs() 调用"
    ],
    "correctIndex": 3,
    "explanation": "Bun.Transpiler 接受与 tsconfig 的 jsx/importSource 字段对应的 jsx 设置，所以字符串转换可以在没有 tsconfig 文件的情况下使用自动或经典运行时。loader 'tsx' 只是启用 JSX 解析。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "哪些额外标志可以和 bun build --compile 组合，以缩小并调试单文件可执行程序？",
    "options": [
      "例如 --minify 让输出更小，--sourcemap 随二进制一同提供 source map；结果仍然是一个自包含的可执行文件",
      "只有 --outfile 可以组合；任何其他标志都会让 --compile 失败",
      "--target 与 --compile 不兼容，所以永远无法交叉编译",
      "必须有 --splitting 标志，否则编译器会拒绝共享块"
    ],
    "correctIndex": 0,
    "explanation": "--compile 把 bundle 变成独立可执行文件，并可与通常的构建标志组合，如 --minify、--sourcemap 和用于交叉编译的 --target。在单个二进制里，分割没有意义。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Bun 编译可执行程序中的 'baseline' 目标（如 --target=bun-linux-x64-baseline）做什么用？",
    "options": [
      "为 32 位 x86 编译，让二进制能在非常老的硬件上运行",
      "面向没有 AVX2 指令的 x86-64 CPU，用一点性能换取与老旧/虚拟化机器的兼容，否则那些机器会崩溃",
      "剥离 JavaScriptCore 引擎，把二进制大小压到固定上限以下",
      "强制二进制以解释方式运行（无 JIT），以求最大可移植性"
    ],
    "correctIndex": 1,
    "explanation": "默认 x64 目标可能会用 AVX2；在缺少它的 CPU 上进程会以 SIGILL 死掉。baseline 构建避开了那些指令，所以同一二进制能在较老的机器上运行，代价是一些速度。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "const server = Bun.serve({ port: 8080, fetch }) 启动后，哪些属性能说明它在哪里监听？",
    "options": [
      "只有 server.listenAddress，因为 port 已从选项对象中被消费",
      "仿 node:http 的 server.address()，返回 { port, family } 对象",
      "server.port（8080）和 server.hostname，还有表示完整源的 server.url",
      "什么都没有：Bun.serve 的返回值不携带任何监听信息"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve 返回一个 Server 对象，暴露 port、hostname、url 和 pendingRequests；不存在 node:http 风格的 address() 方法。server.url 把主机名和端口组合成可用的 URL。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Bun.serve 的 maxRequestBodySize 选项控制什么？",
    "options": [
      "Bun 向客户端流式传输 Response 时使用的内部缓冲区大小",
      "当 fetch 处理函数繁忙时排队的请求最大数量",
      "响应体超过多大时 Bun 自动启用 gzip 压缩",
      "服务器接受的最大请求体（以字节计）；更大的请求体会被拒绝，而不是无上限地缓冲"
    ],
    "correctIndex": 3,
    "explanation": "maxRequestBodySize 限制传入请求体的缓冲，作为对滥用上传的防护（默认很宽松，128 MB）。向外流式传输和连接排队由其他机制控制。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "怎么做才能让 Bun.serve 自己终结 TLS，而不是用普通 HTTP？",
    "options": [
      "传 tls 选项，如 Bun.serve({ tls: { key: <私钥>, cert: <证书> }, fetch })，客户端就能用 https:// 连接同一服务器",
      "在调用 Bun.serve 之前设置 process.env.HTTPS = '1'，Bun 会配一张证书",
      "用 Bun.tls(response) 包装 fetch 处理函数的 Response，以升级每条连接",
      "Bun.serve 不能终结 TLS；TLS 必须总是由它前面的反向代理处理"
    ],
    "correctIndex": 0,
    "explanation": "Bun.serve 接受类似 node:https 选项的 tls: { key, cert, ca, passphrase ... }，所以 Bun 服务器可以直接提供 HTTPS。反向代理仍然常见，但不是必需的。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "server.reload({ fetch: newFetch }) 对正在运行的 Bun.serve 服务器做了什么？",
    "options": [
      "重启整个进程，并从磁盘重新读取入口文件",
      "在同一个监听 socket 上换上新的 fetch 处理函数（及其他选项），新请求会用 newFetch，且不丢端口或在途连接",
      "重新加载所有 .env 文件，并在新的随机端口上重启监听",
      "重放旧处理函数繁忙时到达的待处理请求"
    ],
    "correctIndex": 1,
    "explanation": "reload 在进程内热替换处理逻辑——socket、端口和现存的 WebSocket 连接都保留。它不是进程重启，也不会重读 env 文件或磁盘上的文件。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "在 Bun.serve 的 routes 对象中，一个请求同时匹配 '/users/new' 和 '/users/:id'，哪个处理函数运行？",
    "options": [
      "以你写的对象字面量中哪个键先出现为准",
      "参数路由，因为 :id 处理函数先于静态的被检查",
      "精确的静态路由 '/users/new'——Bun 更偏好具体的静态段而非参数匹配",
      "Bun 在启动时抛出歧义错误，列出两个冲突的路由"
    ],
    "correctIndex": 2,
    "explanation": "路由优先级按具体程度，而不是声明顺序：静态段胜过 :params，后者胜过通配符。所以可以安全地把 /users/new 与 /users/:id 并排注册。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Bun.serve 的 routes 对象中哪个路由模式是兜底的 catch-all，它的优先级在哪里？",
    "options": [
      "''（空字符串键）匹配其他路由漏掉的每一个请求",
      "名为 'default' 的 routes 条目接收没有任何模式匹配的请求",
      "不存在 catch-all 的概念；没有 fetch 处理函数时未匹配的路径会挂起",
      "'/*'（裸通配符）匹配任何没被更具体路由匹配的路径，在没有 fetch 处理函数处理它时充当兜底"
    ],
    "correctIndex": 3,
    "explanation": "诸如 '/*' 的通配路由是优先级最低的匹配，因此是惯用的兜底（常与静态处理函数搭配）。定义 '' 或 'default' 这类键没有特殊含义。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "ws.close(code, reason) 除了无参数默认外还能接受哪些参数，它们传达什么？",
    "options": [
      "可选的数值型 WebSocket 关闭码（如 1008 策略违规）和一段简短 UTF-8 原因字符串，会递送到对端的 close 事件",
      "一条消息载荷，作为最后一个文本帧在连接关闭前发送",
      "该 socket 关闭时取消订阅的主题名",
      "一个选项对象 { drain: boolean }，控制是否刷出缓冲的数据"
    ],
    "correctIndex": 0,
    "explanation": "close(code, reason) 用该码/原因执行 WebSocket 关闭握手（默认值 1000 和 ''）。它不发送应用消息；取消订阅是单独的操作。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "在 Bun.serve 的 websocket 选项中设置 perMessageDeflate: true 有什么取舍？",
    "options": [
      "完全禁用压缩，所有帧都无压缩发送",
      "对 WebSocket 帧逐条 DEFLATE 压缩：大/重复消息带宽更省，代价是每条消息的 CPU 和一点延迟",
      "先把消息攒一个固定间隔再刷新，减少小包开销",
      "用 zlib 派生的密钥加密帧，对端必须协商"
    ],
    "correctIndex": 1,
    "explanation": "perMessageDeflate 启用标准的 permessage-deflate 扩展：适合大文本载荷，对频繁的小消息则是浪费。它是压缩，不是加密或批处理。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "在 bun:sqlite 中，db.exec(sql) 做了 db.query(sql) 做不到的事是什么？",
    "options": [
      "预编译 SQL，并返回一个 .all() 异步流式返回行的语句",
      "在事务内运行 SQL，仅当回调解析时才提交",
      "执行一条或多条原始 SQL 语句（包括多语句 schema 脚本和 PRAGMA），不预编译可复用语句，也不返回行",
      "对照当前 schema 校验 SQL，急切地抛 SyntaxError"
    ],
    "correctIndex": 2,
    "explanation": "exec 是用于 DDL/PRAGMA/多语句字符串的发后不管路径；query() 预编译一条可参数化的语句，供重复的 .get/.all/.run 调用使用。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "用默认选项 new Database('app.db') 打开还不存在的 bun:sqlite 数据库文件时会发生什么？",
    "options": [
      "在调用 db.exec('CREATE DATABASE app.db') 之前会抛错",
      "Bun 在第一次写入时惰性创建文件，读取则表现为一个空表集",
      "除非显式传入 { create: true }，构造函数会抛 ENOENT",
      "SQLite 会创建该文件（连接立即可用）；创建空数据库是默认行为"
    ],
    "correctIndex": 3,
    "explanation": "SQLite 默认以可创建方式打开：缺失的文件会被创建为空，待 CREATE TABLE 就绪。若希望缺失文件报错，应传入 { create: false }（或只读）。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "如果 db.transaction(fn) 的回调在外层事务运行时又调用另一个事务，在 bun:sqlite 中会发生什么？",
    "options": [
      "内层事务作为外层事务内的 SAVEPOINT 运行，所以外层的提交/回滚仍然管辖两者",
      "Bun 抛出 'transaction already active'，内层写入被丢弃",
      "内层调用默默变成空操作，其 fn 从不执行",
      "SQLite 会提前提交外层事务，破坏剩余语句的原子性"
    ],
    "correctIndex": 0,
    "explanation": "嵌套事务辅助函数映射到 savepoint：内层失败会回滚到其 savepoint，只有最外层的提交才会让一切持久化。这使得多步辅助函数可以组合。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "在 bun:ffi 中，签名带 returns: 'u64'（或 'i64'）会产生什么 JavaScript 类型？",
    "options": [
      "普通 number，静默四舍五入到最接近的可表示双精度数",
      "BigInt，因为 64 位整数超出了 JavaScript number 能精确表示的安全范围",
      "一串十进制数字，需要你自己解析",
      "一个二元数组 [high, low]，元素是 32 位整数"
    ],
    "correctIndex": 1,
    "explanation": "64 位 FFI 结果会被转成 BigInt，保证不丢精度；传回去时也用 BigInt 值。i32 这类 32 位类型返回普通 number。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "bun:ffi 的 CString 辅助函数对指向以 NUL 结尾的 C 字符串的数值指针做了什么？",
    "options": [
      "把一个 JavaScript 字符串写进新分配的内存，并返回它的指针",
      "把指针值本身转成十进制字符串",
      "读取该指针处一直到终止 NUL 的字节，并以 JavaScript 字符串返回（空指针时返回空字符串）",
      "登记该指针，让 Bun 在垃圾回收运行时释放这段 C 字符串"
    ],
    "correctIndex": 2,
    "explanation": "CString(ptr) 是读取 char* 数据的便捷写法；写入字符串时用 TextEncoder.encodeInto/toArrayBuffer 的缓冲区，由你自己管理。它从不为你分配或释放 C 内存。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "用 node: 前缀导入内置模块（如 import { join } from 'node:path'）在 Bun 下保证什么？",
    "options": [
      "模块首次使用时从 Node.js 注册表下载并缓存",
      "Bun 通过翻译层把代码转成纯浏览器 JavaScript 来运行",
      "运行时会替换上一个仅供 TypeScript 的类型存根",
      "一定会加载 Node 的内置模块（Bun 的兼容实现），绝不会是碰巧同名的 npm 包"
    ],
    "correctIndex": 3,
    "explanation": "node: 方案强制内置模块解析，这也是它在可移植代码里受推荐的原因。Bun 原生实现这些内置模块；不会下载任何东西，也不会转译掉它们。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "在 Bun 下，process.version 为什么可能报告类似 'v24.x.x'，而 Bun.version 报告真实的 Bun 版本？",
    "options": [
      "package.json/依赖的功能检查常以 process.version 为门闩，指望它是 Node 版本，所以 Bun 在那里报告兼容的 Node 版本字符串，而把自己的版本放在 Bun.version 中",
      "Bun 内嵌了一个真正的 Node.js 运行时，只用于响应 process.version 查询",
      "process.version 是从机器上最后一次 Node.js 调用缓存来的",
      "Bun.version 取自上一次 bun add -g 安装的包版本"
    ],
    "correctIndex": 0,
    "explanation": "process.version 是兼容垫片，让为 Node 写好的用户层能力检查继续工作；Bun.version 是要针对 Bun 特定行为分支的真实运行时版本。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility",
      "migration-from-node"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "一个 Node 项目的脚本如 { \"start\": \"node dist/index.js\", \"dev\": \"node --watch src/index.ts\" }。迁移到 Bun 时那些脚本的最小改动是什么？",
    "options": [
      "把每个脚本改名成 Bun 专用的名字，并删掉 package.json 的 scripts 一节",
      "把 node 换成 bun：\"start\": \"bun dist/index.js\" 或干脆 \"bun run start\"，以及 \"dev\": \"bun --watch src/index.ts\"——同样的脚本名通过 bun run 继续工作",
      "脚本里保留 node，但加一个 \"bun\" 字段覆盖每条命令",
      "Bun 会忽略 package.json 脚本，所以 start/dev 必须移到 bunfig.toml 的 tasks 一节"
    ],
    "correctIndex": 1,
    "explanation": "Bun 是直接替换的命令运行器：bun run <script> 像 npm run 一样执行 package.json 脚本，而 bun 本身会运行 Node 运行过的那些文件。常见情形不需要改脚本名或加额外配置。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "把 TypeScript CLI 从 Node 迁移到 Bun 后，哪些 devDependencies 通常就不需要了？",
    "options": [
      "全部 devDependencies，因为 Bun 自带了测试框架的副本",
      "TypeScript 本身，因为 bun run 会做完整类型检查而非 tsc",
      "ts-node/tsx/esbuild-register 这类加载器（以及往往单独的转译一步），因为 bun run 直接执行 .ts/.tsx",
      "专门是 nodemon，因为 bun run 没有对等功能，watch 模式不受支持"
    ],
    "correctIndex": 2,
    "explanation": "Bun 内置转译器去掉了运行时 TS 加载器的必要；类型检查在 CI 中仍然属于 tsc。watch 模式由 bun --watch 覆盖，所以其他说法不成立。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "typescript"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "在 Bun.Glob 模式中，'*' 与 '**' 作为路径段有什么区别？",
    "options": [
      "'*' 也能跨目录匹配；'**' 只是为兼容保留的别名",
      "'**' 恰好匹配两个路径段，而 '*' 匹配一个",
      "'*' 在 Glob 模式中是字面星号；只有 '**' 是通配符",
      "'*' 匹配单个路径段内的任意字符（不跨越 '/'），而 '**' 段匹配零个或多个完整的路径段"
    ],
    "correctIndex": 3,
    "explanation": "Glob 遵循通常的 minimatch 语义：* 不出一个段，** 跨段（所以 'src/**/*.ts' 也匹配 src/ 直下的文件）。字面星号和固定段数之说都不对。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Bun.hash(value, seed) 的第二个（种子）参数对结果改变了什么？",
    "options": [
      "它给哈希算法播种，所以同一输入在不同种子下哈希到不同数值——可用来避免针对已知默认值的哈希洪泛碰撞",
      "它在哈希前把种子追加到输入字符串，种子为 0 时禁用哈希",
      "当 seed 是字符串时，它选择 sha256 这类密码学算法",
      "非零种子让 Bun.hash 返回十六进制字符串而不是数值"
    ],
    "correctIndex": 0,
    "explanation": "Bun.hash 可接受可选的数值型种子，用来扰动（仍为非密码学、仍为 32 位的）哈希。它不是算法选择器，也从不让哈希能安全用于密码。",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "在依赖的 package.json 中，其 \"exports\" 映射里的 \"bun\" 条件在 Bun 解析 import 时做什么？",
    "options": [
      "把该包标记为 Bun 专属，让其他运行时拒绝安装它",
      "Bun 的解析器会选中 \"bun\" 条件下的导出目标（优先于通用/default 条件），让包可以提供 Bun 专用入口点",
      "它指示 Bun 用 Bun.build 打包该包，即使别处标为 external",
      "它把该包限制在仅构建时 target: 'bun' 的浏览器 bundle"
    ],
    "correctIndex": 1,
    "explanation": "导出条件在解析时按当前活跃的目标/运行时匹配：在 Bun 下 bun 条件胜出，浏览器 bundle 中 browser/default 条件胜出。安装时并不隐含任何限制。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Bun 解析相对目录 import，如 import x from './lib' 时，在精确文件之后会尝试哪些回退？",
    "options": [
      "它会立即抛 ERR_MODULE_NOT_FOUND，因为不支持目录 import",
      "它会转到 node_modules 查找，把 './lib' 当包名看待",
      "它探测文件扩展名（如 .ts/.tsx/.js/.jsx/.mjs/.cjs 和 .json），然后试目录入口如 ./lib/index.* 和 package.json 入口字段",
      "它只试 './lib/index.js'，和 Node 旧式 CommonJS 解析完全一样"
    ],
    "correctIndex": 2,
    "explanation": "Bun 的解析器能识别扩展名和索引文件（是 Node ESM 规则的超集），这就是为什么无扩展名和目录 import 在 bun run 下可用。相对说明符不会落到 node_modules。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "输出什么？const out = await $`printf 'a\\nb\\n'`.text(); console.log(JSON.stringify(out))",
    "options": [
      "\"a\\nb\\n\"——.text() 精确保留 stdout，包括结尾换行",
      "\"a b\"——.text() 会把 stdout 里的换行压成空格",
      "undefined——printf 的输出进的是 shell 的 stderr，不是 stdout",
      "\"a\\nb\"——.text() 返回修剪后的 stdout，所以结尾换行没了，但里面那条还在"
    ],
    "correctIndex": 3,
    "explanation": ".text() 收集 stdout 并修剪周围空白，这解释了结尾换行消失的原因；内部换行是数据，不是修剪。printf 和 echo 一样写入 stdout。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "const p = Bun.spawn(['sleep', '5']); p.kill(); await p.exited; —— p.exited 解析成什么，多快？",
    "options": [
      "它很快解析（不必等满 5 秒）为终止信号，如字符串 'SIGTERM'，因为子进程被终止了",
      "它在满 5 秒后以退出码 0 解析，因为 kill() 只在退出时请求终止",
      "它以 Error 拒绝，因为杀进程会让 exited 拒绝",
      "它永不解析；被杀的进程必须改用 spawnSync 收尸"
    ],
    "correctIndex": 0,
    "explanation": "kill() 终止子进程，所以 exited 立即以终结它的信号（默认 SIGTERM）落定，而不是退出码。sleep 永远不会跑完。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "export const add = (a: number, b: number) => a + b; console.log(add(2, 3)); —— 在 bun run 下打印：",
    "options": [
      "undefined——带类型参数的箭头函数被擦除了",
      "5——批注被剥掉，箭头函数作为普通 JavaScript 执行",
      "ReferenceError，因为 Bun 找不到导出的绑定",
      "启动时的 TypeError，因为数值批注需要运行时 schema"
    ],
    "correctIndex": 1,
    "explanation": "转译会去掉 : number 批注并正常运行函数；2 + 3 是 5。擦除只影响类型，从不影响运行时值。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "const s = 'x' satisfies string; console.log(typeof s); 在 bun run 下打印：",
    "options": [
      "\"object\"——satisfies 把值包装成了类型描述对象",
      "undefined——s 像仅类型声明一样被擦除了",
      "\"string\"——satisfies 不动该值，所以 s 仍是字符串 'x'",
      "启动时抛错，因为 satisfies 要求 tsconfig strict 模式"
    ],
    "correctIndex": 2,
    "explanation": "satisfies 不做任何运行时变换：绑定持有原始字符串。只有编译器会对照类型检查它；运行时不会包装、擦除，也不会受 strict 模式门控。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "在 log.push('start'); log.push('done'); 之后，test('cleanup', () => { expect(log).toEqual(['start', 'done']); }) —— 结果？",
    "options": [
      "失败——toEqual 只对普通对象有效，不能用于数组",
      "失败——数组必须改用 toContainEqual 逐元素比较",
      "只有 log 被冻结时才通过，否则 toEqual 按引用比较",
      "通过——toEqual 深比较数组内容，两边都是 ['start', 'done']"
    ],
    "correctIndex": 3,
    "explanation": "toEqual 做递归结构相等，数组也包括在内；引用同一性是 toBe 的活。这里没有冻结要求。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "const f = mock((x: number) => x * 2); f(21); expect(f).toHaveBeenCalledWith(42); —— 会发生什么？",
    "options": [
      "断言失败——mock 是用 21（它的参数）被调用的，不是被返回值 42 调用",
      "断言通过——toHaveBeenCalledWith 对照返回值比较",
      "因为 mock 不能带类型参数，断言在解析期就失败",
      "只有 await f 之后断言才通过，因为 mock 调用是异步记录的"
    ],
    "correctIndex": 0,
    "explanation": "toHaveBeenCalledWith 检查已记录的调用参数：f 是用 21 调用的。带类型的参数在 mock 记录任何东西之前就被擦除，且记录是同步的。",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "afterAll(() => { cleaned = true; }); test('a', () => {}); test('b', () => { expect(cleaned).toBe(false); }); —— 会发生什么？",
    "options": [
      "测试 b 失败，因为 afterAll 默认在文件里每个测试之前运行",
      "两个测试都通过：测试 b 执行时 afterAll 还没运行，所以那里 cleaned 仍是 false",
      "测试 b 通过，但套件之后会再检查 cleaned 并让整个文件失败",
      "因 afterAll 必须在 describe 块内，文件在收集时就报错"
    ],
    "correctIndex": 1,
    "explanation": "afterAll 在其作用域内所有测试完成后运行一次，所以测试 b 时它还没运行。它可以登记在文件作用域；不需要 describe 包装。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "给定 .env 含 A=1 和 B=$A，在 bun run 下 process.env.B 是什么？",
    "options": [
      "字面字符串 '$A'——.env 的值从不展开",
      "undefined——B 因为引用了另一变量被丢弃了",
      "\"1\"——Bun 用已加载的变量在 .env 值里展开 $A 引用",
      "启动时报错：.env 里的变量展开不受支持，会让 Bun 崩溃"
    ],
    "correctIndex": 2,
    "explanation": "Bun 的 dotenv 加载器按 dotenv 传统，在值里对照已建起来的环境展开 $VAR 引用。所以 B 最终是 '1'，而不是原始的 $A 文本。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "`EMPTY= bun run app.ts`（EMPTY 在 shell 里被设为空字符串），而 .env 含 EMPTY=from-file——process.env.EMPTY 是：",
    "options": [
      "\"from-file\"——.env 总是覆盖 shell 环境",
      "undefined——Bun 加载 .env 之前会删掉空的 shell 变量",
      "仅当 NODE_ENV=development 时才是 \"from-file\"，否则为空",
      "\"\"——已存在于真实环境中的变量（哪怕为空）胜过 .env 文件"
    ],
    "correctIndex": 3,
    "explanation": "决定优先级的是否在，而非是否非空：导出的空变量仍然算已设置，所以 .env 的值不会覆盖它。非空值时同样是 shell 胜出规则。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "await Bun.write('dir/sub/out.txt', 'x'); await Bun.file('dir/sub/out.txt').text(); —— 第二个 await 解析为：",
    "options": [
      "\"x\"——Bun.write 创建了父目录、写入了文件，惰性的 BunFile 再把它读回来",
      "它以 ENOENT 拒绝，因为 Bun.write 不创建中间目录",
      "只有在 Bun.sleep(0) 后才是 \"x\"，因为写入是在定时器上异步刷盘的",
      "BunFile 句柄本身，因为对刚写入文件的 .text() 会短路"
    ],
    "correctIndex": 0,
    "explanation": ".text() 是对 Bun.write 已创建的文件（自动创建父目录）做一次真正的读取。同一进程里写入者和读取者之间没有人为延迟。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "const f = Bun.file('data.bin'); console.log(f.size); 在 data.bin 是 4 字节文件时运行——打印：",
    "options": [
      "undefined——size 只有在 await .arrayBuffer() 之后才可用",
      "4——BunFile.size 从文件系统元数据报告字节长度，不读内容",
      "一个 size 的 Promise，因为 BunFile 的所有读取都是异步的",
      "字符串 '4 bytes'，已格式化好供展示"
    ],
    "correctIndex": 1,
    "explanation": "size 是惰性 BunFile 的同步元数据属性（类似 stat），所以打印数字 4。读取内容才是异步部分，元数据不是。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "const r = await $`echo out; exit 3`.nothrow(); console.log(r.exitCode, r.stdout.toString()); ——打印：",
    "options": [
      "这行仍会抛，因为 nothrow() 只压制 stderr 输出",
      "0 和 'out\\n'——nothrow() 把真实退出码掩成成功",
      "3，后跟 'out\\n'——nothrow() 在非零退出时返回 ShellOutput，而不是抛错",
      "3，后跟 undefined——只有命令成功时 stdout 才可用"
    ],
    "correctIndex": 2,
    "explanation": "nothrow() 把非零退出变成可检查的结果：exitCode 3 和捕获的 stdout 'out\\n' 都有。没有 nothrow() 时 Bun.$ 会改为抛 ShellError。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "新建 Worker('./job.ts')，job.ts 含 self.onmessage = (e) => { /* 重 CPU 工作 */ }；主线程调用 w.postMessage('go') 并立即打印 'main free'——事件顺序？",
    "options": [
      "那行日志要等 Worker 做完才打出，因为 postMessage 会阻塞到被处理为止",
      "会抛错，因为 Worker 不能运行 TypeScript 入口文件",
      "主线程也跑这份工作，两条线程各跑一份",
      "'main free' 立即打出；重工作在 Worker 线程上跑，不阻塞主线程事件循环"
    ],
    "correctIndex": 3,
    "explanation": "postMessage 是异步的发后不管：主线程立即继续，Worker 并发执行它的 onmessage。Worker 直接接受 .ts 源。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "主线程：const buf = new ArrayBuffer(8); w.postMessage(buf, [buf]); console.log(buf.byteLength); ——打印：",
    "options": [
      "0——转移缓冲区使发送端这边把它分离了，尽管 Worker 收到的是完整的 8 字节",
      "8——postMessage 总是克隆，Bun 会忽略转移列表",
      "8，但缓冲区被冻结，对它任何写入都会抛错",
      "抛出 TypeError，因为 ArrayBuffer 转移需要 SharedArrayBuffer"
    ],
    "correctIndex": 0,
    "explanation": "转移列表移动所有权：发送端的缓冲区被失效（byteLength 0），Worker 拥有全部数据。SharedArrayBuffer 是非转移共享机制，不需要 postMessage 转移。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "const stream = Bun.file('big.log').stream(); const reader = stream.getReader(); const { value } = await reader.read(); —— value 是：",
    "options": [
      "整个文件解码成一个字符串，因为 stream() 内部缓冲",
      "文件的一块，Uint8Array 形式，大小由实现决定（不一定是整文件，也不是字符串）",
      "一个只表示那一块的 BunFile，你还要再对它 .text()",
      "文件大时第一次读为 undefined；块要在 reader.ready 之后才开始"
    ],
    "correctIndex": 1,
    "explanation": ".stream() 产出二进制块（Uint8Array），大小由运行时决定；拼成文本或完整缓冲区是你的工作（通过 reader 或落到某个接收端）。不存在 .ready 这道门。",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "for await (const chunk of Bun.file('big.log').stream()) { total += chunk.byteLength; } —— total 最终等于：",
    "options": [
      "块的数量，因为文件流里 chunk.byteLength 总是 1",
      "只有第一块的大小，因为循环只走一次就停",
      "big.log 的确切字节大小，不管运行时把它们怎么切分都对所有块求和",
      "undefined，因为对文件流异步迭代不受支持"
    ],
    "correctIndex": 2,
    "explanation": "各块字节长度之和等于文件大小，与分块边界无关，后者只是实现细节。byteLength 是每块的真实长度，不是常量。",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "const w = new Worker('./w.ts'); w.onmessage = (e) => console.log('got', e.data); w.postMessage({ n: 7 }); Worker 回帖 'pong'——主线程打印：",
    "options": [
      "'got' 后跟原始 { n: 7 } 对象被自动回显回来",
      "什么都不打——主线程 onmessage 只为错误触发，回复需要 addEventListener('message')",
      "报错，因为只能发字符串，不能发对象",
      "'got pong'——处理函数收到一个事件，其 data 就是 Worker 回帖的任何东西，这里是字符串 'pong'"
    ],
    "correctIndex": 3,
    "explanation": "Worker 消息是对称的、基于事件的结构化克隆：任何可克隆的东西（包括对象）都可以双向发送。onmessage 正是回复通道。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "在 cowsay 列在 dependencies 里且已安装的项目中运行 bun remove cowsay——之后：",
    "options": [
      "cowsay 已经从 package.json 的 dependencies、从 bun.lock 中消失，它的文件夹也从 node_modules 中删掉了",
      "cowsay 在下一次 bun install 之前还留在 node_modules 中，但 package.json 会立即更新",
      "只有 bun.lock 变；package.json 从不被 remove 编辑",
      "Bun 拒绝，因为全局安装的包不能从项目里移除"
    ],
    "correctIndex": 0,
    "explanation": "remove 一次操作更新清单、锁文件和已装树，像 npm uninstall。不会为当前会话把文件夹留着。",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "package.json 有 \"trustedDependencies\": [\"esbuild\"]，你运行 bun install—— esbuild 的 postinstall 脚本会怎样？",
    "options": [
      "Bun 仍然跳过它；trustedDependencies 只影响 bun pm trust 的输出",
      "Bun 在安装期间运行 esbuild 的生命周期脚本，因为该包在清单中被显式信任",
      "因为有一条受信条目全局启用了脚本，Bun 运行每个包的脚本",
      "脚本只在全局安装时运行，不在项目安装时"
    ],
    "correctIndex": 1,
    "explanation": "把包列入 trustedDependencies 是批准其生命周期脚本的声明式、可提交的方式；未列出的包脚本仍被阻止。信任是逐包的，不是全局的。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./a.ts', './b.ts'], outdir: './out' })，其中 a.ts import shared.ts、b.ts 不 import——不开 splitting 时，out/ 包含：",
    "options": [
      "一个合并文件，把两个入口合成为单个 bundle",
      "a.js 加一个单独的 shared 块文件，b.js 运行时也会 import 它",
      "两个入口输出（a.js 和 b.js），各自自包含，shared 代码只内联进 a.js",
      "什么都没有，因为多个入口要求 splitting: true"
    ],
    "correctIndex": 2,
    "explanation": "不开 splitting 时每个入口独立打包（内联它 import 的东西）；多入口是常事，不需要额外标志。splitting 增加的正是共享块。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./i.ts'], outdir: './out', format: 'cjs' }) —— out/i.js 以基于什么的模块包装开头：",
    "options": [
      "带 .js 扩展的 ESM import/export 语法，和默认输出相同",
      "把一切赋给 window 或 globalThis 的 iife 包装",
      "对每个模块随 JavaScript 一起生成的 TypeScript 声明",
      "CommonJS 的 exports/require：bundle 里的模块用 require() 和 module.exports，而不是 import/export 语句"
    ],
    "correctIndex": 3,
    "explanation": "format: 'cjs' 生成 CommonJS，这样普通的 node/bun require() 无需 type: module 就能加载 bundle。声明不是 Bun.build 输出的一部分。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "import msg from './msg.txt'，.txt 的 loader 设为 'text'（bundle 里默认），msg.txt 内容为 'hi'——打包后的代码看到的 msg 是：",
    "options": [
      "'hi' 字符串，在构建时内联",
      "一个 BunFile 句柄，运行时必须对它 await .text()",
      "文件名 './msg.txt' 作为供 fetch 的 URL 字符串",
      "对象 { default: 'hi' }，任何情况下都需要解构"
    ],
    "correctIndex": 0,
    "explanation": "text loader 把文件内容内联成字符串常量（用 default 导出，可直接当值 import）。BunFile 句柄是运行时 API，不是打包后文本 import 的产物。",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'ts' }).transformSync(\"import x from './x'; export const y: number = 1;\").code 包含：",
    "options": [
      "改写成 CommonJS 的 require('./x')，因为转译器默认面向 CJS",
      "\"export const y = 1;\"（剥掉类型），import 语句保留为 import，因为它本身就是合法 JavaScript",
      "只有导出的值，import 作为死代码被删掉",
      "原封不动的 TypeScript，因为 transformSync 只压缩空白"
    ],
    "correctIndex": 1,
    "explanation": "转译器剥掉类型、保留模块语法不变（bun/node 目标都能处理 ESM）；它不会下转成 require()，也不会丢弃带副作用的 import。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'tsx', jsx: { runtime: 'automatic', importSource: 'react' } }).transformSync('<div/>;').code 使用：",
    "options": [
      "React.createElement，因为 automatic 运行时只在磁盘上的 .tsx 文件里生效",
      "不管 importSource 如何都用 'preact' 的 h() 调用",
      "从 'react/jsx-runtime' 导入的 jsx() 调用，因为 automatic 运行时产生工厂调用，而不是 React.createElement",
      "输出里留着原始 JSX，等浏览器去转换"
    ],
    "correctIndex": 2,
    "explanation": "jsx 选项完全决定字符串转换的产出：automatic 运行时 + react importSource 意味着 react/jsx-runtime 的 jsx()/jsxs() 调用，内存里或来自文件都一样。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "FROM oven/bun:1 AS base ... 最终镜像 COPY --from=base /app/node_modules ./node_modules——为什么要把 node_modules 单独一层复制进来？",
    "options": [
      "因为 Bun 不能装进最终镜像；node_modules 只能在 base 阶段里构建",
      "在运行时对应用隐藏 node_modules，把它只读挂载",
      "好让最终镜像完全跳过 bun install，哪怕依赖加过了也不装",
      "依赖层很少变，所以除非 package.json/bun.lock 变了，Docker 会复用缓存的安装层，没有依赖变化的重建和部署因此变快"
    ],
    "correctIndex": 3,
    "explanation": "分层缓存是关键：先拷清单、单独装出一个层，意味着只有源码变化时重建的是便宜的顶层。新增依赖会失效那一层并照常重装。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "bun build --compile ./main.ts --outfile app && ./app 在没有装 Bun 的机器上打印程序输出并以 0 退出——二进制里包含：",
    "options": [
      "打包的 JavaScript 加上嵌入的 Bun/JavaScriptCore 运行时，所以它能在没有 bun 二进制的情况下独立执行",
      "只有字节码，运行时仍要从 PATH 解析出一个 bun 可执行文件来执行",
      "通过 C++ 编译器工具链把 TypeScript 编译成的原生翻译",
      "带 #!/usr/bin/env bun shebang 的原始 main.ts，靠操作系统去找 Bun"
    ],
    "correctIndex": 0,
    "explanation": "--compile 产出一个嵌入运行时和 bundle 的单个可执行文件；它是自包含的（这也是这类二进制相对大的原因）。不需要 PATH 上有 bun。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Bun.serve({ port: 3000, fetch(req) { return new Response('port:' + req.url.includes(':3000')); } }) 被 http://localhost:3000/x 访问时返回正文：",
    "options": [
      "'port:false'——req.url 从不含端口，只有路径和查询",
      "'port:true'——请求 URL 字符串包含它被发往的 :3000 权限部分",
      "因为 req.url 是没有 includes() 的 URL 对象，所以抛错",
      "正文是 'port:' 加 undefined，因为 includes() 对缺失文本返回 undefined"
    ],
    "correctIndex": 1,
    "explanation": "req.url 是完整的请求 URL 字符串（协议、主机、端口、路径），所以对 3000 端口的请求 includes(':3000') 为真。URL 对象需要 .href/.toString()，但在 Fetch API 里 Request.url 是字符串。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "routes: { '/files/:name.:ext': (req) => new Response(req.params.name + '|' + req.params.ext) } —— GET /files/report.pdf 返回：",
    "options": [
      "'report.pdf|'——段里只捕获第一个 :param，:ext 留空",
      "'undefined|undefined'——params 要求段恰好是一个参数",
      "'report|pdf'——模式在一个段内捕获两个参数，在 dot 处切分",
      "404，因为 Bun 的路由器把路由模式里的 dot 当作文件扩展名"
    ],
    "correctIndex": 2,
    "explanation": "Bun 路由模式支持一段内多个 :params，中间用字面文本隔开（这里是 dot）；两次捕获都会填入 req.params。routes 里 dot 没有特殊后缀含义。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Bun.serve({ routes: { '/a': new Response('A') }, fetch: () => new Response('fallback') }) —— GET /b 返回：",
    "options": [
      "'A'——第一条静态路由对每条未匹配路径都胜出",
      "空正文的 404，因为 routes 禁用了 fetch 兜底",
      "'A' 只对 GET，未匹配路径的其他方法会挂起",
      "'fallback'——未匹配路径会落穿到 fetch 处理函数（如果提供了的话）"
    ],
    "correctIndex": 3,
    "explanation": "先检查静态路由；漏掉的任意请求若定义了 fetch 就走 fetch（否则 Bun 回答 404）。routes 和 fetch 是互补的，不是互斥的。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "const u = new URL(req.url); 在 GET /s?q=bun+test 时 u.searchParams.get('q') 返回：",
    "options": [
      "'bun test'——URLSearchParams 在查询串里把 '+' 解码为空格",
      "'bun+test'——searchParams 返回原始的编码后查询值",
      "null——'+' 在查询值里非法，get() 会拒绝这一对",
      "只有手动对结果用 decodeURIComponent 后才是 'bun test'"
    ],
    "correctIndex": 0,
    "explanation": "searchParams.get 已做 URL 解码（按 application/x-www-form-urlencoded，含 '+' → 空格）。再用 decodeURIComponent 会二次解码，例如把 '%2520' 错误地转掉。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "在 message(ws, message) 处理函数里，message 以文本到达时用 ws.send(message) 回显——客户端 onmessage 看到什么？",
    "options": [
      "广播到每个已订阅 socket，包括发送者自身",
      "一条文本消息，内容相同字符串，只递送到发送者那个 ws",
      "一个 Blob，因为服务器回显总是以二进制到达",
      "什么都不看到——回显需要 ws.publish('direct', message)"
    ],
    "correctIndex": 1,
    "explanation": "ws.send 只对准那个 socket，并保留载荷的文本/二进制性质（字符串以文本发送）。广播是发布/订阅的地盘。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "服务器执行 ws.send(new TextEncoder().encode('héllo'))——浏览器客户端收到：",
    "options": [
      "文本消息 'héllo'，因为 Bun 会检测 Uint8Array 载荷里的 UTF-8",
      "错误：Bun 里 ws.send 只接受字符串",
      "二进制数据（onmessage 里是 ArrayBuffer/Blob），解码后是 'héllo' 的 UTF-8 字节，不是文本消息",
      "数组的字面字符串表示，如 '[104,195,169]'"
    ],
    "correctIndex": 2,
    "explanation": "Uint8Array 载荷按设计以二进制帧发送；接收方自己解码。ws.send 同样接受字符串、ArrayBuffer 和类型化数组。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "客户端 socket 在 Bun 里调用 ws.close(4001, 'going away')——服务器的 close 处理函数观察到什么？",
    "options": [
      "只有码 1000，因为自定义码被 Bun.serve 归一化了",
      "close 处理函数对客户端发起的关闭永不触发，只对服务器停机触发",
      "close 以最后一条消息文本而非码/原因触发",
      "和 ws.close(ws, code, reason) 语义一致：close 回调为那条连接收到码 4001 和原因 'going away'"
    ],
    "correctIndex": 3,
    "explanation": "close(ws, code, reason) 回调暴露对端的码和原因（4001 在应用范围 4000-4999 内）。客户端发起的关闭是正常情形。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "db.query('SELECT ? AS v').get('x')——返回的行对象是：",
    "options": [
      "{ v: 'x' }——绑定的参数按其 SELECT 别名成为列值",
      "{ '?': 'x' }——没有别名时列保留占位符名",
      "['x']——.get() 返回位置数组，除非设了 .asObject（不存在这回事）",
      "null，因为 bun:sqlite 中没有 FROM 的 SELECT 不能返回行"
    ],
    "correctIndex": 0,
    "explanation": "SQLite 对只有参数的 SELECT 求值没问题，行是按列名/别名做键的普通对象，像 bun:sqlite 的每一行。解构 { v } 得到 'x'。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "const insert = db.query('INSERT INTO t VALUES (?)'); insert.run(1); insert.run(2); SELECT id FROM t——重用语句意味着：",
    "options": [
      "只有第二行，因为重运行预编译语句会替换第一行",
      "一次预编译插入两行（1 和 2）：SQLite 只解析/规划一次，每次 .run() 绑新值",
      "第二次 .run() 报错：bun:sqlite 中预编译语句只能用一次",
      "两次运行都插入值 1，因为绑定从第一次调用起就粘住了"
    ],
    "correctIndex": 1,
    "explanation": "预编译语句就是为了每次调用换新绑定而重用的，重用正是它的性能所在。第一次的绑定什么都不会带到第二次 .run()。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "dlopen('./libm.so', { hypot: { args: ['f64', 'f64'], returns: 'f64' } }) 后以 lib.symbols.hypot(3, 4) 调用 C 的 hypot——结果：",
    "options": [
      "抛错，因为 f64 返回值需要 FFIType.f64() 构造函数调用",
      "在你用 FFIType.fun 先声明该符号之前都是 undefined",
      "5，JavaScript 数值——f64 双向都映射到 JS number 类型",
      "BigInt 5n，因为所有浮点 FFI 结果都拓宽到 BigInt"
    ],
    "correctIndex": 2,
    "explanation": "双精度浮点直接映射到 JS number；签名里的字符串类型名就足够了，普通函数不需要 FFIType.fun 包装。BigInt 是给 64 位整数用的。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "把 JS 回调传进 bun:ffi 给一个取 void (*cb)(int) 的 C 函数：args 里把该参数声明为回调类型时，JS 函数收到：",
    "options": [
      "一个指针句柄，必须先用 toArrayBuffer 解引用才能读出 int",
      "一个 Promise，因为回调会自动跨越异步边界",
      "C 函数的返回地址字符串，而不是 int 值",
      "int 参数的普通 JavaScript 数值，由原生调用同步调用，例如 cb(41) 调用你的 (n) => ... 且 n === 41"
    ],
    "correctIndex": 3,
    "explanation": "FFI 回调按声明类型同步编组参数；int 以 JS number 到达。只有声明类型是指针型时才会出现数字形式的指针。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "const lib = dlopen('./x.so', { f: { args: [], returns: 'void' } }); lib.close(); 再调用 lib.symbols.f()——行为：",
    "options": [
      "抛错，因为库已被关闭（dlclose），它的符号不再可调用",
      "继续可用——close() 只禁用符号枚举，不禁调用",
      "静默地返回 undefined，因为已关的库被当作存根",
      "让进程以无法捕获的段错误崩溃"
    ],
    "correctIndex": 0,
    "explanation": "close() 卸载共享库，所以通过过期符号调用是 Bun 抛出的错误，而不是未定义行为。这些防护存在的正是为了让它不段错误。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "import { Readable } from 'node:stream'; Readable.from(['a', 'b']) 在 Bun 下用 for await 消费，产出：",
    "options": [
      "什么都不产——node:stream 在 Bun 下未实现，import 时就抛错",
      "'a' 然后 'b'——Node 流互操作可用，异步迭代产出块字符串",
      "单个拼接的 'ab' 块，因为 Bun 缓冲流读取",
      "无限循环的空字符串，直到迭代器被手动关闭"
    ],
    "correctIndex": 1,
    "explanation": "Bun 实现了常用代码用到的 Node 流接口，包括 Readable.from 和异步迭代。块按生成时的条目到达。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "const e = new EventEmitter(); e.on('x', (v) => console.log(v)); e.emit('x', 9); 在 Bun 下打印：",
    "options": [
      "什么都不打——Bun 检测到没有附加的 I/O 句柄时 emit() 是空操作",
      "为 'x' 事件名抛 ERR_EVENT_EMITTER_NOT_IMPLEMENTED",
      "9——node:events EventEmitter 语义已实现，监听器同步以发出参数触发",
      "9，但要等一个 await 跳板之后，因为 emit 是异步调度的"
    ],
    "correctIndex": 2,
    "explanation": "在 Node 和 Bun 里 EventEmitter 的 emit 都是同步的，监听器在 emit() 调用期间运行。光秃秃的 emitter 不需要 I/O 句柄。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "import fs from 'node:fs'; fs.readFileSync('./cfg.json', 'utf8') 在 Bun 下：",
    "options": [
      "抛错，因为 Bun 只实现了异步的 fs/promises API",
      "返回一个 Promise，哪怕后缀是 Sync 也必须 await",
      "返回 BunFile 而不是字符串，因为 node:fs 被垫片到 Bun.file 上",
      "同步工作并以字符串返回文件内容——node:fs 属于已实现的内置模块"
    ],
    "correctIndex": 3,
    "explanation": "同步的 node:fs API 已实现（BunFile API 是顺手的快速路径，不是强加给 node: 调用方的垫片）。readFileSync 直接返回解码后的字符串。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "package.json 脚本 \"dev\": \"nodemon --exec ts-node src/index.ts\" 迁移到 Bun 后通常只变成：",
    "options": [
      "\"dev\": \"bun --watch src/index.ts\"——Bun 直接运行 TS 入口并在文件变化时重启，同时替换 nodemon 和 ts-node",
      "\"dev\": \"bunx nodemon --exec bun src/index.ts\"——仍需要 nodemon 作监视器",
      "\"dev\": \"node --watch src/index.ts\"——Bun 迁移从不改脚本内容",
      "\"dev\": \"bun run --transpile-only src/index.ts\"——Bun 为兼容保留的 ts-node 标志"
    ],
    "correctIndex": 0,
    "explanation": "bun --watch 是内置的 watch 模式运行器，Bun 即时转译 .ts，所以两个外部工具都可去掉。也不需要 --transpile-only 的 ts-node 仿真。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "带 ts-jest transform 的 jest.config.js 迁到 bun test——transform 设置怎样了？",
    "options": [
      "必须保留 ts-jest 并通过 bunfig.toml 的 [test] transform 一节注册它",
      "变得不再需要：bun test 原生转译 TS 测试文件，而你的测试用的 Jest 式全局/匹配器通过 bun:test 兼容继续工作",
      "除非把 ts-jest transform 条目改名为 bun-transform，并有 Bun test 拒绝 .ts 测试",
      "整个配置必须转成 vitest.config.ts，Bun 才能跑这个套件"
    ],
    "correctIndex": 1,
    "explanation": "因为转译是运行时固有的，不需要 transform 管道；Jest 配置里重要的概念（全局、匹配器、mocks）由 bun:test 提供。写一份 vitest 配置是换框架，不是迁移。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "bun-test"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "最小迁移到 Bun 的 Express 应用保留它自己的路由；服务器入口的最小改动通常是：",
    "options": [
      "把每个路由处理函数重写到 Fetch API，因为 Express 在 Bun 下根本 import 不进来",
      "用 Bun.serve() 替代 express()，并完全删掉 Express 依赖",
      "用 bun 运行同一入口（bun run index.js / bun index.ts）或把监听调用换成 Bun.serve——Express 在 Bun 的 Node 兼容层下本身可用",
      "什么都留不了：Bun 根本没有 HTTP 服务器兼容层"
    ],
    "correctIndex": 2,
    "explanation": "Bun 实现的 node:http 等足够让 Express 照常运行；团队会增量地对新端点采用 Bun.serve。宣称 Express 连 import 都不行，与它的 Node 兼容层相矛盾。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "http-server"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "在有 a.js、b.ts、c.json、sub/d.ts 的文件夹中，[...new Bun.Glob('*.{js,ts}').scanSync({ cwd: '.' })]（顺序除外）结果：",
    "options": [
      "['a.js', 'b.ts', 'sub/d.ts']——'*' 默认跨进子目录",
      "['a.js', 'b.ts', 'c.json']——花括号组匹配文件夹里任意扩展名",
      "[]——scanSync 只对 '**' 模式有效",
      "['a.js', 'b.ts']——花括号展开匹配两种扩展名，且 '*' 不进入 sub/"
    ],
    "correctIndex": 3,
    "explanation": "花括号在一个段内展开为备选项（js 或 ts）；进入子目录需要 '**/'，而 c.json 两种备选都不匹配。scanSync 是同步扫描变体。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Bun.hash('a') === Bun.hash('a') 且 Bun.hash('a') !== Bun.hash('b')（除非真实的 32 位碰撞）——这种确定性使 Bun.hash 适合：",
    "options": [
      "缓存键、分片和运行内变更检测——快的、稳定的、非密码学的指纹，从不用于密钥存储或密码",
      "密码验证，因为确定性哈希可被比较后登录",
      "数字签名，因为任何人都能重算哈希来验证作者",
      "加盐，因为哈希输出本身就是每次运行的应用随机密钥"
    ],
    "correctIndex": 0,
    "explanation": "默认哈希是快的 32 位指纹：相同输入、相同输出，极易伪造且易碰撞。这种画像适合缓存/映射，只有对抗性环境才要求真正的 KDF/哈希。",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "new Bun.Glob('SRC/*.ts').match('src/app.ts') 默认返回 false 因为：",
    "options": [
      "match() 把模式小写化而路径保留大小写，所以混合大小写的路径永不匹配",
      "Glob 匹配区分大小写，除非传 caseSensitive: false 选项——'SRC' 不匹配 'src'",
      "Glob 模式必须是绝对路径；相对模式只能配 scan() 使用",
      "match() 要求模式以 '**/' 开头才会尝试任何比较"
    ],
    "correctIndex": 1,
    "explanation": "Glob 选项包括 caseSensitive（默认真语义）：SRC/*.ts 匹配 SRC/app.ts，不是 src/app.ts。match() 完全能处理相对模式。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "tsconfig \"paths\": { \"@lib/*\": [\"./src/lib/*\"] } 时，bun run 下 import { x } from '@lib/util' 导入的是：",
    "options": [
      "node_modules 里一个字面命名为 @lib 的包，因为 node_modules 胜过 tsconfig paths",
      "错误：Bun 运行时不支持 tsconfig paths，只有 tsc 能懂",
      "./src/lib/util（相对 tsconfig 位置用 paths 映射解析），并应用 Bun 的普通扩展名探测",
      "项目根下的 util.ts，因为路径不管 tsconfig 位置都按 process.cwd() 解析"
    ],
    "correctIndex": 2,
    "explanation": "Bun 读取 tsconfig paths（和 baseUrl），以 tsconfig 所在目录为锚在运行时模块解析里应用它们，然后照常探测扩展名。没有 paths 命中的裸说明符才用 Node 式包查找。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "import data from './big.json' assert { type: 'json' }（旧语法）或在 Bun 运行的模块里用 { type: 'json' }——data 是：",
    "options": [
      "原始文件文本，必须自己 JSON.parse",
      "指向 big.json 的 BunFile，对它 await .json()",
      "undefined——JSON import 需要 Bun 还不支持的 import 属性",
      "解析出的 JSON 对象（文件顶层值），在 Bun 的 JSON 处理下作为模块加载"
    ],
    "correctIndex": 3,
    "explanation": "Bun 原生支持 JSON 模块导入：default 导出就是解析好的值。原始文本是 'text' loader 或 Bun.file().text() 给的，那是另一回事的工具。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "导入一个 package.json 有 \"main\": \"cjs.js\" 和 \"module\": \"esm.js\" 的包——bun run 下 \"module\" 条目：",
    "options": [
      "被优先选择：Bun（和现代解析器/打包器一样）对 import 语句偏好 ESM 的 'module' 而非遗留的 CommonJS 'main'",
      "被忽略：main 在每种运行时总是胜出，module 只是给 webpack 的打包器提示",
      "只有当导入文件带 .ts 扩展名时才被选",
      "在 Bun 下从不用，Bun 把裸说明符直接解析到 main"
    ],
    "correctIndex": 0,
    "explanation": "对 ESM 优先解析，Bun 尊重 module 字段（及 exports 条件），它优先于 main；require() 时 main 仍是兜底。导入者扩展名不门控字段选择。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Bun.password.verify(password, hash) 怎么知道已存的哈希是用 argon2id 还是 bcrypt 做的？",
    "options": [
      "必须把算法名作为第三个参数传入，否则 verify 总失败",
      "Bun 用每种支持的算法重新哈希密码，任一匹配就接受",
      "verify 只支持 bcrypt，argon2id 哈希必须用 argon2 自己的包验证",
      "算法编码在哈希字符串本身里（argon2 用 PHC 格式，bcrypt 用模块化密码格式），verify 从哈希里检测它"
    ],
    "correctIndex": 3,
    "explanation": "Bun.password.hash 把所选算法及其参数嵌到输出哈希里（默认 argon2id）。verify 解析那些元数据，分派到匹配的验证器，返回布尔值。在 bcrypt 之前，Bun 还会先用 SHA-512 对长于 72 字节的密码做预哈希，而不静默截断。",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "用 Bun.CryptoHasher 做增量哈希，比 Bun.hash 哈希能得到什么？",
    "options": [
      "不可能碰撞，因为 CryptoHasher 把每次 update 分到单独线程去摊",
      "Bun.hash 只能处理整字符串，而 CryptoHasher 接受密钥并算 HMAC",
      "CryptoHasher 把运行状态存在磁盘上，崩溃的进程之后能恢复接着算",
      "new Bun.CryptoHasher('sha256') 接受连续的 update() 调用，digest() 随后返回迄今喂进去的一切的哈希（默认 Uint8Array，或如 'hex' 的字符串），所以数据可随流随哈希"
    ],
    "correctIndex": 3,
    "explanation": "CryptoHasher 是 Bun 的增量密码学哈希器：update() 可反复以字符串或二进制数据调用，digest() 定稿结果，可选为 'hex' 或 'base64'。这种流式形态是 Bun.hash（快的非密码学指纹）不提供的，给构造函数传密钥则把它变成 HMAC。",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Bun.semver.satisfies(version, range) 检查什么？",
    "options": [
      "版本字符串本身是否为合法 semver，不管 range 参数",
      "正在运行的 Bun 版本是否新于给定版本",
      "普通字符串比较是否说 version 按字母排在 range 后面",
      "具体版本（如 '1.2.3'）是否满足 semver 范围（如 '^1.0.0'），返回布尔值——'^' 允许不改动最左非零分量的变更"
    ],
    "correctIndex": 3,
    "explanation": "Bun.semver 实现 npm 式范围检查：satisfies('1.2.3', '^1.0.0') 为真，而 '2.0.0' 不满足 '^1.0.0'。它是解析简单版本之外的范围匹配对应物，适合在不引入 semver 包的情况下对依赖或运行时版本做功能检测。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "TypeScript 参数属性如 constructor(private name: string) {} 和普通类型批注在 Bun 下为何不同？",
    "options": [
      "它们生成真正的运行时代码：转译器在构造函数里生成 this.name = name，创建实际实例属性",
      "它们和类型一起被擦除，属性在运行时静默不存在",
      "它们让属性成为私有的 #name 字段，JavaScript 摸不到",
      "它们要求先生成装饰器辅助函数，文件才可运行"
    ],
    "correctIndex": 0,
    "explanation": "参数属性是带运行时副作用的语法，所以 Bun 的转译器不能简单擦除它：会生成创建该属性的赋值。普通批注、接口和类型别名没有运行时 footprint，这正是参数属性（和枚举）在转译后表现不同的原因。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "TypeScript 中声明为 abstract 的类，在被 Bun 运行的 .ts 文件里用 new Shape() 实例化。运行时会怎样？",
    "options": [
      "Bun 抛 TypeError，因为抽象类不能实例化",
      "abstract 关键字像其他仅类型语法一样被擦除，所以普通 JavaScript 类被创建，new Shape() 成功——Bun 从不对文件做类型检查",
      "Bun 把它转成接口，new Shape() 返回代理对象",
      "只有该类从 .d.ts 文件导出时实例化才成功"
    ],
    "correctIndex": 1,
    "explanation": "abstract 是仅编译期的修饰符，所以转译器去掉它，留下普通类。tsc 会拒绝该实例化，但 Bun 只转译，因此运行时乐于构造对象。这同理于其他静态错误（参数类型错、缺方法）不会阻止 bun run。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "bun:test 中 test.skip('name', fn) 做什么？",
    "options": [
      "运行一次 fn 检查它能编译，然后报告该测试被跳过",
      "运行 fn，但其断言不计入通过或失败",
      "报告为跳过且从不执行 fn，所以它的主体（和其中任何副作用）都不运行",
      "把 fn 推迟到下次 bun test --watch 重跑时"
    ],
    "correctIndex": 2,
    "explanation": "skip 把测试标为故意不跑：运行器在跳过计数里报告它，回调压根不会被调用。这使它适合停放一个前置条件不可用的测试，区别于 test.todo（记录还未写出的用例）。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "如何在 CLI 上只运行名称匹配某种模式的 bun:test 测试？",
    "options": [
      "bun test --only='checkout' 对名字没有效果；只能按文件路径过滤",
      "没有名字过滤器：必须把匹配的测试挪到单独文件",
      "bun test --grep='checkout' 按包含该子串的名字匹配测试名",
      "bun test --test-name-pattern='checkout' 只运行全名匹配该模式的测试，其余跳过"
    ],
    "correctIndex": 3,
    "explanation": "--test-name-pattern 标志在运行时过滤：（可能嵌于 describe 的）名字匹配模式的测试执行，其余跳过。它与给 bun test 的文件路径参数互补，后者选的是文件而非文件里的单个测试。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "NODE_ENV=production，项目有 .env、.env.local、.env.production 和 .env.production.local，都定义了 MODE。shell 里没有 MODE。Bun 下哪个文件赢？",
    "options": [
      ".env.production.local——最具体的文件（.env.<NODE_ENV>.local）在 .env 文件中优先级最高",
      ".env——基础文件总覆盖其他",
      ".env.local——本地文件胜过环境专用文件",
      "按字母序解析，所以 .env.production 胜出"
    ],
    "correctIndex": 0,
    "explanation": "Bun 从最不具体到最具体加载 .env 文件，.env.<NODE_ENV>.local 压过 .env.<NODE_ENV>、.env.local 和 .env——但每个文件都输给真实环境里已存在的变量。所以生产构建也必须在平台上保持 NODE_ENV 已设、无预先存在的 MODE，该优先级才适用。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": ".env 的一行是：export GREETING=\"hi there\"  # a comment。Bun 放进 process.env.GREETING 的是：",
    "options": [
      "右手边整段，包括 export 关键字：'export GREETING=\"hi there\"  # a comment'",
      "hi there——接受 export 前缀，周围双引号被剥掉，结尾注释被忽略",
      "hi there\"  # a comment——引号只在行尾才剥",
      "undefined，因为 Bun 的 dotenv 解析器视以 'export' 开头的行为无效"
    ],
    "correctIndex": 1,
    "explanation": "Bun 的 dotenv 加载器接受惯常的 export 前缀，并剥掉值周围成对的单引号或双引号，所以空格原样保留；值之后的注释不是值的一部分。结果是纯字符串 hi there，和写 GREETING=hi there 相同。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "await Bun.write(Bun.stdout, Bun.file('input.txt')) 做什么？",
    "options": [
      "把 BunFile 的路径字符串 'input.txt' 写到 stdout",
      "拒绝，因为 Bun.write 只接受磁盘上的目标",
      "把文件内容流式输出到进程 stdout（快的 cat 式路径），并以写入字节数解析",
      "把 input.txt 拷贝到工作目录里一个字面名为 'stdout' 的文件"
    ],
    "correctIndex": 2,
    "explanation": "Bun 把 stdin、stdout、stderr 暴露为 BunFile 实例，Bun.write 接受它们作目标：把文件写到 Bun.stdout 正是 Bun 实现高效 cat 的方法，尽可能用 sendfile 而不先把文件读进内存。Promise 以写入字节数解析。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Bun.file(path).writer() 返回的 FileSink 是做何用的？",
    "options": [
      "从文件末尾按块倒着读文件",
      "把写入数据用 zlib 压缩后再落盘",
      "把文件分块渐进删除，避免漫长的阻塞删除",
      "增量写入：write() 缓冲块，flush() 把缓冲字节推到磁盘，end() 刷盘关流——忘了 end() 会让进程活着，除非调用了 unref()"
    ],
    "correctIndex": 3,
    "explanation": "BunFile.writer() 给出 FileSink，可追加许多块而不必每次写入重开文件：块在内存里缓冲（到高水位自动刷），flush() 强行出盘，end() 定稿。因为打开的 sink 默认让事件循环活着，忘了 end() 是'进程不退出'的典型原因；unref() 退出此行为。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "在 Bun.$ 里，对一个 shell 命令调用 .quiet() 改变什么？",
    "options": [
      "它压制该命令默认向终端 stdout/stderr 的输出，而被 await 的结果仍带捕获的输出",
      "它阻止命令运行，只做解析",
      "它把命令 stderr 从结果对象里去掉，只留 stdout",
      "它让命令在后台跑，不等它"
    ],
    "correctIndex": 0,
    "explanation": "被 await 的 $ 命令默认会打印输出；.quiet() 把那回显关掉。捕获的 stdout/stderr 仍在结果上可用（.text()、.json()、.lines() 都隐含 quiet），所以 quiet 关乎终端噪音，不是丢数据。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Bun.$ 会把你的命令经 /bin/sh（Windows 上是 cmd.exe）运行吗？",
    "options": [
      "会，它启动平台 shell，并把被引号包裹的命令字符串交给它",
      "只对简单命令；管道回落到内置解释器",
      "不会——Bun Shell 是同进程运行的内置 bash 式解释器，带 cd、ls、rm、echo 等内置，正因如此跨平台",
      "它在每种平台上都经 PowerShell 运行命令"
    ],
    "correctIndex": 2,
    "explanation": "Bun Shell 不唤起系统 shell：它在进程内用自己的 Rust 解释器解析并执行模板，把插值的值转义成单个字面参数（防命令注入），并原生实现常用命令，让脚本在 Windows、macOS、Linux 上行为一致。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Bun Worker 在其 onmessage 处理函数里抛未捕获异常。主线程默认观察到什么？",
    "options": [
      "主线程带着相同堆栈崩了",
      "什么都不看：Worker 错误被静默吞掉，除非你去轮询 errorCount",
      "主线程在 Worker 对象上收到 'error' 事件（带 error/message），主线程继续跑——Worker 本身处于出错状态",
      "Bun 在主线程下一微任务里重抛该错误"
    ],
    "correctIndex": 2,
    "explanation": "Worker 遵循 Web 模型：Worker 代码里的未捕获错误变为主线程 Worker 句柄上的 error 事件，而不是带垮宿主进程。不听那个事件的代码等于无视 Worker 故障，所以长寿 Worker 应登记错误处理函数。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "你把一个函数值 postMessage 给 Bun Worker。会发生什么？",
    "options": [
      "函数被克隆进 Worker，在那里可被调用",
      "函数用 toString() 序列化，在 Worker 里重求值",
      "消息排队到 Worker 定义出匹配的全局函数为止",
      "抛 DataCloneError：函数（和 DOM 节点一样）不可结构克隆，只有数据能过 postMessage"
    ],
    "correctIndex": 3,
    "explanation": "postMessage 用结构化克隆，拷贝普通数据（对象、数组、类型化数组、Map、Date 等），但拷不了行为：函数、符号、带方法的类实例过不了这一趟，发函数就抛 DataCloneError。所以 Worker 代码必须定义在 Worker 自己的文件里。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "在 Bun workspaces 单仓里，自家包之间的依赖（根按名字依赖 packages/a）——packages/a 如何装入 node_modules？",
    "options": [
      "node_modules 里一个指向 packages/a 的符号链接，所以对 a 的编辑立刻见效，不必重装",
      "用 tarball 从 npm 注册表下载，版本是 a 已发布的版本",
      "packages/a 文件的全拷贝，只在每次 bun install 时刷新",
      "不装；你必须手动加 file: 依赖"
    ],
    "correctIndex": 0,
    "explanation": "Bun 把本地工作区包以符号链接方式链接进 node_modules，指向它们的源目录，所以根项目 import 的是 packages/a 的工作副本，而不是过期快照。只有非工作区包才用注册表副本。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "根 package.json 的 \"overrides\" 字段在 bun install 期间做什么？",
    "options": [
      "它用这里列出的版本覆盖你的 devDependencies 版本",
      "它在整个树上强制某（通常是传递）依赖的特定版本，哪怕父包的范围要求别的版本",
      "它用固定版本替换该单个包的锁文件条目",
      "它让 bun install 跳过 overrides 下列出的包"
    ],
    "correctIndex": 1,
    "explanation": "overrides 让根项目决定某依赖的版本——通常是不能直接编辑的传递依赖——Bun 的安装器对树里每个消费者解析这个强制版本。这是支持的逃生口，例如把某有漏洞的传递包固定到已修复版本。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Bun.build 的 root 选项控制什么？",
    "options": [
      "计算输出路径/命名时当作项目根的目录，而不是入口的公共祖先",
      "往 bundle 里绝对 import 前面加的 URL 前缀",
      "Bun.build 读取其 'main' 入口所用的 package.json",
      "一个沙箱目录，超出它 Bun.build 拒绝读文件"
    ],
    "correctIndex": 0,
    "explanation": "默认 Bun.build 由入口的公共祖先推导输出相对路径；root 让你显式设置那基底，决定嵌套入口如何映射进 outdir（例如 src/deep/index.ts 可输出为 deep/index.js 而非 src/deep/index.js）。它不改变模块解析或 import。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Bun.build 的 loader 选项与用 onLoad 写插件有什么不同？",
    "options": [
      "loader 只改名输出文件；转换任何文件内容必须用插件",
      "loader 丢弃文件内容并用存根替代",
      "loader 把文件扩展映射到内置 loader（例如 { '.md': 'text' }），匹配的 import 用该 loader，而插件的 onLoad 收到文件路径并可逐文件返回任意内容/loader",
      "loader 必须配合插件：单靠 onLoad 不能返回 loader 名"
    ],
    "correctIndex": 2,
    "explanation": "loader 选项是声明式、按扩展的：把 Bun 内置 loaders（text、file、json、toml 等）赋给扩展。插件是可编程逃生口——它的 onLoad 处理函数看到每个匹配路径，能从任何东西合成内容，静态扩展映射做不到。",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Bun 宏是什么？用 { type: 'macro' } 从 './build-info.ts' import { getHash }。",
    "options": [
      "getHash 在打包时于单独线程运行，其（被 await 的）返回值内联进 bundle 顶替那次调用——该函数本身从不交付",
      "getHash 是压缩器宏，只有 Bun.build 的 minify 环节才展开，且仅生产构建",
      "getHash 每次调用时都运行时执行，但 Bun 在首次调用后缓存它",
      "getHash 必须是其参数的纯函数；做 I/O 的宏会被拒绝"
    ],
    "correctIndex": 0,
    "explanation": "宏 import 把函数标记为打包时代码：Bun 的转译器构建时调用它（宏可异步，可读文件、跑 git 或发请求），把 JSON 兼容结果序列化，拼到调用出现处的 AST 里。node_modules 里的代码不可调用宏，但你自己的代码可从包里导入宏。",
    "docUrl": "https://bun.sh/docs/bundler/macros",
    "topics": [
      "transpiler",
      "bundler"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "在 macOS 上用 bun build --compile --target=bun-linux-x64 ./main.ts 交叉编译。你得到了什么？",
    "options": [
      "一个 macOS 二进制，能通过兼容层在 Linux 上跑",
      "一个独立的 Linux x86-64 可执行文件，能在没装 Bun 的 Linux 机器上跑——而在你的 Mac 上跑不了",
      "一个 shell 脚本，任何 OS 上首次运行时下载 Bun",
      "一个 fat 二进制，含 macOS 和 Linux 两个构建，启动时选择"
    ],
    "correctIndex": 1,
    "explanation": "--target 配 --compile 选择单文件可执行文件所为之构建的 OS/架构：bun-linux-x64 产出一个嵌入 Bun 运行时、可在无 Bun 安装的 Linux 主机上运行的 Linux 二进制。交叉编译正是关于造一个你的构建机可能根本无法执行的工件。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Bun.serve 的 fetch 处理函数跑到末尾返回 undefined（从不返回 Response）时，客户端收到什么？",
    "options": [
      "空的 200 响应，无正文",
      "请求挂到 idleTimeout 关闭连接为止",
      "500 错误响应——Bun.serve 指望 fetch 返回 Response（或其 Promise），返回空是处理函数的错误",
      "Bun 从工作目录提供 index.html 作兜底"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve 的 fetch 契约是进 Request、出 Response：返回 undefined 违反契约，Bun 响应 500 错误而不是挂着 socket。落穿行为属于 routes 对象（fetch 在那里是兜底），不属于返回空的 fetch。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Bun.serve 有 routes: { '/search': ... }。来一个 /search?q=bun 的请求。路由匹配吗？",
    "options": [
      "不匹配——整个 URL 包括查询串必须等于路由键",
      "只有 fetch 也对该请求返回 undefined 时才匹配",
      "只有带尾通配的路由 '/search*' 才行",
      "匹配——路由匹配用路径名，所以查询串在匹配时被忽略（用 new URL(req.url).searchParams 读它）"
    ],
    "correctIndex": 3,
    "explanation": "路由只按请求路径分量匹配；查询串从不参与匹配，这就是为何 '/search' 匹配 '/search?q=bun'，处理函数从 URL 对象读 q。诸如 :params 的模式段同样从路径名提取。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing",
      "http-server"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Bun.serve 的 websocket idleTimeout 选项（websocket: { idleTimeout: ... }）做什么？",
    "options": [
      "关闭长于所设时长（秒）还静默（无帧）的 WebSocket 连接（0 禁用该超时）",
      "把 WebSocket 握手延迟到第一条消息到达才进行",
      "暂停服务器与客户端间的 ping/pong 心跳",
      "限制单次 ws.send() 调用在丢弃消息前最多阻塞多久"
    ],
    "correctIndex": 0,
    "explanation": "idleTimeout 限制升级后的 WebSocket 可沉默多久才被 Bun 收掉，对应普通请求的 HTTP idleTimeout。长寿但活跃的连接不受影响；安静超过上限的连接会以通常的 close 事件关闭。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "你需要在 bun:sqlite 里启用 SQLite 外键强制。PRAGMA foreign_keys 的真实情形是什么？",
    "options": [
      "只要任何表声明了 REFERENCES 它就默认开",
      "它是逐连接设置，默认关闭，所以每个 Database 用 db.exec('PRAGMA foreign_keys = ON') 开一次",
      "必须由 sqlite3 CLI 写进数据库文件头，Bun 才能使用",
      "以 { strict: true } 打开的数据库 Bun 会自动启用它"
    ],
    "correctIndex": 1,
    "explanation": "出于历史兼容，SQLite 默认关着外键强制，该项是逐连接状态，不是文件里存的属性。靠 REFERENCES 保完整性的 bun:sqlite 应用必须在其连接上跑 PRAGMA foreign_keys = ON（事务/db.exec 调用），或在代码里强制检查。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "在 bun:sqlite 里，INTEGER、REAL 和 NULL 列回来的是什么 JavaScript 值？",
    "options": [
      "INTEGER 是字符串、REAL 是字符串、NULL 是 undefined",
      "INTEGER 和 REAL 是字符串、NULL 是 null，所以调用方要自己解析数值",
      "INTEGER 和 REAL 是 JavaScript 数值，SQL NULL 是 null（不是 undefined）——BLOB 是例外，以 Uint8Array 到达",
      "INTEGER 是数值，REAL 只在不超 2^53 时是数值，超过是字符串"
    ],
    "correctIndex": 2,
    "explanation": "bun:sqlite 把 SQLite 存储类映射到自然的 JS 类型：整数和实数变数值，文本变字符串，NULL 变 null，BLOB 变 Uint8Array。因为这里 null 与 undefined 有别，在返回行上 'v === null' 是可靠的 SQL-NULL 判别。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "你把 FFI 参数声明为 'cstring' 并传一个 JavaScript 字符串。bun:ffi 对它做什么？",
    "options": [
      "它传 JS 字符串内部 UTF-16 存储的指针，C 函数返回后可能还留着",
      "它拒绝字符串，要求 ASCII 字节的 Uint8Array",
      "它像 C 字符串字面量那样驻留该字符串，发出永久共享的指针",
      "它把字符串编成 UTF-8 写进临时以 NUL 结尾的缓冲区，活在本次调用期间，之后释放——C 侧不可保留该指针"
    ],
    "correctIndex": 3,
    "explanation": "给 cstring 参数传 JS 字符串会让 Bun 为这次调用编组一份临时的以 NUL 结尾的 UTF-8 拷贝，调用返回时释放。因此把那个 char* 为后用存起来的 C 代码读的是已释放内存；持久字符串必须显式分配和管理（例如用一个你可控的可写 ArrayBuffer）。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "bun:ffi 里 dlopen('./missing.so', { f: {...} })，missing.so 不存在。失败何时冒出来？",
    "options": [
      "立即：dlopen 在加载时就因打不开库而抛错——根本走不到符号访问",
      "惰性地，在经 lib.symbols.f 的第一次调用时",
      "只有调 lib.close() 时才",
      "从不：Bun 给缺失的库替换空存根函数"
    ],
    "correctIndex": 0,
    "explanation": "dlopen 真的打开共享库，所以缺失或不可加载的路径当场以错误失败。这种快速失败行为正是路径解析（相对于工作目录、或绝对路径）在启动时而不是首次原生调用时重要原因。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "在 Bun 下，从 'fs'（不带 node: 前缀）import { readFileSync } 可行吗？",
    "options": [
      "不可行——Bun 只认 node: 前缀，把裸 'fs' 当作名为 fs 的 npm 包",
      "可行——'fs'、'path'、'events' 等裸内置名与带前缀形式解析到同一内置模块（前缀仅让意图明确并绕过 node_modules 遮蔽）",
      "只能在用 require('fs') 的 CommonJS 文件里",
      "只能在打包输出里；bun run 拒绝不带前缀的内置模块"
    ],
    "correctIndex": 1,
    "explanation": "Bun 带不带 node: 前缀都能解析 Node 内置模块，与 Node 对核心模块名的行为一致。前缀仍是好实践，因为它明确选择内置模块而非碰巧同名的用户层包。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "在 Bun 下 awaiting node:events 的 once(emitter, 'event') 给你什么？",
    "options": [
      "一个 promise，下次有人添加监听时以 emitter 的 'newListener' 注册信息解析",
      "一个数组含自进程启动以来该事件曾发出过的每个值，排上队",
      "一个 promise，解析为下次 'event' 发出的参数数组——emitter.once 的基于 promise 等价物，若 emitter 先报错则拒绝",
      "emitter 本身，同步返回供链式调用"
    ],
    "correctIndex": 2,
    "explanation": "node:events 的 once() 把 EventEmitter 回调 API 包装成 promise：以下次发出的参数数组解析，在 'error' 发出时拒绝，这样异步代码无需手写 Promise 构造器就能 await 事件。Bun 实现同一 Node 语义。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "迁移用 fileURLToPath(import.meta.url) 取 __dirname 的 ESM Node 应用：Bun 下有什么变化？",
    "options": [
      "ESM 里 __dirname 仍是 undefined，这个变通办法必须原样保留",
      "Bun 完全去掉 __dirname，只存在 import.meta.dir",
      "__dirname 只在 CommonJS 文件里可用；ESM 文件必须用 import.meta.dirname（Node 21+ 写法）",
      "Bun 在包括 ESM 的模块里把 __dirname（和 __filename）作为全局提供，所以迁移的代码可直接用它们——不过 import.meta.dir 仍是可移植写法"
    ],
    "correctIndex": 3,
    "explanation": "与 Node 的 ESM 不同，Bun 把熟悉的 __dirname/__filename 全局注入模块，这就是为何大量 CJS 时代的代码能不改就跑。import.meta.dir 是标准化等价物、长久更好的习惯，但迁移不要求重写每一处 __dirname 用法。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "migration-from-node",
      "node-compatibility"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "作为 node 的迁移目标，无参运行普通的 `bun`（且无 TTY 脚本）给你什么？",
    "options": [
      "一个交互式 REPL，求值 JavaScript/TypeScript 且 Bun 全局可用——开 node REPL 的直接对应物",
      "一个列子命令的用法错误，因为 bun 需要文件参数",
      "一个空进程，以 0 立即退出",
      "Bun.bundler 监视界面"
    ],
    "correctIndex": 0,
    "explanation": "裸 `bun` 打开 Bun 的 REPL，镜像裸 `node`：可求值表达式、交互式试 Bun.file/Bun.$、导入模块。迁移时碰任何项目文件之前，它是最快的冒烟检查。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Bun.Glob 的 scan 选项有 onlyFiles。它的默认值是什么，设 onlyFiles: false 后改变什么？",
    "options": [
      "默认 false；除非你选择只取文件结果，目录也包括",
      "默认 true；scan() 只返回文件，onlyFiles: false 另外把匹配目录作为条目返回",
      "默认 true，但 onlyFiles: false 让 scan() 改返回绝对路径",
      "onlyFiles 控制是否扫隐藏 dotfile，与目录无关"
    ],
    "correctIndex": 1,
    "explanation": "onlyFiles 默认 true，所以扫描只产文件——匹配的目录名被遍历但不发出。置 false 把目录本身包括进结果，当模式意在枚举一棵树而非只是叶子时你就要它。Dotfile 另由 dot 选项管。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Bun.Glob 扩展模式中，'@(a|b)'、'+(a|b)'、'?(a|b)' 与 '!(a|b)' 的前缀意味着什么？",
    "options": [
      "它们是字面的：模式里的括号总是字面字符",
      "只在 scan() 里有效，永不在 match() 里",
      "@(a|b) 匹配 a/b 中恰好一个，+(a|b) 一个或多个，?(a|b) 零或一个，!(a|b) 匹配该段中除 a/b 外的任何东西",
      "它们是正则捕获组，match() 返回捕获文本"
    ],
    "correctIndex": 2,
    "explanation": "Bun.Glob 支持 extglob 式量词：?、*、+、@ 或 ! 紧接括号择一组合之前，说备选项可出现几次——@ 恰一个，+ 一或多，? 零或一，! 取否定。没有这类前缀的裸括号是字面的，且 match() 仍返回布尔值，从不返回捕获。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "package.json 含 \"imports\": { \"#util\": \"./src/util.ts\" }。Bun 下 import x from '#util' 做什么？",
    "options": [
      "失败：#-前缀说明符仅供 TypeScript paths，不是 package.json imports",
      "从 node_modules 以作用域名 #util 导入 util.ts",
      "相对含 imports 字段的 package.json 解析该私有子路径映射，加载 ./src/util.ts",
      "把 '#util' 当 URL 片段，返回空模块"
    ],
    "correctIndex": 2,
    "explanation": "imports 字段定义私有子路径映射（以 # 开头的说明符），作用域限声明它的包。Bun 经该映射把 '#util' 解析到 ./src/util.ts，给出包内内部的别名，外部消费者不可导入——这是给包内 import 的裸 tsconfig paths 的标准化答案。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "与拒绝它的 Node ESM 不同，Bun 下 import { x } from './util.ts' 做什么？",
    "options": [
      "直接加载 ./util.ts：Bun 接受显式 .ts/.tsx 扩展名、转译该文件，该说明符无需扩展名探测",
      "以 ERR_UNKNOWN_FILE_EXTENSION 报错，因为 Bun 要求无扩展名 import",
      "只有导入文件同样是 TypeScript 时才加载 util.ts",
      "若 util.ts 和 util.js 都在，则重定向到 util.js"
    ],
    "correctIndex": 0,
    "explanation": "Bun 直接运行源码时允许（它文档惯常使用）import 说明符里的显式 TypeScript 扩展名——无探测、无编译器环。纯 Node ESM 会直接拒绝 .ts 扩展名，所以为 `bun run` 写的代码不一定能无 loader 在普通 node 下跑。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution",
      "typescript"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Bun 的 import.meta.main 是什么，哪里为真？",
    "options": [
      "模块是正运行的入口点（bun run entry.ts）时为真，在该入口导入的模块里为假",
      "任一文件名含 'main' 的模块里为真",
      "描述主线程事件循环的对象",
      "仅 NODE_ENV 不是 production 时为真"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.main 是 Bun 的入口测试：只在 bun 进程起始的顶层模块为真，它导入的一切里为假。这让惯用的'当脚本跑 vs 当库导入'保护——if (import.meta.main) { /* CLI 代码 */ }——无需手比 import.meta.path 与 Bun.main。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "含值的 TypeScript namespace，namespace NS { export const x = 1; }，被 Bun 运行。运行时存在什么？",
    "options": [
      "什么都没有：namespace 像接口一样被全擦除",
      "只有环境声明，仅经 NS.x 类型可访问",
      "一个真的 JavaScript 对象 NS，x === 1：含值的 namespace 生成运行时代码，是枚举的 namespace 对应物",
      "一个名叫 NS 的类，要实例化后才能读 x"
    ],
    "correctIndex": 2,
    "explanation": "含值的 namespace 不是仅类型语法，所以转译器生成持有导出值的对象（经典输出里经 IIFE 合并）——和枚举一模一样，和消失的接口/别名不同。仅类型的 namespace 则什么也不留。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "beforeEach 钩子声明在 bun:test 的 describe('A', ...) 里。包裹哪些测试？",
    "options": [
      "文件里每个测试，不管 describe",
      "该 describe 里声明在它之后的第一个测试",
      "之后同文件被标为 concurrent 的测试",
      "只包裹 describe('A') 内的测试（包括嵌套 describe）——兄弟 describe 里的测试不受影响"
    ],
    "correctIndex": 3,
    "explanation": "在 describe 块内登记的钩子作用域限那块子树：围着 'A' 及嵌套 describe 里每个测试跑，但同文件其它 describe 的测试不围。在文件顶层声明钩子才让它全文件生效。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "在 Bun.$ 里，$.env({ FOO: 'bar' })（对 $ 函数本身，而不是单条命令调用）做什么？",
    "options": [
      "改所有后续 $ 命令的默认环境（单条命令上的 .env({...}) 仍可为那条覆盖），不改 process.env",
      "为整个 Bun 进程永久在 process.env 里设 FOO",
      "只影响紧接着的那条命令，然后还原到 process.env",
      "把 FOO 作为命令行参数传给下一个 shell 内置命令"
    ],
    "correctIndex": 0,
    "explanation": "$.env() 设 Bun Shell 的环境基底：命令默认继承它（而不是 process.env 的拷贝），单条命令链上的 .env() 可本地覆盖它，无参 $.env() 复位它。它不写入 process.env 本身。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Bun.file('data.json', { type: 'application/json' })——第二个参数改变什么？",
    "options": [
      "迫使 Bun.file 立即把文件解析为 JSON",
      "文件若不存在则什么都不做；type 对缺失文件被忽略",
      "它覆盖按扩展名猜的 MIME 类型，所以不管实际文件名如何，f.type 都会报告 application/json（适用时附 charset）",
      "它设定 Bun.write 写回文件时使用的 Content-Type"
    ],
    "correctIndex": 2,
    "explanation": "file.type 通常按路径扩展名猜（回落到 text/plain;charset=utf-8），而 { type } 选项覆盖该猜测——对无扩展名的临时文件、或已知真实类型的载荷这是标准窍门。它影响 BunFile 报告的类型（从而由它构建的 Response 请求头），不影响字节如何被读取。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "在 Bun.$ 模板里你想要命令替换：把一条命令的输出插进另一条。哪种语法可行？",
    "options": [
      "bash 式反引号替换：$`echo `echo hi``（嵌套反引号）",
      "$(...) 语法，例如 $`echo $(printf hi)`——Bun 用原始模板字符串，所以嵌套反引号是字面文本，不是替换",
      "${$`echo hi`.text()} 是唯一的替换机制",
      "两种都一样工作；Bun 把嵌套反引号解析为替换"
    ],
    "correctIndex": 1,
    "explanation": "Bun Shell 遵循 bash 的 $(...) 命令替换，把内部命令的输出以文本插入（所以 REV=$(git rev-parse HEAD) 在多行 $ 脚本里可用）。嵌套反引号不可能工作，因为 $ 收到的是模板的原始字符串——替换所需的定界符会终结外层模板。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Bun Worker 和主线程都声明了 let counter = 0。主线程把自己那份加一时，Worker 的 counter 看到什么？",
    "options": [
      "更新后的值：Worker 默认共享主线程的堆",
      "更新后的值，但仅在下一次 postMessage 往返同步内存之后",
      "0，未变：每个 Worker 运行在自己 realm/堆里，值只经（结构克隆的）消息过界——没有共享可变状态",
      "Worker 自己在文件里最后声明的无论什么值，经 process.env 共享"
    ],
    "correctIndex": 2,
    "explanation": "Worker 是带自己全局和堆的隔离上下文；唯一的桥梁是 postMessage 的结构克隆，它拷贝数据（或转移缓冲区）。因此在主线程加同名变量对 Worker 内毫无影响——状态必须随每条消息显式发送。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "根 package.json 声明了 \"workspaces\": [\"packages/*\"]。这告诉 Bun 的安装器什么？",
    "options": [
      "匹配 packages/* 的每个目录都是工作区包：其依赖从根安装，包按名字链接进 node_modules",
      "只有 packages/a 是工作区；该 glob 无效，安装把其余当作生产依赖",
      "Bun 在安装时会把每个匹配的包发布到注册表",
      "Bun 忽略该 glob；workspaces 必须逐一列出"
    ],
    "correctIndex": 0,
    "explanation": "workspaces 数组（允许 glob）把每个匹配目录登记为成员包：根处 bun install 把所有成员依赖的并集装进提升后的根 node_modules，并按名符号链接成员。成员也共用根处一个锁文件。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Bun.build 给了 format: 'iife'（带 globalName）时，输出 bundle 是什么形态？",
    "options": [
      "赋值 module.exports 的 CommonJS bundle",
      "按入口分割、带 import/export 语句的 ESM bundle",
      "一个文件包在立即调用函数表达式里，把导出暴露为具名全局的属性（如经典 <script> 标签的 window 连续性），顶层名字保持私有",
      "一个没有 loader 就跑不了的 bundle，像 .wasm 模块那样"
    ],
    "correctIndex": 2,
    "explanation": "IIFE 格式是给没有模块系统的环境：Bun 把整个 bundle 包进 (function(){ ... })()，内部声明不会与页面撞名，globalName 则命名入口导出所挂的对象。这是 esm、cjs 格式的遗留浏览器脚本对应物。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "经典 JSX 运行时（jsx: { runtime: 'classic' }）下，Bun 的转译器为 <div>hi</div> 生成什么？",
    "options": [
      "原生 DOM 调用，如 document.createElement('div')",
      "所配工厂/片段的调用，默认 React.createElement('div', null, 'hi')，要求 React（或你的工厂）在作用域中",
      "构建时拼接的静态 HTML 字符串",
      "从 react/jsx-runtime 导入的 automatic 运行时 jsx() 辅助函数的调用"
    ],
    "correctIndex": 1,
    "explanation": "经典运行时就是经典语义：JSX 编译成工厂调用——默认 React.createElement 和 React.Fragment，或 jsx.factory/jsx.fragment 配置的任何东西——该标识符须在运行时存在。automatic 运行时则生成从 jsx-runtime 模块导入的 jsx() 调用，446 的兄弟选项描述的正是它。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "bun build --compile 把 server.ts 做成一个可执行文件。应用在运行时经 Bun.file('./data.txt') 读的 data.txt，你还要做什么？",
    "options": [
      "什么都不必做：--compile 把整个项目目录（含 data.txt）都嵌进二进制",
      "什么都不必做，若 data.txt 在 bundle 任何地方被 import；否则让它被打包——仅在运行时按路径从磁盘读的文件不会被自动嵌入",
      "什么都不必做：编译后的可执行文件会从原始构建机的路径读旁文件",
      "除非每个运行时读的文件都列入 package.json 的 files，否则 --compile 失败"
    ],
    "correctIndex": 1,
    "explanation": "编译后的可执行文件嵌入打包的 JavaScript（和经模块图拉入的资产，如导入的文件/文本），但运行时按路径打开的文件则期望在目标机二进制旁存在。因此只部署二进制只在那类文件被 import 进 bundle 或随之交付时才成立。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "filesystem"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Bun.serve 的 fetch 处理函数返回带随时间 enqueue 块的流的 new Response(readableStream) 时，客户端经历什么？",
    "options": [
      "块在 enqueue 后渐进流式送出（分块传输），Bun 不先把整正文缓冲",
      "Bun 以 500 拒绝非字符串/非 BunFile 的 Response 正文",
      "Bun 先收全整流再发任何东西，否定流式",
      "只发第一块；处理函数返回时其余被丢弃"
    ],
    "correctIndex": 0,
    "explanation": "ReadableStream 是 Bun.serve 里有效的 Response 正文：运行时把流 enqueue 的任何东西直接泵到 socket，所以长寿或生成器产出的正文递增到达客户端。那——而非返回预建字符串——是 Bun 的 Web 标准 API 上流式响应的路径。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server",
      "workers-and-streams"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "routes: { '/greet/:name': ... } 收到 GET /greet/Jane%20Doe。req.params.name 是什么？",
    "options": [
      "'Jane%20Doe'——params 是路径名的原始切片",
      "'Jane Doe'——Bun 提取的路由参数在你读之前已 URL 解码",
      "'Jane+Doe'——%20 被转成加号",
      "undefined：编码字符让路由匹配失败，落穿到 fetch"
    ],
    "correctIndex": 1,
    "explanation": "Bun 填 req.params 时解码路径参数，所以 %20 以真空格到达，%2F 会在那单个段值里以斜杠到达。需要原始形态时可从 new URL(req.url).pathname 读回，但文档记录的参数值是解码后的。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "在普通 HTTP（非 WebSocket）Bun.serve fetch 处理函数里，如何向所有订阅 'news' 主题的 socket 广播？",
    "options": [
      "ws.publish('news', msg)——任何处理函数（包括 fetch）里都可调用",
      "Bun.serve 服务器对象上的 server.publish('news', msg)；ws.publish 是 WebSocket 处理函数内单 socket 上下文的等价物",
      "Bun 全局上的 Bun.publish('news', msg)",
      "没有服务器端广播；每个 socket 必须被跟踪并逐一发送"
    ],
    "correctIndex": 2,
    "explanation": "server.publish(topic, data) 从 socket 处理函数外向该主题所有订阅者发送——是 HTTP 处理函数（或普通代码）里对应 WebSocket 回调内 ws.publish 的说法。两者都经 Bun 的发布/订阅订阅扇出，无需你跟踪单个 socket 对象。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets",
      "http-server"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "bun run app.ts alpha beta，而 app.ts 是 console.log(JSON.stringify(Bun.argv.slice(2)))。打印什么？",
    "options": [
      "\"bun run app.ts alpha beta\"——slice(2) 保留完整命令行",
      "\"alpha\"——slice(2) 只保留第一个用户参数",
      "\"app.ts alpha beta\"——slice(2) 只去掉 node/bun 和 run",
      "[\"alpha\",\"beta\"]——Bun.argv 是 [bunPath, scriptPath, ...userArgs]，所以 slice(2) 正是用户给的参数"
    ],
    "correctIndex": 3,
    "explanation": "Bun.argv[0] 是 bun 可执行文件，Bun.argv[1] 是入口脚本路径，用户自带参数跟在后面——这正是 argv.slice(2) 作为 CLI 标志和位置参数的标准惯用法的原因。该切片 JSON.stringify 后打印 [\"alpha\",\"beta\"]，别的没有。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "app.ts: import './lib.ts'; console.log('app', import.meta.main);  lib.ts: console.log('lib', import.meta.main); —— bun run app.ts 打印：",
    "options": [
      "先 lib false，后 app true——导入在入口模块本身之前求值，且 import.meta.main 只在入口模块为真",
      "先 app true，后 lib false",
      "先 lib true，后 app true——main 传播到导入",
      "app false，后 lib false——import.meta.main 在 bun run 下总是假"
    ],
    "correctIndex": 0,
    "explanation": "模块求值先跑 lib.ts，那里 import.meta.main 为假，因为 lib.ts 是被导入的、不是被启动的；然后入口模块 app.ts 以 import.meta.main === true 跑其主体。那不对称正是 'if (import.meta.main) run CLI' 模式所依赖的。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "class P { constructor(private x: number) {} } const p = new P(5); console.log(p.x); —— bun run 打印：",
    "options": [
      "undefined，因为 private 参数属性和其他类型语法一样被擦除",
      "5——该参数属性在运行时生成 this.x = x，而 TypeScript 的 private 仅编译期限制，Bun 不强制",
      "TypeError：x 在类外不可访问",
      "加了 getter 后才 5，因为 Bun 生成 #x 私有字段"
    ],
    "correctIndex": 1,
    "explanation": "参数属性是擦除的例外：Bun 生成真的 this.x = x 赋值，所以属性存在且持 5。但 private 关键字纯是 tsc 层面的访问规则，所以在普通 JavaScript 味道的执行里读 p.x 可行——不创建 #field。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "const arr = [1, 2] as const; arr.push(3); console.log(arr.join(',')); —— bun run 打印：",
    "options": [
      "1,2——as const 冻住了数组，所以 push 静默做不了什么",
      "启动时报错：Bun 做类型检查并拒绝 readonly 元组的 push",
      "1,2,3——as const 在运行时被擦除（数组是普通可变数组），Bun 不对 push 做类型检查",
      "1,2,3,undefined——push 追加了但 join 露出了空洞"
    ],
    "correctIndex": 2,
    "explanation": "as const 只把类型窄化成 readonly 元组；运行时什么都不生成，留下普通数组，push 可以改它。tsc 会标记那次 push，但 Bun 只转译，所以程序运行并打印 1,2,3。什么都没冻——那需要 Object.freeze。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "let ran = false; test.skip('later', () => { ran = true; }); —— bun test 后，ran 是，测试报告为：",
    "options": [
      "true 且失败，因为被跳过的测试仍执行其主体",
      "true 且通过——skip 只是从摘要里隐藏该测试",
      "断言点 undefined，因为整文件都被跳过了",
      "false 且报告为 skipped——回调从不被调用"
    ],
    "correctIndex": 3,
    "explanation": "test.skip 登记该用例而不运行它：bun test 把它数作 skipped，主体——包括 ran = true 赋值——从不执行。这和一个先跑再被忽略的测试、以及从没写过的 test.todo 用例都不同。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "在含 test('add works', ...)（通过）和 test('delete works', () => { throw ... }) 的文件上 bun test --test-name-pattern='add' —— 会怎样？",
    "options": [
      "只有 'add works' 运行并通过；'delete works' 被名字过滤跳过，所以本次以 0 退出",
      "都运行；过滤只改输出命名，会抛的那测试让本次失败",
      "都无运行，因为 --test-name-pattern 还需要文件参数",
      "不管模式如何，'delete works' 按字母序先跑"
    ],
    "correctIndex": 0,
    "explanation": "名字模式在执行前选测试：'add works' 匹配且通过，'delete works' 不匹配而报告为跳过，所以它的抛错从不发生，退出码只反映被选的测试。文件路径选择和名字模式选择组合：路径选文件，模式在内选测试。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": ".env 含一行：export GREETING=\"hi there\"——app.ts 在 bun run 下打印 process.env.GREETING。打印：",
    "options": [
      "export GREETING=\"hi there\"——该行被字面取用",
      "hi there——接受 export，剥掉引号，内部空格保留",
      "包含引号字符的 \"hi there\"",
      "undefined——以 export 开头的行被 Bun 的解析器跳过"
    ],
    "correctIndex": 1,
    "explanation": "Bun 的 dotenv 解析器接受惯常的 export 前缀，剥掉值周围一层成对的引号，所以空格存活、引号消失。结果是裸字符串 hi there，正如该行写 GREETING=hi there 一样。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "const out = await $`echo $FOO`.env({ ...process.env, FOO: 'bar' }).text(); console.log(out); ——当 FOO 在 shell 未设时打印：",
    "options": [
      "bar——这条命令上的 .env({...}) 给它环境供上 FOO=bar，覆盖那命令继承的 process.env",
      "(空行)——$ 模板里的 shell 变量总来自模板字面文本，不来于 .env()",
      "报错：.env() 只可对 $ 函数本身调用，不可逐条命令",
      "$FOO——shell 回显那个未展开的变量名"
    ],
    "correctIndex": 0,
    "explanation": "逐命令 .env({...}) 替换那条命令起跑的环境，所以 echo 看到 FOO=bar，哪怕父进程没有 FOO。先展开 process.env 是想要继承加覆盖时的通常模式；父 process.env 本身不被动。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "hi.txt 恰含 hi（2 字节）。const n = await Bun.write(Bun.stdout, Bun.file('hi.txt')); console.log('bytes:', n); —— 输出是：",
    "options": [
      "stdout 上除了运行时打印的返回值 'bytes: 2' 什么都没有",
      "同步抛错，因为 Bun.stdout 作为目标只读",
      "hi.txt 打印到 stdout，并记下 bytes: 2",
      "hi 被 Bun.write 写到 stdout，随后跑 bytes: 2 日志行——n 解析为写出的 2 字节"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write 接受 Bun.stdout 作目标，把 BunFile 流到那里（sendfile 支持的 cat 路径），以写出的字节数解析。所以终端显示写入本身的 hi，其后是报告 2 的 console.log 行。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "const w = Bun.file('out.txt').writer(); w.write('a'); w.write('b'); w.end(); ——之后 out.txt 包含：",
    "options": [
      "ab——FileSink 缓冲两次写入，end() 按序刷出并关闭文件，两块都有",
      "只有 b——每次 write() 替换缓冲内容",
      "a——只刷出第一块；end() 丢弃其余",
      "空文件——write() 除非 await 否则什么都不缓冲"
    ],
    "correctIndex": 0,
    "explanation": "FileSink.write() 把块追加到内部缓冲（高水位自动刷），end() 刷出余下并关文件。所以两次 write 后接 end() 产生拼接 ab，块之间不重开文件。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "console.log(Bun.file('blob', { type: 'application/json' }).type); ——打印：",
    "options": [
      "text/plain;charset=utf-8——{ type } 选项对无扩展名路径被忽略",
      "application/json;charset=utf-8——显式 type 选项覆盖按扩展的猜测（其兜底会是 text/plain）",
      "application/json——恰好如此，永不附 charset",
      "undefined——type 只有文件被读之后才可用"
    ],
    "correctIndex": 1,
    "explanation": "Bun.file 的第二个参数覆盖按扩展名猜的 MIME 类型；Bun 报告所给类型带其 charset 后缀，正如其文档示例（\"application/json;charset=utf-8\"）。没有该选项时，无扩展名路径回落到 text/plain;charset=utf-8。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "const r = await $`echo hi`.quiet(); console.log(JSON.stringify(r.stdout.toString())); ——终端显示：",
    "options": [
      "shell 命令印出 hi，随后 JSON 那行——quiet() 被 await 时是空操作",
      "什么都不打：quiet() 也丢弃结果上捕获的 stdout",
      "只打出 \"hi\\n\"——命令自身的回显被 quiet() 压掉，但 r.stdout 仍持有 hi 加换行",
      "报错：quiet() 不可与解构 stdout 组合"
    ],
    "correctIndex": 2,
    "explanation": "quiet() 只阻止 Bun Shell 把命令输出回显到你的终端；被 await 的结果仍以 Buffer 带 stdout。所以唯一输出是 JSON.stringify 那行，显示 \"hi\\n\"——注意结尾换行在原始缓冲里是有的（只有 .text() 修剪它）。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "const data = await $`echo '{\"n\": 5}'`.json(); console.log(data.n); ——打印：",
    "options": [
      "{\"n\": 5}——.json() 返回原始 stdout 字符串，要你自己解析",
      "undefined——.json() 读的是最后一个 package.json 而不是 stdout",
      "报错：带引号的 shell 输出不能被 Bun 解析为 JSON",
      "5——.json() 把 stdout 解析为 JSON，.text() 式修剪不适用"
    ],
    "correctIndex": 3,
    "explanation": "Bun Shell 的 .json() 读命令 stdout 并解析为 JSON，返回结果对象，所以 data.n 是数值 5。它是 .text()（字符串）和 .blob()（Blob）的 shell 对应物，像它们一样隐含 quiet 输出。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "w1.ts 与 w2.ts 各含：let n = 0; self.onmessage = () => { n++; self.postMessage(n); }; 主线程给两个 Worker 都发消息，然后再给第一个发一次。回复是：",
    "options": [
      "w1 来 1、w2 来 1、再 w1 来 2——每个 Worker 的 n 自有，从 0 起",
      "1、2、3——Worker 们经主线程的堆共享一个 counter",
      "1、1、1——postMessage 按值拷 n，所以自增从不积累",
      "w2 从不回复：只有最先创建的 Worker 收到消息"
    ],
    "correctIndex": 0,
    "explanation": "每个 Worker 是带自己 n 副本的隔离 realm。第一发把每个 Worker 私有 counter 升到 1；给 w1 的第二发只把 w1 的 counter 升到 2，w2 保持 1。共享这种 counter 需要在消息里来回发该值。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "单仓：packages/a/package.json 是 { \"name\": \"a\", \"version\": \"1.0.0\", \"main\": \"index.js\" }，根依赖 \"a\": \"*\"，你跑 bun install 后 import x from 'a'。加载的是什么？",
    "options": [
      "从注册表下载的已发布 a@1.0.0 tarball",
      "经 Bun 为本地工作区包创建的 node_modules/a 符号链接的 packages/a/index.js",
      "在 a 发布之前报错，因为 workspaces 不能满足注册表范围",
      "node_modules/a/index.js，安装时刷新的硬拷贝"
    ],
    "correctIndex": 1,
    "explanation": "因为 a 是工作区成员（由根 workspaces 声明/顶层布局匹配），Bun 把它装为从 node_modules/a 到 packages/a 的符号链接，而不是取注册表副本。因此 packages/a 内的编辑在根项目里立刻见效，不必重装。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "根 package.json 有 \"overrides\": { \"lodash\": \"4.17.21\" }，某依赖要求 lodash ^3.0.0。bun install 后 node_modules 里的 lodash 是：",
    "options": [
      "3.x——overrides 只对不一致警告，父范围仍胜出",
      "根本不装——overrides 移除冲突的传递依赖",
      "4.17.21——根覆盖对树里每个消费者强制该精确版本，压过父的 ^3.0.0 范围",
      "两份并排：嵌套的 3.x 和提升的 4.17.21"
    ],
    "correctIndex": 2,
    "explanation": "overrides 是给解析器的指令：依赖图里 lodash 出现之处，都用版本 4.17.21，尽管父包声明了 ^3.0.0。这正是其用途——修补你不控制的传递依赖，代价是父包实际跑在没要过的大版本上。",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./main.ts'], outdir: './out', format: 'iife', globalName: 'MyApp' })，main.ts 有 export const answer = 42。生成 bundle：",
    "options": [
      "是 ESM 文件，导入者必须用 import 语句",
      "含顶层 export const answer，经典 <script> 标签可直接读",
      "失败，因为 iife 格式压根不能暴露导出",
      "把一切包进 IIFE，把导出赋到 MyApp 全局上，所以 window.MyApp.answer 是 42，文件没有顶层导出"
    ],
    "correctIndex": 3,
    "explanation": "IIFE 输出是单个自包含脚本：Bun 把 bundle 包进立即调用的函数（内部保持私有），并把入口导出挂到 globalName 命名的全局上。普通 <script src> 包含因此收到的 MyApp.answer 没有任何模块语法。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./i.ts'], outdir: './out', loader: { '.md': 'text' } })，i.ts 有 import md from './note.md'，note.md 内容为 '# Title'。打包代码看到的 md 是：",
    "options": [
      "字符串 '# Title'——loader 选项把 .md 扩展映射到 Bun 的 text loader，所以该 import 把文件内容以内联字符串带入",
      "对象 { default: '# Title', loader: 'text' }，必须解构",
      "markdown 转 HTML 转换的解析结果",
      "运行时 Bun.file('note.md')，bundle 运行时读磁盘"
    ],
    "correctIndex": 0,
    "explanation": "loader: { '.md': 'text' } 为本次构建把内置 text loader 赋给 .md 文件，所以 import note.md 在 bundle 里以字符串常量得到其原始内容。不需要插件，因为已有 loader 就能做；插件在内容须合成或转换时才值得。",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'jsx', jsx: { runtime: 'classic' } }).transformSync('const el = <div>hi</div>;').code 包含：",
    "options": [
      "经典运行时生成的 document.createElement('div') 调用",
      "React.createElement(\"div\", null, \"hi\")（默认经典工厂/片段）——运行时标识符 React 必须在作用域中",
      "从 react/jsx-runtime 导入的 jsx() 调用",
      "字面字符串 '<div>hi</div>' 原样透过"
    ],
    "correctIndex": 1,
    "explanation": "经典运行时把 JSX 编译成工厂调用，默认 React.createElement/React.Fragment，除非 jsx.factory/jsx.fragment 另有说法。automatic 运行时则生成由导入的运行时模块支撑的 jsx() 调用——混淆两者正是用 classic 转译的代码在无作用域模块里因 'React is not defined' 失败的原因。",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "build-info.ts: export function answer() { return 42; }  main.ts: import { answer } from './build-info.ts' with { type: 'macro' }; console.log(answer()); —— bun build ./main.ts 后，bundle 包含：",
    "options": [
      "保留的 import { answer }，运行时解析",
      "宏函数体在调用旁拷一份",
      "console.log(42)，宏被其返回值 42 内联替换——函数本身不出现在 bundle 里",
      "对 answer() 的运行时调用，Bun 运行时永远满足不了，启动时失败"
    ],
    "correctIndex": 2,
    "explanation": "宏在打包期间运行：Bun 在其宏线程上调用 answer()，序列化返回的 42，把它拼到调用位置的 AST 里。因此打包输出已含字面 42——在构建时做函数的工作（读文件、git、fetch）正是要点。",
    "docUrl": "https://bun.sh/docs/bundler/macros",
    "topics": [
      "transpiler",
      "bundler"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "在 Mac 上跑：bun build --compile --target=bun-linux-x64 ./main.ts --outfile app——然后在 Mac 上 ./app 和在 Linux 机上 ./app。结果：",
    "options": [
      "./app 两处都跑；--target 只影响优化标志",
      "./app 在 Mac 上能跑；在 Linux 上因需要装 Bun 而失败",
      "两处都失败：交叉编译出的二进制是坏掉的占位符",
      "./app 在 Mac 上无法执行（它是 Linux x86-64 ELF），但在没装 Bun 的 Linux 机器上可跑"
    ],
    "correctIndex": 3,
    "explanation": "--target=bun-linux-x64 配 --compile 产出为该平台嵌入 Bun 运行时的独立 Linux 可执行文件。你的 Mac 执行不了 Linux ELF，而 Linux 主机直接跑它——交叉编译用本地可运行性换交付到部署 OS 的工件。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "处理函数：fetch() { const s = new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode('a')); c.enqueue(new TextEncoder().encode('b')); c.close(); } }); return new Response(s); } ——客户端正文是：",
    "options": [
      "ab——两个 enqueue 的块都流式送到客户端，被 HTTP 客户端拼在一起",
      "a——处理函数返回前只有第一个块被送出",
      "空正文，因为来自流的 Response 需要 Bun.serve 的 streaming:false 选项",
      "字面文本 [object ReadableStream]"
    ],
    "correctIndex": 0,
    "explanation": "new Response(stream) 是流式正文：Bun 随块到达就把它泵到 socket，在 close() 时终结正文，所以客户端把 'a' + 'b' 重组成 ab。返回流不会等它跑完才响应——那正是流式响应的意义。",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server",
      "workers-and-streams"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "routes: { '/greet/:name': req => new Response(req.params.name) }——GET /greet/Jane%20Doe 返回正文：",
    "options": [
      "Jane%20Doe——params 带的是原始编码段",
      "Jane Doe——提取的参数在到达 req.params.name 前已 URL 解码",
      "Jane+Doe——%20 被解成加号",
      "兜底处理函数的 404，因为 %20 不匹配 :name"
    ],
    "correctIndex": 1,
    "explanation": "路由参数提取会 URL 解码段值，所以 %20 在 req.params.name 里变成真空格，响应正文是 'Jane Doe'。原始编码形态若处理函数需要，仍在请求 URL 里可用。",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "两个 WebSocket 客户端订阅了 'news'。HTTP fetch 处理函数跑了 server.publish('news', 'hello')。客户端观察到什么？",
    "options": [
      "什么都不看：server.publish 只在 websocket message 处理函数里可用",
      "只有最近一次升级请求调过 server.publish 的那个客户端",
      "两个客户端都收到数据 'hello' 的消息，哪怕 publish 是从没有 ws 在作用域的 HTTP 处理函数里调的",
      "报错：publish 至少需要一个 ws 参数"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve 服务器对象上的 server.publish(topic, data) 向订阅该主题的每个 socket 扇出，凡持有服务器引用者都可——HTTP 处理函数也不例外。在 websocket 处理函数里同一扇出可作为 ws.publish(topic, data) 用。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets",
      "http-server"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "db.exec('PRAGMA foreign_keys = ON'); CREATE TABLE child(parent_id INTEGER REFERENCES parent(id)); 然后在无 parent 999 时 INSERT INTO child VALUES (999)——该插入：",
    "options": [
      "静默成功，因为 bun:sqlite 只对 { strict: true } 建的表强制 REFERENCES",
      "成功，但记警告——bun:sqlite 从不抛约束错误",
      "把 parent_id 里存 NULL 而非 999",
      "抛约束错误（FOREIGN KEY constraint failed），什么都不插入，因为此连接上已经启用强制"
    ],
    "correctIndex": 3,
    "explanation": "连接上执行了 PRAGMA foreign_keys = ON 后，SQLite 在每次写入都检查 REFERENCES 子句，所以插一行指向不存在父的行会抛错，而不是持久化悬空引用。没有该项时同一插入会乐于成功——这行正是用来躲的经典 SQLite 坑。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "bun:sqlite 里 db.query('SELECT NULL AS v').get() 返回：",
    "options": [
      "{ v: null }——SQL NULL 在返回行上映射为 JavaScript null",
      "{ v: undefined }——bun:sqlite 对 NULL 列用 undefined",
      "{ v: '' }——NULL 变成空字符串",
      "{}——NULL 列完全从行对象中省略"
    ],
    "correctIndex": 0,
    "explanation": "bun:sqlite 把 NULL 实例化为 null（INTEGER/REAL 为数值、TEXT 为字符串、BLOB 为 Uint8Array、NULL 为 null），所以行是 { v: null }，且 'v' in row 为真。代码区分缺列与列在但为 NULL 时应测 null，而非 undefined。",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "dlopen('./libx.so', { len: { args: ['cstring'], returns: 'i32' } }) 对一个 C 的类 size_t 的 int len(const char*)，随后 lib.symbols.len('hello')——结果：",
    "options": [
      "抛错：cstring 参数必须是 Uint8Array，JS 字符串被拒绝",
      "5——Bun 为这次调用把 'hello' 编组进临时以 NUL 结尾的 UTF-8 缓冲，C 函数返回其长度",
      "临时缓冲的指针值，数值形式",
      "9——JS 字符串的 UTF-16 码元连 NUL 一起透传"
    ],
    "correctIndex": 1,
    "explanation": "'cstring' 参数把 JavaScript 字符串编组进临时以 NUL 结尾的 UTF-8 缓冲，调用期间有效；C 的 len 因此看到 hello 返回 5。该缓冲返回时释放，所以 C 代码须自拷需要留的东西。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "const lib = dlopen('./does-not-exist.so', { f: { args: [], returns: 'void' } }); console.log('loaded'); ——会怎样？",
    "options": [
      "'loaded' 打出，错误只有在 lib.symbols.f 第一次被调用时才现形",
      "'loaded' 打出，缺失符号变成空操作存根",
      "dlopen 立即抛错（打不开库），所以 'loaded' 从不打出",
      "进程在日志行之前以 0 静默退出"
    ],
    "correctIndex": 2,
    "explanation": "dlopen 急切打开共享库：不存在的路径在 dlopen 调用处抛错，早于任何符号访问。想容忍可选原生库的代码必须自把 dlopen 包进 try/catch，回落到纯 JS 实现。",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "import { readFileSync } from 'fs'; console.log(readFileSync('./cfg.json', 'utf8')); 在 bun run 下（cfg.json 存在）——结果：",
    "options": [
      "Error: 模块未找到 'fs'——Bun 下 node: 前缀是强制的",
      "改读 node_modules/fs，没有装则失败",
      "undefined——裸 'fs' 能解析但是空存根",
      "文件内容字符串——裸内置名解析到与 node:fs 相同的实现"
    ],
    "correctIndex": 3,
    "explanation": "Bun 对核心内置既解析裸名（'fs'、'path'）也解析带 node: 的，同一实现，所以 readFileSync 返回文件文本正如 node:fs 写法。前缀是清晰/防遮蔽的守卫，不是 import 可用的要求。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "const e = new EventEmitter(); const p = once(e, 'x'); e.emit('x', 9); console.log(JSON.stringify(await p)); ——打印：",
    "options": [
      "[9]——once() 以接下来一次发出的参数数组解析",
      "9——once() 以未拆包的单一参数解析",
      "undefined——once() 只在先经 e.once 挂监听时才解析",
      "[\"x\",9]——once() 在载荷里包含事件名"
    ],
    "correctIndex": 0,
    "explanation": "node:events 的 once() 返回下次发出的 promise，以参数数组（这里 [9]）而不是裸值解析。那数组形态镜像 rest 参数，所以 `const [value] = await once(emitter, 'x')` 是惯用解构。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "在被 Bun 运行的 ESM .ts 文件里：console.log(typeof __dirname); ——打印：",
    "options": [
      "'undefined'——和 Node ESM 一样，Bun 在模块里不设 __dirname",
      "'string'——Bun 即使在 ESM 模块里也提供 __dirname（__filename）全局，字符串是所在目录",
      "'object'——Bun 下 __dirname 是 URL 对象",
      "以 ReferenceError 抛错：ESM 作用域里没有 __dirname"
    ],
    "correctIndex": 1,
    "explanation": "Bun 把 CommonJS 时代的 __dirname/__filename 全局注入每个模块，ESM 也包括，所以 typeof __dirname 为 'string'，值是源文件所在目录。Node ESM 这里会是 undefined，并逼出 fileURLToPath(import.meta.url) 那套舞蹈，Bun 代码可跳过。",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "server.ts 打印 'started v1'。你启动 bun --watch run server.ts，然后把日志行改成 'started v2' 并保存。会怎样？",
    "options": [
      "什么都不做：--watch 只监视测试文件，不监视运行目标",
      "首次文件变化时打印错误并退出进程",
      "Bun 检测到变化、终止旧进程并重跑 server.ts，打出 'started v2'——内置的 nodemon 替代品",
      "编辑被载入正在运行的进程而不重启，所以旧处理函数继续服务 v1 代码"
    ],
    "correctIndex": 2,
    "explanation": "bun --watch run <entry> 监视入口的模块图，变化时重启进程并从头重跑——所以保存的编辑产生一次全新的 'started v2' 执行。它直接替代开发时用 nodemon/ts-node 包服务器的做法。",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "文件夹含 a.txt 和目录 sub/。[...new Bun.Glob('*').scanSync({ cwd: '.', onlyFiles: false })] 包括：",
    "options": [
      "只有 a.txt——scanSync 不管 onlyFiles 总过滤目录",
      "只有 sub——'*' 优先匹配目录名",
      "什么都没有：'*' 配 onlyFiles:false 是无效组合",
      "'a.txt' 和 'sub' 都包括——关掉 onlyFiles 后，匹配目录与文件一同作为条目返回"
    ],
    "correctIndex": 3,
    "explanation": "onlyFiles 默认 true，会藏起 sub；置 false 让 scanSync 也发出匹配目录，所以对文件夹的 '*' 扫描产出文件 a.txt 和目录 sub。匹配模式和选项是组合的：'*' 选名字，onlyFiles 决定哪种条目存活。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "const g = new Bun.Glob('@(a|b).ts'); console.log(g.match('b.ts'), g.match('c.ts')); ——打印：",
    "options": [
      "true false——@(a|b) 是 extglob 的'恰好一个'，所以 b.ts 匹配、c.ts 不匹配",
      "true true——@(...) 是匹配任意单字符的捕获组",
      "false false——Bun glob 模式里括号是字面的",
      "true false，但 match() 返回捕获的 'b' 和 undefined 而非布尔值"
    ],
    "correctIndex": 0,
    "explanation": "@ 前缀把择一量词化为恰好一个：'b.ts' 满足后接 .ts 的 @(a|b)，'c.ts' 不满足。match() 返回布尔值（true/false），从不返回捕获文本——模式语法（含 extglob）只影响哪些字符串匹配。",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "package.json: \"imports\": { \"#util\": \"./src/util.ts\" }。src/util.ts 导出 const x = 1。在 bun run 下，兄弟模块里 import { x } from '#util'——x 是：",
    "options": [
      "错误：#-说明符在 Bun 下需要打包器插件",
      "1——私有 imports 映射把 '#util' 相对那个 package.json 解析到 ./src/util.ts",
      "undefined——imports 字段只被 TypeScript 尊重，运行时不认",
      "node_modules/#util 里若存在则其内容，否则 1"
    ],
    "correctIndex": 1,
    "explanation": "Bun 实现标准 imports 字段子路径映射：在最近 package.json 的 imports 映射里查 '#util'，解析到 ./src/util.ts，所以 x === 1。该映射是那包私有的——外部消费者不可从其外 import '#util'。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "util.ts 含 export const x = 7。entry.ts: import { x } from './util.ts'; console.log(x); —— bun run 打印：",
    "options": [
      "报错：显式 .ts 扩展名被拒绝，import 必须无扩展名",
      "undefined——.ts 说明符解析到仅类型存根",
      "7——Bun 直接加载显式命名的 .ts 文件并转译，不需扩展名探测",
      "只有 util.js 也存在作真实运行时文件时才 7"
    ],
    "correctIndex": 2,
    "explanation": "Bun 接受相对 import 里的显式 .ts（及 .tsx/.js/.jsx）扩展名，加载那个确切文件，即时转译。无扩展名写法经探测也能工作，但显式形式无歧义——且是合法 Bun 代码，哪怕普通 Node ESM 会拒绝 .ts 扩展名。",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution",
      "typescript"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "const h = new Bun.CryptoHasher('sha256'); h.update('hello'); console.log(h.digest('hex').slice(0, 8)); ——打印：",
    "options": [
      "b94d27b9——那是 'hello world' 的 SHA-256，所以 update() 附了隐藏后缀",
      "对象倾泻如 Uint8Array(32) [...]——digest('hex') 被忽略",
      "空字符串——digest() 必须先 await",
      "2cf24dba——SHA-256('hello') 的前 8 个十六进制字符，digest('hex') 把哈希器定稿为十六进制字符串返回"
    ],
    "correctIndex": 3,
    "explanation": "CryptoHasher.update() 把 'hello' 喂进 SHA-256，digest('hex') 返回完整小写十六进制摘要，其开头是 'hello' 熟知的 2cf24dba。b94d27b9 前缀属于 'hello world'——若 update() 喂的恰是那词边界不同，它也会如实哈希。",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing",
      "runtime-apis"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "const hash = await Bun.password.hash('pw'); console.log(await Bun.password.verify('pw', hash)); ——打印：",
    "options": [
      "true——hash() 默认 argon2id，随机盐编码进哈希字符串，verify() 从哈希检测算法并确认匹配",
      "false——verify 需要原 params 对象再传第二次",
      "哈希字符串本身——verify 成功时返回所存哈希",
      "报错：Bun.password 只有同步 API"
    ],
    "correctIndex": 0,
    "explanation": "Bun.password.hash 生成带盐的 argon2id 哈希（算法和成本参数嵌进 PHC 字符串），verify() 解析那元数据、重算、对正确密码解析为 true。verify 时不需算法参数，因为哈希自带它。",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "namespace NS { export const x = 1; } console.log(NS.x); —— bun run 打印：",
    "options": [
      "undefined——namespace 被擦除，所以 NS 在运行时不存在",
      "1——含值的 namespace 生成持有其导出值的真实运行时对象 NS",
      "TypeError：NS 未导出到全局作用域",
      "启动时报错：Bun 不支持 namespace"
    ],
    "correctIndex": 1,
    "explanation": "因为 namespace 声明了值，转译器生成实际的 NS 对象（经典 IIFE 合并模式），x = 1，所以运行时 NS.x 读作 1。只有纯类型层的 namespace 在转译时消失；含值的 namespace 在此点像枚举一样行事。",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "let n = 0; describe('A', () => { beforeEach(() => { n++; }); test('a1', () => console.log('a1', n)); test('a2', () => console.log('a2', n)); }); describe('B', () => { test('b1', () => console.log('b1', n)); }); —— bun test 按序打印：",
    "options": [
      "a1 1, a2 1, b1 1——作用域钩子对整文件只跑一次",
      "a1 0, a2 0, b1 0——describe 内登记的钩子从不跑",
      "a1 1, a2 2, b1 2——该 describe 作用域的 beforeEach 只在 A 的每个测试前把 n 加一；B 的测试不跑钩子（n 保持 2，不复位）",
      "a1 1, a2 2, b1 3——该钩子是文件全局的，也包 B 的测试"
    ],
    "correctIndex": 2,
    "explanation": "beforeEach 活在 describe('A') 里，所以在 a1 前跑（n 变 1）、在 a2 前再跑（n 变 2）。B 的 b1 在那作用域外：不为它跑钩子，但 n 是没人复位的外层共享变量，所以仍读 2。钩子作用域控制的是哪些测试触发钩子，不是外层状态按 describe 复制。",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "const fn = mock(() => 7); fn(); fn.mockClear(); expect(fn).toHaveBeenCalledTimes(0); console.log(fn()); ——会怎样？",
    "options": [
      "expect 失败：mockClear() 也去掉实现，所以调用次数断言对照的是抛错存根",
      "fn() 返回 undefined，调用次数是 2——mockClear() 在 bun:test 里是空操作",
      "报错：mockClear 不是 bun:test API，该行抛 TypeError",
      "expect 通过（调用史复零），随后 fn() 返回 7（实现保留），打印 7"
    ],
    "correctIndex": 3,
    "explanation": "mockClear() 清空 mock 记录的调用/结果，实现原样不动：零调用期望通过，随后调用 fn() 仍返回 7（记一次新调用）。连实现一起去掉是 Jest 兼容 API 里 mockReset 的活。",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "$.env({ FOO: 'global' }); const out = await $`echo $FOO`.text(); console.log(out); const out2 = await $`echo $FOO`.env({ FOO: 'local' }).text(); console.log(out2); ——打印：",
    "options": [
      "global，然后 local——$.env() 设 shell 的环境基底默认，逐命令 .env() 仅为那条覆盖它",
      "(空)，然后 local——环境基底 $.env 只适用于没有自带 .env() 的命令",
      "global，然后 global——一旦调过 $.env()，逐命令 .env() 被忽略",
      "报错：$.env 每进程只可调一次"
    ],
    "correctIndex": 0,
    "explanation": "对 $ 函数本身调 .env() 建立 Bun Shell 的默认环境（这里 'global'）；对单条命令链上 .env() 把 'local' 叠在那默认之上只为那条。两次调用都不写入 process.env，无参 $.env() 复位该 shell 默认。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "await Bun.write('tmp.txt', 'x'); await Bun.file('tmp.txt').delete(); console.log(await Bun.file('tmp.txt').exists()); ——打印：",
    "options": [
      "true——delete() 只去掉 BunFile 引用，不去文件",
      "false——delete() 卸载该文件，exists() 对同路径随后解析为 false",
      "抛错：对已存在文件 delete() 在 Bun 里是错误",
      "0——delete 后 exists() 返回文件大小"
    ],
    "correctIndex": 1,
    "explanation": "BunFile.delete() 移除底层文件；之后新建的 Bun.file('tmp.txt') 报告 exists() === false（且 size 0），因为每个 BunFile 只是惰性路径引用。删除是这个其它以读为主的 BunFile 上唯一一次变异操作。",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "const out = await $`echo $(printf hi)`.text(); console.log(out); ——打印：",
    "options": [
      "`echo hi`——反引号和 $(...) 在 Bun Shell 模板里都是字面",
      "$(printf hi)——命令替换在 Bun.$ 里不受支持",
      "hi——$(...) 跑 printf，把其输出 hi 插进外层 echo 命令，.text() 返回其修剪后的 stdout",
      "报错：$ 模板内不允许嵌套命令"
    ],
    "correctIndex": 2,
    "explanation": "Bun Shell 实现 bash 式 $(...) 替换：内部 printf hi 运行，其 stdout（'hi'）拼进外层命令行，echo 打印它，.text() 返回修剪结果 'hi'。嵌套反引号行不通——原始模板在内层反引号处终结——这就是 $(...) 作为替换形式的原因。",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "const w = new Worker('./w.ts'); w.onmessage = (e) => console.log('got', e.data); w.terminate(); w.postMessage('go'); ——控制台显示：",
    "options": [
      "got go——terminate() 只暂停 Worker 直到下一条消息",
      "got go，然后进程因被终止的 Worker 无法退出而挂起",
      "postMessage 那行本身同步抛错",
      "onmessage 什么都不打——terminate() 立即停掉 Worker 线程，所以后续 postMessage 永不被应答"
    ],
    "correctIndex": 3,
    "explanation": "worker.terminate() 直接杀掉 Worker 线程：之后消息都不再处理，它的 onmessage/postMessage 对静默，所以 'got' 行从不打出。优雅关闭需要 Worker 在终止前先回复一条停机消息。",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "console.log(Bun.semver.satisfies('1.2.3', '^1.0.0'), Bun.semver.satisfies('2.0.0', '^1.0.0')); ——打印：",
    "options": [
      "true false——1.2.3 在 ^1.0.0 内（>=1.0.0 <2.0.0），而 2.0.0 越过 caret 范围禁止的大版本界",
      "true true——^1.0.0 意为 '1.x 或更新' 无上限",
      "false false——satisfies() 期望 (range, version) 参数序",
      "1.2.3 2.0.0——satisfies 返回匹配的版本字符串"
    ],
    "correctIndex": 0,
    "explanation": "caret 范围 ^1.0.0 容纳 1.0.0 起到（不含）2.0.0 的任意版本，所以 1.2.3 满足它、2.0.0 不满足，Bun.semver.satisfies 以 (version, range) 序返回纯布尔值。它是包管理器用于依赖解析的同一范围逻辑。",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./src/deep/index.ts'], root: './src', outdir: './out' }) 把 bundle 生成在：",
    "options": [
      "./out/index.js——root 让 Bun.build 把入口压扁到文件名",
      "./out/deep/index.js——输出路径相对 root（'./src'）计算，所以 src/ 被剥掉、deep/ 留下",
      "./out/src/deep/index.js——root 被前加到输出路径",
      "./src/deep/index.js——root 替掉 outdir 作目标"
    ],
    "correctIndex": 1,
    "explanation": "root 设输出路径相对化的基目录：root 为 './src' 时，入口 ./src/deep/index.ts 落到 out/deep/index.js。没有它 Bun 会用入口的公共祖先——这里恰是同一 './src'，但多入口散布各目录时 root 给你对该映射的显式控制。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "shell 里 NODE_ENV=production（MODE 在那里未设）。 .env 有 MODE=base，.env.production 有 MODE=prod，.env.production.local 有 MODE=prod-local。bun run 下 process.env.MODE 是：",
    "options": [
      "base——.env 总最后加载，胜过环境专用文件",
      "prod——.env.<NODE_ENV> 压过 .env.<NODE_ENV>.local",
      "prod-local——.env.production.local 是最具体文件，在 .env 文件中以最高优先级加载",
      "undefined——MODE 必须在 shell 导出才可被读"
    ],
    "correctIndex": 2,
    "explanation": "文件从最不具体到最具体加载，后值替换先值，所以 NODE_ENV=production 且 shell 无 MODE 时，.env.production.local 以 'prod-local' 胜出。真实环境里已有任何 MODE 会胜过四个文件，但这里 shell 留空了它。",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "main.ts 在启动时 await Bun.file('./data.txt').text()。你 bun build --compile ./main.ts --outfile app，只把 app 拷到新机器上运行。启动时：",
    "options": [
      "打印 data.txt 的内容——--compile 自动把项目目录每个文件嵌进去",
      "打印空字符串并正常继续，因为缺失 BunFile 的 text() 解析为 '' 而非抛错",
      "构建时失败：--compile 拒绝按磁盘路径读文件的入口",
      "被 await 的 .text() 在启动时拒绝（缺失路径的 ENOENT）——文件从未被嵌入，只有打包代码被嵌入"
    ],
    "correctIndex": 3,
    "explanation": "编译后的可执行文件嵌入 JS bundle（加经模块图导入的资产），不嵌入程序运行时按路径打开的任意文件。只拷二进制到没有 data.txt 的机器，会让那 BunFile 指着不存在的路径，由于 BunFile 创建是惰性的，失败在被 await 的 .text() 读到 ENOENT 时冒出来。预期修法是把资产 import 进 bundle 或随二进制交付该文件。",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "filesystem"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "服务器 websocket 处理函数调 ws.close(1000, 'bye')。浏览器客户端的 close 事件观察到：",
    "options": [
      "码 1000 原因 'bye'——close(code, reason) 正好把那些值递送到对端的 close 事件",
      "码 1006（异常关闭）原因空——自定义码被 Bun 剥掉",
      "没有 close 事件：客户端 socket 保持打开直到自家 idle 超时",
      "码 1000 原因 'bye'，但仅当客户端先发 ping 时"
    ],
    "correctIndex": 0,
    "explanation": "ws.close(code, reason) 发起带给定码和原因的 WebSocket 关闭握手；浏览器对端的 close 事件显出码 1000 与原因 'bye'。无参 close() 把码默认设为 1000、原因空。",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  }
];
