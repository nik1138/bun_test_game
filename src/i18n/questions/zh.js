// Bun questions (zh), from the standalone question bank.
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
  }
];
