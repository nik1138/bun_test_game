// Bun questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "What is Bun, in one sentence?",
    "options": [
      "A browser-only JavaScript framework built on V8",
      "A Node.js plugin that only speeds up npm install",
      "A JavaScript runtime, package manager, bundler, transpiler and test runner built around the JavaScriptCore engine",
      "A CSS preprocessor that compiles stylesheets to JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Bun combines runtime, package management, bundling, transpilation and testing in a single fast binary.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Which JavaScript engine does Bun use under the hood?",
    "options": [
      "V8, the engine used by Chrome and Node.js",
      "JavaScriptCore (JSC), the engine also used by Safari/WebKit",
      "SpiderMonkey, the engine used by Firefox",
      "Hermes, the engine used by React Native"
    ],
    "correctIndex": 1,
    "explanation": "Bun is written in Zig and embeds JavaScriptCore instead of V8, which is one reason its startup and JavaScript performance differ from Node.js.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "What does the Bun global object give you access to?",
    "options": [
      "Only a version string and nothing else",
      "Browser DOM APIs such as document and window",
      "A replacement for every Node.js built-in module",
      "Runtime APIs such as Bun.file, Bun.write, Bun.serve, Bun.spawn, Bun.build and Bun.env"
    ],
    "correctIndex": 3,
    "explanation": "The Bun global namespaces many Bun-specific APIs, from file I/O and HTTP serving to spawning processes and building bundles.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "How do you read the running Bun version from code?",
    "options": [
      "Bun.version",
      "process.bunVersion",
      "import.meta.bun",
      "globalThis.__bun_version__"
    ],
    "correctIndex": 0,
    "explanation": "Bun.version exposes the current Bun release as a string, which is handy for version-gated behaviour and logging.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "What is the relationship between Bun.env and process.env?",
    "options": [
      "Bun.env only contains variables from .env files, process.env never does",
      "Bun.env is read-only and process.env is unrelated",
      "They refer to the same environment variables; Bun.env is an alias view of process.env",
      "Bun.env must be populated manually before use"
    ],
    "correctIndex": 2,
    "explanation": "In Bun, Bun.env and process.env expose the same values, so existing Node-style code reading process.env keeps working.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Which command runs a TypeScript file directly with Bun, without a separate compile step?",
    "options": [
      "bun compile index.ts",
      "bun run index.ts",
      "bun transpile index.ts",
      "bun build --run index.ts"
    ],
    "correctIndex": 1,
    "explanation": "Bun transpiles TypeScript on the fly while running it, so bun run works directly on .ts and .tsx files.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Does Bun type-check your TypeScript when it runs a .ts file?",
    "options": [
      "Yes, bun run fails on any type error like tsc would",
      "Yes, but only for generics, not for plain annotations",
      "Only in production mode with NODE_ENV=production",
      "No. Bun strips types during transpilation but does not type-check; use tsc or bunx tsc --noEmit for checking"
    ],
    "correctIndex": 3,
    "explanation": "Bun's transpiler removes type annotations for speed and performs no type checking, so a separate type check is still needed.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "What happens to a TypeScript interface or type alias at runtime in Bun?",
    "options": [
      "It is erased completely; types exist only at compile time on paper",
      "It becomes a JavaScript class you can instantiate",
      "It is converted into a runtime validation schema",
      "It is kept as a comment in the output"
    ],
    "correctIndex": 0,
    "explanation": "Bun erases interfaces and type aliases during transpilation because they have no runtime representation.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "What does Bun's built-in transpiler do to modern JavaScript syntax such as optional chaining or top-level await?",
    "options": [
      "It rewrites everything to ES5 automatically",
      "It rejects any syntax newer than ES2015",
      "It generally leaves modern syntax as-is for runtimes that support it, rather than down-levelling everything like Babel with presets",
      "It only transpiles TypeScript, never plain JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Bun transpiles TypeScript and JSX, and for JavaScript it keeps modern syntax intact because its target runtimes support it.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "How can you transpile a code string programmatically in Bun?",
    "options": [
      "With Bun.transpile(code) returning a file on disk",
      "With new Bun.Transpiler({ loader: 'ts' }).transformSync(code)",
      "With require('typescript').transpile from the standard library",
      "With Bun.build only; strings cannot be transpiled"
    ],
    "correctIndex": 1,
    "explanation": "The Bun.Transpiler class transforms source strings in memory, for example with loader 'ts' for TypeScript input.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "What does top-level await require in a Bun/Node-style module?",
    "options": [
      "Wrapping the whole file in an async function declaration",
      "Bun.serve must be called first",
      "It is only allowed inside test files",
      "Nothing special in Bun: top-level await works in modules, such as .ts/.mjs files"
    ],
    "correctIndex": 3,
    "explanation": "Bun supports top-level await in ES modules, so top-level statements can await promises directly.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Which command installs all dependencies declared in package.json?",
    "options": [
      "bun install",
      "bun add .",
      "bun run install-deps",
      "bun link all"
    ],
    "correctIndex": 0,
    "explanation": "bun install reads package.json (and workspaces) and installs the declared dependencies into node_modules using the lockfile when present.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "What does `bun add lodash` do that plain `bun install` does not?",
    "options": [
      "It only downloads lodash without touching package.json",
      "It installs lodash globally by default",
      "It installs lodash and adds it to dependencies in package.json",
      "It replaces npm as the script runner for lodash scripts"
    ],
    "correctIndex": 2,
    "explanation": "bun add installs a package and records it in package.json, whereas bun install installs whatever is already declared.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "How do you add a package as a devDependency with Bun?",
    "options": [
      "bun add --global <package>",
      "bun add -d <package> (or --dev)",
      "bun add --production <package>",
      "bun add --save-dev-exact <package>"
    ],
    "correctIndex": 1,
    "explanation": "The -d/--dev flag records the package under devDependencies instead of dependencies.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "What is Bun's lockfile called in current releases?",
    "options": [
      "package-lock.json, shared with npm",
      "yarn.lock, shared with Yarn",
      "bun-modules.json",
      "bun.lock, a text lockfile (earlier versions used the binary bun.lockb)"
    ],
    "correctIndex": 3,
    "explanation": "Recent Bun versions write the human-readable text lockfile bun.lock; older projects may still contain the binary bun.lockb.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Why run `bun install --frozen-lockfile` in CI?",
    "options": [
      "It fails if the lockfile is out of sync with package.json instead of silently updating it",
      "It deletes node_modules before installing for a clean cache",
      "It skips running postinstall scripts entirely",
      "It installs packages in alphabetical order"
    ],
    "correctIndex": 0,
    "explanation": "--frozen-lockfile makes CI installs reproducible and fails loudly when package.json and the lockfile disagree.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Where does Bun cache downloaded packages so later installs are fast?",
    "options": [
      "Only inside each project's node_modules/.cache folder",
      "In the npm cache at ~/.npm/_cacache",
      "In a global cache under ~/.bun/install/cache, hardlinked/copied into node_modules",
      "Nowhere; every install re-downloads everything"
    ],
    "correctIndex": 2,
    "explanation": "Bun stores tarballs in a machine-global cache and links them into projects, which makes reinstalling in a fresh folder very fast.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "What is bunx used for?",
    "options": [
      "Installing Bun itself",
      "Running a package's executable/binary without installing it as a project dependency first (similar to npx)",
      "Bundling a project into one file",
      "Running tests in watch mode"
    ],
    "correctIndex": 1,
    "explanation": "bunx fetches and executes a package binary on demand, for example bunx tsc or bunx create-vite, without adding it to dependencies.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Which two entry points expose Bun's bundler?",
    "options": [
      "Only a webpack plugin",
      "Only the bunx bundler command",
      "Bun.build() in Node.js and tsc in Bun",
      "The bun build CLI and the Bun.build() JavaScript API"
    ],
    "correctIndex": 3,
    "explanation": "You can bundle from the terminal with bun build or from code with await Bun.build({ entrypoints, outdir }).",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "What is the default target for Bun.build when you do not specify one?",
    "options": [
      "browser",
      "bun",
      "node",
      "deno"
    ],
    "correctIndex": 0,
    "explanation": "Bun.build defaults to target 'browser', prioritising the browser export condition; use target 'bun' for Bun runtime code and 'node' for Node.js bundles.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "What does tree shaking in Bun's bundler mean?",
    "options": [
      "The bundle is split into one file per import automatically",
      "Node modules are removed from the output",
      "Unused exports and dead code are dropped from the bundle when they can be proven unused",
      "CSS files are merged into JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Bun performs dead-code elimination and tree shaking by default, so importing one function from a library need not ship the whole library.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "How do you keep a package out of a Bun bundle and import it at runtime instead?",
    "options": [
      "Add it to the devDependencies",
      "List it in the external option, e.g. external: ['lodash']",
      "Pass target: 'external'",
      "Tree shaking removes it automatically"
    ],
    "correctIndex": 1,
    "explanation": "The external option leaves those imports as-is in the output instead of inlining the package code.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "What does the minify option of Bun.build control?",
    "options": [
      "The number of files in node_modules",
      "Whether TypeScript types are checked",
      "HTTP compression of served files",
      "Whitespace, identifier renaming and/or syntax minification of the output"
    ],
    "correctIndex": 3,
    "explanation": "Bun.build({ minify: true }) enables whitespace, identifier and syntax minification to shrink production bundles.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Which loaders does Bun's bundler apply to JSON imports by default?",
    "options": [
      "JSON files are parsed and inlined into the bundle as JavaScript objects",
      "JSON imports fail and must be handled by a plugin",
      "JSON is copied to the output directory unchanged",
      "JSON is converted to a CSS file"
    ],
    "correctIndex": 0,
    "explanation": "Importing a .json file in bundled code inlines its parsed value; .txt files are likewise inlined as strings by default.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "What can a Bun bundler plugin hook into?",
    "options": [
      "Only HTTP requests to the dev server",
      "Only npm install scripts",
      "Module resolution and loading, via build.onResolve and build.onLoad callbacks",
      "CSS.postcss processing exclusively"
    ],
    "correctIndex": 2,
    "explanation": "Plugins registered with Bun.plugin use setup(build) callbacks such as onLoad/onResolve to customise how modules are resolved and loaded, shared between bundler and runtime.",
    "docUrl": "https://bun.sh/docs/bundler/plugins",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "What is the minimal way to start an HTTP server in Bun?",
    "options": [
      "Bun.listen(3000, handler)",
      "Bun.serve({ fetch(req) { return new Response('OK'); } })",
      "require('bun:http').createServer(handler)",
      "new Bun.Server({ port: 3000 })"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve takes a fetch handler receiving a standard Request and returning a Response; it starts listening immediately.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Which port does Bun.serve listen on when no port is configured and no PORT-like env var is set?",
    "options": [
      "8080",
      "80",
      "5000",
      "3000"
    ],
    "correctIndex": 3,
    "explanation": "Bun.serve defaults to port 3000, and respects $PORT/$BUN_PORT/$NODE_PORT style environment variables when present.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "What does passing port: 0 to Bun.serve do?",
    "options": [
      "The OS assigns a random free port, readable afterwards from server.port",
      "It disables networking and only allows unix sockets",
      "It listens on every port from 0 upward",
      "It throws an error because 0 is invalid"
    ],
    "correctIndex": 0,
    "explanation": "port: 0 picks an ephemeral port; server.port and server.url tell you which one was chosen, useful in tests.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "What standard web API object does a Bun.serve fetch handler return?",
    "options": [
      "A Node ServerResponse you call res.end() on",
      "A plain string, which Bun rejects",
      "A Response (or a Promise resolving to one)",
      "Nothing; you must call req.respond()"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve handlers use the Fetch API: receive a Request, return a Response.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "How does a Bun.serve handler turn an HTTP request into a WebSocket connection?",
    "options": [
      "Return new WebSocket(req.url) from fetch",
      "Call server.upgrade(req, { data }) inside fetch, and define a websocket handler object in Bun.serve options",
      "Set the header Upgrade: websocket on any Response",
      "Bun.serve upgrades automatically for every request"
    ],
    "correctIndex": 1,
    "explanation": "server.upgrade(req) performs the handshake; the websocket: { open, message, close } handlers then receive the connection.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What is ws.data in Bun's WebSocket handler?",
    "options": [
      "The last text frame received from the client",
      "A global store shared by all sockets",
      "The client's IP address only",
      "Per-connection data supplied at upgrade time, attached to each socket"
    ],
    "correctIndex": 3,
    "explanation": "Data passed to server.upgrade(req, { data }) is available as ws.data in open/message/close callbacks, e.g. the authenticated user.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "How do you broadcast a message to all sockets subscribed to a topic in Bun?",
    "options": [
      "ws.publish(topic, message) from a socket, or server.publish(topic, message)",
      "Bun.broadcast(topic, message)",
      "globalThis.publishAll(message)",
      "Socket.emit(topic, message) on the client"
    ],
    "correctIndex": 0,
    "explanation": "Subscribing with ws.subscribe(topic) groups sockets; ws.publish/server.publish then sends to subscribers of that topic.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "What does Bun.file(path) return?",
    "options": [
      "The file contents as a string immediately",
      "A Node fs.Stats object",
      "A lazy BunFile/Blob-like handle; nothing is read from disk until you await text()/arrayBuffer()/stream() etc.",
      "A Promise that always rejects until awaited"
    ],
    "correctIndex": 2,
    "explanation": "Bun.file creates a lazy file reference; reading happens when you call .text(), .json(), .arrayBuffer(), .stream() or pass it to a Response/Bun.write.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "What does await Bun.write(destination, data) do?",
    "options": [
      "Only writes to stdout",
      "Writes data (string, Blob, ArrayBuffer, Response, BunFile...) to destination, creating parent directories as needed, and resolves to bytes written",
      "Deletes the destination file after writing",
      "Requires the file to already exist"
    ],
    "correctIndex": 1,
    "explanation": "Bun.write is Bun's high-level write API: it accepts many source types, creates parent folders, and resolves with the number of bytes written.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "How do you check whether a BunFile exists without reading it?",
    "options": [
      "bunFile.exists is a synchronous boolean property",
      "fs.existsSync is required in Bun",
      "Bun.file throws at creation time if the path is missing",
      "await bunFile.exists()"
    ],
    "correctIndex": 3,
    "explanation": "exists() returns a Promise<boolean>; creating the BunFile itself neither reads nor checks the file.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Which BunFile property tells you the MIME/content type guessed from the extension?",
    "options": [
      "file.type",
      "file.mime",
      "file.contentTypeHeader only",
      "file.kind"
    ],
    "correctIndex": 0,
    "explanation": "BunFile.type is the MIME type inferred from the file extension, handy when serving files with a Response.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "How do you open a SQLite database with Bun's built-in client?",
    "options": [
      "import sqlite from 'node:sqlite' via npm better-sqlite3",
      "Bun.openDatabase('app.db')",
      "import { Database } from 'bun:sqlite'; new Database('app.db')",
      "new SQLite.Database(url) from bun:sql"
    ],
    "correctIndex": 2,
    "explanation": "bun:sqlite is built into Bun; constructing Database creates/opens the file (or use ':memory:' for an in-memory database).",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "What do query statements returned by db.query(sql) provide in bun:sqlite?",
    "options": [
      "Only .exec() for raw SQL strings",
      "Reusable prepared statements with .get(), .all() and .run() methods",
      "A full ORM model layer",
      "Streaming cursors only"
    ],
    "correctIndex": 1,
    "explanation": "db.query prepares a statement once; .get returns one row, .all returns all rows, and .run executes inserts/updates/deletes.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "How do you safely pass values into a bun:sqlite query?",
    "options": [
      "Concatenate values into the SQL string",
      "Use template literals evaluated by SQLite itself",
      "Post the values as a JSON body to the database",
      "Use ? placeholders (or named $params) and pass values as arguments"
    ],
    "correctIndex": 3,
    "explanation": "Bound parameters prevent SQL injection and let SQLite reuse the prepared statement plan.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Which .env files does Bun load automatically when you run a script?",
    "options": [
      ".env, .env.local, and .env.<NODE_ENV> such as .env.production when NODE_ENV is set accordingly",
      "Only .env.production",
      "No files; you must call dotenv.config()",
      ".env must be imported with --require dotenv"
    ],
    "correctIndex": 0,
    "explanation": "Bun automatically loads .env files based on NODE_ENV (default development) before your code reads process.env/Bun.env.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "If a variable is set in your shell and also in .env, which value wins in Bun?",
    "options": [
      "The .env file always overrides the shell",
      "Whichever file was modified last",
      "The value already present in the real environment (shell/CI) wins; .env files do not override it",
      "They are concatenated with a comma"
    ],
    "correctIndex": 2,
    "explanation": "Variables already set in the process environment take precedence over .env files, which is important for CI secrets.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "How do you load one specific extra env file with the bun CLI?",
    "options": [
      "bun run --dotenv .env.staging server.ts",
      "bun --env-file=.env.staging run server.ts",
      "import '.env.staging' at the top of the entry file",
      "set NODE_ENV=dotenv-staging"
    ],
    "correctIndex": 1,
    "explanation": "The --env-file flag loads an additional explicit env file for that run.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "How do you run Bun's test runner?",
    "options": [
      "bun run test (unless a script named test is defined)",
      "npx jest is required",
      "bun --test only",
      "bun test"
    ],
    "correctIndex": 3,
    "explanation": "`bun test` discovers and runs test files with Bun's built-in Jest-compatible runner.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Which file patterns does bun test discover by default?",
    "options": [
      "*.test.*, *_test.* and *.spec.* files (js/ts/jsx/tsx/mjs/cjs/mts/cts)",
      "Only files literally named test.js in the root",
      "Only files under a tests/ directory",
      "All .ts files in src/"
    ],
    "correctIndex": 0,
    "explanation": "Bun recursively finds *.test.*, *_test.* and *.spec.* files across supported extensions.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Where do test/expect/describe come from in bun:test?",
    "options": [
      "Only from the 'jest' package",
      "They must be installed from @bun/test",
      "import { test, expect, describe } from 'bun:test' (globals are also available)",
      "Bun.injectGlobals() must be called first"
    ],
    "correctIndex": 2,
    "explanation": "bun:test exports test, expect, describe, hooks and mocks; Bun also provides them as globals in test files by default.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "What is the difference between expect(x).toBe(y) and .toEqual(y)?",
    "options": [
      "toBe only works with numbers, toEqual only with strings",
      "toBe uses Object.is identity/equality for primitives and references; toEqual recursively compares structural equality of objects",
      "toEqual checks reference identity, toBe deep-compares",
      "They are identical in Bun"
    ],
    "correctIndex": 1,
    "explanation": "toBe is strict (Object.is), so two equal-looking but distinct objects fail; toEqual deep-compares object contents.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "What is the default per-test timeout in bun test?",
    "options": [
      "No timeout at all",
      "1000 ms always",
      "30 seconds always",
      "5000 ms (5 seconds), configurable with --timeout or per-test options"
    ],
    "correctIndex": 3,
    "explanation": "Bun marks a test failed if it exceeds the timeout, 5000 ms by default.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "What is bun:ffi for?",
    "options": [
      "Calling functions in native shared libraries (.so/.dylib/.dll) directly from JavaScript without writing a Node-API addon",
      "Compiling JavaScript to a native binary",
      "Mocking foreign network APIs in tests",
      "Connecting to FFI-compliant databases only"
    ],
    "correctIndex": 0,
    "explanation": "bun:ffi loads shared libraries with dlopen and calls their exported C functions through typed signatures.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "What does dlopen from bun:ffi return?",
    "options": [
      "Just a number representing the handle",
      "A Promise that resolves to a WebAssembly module",
      "An object with symbols (the callable functions) and a close method",
      "Nothing; functions become globals"
    ],
    "correctIndex": 2,
    "explanation": "const lib = dlopen(path, { sum: { args: ['i32','i32'], returns: 'i32' } }); then call lib.symbols.sum(1, 2).",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "How mature is Bun's Node.js compatibility overall?",
    "options": [
      "Bun only runs Hello World; Node APIs are unsupported",
      "Broad: most Node built-ins (fs, path, http, events, streams, crypto...) and the npm ecosystem work, with some incomplete edge APIs",
      "100% of every Node version API is implemented identically",
      "Only browser APIs work; node: imports throw"
    ],
    "correctIndex": 1,
    "explanation": "Bun targets Node.js compatibility for the common built-ins and packages, while documenting gaps in less-used APIs.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "What prints when this runs in Bun? console.log(typeof Bun.version)",
    "options": [
      "'undefined'",
      "'number'",
      "'object'",
      "'string' — Bun.version is a string like \"1.x.x\""
    ],
    "correctIndex": 3,
    "explanation": "Bun.version holds the release as a string, so typeof reports 'string'.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Given .env containing `NAME=from-env` and no NAME in the shell, what does `console.log(process.env.NAME)` print under `bun run app.ts`?",
    "options": [
      "from-env",
      "undefined",
      "Bun would crash on missing dotenv",
      "'process.env.NAME' literal text"
    ],
    "correctIndex": 0,
    "explanation": "Bun auto-loads .env before running, so process.env.NAME reads the value.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "What does `db.query('SELECT * FROM users').all()` return in bun:sqlite when the table has 2 rows?",
    "options": [
      "A single row object",
      "A Promise resolving to the rows",
      "An array of 2 row objects",
      "undefined until you call .run()"
    ],
    "correctIndex": 2,
    "explanation": ".all() executes the prepared statement and returns every matching row as plain objects.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "After `db.query('INSERT INTO t VALUES (?)').run(42)`, what does the returned object describe?",
    "options": [
      "The inserted values echoed back as an object",
      "How many rows changed (changes) and the last inserted rowid",
      "Nothing; .run returns void/undefined",
      "A new prepared statement"
    ],
    "correctIndex": 1,
    "explanation": "Statement.run returns metadata such as { changes: 1, lastInsertRowid: ... } for the executed statement.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "What HTTP response does this handler produce for any request? Bun.serve({ fetch() { return Response.json({ ok: true }); } })",
    "options": [
      "500 because fetch must accept req",
      "Plain text 'ok' with status 201",
      "It hangs because Response.json is async-only",
      "200 OK with a JSON body {\"ok\":true} and a JSON content type"
    ],
    "correctIndex": 3,
    "explanation": "Response.json serialises the object, sets application/json content type and defaults to status 200.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "In Bun.serve({ port: 0, fetch(req){...} }), how do you learn the chosen port?",
    "options": [
      "server.port (and server.url) on the object returned by Bun.serve",
      "req.port inside the handler",
      "Bun.env.PORT is auto-set to it",
      "You cannot; 0 stays 0"
    ],
    "correctIndex": 0,
    "explanation": "With port 0 the OS picks a free port, exposed as server.port on the return value of Bun.serve.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Given `server.upgrade(req, { data: { user: 'Ada' } })` succeeded, what is `ws.data.user` in the open/message handlers?",
    "options": [
      "undefined; data is only readable in fetch",
      "The whole Request object",
      "'Ada' — the data attached at upgrade time for that socket",
      "'Ada' only on the very first message"
    ],
    "correctIndex": 2,
    "explanation": "Upgrade data travels with the connection and is exposed to websocket callbacks as ws.data.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "What does `await Bun.file('note.txt').text()` do if note.txt contains `hi`?",
    "options": [
      "Returns the BunFile itself",
      "Resolves to the string \"hi\" read from the file",
      "Throws because Bun.file is synchronous-only",
      "Returns a Uint8Array of the bytes"
    ],
    "correctIndex": 1,
    "explanation": ".text() reads the lazy BunFile asynchronously and decodes it as a UTF-8 string.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "What does `await Bun.write('a/b/c.txt', 'hello')` return?",
    "options": [
      "undefined; Bun.write returns void",
      "'OK' string",
      "It throws because a/b does not exist",
      "The number of bytes written (5), creating folders a/b if needed"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write resolves to the byte count and creates missing parent directories automatically.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Will this test pass in bun:test? expect(2 + 2).toBe(4)",
    "options": [
      "Yes, toBe passes for equal primitives",
      "No, bun:test needs async functions",
      "No, expect must be awaited first",
      "It fails because toBe is Jest-only"
    ],
    "correctIndex": 0,
    "explanation": "2 + 2 evaluates to 4 and Object.is(4, 4) is true, so the test passes.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Will this pass? const a = { x: 1 }; expect(a).toBe({ x: 1 });",
    "options": [
      "Yes, toBe deep-compares objects",
      "Yes, because both objects stringify the same",
      "No — toBe compares by reference (Object.is), and the two object literals are different references",
      "It throws a Bun-specific error"
    ],
    "correctIndex": 2,
    "explanation": "Use toEqual for structural comparison; toBe requires the very same reference.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "What runs successfully under `bun run app.ts`? const n: number = 'oops' as unknown as number; console.log('ran');",
    "options": [
      "It fails with a TypeScript error before running",
      "It prints 'ran' — Bun strips types and does not type-check, despite the unsafe cast",
      "It prints undefined because n is erased",
      "Bun inserts a runtime check and throws"
    ],
    "correctIndex": 1,
    "explanation": "Type annotations and casts are erased; a lying cast is not validated at runtime by bun run.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "What code does `new Bun.Transpiler({loader:'ts'}).transformSync('const x: number = 1;').code` roughly contain?",
    "options": [
      "The original TypeScript unchanged",
      "ES5 code with var and function wrappers",
      "A runtime error string",
      "JavaScript without the `: number` annotation, e.g. `const x = 1;`"
    ],
    "correctIndex": 3,
    "explanation": "The transpiler strips type annotations and returns plain JavaScript code.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "You run `bun add -d vitest` in a project. What changes in package.json?",
    "options": [
      "\"vitest\" appears under devDependencies",
      "\"vitest\" appears under dependencies",
      "Nothing; -d only downloads extra fast",
      "package.json is replaced by bun.lockb"
    ],
    "correctIndex": 0,
    "explanation": "The -d flag records the package as a devDependency while installing it.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "With Bun.build({ entrypoints:['./a.ts'], outdir:'./out', external:['pg'] }), what happens to `import pg from 'pg'` in a.ts in the output bundle?",
    "options": [
      "pg is bundled and tree-shaken",
      "The build fails because pg is not listed as entrypoint",
      "The import stays as an external import resolved at runtime",
      "pg is replaced with an empty stub"
    ],
    "correctIndex": 2,
    "explanation": "external leaves those modules out of the bundle, to be loaded when the bundle runs.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "What does `new Response('hello', { status: 201 })` produce as a Bun.serve reply?",
    "options": [
      "Status 200 because Bun overrides it",
      "Status 201 with body 'hello'",
      "An error: status must be set on the server",
      "Body 'hello' with status 201 only in tests"
    ],
    "correctIndex": 1,
    "explanation": "Response options carry status/headers/body through the Fetch API unchanged.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Given routes: { '/users/:id': req => new Response(req.params.id) }, what body returns for GET /users/42?",
    "options": [
      "':id' literally",
      "undefined (params only work with a router library)",
      "404 because :id routes need Express",
      "'42'"
    ],
    "correctIndex": 3,
    "explanation": "Bun.serve route patterns expose path parameters on req.params.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "In a Bun.serve fetch handler, how do you read a JSON request body?",
    "options": [
      "await req.json()",
      "req.json() synchronously returns the parsed object",
      "Bun.parseBody(req) then req.body",
      "req.body.json() without awaiting"
    ],
    "correctIndex": 0,
    "explanation": "Request bodies are streams; req.json() is async and must be awaited.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "NODE_ENV=production and a .env.production sets MODE=prod while .env sets MODE=dev. Under bun run, what is process.env.MODE?",
    "options": [
      "dev — generic .env always wins",
      "Both values concatenated",
      "prod — the NODE_ENV-specific file wins over the generic .env for that key",
      "undefined unless --env-file is passed"
    ],
    "correctIndex": 2,
    "explanation": "Bun loads .env.<NODE_ENV> in addition to .env, with the specific file taking precedence.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "What does `import.meta.dir` give you in Bun (and modern Node)?",
    "options": [
      "The name of the current working directory always",
      "The absolute directory path of the current module file",
      "A Bun-only object listing loaded modules",
      "The URL of the Bun documentation"
    ],
    "correctIndex": 1,
    "explanation": "import.meta.dir is the directory containing the current module, useful for resolving sibling files.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "What does `new Database(':memory:')` from bun:sqlite create?",
    "options": [
      "A file literally named :memory: in the project root",
      "A database shared by all processes on the machine",
      "An error; a filename is required",
      "A private in-memory database that vanishes when the connection closes"
    ],
    "correctIndex": 3,
    "explanation": "':memory:' is SQLite's special name for a ephemeral in-memory database, common in tests.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "What does db.transaction(fn)() do in bun:sqlite when fn throws?",
    "options": [
      "All writes made inside fn are rolled back and the error propagates",
      "Writes before the throw stay committed",
      "Bun logs and swallows the error",
      "It retries fn automatically 3 times"
    ],
    "correctIndex": 0,
    "explanation": "The transaction helper commits on success and rolls back on exception, giving atomic multi-statement updates.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Given dlopen with returns:'i32', args:['i32','i32'] for `sum`, what does lib.symbols.sum(2, 3) evaluate to for a C sum function?",
    "options": [
      "'5' as a string",
      "A Promise resolving to 5",
      "5, as a JavaScript number",
      "undefined unless awaited"
    ],
    "correctIndex": 2,
    "explanation": "FFI calls are synchronous and convert the C int32 result to a JS number.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Why declare FFIType.cstring for a function returning char* in bun:ffi?",
    "options": [
      "cstring is required for all arguments including numbers",
      "So Bun converts the returned C string pointer into a JavaScript string automatically",
      "It allocates the shared library",
      "Without it the function cannot be called at all"
    ],
    "correctIndex": 1,
    "explanation": "The cstring return type tells Bun to read the null-terminated string at the pointer and hand back a JS string.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "What does new Bun.Glob('*.ts').match('app.ts') return?",
    "options": [
      "'app.ts'",
      "undefined",
      "It throws because match is async-only",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Glob.match tests a single path against the pattern synchronously.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "How do you list files matching '**/*.test.ts' with Bun.Glob?",
    "options": [
      "for await (const path of glob.scan({ cwd: '.' })) ...",
      "glob.scan().then(paths => ...) only",
      "Bun.Glob.list('**/*.test.ts') returns a string",
      "fs.readdir is the only option in Bun"
    ],
    "correctIndex": 0,
    "explanation": "Glob.scan returns an async iterator of matching paths; you consume it with for await...of.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "What does Bun.hash('hello') return?",
    "options": [
      "A hex string like crypto hashes",
      "A Promise<number> you must await",
      "A number (a fast non-cryptographic hash, wyhash by default)",
      "undefined; hashing needs node:crypto"
    ],
    "correctIndex": 2,
    "explanation": "Bun.hash is a synchronous, very fast 32-bit hash for hash maps/caches — not for passwords or security tokens.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "In Bun, what is `typeof Bun` in normal server/browser-target code running under Bun?",
    "options": [
      "'undefined'; Bun global only exists in the CLI",
      "'object' — the Bun global namespace is present",
      "'function' because Bun is callable",
      "It throws a ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "Under the Bun runtime the Bun global object exists; feature-detect with typeof Bun !== 'undefined'.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "What does await $`echo hello`.text() do in Bun shell?",
    "options": [
      "Prints hello and returns the shell process object only",
      "Throws because $ needs a shell plugin",
      "Returns 'hello\\n' with a trailing newline always preserved",
      "Runs echo via Bun's shell and resolves to the trimmed stdout string 'hello'"
    ],
    "correctIndex": 3,
    "explanation": "Bun.$ is a tagged-template shell; .text() collects stdout as a string (trimmed).",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "How do you stop a failing shell command in Bun.$ from throwing?",
    "options": [
      "Chain .nothrow() before awaiting, then inspect exitCode",
      "Wrap in try/catch is the only way",
      "Pass { throws: false } as first argument",
      "Bun.$ never throws on non-zero exit"
    ],
    "correctIndex": 0,
    "explanation": "By default Bun.$ throws on non-zero exit; .nothrow() returns the ShellOutput so you can check result.exitCode.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "How does the main thread send a value to a Bun Worker created with new Worker('./w.ts')?",
    "options": [
      "worker.send(value) is the Bun-only method",
      "Writing to worker.stdin",
      "worker.postMessage(value); the worker listens via self.onmessage",
      "SharedArrayBuffer is required for any message"
    ],
    "correctIndex": 2,
    "explanation": "Workers use the standard postMessage/onmessage messaging cloned between threads.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "What happens when a Bun.serve fetch handler throws an uncaught error and no error handler is set?",
    "options": [
      "The whole Bun process crashes immediately",
      "Bun returns a 500 response for that request and logs the error; the server keeps running",
      "The request hangs until idleTimeout",
      "Bun restarts the worker automatically"
    ],
    "correctIndex": 1,
    "explanation": "Uncaught handler errors become 500 responses (customisable via the error option) rather than killing the server.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "How do you gracefully shut down a Bun.serve server in code?",
    "options": [
      "server.close() like node:http only",
      "process.exit() is the only way",
      "Bun.shutdown(server)",
      "await server.stop()"
    ],
    "correctIndex": 3,
    "explanation": "server.stop() stops accepting and (by default) lets in-flight requests finish; stop(true) force-closes connections.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "In a websocket message handler, how do you reply only to the sender ws?",
    "options": [
      "ws.send(message)",
      "server.publish('*', message)",
      "ws.emit('reply', message)",
      "ws.reply(message) (no such method)"
    ],
    "correctIndex": 0,
    "explanation": "ws.send delivers to that single socket; publish/subscribe broadcasts to topic members.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "What does ws.close() do when called with no arguments in Bun?",
    "options": [
      "Sends the literal text 'close'",
      "Unsubscribes from all topics but keeps the socket open",
      "Closes the connection with the default close code (1000 normal closure)",
      "Throws because a code is required"
    ],
    "correctIndex": 2,
    "explanation": "ws.close() ends the connection gracefully with code 1000 when no code/reason is given.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "What does await Bun.file('data.json').json() return for a file containing {\"a\":1}?",
    "options": [
      "The raw string '{\"a\":1}'",
      "The parsed object { a: 1 }",
      "A BunFile again",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": ".json() reads and JSON-parses the BunFile contents, rejecting if the JSON is invalid.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "You pass Bun.file('./logo.png') directly in new Response(...) from Bun.serve. What content type is sent?",
    "options": [
      "application/octet-stream always",
      "text/html",
      "No content type is set for files",
      "The image/png type inferred from the .png extension (file.type)"
    ],
    "correctIndex": 3,
    "explanation": "BunFile carries its inferred MIME type into Response, so static files are served correctly.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "What does `bun run` do when given a package.json script name instead of a file? Example: bun run dev",
    "options": [
      "It executes the command of the 'dev' script from package.json scripts, like npm run",
      "It bundles the project and serves it",
      "It runs the file dev.js in the root",
      "It fails; bun run only accepts files"
    ],
    "correctIndex": 0,
    "explanation": "bun run <script> mirrors npm run, executing package.json scripts (including lifecycle conveniences).",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "In CI you run `bun install` at the repo root of a monorepo with workspaces. What gets installed?",
    "options": [
      "Only the root package's own dependencies",
      "Nothing until you cd into each workspace",
      "Dependencies for the root and all workspace packages, linked into the shared node_modules layout",
      "Only production dependencies"
    ],
    "correctIndex": 2,
    "explanation": "Bun understands the workspaces field and installs the whole workspace tree in one operation.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "What does Bun.build({ entrypoints:['./index.ts'] }) return if outdir is omitted?",
    "options": [
      "An error: outdir is required",
      "A result whose outputs array holds the bundle(s) in memory as Blobs, without writing files",
      "Files written to ./dist by default",
      "undefined; you must use the CLI"
    ],
    "correctIndex": 1,
    "explanation": "Without outdir nothing hits disk; consume result.outputs (or result.logs on failure) programmatically.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "A .tsx file with JSX runs under bun run. What transforms the JSX?",
    "options": [
      "Nothing; JSX is left for the browser to parse",
      "A separate Babel step Bun spawns automatically",
      "React itself at runtime",
      "Bun's transpiler, using the automatic JSX runtime by default (configurable via tsconfig/jsconfig jsx settings)"
    ],
    "correctIndex": 3,
    "explanation": "Bun transpiles JSX while loading .tsx files, honouring jsx: react-jsx style settings from tsconfig.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Given test('x', () => { expect(mockFn).toHaveBeenCalledTimes(1); }) after calling mockFn() once, with mockFn = mock(() => {}), what happens?",
    "options": [
      "The assertion passes; mock() records calls",
      "It fails because bun:test mocks need Jest",
      "It passes only if mockFn is async",
      "toHaveBeenCalledTimes is not supported in Bun"
    ],
    "correctIndex": 0,
    "explanation": "mock() from bun:test creates a callable mock tracking calls/instances for assertions like toHaveBeenCalledTimes.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "What does adding --watch to `bun test` do?",
    "options": [
      "Runs tests in parallel across cores",
      "Only runs tests changed since the last commit once",
      "Re-runs affected tests whenever watched files change",
      "Enables coverage reporting"
    ],
    "correctIndex": 2,
    "explanation": "--watch keeps the runner alive and re-runs tests on file changes, like bun run --watch.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "In Bun, does `import fs from 'node:fs'` work for typical file operations?",
    "options": [
      "No, node: imports always throw in Bun",
      "Yes — node:fs is implemented in Bun (sync and promises APIs broadly supported)",
      "Only fs.readFileSync works; everything else throws",
      "You must install an npm shim for fs"
    ],
    "correctIndex": 1,
    "explanation": "Bun implements the common Node built-ins including node:fs, so Node-style code usually runs unchanged.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "You replace `ts-node server.ts` in a Node project with Bun. What is the direct equivalent?",
    "options": [
      "bun build server.ts then node dist.js",
      "bunx ts-node server.ts is still required",
      "Compile with tsc first, then bun run the JS",
      "bun run server.ts (or just bun server.ts)"
    ],
    "correctIndex": 3,
    "explanation": "Bun runs TypeScript directly, removing the ts-node/tsx loader step.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "What does `bun build ./cli.ts --compile --outfile mycli` produce?",
    "options": [
      "A standalone native executable containing your entrypoint plus a copy of the Bun runtime",
      "A zip archive of node_modules",
      "A JavaScript bundle requiring Bun installed to run",
      "A Docker image"
    ],
    "correctIndex": 0,
    "explanation": "--compile embeds the runtime so the single binary runs without Bun installed on the target machine.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Code reads process.env.PORT ?? 3000 on a platform that injects PORT=8080. What port does Bun.serve({fetch}) effectively use if you pass no port? ",
    "options": [
      "3000 always, env vars are ignored by Bun.serve",
      "It crashes because PORT is not a number Bun recognises",
      "8080-ish: Bun.serve itself also honours $PORT when port is omitted",
      "0 (random) because PORT wins over defaults weirdly"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve reads $BUN_PORT/$PORT/$NODE_PORT for its default port, matching common PaaS behaviour.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "fetch handler: return new Response(null, { status: 204 }) — what body does the client receive?",
    "options": [
      "The string 'null'",
      "An empty body with status 204 No Content",
      "Bun throws because body cannot be null",
      "204 is converted to 200 by Bun.serve"
    ],
    "correctIndex": 1,
    "explanation": "A null body with 204 is valid Fetch API usage for no-content responses.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "db.query('SELECT ? AS v').get(7) returns which shape?",
    "options": [
      "7 directly, unwrapped",
      "[{ v: 7 }] like .all()",
      "A Promise<{v:7}>",
      "{ v: 7 } — a single row object (or null/undefined-style empty when no row matches)"
    ],
    "correctIndex": 3,
    "explanation": ".get() returns one row object keyed by column names for the first matching row.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "What is Bun.argv[0] under `bun run app.ts hello`?",
    "options": [
      "The Bun executable path/name (argv[0] is the runtime binary, not your script)",
      "'app.ts'",
      "'hello'",
      "'run'"
    ],
    "correctIndex": 0,
    "explanation": "Like Node, argv[0] is the executable; your script path is argv[1] and user args follow.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Why is Bun startup often faster than Node for small scripts?",
    "options": [
      "Bun pre-compiles every script on disk permanently",
      "Bun disables the JIT engine entirely",
      "Native Zig binary with JavaScriptCore, fast transpilation and no separate loader/tooling process for TS",
      "Bun runs scripts in the browser engine"
    ],
    "correctIndex": 2,
    "explanation": "Bun's design — a single native binary, JSC and on-the-fly transpilation — keeps cold-start overhead low.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Which of these is a Bun-specific global API rather than standard web/Node?",
    "options": [
      "fetch()",
      "Bun.password.hash() for password hashing",
      "TextEncoder",
      "setTimeout"
    ],
    "correctIndex": 1,
    "explanation": "Bun.password (bcrypt/argon2 hashing etc.) is a Bun built-in with no direct Node/web standard equivalent.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "What does Bun.main do?",
    "options": [
      "A function to restart the main thread",
      "The main package.json contents",
      "The name of the main branch in git",
      "The resolved path of the entrypoint module currently being executed"
    ],
    "correctIndex": 3,
    "explanation": "Bun.main mirrors import.meta.path for the entry file and is handy for locating assets relative to it.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "How does Bun resolve tsconfig paths aliases like @/* during bun run?",
    "options": [
      "It reads tsconfig.json paths/baseUrl and resolves them at runtime",
      "Aliases fail; you must bundle first",
      "Only webpack aliases are supported",
      "Aliases need a runtime plugin"
    ],
    "correctIndex": 0,
    "explanation": "Bun's module resolution honours tsconfig paths, so @/ imports work without a bundler in typical setups.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Does Bun need a tsconfig.json to run a .ts file?",
    "options": [
      "Yes, bun run errors without tsconfig.json",
      "Only for JSX projects must it exist, strictly enforced",
      "No — a sensible default config is assumed; tsconfig.json is used when present to adjust behaviour",
      "tsconfig.json must be generated by bunx tsc --init first"
    ],
    "correctIndex": 2,
    "explanation": "Bun runs TS with defaults and picks up tsconfig.json opportunistically for paths/JSX options.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "A teammate says 'Bun does TypeScript, so CI no longer needs tsc.' What is the catch?",
    "options": [
      "Bun does check types but only on Tuesdays in CI",
      "Bun strips types without checking them, so type errors will not fail CI unless you still run tsc/bunx tsc --noEmit",
      "tsc is only needed for .tsx, Bun checks .ts",
      "Bun's checker ignores strict mode by default only in CI"
    ],
    "correctIndex": 1,
    "explanation": "Runtime transpilation is not type checking; keep an explicit tsc --noEmit step for guarantees.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "What is an isolatedModules-style transpilation implication for Bun's transpiler?",
    "options": [
      "Bun loads the entire program graph before any file runs",
      "All files share one scope after transpilation",
      "Type-only re-exports become runtime imports for safety",
      "Each file is transpiled independently without whole-program type information, which is why it is fast but cannot do cross-file type removal tricks"
    ],
    "correctIndex": 3,
    "explanation": "Per-file transpilation is the trade-off that makes Bun (and esbuild/SWC) fast: no cross-file analysis.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Which loader names does Bun.Transpiler accept for TypeScript/JSX input?",
    "options": [
      "'ts' for TypeScript and 'tsx' for TypeScript with JSX (also 'js'/'jsx')",
      "Only 'typescript' and 'javascript' long names",
      "'node' and 'browser'",
      "Loader names are file extensions like '.ts' with the dot"
    ],
    "correctIndex": 0,
    "explanation": "Loader selects how to parse the source: ts strips types, tsx also transforms JSX.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "What does `target: 'bun'` change in Bun.build compared to the browser default?",
    "options": [
      "It transpiles to ES5 for old browsers",
      "It forces CommonJS output",
      "Module resolution prefers Bun conditions, Bun globals/bun:* built-ins are kept, and the output is marked for the Bun runtime with a // @bun pragma",
      "It deletes all node_modules code"
    ],
    "correctIndex": 2,
    "explanation": "Target selects export conditions and runtime assumptions; target 'bun' optimises for running under Bun itself.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "What does code splitting (`splitting: true`) enable in Bun.build?",
    "options": [
      "Every import becomes a separate HTTP request by default",
      "Shared code between entrypoints is factored into chunk files loaded on demand",
      "CSS is split per component",
      "Type declarations are generated per chunk"
    ],
    "correctIndex": 1,
    "explanation": "Splitting avoids duplicating shared modules across entrypoint bundles by emitting common chunks.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Which option injects build-time constants such as process.env.NODE_ENV replacements?",
    "options": [
      "envReplace: ['NODE_ENV']",
      "globals: { NODE_ENV: 'production' }",
      "inject: { NODE_ENV: 'production' }",
      "define: { 'process.env.NODE_ENV': '\"production\"' }"
    ],
    "correctIndex": 3,
    "explanation": "define maps identifiers/global paths to code snippets inlined at bundle time, enabling dead-code elimination.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "What sourcemap choices does Bun.build offer?",
    "options": [
      "'none' (default), 'linked', 'external' and 'inline'",
      "Only 'inline'",
      "Only external files named .map.js",
      "None — Bun does not support sourcemaps"
    ],
    "correctIndex": 0,
    "explanation": "sourcemap controls whether/how .map files are emitted next to bundles for debugging.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "How do you make Bun's bundler inline a .txt import as a string?",
    "options": [
      "Importing .txt always errors without a plugin",
      "Use target:'bun' to enable text imports",
      "It does so by default with the text loader; or configure loader: { '.txt': 'text' }",
      "Rename the file to .json first"
    ],
    "correctIndex": 2,
    "explanation": "Text files are inlined as strings by the default text loader in bundled code.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "What does the naming/publicPath pair of Bun.build options control?",
    "options": [
      "HTTP route names in Bun.serve",
      "Output file names (tokens like [name]-[hash].[ext]) and the URL prefix prepended to asset/chunk references",
      "npm package naming in bun.lock",
      "Test file naming patterns"
    ],
    "correctIndex": 1,
    "explanation": "naming templates generated file names; publicPath prefixes references to assets/chunks, e.g. pointing at a CDN.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "What is the default hostname Bun.serve binds to?",
    "options": [
      "127.0.0.1 only",
      "localhost resolved via DNS each start",
      "The machine hostname from os.hostname()",
      "0.0.0.0 (all IPv4 interfaces), unless hostname is set"
    ],
    "correctIndex": 3,
    "explanation": "By default Bun.serve listens on 0.0.0.0; set hostname: '127.0.0.1' to restrict to loopback.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "What does the idleTimeout option of Bun.serve control?",
    "options": [
      "Seconds a connection may idle (no data sent/received) before Bun closes it; default 10, 0 disables",
      "How long fetch handlers may run in total, hard cap",
      "TCP keep-alive for outgoing fetch() calls only",
      "The WebSocket ping interval exclusively"
    ],
    "correctIndex": 0,
    "explanation": "idleTimeout guards against hung/slow clients; long-lived streams usually need it raised or disabled per request.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "How can a Bun.serve handler serve a static file efficiently?",
    "options": [
      "Read the file as text and wrap in Response manually (must)",
      "Use express.static middleware only",
      "Return Bun.file(path) as the Response body; Bun sets content type/length and can sendfile",
      "Redirect to a node:http server for static files"
    ],
    "correctIndex": 2,
    "explanation": "Returning a BunFile lets Bun stream/send the file with correct headers without loading it as a string.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "What does server.url give you after Bun.serve starts?",
    "options": [
      "The URL of the last request received",
      "A URL object for the server's base address, e.g. http://localhost:3000/",
      "A string you must pass to fetch() as the only valid argument",
      "undefined unless port was explicit"
    ],
    "correctIndex": 1,
    "explanation": "server.url reflects the actual bound protocol/host/port, including the random port chosen with port: 0.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "In Bun.serve's routes object, how are per-method handlers expressed?",
    "options": [
      "routes: { 'GET /api/posts': handler } strings only",
      "You must use a separate if (req.method) chain; routes cannot vary by method",
      "Method routes require the routes option to be an array",
      "routes: { '/api/posts': { GET: handler, POST: handler } }"
    ],
    "correctIndex": 3,
    "explanation": "The routes map supports both plain handlers and per-HTTP-method handler objects.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "What does a wildcard route like '/api/*' in Bun.serve routes do?",
    "options": [
      "Matches any path under /api/ that earlier, more specific routes did not claim",
      "Matches only the literal path '/api/*'",
      "Throws at startup; wildcards need a router library",
      "Matches every URL including other prefixes"
    ],
    "correctIndex": 0,
    "explanation": "Wildcard patterns provide a catch-all fallback within their prefix after specific routes are tried.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "How do you set a custom error response for thrown errors in Bun.serve?",
    "options": [
      "Wrap every handler in try/catch — there is no option",
      "Set process.on('uncaughtException') only",
      "Pass an error(error) handler in Bun.serve options returning a Response",
      "Errors cannot be customised; Bun always sends its default page"
    ],
    "correctIndex": 2,
    "explanation": "The error option centralises error responses, e.g. logging and returning JSON 500s.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "What happens if server.upgrade(req) is called on a non-WebSocket HTTP request?",
    "options": [
      "It throws synchronously always",
      "It returns false and the connection is not upgraded; your handler should fall through to a normal Response",
      "It upgrades anyway with an empty socket",
      "Bun crashes the worker"
    ],
    "correctIndex": 1,
    "explanation": "upgrade() reports success/failure with its boolean return; check it before assuming a socket exists.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "What does ws.subscribe(topic) do?",
    "options": [
      "Subscribes the server to a network feed",
      "Registers a topic with the OS",
      "Throws unless called inside open only",
      "Adds this socket to a topic group so publish calls for that topic reach it"
    ],
    "correctIndex": 3,
    "explanation": "Topic subscriptions are the pub/sub grouping mechanism for Bun WebSocket broadcast.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "What kinds of payloads can ws.send accept in Bun?",
    "options": [
      "Strings, Buffers/TypedArrays, ArrayBuffers and Blobs",
      "Only JSON objects, auto-stringified",
      "Only strings; binary needs a second API",
      "Functions that stream chunks"
    ],
    "correctIndex": 0,
    "explanation": "ws.send accepts text or binary data types; objects must be serialised by you (e.g. JSON.stringify).",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "How does Bun.write compare to node:fs writeFile for typical app code?",
    "options": [
      "Identical signature-for-signature in all cases",
      "Bun.write cannot write strings",
      "Higher-level: accepts Blob/Response/BunFile sources, creates parent dirs, returns bytes written",
      "node:fs does not exist in Bun, so Bun.write is the only option"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write is the ergonomic Bun-native writer; node:fs remains available for compatibility code.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "What underlying web standard does BunFile build on?",
    "options": [
      "Node's fs.ReadStream only",
      "The Blob API — BunFile extends/uses Blob semantics, hence .text()/.arrayBuffer()/.stream()/.type/.size",
      "The File System Access API from browsers only",
      "JSON-only storage"
    ],
    "correctIndex": 1,
    "explanation": "BunFile is a Blob backed by a file path, which is why it plugs into Response and fetch bodies.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "What does BunFile.size report?",
    "options": [
      "The length of the path string",
      "The number of lines in the file",
      "undefined until the file is read",
      "The file's size in bytes (from stat, without reading contents)"
    ],
    "correctIndex": 3,
    "explanation": "size is metadata from the filesystem, available without loading content.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "What does db.query(sql).all() do about SQL injection when sql contains '?' placeholders?",
    "options": [
      "Values passed to .all(...) are bound as parameters, never interpolated into the SQL text",
      "Values are string-concatenated then quoted by Bun",
      "Placeholders are rewritten to string literals before parsing",
      "'.all' runs through a sanitiser that escapes quotes"
    ],
    "correctIndex": 0,
    "explanation": "Prepared statements with bound parameters are the injection-safe pattern in bun:sqlite.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "What does the `readonly` option of new Database do?",
    "options": [
      "Makes the in-memory cache read-only",
      "Disables WAL mode",
      "Opens the database read-only; writes will throw",
      "Creates the file if missing then locks it"
    ],
    "correctIndex": 2,
    "explanation": "readonly: true is useful for replicas/tools that must never mutate the DB file.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "How do you run multi-statement schema setup in bun:sqlite?",
    "options": [
      "db.query(...).all() runs DDL implicitly",
      "db.exec('CREATE TABLE ...; CREATE INDEX ...') (or db.run for single statements)",
      "await db.migrate()` is built in",
      "Only one statement per Database is allowed ever"
    ],
    "correctIndex": 1,
    "explanation": "exec runs possibly multi-statement SQL, handy for migrations/schema bootstrap.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Why avoid committing .env files with secrets to git?",
    "options": [
      "Bun refuses to run if .env is committed",
      ".env files override CI secrets, making repos safer",
      "Git encrypts .env by default only with Bun",
      "Secrets would leak to anyone with repo access; Bun loads .env automatically so it is easy to accidentally ship them"
    ],
    "correctIndex": 3,
    "explanation": "Commit .env.example templates with placeholders and keep real .env (and secrets) out of version control.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "What is preloaded before user code when Bun runs, besides .env?",
    "options": [
      "Optionally, scripts passed via --preload/-r from CLI or bunfig.toml preload field",
      "The entire node_modules tree",
      "A dotenv package automatically",
      "Nothing ever; preload is a Jest feature"
    ],
    "correctIndex": 0,
    "explanation": "--preload/setup files (also configured in bunfig.toml) run before the entrypoint, commonly for test setup or env tweaks.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "What does `bun install --production` do?",
    "options": [
      "Forces production NODE_ENV in .env files",
      "Installs packages from the production registry mirror",
      "Installs only dependencies (omits devDependencies) — typical for production deploys",
      "Fails if devDependencies exist in package.json"
    ],
    "correctIndex": 2,
    "explanation": "--production prunes dev-only packages from the install, slimming CI/production images.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Why does Bun refuse/fail on a mismatched lockfile with --frozen-lockfile in CI?",
    "options": [
      "Because updating lockfiles in CI is physically impossible",
      "To guarantee the installed tree exactly matches the committed lockfile instead of drifting",
      "Frozen mode disables the cache",
      "It is a safety feature against malicious registries only"
    ],
    "correctIndex": 1,
    "explanation": "Reproducible installs catch package.json/lockfile drift early in pipelines.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "How do you install a package globally with Bun's package manager?",
    "options": [
      "bun install --global-all",
      "npm i -g is the only supported way",
      "bun link <package> installs globally",
      "bun add -g <package> (executable lands in Bun's global bin folder)"
    ],
    "correctIndex": 3,
    "explanation": "-g installs into Bun's global install location, making its binaries available on PATH.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "What does `bun update` do?",
    "options": [
      "Updates dependencies within the ranges in package.json and rewrites the lockfile",
      "Rewrites all version ranges in package.json to latest",
      "Only updates Bun itself",
      "Deletes node_modules and refuses to reinstall"
    ],
    "correctIndex": 0,
    "explanation": "bun update refreshes installed versions according to semver ranges and updates the lockfile accordingly.",
    "docUrl": "https://bun.sh/docs/pm/cli/update",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Which lifecycle hook runs once before all tests in a file in bun:test?",
    "options": [
      "beforeEach",
      "setupSuite",
      "beforeAll",
      "preTest"
    ],
    "correctIndex": 2,
    "explanation": "beforeAll runs once for the block; beforeEach/afterEach wrap each test, afterAll runs at the end.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "How do you assert an async function rejects in bun:test?",
    "options": [
      "expect(promise).fails instead of await",
      "await expect(promise).rejects.toThrow('...')",
      "try/catch is the only supported pattern (no matcher)",
      ".rejects.toBeRejected() is the Bun-only matcher"
    ],
    "correctIndex": 1,
    "explanation": "Jest-style .rejects/.resolves modifiers work with awaited promises/expectations.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "What does test.concurrent do in bun:test?",
    "options": [
      "Runs the whole file in a separate process",
      "Asserts the test is synchronous",
      "Skips the test on CI",
      "Marks the test to run concurrently with other concurrent tests in the same file"
    ],
    "correctIndex": 3,
    "explanation": "By default tests in a file run sequentially; test.concurrent opts independent async tests into parallel execution.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "What does spyOn(obj, 'method') from bun:test give you?",
    "options": [
      "A mock wrapping obj.method that records calls while calling through by default",
      "A replacement that is a no-op stub always",
      "A snapshot of the object shape",
      "Only available via Jest globals"
    ],
    "correctIndex": 0,
    "explanation": "spyOn wraps the method, records calls, and calls through unless you mockImplementation a replacement.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "How are snapshots updated in bun:test?",
    "options": [
      "Delete the __snapshots__ folder manually every time (no flag exists)",
      "Snapshots auto-update on every run",
      "Run bun test --update-snapshots (alias -u) to rewrite stored snapshots",
      "Set UPDATE_SNAPS=1 only"
    ],
    "correctIndex": 2,
    "explanation": "The -u/--update-snapshots flag regenerates snapshot files so reviewed changes become the new baseline.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "What does passing FFIType.fun do in a bun:ffi signature?",
    "options": [
      "Marks the function as deprecated",
      "Declares a function-pointer (callback) argument or return, e.g. for C callbacks taking JS functions",
      "Converts the symbol name to lowercase",
      "It is shorthand for 'function'-typed strings only"
    ],
    "correctIndex": 1,
    "explanation": "callback/FFIType.fun lets JS functions be invoked from native code during a call.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "How do you read/write raw memory around an FFI pointer in Bun?",
    "options": [
      "Only via calling more C functions; JS cannot touch pointers",
      "new SharedArrayBuffer automatically wraps every pointer",
      "Debug builds only",
      "Helpers like ptr(), toArrayBuffer(ptr, byteOffset, length) and C-string reading via FFIType.cstring"
    ],
    "correctIndex": 3,
    "explanation": "bun:ffi exposes pointer utilities, but prefer typed signatures (i32/f64/cstring/ptr) over manual memory poking.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "When should you prefer bun:ffi over writing a Node-API native addon?",
    "options": [
      "For quick/safe-enough calls into existing C libraries without compiling an addon or dealing with .node builds per platform ABI",
      "Always, even for complex stateful C++ objects",
      "FFI replaces new WebAssembly modules in all cases",
      "Native addons cannot be loaded by Bun at all"
    ],
    "correctIndex": 0,
    "explanation": "dlopen+typed signatures is the lightweight path for C libraries; complex object lifecycles may still need a real addon.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Bun reports compatibility with Node mainly via which mechanism for native addons?",
    "options": [
      "Bun runs V8 to host Node addons",
      "Addons must be transpiled to pure JS",
      "Node-API (N-API) support, so many prebuilt .node addons load in Bun",
      "Native addons are blocked entirely"
    ],
    "correctIndex": 2,
    "explanation": "Bun implements Node-API so ABI-stable prebuilds often work without recompilation.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "What is a known class of Node APIs that are incomplete or partial in Bun?",
    "options": [
      "fs.readFile and path.join are unsupported",
      "Less-common corners such as parts of node:http2, some inspector/worker_threads details and rarely used built-ins",
      "All node: APIs are missing",
      "Only crypto is partial; everything else is 100%"
    ],
    "correctIndex": 1,
    "explanation": "Bun documents compatibility gaps in niche APIs while covering the commonly used surface well.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "A Node app uses express. What is the usual Bun migration path for the server?",
    "options": [
      "Express cannot run on Bun under any circumstances",
      "Replace express with Bun.serve is mandatory before anything runs",
      "Use bun:ffi to bridge express",
      "Keep express (node:http works under Bun) or rewrite handlers as Bun.serve fetch handlers for native performance"
    ],
    "correctIndex": 3,
    "explanation": "Express generally runs on Bun via node:http compatibility; adopting Bun.serve is an optimisation, not a prerequisite.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Which Node flags/concerns have direct Bun equivalents during migration?",
    "options": [
      "--watch (nodemon replacement), --env-file, bunfig.toml for config, and bun test for Jest-style suites",
      "None; migration requires rewriting all tooling",
      "You must keep nodemon and ts-node exactly as-is",
      "Bun deliberately removes watch mode"
    ],
    "correctIndex": 0,
    "explanation": "Bun bakes in watch mode, env loading and test running to cut separate dev tools.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "What is the official Docker image family for Bun apps?",
    "options": [
      "node:alpine with Bun copied manually is the only way",
      "bun/formal images from Docker Inc. directly",
      "oven/bun images (e.g. oven/bun:1) based on Debian/Alpine variants",
      "There is no official Bun image"
    ],
    "correctIndex": 2,
    "explanation": "oven/bun is the published image for running Bun in containers, mirroring oven-sh tooling.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "On a PaaS that injects $PORT, what should server code avoid with Bun.serve?",
    "options": [
      "Reading process.env.PORT at all",
      "Hard-coding port: 3000 unconditionally; omit port or read $PORT so the platform-assigned port is used",
      "Using Bun.serve at all on PaaS",
      "Binding hostname 127.0.0.1 only"
    ],
    "correctIndex": 1,
    "explanation": "PaaS routing expects your app on the injected $PORT; Bun.serve already defaults from $PORT when port is omitted.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "What prints? console.log(Bun.env === process.env)",
    "options": [
      "false — they are separate copies",
      "false — Bun.env is undefined",
      "It throws because both cannot be read",
      "true — Bun.env and process.env expose the same variables object in Bun"
    ],
    "correctIndex": 3,
    "explanation": "They alias the same environment, so identity comparison holds.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Bun runs this .ts file without error, then tsc --noEmit complains. Why the difference? const x: string = 42; console.log(x);",
    "options": [
      "Bun only strips types; tsc actually checks them and flags number-not-assignable-to-string",
      "Bun caches the file forever",
      "tsc and Bun disagree because Bun transpiles to JS with strings",
      "Bun auto-fixes the literal to '42' at runtime"
    ],
    "correctIndex": 0,
    "explanation": "Transpilation is not type checking — bun run executes, tsc validates.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "What does loader:'tsx' change vs loader:'ts' in Bun.Transpiler?",
    "options": [
      "ts actually enables JSX and tsx disables it",
      "loader only affects .tsx file extensions on disk",
      "tsx also transforms JSX syntax; ts treats '<' generically and does not expect JSX",
      "tsx type-checks, ts does not"
    ],
    "correctIndex": 2,
    "explanation": "Choose tsx when the source contains JSX so elements are converted to runtime calls.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Bun.build({entrypoints:['./index.ts'], outdir:'./out', minify:true}) — what is true of out/index.js?",
    "options": [
      "It only contains index.ts unmodified",
      "It is a minified bundle (shortened identifiers/whitespace), still runnable by Bun or browsers per target",
      "It is encrypted",
      "It requires --compile to execute"
    ],
    "correctIndex": 1,
    "explanation": "minify shrinks output while preserving semantics.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "result = await Bun.build({entrypoints:['./missing.ts']}) — what happens?",
    "options": [
      "It silently writes an empty bundle",
      "It downloads missing.ts",
      "Bun creates a stub entrypoint automatically",
      "Bun.build rejects/returns failure logs (result.success false with messages) instead of writing output"
    ],
    "correctIndex": 3,
    "explanation": "Build failures surface as logs/errors with file/line info; check result.success/logs.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Handler: fetch(req){ return new Response(req.method); } — GET /anything returns body:",
    "options": [
      "'GET'",
      "undefined",
      "404 because routes are required",
      "The string 'fetch'"
    ],
    "correctIndex": 0,
    "explanation": "req.method is the HTTP method; any route reaches this fallback fetch handler.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "routes {'/users/:id': req=>new Response(req.params.id)} and request /users/abc/posts — what matches?",
    "options": [
      "Params.id becomes 'abc/posts'",
      "/users/:id matches prefix and ignores the rest",
      "No match for that pattern (extra segment), so fallback fetch or 404 handling applies",
      "It throws a routing error at startup"
    ],
    "correctIndex": 2,
    "explanation": "Pattern /users/:id has exactly two segments; longer paths need a wildcard or different pattern.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "async fetch(req){ const body = await req.json(); return Response.json(body); } with POST {\"n\":5} returns:",
    "options": [
      "The raw Request stream",
      "200 JSON {\"n\":5} echoing the parsed body",
      "req.json() result unstringified as text",
      "An error because Response.json needs a status"
    ],
    "correctIndex": 1,
    "explanation": "await parses the stream; Response.json serialises it back.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "open(ws){ ws.subscribe('room'); ws.send('hi'); } message(ws,msg){ ws.publish('room', msg); } — who receives published messages?",
    "options": [
      "Only the sender",
      "Nobody; publish needs server.publish",
      "Subscribers of every topic",
      "All sockets subscribed to 'room', including this one if publishToSelf behaviour applies as documented for ws.publish (sender included when subscribed)"
    ],
    "correctIndex": 3,
    "explanation": "Topic publish fan-out reaches subscribed sockets; ws.publish is documented to also send to self if subscribed (publishToSelf default true).",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "server.upgrade(req) returns false. What should fetch do next?",
    "options": [
      "Return a normal Response (e.g. 400/426-style) instead of assuming a socket",
      "Call ws.send anyway",
      "Throw intentionally to crash the handler",
      "Retry upgrade in a loop"
    ],
    "correctIndex": 0,
    "explanation": "false means not a valid upgrade request (wrong headers), so respond over HTTP normally.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "await Bun.write('out.txt', Bun.file('in.txt')) does what?",
    "options": [
      "Writes the literal path string 'in.txt'",
      "Deletes in.txt after copying",
      "Copies in.txt contents to out.txt without loading as string in user code",
      "Throws; BunFile cannot be a source"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write accepts a BunFile source and streams/copies it to the destination.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "const f = Bun.file('nope.txt'); console.log(typeof f.text) — what prints, and when does missing-file error appear?",
    "options": [
      "Creating BunFile throws immediately so nothing prints",
      "'function' — creating BunFile is lazy; reading via .text() is what fails ENOENT",
      "'undefined' until file exists",
      "It prints 'object' and reading returns 'nope.txt' contents from cache"
    ],
    "correctIndex": 1,
    "explanation": "BunFile defers I/O; errors surface on awaited reads, not construction.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "db.query('SELECT 1 AS one').get() returns:",
    "options": [
      "1 (bare number)",
      "[{ one: 1 }]",
      "undefined",
      "{ one: 1 }"
    ],
    "correctIndex": 3,
    "explanation": ".get() returns a single row object keyed by alias.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "db.query('INSERT INTO t(name) VALUES (?)').run('Ada') then lastInsertRowid — what is it after first insert into empty autoincrement table?",
    "options": [
      "Typically 1 (first rowid), exposed on the run result",
      "'Ada'",
      "undefined always",
      "A new UUID string"
    ],
    "correctIndex": 0,
    "explanation": "SQLite rowids start at 1 for the first row; .run exposes lastInsertRowid.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Unsafe pattern: db.query(`SELECT * FROM u WHERE id=${id}`).all() with id='1 OR 1=1' — outcome?",
    "options": [
      "Bun sanitises template literals automatically",
      "SQLite rejects numbers in LIMIT-style slots",
      "The injected SQL runs and can return all rows — classic SQL injection; use ? placeholders",
      "Nothing; .all throws on interpolation"
    ],
    "correctIndex": 2,
    "explanation": "String-built SQL is injectable; bound parameters via ? are the safe API.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Shell: API_URL=https://shell.example bun run app.ts ; .env has API_URL=https://env.example. process.env.API_URL is:",
    "options": [
      "https://env.example — .env wins",
      "https://shell.example — existing environment wins over .env",
      "Both concatenated with a comma",
      "undefined because duplicates are dropped"
    ],
    "correctIndex": 1,
    "explanation": "Real environment variables take precedence over .env file values.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Bun.env.MISSING ?? 'fallback' evaluates to:",
    "options": [
      "undefined (?? on missing key throws)",
      "It throws ReferenceError",
      "'undefined' string",
      "'fallback'"
    ],
    "correctIndex": 3,
    "explanation": "Missing env keys read as undefined, so nullish coalescing supplies the fallback.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Fresh clone has package.json + bun.lock but no node_modules. Command to install exactly per lockfile:",
    "options": [
      "bun install --frozen-lockfile (or plain bun install honours the lockfile)",
      "bun add . --frozen",
      "npm install --ignore-scripts only",
      "bun update --lockfile-only"
    ],
    "correctIndex": 0,
    "explanation": "Frozen lockfile mode installs the committed tree and fails on drift — ideal for CI.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "bun add react@18 — what gets recorded and installed?",
    "options": [
      "Latest react 19 ignoring the @18 spec",
      "react only in node_modules, package.json untouched",
      "react@^18 (range) in dependencies, version 18.x installed per lockfile",
      "A git dependency URL"
    ],
    "correctIndex": 2,
    "explanation": "Version specifiers in bun add are respected and written to package.json.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "A plugin setup(build){ build.onLoad({filter:/\\.md$/}, async args => ({ contents: ..., loader:'text' })) } — effect?",
    "options": [
      "It registers an HTTP route for .md files",
      "Loading .md imports runs the callback and uses its returned contents/loader instead of default handling",
      "It installs markdown packages automatically",
      "Plugins only run under bun test"
    ],
    "correctIndex": 1,
    "explanation": "onLoad/onResolve hooks intercept module loading in bundler (and runtime plugin system) to customise contents.",
    "docUrl": "https://bun.sh/docs/bundler/plugins",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Bun.serve({port:3000, fetch(){return new Response('x')}}) run twice same machine — second instance?",
    "options": [
      "It silently picks 3001",
      "Both share the port via SO_REUSEPORT automatically for HTTP",
      "Kernel routes randomly between them",
      "Second bind fails with EADDRINUSE-style error because port 3000 is taken"
    ],
    "correctIndex": 3,
    "explanation": "Two servers cannot bind the same port (absent reuseport); expect an address-in-use error.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "idleTimeout: 0 in Bun.serve means:",
    "options": [
      "Idle connections are never timed out by Bun (disabled)",
      "Connections time out instantly",
      "Handlers may run at most 0 seconds",
      "WebSockets are disabled"
    ],
    "correctIndex": 0,
    "explanation": "0 disables the idle timeout entirely — use carefully for SSE/long-lived streams.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "What does `Bun.sleep(100)` return/wait behaviour?",
    "options": [
      "It blocks the thread synchronously for 100ms",
      "Returns milliseconds slept as a number immediately",
      "A Promise resolving after ~100ms (setTimeout-based helper)",
      "undefined; use setTimeout only"
    ],
    "correctIndex": 2,
    "explanation": "Bun.sleep is an async convenience returning a promise; awaiting yields the event loop.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "expect(async () => { throw new Error('boom'); }).toThrow() pattern — correct Bun/Jest style is?",
    "options": [
      "expect(fn).toThrow() catches async rejections automatically",
      "await expect(promise).rejects.toThrow('boom') — or expect(fn).toThrow only for sync throws",
      ".rejects works without awaiting in any context",
      "Bun requires done callbacks for async errors"
    ],
    "correctIndex": 1,
    "explanation": "Async failures need .rejects (awaited); sync .toThrow does not observe a rejected promise.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "beforeEach(() => { counter = 0; }) with test1 setting counter=5 — test2 sees counter:",
    "options": [
      "5 — state leaks across tests always",
      "undefined because hooks do not run in Bun",
      "It throws because reassigning outer let is banned",
      "0 — beforeEach resets state before each test"
    ],
    "correctIndex": 3,
    "explanation": "Hooks run around each test, isolating arranged state.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "const fn = mock(() => 7); fn(); fn(); expect(fn).toHaveBeenCalledTimes(2) — result?",
    "options": [
      "Pass — 2 calls recorded; and fn() returns 7",
      "Fail — mock only records 1 call max",
      "Fail — bun:test has no call-count matcher",
      "Passes only if fn is async"
    ],
    "correctIndex": 0,
    "explanation": "mock() implementation runs and call metadata accumulates for assertions.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "A test file math.test.ts with a failing expect makes `bun test` exit code:",
    "options": [
      "0 always unless --bail",
      "Exit code equals number of passed tests",
      "Non-zero (failure), suitable for CI gating",
      "Bun prints failure but exits 0"
    ],
    "correctIndex": 2,
    "explanation": "Test failures produce a non-zero process exit so CI fails.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "dlopen('./libm.so', { sqrt: { args:['f64'], returns:'f64' } }) then lib.symbols.sqrt(9) for C sqrt:",
    "options": [
      "'3' string",
      "3 (a JS number), assuming the library/symbol exists",
      "A Promise<number>",
      "undefined because FFI is async loading"
    ],
    "correctIndex": 1,
    "explanation": "Typed FFI calls are synchronous with JS number conversion for f64.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Why pass args:['ptr'] / returns:'ptr' for opaque C handles?",
    "options": [
      "ptr means the value is a string",
      "ptr arguments are copied into JS heap objects",
      "ptr is only for callbacks",
      "To pass/return raw pointers as JS numbers (addresses) without Bun dereferencing them"
    ],
    "correctIndex": 3,
    "explanation": "Opaque handles travel as addresses; typed numeric/string signatures handle dereferencing where declared.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Code: import { join } from 'node:path'; join('a','b') under Bun gives:",
    "options": [
      "'a/b' on POSIX (platform separator rules like Node)",
      "It throws — node:path is unimplemented",
      "'a\\\\b' always, Windows-style",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "node:path is implemented following platform conventions as in Node.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Project currently: nodemon --exec ts-node src/index.ts. Bun-native replacement loop is:",
    "options": [
      "bun build --watch must be combined with node",
      "Keep nodemon; Bun has no watch mode",
      "bun --watch src/index.ts (Bun runs TS and watches)",
      "bun run --hot src/index.ts compiles TS each reload obligatorily"
    ],
    "correctIndex": 2,
    "explanation": "bun --watch re-runs on changes; --hot is the dev-server/HMR flavour for Bun.serve/fullstack apps.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Dockerfile: FROM oven/bun:1 / WORKDIR /app / COPY . . / RUN bun install --production / CMD ['bun','run','index.ts'] — purpose of --production?",
    "options": [
      "Run in production NODE_ENV automatically",
      "Omit devDependencies from the image install",
      "Skip lockfile verification",
      "Only install packages whose names contain prod"
    ],
    "correctIndex": 1,
    "explanation": "Production installs prune dev tooling/deps from deployment artifacts.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "bun build --compile --target=bun vs plain bun build — runtime requirement of output?",
    "options": [
      "Plain bundle is also standalone native",
      "Compiled output is browser-only",
      "Both require node_modules at runtime",
      "Compiled binary runs standalone without Bun installed; plain bundle still needs a JS runtime (Bun/browser/node per target)"
    ],
    "correctIndex": 3,
    "explanation": "--compile embeds Bun runtime + entrypoint in one executable.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "new Bun.Glob('src/**/*.ts').scan({cwd:'.'}) yielded paths include separators — pattern '**/' means:",
    "options": [
      "Matches files in nested directories at any depth (including direct children in Bun glob semantics for **/)",
      "Only literal folder named **",
      "Exactly two directory levels only",
      "Matches hidden files exclusively"
    ],
    "correctIndex": 0,
    "explanation": "** crosses directory boundaries in glob patterns.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Two calls Bun.hash('same-input') in one process return:",
    "options": [
      "Different random numbers each call",
      "A Promise each time",
      "The same number — hashing is deterministic for the same algorithm/input",
      "Objects that must be compared by reference"
    ],
    "correctIndex": 2,
    "explanation": "Hash functions are pure/deterministic; randomness would defeat cache keys.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Worker posts {n:5}; main self.onmessage handler reads e.data.n — value?",
    "options": [
      "undefined; postMessage sends only strings",
      "5 — structured-cloneable payloads arrive intact",
      "The Worker object itself",
      "It throws because objects need JSON.stringify"
    ],
    "correctIndex": 1,
    "explanation": "postMessage uses structured clone for objects, unlike WebSocket send.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "new Response(Bun.file('big.bin')).body is:",
    "options": [
      "A string of entire file always loaded in handler",
      "undefined; Responses cannot stream files",
      "A BunFile again",
      "A ReadableStream of the file contents (or null depending on body semantics for empty) usable/consumable by fetch machinery"
    ],
    "correctIndex": 3,
    "explanation": "Response bodies are web streams; Bun can stream files without manual chunking in user code.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "const out = await $`git rev-parse --abbrev-ref HEAD`.text(); then out is:",
    "options": [
      "Current branch name string (trimmed), shell throwing on non-zero exit by default",
      "Exit code number",
      "A stream of stdout chunks",
      "undefined — use Bun.spawn only"
    ],
    "correctIndex": 0,
    "explanation": "Tagged-template shell helpers return collected output in the requested form.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Bun.spawn(['echo','hi']) default stdout behaviour vs Bun.$?",
    "options": [
      "spawn always prints to terminal like $",
      "Both are identical APIs",
      "spawn returns a process handle; stdio defaults matter — stdout is piped only when configured (['pipe','inherit','ignore'])",
      "spawn returns the text string directly"
    ],
    "correctIndex": 2,
    "explanation": "Bun.spawn is the low-level process API; Bun.$ is the ergonomic shell wrapper with output collection.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "tsconfig paths {'@/*': ['./src/*']} and import x from '@/util' under bun run resolves to:",
    "options": [
      "It fails; aliases need bundling",
      "<project>/src/util(.ts/.js...) via Bun's tsconfig-aware resolution",
      "node_modules/@/util",
      "The npm package named '@/util'"
    ],
    "correctIndex": 1,
    "explanation": "Bun reads tsconfig paths during module resolution for direct runs.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Importing a JSON file: import cfg from './cfg.json' with { type: 'json' } semantics in Bun runtime — cfg is:",
    "options": [
      "A string containing raw JSON text always",
      "A BunFile handle",
      "undefined unless loader configured (runtime import works)",
      "The parsed JSON object/value"
    ],
    "correctIndex": 3,
    "explanation": "Bun natively imports JSON as parsed data at runtime (bundler inlines similarly).",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Shebang #!/usr/bin/env bun on an executable .ts file run as ./app.ts does:",
    "options": [
      "Executes the file with Bun directly (transpiling TS on the fly)",
      "Always fails because shebangs must be node",
      "Requires chmod +x forgotten by Bun automatically",
      "Runs through V8 via env shim"
    ],
    "correctIndex": 0,
    "explanation": "env locates bun on PATH; Bun then runs the TS entrypoint.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Handler returns Bun.file('./index.html') for '/' — browser sees content-type:",
    "options": [
      "application/javascript",
      "application/octet-stream",
      "text/html (inferred from .html)",
      "It 404s because files need sendFile helper"
    ],
    "correctIndex": 2,
    "explanation": "BunFile.type from extension drives the Response content type.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Query parsing: new URL(req.url).searchParams.get('q') for /s?q=bun returns:",
    "options": [
      "'?q=bun'",
      "'bun'",
      "undefined because Bun strips query strings",
      "An object {q:'bun'} directly"
    ],
    "correctIndex": 1,
    "explanation": "Standard URL API is available on Bun.serve requests.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "test.todo('later', () => {...}) in bun test is reported as:",
    "options": [
      "A failure until implemented",
      "Passed silently as if asserted",
      "Compiled away entirely before discovery",
      "Todo/skipped — not run as a passing hard assertion by default"
    ],
    "correctIndex": 3,
    "explanation": "test.todo marks planned tests without executing their callback as a requirement.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "const stmt = db.query('SELECT * FROM t WHERE id=?'); stmt.get(1); stmt.get(2); — benefit of reuse?",
    "options": [
      "Prepared once, executed twice with different bound values (plan reuse, injection-safe)",
      "Each get re-parses SQL from scratch identically",
      "Reuse is impossible; query() auto-expires",
      "Values are remembered from previous get call if omitted"
    ],
    "correctIndex": 0,
    "explanation": "db.query caches the prepared statement for repeated parameterised execution.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "bun --env-file=.env.staging run app.ts with .env.staging SECRET=s1 and shell SECRET unset => process.env.SECRET:",
    "options": [
      "undefined; --env-file only affects bundling",
      "It throws because both .env and --env-file conflict fatally",
      "s1 — the explicit env file is loaded",
      "s1 only in production builds"
    ],
    "correctIndex": 2,
    "explanation": "--env-file adds that file to the automatically loaded env set for the run.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "import type { User } from './types.ts' in Bun code — runtime effect?",
    "options": [
      "It imports a runtime class User",
      "None: type-only imports are erased, module does not need runtime exports for User",
      "It loads types.ts for side effects always",
      "It fails unless types.ts exports a value User"
    ],
    "correctIndex": 1,
    "explanation": "import type is fully elided during transpilation.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Transpiler with loader 'jsx' transforms <div>hi</div> into:",
    "options": [
      "An HTML string written to ./out automatically",
      "A React component class definition",
      "Nothing; JSX requires React DOM mounted",
      "Runtime JSX calls (e.g. jsx()/_jsx()) producing a JS value, per configured JSX runtime"
    ],
    "correctIndex": 3,
    "explanation": "Bundler/transpiler JSX handling emits element-creation calls using the automatic/classic runtime settings.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "define {'process.env.NODE_ENV':'\"production\"'} + minify — if(false) branches on NODE_ENV typically:",
    "options": [
      "Dead-code eliminated from bundle (branch known false at build time)",
      "Kept verbatim always",
      "Converted to runtime ifs on Bun.env",
      "Cause build failure"
    ],
    "correctIndex": 0,
    "explanation": "define inlining + minify enables dead-code removal for environment branches.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What is bunfig.toml used for?",
    "options": [
      "package.json replacement for dependencies only",
      "A lockfile format",
      "Bun's project configuration file (install/test/run defaults such as preload, registry, timeouts) read automatically from the project root",
      "Server routing tables for Bun.serve"
    ],
    "correctIndex": 2,
    "explanation": "bunfig.toml centralises Bun CLI/tool settings that would otherwise be flags/env in many places.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Which Bun global helps spawn and run shell commands as a tagged template?",
    "options": [
      "Bun.exec() string API only",
      "Bun.$ (the shell template tag)",
      "Bun.runShell",
      "process.$"
    ],
    "correctIndex": 1,
    "explanation": "$`-style Bun.$`cmd` gives a fluent shell (cwd/env/quiet/nothrow/text/json) over Bun.spawn machinery.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "What is Bun.file().stream() for?",
    "options": [
      "Compressing the file on disk",
      "Watching the file for changes",
      "Writing the file back with .stream() calls",
      "Streaming file contents as chunks (ReadableStream) instead of loading the whole file"
    ],
    "correctIndex": 3,
    "explanation": "Streaming reads suit large files/logs without buffering everything in memory.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "What is Bun.hash.optimised for compared with cryptographic hashes?",
    "options": [
      "Speed for non-security uses like hash maps, cache keys and checksums where collision risk is managed",
      "Password storage replacing bcrypt",
      "Signing JWTs securely by default",
      "Random token generation"
    ],
    "correctIndex": 0,
    "explanation": "Fast non-cryptographic hashes trade collision resistance for speed and must not protect passwords/tokens.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Which Bun API parses/creates URLs and UUIDs in standard-compatible ways?",
    "options": [
      "Only Bun.uuid() non-standard function exists",
      "Bun has no UUID support",
      "Standard web APIs (URL, crypto.randomUUID()) are supported alongside Bun utilities",
      "URL is browser-only and absent in Bun"
    ],
    "correctIndex": 2,
    "explanation": "Bun implements modern web standards (URL, crypto.randomUUID, fetch, streams) so standard code runs.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "What does `bunx tsc --noEmit` add that `bun run` does not?",
    "options": [
      "Bundling to dist/",
      "A real type check across the project using your tsconfig, failing on type errors",
      "Transpiling JSX differently",
      "Installing TypeScript permanently as a dependency"
    ],
    "correctIndex": 1,
    "explanation": "Run tsc (via bunx or devDependency) for checking; bun run only strips types.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Why can Bun run .tsx but a browser cannot consume it directly?",
    "options": [
      "Browsers block .tsx extensions by MIME law",
      "TypeScript syntax is valid HTML script",
      "Bun rewrites served .tsx files server-side automatically for browsers",
      "Browsers run plain JS; TS types/JSX must be transpiled away by Bun's runtime/bundler first"
    ],
    "correctIndex": 3,
    "explanation": "Dev servers/bundlers transpile TSX to JS before the browser ever sees it.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Bun.Transpiler transformSync returns an object shaped like:",
    "options": [
      "{ code, map? } — transpiled source string (and optional sourcemap depending on options)",
      "{ path, size } like a file stat",
      "Just a string, never an object",
      "A Promise<code> always"
    ],
    "correctIndex": 0,
    "explanation": "transformSync is synchronous and returns code (plus map when requested).",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Why does Bun not need @swc/core or ts-node in a typical TS CLI project?",
    "options": [
      "TS files are executed by the browser engine natively",
      "Bun downloads SWC internally on first run",
      "Transpilation of TS/JSX is built into the runtime loader",
      "TypeScript is compiled ahead-of-time at install"
    ],
    "correctIndex": 2,
    "explanation": "Built-in transpilation replaces separate loader/register tooling for running TS.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "When is Bun.build preferable to just running source with bun run?",
    "options": [
      "Never; bundling is obsolete in Bun",
      "For browser bundles, splitting/minification, externals, plugins, or shipping a single artifact without TS loaders",
      "Only for Node.js projects",
      "Bundling auto-type-checks so tsc can be dropped"
    ],
    "correctIndex": 1,
    "explanation": "Running source is dev-friendly; bundling shapes production artifacts and targets.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "What does entrypoints mean in Bun.build?",
    "options": [
      "HTTP route entrypoints for Bun.serve",
      "npm bin entrypoints only",
      "Entry functions called for each test",
      "The input files bundling starts from; one bundle (or bundle set) is produced per entrypoint"
    ],
    "correctIndex": 3,
    "explanation": "Entrypoints seed the module graph traversal for the bundler.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "What happens to CSS imports in a Bun bundle by default?",
    "options": [
      "CSS is bundled/extracted into .css output in outdir (with loaders for assets)",
      "CSS imports throw in browser target",
      "CSS is inlined as JS strings only",
      "CSS must be imported via Bun.file at runtime"
    ],
    "correctIndex": 0,
    "explanation": "Bun's bundler processes CSS alongside JS for web targets.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "What is a Bun plugin's onResolve handler for?",
    "options": [
      "Handling HTTP requests",
      "Resolving DNS for fetch()",
      "Customising/intercepting module specifier resolution (returning path/namespace/external decisions)",
      "Signing packages during bun install"
    ],
    "correctIndex": 2,
    "explanation": "onResolve decides where an import points before onLoad provides contents.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What is different about Bun.serve compared with node:http createServer?",
    "options": [
      "Bun.serve is only a static file server",
      "Fetch-style handlers (Request in, Response out) instead of req/res event emitters",
      "node:http is unavailable in Bun",
      "Bun.serve handlers receive (req,res,next) middleware triples"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve speaks Fetch API; node:http servers also work in Bun for compatibility/middleware stacks.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "What does server.requestIP(req) return in Bun.serve?",
    "options": [
      "The API key header parsed object",
      "DNS hostname string always",
      "undefined in Bun (Node uses req.socket.remoteAddress)",
      "Client socket address {address, port} or null for closed/unix-socket requests"
    ],
    "correctIndex": 3,
    "explanation": "Use requestIP for logging/rate-limiting by client IP without digging into sockets.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "What is pendingRequests on a Bun.serve server?",
    "options": [
      "Count of in-flight HTTP requests currently being handled",
      "Requests queued waiting for a worker thread",
      "Total requests since startup",
      "WebSockets awaiting upgrade only"
    ],
    "correctIndex": 0,
    "explanation": "pendingRequests (and pendingWebSockets) expose live load metrics for health endpoints.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "How do static routes in Bun.serve routes differ from handlers?",
    "options": [
      "Static routes still need fetch(req) functions",
      "Strings are interpreted as file paths automatically",
      "Static responses/files (Response, BunFile, string) are matched without running a function per request",
      "Static means cached forever by Bun"
    ],
    "correctIndex": 2,
    "explanation": "Routes values may be prebuilt Responses/BunFiles/HTML imports for zero-per-request function cost.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "What must a fetch handler return when it wants Bun to serve an HTML file import in built mode?",
    "options": [
      "fs.readFileSync HTML string wrapped manually is required",
      "The imported HTML bundle value from Bun.serve routes/fetch, resolved by Bun's HTML import handling",
      "A redirect to a static server",
      "Nothing; HTML imports execute server-side only"
    ],
    "correctIndex": 1,
    "explanation": "HTML imports tie bundler assets into Bun.serve routes for fullstack apps.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "What is the default maximum WebSocket payload size consideration in Bun handlers?",
    "options": [
      "Payloads are unlimited by design with no option",
      "Messages are capped at 1KB always",
      "Binary messages cannot exceed text size limits differing undocumented",
      "Handlers can set maxPayloadLength; large frames beyond limits/backpressure are a documented guardrail to configure"
    ],
    "correctIndex": 3,
    "explanation": "Bun exposes maxPayloadLength/backpressure settings; do not assume unbounded message sizes in production.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "What does the websocket drain handler relate to?",
    "options": [
      "Flow control: called when a socket previously under backpressure can accept more sends again",
      "Closing idle sockets",
      "Draining subscriber lists on shutdown",
      "HTTP response draining only"
    ],
    "correctIndex": 0,
    "explanation": "Send backpressure (ws.send returns status) is relieved via drain callbacks in flow-controlled broadcasts.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "When is node:fs preferable to Bun.file/Bun.write in Bun code?",
    "options": [
      "Never; fs throws in Bun",
      "Bun.file cannot read text files",
      "For APIs BunFile lacks (watchers, detailed fd ops) or shared Node-targeted code/library internals",
      "Only in bundler browser targets"
    ],
    "correctIndex": 2,
    "explanation": "Mix freely: Bun APIs for app code, node:fs where its surface (watch, streams, chmod...) is needed or code is isomorphic.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "What does passing a BunFile to fetch() as body achieve?",
    "options": [
      "Reads it into a JS string first in user code",
      "Uploads/streams the file as the request body with its MIME type",
      "Attaches it as a multipart field automatically (it does not)",
      "Fails; fetch bodies only accept strings"
    ],
    "correctIndex": 1,
    "explanation": "Blob/BunFile bodies stream efficiently in fetch.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Bun.write(here, response) where response is a fetch Response — logs/uses?",
    "options": [
      "Writes response headers as text only",
      "Throws; Response is not a valid source",
      "Stores the Response object serialised to JSON",
      "Writes response body bytes to here (common for downloads/caches) resolving bytes written"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write accepts Response sources, making download-to-disk one-liners.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "What does opening bun:sqlite with ':memory:' imply for multiple Database instances?",
    "options": [
      "Each instance gets its own separate in-memory database",
      "All instances share one global memory DB",
      "They share data via files in /tmp automatically",
      "Second instance throws"
    ],
    "correctIndex": 0,
    "explanation": "In-memory DBs are per-connection; shared fixtures need a temp file or single connection.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "What does stmt.values() give compared with .all()?",
    "options": [
      "Values with SQL placeholders replaced",
      "Only the first column",
      "Raw arrays of column values per row instead of objects keyed by column name",
      "A Promise of rows"
    ],
    "correctIndex": 2,
    "explanation": "values() is the lower-overhead tuple form; all() maps rows to objects.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "BLOB columns in bun:sqlite come back as what JS type?",
    "options": [
      "Base64 strings automatically",
      "Uint8Array (typed array) values you can pass onward to Response/Bun.write",
      "ArrayBuffer always (not views)",
      "Node Buffer exclusively"
    ],
    "correctIndex": 1,
    "explanation": "Binary data surfaces as Uint8Array; convert explicitly if you need base64/ArrayBuffer.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Which env files load when NODE_ENV=test (e.g. bun test context)?",
    "options": [
      "Only .env.test, generic files are skipped entirely",
      "No env files load during tests by design",
      ".env.production loads instead",
      ".env, .env.local and .env.test are in the loaded set per Bun's NODE_ENV-based loading rules"
    ],
    "correctIndex": 3,
    "explanation": "Loading is layered by NODE_ENV with .env.local always included per docs; test-specific overrides win.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "What is the dotenv equivalent behaviour Bun bakes in that Node lacks by default (pre --env-file node)?",
    "options": [
      "Automatic .env loading on bun run without importing a dotenv package or calling config()",
      "Node has no env vars at all",
      "Bun invents process.env (Node lacks it)",
      "Bun loads .env only in production"
    ],
    "correctIndex": 0,
    "explanation": "Bun auto-loads layered .env files, a migration convenience Node users replace with dotenv/--env-file.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "What files does `bun install` consult for exact versions besides package.json?",
    "options": [
      "Only the registry's latest metadata",
      ".env files for versions",
      "The lockfile (bun.lock/bun.lockb legacy) when present",
      "node_modules/.package-lock.json"
    ],
    "correctIndex": 2,
    "explanation": "Lockfiles pin the resolved tree so installs reproduce across machines/CI.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "bun add <git-url-or-github-spec> installs what kind?",
    "options": [
      "An npm package with that literal name from the registry",
      "A git/GitHub dependency resolved to a commit and recorded in package.json/lockfile",
      "Nothing; git specs are rejected by Bun",
      "A global binary only"
    ],
    "correctIndex": 1,
    "explanation": "Bun supports registry, version/tag, file:, link:, and git-style specs like npm.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "What does `bun install --ignore-scripts` protect against?",
    "options": [
      "Lockfile updates",
      "Type errors in your code",
      "Cache poisoning by skipping tarballs",
      "Lifecycle scripts (preinstall/install/postinstall) in dependencies executing during install"
    ],
    "correctIndex": 3,
    "explanation": "Ignoring scripts is useful for hermetic/sandboxed installs of untrusted trees.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "How does bun test handle --coverage reporting?",
    "options": [
      "bun test --coverage emits a text (and optionally lcov) coverage report; it is runtime instrumentation, not tsc",
      "Coverage requires Istanbul separately always",
      "Coverage only works in watch mode",
      "--coverage type-checks files"
    ],
    "correctIndex": 0,
    "explanation": "Built-in --coverage reports line/function coverage with reporters like text/lcov.",
    "docUrl": "https://bun.sh/docs/test",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "What does describe block grouping do in bun:test?",
    "options": [
      "Runs the block's tests in parallel automatically",
      "Skips tests when the suite name matches a filter",
      "Organises tests under a named suite, scoping hooks (beforeEach etc.) to nested tests",
      "Creates a separate process per describe"
    ],
    "correctIndex": 2,
    "explanation": "describe is organisational/scoping, not isolation or parallelism by itself.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "What is mock.module used for in bun:test?",
    "options": [
      "Mocking only HTTP responses",
      "Replacing a module's exports for subsequently loaded code in tests (module mocking)",
      "Creating mock databases",
      "Deleting node_modules during tests"
    ],
    "correctIndex": 1,
    "explanation": "mock.module intercepts module resolution in the test process to stub dependencies.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "What does toArrayBuffer(ptr, offset, byteLength) in bun:ffi help with?",
    "options": [
      "Converting JS strings to C strings automatically",
      "Allocating shared libraries",
      "Registering callbacks",
      "Creating a JS ArrayBuffer view over native memory at a pointer/offset so JS can read/write bytes"
    ],
    "correctIndex": 3,
    "explanation": "Manual memory access is possible but typed signatures are preferred for ordinary calls.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Do bun:ffi calls cross a thread/async boundary automatically?",
    "options": [
      "No — calls are synchronous on the calling thread; long native calls block it",
      "Each call spawns a worker automatically",
      "FFI calls are queued on the event loop",
      "They require a Worker parent"
    ],
    "correctIndex": 0,
    "explanation": "Native calls run inline; keep them short or offload work/thread carefully.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "How does Bun handle `require()` of an ES module in mixed codebases?",
    "options": [
      "ESM require always throws ERR_REQUIRE_ESM in Bun",
      "Only .js ESM under type:module works, nothing else",
      "CommonJS require and ESM import interop broadly work, including requiring many ESM packages from CJS and vice versa",
      "Bun forces converting all files to TS"
    ],
    "correctIndex": 2,
    "explanation": "Bun's loader is permissive across module systems compared with Node's historical restrictions — test critical edges.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "What does process.report / process.cpuUsage style introspection imply?",
    "options": [
      "process object is absent in Bun",
      "Much of the process global is implemented for observability/tooling compatibility, with some fields partial",
      "Only process.env exits exists",
      "All process APIs are exact Node clones"
    ],
    "correctIndex": 1,
    "explanation": "process is broadly compatible; exotic fields/methods can differ — verify library-critical uses.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Using node:http createServer under Bun — performance expectations?",
    "options": [
      "node:http is faster than Bun.serve on Bun",
      "Both are identical implementations",
      "node:http throws under Bun by default",
      "It works via compatibility layer; Bun.serve fetch handlers are the native fast path"
    ],
    "correctIndex": 3,
    "explanation": "Compatibility paths run, but native Bun.serve is optimised for Bun's runtime.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Jest test suite migration to bun:test — main compatibility lever?",
    "options": [
      "bun:test mirrors Jest's test/expect/mock APIs and globals, so many suites run with import changes/minimal edits",
      "Rewrite every assertion to Bun-specific API gates",
      "Jest cannot be replaced; run both forever",
      "Bun test invokes Jest internally"
    ],
    "correctIndex": 0,
    "explanation": "Jest-compatible API surface (plus node:test-style possibilities in newer setups) eases migration; snapshot/mock gaps may need attention.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Webpack/esbuild build step migration with Bun — equivalent?",
    "options": [
      "Webpack config is read natively by Bun.build unchanged",
      "Bun cannot bundle browser apps",
      "Replace with bun build / Bun.build, keeping plugins via Bun's plugin API where needed",
      "Use tsc for bundling browser code"
    ],
    "correctIndex": 2,
    "explanation": "Bun.build covers entrypoints/targets/minify/splitting/plugins, though webpack-specific loaders need equivalents.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "nodemon replacement in Bun dev workflows is:",
    "options": [
      "Nothing; manual restarts loop",
      "bun --watch run <entry/script> (built-in file watching/re-run)",
      "Bun.serve --hot for every CLI script",
      "nodemon still required for TS"
    ],
    "correctIndex": 1,
    "explanation": "Watch mode is built into run/test/build commands.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "For a small HTTP API deploy, what is Bun's single-binary deployment story?",
    "options": [
      "You must ship node_modules + Bun binary separately always",
      "Single binary only works on macOS",
      "Compiled binaries interpret source at startup from disk",
      "bun build --compile produces one executable (with embedded runtime) runnable without installing Bun/Node on the target"
    ],
    "correctIndex": 3,
    "explanation": "--compile is the headline deployment simplification for CLI/API executables.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Reproducible CI installs in GitHub Actions with Bun typically use which actions/commands?",
    "options": [
      "oven-sh/setup-bun to install Bun, then bun install --frozen-lockfile, then bun test/run build steps",
      "actions/setup-node with npm ci is mandatory for Bun projects",
      "Bun installs via npm package only",
      "CI cannot use lockfiles with Bun"
    ],
    "correctIndex": 0,
    "explanation": "setup-bun + frozen install is the standard pipeline pattern.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "For graceful deploys behind a load balancer, Bun.serve server.stop() default behaviour is:",
    "options": [
      "Immediately destroy all sockets always",
      "Wait indefinitely for WebSockets to close by themselves",
      "Stop accepting new connections, close idle keep-alive, let in-flight requests finish (not instant-kill)",
      "Requires process SIGKILL to take effect"
    ],
    "correctIndex": 2,
    "explanation": "Graceful stop semantics matter for zero-downtime rolling deploys; force variant exists.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "deployment",
      "http-server"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "What are the three stdio choices for Bun.spawn streams?",
    "options": [
      "Only 'pipe' is ever allowed",
      "'pipe', 'inherit', and 'ignore' per fd stdout/stderr/stdin",
      "'file', 'socket', 'stream' enums",
      "stdio cannot be configured"
    ],
    "correctIndex": 1,
    "explanation": "Configure how child stdio connects: capture (pipe), share terminal (inherit), or discard (ignore).",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "What is a Worker in Bun used for vs async/await in main thread?",
    "options": [
      "Replacing promises for network calls",
      "Running a second HTTP server per worker (must)",
      "Workers share JS heap with main thread",
      "CPU-bound/long work off the main thread; async handles I/O waiting without a thread"
    ],
    "correctIndex": 3,
    "explanation": "Threads parallelise CPU work; event-loop async suffices for I/O-bound tasks.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Glob pattern 'src/*.{ts,tsx}' demonstrates:",
    "options": [
      "Brace expansion matching either extension in one pattern",
      "Regex capture groups saved to params",
      "Only .ts files because comma means alternation error",
      "Shell expansion by the OS before Bun sees it"
    ],
    "correctIndex": 0,
    "explanation": "Bun.Glob supports *, **, ?, and brace alternation like micromatch-style patterns.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Bun resolves extensionless relative imports like './util' by trying:",
    "options": [
      "Failing; extensions are mandatory in Bun",
      "Only .js files",
      "Known extensions (.ts/.tsx/.js/.jsx/.json etc.) and directory index files, like Node/bundlers",
      "The filesystem root first"
    ],
    "correctIndex": 2,
    "explanation": "Extensionless imports work with Bun's resolver probing supported extensions/index files.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "What does Bun.gc(force?) do?",
    "options": [
      "Frees a specific object immediately like C free()",
      "Requests garbage collection of the JavaScript heap (optionally forcing a collect) — a hint to the engine, not manual free()",
      "Compacts node_modules",
      "Restarts the Bun runtime in-process"
    ],
    "correctIndex": 1,
    "explanation": "Bun.gc asks JavaScriptCore to collect; there is no deterministic manual memory freeing from JS.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "What prints? console.log(Bun.main.endsWith('app.ts')) when entry file is app.ts",
    "options": [
      "false — Bun.main is a function",
      "It throws because Bun.main is undefined in modules",
      "false — main is 'index.js' always",
      "true — Bun.main is the entrypoint path"
    ],
    "correctIndex": 3,
    "explanation": "Bun.main resolves to the main module file path.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "const { file } = Bun; await file('x.txt').text() — why does destructuring work/keep behaviour?",
    "options": [
      "Bun APIs are designed to work unbound from the Bun namespace object",
      "Destructuring throws; Bun.* must be called qualified",
      "It binds this to globalThis which breaks file()",
      "Only works in strict mode"
    ],
    "correctIndex": 0,
    "explanation": "Bun's namespace functions do not rely on dynamic this, so destructuring is safe here.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "File: export const f = (n:number) => n+1; console.log(f(1)) under bun run prints:",
    "options": [
      "'number1' (types leak into output)",
      "Compile error TS7006 implicit any (if strict tsc)",
      "2",
      "undefined because arrow params erased break calls"
    ],
    "correctIndex": 2,
    "explanation": "Types strip cleanly; runtime JS computes 2.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "enum Animal { Dog } in a .ts file under Bun — runtime outcome?",
    "options": [
      "Enums are erased leaving Animal undefined always",
      "Bun's transpiler handles TS enums by emitting the runtime object (enums are not pure type-only syntax)",
      "Bun rejects enums; use union strings only",
      "Enums become classes"
    ],
    "correctIndex": 1,
    "explanation": "Unlike interfaces, enums have runtime emit and Bun supports that transform.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "new Bun.Transpiler({loader:'ts'}).transformSync('let x: string = `a`;').code contains:",
    "options": [
      "let x: string = `a`; unchanged",
      "var x = 'a'; downlevelled to ES5 always",
      "Throws because templates need loader js",
      "let x = `a`; (annotation gone, template intact)"
    ],
    "correctIndex": 3,
    "explanation": "Only the type annotation is stripped.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Bun.build({entrypoints:['./in.ts'], outdir:'./out', target:'node'}) output entry begins with pragma?",
    "options": [
      "No // @bun pragma (that marks target bun); node target prioritises node export conditions",
      "Always // @bun regardless of target",
      "// @deno pragma",
      "Pragma is a shebang #!/usr/bin/env node inserted automatically"
    ],
    "correctIndex": 0,
    "explanation": "Target bun outputs carry // @bun so runtime skips re-transpilation; node/browser targets differ.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "external:['*'] with import _ from 'lodash' — output bundle:",
    "options": [
      "Bundles only lodash",
      "Fails build because * is invalid",
      "Keeps import _ from 'lodash' external at runtime instead of bundling lodash",
      "Replaces lodash with a stub"
    ],
    "correctIndex": 2,
    "explanation": "Wildcard external makes (almost) all package imports runtime-resolved.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "minify:{identifiers:true, whitespace:false, syntax:false} minifies only:",
    "options": [
      "Everything (same as minify:true)",
      "Identifier names (renaming locals), preserving whitespace/syntax choices",
      "Nothing; granular object disables minify",
      "Only whitespace"
    ],
    "correctIndex": 1,
    "explanation": "Granular minify options toggle each transform independently.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "import txt from './note.txt'; console.log(txt) in a Bun bundle, note.txt='hello' prints bundled value:",
    "options": [
      "A BunFile object at runtime in browser bundle",
      "undefined",
      "The path './note.txt'",
      "hello (text loader inlines file contents as string)"
    ],
    "correctIndex": 3,
    "explanation": "Default text loader inlines .txt contents.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "splitting:true, entry-a and entry-b both import shared.ts — output includes:",
    "options": [
      "entry-a, entry-b, plus a shared chunk file containing shared code",
      "shared.ts duplicated verbatim in both entries",
      "No chunk; splitting only splits CSS",
      "An error because splitting needs HTML"
    ],
    "correctIndex": 0,
    "explanation": "Shared modules factor into chunks to avoid duplication.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Bun.serve({fetch(req){ return new Response(Bun.file('./missing.txt')); }}) for / — client gets:",
    "options": [
      "200 with empty body always",
      "The literal path string './missing.txt' as body",
      "404-style/error response when Bun tries to send the missing file (BunFile over missing path fails at send time)",
      "Server crash on startup due to missing file at serve creation"
    ],
    "correctIndex": 2,
    "explanation": "BunFile is lazy; missing file errors surface when the response is produced.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "routes {'/': new Response('home')} plus fetch fallback — GET /other hits:",
    "options": [
      "'home' again",
      "The fallback fetch handler (routes checked first, unmatched fall through)",
      "Automatic 404 throws",
      "Bun.serve refuses to start without a catch-all route"
    ],
    "correctIndex": 1,
    "explanation": "Exact/static routes match first; remaining requests go to fetch.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "routes {'/api/*': Response.json({message:'Not found'},{status:404})} GET /api/nope returns:",
    "options": [
      "200 'Not found' text",
      "Handler req.params['*'] must be read or it errors",
      "It matches only /api/ itself",
      "404 JSON {\"message\":\"Not found\"}"
    ],
    "correctIndex": 3,
    "explanation": "Wildcard route is a ready-made JSON fallback (pattern-matching /api/ subtree).",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Method map {'/items':{GET:()=>new Response('list'), POST:async req=>Response.json(await req.json(),{status:201})}} POST /items {\"a\":1} =>",
    "options": [
      "201 JSON {\"a\":1}",
      "405 because POST handler object unsupported",
      "200 text 'list' for all methods",
      "req.json() returns string, echoed as text"
    ],
    "correctIndex": 0,
    "explanation": "Per-method handlers dispatch on request method; POST branch runs.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Client new WebSocket('ws://localhost:3000/chat') against Bun.serve upgraded socket that echoes in message(ws,msg){ws.send(msg)} — sending 'ping' yields:",
    "options": [
      "Server must use server.publish to reply to sender",
      "Client receives only if it subscribed to a topic",
      "The client receives 'ping' back from the server socket",
      "Echo requires ws.publish('ping-topic', msg)"
    ],
    "correctIndex": 2,
    "explanation": "ws.send replies directly to that connection.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "ws.send(new Uint8Array([1,2,3])) from server — client onmessage receives:",
    "options": [
      "Text '[1,2,3]'",
      "Binary data (Blob/ArrayBuffer per client API) with bytes 1,2,3",
      "JSON string automatically",
      "It throws; binary needs ws.sendBinary() separate call"
    ],
    "correctIndex": 1,
    "explanation": "Binary payloads are first-class in Bun WebSocket send.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "await Bun.write('copy.bin', await Bun.file('orig.bin').arrayBuffer()) — result guarantees?",
    "options": [
      "Copy with BOM/newline added",
      "orig.bin deleted after write",
      "Throws because ArrayBuffer sources unsupported",
      "copy.bin byte-identical to orig.bin; resolves bytes written"
    ],
    "correctIndex": 3,
    "explanation": "arrayBuffer+write round-trips binary exactly.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "const t = await Response(Bun.file('a.txt')).text() after Bun.file exists with 'A' =>",
    "options": [
      "'A'",
      "'a.txt'",
      "BunFile object",
      "Promise<BunFile>"
    ],
    "correctIndex": 0,
    "explanation": "Response wrapping a BunFile exposes its contents via standard body readers.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "db.run('CREATE TABLE t(id INTEGER)') — return/usage?",
    "options": [
      "Returns prepared statement needing .all()",
      "Throws because DDL needs query()",
      "Executes DDL; Database has run/exec helpers for non-query statements too",
      "Only works inside transaction()"
    ],
    "correctIndex": 2,
    "explanation": "db.run/exec execute statements that do not return rows.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "stmt.all() with named param: db.query('SELECT * FROM t WHERE name=$name').all({$name:'Ada'}) returns what?",
    "options": [
      "Throws because named params need ? only",
      "Returns rows where name='Ada' using named-object binding",
      "Treats {$name} as a column to insert",
      "Returns the object itself"
    ],
    "correctIndex": 1,
    "explanation": "Named parameters bind from an object argument keyed by $param.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "With .env.local PORT=4000, .env PORT=3000, shell PORT unset, bun run loads PORT as:",
    "options": [
      "3000 — load order is file-alphabetical always",
      "Undefined due to duplicate keys",
      "It concatenates '3000,4000'",
      "4000 — .env.local overrides .env for the same key"
    ],
    "correctIndex": 3,
    "explanation": "Later/more-specific env files win within Bun's loading order (.env.local after .env).",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "process.env.NODE_ENV when unset and running via bun run — typical Bun default:",
    "options": [
      "'development' is set for the run (affecting .env.<NODE_ENV> selection)",
      "undefined always in Bun",
      "'production' by default",
      "Empty string that breaks .env selection"
    ],
    "correctIndex": 0,
    "explanation": "Bun defaults NODE_ENV to development for runs when unset, driving which layered file loads.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "bun add -g cowsay then in another shell `cowsay hi` works because -g:",
    "options": [
      "Copied cowsay into every project",
      "Added cowsay to ~/.bashrc file manually",
      "Installed cowsay globally and linked its bin into Bun's global bin on PATH",
      "Made cowsay a devDependency everywhere"
    ],
    "correctIndex": 2,
    "explanation": "Global installs expose binaries machine-wide via Bun's install/bin directory.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "bun install in a folder with no package.json and no lockfile:",
    "options": [
      "Downloads the entire npm registry index",
      "Creates package.json/lockfile scaffolding and installs nothing (or warns) — no deps declared",
      "Fails fatally always",
      "Installs react by default demo"
    ],
    "correctIndex": 1,
    "explanation": "With no manifest there is nothing to install; Bun initialises minimal project files.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "expect([1,2]).toEqual([1,2]) — result?",
    "options": [
      "Fail — different array references",
      "Fail — toEqual is for objects only",
      "Passes only with toBe",
      "Pass — deep equality compares array contents"
    ],
    "correctIndex": 3,
    "explanation": "toEqual recursively compares arrays/objects structurally.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "test('async', async () => { expect(await Promise.resolve(3)).toBe(3); }) passes because:",
    "options": [
      "The test callback returns a promise Bun awaits before judging pass/fail",
      "Async tests are auto-skipped in Bun",
      "expect inside async functions runs synchronously at registration",
      "Bun polls global state until 3 appears"
    ],
    "correctIndex": 0,
    "explanation": "Async test functions are awaited by the runner.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "const fn = mock(() => 1); fn.mockImplementation(() => 2); console.log(fn()) prints:",
    "options": [
      "1 — original implementation is immutable",
      "undefined — mocks become stubs after first call",
      "2 — mockImplementation replaces the implementation",
      "Throws in Bun; use jest.fn only"
    ],
    "correctIndex": 2,
    "explanation": "Mock functions support dynamic implementation changes.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "bun test --timeout 20 with a test sleeping 100ms before asserting =>",
    "options": [
      "Test passes because timeout is advisory",
      "Test fails by timeout (~20ms) even though assertion would pass later",
      "Whole run hangs until test finishes then passes",
      "Timeout flag is ignored in Bun"
    ],
    "correctIndex": 1,
    "explanation": "Per-test timeout (default 5000ms, here 20) fails over-running tests.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "dlopen('./x.so', {}) with no symbol definitions — lib.symbols contains:",
    "options": [
      "Every export auto-wrapped untyped",
      "Only 'close' function",
      "It throws because signatures are mandatory non-empty",
      "No callable symbols (empty) until you declare signatures in the second argument"
    ],
    "correctIndex": 3,
    "explanation": "You declare the FFI signatures you intend to call; empty defs = no symbols.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "C function takes callback void(*)(int); declaring args:[FFIType.fun(...)]/callback passes JS function that native calls with:",
    "options": [
      "Arguments converted per declared C signature types (e.g. JS number for int)",
      "The raw pointer integer with no conversion ever",
      "A BunFile",
      "Nothing; callbacks cannot receive arguments"
    ],
    "correctIndex": 0,
    "explanation": "Typed callback signatures convert values crossing the boundary.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "import { createServer } from 'node:http'; createServer((req,res)=>res.end('ok')).listen(0) under Bun:",
    "options": [
      "Throws ERR_NOT_IMPLEMENTED for listen(0)",
      "listen(0) binds port 3000 instead",
      "Works — server.address().port gives ephemeral port like Node",
      "Requires express adapter to run at all"
    ],
    "correctIndex": 2,
    "explanation": "node:http compatibility covers createServer/listen for app code.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "const buf = Buffer.from('hi'); buf.toString() under Bun prints:",
    "options": [
      "Throws ReferenceError Buffer is not defined",
      "hi — Node Buffer global is implemented",
      "'<Buffer hi>' debug form",
      "undefined because Bun uses Uint8Array only API surface"
    ],
    "correctIndex": 1,
    "explanation": "Bun provides Buffer compatible with Node for ecosystem code.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Scripts: {\"dev\":\"ts-node src/index.ts\"} migrated minimally: change dev to what under Bun?",
    "options": [
      "\"dev\": \"node --loader ts-node/esm src/index.ts\" unchanged",
      "\"dev\": \"bun build src/index.ts\" (build is not running)",
      "\"dev\": \"bunx nodemon\" wrapper required",
      "\"dev\": \"bun --watch src/index.ts\" (or bun run --watch src/index.ts)"
    ],
    "correctIndex": 3,
    "explanation": "Swap the runner for Bun's native TS+watch in the script.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "jest.config.ts with ts-jest transform — Bun test migration does what with transform config?",
    "options": [
      "Nothing needed for TS tests: bun test transpiles TS natively; keep config only for Jest",
      "Must keep ts-jest installed or tests fail to parse",
      "Bun requires SWC jest transformer config",
      "Bun test reads jest.config transform automatically"
    ],
    "correctIndex": 0,
    "explanation": "Native transpilation removes the ts-jest/Babel transform step.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "bun build ./server.ts --compile --outfile server && ./server — target machine without Bun:",
    "options": [
      "Fails 'bun: command not found' inside binary",
      "Needs node server.js alongside",
      "Runs — executable embeds Bun runtime and server entrypoint",
      "Only works if server.ts is also copied"
    ],
    "correctIndex": 2,
    "explanation": "Compiled executables are standalone (runtime included).",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "CI step: bun install --production && bun run migrate && bun server.ts — devDeps (vitest) in that image:",
    "options": [
      "Present but unused",
      "Absent — --production omits devDependencies, so importing vitest at runtime would fail",
      "Installed globally automatically",
      "Caused migrate step to be skipped"
    ],
    "correctIndex": 1,
    "explanation": "Production installs exclude dev tooling by design.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "[...new Bun.Glob('*.md').scanSync({cwd:'.'})] in folder with a.md,b.txt,c.md =>",
    "options": [
      "['b.txt'] only",
      "Throws because scanSync does not exist in Bun API family",
      "All files including .txt ignored pattern",
      "['a.md','c.md'] in scan order"
    ],
    "correctIndex": 3,
    "explanation": "Glob scan returns only pattern matches; sync scan variant exists for tooling/scripts.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Using Bun.hash('token') to store password verifiers is:",
    "options": [
      "Unsafe — fast non-cryptographic hash; use Bun.password.hash (bcrypt/argon2-class) or crypto-grade KDF",
      "Safe — Bun.hash is bcrypt under the hood",
      "Safe if you hash twice",
      "Equivalent to node:crypto scrypt"
    ],
    "correctIndex": 0,
    "explanation": "Speed hashes are for caches/maps, not credential storage.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Main: const w=new Worker('./w.ts'); w.postMessage('go'); w.onmessage=e=>console.log(e.data) with worker echoing 'done' logs:",
    "options": [
      "go (echo is postMessage input echo automatically)",
      "undefined until w.terminate()",
      "done",
      "Throws because Workers need node:worker_threads prefix only"
    ],
    "correctIndex": 2,
    "explanation": "Message events carry peer-posted data both ways.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "const s = Bun.file('big.log').stream() yields reader chunks that are:",
    "options": [
      "Strings split by newline automatically",
      "Uint8Array chunks of file data in order",
      "Complete file as single string chunk",
      "Objects {chunk, offset}"
    ],
    "correctIndex": 1,
    "explanation": "Blob stream() emits binary chunks via ReadableStream reader.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "await $`echo ${'a b'}`.text() — Bun shell interpolation of 'a b' is treated as:",
    "options": [
      "Two separate shell words (word-split into arguments a and b)",
      "Raw injection into shell command string unescaped",
      "It throws because spaces are illegal in $ templates",
      "One argument with the space quoted/escaped safely (no word-splitting into two args)"
    ],
    "correctIndex": 3,
    "explanation": "Bun shell escapes interpolated values so user input stays a single argument — the safe pattern.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "const r = await $`false`.nothrow(); r.exitCode is:",
    "options": [
      "1 (non-zero exit captured without throwing)",
      "0 because nothrow swallows to success",
      "undefined; exitCode only on Bun.spawn",
      "It throws anyway; nothrow is spawn-only"
    ],
    "correctIndex": 0,
    "explanation": "nothrow returns ShellOutput; inspect exitCode/stderr/stdout explicitly.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "import './setup.ts' side-effect import in entry runs setup.ts top-level before rest of entry module body because:",
    "options": [
      "Bun runs setup.ts lazily on first function call",
      "Entry body runs first, imports are hoisted registrations only",
      "ESM imports execute dependencies before the importing module's body (depth-first)",
      "Side-effect imports are ignored in Bun"
    ],
    "correctIndex": 2,
    "explanation": "Module graphs evaluate imports first — the basis of preload/setup patterns.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Package exports condition 'bun' in a dependency's package.json: target bun bundle vs browser bundle resolves:",
    "options": [
      "'bun' always wins in every target",
      "'bun' condition chosen for target bun; browser condition for target browser (conditions drive resolution)",
      "Exports conditions are ignored by Bun.build",
      "Only 'bun' condition is read, others error"
    ],
    "correctIndex": 1,
    "explanation": "Conditional exports let packages ship runtime-specific entries; targets select them.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "await Bun.password.hash('hunter2') returns:",
    "options": [
      "'hunter2' hashed with Bun.hash fast hash",
      "A number",
      "undefined; password hashing needs bcrypt npm package in Bun",
      "A salted password hash string (bcrypt-class default in Bun.password) verifiable later — not the plaintext"
    ],
    "correctIndex": 3,
    "explanation": "Bun.password provides proper password hashing defaults; never roll fast hashes for credentials.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "import { $ } from 'bun' vs global Bun.$ — equivalent?",
    "options": [
      "Yes, Bun.$ shell tag is also exported from \"bun\" module for explicit imports",
      "$ only exists as a global magic identifier",
      "Importing $ throws; shell is CLI-only",
      "\"bun\" module exports only version info"
    ],
    "correctIndex": 0,
    "explanation": "The bun: / bun module surface mirrors global Bun APIs for importable access.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "declare module '*.svg' ambient types in a .d.ts — effect on bun run?",
    "options": [
      "Bun registers an SVG loader from declarations",
      "Bun fails if declaration missing at runtime",
      "Editor/tsc only; Bun runs imports regardless of ambient declarations (no type checking)",
      "Ambient types execute as JS"
    ],
    "correctIndex": 2,
    "explanation": ".d.ts declarations inform tooling; runtime loading is separate bundler/loader behaviour.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "server.stop(true) differs from server.stop() by:",
    "options": [
      "Only stopping idle keep-alive",
      "Force-closing active connections (WebSockets code 1001) instead of draining in-flight work",
      "Taking no effect on HTTP, only TLS",
      "Requiring a callback argument"
    ],
    "correctIndex": 1,
    "explanation": "The boolean forces immediate close; default stop is graceful.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "const move = db.transaction((from,to,amt)=>{ db.query('UPDATE a SET n=n-? WHERE id=?').run(amt,from); db.query('UPDATE a SET n=n+? WHERE id=?').run(amt,to); }); move(1,2,50); if the second update throws, the result is:",
    "options": [
      "First debit commits, second is lost (money destroyed)",
      "move() retries until both succeed",
      "Bun logs the error and proceeds to the next statement",
      "Both updates rolled back — neither balance changes, because the transaction is atomic"
    ],
    "correctIndex": 3,
    "explanation": "db.transaction wraps fn in BEGIN/COMMIT and rolls back on throw.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "routes: { '/old': Response.redirect('/new', 301) } — GET /old client receives:",
    "options": [
      "301 Moved Permanently with Location: /new header",
      "200 with body '/new'",
      "404 because redirects need a handler function",
      "Bun follows the redirect server-side and returns /new content directly"
    ],
    "correctIndex": 0,
    "explanation": "Response.redirect builds a redirect response usable as a static route.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  }
];
