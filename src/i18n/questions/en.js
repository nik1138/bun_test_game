// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Which Bun global returns a high-resolution monotonic timestamp in nanoseconds, suitable for measuring elapsed time?",
    "options": [
      "Date.now(), which returns nanoseconds since midnight UTC",
      "Bun.nanoseconds(), a monotonic clock whose absolute origin is arbitrary — only differences between two readings are meaningful",
      "performance.timeOrigin, which Bun updates on every call",
      "Bun.Date.now() in nanoseconds, wall-clock based"
    ],
    "correctIndex": 1,
    "explanation": "Bun.nanoseconds() is a monotonic high-resolution timer for measuring durations; like performance.now() its origin is arbitrary, so you subtract two readings. Date-based clocks can jump when the system clock is adjusted, which is why they are wrong for timing intervals.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "What does Bun.which('git') do when git is installed, and what does it return when it is not on PATH?",
    "options": [
      "Returns the string 'git' unchanged when found, and throws ENOENT when missing",
      "Spawns git --version and returns its stdout, or an empty string when missing",
      "Returns the absolute path to the git executable when found, and null when no executable named git is on PATH",
      "Returns a Promise resolving to the path, rejecting with an error when missing"
    ],
    "correctIndex": 2,
    "explanation": "Bun.which searches PATH (synchronously, like the shell's which) and returns the resolved executable path or null, so callers can feature-detect a tool before spawning it. It never runs the command.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis",
      "process-and-shell"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "When is Bun.escapeHTML(value) the right tool?",
    "options": [
      "When minifying HTML output to remove deprecated tags",
      "When parsing HTML into a DOM tree inside a Bun.serve handler",
      "When setting a Content-Type header to text/html on a Response",
      "When interpolating an untrusted string into HTML markup, so characters such as <, >, &, and quotes become HTML entities instead of markup"
    ],
    "correctIndex": 3,
    "explanation": "escapeHTML neutralises the characters that would let a value break out of its HTML context; the other options describe minification, parsing (for which Bun has no built-in DOM parser), and headers, none of which escaping does.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "What does the TypeScript 'satisfies' operator do at runtime under Bun?",
    "options": [
      "Nothing at runtime: the expression keeps its plain JavaScript value, and satisfies is only a compile-time check that the value matches the given type",
      "Wraps the value in a runtime type guard that throws if it does not match the type",
      "Freezes the object so its properties cannot be reassigned later",
      "Converts the object literal into a class instance of the named type"
    ],
    "correctIndex": 0,
    "explanation": "satisfies is erased by the transpiler like any other type-level syntax; the value is untouched. Runtime checking or freezing would need explicit code, which satisfies does not emit.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Which TypeScript syntax forces Bun's transpiler to generate real runtime code, unlike interfaces and type aliases which are simply erased?",
    "options": [
      "Type aliases such as type Id = string, which become branded runtime objects",
      "Enums: a regular enum becomes a real JavaScript object mapping names to values at runtime",
      "Interfaces, which are emitted as abstract base classes",
      "As-const assertions, which freeze the value at runtime"
    ],
    "correctIndex": 1,
    "explanation": "Only enums (and class parameter properties) have a runtime footprint; interfaces, aliases and as-const are erased entirely. That is why enum values can be read in plain JavaScript after transpilation.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "What is the runtime effect of a 'declare' ambient declaration such as declare const VERSION: string; in a .ts file run by Bun?",
    "options": [
      "Bun creates the binding with the value undefined and logs a warning",
      "Bun emits a JavaScript const VERSION declaration initialised to the empty string",
      "Nothing is emitted for it: declare only tells the type checker a binding exists elsewhere, so reading VERSION at runtime fails unless real code defines it",
      "The declaration is converted into a process.env lookup at runtime"
    ],
    "correctIndex": 2,
    "explanation": "declare is purely a type-system statement and is erased; it creates no JavaScript binding. Ambient declarations describe globals provided by other scripts, they do not provide them.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "In bun:test, when does an afterAll hook run relative to the tests in its file or describe block?",
    "options": [
      "Before every test, resetting shared state between tests",
      "Only when at least one test in the scope failed",
      "Immediately after the first test completes, then it is skipped",
      "Once, after all tests in that scope have finished, whether they passed or failed"
    ],
    "correctIndex": 3,
    "explanation": "afterAll is the teardown counterpart of beforeAll: it runs exactly once when the scope's tests are done, and hooks in a scope run even if individual tests failed. Per-test reset is the job of beforeEach/afterEach.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Which bun:test matcher asserts that a mock function was called with particular arguments?",
    "options": [
      "expect(fn).toHaveBeenCalledWith(arg1, arg2), comparing the recorded call arguments (deeply for objects)",
      "expect(fn).toHaveBeenCalled(arg1) checks only the argument count, not the values",
      "expect(fn).withArgs(arg1) registers expected arguments for future calls",
      "expect(fn).toBeCalled(arg1) passes if the mock was ever called at all, ignoring arguments"
    ],
    "correctIndex": 0,
    "explanation": "toHaveBeenCalledWith inspects the arguments of at least one recorded call; the other names either do not exist in bun:test or check something weaker, such as merely being called.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Code sets process.env.FEATURE_X = 'on' at runtime, then reads Bun.env.FEATURE_X. What value is read?",
    "options": [
      "undefined until the object is reloaded from the .env files on disk",
      "'on' — writes through one name are visible through the other because they are views of the same environment store",
      "The value originally loaded from .env, because Bun.env is a frozen snapshot",
      "Only the shell value, because runtime writes go to a private copy"
    ],
    "correctIndex": 1,
    "explanation": "Bun.env and process.env share one backing store in Bun, so mutations through either are immediately visible through both. Neither is a snapshot taken at startup.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "A .env file contains the line EMPTY= with nothing after the equals sign. What does process.env.EMPTY hold under Bun?",
    "options": [
      "undefined, exactly as if the variable were absent",
      "null, indicating an explicitly cleared variable",
      "The empty string '' — the variable is set, with an empty value",
      "The literal text '=' as its value"
    ],
    "correctIndex": 2,
    "explanation": "An empty assignment still defines the variable with value ''. Distinguishing '' from undefined matters: 'EMPTY' in process.env is true, while a missing variable reads as undefined.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Why is it dangerous to also COPY . into a Docker image whose build context contains a local .env file, even if the app reads secrets from the runtime environment?",
    "options": [
      "Docker merges .env into the image metadata and serves it over the container's HTTP port",
      "Bun refuses to start in a container when it detects a .env file in the image",
      "The image build fails because bun install validates that no .env file is present",
      "The .env file is baked into an image layer anyone with the image can extract, leaking those secrets permanently, including in layers overwritten later"
    ],
    "correctIndex": 3,
    "explanation": "Files copied into a layer remain recoverable from the image history/zip even if a later layer deletes them. Secrets belong in runtime-injected environment variables, and a .env in the context should be excluded with .dockerignore.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment",
      "deployment"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "What does BunFile.slice(start, end) produce, following the Web Blob it extends?",
    "options": [
      "A new lazy Blob/BunFile view over just the byte range [start, end), without reading the whole file into memory",
      "A copy of the file on disk truncated to the given byte range",
      "A ReadableStream that yields only complete lines within the range",
      "An ArrayBuffer containing the sliced bytes, read eagerly"
    ],
    "correctIndex": 0,
    "explanation": "slice() follows Blob semantics: it creates a sub-range view that still reads from the underlying file lazily when consumed. It does not write a new file or read eagerly into an ArrayBuffer.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "For a large binary file, which BunFile read method streams the contents chunk by chunk instead of loading everything into memory at once?",
    "options": [
      "file.arrayBuffer() with the streaming: true option",
      "file.stream(), which returns a ReadableStream of Uint8Array chunks you can pump through a reader or pipe elsewhere",
      "file.bytes() awaited in a loop over the file size",
      "file.text() called repeatedly with a chunk-size argument"
    ],
    "correctIndex": 1,
    "explanation": "stream() is the streaming read path; arrayBuffer() and text() materialise the entire contents, and neither takes the streaming options listed. Use stream() (or pass the BunFile to a Response/fetch) for large payloads.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "What does await Bun.write('logs/app.log', data, { append: true }) do differently from the default Bun.write behaviour?",
    "options": [
      "It writes the data twice, once to the file and once to stdout",
      "It defers the write until the process exits, batching it with later writes",
      "It appends data to the end of the existing file instead of truncating and replacing its contents",
      "It creates the file read-only so later writes fail fast"
    ],
    "correctIndex": 2,
    "explanation": "The append option switches Bun.write from truncate-and-replace to append-at-end semantics, the usual choice for log files. Parent directories are still created as needed, as with a normal write.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "How does Bun.spawnSync differ from Bun.spawn for the same command?",
    "options": [
      "spawnSync runs the command in a Worker thread so the event loop stays free",
      "spawnSync only supports shell built-ins, while spawn supports real executables",
      "spawnSync returns a Promise that resolves faster because it skips process creation",
      "spawnSync blocks the event loop until the child finishes and returns its output directly; spawn is asynchronous and streams events"
    ],
    "correctIndex": 3,
    "explanation": "The Sync suffix means synchronous: handy for tiny one-off lookups at startup, harmful in a server because nothing else runs meanwhile. spawn returns immediately with a subprocess handle you await or stream from.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "In Bun.spawn and Bun.$, what does the cwd option control?",
    "options": [
      "The working directory the child process starts in, without changing the parent process's own working directory",
      "The directory Bun loads .env files from for the parent process",
      "The folder where Bun writes the child's stdout when it is redirected to a file",
      "A directory that must already contain the executable, which is then resolved relative to it"
    ],
    "correctIndex": 0,
    "explanation": "cwd sets the child's initial directory (defaulting to the parent's); process.chdir in the parent would be a global side effect affecting everything. Executable lookup still uses PATH as usual.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "How does the main thread properly stop a Bun Worker it no longer needs?",
    "options": [
      "Call worker.close(), which gracefully finishes the current message queue first",
      "Call worker.terminate(), which stops the worker thread; its onmessage handler will not fire again for that worker",
      "Send a special 'terminate' message and wait for the worker to reply",
      "Delete every reference to the worker and let garbage collection stop it"
    ],
    "correctIndex": 1,
    "explanation": "terminate() is the standard Web Worker shutdown: it kills the thread immediately. There is no close() on Worker and no message-based protocol — a worker that merely stops receiving messages keeps running.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "When posting a message to a Worker with a transfer list, e.g. worker.postMessage(buffer, [buffer]), what happens to the ArrayBuffer on the sending side?",
    "options": [
      "The buffer is copied to the worker and also marked read-only on the sender side",
      "The buffer is serialised to JSON and parsed again in the worker",
      "Ownership transfers to the worker: the buffer is detached on the sender side (its byteLength becomes 0) and the worker receives it intact, avoiding a copy",
      "Nothing changes until the worker replies, at which point both sides share the same memory"
    ],
    "correctIndex": 2,
    "explanation": "Transferring neuters the sender's buffer so the same memory can be handed over without copying — the classic zero-copy bulk-data path. Plain postMessage without a transfer list clones (copies) the data instead.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "What does bun remove <package> do to package.json, the lockfile, and node_modules?",
    "options": [
      "It only deletes the folder from node_modules and leaves package.json untouched",
      "It archives the package into the global cache so it can be restored offline",
      "It removes the package only from node_modules and marks it optional in package.json",
      "It removes the package from dependencies in package.json, updates bun.lock, and deletes it from node_modules if nothing else needs it"
    ],
    "correctIndex": 3,
    "explanation": "remove is the inverse of add: manifest, lockfile and installed tree are all updated consistently. Deleting node_modules by hand leaves stale manifest entries that a later install would restore.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Why does Bun ask you to trust packages with lifecycle (postinstall) scripts before running them, and how is that trust normally recorded?",
    "options": [
      "Untrusted packages' lifecycle scripts are blocked on install; running bun pm trust <pkg> (or listing it in trustedDependencies in package.json) approves them explicitly",
      "Lifecycle scripts are always run, but Bun shows a warning banner for untrusted packages",
      "Only packages published before a certain date need trust; new ones are trusted automatically",
      "Trusting a package makes bun install skip its download and use the local cache instead"
    ],
    "correctIndex": 0,
    "explanation": "Bun does not silently execute install scripts from arbitrary packages; approval is opt-in so a compromised or typosquatted dependency cannot run code at install time without your consent.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What does bun add --exact <package> record in package.json compared with plain bun add?",
    "options": [
      "A git URL pinned to the commit that was current at install time",
      "The exact installed version with no ^ or ~ prefix, so future installs cannot drift to a newer compatible release",
      "The package under both dependencies and devDependencies to guarantee availability",
      "An integrity hash instead of a semver range for the package"
    ],
    "correctIndex": 1,
    "explanation": "--exact (short -E) writes the bare version string; plain bun add writes a caret range that lets installs move within the major version. It does not change where the package is fetched from or bypass the lockfile.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "What do the [name], [ext] and [hash] tokens in Bun.build's naming option expand to in output filenames?",
    "options": [
      "Placeholder buckets for the target formats the bundle is emitted in (esm, cjs, iife)",
      "Tokens replaced with the values of process.env variables of those names at build time",
      "Per-output placeholders: the entry file's base name, its extension, and a content hash of the emitted file, e.g. naming: '[name]-[hash].[ext]'",
      "Fixed segments Bun inserts automatically between the outdir and the output filename"
    ],
    "correctIndex": 2,
    "explanation": "naming controls output file names with tokens for the entry name, extension and a content hash (useful for cache-busting). Environment variables are substituted via define, not naming.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "What does the format option of Bun.build ('esm', 'cjs' or 'iife') select?",
    "options": [
      "The on-disk layout of the output directory (flat files versus nested folders)",
      "Whether source maps are emitted inline or as separate .map files",
      "The minification preset applied to identifiers, whitespace and syntax",
      "The module system of the emitted bundle: ES module syntax, CommonJS require/exports, or a single immediately-invoked script with no module exports"
    ],
    "correctIndex": 3,
    "explanation": "format picks the wrapper/syntax of the output so it loads in the intended environment; code splitting only works with esm output. Minification and sourcemaps are controlled by their own options.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Why does splitting: true in Bun.build require format: 'esm' (the default) to take effect?",
    "options": [
      "Code splitting emits multiple chunks that import each other, which only ES module output can express; cjs/iife outputs are single self-contained files",
      "Because the browser target forces ESM, and splitting is only honoured for browser bundles",
      "Splitting is disabled in cjs/iife format purely as a licensing restriction of the bundler",
      "Chunks can only be loaded lazily while minify is also enabled, which defaults to esm"
    ],
    "correctIndex": 0,
    "explanation": "Shared chunks are separate files referenced by import statements, so a single-file format such as cjs or iife cannot represent them. This is a format capability limit, not a target or minify restriction.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "What does transpiler.scanImports(code) return, and why would you use it instead of transformSync?",
    "options": [
      "A transformed bundle with all imports inlined as separate output chunks",
      "The list of import specifiers found in the source (without transforming it), e.g. to build a dependency graph cheaply",
      "A Promise for the module namespace object the code would export if executed",
      "Diagnostics describing which imports are unsafe or deprecated"
    ],
    "correctIndex": 1,
    "explanation": "scanImports only parses enough to report the imports — no transpiled output is produced. It is the fast path when you need the graph/specifiers rather than converted code.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "What does the target option of new Bun.Transpiler({ target: 'bun' | 'node' | 'browser' }) influence?",
    "options": [
      "The filename extension of the string the transpiler returns its result under",
      "Whether transformSync runs synchronously or returns a Promise",
      "Which platform globals/builtins the transpiler may assume exist and which import conditions it resolves, matching the environment the output will run in",
      "The source map format attached to the transformed code"
    ],
    "correctIndex": 2,
    "explanation": "Target tells the transpiler what runtime features are safe to emit and how bare specifiers resolve (e.g. the bun condition). It does not change the API shape: transformSync stays synchronous for every target.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "How can you pass options to JSX files through Bun.Transpiler, beyond choosing loader 'tsx'?",
    "options": [
      "Via a pragma comment on the first line of the source string, which the transpiler scans for",
      "Only through tsconfig.json on disk; the Transpiler constructor accepts no JSX settings",
      "Via the define option, using the key 'jsx.runtime' to select the transform",
      "Via a jsx option such as { runtime: 'automatic', importSource: 'preact' }, controlling whether JSX becomes jsx()/jsxs() calls imported from that runtime"
    ],
    "correctIndex": 3,
    "explanation": "Bun.Transpiler accepts jsx settings mirroring tsconfig's jsx/importSource fields, so string transforms can use automatic or classic runtimes without a tsconfig file. Loader 'tsx' merely enables JSX parsing.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "What extra flags can be combined with bun build --compile to shrink and debug a single-file executable?",
    "options": [
      "For example --minify for smaller output and --sourcemap to ship source maps alongside the binary; the result is still one self-contained executable",
      "Only --outfile may be combined; any other flag makes --compile fail",
      "--target is incompatible with --compile, so cross-compilation is never possible",
      "A --splitting flag is required, otherwise the compiler refuses shared chunks"
    ],
    "correctIndex": 0,
    "explanation": "--compile turns the bundle into a standalone executable and composes with the usual build flags such as --minify, --sourcemap and --target for cross-compilation. Splitting is irrelevant inside a single binary.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "What is a 'baseline' target in Bun's compiled executables (e.g. --target=bun-linux-x64-baseline) for?",
    "options": [
      "It compiles for 32-bit x86 so the binary runs on very old hardware",
      "It targets x86-64 CPUs without AVX2 instructions, trading a little performance for compatibility with older/virtualised machines that would otherwise crash",
      "It strips the JavaScriptCore engine to reduce binary size below a fixed limit",
      "It forces the binary to run interpreted (no JIT) for maximum portability"
    ],
    "correctIndex": 1,
    "explanation": "The default x64 target may use AVX2; on CPUs lacking it the process dies with SIGILL. The baseline build avoids those instructions so the same binary runs on older hosts, at some speed cost.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "After const server = Bun.serve({ port: 8080, fetch }) starts, which properties describe where it is listening?",
    "options": [
      "server.listenAddress only, since port is consumed from the options object",
      "server.address() à la node:http, returning a { port, family } object",
      "server.port (8080) and server.hostname, alongside server.url for the full origin",
      "Nothing: the return value of Bun.serve carries no listening information"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve returns a Server object exposing port, hostname, url and pendingRequests; there is no node:http-style address() method. server.url combines hostname and port into a usable URL.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "What does the maxRequestBodySize option of Bun.serve control?",
    "options": [
      "The size of the internal buffer Bun uses when streaming a Response to the client",
      "The maximum number of requests queued while the fetch handler is busy",
      "The response body size above which Bun automatically enables gzip compression",
      "The largest request body (in bytes) the server will accept; larger bodies are rejected instead of being buffered without limit"
    ],
    "correctIndex": 3,
    "explanation": "maxRequestBodySize bounds inbound body buffering as a safeguard against abusive uploads (the default is generous, 128 MB). Outbound streaming and connection queuing are governed by other mechanisms.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "How do you make Bun.serve terminate TLS itself instead of plain HTTP?",
    "options": [
      "Pass tls options such as Bun.serve({ tls: { key: <private key>, cert: <certificate> }, fetch }) and clients connect over https:// to the same server",
      "Set process.env.HTTPS = '1' before calling Bun.serve and Bun provisions a certificate",
      "Wrap the fetch handler's Response with Bun.tls(response) to upgrade each connection",
      "Bun.serve cannot terminate TLS; TLS must always be handled by a reverse proxy in front of it"
    ],
    "correctIndex": 0,
    "explanation": "Bun.serve accepts tls: { key, cert, ca, passphrase ... } like node:https options, so a Bun server can serve HTTPS directly. A reverse proxy is still common, but it is not required.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "What does server.reload({ fetch: newFetch }) do to a running Bun.serve server?",
    "options": [
      "Restarts the whole process and re-reads the entry file from disk",
      "Swaps in the new fetch handler (and other options) on the same listening socket, so new requests use newFetch without dropping the port or in-flight connections",
      "Reloads all .env files and restarts listening on a new random port",
      "Replays the pending requests that arrived while the old handler was busy"
    ],
    "correctIndex": 1,
    "explanation": "reload hot-swaps handler logic in-process — the socket, port and live WebSocket connections survive. It is not a process restart and it does not reread env files or files from disk.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "In Bun.serve's routes object, a request matches both '/users/new' and '/users/:id'. Which handler runs?",
    "options": [
      "Whichever key appears first in the object literal you wrote",
      "The parameter route, because :id handlers are checked before static ones",
      "The exact static route '/users/new' — Bun prefers the more specific (static) segment over a parameter match",
      "Bun throws an ambiguity error at startup listing both conflicting routes"
    ],
    "correctIndex": 2,
    "explanation": "Routing precedence is by specificity, not declaration order: static segments beat :params, which beat wildcards. You can therefore register /users/new next to /users/:id safely.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Which route pattern is the catch-all fallback in Bun.serve's routes object, and where does it sit in precedence?",
    "options": [
      "'' (the empty-string key) matches every request that other routes miss",
      "A routes entry named 'default' receives requests no pattern matched",
      "There is no catch-all concept; without a fetch handler unmatched paths hang",
      "'/*' (a bare wildcard) matches any path not matched by a more specific route, acting as the fallback when no fetch handler handles it"
    ],
    "correctIndex": 3,
    "explanation": "A wildcard route such as '/*' is the lowest-precedence match and therefore the idiomatic fallback (often paired with a static handler). Defining keys like '' or 'default' has no special meaning.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "What arguments can ws.close(code, reason) accept beyond the no-argument default, and what do they communicate?",
    "options": [
      "An optional numeric WebSocket close code (e.g. 1008 policy violation) and a short UTF-8 reason string, delivered to the peer's close event",
      "A message payload sent as a final text frame before the connection closes",
      "A topic name the socket is unsubscribed from as it closes",
      "An options object { drain: boolean } controlling whether buffered data is flushed"
    ],
    "correctIndex": 0,
    "explanation": "close(code, reason) performs the WebSocket closing handshake with that code/reason (defaults are 1000 and ''). It sends no application message; unsubscribing is a separate operation.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "What does setting perMessageDeflate: true in Bun.serve's websocket options trade off?",
    "options": [
      "It disables compression entirely so every frame is sent uncompressed",
      "Per-message DEFLATE compression of WebSocket frames: less bandwidth for large/repetitive messages, at the cost of CPU per message and a little latency",
      "It batches messages for a fixed interval before flushing, reducing small-packet overhead",
      "It encrypts frames with zlib-derived keys that the peer must negotiate"
    ],
    "correctIndex": 1,
    "explanation": "perMessageDeflate enables the standard permessage-deflate extension: good for big text payloads, wasteful for tiny frequent messages. It is compression, not encryption or batching.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "What does db.exec(sql) do in bun:sqlite that db.query(sql) does not?",
    "options": [
      "Prepares the SQL and returns a statement whose .all() streams rows asynchronously",
      "Runs the SQL inside a transaction and commits only if a callback resolves",
      "Executes one or more raw SQL statements (including multi-statement schema scripts and PRAGMAs) without preparing a reusable statement or returning rows",
      "Validates the SQL against the current schema and throws SyntaxError eagerly"
    ],
    "correctIndex": 2,
    "explanation": "exec is the fire-and-forget path for DDL/PRAGMA/multi-statement strings; query() prepares a single parameterisable statement for repeated .get/.all/.run calls.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "What happens when you open a bun:sqlite database file that does not exist yet with new Database('app.db') and default options?",
    "options": [
      "An error is thrown until you call db.exec('CREATE DATABASE app.db')",
      "Bun creates the file lazily on the first write, and reads behave as an empty table set",
      "The constructor throws ENOENT unless { create: true } is passed explicitly",
      "SQLite creates the file (and the connection works immediately); creating empty databases is the default behaviour"
    ],
    "correctIndex": 3,
    "explanation": "SQLite opens with create enabled by default: a missing file is created empty, ready for CREATE TABLE. Pass { create: false } (or readonly) if you want a missing file to be an error instead.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "What happens if a db.transaction(fn) callback itself invokes another transaction while the outer one is running in bun:sqlite?",
    "options": [
      "The inner transaction runs as a SAVEPOINT inside the outer transaction, so the outer commit/rollback still governs both",
      "Bun throws 'transaction already active' and the inner writes are discarded",
      "The inner call silently becomes a no-op and its fn never executes",
      "SQLite commits the outer transaction early, breaking atomicity for the remaining statements"
    ],
    "correctIndex": 0,
    "explanation": "Nested transaction helpers map to savepoints: an inner failure rolls back to its savepoint, and only the outermost commit makes everything durable. This keeps multi-step helpers composable.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "In bun:ffi, what JavaScript type does a signature with returns: 'u64' (or 'i64') produce?",
    "options": [
      "A regular number, silently rounded to the nearest representable double",
      "A BigInt, because 64-bit integers exceed the safe range JavaScript numbers can represent exactly",
      "A string of decimal digits that you must parse yourself",
      "A two-element [high, low] array of 32-bit integers"
    ],
    "correctIndex": 1,
    "explanation": "64-bit FFI results are converted to BigInt so no precision is lost; pass BigInt values back in likewise. 32-bit types such as i32 return ordinary numbers.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "What does the CString helper from bun:ffi do with a numeric pointer to a null-terminated C string?",
    "options": [
      "Writes a JavaScript string into newly allocated memory and returns its pointer",
      "Converts the pointer value itself into a decimal string",
      "Reads the bytes at that pointer until the terminating NUL and returns them as a JavaScript string (an empty string for a null pointer)",
      "Registers the pointer so Bun frees the C string when the garbage collector runs"
    ],
    "correctIndex": 2,
    "explanation": "CString(ptr) is the read-side convenience for char* data; writing strings uses TextEncoder.encodeInto/toArrayBuffer buffers you manage. It never allocates or frees C memory for you.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "What does importing a built-in with the node: prefix (e.g. import { join } from 'node:path') guarantee under Bun?",
    "options": [
      "That the module is downloaded from the Node.js registry on first use and cached",
      "That Bun runs the code through a translation layer to pure browser JavaScript",
      "That a TypeScript type-only stub is substituted at runtime",
      "That Node's built-in module is loaded (Bun's compatibility implementation of it), never an npm package that happens to share the name"
    ],
    "correctIndex": 3,
    "explanation": "The node: scheme forces builtin resolution, which is also why it is preferred in portable code. Bun implements these builtins natively; nothing is downloaded or transpiled away.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Under Bun, why might process.version report something like 'v24.x.x' while Bun.version reports the real Bun release?",
    "options": [
      "package.json/dependency feature checks often gate on process.version expecting a Node release, so Bun reports a compatible Node version string there and keeps its own version in Bun.version",
      "Bun embeds a real Node.js runtime used only for process.version queries",
      "process.version is cached from the last Node.js invocation on the machine",
      "Bun.version is set from the version of the last package installed with bun add -g"
    ],
    "correctIndex": 0,
    "explanation": "process.version is a compatibility shim so userland capability checks written for Node keep working; Bun.version is the truthful runtime version to branch on for Bun-specific behaviour.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility",
      "migration-from-node"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "A Node project has scripts like { \"start\": \"node dist/index.js\", \"dev\": \"node --watch src/index.ts\" }. What is the minimal Bun migration for those scripts?",
    "options": [
      "Rename every script to a Bun-specific name and delete the package.json scripts section",
      "Replace node with bun: \"start\": \"bun dist/index.js\" or just \"bun run start\", and \"dev\": \"bun --watch src/index.ts\" — the same script names keep working via bun run",
      "Keep node in the scripts but add a \"bun\" field overriding each command",
      "Bun ignores package.json scripts, so start/dev must move to a bunfig.toml tasks section"
    ],
    "correctIndex": 1,
    "explanation": "Bun is a drop-in command runner: bun run <script> executes package.json scripts exactly like npm run, and bun itself runs the files Node ran. No script renaming or extra config is needed for the common cases.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Which devDependencies typically become unnecessary after migrating a TypeScript CLI from Node to Bun?",
    "options": [
      "All devDependencies, since Bun bundles its own copies of test frameworks",
      "TypeScript itself, because bun run performs full type checking instead of tsc",
      "ts-node/tsx/esbuild-register style loaders (and often a separate transpile step), because bun run executes .ts/.tsx directly",
      "nodemon specifically, because bun run has no equivalent and watch mode is unsupported"
    ],
    "correctIndex": 2,
    "explanation": "Bun's built-in transpiler removes the need for a TS loader at runtime; type checking still belongs to tsc in CI. Watch mode is covered by bun --watch, so the other claims do not hold.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "typescript"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "In a Bun.Glob pattern, what is the difference between '*' and '**' as path segments?",
    "options": [
      "'*' matches across directories too; '**' is simply an alias kept for compatibility",
      "'**' matches exactly two path segments, where '*' matches one",
      "'*' is a literal asterisk in Glob patterns; only '**' acts as a wildcard",
      "'*' matches any characters within a single path segment (never crossing '/'), while a '**' segment matches zero or more whole path segments"
    ],
    "correctIndex": 3,
    "explanation": "Glob follows the usual minimatch semantics: * stays inside one segment, ** spans segments (so 'src/**/*.ts' also matches files directly in src/). The literal-star and fixed-count descriptions are wrong.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "What does the second (seed) argument to Bun.hash(value, seed) change about the result?",
    "options": [
      "It seeds the hash algorithm, so the same input hashes to different numbers under different seeds — useful to avoid hash-flooding collisions chosen against a known default",
      "It appends the seed to the input string before hashing, and seeding with 0 disables hashing",
      "It selects a cryptographic algorithm such as sha256 when seed is a string",
      "A nonzero seed makes Bun.hash return a hex string instead of a number"
    ],
    "correctIndex": 0,
    "explanation": "Bun.hash accepts an optional numeric seed that perturbs the (still non-cryptographic, still 32-bit) hash. It is not an algorithm selector and never makes the hash safe for passwords.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "In a dependency's package.json, what does a \"bun\" condition inside its \"exports\" map do when Bun resolves the import?",
    "options": [
      "It marks the package as Bun-only and makes other runtimes refuse to install it",
      "Bun's resolver picks the export target under the \"bun\" condition (in preference to generic/default conditions), letting packages ship a Bun-specific entry point",
      "It instructs Bun to bundle that package with Bun.build even when marked external elsewhere",
      "It restricts the package to browser bundles built with target: 'bun' at build time only"
    ],
    "correctIndex": 1,
    "explanation": "Export conditions are matched at resolution time against the active target/runtime: under Bun the bun condition wins, in a browser bundle the browser/default conditions win. No install-time restriction is implied.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "When Bun resolves a relative directory import such as import x from './lib', which fallbacks does it try after exact files?",
    "options": [
      "It immediately throws ERR_MODULE_NOT_FOUND, because directory imports are not supported",
      "It defers to node_modules lookup, treating './lib' as a package name",
      "It probes file extensions (such as .ts/.tsx/.js/.jsx/.mjs/.cjs and .json) and then directory entry points like ./lib/index.* and package.json entry fields",
      "It only tries './lib/index.js', exactly like Node's legacy CommonJS resolution"
    ],
    "correctIndex": 2,
    "explanation": "Bun's resolver is extension- and index-aware (a superset of Node ESM rules), which is why extensionless and directory imports work under bun run. It does not fall through to node_modules for relative specifiers.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "What prints? const out = await $`printf 'a\\nb\\n'`.text(); console.log(JSON.stringify(out))",
    "options": [
      "\"a\\nb\\n\" — .text() preserves stdout exactly, including the trailing newline",
      "\"a b\" — newlines in stdout are collapsed to spaces by .text()",
      "undefined — printf output goes to the shell's stderr, not stdout",
      "\"a\\nb\" — .text() returns the trimmed stdout, so the trailing newline is gone but the inner one remains"
    ],
    "correctIndex": 3,
    "explanation": ".text() collects stdout and trims surrounding whitespace, which explains the missing trailing newline; the interior newline is data, not trimming. printf writes to stdout, like echo.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "const p = Bun.spawn(['sleep', '5']); p.kill(); await p.exited; — what does p.exited resolve to, and how fast?",
    "options": [
      "It resolves quickly (not after 5s) to the kill signal, e.g. the string 'SIGTERM', since the child was terminated",
      "It resolves after the full 5 seconds with exit code 0 because kill() only requests termination at exit",
      "It rejects with an Error because killing a process makes exited reject",
      "It never resolves; a killed process must be reaped with spawnSync instead"
    ],
    "correctIndex": 0,
    "explanation": "kill() terminates the child, so exited settles immediately with the signal that ended it (SIGTERM by default) instead of an exit code. The sleep never completes.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "export const add = (a: number, b: number) => a + b; console.log(add(2, 3)); — under bun run this prints:",
    "options": [
      "undefined — arrow functions with typed parameters are erased",
      "5 — the annotations are stripped and the arrow function executes as plain JavaScript",
      "A ReferenceError, because Bun cannot find the exported binding",
      "A TypeError at startup, because numeric annotations need a runtime schema"
    ],
    "correctIndex": 1,
    "explanation": "Transpilation removes the : number annotations and runs the function normally; 2 + 3 is 5. Erasure affects types only, never the runtime values.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "const s = 'x' satisfies string; console.log(typeof s); under bun run prints:",
    "options": [
      "\"object\" — satisfies wraps the value in a type descriptor object",
      "undefined — s is erased like a type-only declaration",
      "\"string\" — satisfies leaves the value untouched, so s is still the string 'x'",
      "It throws at startup because satisfies requires tsconfig strict mode"
    ],
    "correctIndex": 2,
    "explanation": "satisfies performs no runtime transformation: the binding holds the original string. Only the compiler checks it against the type; nothing is wrapped, erased or gated on strict mode at runtime.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "test('cleanup', () => { expect(log).toEqual(['start', 'done']); }) after log.push('start'); log.push('done'); — result?",
    "options": [
      "Fails — toEqual only works for plain objects, not arrays",
      "Fails — arrays must be compared with toContainEqual element by element instead",
      "Passes only if log is frozen, otherwise toEqual compares by reference",
      "Passes — toEqual compares the array contents deeply, and both sides are ['start', 'done']"
    ],
    "correctIndex": 3,
    "explanation": "toEqual performs recursive structural equality, arrays included; reference identity is toBe's job. No freezing requirement exists.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "const f = mock((x: number) => x * 2); f(21); expect(f).toHaveBeenCalledWith(42); — what happens?",
    "options": [
      "The assertion fails — the mock was called with 21 (its argument), not with its return value 42",
      "The assertion passes — toHaveBeenCalledWith compares against return values",
      "The assertion fails at parse time because mocks cannot take typed parameters",
      "The assertion passes only after awaiting f, since mock calls are recorded asynchronously"
    ],
    "correctIndex": 0,
    "explanation": "toHaveBeenCalledWith checks recorded call arguments: f was called with 21. Typed parameters are erased before the mock records anything, and recording is synchronous.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "afterAll(() => { cleaned = true; }); test('a', () => {}); test('b', () => { expect(cleaned).toBe(false); }); — what happens?",
    "options": [
      "Test b fails because afterAll runs before every test in the file by default",
      "Both tests pass: afterAll has not run yet while test b executes, so cleaned is still false there",
      "Test b passes but cleaned is checked again after the suite and fails the whole file",
      "The file errors at collection time because afterAll must be inside a describe block"
    ],
    "correctIndex": 1,
    "explanation": "afterAll runs once after all tests in its scope complete, so during test b it has not run. It may be registered at file scope; no describe wrapper is required.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Given .env with A=1 and B=$A, under bun run what is process.env.B?",
    "options": [
      "The literal string '$A' — .env values are never expanded",
      "undefined — B is dropped because it references another variable",
      "\"1\" — Bun expands $A references in .env values using already-loaded variables",
      "An error at startup: variable expansion in .env is unsupported and crashes Bun"
    ],
    "correctIndex": 2,
    "explanation": "Bun's dotenv loader expands $VAR references in values against the environment built so far, in the dotenv tradition. B therefore ends up as '1', not the raw $A text.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "`EMPTY= bun run app.ts` (EMPTY set to empty string in the shell) with .env containing EMPTY=from-file — process.env.EMPTY is:",
    "options": [
      "\"from-file\" — .env always overrides the shell environment",
      "undefined — empty shell variables are deleted before Bun loads .env",
      "\"from-file\" only if NODE_ENV=development, otherwise empty",
      "\"\" — a variable already present in the real environment (even empty) wins over .env files"
    ],
    "correctIndex": 3,
    "explanation": "Presence, not non-emptiness, decides precedence: an exported empty variable still counts as set, so the .env value does not overwrite it. This matches the shell-wins rule for non-empty values too.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "await Bun.write('dir/sub/out.txt', 'x'); await Bun.file('dir/sub/out.txt').text(); — the second await resolves to:",
    "options": [
      "\"x\" — Bun.write created the parent directories, wrote the file, and the lazy BunFile then reads it back",
      "It rejects with ENOENT because Bun.write does not create intermediate directories",
      "\"x\" only after a Bun.sleep(0), since writes flush asynchronously on a timer",
      "The BunFile handle itself, because .text() on a just-written file short-circuits"
    ],
    "correctIndex": 0,
    "explanation": ".text() performs a real read of a file that Bun.write created (creating parent dirs automatically). No artificial delay separates writer and reader in the same process.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "const f = Bun.file('data.bin'); console.log(f.size); run when data.bin is a 4-byte file — prints:",
    "options": [
      "undefined — size is only available after awaiting .arrayBuffer()",
      "4 — BunFile.size reports the byte length from filesystem metadata without reading the contents",
      "A Promise for the size, since all BunFile reads are asynchronous",
      "The string '4 bytes', formatted for display"
    ],
    "correctIndex": 1,
    "explanation": "size is a synchronous metadata property of the lazy BunFile (stat-like), so it prints the number 4. Reading contents is the async part, not metadata.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "const r = await $`echo out; exit 3`.nothrow(); console.log(r.exitCode, r.stdout.toString()); — prints:",
    "options": [
      "The line throws anyway, because nothrow() only suppresses stderr output",
      "0 and 'out\\n' — nothrow() masks the real exit code as success",
      "3 followed by 'out\\n' — nothrow() returns the ShellOutput instead of throwing on the nonzero exit",
      "3 followed by undefined — stdout is only available when the command succeeds"
    ],
    "correctIndex": 2,
    "explanation": "nothrow() converts a nonzero exit into an inspectable result: exitCode 3 and the captured stdout 'out\\n' are both present. Without nothrow(), Bun.$ throws a ShellError instead.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "New Worker('./job.ts') with job.ts containing self.onmessage = (e) => { /* heavy CPU work */ }; main thread calls w.postMessage('go') and immediately logs 'main free' — order of events?",
    "options": [
      "The log line waits until the worker finishes, because postMessage blocks until handled",
      "An error is thrown because workers cannot run TypeScript entry files",
      "The main thread also runs the work, duplicated on both threads",
      "'main free' logs right away; the heavy work runs on the worker thread without blocking the main thread's event loop"
    ],
    "correctIndex": 3,
    "explanation": "postMessage is asynchronous fire-and-forget: the main thread continues immediately while the worker executes its onmessage concurrently. Workers accept .ts sources directly.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Main thread: const buf = new ArrayBuffer(8); w.postMessage(buf, [buf]); console.log(buf.byteLength); in the main thread — prints:",
    "options": [
      "0 — transferring the buffer detached it on the sender side, even though the worker received the intact 8 bytes",
      "8 — postMessage always clones, transfer lists are ignored by Bun",
      "8, but the buffer is frozen and any write to it throws",
      "A TypeError is thrown because ArrayBuffer transfer requires SharedArrayBuffer"
    ],
    "correctIndex": 0,
    "explanation": "A transfer list moves ownership: the sender's buffer is neutered (byteLength 0) while the worker owns the full data. SharedArrayBuffer is the non-transfer sharing mechanism and needs no postMessage transfer.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "const stream = Bun.file('big.log').stream(); const reader = stream.getReader(); const { value } = await reader.read(); — value is:",
    "options": [
      "The entire file decoded as one string, because stream() buffers internally",
      "A chunk of the file as a Uint8Array, of implementation-chosen size (not necessarily the whole file, and not a string)",
      "A BunFile representing just that chunk, which you then .text() again",
      "undefined on the first read when the file is large; chunks only start after reader.ready"
    ],
    "correctIndex": 1,
    "explanation": ".stream() yields binary chunks (Uint8Array) sized by the runtime; assembling text or a full buffer is your job via the reader or a sink. No .ready gate exists.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "for await (const chunk of Bun.file('big.log').stream()) { total += chunk.byteLength; } — total ends up equal to:",
    "options": [
      "The number of chunks, because chunk.byteLength is always 1 for file streams",
      "Only the size of the first chunk, since the loop stops after one iteration",
      "The exact byte size of big.log, summed over all chunks however the runtime decided to split them",
      "undefined, because async iteration over file streams is unsupported"
    ],
    "correctIndex": 2,
    "explanation": "Byte lengths of the chunks sum to the file size regardless of chunk boundaries, which are an implementation detail. byteLength is each chunk's real length, not a constant.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "const w = new Worker('./w.ts'); w.onmessage = (e) => console.log('got', e.data); w.postMessage({ n: 7 }); worker replies by posting 'pong' — main thread logs:",
    "options": [
      "'got' followed by the original { n: 7 } object echoed back automatically",
      "Nothing — onmessage on the main thread only fires for errors, replies need addEventListener('message')",
      "An error, because objects cannot be posted, only strings",
      "'got pong' — the handler receives an event whose data is whatever the worker posted back, here the string 'pong'"
    ],
    "correctIndex": 3,
    "explanation": "Worker messaging is symmetric event-based structured cloning: anything cloneable (including objects) can be posted both ways. onmessage is precisely the reply channel.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "bun remove cowsay in a project where cowsay is listed in dependencies and installed — afterwards:",
    "options": [
      "cowsay is gone from package.json dependencies, from bun.lock, and its folder is deleted from node_modules",
      "cowsay stays in node_modules until the next bun install, but package.json is updated immediately",
      "Only bun.lock changes; package.json is never edited by remove",
      "Bun refuses because globally installed packages cannot be removed from a project"
    ],
    "correctIndex": 0,
    "explanation": "remove updates manifest, lockfile and the installed tree in one operation, like npm uninstall. The folder is not left behind for the current session.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "package.json has \"trustedDependencies\": [\"esbuild\"] and you run bun install — what happens to esbuild's postinstall script?",
    "options": [
      "Bun still skips it; trustedDependencies only affects bun pm trust output",
      "Bun runs esbuild's lifecycle script during install, because the package is explicitly trusted in the manifest",
      "Bun runs every package's scripts because one trusted entry enables scripts globally",
      "The script runs only in global installs, not project installs"
    ],
    "correctIndex": 1,
    "explanation": "Listing a package in trustedDependencies is the declarative, committable way to approve its lifecycle scripts; unlisted packages' scripts stay blocked. Trust is per-package, not global.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./a.ts', './b.ts'], outdir: './out' }) where a.ts imports shared.ts and b.ts does not — with splitting left off, out/ contains:",
    "options": [
      "One merged file combining both entrypoints into a single bundle",
      "a.js plus a separate shared chunk file that b.js also imports at runtime",
      "Two entry outputs (a.js and b.js), each self-contained, with shared code inlined into a.js only",
      "Nothing, because multiple entrypoints require splitting: true"
    ],
    "correctIndex": 2,
    "explanation": "Without splitting each entrypoint is bundled independently (inlining what it imports); multiple entrypoints are normal and need no extra flag. Shared chunks are what splitting adds.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./i.ts'], outdir: './out', format: 'cjs' }) — out/i.js starts with module wrappers based on:",
    "options": [
      "ESM import/export syntax with a .js extension, identical to the default output",
      "An iife wrapper assigning everything to window or globalThis",
      "TypeScript declarations emitted next to the JavaScript for each module",
      "CommonJS exports/require: bundled modules use require() and module.exports instead of import/export statements"
    ],
    "correctIndex": 3,
    "explanation": "format: 'cjs' emits CommonJS so plain node/bun require() can load the bundle without type: module. Declarations are not part of Bun.build output.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "import msg from './msg.txt' with loader for .txt set to 'text' (the default in a bundle), msg.txt containing 'hi' — bundled code sees msg as:",
    "options": [
      "The string 'hi' inlined at build time",
      "A BunFile handle it must await .text() on at runtime",
      "The filename './msg.txt' as a URL string for a fetch",
      "An object { default: 'hi' } requiring destructuring in all cases"
    ],
    "correctIndex": 0,
    "explanation": "The text loader inlines file contents as a string constant (with a default export, importable as the value itself). BunFile handles are a runtime API, not what a bundled text import produces.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'ts' }).transformSync(\"import x from './x'; export const y: number = 1;\").code contains:",
    "options": [
      "require('./x') rewritten CommonJS, because the transpiler targets CJS by default",
      "\"export const y = 1;\" (types stripped) and the import statement preserved as an import, since it is valid JavaScript already",
      "Only the exported value, with imports removed as dead code",
      "The original TypeScript unchanged, because transformSync only minifies whitespace"
    ],
    "correctIndex": 1,
    "explanation": "The transpiler strips types and leaves module syntax intact (target bun/node are ESM-capable); it does not down-convert to require() or drop side-effectful imports.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'tsx', jsx: { runtime: 'automatic', importSource: 'react' } }).transformSync('<div/>;').code uses:",
    "options": [
      "React.createElement, because automatic runtime only applies inside .tsx files on disk",
      "h() calls from 'preact' regardless of importSource",
      "jsx() calls imported from 'react/jsx-runtime', because the automatic runtime emits factory calls instead of React.createElement",
      "Raw JSX left in the output for the browser to transform"
    ],
    "correctIndex": 2,
    "explanation": "The jsx options fully determine the emit for string transforms: automatic runtime + react importSource means react/jsx-runtime jsx()/jsxs() calls, in-memory or from files alike.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "FROM oven/bun:1 AS base ... final image COPY --from=base /app/node_modules ./node_modules — why copy node_modules in a separate layer?",
    "options": [
      "Because Bun cannot install into the final image; node_modules must be built in a base stage only",
      "To hide node_modules from the application at runtime, mounting it read-only",
      "So the final image skips bun install entirely even when dependencies were added",
      "Dependency layers change rarely, so Docker reuses the cached install layer unless package.json/bun.lock change, making rebuilds and deploys without dependency changes fast"
    ],
    "correctIndex": 3,
    "explanation": "Layer caching is the point: copying manifests first and installing in their own layer means only source changes rebuild the cheap top layers. New dependencies invalidate that layer and reinstall as usual.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "bun build --compile ./main.ts --outfile app && ./app prints the program output and exits 0 on a machine with no Bun installed — the binary contains:",
    "options": [
      "The bundled JavaScript plus an embedded Bun/JavaScriptCore runtime, so it executes standalone without a bun binary present",
      "Only bytecode that still shells out to a bun executable resolved from PATH at runtime",
      "A compiled native translation of the TypeScript via a C++ compiler toolchain",
      "The original main.ts with a #!/usr/bin/env bun shebang, relying on the OS to find Bun"
    ],
    "correctIndex": 0,
    "explanation": "--compile produces a single executable embedding the runtime and the bundle; it is self-contained (which is also why these binaries are comparatively large). No bun on PATH is needed.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Bun.serve({ port: 3000, fetch(req) { return new Response('port:' + req.url.includes(':3000')); } }) contacted at http://localhost:3000/x returns body:",
    "options": [
      "'port:false' — req.url never contains the port, only path and query",
      "'port:true' — the request URL string includes the :3000 authority it was sent to",
      "It throws because req.url is a URL object without includes()",
      "Body is 'port:' plus undefined, since includes() returns undefined for missing text"
    ],
    "correctIndex": 1,
    "explanation": "req.url is the full request URL string (scheme, host, port, path), so includes(':3000') is true for a request to port 3000. URL objects would need .href/.toString(), but Request.url is a string in the Fetch API.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "routes: { '/files/:name.:ext': (req) => new Response(req.params.name + '|' + req.params.ext) } — GET /files/report.pdf returns:",
    "options": [
      "'report.pdf|' — only the first :param in a segment is captured, :ext stays empty",
      "'undefined|undefined' — params require the segment to be exactly one parameter",
      "'report|pdf' — the pattern captures two parameters within one segment, split at the dot",
      "A 404, because dots in route patterns are treated as file extensions by Bun's router"
    ],
    "correctIndex": 2,
    "explanation": "Bun route patterns support multiple :params in one segment separated by literal text (here the dot); both captures populate req.params. Dots have no special suffix meaning in routes.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Bun.serve({ routes: { '/a': new Response('A') }, fetch: () => new Response('fallback') }) — GET /b returns:",
    "options": [
      "'A' — the first static route wins for every unmatched path",
      "404 with an empty body, because routes disables the fetch fallback",
      "'A' only for GET, and a hang for other methods on unmatched paths",
      "'fallback' — unmatched paths fall through to the fetch handler when one is provided"
    ],
    "correctIndex": 3,
    "explanation": "Static routes are checked first; anything they miss goes to fetch if defined (otherwise Bun answers 404). routes and fetch are complementary, not exclusive.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "const u = new URL(req.url); u.searchParams.get('q') for GET /s?q=bun+test returns:",
    "options": [
      "'bun test' — URLSearchParams decodes '+' as a space in the query string",
      "'bun+test' — searchParams returns the raw encoded query value",
      "null — '+' is invalid in a query value and get() rejects the pair",
      "'bun test' only after decodeURIComponent is applied manually to the result"
    ],
    "correctIndex": 0,
    "explanation": "searchParams.get already URL-decodes (including '+' → space per application/x-www-form-urlencoded). Applying decodeURIComponent again would double-decode, e.g. turning '%2520' wrongly.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "In the message(ws, message) handler, echoing with ws.send(message) when message arrived as text — what does the client onmessage see?",
    "options": [
      "The message broadcast to every subscribed socket including the sender",
      "A text message with the same string content, delivered only to the sender ws",
      "A Blob, because server-sent echoes always arrive binary",
      "Nothing — echoing requires ws.publish('direct', message)"
    ],
    "correctIndex": 1,
    "explanation": "ws.send targets exactly that socket and preserves the text/binary nature of the payload (a string is sent as text). Broadcasting is publish/subscribe territory.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "ws.send(new TextEncoder().encode('héllo')) from the server — the browser client receives:",
    "options": [
      "A text message 'héllo', because Bun detects UTF-8 in Uint8Array payloads",
      "An error: ws.send only accepts strings in Bun",
      "Binary data (ArrayBuffer/Blob in onmessage) decoding to the UTF-8 bytes of 'héllo', not a text message",
      "The literal string representation of the array, like '[104,195,169]'"
    ],
    "correctIndex": 2,
    "explanation": "Uint8Array payloads are sent as binary frames by design; the receiver decodes them. ws.send accepts strings, ArrayBuffers and typed arrays alike.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "A client socket calls ws.close(4001, 'going away') in Bun — what does the server's close handler observe?",
    "options": [
      "Only code 1000, because custom codes are normalised by Bun.serve",
      "The close handler never fires for client-initiated closes, only for server stops",
      "close fires with the last message text instead of the code/reason",
      "ws.close(ws, code, reason) semantics: the close callback receives code 4001 and reason 'going away' for that connection"
    ],
    "correctIndex": 3,
    "explanation": "The close(ws, code, reason) callback surfaces the peer's code and reason (4001 is in the application range 4000-4999). Client-initiated closes are the normal case.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "db.query('SELECT ? AS v').get('x') — the returned row object is:",
    "options": [
      "{ v: 'x' } — the bound parameter becomes the column value under its SELECT alias",
      "{ '?': 'x' } — columns keep their placeholder names when unaliased",
      "[ 'x' ] — .get() returns positional arrays unless .asObject is set (not a thing)",
      "null, because a SELECT without FROM cannot return a row in bun:sqlite"
    ],
    "correctIndex": 0,
    "explanation": "SQLite evaluates parameter-only SELECTs fine, and the row is a plain object keyed by column names/aliases, like every bun:sqlite row. Destructuring { v } gives 'x'.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "const insert = db.query('INSERT INTO t VALUES (?)'); insert.run(1); insert.run(2); SELECT id FROM t — the statement reuse means:",
    "options": [
      "Only the second row, because re-running a prepared statement replaces the first",
      "Two rows (1 and 2) inserted with one preparation: SQLite parses/plans once and each .run() binds fresh values",
      "An error on the second .run(): prepared statements are single-use in bun:sqlite",
      "Both runs insert the value 1, because bindings stick from the first call"
    ],
    "correctIndex": 1,
    "explanation": "Prepared statements are built to be reused with new bindings per call; that reuse is precisely their performance point. Nothing about the first binding persists into the second .run().",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "dlopen('./libm.so', { hypot: { args: ['f64', 'f64'], returns: 'f64' } }) then lib.symbols.hypot(3, 4) for the C hypot — result:",
    "options": [
      "It throws because f64 returns need FFIType.f64() constructor calls",
      "undefined until you declare the symbol with FFIType.fun first",
      "5, as a JavaScript number — f64 marshals to the JS number type in both directions",
      "A BigInt 5n, because all floating FFI results widen to BigInt"
    ],
    "correctIndex": 2,
    "explanation": "Double-precision floats map directly to JS numbers; the string type names in the signature are sufficient and no FFIType.fun wrapper is needed for a plain function. BigInt is for 64-bit integers.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Passing a JS callback into bun:ffi for a C function taking void (*cb)(int): with args declared as a callback type, the JS function receives:",
    "options": [
      "A pointer handle you must dereference with toArrayBuffer before reading the int",
      "A Promise, because callbacks cross an async boundary automatically",
      "The C function's return address as a string instead of the int value",
      "A plain JavaScript number for the int argument, invoked synchronously from the native call, e.g. cb(41) calls your (n) => ... with n === 41"
    ],
    "correctIndex": 3,
    "explanation": "FFI callbacks marshal arguments by the declared types synchronously; an int arrives as a JS number. Pointers-as-numbers only appear when the declared type is a pointer type.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "const lib = dlopen('./x.so', { f: { args: [], returns: 'void' } }); lib.close(); then lib.symbols.f() — behaviour:",
    "options": [
      "Throws an error because the library has been closed (dlclose) and its symbols are no longer callable",
      "Keeps working — close() only disables symbol enumeration, not calls",
      "Returns undefined silently, as a closed library is treated as a stub",
      "Crashes the process with a segfault that cannot be caught"
    ],
    "correctIndex": 0,
    "explanation": "close() unloads the shared library, so calling through a stale symbol is an error Bun raises rather than undefined behaviour. The safeguards exist precisely so this does not segfault.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "import { Readable } from 'node:stream'; Readable.from(['a', 'b']) consumed with for await under Bun produces:",
    "options": [
      "Nothing — node:stream is unimplemented under Bun and throws at import",
      "'a' then 'b' — Node stream interop works, async iteration yields the chunk strings",
      "A single concatenated 'ab' chunk, because Bun buffers stream reads",
      "An infinite loop of empty strings until the iterator is manually closed"
    ],
    "correctIndex": 1,
    "explanation": "Bun implements the Node streams surface used by common code, including Readable.from and async iteration. Chunks arrive per item as produced.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "const e = new EventEmitter(); e.on('x', (v) => console.log(v)); e.emit('x', 9); under Bun prints:",
    "options": [
      "Nothing — emit() is a no-op when Bun detects no I/O handle attached",
      "It throws ERR_EVENT_EMITTER_NOT_IMPLEMENTED for the 'x' event name",
      "9 — node:events EventEmitter semantics are implemented, listeners fire synchronously with the emitted arguments",
      "9, but only after an await tick because emit is scheduled asynchronously"
    ],
    "correctIndex": 2,
    "explanation": "EventEmitter emit is synchronous in both Node and Bun; the listener runs during the emit() call. No I/O handle is required for a bare emitter.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "import fs from 'node:fs'; fs.readFileSync('./cfg.json', 'utf8') under Bun:",
    "options": [
      "Throws because only the async fs/promises API is implemented in Bun",
      "Returns a Promise that must be awaited despite the Sync suffix",
      "Returns a BunFile instead of a string because node:fs is shimmed onto Bun.file",
      "Works synchronously and returns the file's contents as a string — node:fs is among the implemented built-ins"
    ],
    "correctIndex": 3,
    "explanation": "The synchronous node:fs APIs are implemented (the BunFile APIs are the idiomatic fast path, not a shim forced on node: callers). readFileSync returns the decoded string directly.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "A package.json script \"dev\": \"nodemon --exec ts-node src/index.ts\" migrated to Bun typically becomes just:",
    "options": [
      "\"dev\": \"bun --watch src/index.ts\" — Bun runs the TS entry directly and restarts it on file change, replacing both nodemon and ts-node",
      "\"dev\": \"bunx nodemon --exec bun src/index.ts\" — nodemon is still required as the watcher",
      "\"dev\": \"node --watch src/index.ts\" — script contents never change in a Bun migration",
      "\"dev\": \"bun run --transpile-only src/index.ts\" — a ts-node flag Bun kept for compatibility"
    ],
    "correctIndex": 0,
    "explanation": "bun --watch is the built-in watch-mode runner and Bun transpiles .ts on the fly, so the two external tools drop out. There is no --transpile-only ts-node emulation needed.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "jest.config.js with a ts-jest transform migrated to bun test — what happens to the transform setting?",
    "options": [
      "ts-jest must be kept and registered through a bunfig.toml [test] transform section",
      "It becomes unnecessary: bun test transpiles TS test files natively, while the Jest-style globals/matchers your tests use keep working via bun:test compatibility",
      "Bun test refuses .ts tests unless the ts-jest transform entry is renamed to bun-transform",
      "The whole config must be converted to vitest.config.ts for Bun to run the suite"
    ],
    "correctIndex": 1,
    "explanation": "No transform pipeline is needed because transpilation is intrinsic to the runtime; Jest-config concepts that matter (globals, matchers, mocks) are provided by bun:test. Writing a vitest config would be changing frameworks, not migrating.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "bun-test"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "An Express app migrated minimally to Bun keeps its routes; the smallest change to the server entry is usually:",
    "options": [
      "Rewrite every route handler to the Fetch API, because Express cannot be imported under Bun",
      "Replace express() with Bun.serve() and delete the Express dependency entirely",
      "Run the same entry with bun (bun run index.js / bun index.ts) or swap the listening call for Bun.serve — Express itself works under Bun's Node compatibility",
      "Nothing can stay: Bun has no HTTP server compatibility at all"
    ],
    "correctIndex": 2,
    "explanation": "Bun implements enough of node:http etc. for Express to run as-is; teams adopt Bun.serve incrementally for new endpoints. Claiming Express cannot even be imported contradicts its Node-compat layer.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "http-server"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "[...new Bun.Glob('*.{js,ts}').scanSync({ cwd: '.' })] in a folder with a.js, b.ts, c.json, sub/d.ts — result (order aside):",
    "options": [
      "['a.js', 'b.ts', 'sub/d.ts'] — '*' crosses into subdirectories by default",
      "['a.js', 'b.ts', 'c.json'] — brace groups match any extension in the folder",
      "[] — scanSync only works with '**' patterns",
      "['a.js', 'b.ts'] — brace expansion matches both extensions, and '*' does not descend into sub/"
    ],
    "correctIndex": 3,
    "explanation": "Braces expand to alternatives (js or ts) within one segment; descending requires '**/', and c.json matches neither alternative. scanSync is the synchronous scan variant.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Bun.hash('a') === Bun.hash('a') and Bun.hash('a') !== Bun.hash('b') (barring a genuine 32-bit collision) — this determinism makes Bun.hash suitable for:",
    "options": [
      "Cache keys, sharding and change detection within a run — fast, stable, non-cryptographic fingerprinting, never secret storage or passwords",
      "Password verification, because deterministic hashes can be compared to log in",
      "Digital signatures, since anyone can recompute the hash to verify authorship",
      "Salting, because the hash output itself serves as a random secret per app run"
    ],
    "correctIndex": 0,
    "explanation": "The default hash is a fast 32-bit fingerprint: same input, same output, trivially forgeable and collision-prone. That profile fits caches/maps, and only adversarial-machine settings demand a real KDF/hash instead.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "new Bun.Glob('SRC/*.ts').match('src/app.ts') returns false by default because:",
    "options": [
      "match() lowercases patterns but paths keep their case, so mixed-case paths never match",
      "Glob matching is case-sensitive unless the caseSensitive: false option is passed — 'SRC' does not match 'src'",
      "Glob patterns must be absolute paths; relative ones only work with scan()",
      "match() requires the pattern to start with '**/' to attempt any comparison"
    ],
    "correctIndex": 1,
    "explanation": "Glob options include caseSensitive (default true semantics): SRC/*.ts matches SRC/app.ts, not src/app.ts. match() is fully capable of relative patterns.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "With tsconfig \"paths\": { \"@lib/*\": [\"./src/lib/*\"] }, import { x } from '@lib/util' under bun run imports:",
    "options": [
      "A package literally named @lib from node_modules, because node_modules beats tsconfig paths",
      "An error: Bun does not support tsconfig paths at runtime, only tsc understands them",
      "./src/lib/util (resolved via the tsconfig paths mapping relative to the tsconfig location), with Bun's normal extension probing applied",
      "util.ts from the project root, because paths are resolved against process.cwd() regardless of tsconfig location"
    ],
    "correctIndex": 2,
    "explanation": "Bun reads tsconfig paths (and baseUrl) and applies them during runtime module resolution, anchored at the tsconfig's directory, then probes extensions as usual. Node-style packages are only consulted for bare specifiers without a paths match.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "import data from './big.json' assert { type: 'json' } (legacy syntax) or with { type: 'json' } in a Bun-run module — data is:",
    "options": [
      "The raw file text, which you must JSON.parse yourself",
      "A BunFile pointing at big.json that you await .json() on",
      "undefined — JSON imports require import attributes Bun does not yet support",
      "The parsed JSON object (the file's top-level value), loaded as a module under Bun's JSON handling"
    ],
    "correctIndex": 3,
    "explanation": "Bun supports JSON module imports natively: the default export is the parsed value. Raw text is what the 'text' loader or Bun.file().text() gives you, a different tool.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Importing a package whose package.json has \"main\": \"cjs.js\" and \"module\": \"esm.js\" — under bun run the \"module\" entry is:",
    "options": [
      "Preferred: Bun (like other modern resolvers/bundlers) favours the ESM 'module' entry over the legacy CommonJS 'main' for import statements",
      "Ignored: main always wins in every runtime, module is only a bundler hint for webpack",
      "Selected only when the importing file has a .ts extension",
      "Never used under Bun, which resolves bare specifiers straight to main"
    ],
    "correctIndex": 0,
    "explanation": "For ESM-first resolution Bun honours the module field (and exports conditions) ahead of main; main remains the fallback for require(). Extension of the importer does not gate field selection.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "How does Bun.password.verify(password, hash) know whether a stored hash was made with argon2id or bcrypt?",
    "options": [
      "You must pass the algorithm name as a third argument, otherwise verify always fails",
      "Bun re-hashes the password with every supported algorithm and accepts a match from any of them",
      "verify only supports bcrypt, so argon2id hashes must be verified with argon2's own package",
      "The algorithm is encoded in the hash string itself (PHC format for argon2, Modular Crypt Format for bcrypt), and verify detects it from the hash"
    ],
    "correctIndex": 3,
    "explanation": "Bun.password.hash embeds the chosen algorithm and its parameters in the output hash (argon2id by default). verify parses that metadata and dispatches to the matching verifier, returning a boolean. Before bcrypt, Bun also pre-hashes passwords longer than 72 bytes with SHA-512 rather than silently truncating them.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "What does incremental hashing with Bun.CryptoHasher buy you over hashing in Bun.hash?",
    "options": [
      "Collisions are impossible because CryptoHasher spreads each update over a separate thread",
      "Bun.hash works only on whole strings, while CryptoHasher accepts a secret key and computes an HMAC",
      "CryptoHasher stores the running state on disk so a crashed process can resume hashing later",
      "new Bun.CryptoHasher('sha256') accepts successive update() calls and digest() then returns the hash of everything fed in so far (Uint8Array by default, or a string such as 'hex'), so data can be hashed as it streams in"
    ],
    "correctIndex": 3,
    "explanation": "CryptoHasher is Bun's incremental cryptographic hasher: update() can be called repeatedly with strings or binary data, and digest() finalises the result, optionally as 'hex' or 'base64'. That streaming shape is what Bun.hash (a fast non-cryptographic fingerprint) does not offer, and passing a key to the constructor turns it into an HMAC.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "What does Bun.semver.satisfies(version, range) check?",
    "options": [
      "Whether the version string is a valid semver at all, ignoring the range argument",
      "Whether the running Bun version is newer than the given version",
      "Whether plain string comparison says version sorts after range alphabetically",
      "Whether a concrete version (like '1.2.3') satisfies a semver range (like '^1.0.0'), returning a boolean — '^' allows changes that do not modify the left-most non-zero component"
    ],
    "correctIndex": 3,
    "explanation": "Bun.semver implements npm-style range checking: satisfies('1.2.3', '^1.0.0') is true, while '2.0.0' does not satisfy '^1.0.0'. It is the range-matching counterpart of parsing a simple version, handy for feature-detecting a dependency or runtime version without pulling in the semver package.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "TypeScript parameter properties such as constructor(private name: string) {} are unlike plain type annotations in Bun. Why?",
    "options": [
      "They generate real runtime code: the transpiler emits this.name = name inside the constructor, creating an actual instance property",
      "They are erased along with the type, and the property silently does not exist at runtime",
      "They make the property a private #name field inaccessible from JavaScript",
      "They require a decorator helper to be emitted before the file can run"
    ],
    "correctIndex": 0,
    "explanation": "A parameter property is syntax with a runtime side effect, so Bun's transpiler cannot simply erase it: it emits the assignment that creates the property. Plain annotations, interfaces and type aliases have no runtime footprint, which is why parameter properties (and enums) behave differently after transpilation.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "A class declared abstract in TypeScript is instantiated with new Shape() in a .ts file run by Bun. What happens at runtime?",
    "options": [
      "Bun throws a TypeError because abstract classes cannot be instantiated",
      "The abstract keyword is erased like other type-only syntax, so the plain JavaScript class is created and new Shape() succeeds — Bun never type-checks the file",
      "Bun converts it to an interface and new Shape() returns a proxy object",
      "Instantiation succeeds only if the class is exported from a .d.ts file"
    ],
    "correctIndex": 1,
    "explanation": "abstract is a compile-time-only modifier, so the transpiler removes it and leaves an ordinary class. tsc would reject the instantiation, but Bun only transpiles, so the runtime happily constructs the object. This is the same reason other static errors (wrong argument types, missing methods) do not stop bun run.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "What does test.skip('name', fn) do in bun:test?",
    "options": [
      "Runs fn once to check it compiles, then reports the test as skipped",
      "Runs fn but does not count its assertions toward pass or fail",
      "Reports the test as skipped and never executes fn, so its body (and any side effects in it) does not run",
      "Defers fn until the next bun test --watch rerun"
    ],
    "correctIndex": 2,
    "explanation": "skip marks the test as intentionally not run: the runner reports it in the skipped count, and the callback is not invoked at all. That makes it the tool for parking a test whose prerequisites are unavailable, as distinct from test.todo, which records cases that were never written yet.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "How do you run only the bun:test tests whose names match a pattern, from the CLI?",
    "options": [
      "bun test --only='checkout' has no effect on names; filtering is only by file path",
      "There is no name filter: you must move matching tests into their own file",
      "bun test --grep='checkout' matches test names with that substring",
      "bun test --test-name-pattern='checkout' runs only tests whose full name matches the pattern, skipping the rest"
    ],
    "correctIndex": 3,
    "explanation": "The --test-name-pattern flag filters at run time: tests whose (possibly describe-nested) name matches the pattern execute, the others are skipped. It complements file-path arguments to bun test, which select files rather than individual tests inside them.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "NODE_ENV=production, and the project has .env, .env.local, .env.production and .env.production.local, all defining MODE. No MODE is in the shell. Which file wins under Bun?",
    "options": [
      ".env.production.local — the most specific file (.env.<NODE_ENV>.local) has the highest priority among .env files",
      ".env — the base file always overrides the others",
      ".env.local — local files beat environment-specific files",
      "Dependencies are resolved alphabetically, so .env.production wins"
    ],
    "correctIndex": 0,
    "explanation": "Bun loads .env files from least to most specific, and .env.<NODE_ENV>.local outranks .env.<NODE_ENV>, .env.local and .env — but every file still loses to a variable already present in the real environment. A production build must therefore also keep NODE_ENV set in the platform, with no pre-existing MODE, for that precedence to apply.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "A .env line reads: export GREETING=\"hi there\"  # a comment. What does Bun put in process.env.GREETING?",
    "options": [
      "The whole right-hand side including the export keyword: 'export GREETING=\"hi there\"  # a comment'",
      "hi there — the export prefix is accepted, surrounding double quotes are stripped, and a trailing comment is ignored",
      "hi there\"  # a comment — quotes are stripped only at the very end of the line",
      "undefined, because lines starting with 'export' are invalid in Bun's dotenv parser"
    ],
    "correctIndex": 1,
    "explanation": "Bun's dotenv loader accepts the conventional export prefix and strips matching single or double quotes around a value, so spaces survive intact; a # comment after the value is not part of it. The result is the plain string hi there, identical to writing GREETING=hi there.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "What does await Bun.write(Bun.stdout, Bun.file('input.txt')) do?",
    "options": [
      "Writes the BunFile's path string 'input.txt' to stdout",
      "Rejects because Bun.write only accepts on-disk destinations",
      "Streams the file's contents to the process stdout (the fast cat-style path) and resolves with the number of bytes written",
      "Copies input.txt to a file literally named 'stdout' in the working directory"
    ],
    "correctIndex": 2,
    "explanation": "Bun exposes stdin, stdout and stderr as BunFile instances, and Bun.write accepts them as destinations: writing a file to Bun.stdout is how Bun implements an efficient cat, using sendfile where available instead of reading the file into memory first. The promise resolves to the byte count written.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "What is the FileSink returned by Bun.file(path).writer() for?",
    "options": [
      "Reading a file backwards from the end in blocks",
      "Compressing written data with zlib before it reaches disk",
      "Deleting a file incrementally in chunks to avoid long blocking deletes",
      "Incremental writing: write() buffers chunks, flush() pushes buffered bytes to disk, and end() flushes and closes — forgetting end() keeps the process alive unless unref() is called"
    ],
    "correctIndex": 3,
    "explanation": "BunFile.writer() gives a FileSink for appending many chunks without reopening the file per write: chunks buffer in memory (auto-flushing at the high water mark), flush() forces bytes out, and end() finalises. Because an open sink keeps the event loop alive by default, a forgotten end() is a classic 'process will not exit' cause; unref() opts out.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "In Bun.$, what does calling .quiet() on a shell command change?",
    "options": [
      "It suppresses the command's default printing to the terminal stdout/stderr, while the awaited result still carries the captured output",
      "It prevents the command from running at all and only parses it",
      "It removes the command's stderr from the result object, keeping stdout only",
      "It makes the command run in the background without awaiting it"
    ],
    "correctIndex": 0,
    "explanation": "An awaited $ command prints its output by default; .quiet() turns that echo off. The captured stdout/stderr are still available on the result (and .text(), .json() and .lines() imply quiet), so quiet is about terminal noise, not about discarding data.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Does Bun.$ run your command through /bin/sh (or cmd.exe on Windows)?",
    "options": [
      "Yes, it spawns the platform shell and hands it a quoted command string",
      "Only for simple commands; pipes fall back to a built-in interpreter",
      "No — Bun Shell is a built-in bash-like interpreter running in the same process, with builtins such as cd, ls, rm and echo, which is why it is cross-platform",
      "It runs the command through PowerShell on every platform"
    ],
    "correctIndex": 2,
    "explanation": "Bun Shell does not invoke a system shell: it parses and executes the template with its own Rust interpreter in-process, escapes interpolated values as single literal arguments (preventing command injection), and implements common commands natively so scripts behave the same on Windows, macOS and Linux.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "A Bun Worker throws an uncaught exception in its onmessage handler. What does the main thread observe, by default?",
    "options": [
      "The main thread crashes with the same stack trace",
      "Nothing: worker errors are silently swallowed unless you poll errorCount",
      "The main thread receives an 'error' event on the Worker object (with the error/message), and keeps running — the worker itself is in an errored state",
      "Bun rethrows the error in the main thread's next microtask"
    ],
    "correctIndex": 2,
    "explanation": "Workers follow the web model: an uncaught error in worker code surfaces as an error event on the main thread's Worker handle rather than taking the host process down. Code that never listens for that event effectively ignores worker failures, which is why long-lived workers should register an error handler.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "You postMessage a function value to a Bun Worker. What happens?",
    "options": [
      "The function is cloned into the worker and can be called there",
      "The function is serialised with toString() and re-evaluated in the worker",
      "The message is queued until the worker defines a matching global function",
      "It throws a DataCloneError: functions (like DOM nodes) are not structured-cloneable, so only data can cross postMessage"
    ],
    "correctIndex": 3,
    "explanation": "postMessage uses structured clone, which copies plain data (objects, arrays, typed arrays, Maps, Dates and so on) but cannot clone behaviour: functions, symbols and class instances with methods do not survive the trip, and attempting to send a function raises a DataCloneError. Worker code must therefore be defined in the worker's own file.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "In a Bun workspaces monorepo, dependency between your own packages (root depends on packages/a by name) — how is packages/a installed into node_modules?",
    "options": [
      "As a symlink in node_modules pointing at packages/a, so edits to a are live without reinstalling",
      "As a tarball downloaded from the npm registry using a's published version",
      "As a full copy of packages/a's files, refreshed only on each bun install",
      "It is not installed; you must add a file: dependency manually"
    ],
    "correctIndex": 0,
    "explanation": "Bun links local workspace packages into node_modules as symlinks to their source directories, so the root project imports the working copy of packages/a rather than a stale snapshot. Registry copies are only used for packages that are not part of the workspace.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "What does an \"overrides\" field in the root package.json do during bun install?",
    "options": [
      "It overrides the versions of your devDependencies with the versions listed there",
      "It forces a specific version of a (usually transitive) dependency everywhere in the tree, even if a parent package's range asks for a different one",
      "It replaces the lockfile for that one package with the pinned version",
      "It makes bun install skip packages listed under overrides"
    ],
    "correctIndex": 1,
    "explanation": "overrides lets the root project dictate the version of a dependency — typically a transitive one you cannot edit directly — and Bun's installer resolves that forced version for every consumer in the tree. It is the supported escape hatch for, say, pinning a vulnerable transitive package to a fixed release.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "What does the root option of Bun.build control?",
    "options": [
      "The directory treated as the project root when computing output paths/naming, instead of the common ancestor of the entrypoints",
      "The URL prefix prepended to absolute imports in the bundle",
      "The package.json that Bun.build reads for its 'main' entry",
      "A sandbox directory outside which Bun.build refuses to read files"
    ],
    "correctIndex": 0,
    "explanation": "By default Bun.build derives output-relative paths from the entrypoints' common ancestor; root lets you set that base explicitly, which decides how nested entrypoints map into the outdir (so src/deep/index.ts can emit as deep/index.js rather than src/deep/index.js). It does not change module resolution or imports.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "How does the loader option of Bun.build differ from writing a plugin with onLoad?",
    "options": [
      "loader only renames output files; plugins are required to transform any file contents",
      "loader throws away file contents and replaces them with stubs",
      "loader maps a file extension to a built-in loader (for example { '.md': 'text' }) so matching imports use that loader, while a plugin's onLoad receives the file path and returns arbitrary contents/loader per file",
      "loader must be combined with a plugin: onLoad alone cannot return a loader name"
    ],
    "correctIndex": 2,
    "explanation": "The loader option is declarative and extension-based: it assigns Bun's built-in loaders (text, file, json, toml, and so on) to extensions. A plugin is the programmable escape hatch — its onLoad handler sees each matching path and can synthesise contents from anything, which a static extension map cannot do.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "What is a Bun macro, imported as import { getHash } from './build-info.ts' with { type: 'macro' }?",
    "options": [
      "getHash runs at bundle time on a separate thread and its (awaited) return value is inlined into the bundle in place of the call — the function itself never ships",
      "getHash is a minifier macro that only Bun.build's minify pass expands, and only in production builds",
      "getHash is executed on every call at runtime, but cached by Bun after the first call",
      "getHash must be a pure function of its arguments; macros that do I/O are rejected"
    ],
    "correctIndex": 0,
    "explanation": "A macro import marks a function as bundle-time code: Bun's transpiler calls it while building (macros may be async and may read files, run git, or fetch), serialises the JSON-compatible result, and splices it into the AST where the call appeared. Code inside node_modules may not invoke macros, but your own code may import them from packages.",
    "docUrl": "https://bun.sh/docs/bundler/macros",
    "topics": [
      "transpiler",
      "bundler"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "You cross-compile on macOS with bun build --compile --target=bun-linux-x64 ./main.ts. What did you produce?",
    "options": [
      "A macOS binary that also runs on Linux through a compatibility layer",
      "A standalone Linux x86-64 executable that runs on Linux machines without Bun installed — and does not run on your Mac",
      "A shell script that downloads Bun on first run on any OS",
      "A fat binary containing both macOS and Linux builds, selecting at launch"
    ],
    "correctIndex": 1,
    "explanation": "--target with --compile selects the OS/architecture the single-file executable is built for: bun-linux-x64 yields a Linux binary embedding the Bun runtime, runnable on Linux hosts with no Bun install. Cross-compilation is precisely about producing an artifact your build machine may be unable to execute.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "A Bun.serve fetch handler falls off the end and returns undefined (never returns a Response). What does the client get?",
    "options": [
      "An empty 200 response with no body",
      "The request hangs until idleTimeout closes the connection",
      "A 500 error response — Bun.serve expects a Response (or a promise of one) from fetch, and returning nothing is a handler error",
      "Bun serves index.html from the working directory as a fallback"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve's fetch contract is Request-in, Response-out: returning undefined violates it and Bun responds with a 500 error rather than hanging the socket. Fallthrough behaviour belongs in the routes object (where fetch is the fallback), not in a fetch that returns nothing.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Bun.serve has routes: { '/search': ... }. A request arrives for /search?q=bun. Does the route match?",
    "options": [
      "No — the whole URL including the query string must equal the route key",
      "Only if fetch also returns undefined for that request",
      "Only with a trailing-wildcard route '/search*'",
      "Yes — route matching uses the pathname, so the query string is ignored for matching (read it via new URL(req.url).searchParams)"
    ],
    "correctIndex": 3,
    "explanation": "Routes match on the request path component only; the query string never participates in matching, which is why '/search' matches '/search?q=bun' and the handler reads q from the URL object. Pattern segments like :params are likewise extracted from the pathname.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing",
      "http-server"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "What does the websocket idleTimeout option of Bun.serve (websocket: { idleTimeout: ... }) do?",
    "options": [
      "Closes WebSocket connections that stay idle (no frames) longer than the configured time, in seconds (0 disables the timeout)",
      "Delays the WebSocket handshake until the first message arrives",
      "Pauses ping/pong heartbeats between server and client",
      "Limits how long a ws.send() call may block before dropping the message"
    ],
    "correctIndex": 0,
    "explanation": "idleTimeout bounds how long an upgraded WebSocket may sit silent before Bun reaps it, mirroring the HTTP idleTimeout for plain requests. Long-lived but chatty connections are unaffected; connections that go quiet past the limit are closed with the usual close event.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "You need SQLite foreign-key enforcement in bun:sqlite. What is true of PRAGMA foreign_keys?",
    "options": [
      "It is on by default once any table declares a REFERENCES clause",
      "It is a per-connection setting that is off by default, so you enable it once per Database with db.exec('PRAGMA foreign_keys = ON')",
      "It must be written into the database file header by the sqlite3 CLI before Bun can use it",
      "Bun enables it automatically for databases opened with { strict: true }"
    ],
    "correctIndex": 1,
    "explanation": "SQLite keeps foreign-key enforcement off by default for historical compatibility, and the pragma is per-connection state, not a property stored in the file. A bun:sqlite app that relies on REFERENCES for integrity must run PRAGMA foreign_keys = ON on its connection (a transaction/db.exec call), or enforce the checks in code.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "In bun:sqlite, what JavaScript values come back for INTEGER, REAL and NULL columns?",
    "options": [
      "INTEGER as a string, REAL as a string, NULL as undefined",
      "INTEGER and REAL as strings, NULL as null, so callers must parse numbers themselves",
      "INTEGER and REAL as JavaScript numbers, and SQL NULL as null (not undefined) — BLOBs are the exception, arriving as Uint8Array",
      "INTEGER as number, REAL as number only until it exceeds 2^53, then as a string"
    ],
    "correctIndex": 2,
    "explanation": "bun:sqlite maps SQLite storage classes to natural JS types: integers and reals become numbers, text becomes strings, NULL becomes null, and BLOBs become Uint8Array. Because null is distinct from undefined here, 'v === null' is the reliable SQL-NULL test on returned rows.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "You declare an FFI argument as 'cstring' and pass a JavaScript string. What does bun:ffi do with it?",
    "options": [
      "It passes a pointer to the JS string's internal UTF-16 storage, which the C function may retain after returning",
      "It rejects strings and requires a Uint8Array of ASCII bytes",
      "It interns the string like a C string literal, handing out a permanent shared pointer",
      "It encodes the string as UTF-8 into a temporary NUL-terminated buffer that lives for the duration of the call and is freed afterwards — the C side must not retain the pointer"
    ],
    "correctIndex": 3,
    "explanation": "Passing a JS string to a cstring parameter makes Bun marshal a temporary, NUL-terminated UTF-8 copy for the call and release it when the call returns. C code that stashes the char* for later use therefore reads freed memory; persistent strings must be allocated and managed explicitly (for example with a writable ArrayBuffer you control).",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "dlopen('./missing.so', { f: {...} }) from bun:ffi, where missing.so does not exist. When does the failure surface?",
    "options": [
      "Immediately: dlopen throws an error at load time because the library cannot be opened — symbol access is never reached",
      "Lazily, on the first call through lib.symbols.f",
      "Only when lib.close() is called",
      "Never: Bun substitutes empty stub functions for missing libraries"
    ],
    "correctIndex": 0,
    "explanation": "dlopen actually opens the shared library, so a missing or unloadable path fails right there with a thrown error. That fail-fast behaviour is why path resolution (relative to the working directory, or absolute) matters at startup rather than at first native call.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Under Bun, does import { readFileSync } from 'fs' (without the node: prefix) work?",
    "options": [
      "No — Bun only honours the node: prefix and treats bare 'fs' as an npm package named fs",
      "Yes — bare built-in names like 'fs', 'path' and 'events' resolve to the same built-ins as their node:-prefixed forms (the prefix just makes the intent explicit and bypasses node_modules shadowing)",
      "Only inside CommonJS files using require('fs')",
      "Only in bundled output; bun run rejects unprefixed built-ins"
    ],
    "correctIndex": 1,
    "explanation": "Bun resolves Node built-ins with or without the node: prefix, mirroring Node's own behaviour for core module names. The prefix remains good practice because it unambiguously selects the built-in over any userland package that happens to share the name.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "What does awaiting once(emitter, 'event') from node:events give you under Bun?",
    "options": [
      "A promise that resolves with the emitter's 'newListener' registration info the next time any listener is added",
      "An array of every value the event has ever been emitted with, queued since process start",
      "A promise resolving to an array of the arguments of the next emission of 'event' — the promise-based equivalent of emitter.once, rejecting if the emitter errors first",
      "The emitter itself, returned synchronously for chaining"
    ],
    "correctIndex": 2,
    "explanation": "node:events' once() wraps the EventEmitter callback API in a promise: it resolves with the next emission's arguments array and rejects on an 'error' emission, so async code can await events without hand-rolled Promise constructors. Bun implements the same Node semantics.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Migrating an ESM Node app that used __dirname via fileURLToPath(import.meta.url): what changes under Bun?",
    "options": [
      "__dirname is still undefined in ESM; the fileURLToPath workaround must be kept verbatim",
      "Bun removes __dirname entirely and only import.meta.dir exists",
      "__dirname works in CommonJS files only; ESM files must use import.meta.dirname (Node 21+ spelling)",
      "Bun provides __dirname (and __filename) as globals in modules including ESM, so the migrated code can use them directly — though import.meta.dir remains the portable spelling"
    ],
    "correctIndex": 3,
    "explanation": "Unlike Node's ESM, Bun injects the familiar __dirname/__filename globals into modules, which is why a lot of CJS-era code runs unmodified. import.meta.dir is the standardised equivalent and the better long-term habit, but the migration does not require rewriting every __dirname usage.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "migration-from-node",
      "node-compatibility"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "What does running plain `bun` with no arguments (and no TTY script) give you, as a migration target for `node`?",
    "options": [
      "An interactive REPL evaluating JavaScript/TypeScript with Bun globals available — the direct analogue of opening node's REPL",
      "A usage error listing subcommands, because bun requires a file argument",
      "A blank process that exits immediately with code 0",
      "The Bun.bundler watch UI"
    ],
    "correctIndex": 0,
    "explanation": "Bare `bun` opens Bun's REPL, mirroring bare `node`: you can evaluate expressions, try Bun.file/Bun.$ interactively, and import modules. It is the quickest sanity check when migrating, before touching any project files.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Bun.Glob scan options include onlyFiles. What is its default, and what changes when you set onlyFiles: false?",
    "options": [
      "Default false; directories are included unless you opt in to files-only results",
      "Default true; scan() returns only files, and onlyFiles: false additionally returns matching directories as entries",
      "Default true, but onlyFiles: false makes scan() return absolute paths instead",
      "onlyFiles controls whether hidden dotfiles are scanned, independent of directories"
    ],
    "correctIndex": 1,
    "explanation": "onlyFiles defaults to true, so a scan yields files only — matching directory names are traversed but not emitted. Setting it false includes the directories themselves in the results, which is what you want when the pattern is meant to enumerate a tree rather than just its leaves. Dotfiles are governed separately by the dot option.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "In Bun.Glob's extended patterns, what do the prefixes in '@(a|b)', '+(a|b)', '?(a|b)' and '!(a|b)' mean?",
    "options": [
      "They are literal: parentheses in a pattern are always literal characters",
      "They only work in scan(), never in match()",
      "@(a|b) matches exactly one of a/b, +(a|b) one or more, ?(a|b) zero or one, and !(a|b) matches anything in the segment except a/b",
      "They are regex capture groups, and match() returns the captured text"
    ],
    "correctIndex": 2,
    "explanation": "Bun.Glob supports extglob-style quantifiers: a ?, *, +, @ or ! directly before a parenthesised alternation says how many of the alternatives may appear — @ is exactly one, + is one-or-more, ? is zero-or-one, and ! negates. Bare parentheses without such a prefix are literal, and match() still returns a boolean, never captures.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "package.json contains \"imports\": { \"#util\": \"./src/util.ts\" }. What does import x from '#util' do under Bun?",
    "options": [
      "Fails: #-prefixed specifiers are only for TypeScript paths, not package.json imports",
      "Imports util.ts from node_modules under the scoped name #util",
      "Resolves the private subpath mapping relative to the package.json containing the imports field, loading ./src/util.ts",
      "Treats '#util' as a URL fragment and returns an empty module"
    ],
    "correctIndex": 2,
    "explanation": "The imports field defines private subpath mappings (specifiers starting with #) scoped to the package that declares them. Bun resolves '#util' through that map to ./src/util.ts, giving an alias that is internal to the package and cannot be imported by downstream consumers — the standardised answer to bare tsconfig paths for intra-package imports.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Unlike Node ESM (which rejects it), what does import { x } from './util.ts' do under Bun?",
    "options": [
      "Loads ./util.ts directly: Bun accepts explicit .ts/.tsx extensions, transpiles the file, and does not need extension probing for that specifier",
      "Errors with ERR_UNKNOWN_FILE_EXTENSION, because Bun requires extensionless imports",
      "Loads util.ts only when the importing file is also TypeScript",
      "Redirects to util.js if both util.ts and util.js exist"
    ],
    "correctIndex": 0,
    "explanation": "Bun permits (and its docs habitually use) explicit TypeScript extensions in import specifiers when running source directly — no probing, no compiler pass. Pure Node ESM would refuse the .ts extension outright, so code written for `bun run` is not always runnable under plain node without a loader.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution",
      "typescript"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "What is import.meta.main in Bun, and where is it true?",
    "options": [
      "true when the module is the entrypoint being run (bun run entry.ts), and false in modules that entrypoint imports",
      "true in any module whose file name contains 'main'",
      "An object describing the main thread's event loop",
      "true only when NODE_ENV is not production"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.main is Bun's entrypoint test: it is true only in the top-level module the bun process started from, and false in everything that module imports. That makes the idiomatic 'run as script vs import as library' guard — if (import.meta.main) { /* CLI code */ } — work without comparing import.meta.path to Bun.main by hand.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "A TypeScript namespace containing values, namespace NS { export const x = 1; }, is run by Bun. What exists at runtime?",
    "options": [
      "Nothing: namespaces are erased entirely, like interfaces",
      "Only an ambient declaration, accessible solely through NS.x types",
      "A real JavaScript object NS with x === 1: value-containing namespaces emit runtime code, the namespace analogue of enums",
      "A class named NS that must be instantiated before x can be read"
    ],
    "correctIndex": 2,
    "explanation": "Namespaces that contain values are not type-only syntax, so the transpiler emits an object (merged via an IIFE in the classic output) holding the exported values — exactly like enums, and unlike interfaces or aliases which vanish. Type-only namespaces, by contrast, leave nothing behind.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "A beforeEach hook is declared inside describe('A', ...) in bun:test. Which tests does it wrap?",
    "options": [
      "Every test in the file, regardless of describe",
      "Only the first test declared after it in that describe",
      "Tests later marked concurrent in the same file",
      "Only the tests inside describe('A') (including nested describes) — tests in sibling describes are unaffected"
    ],
    "correctIndex": 3,
    "explanation": "Hooks registered inside a describe block are scoped to that block's subtree: they run around each test in 'A' and its nested describes, but not around tests in other describes of the same file. Declaring the hook at file top level is what makes it apply file-wide.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "In Bun.$, what does $.env({ FOO: 'bar' }) (called on the $ function itself, not a single command) do?",
    "options": [
      "Changes the default environment for all subsequent $ commands (a per-command .env({...}) still overrides it for that one command), without mutating process.env",
      "Sets FOO in process.env for the whole Bun process, permanently",
      "Only affects the very next command, then reverts to process.env",
      "Passes FOO as a command-line argument to the next shell builtin"
    ],
    "correctIndex": 0,
    "explanation": "$.env() sets Bun Shell's ambient environment: commands inherit it by default (instead of a copy of process.env), a chained .env() on one command overrides it locally, and $.env() with no arguments resets it. It does not write into process.env itself.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Bun.file('data.json', { type: 'application/json' }) — what does the second argument change?",
    "options": [
      "It forces Bun.file to parse the file as JSON immediately",
      "It does nothing unless the file also exists; type is ignored for missing files",
      "It overrides the MIME type guessed from the extension, so f.type reports application/json (with charset appended as applicable) regardless of the actual file name",
      "It sets the Content-Type Bun will use when the file is written back with Bun.write"
    ],
    "correctIndex": 2,
    "explanation": "file.type is normally guessed from the path's extension (falling back to text/plain;charset=utf-8), and the { type } option overrides that guess — the standard trick for extensionless temp files or payloads whose real type you know. It affects the BunFile's reported type (and thus Response headers built from it), not how the bytes are read.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Inside a Bun.$ template you want command substitution: the output of one command inserted into another. Which syntax works?",
    "options": [
      "Backtick substitution as in bash: $`echo `echo hi`` (nested backticks)",
      "$(...) syntax, e.g. $`echo $(printf hi)` — Bun uses the raw template strings, so nested backticks are literal text, not substitution",
      "${$`echo hi`.text()} is the only substitution mechanism",
      "Both work identically; Bun parses nested backticks as substitution"
    ],
    "correctIndex": 1,
    "explanation": "Bun Shell follows bash's $(...) command substitution, inserting the inner command's output as text (so REV=$(git rev-parse HEAD) works inside a multi-line $ script). Nested backticks cannot work because $ receives the template's raw strings — the delimiters you would need for substitution terminate the outer template.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "A Bun Worker and the main thread both declare let counter = 0. If the main thread increments its copy, what does the worker's counter see?",
    "options": [
      "The updated value: workers share the main thread's heap by default",
      "Updated value, but only after the next postMessage round-trip synchronises memory",
      "0, unchanged: each Worker runs in its own realm/heap, and values cross only by (structured-cloned) messages — there is no shared mutable state",
      "Whatever value the worker declared in its own file last, shared via process.env"
    ],
    "correctIndex": 2,
    "explanation": "Workers are isolated contexts with their own globals and heap; the only bridge is postMessage's structured clone, which copies data (or transfers buffers). Incrementing a same-named variable on the main thread therefore has zero effect inside the worker — state must be sent explicitly with each message.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Root package.json declares \"workspaces\": [\"packages/*\"]. What does that tell Bun's installer?",
    "options": [
      "Every directory matching packages/* is a workspace package: its deps are installed from the root, and the packages are linked into node_modules by name",
      "Only packages/a is a workspace; the glob is invalid and install treats the rest as prod dependencies",
      "Bun will publish each matched package to the registry on install",
      "The glob is ignored by Bun; workspaces must be listed one by one"
    ],
    "correctIndex": 0,
    "explanation": "The workspaces array (globs allowed) registers each matched directory as a member package: a root bun install installs the union of all members' dependencies into the hoisted root node_modules and symlinks the members by name. Members also share one lockfile at the root.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Bun.build is given format: 'iife' (with a globalName). What shape does the output bundle take?",
    "options": [
      "A CommonJS bundle that assigns module.exports",
      "An ESM bundle with import/export statements, split per entrypoint",
      "One file wrapped in an immediately-invoked function expression, exposing its exports as properties of the named global (e.g. window continuity for classic <script> tags), with top-level names kept private",
      "A bundle that cannot run without a loader, like .wasm modules"
    ],
    "correctIndex": 2,
    "explanation": "IIFE format is for environments with no module system: Bun wraps the whole bundle in (function(){ ... })() so internal declarations cannot collide with the page, and globalName names the object the entrypoint's exports are attached to. It is the legacy-browser-script counterpart of the esm and cjs formats.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "With the classic JSX runtime (jsx: { runtime: 'classic' }), what does Bun's transpiler emit for <div>hi</div>?",
    "options": [
      "A native DOM call such as document.createElement('div')",
      "Calls to the configured factory/fragment, by default React.createElement('div', null, 'hi'), requiring React (or your factory) to be in scope",
      "Static HTML strings concatenated at build time",
      "A call to the automatic runtime's jsx() helper imported from react/jsx-runtime"
    ],
    "correctIndex": 1,
    "explanation": "Classic runtime means classic semantics: JSX compiles to factory calls — React.createElement and React.Fragment by default, or whatever jsx.factory/jsx.fragment configure — and that identifier must exist at runtime. The automatic runtime instead emits jsx() calls imported from a jsx-runtime module, which is what 446's sibling options describe.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "bun build --compile turns server.ts into one executable. What else must you do about a data.txt file the app reads at runtime via Bun.file('./data.txt')?",
    "options": [
      "Nothing: --compile embeds the entire project directory, including data.txt, into the binary",
      "Nothing, if data.txt is imported anywhere in the bundle; otherwise place/import it so it is bundled — files merely read from disk by path are not embedded automatically",
      "Nothing: compiled executables read sibling files from the original build machine path",
      "--compile fails unless every runtime-read file is listed in package.json files"
    ],
    "correctIndex": 1,
    "explanation": "A compiled executable embeds the bundled JavaScript (and assets pulled in through the module graph, like imported files/text), but a file opened by path at runtime is expected to exist next to the binary on the target machine. Deploying only the binary therefore works only if such files are imported into the bundle or shipped alongside it.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "filesystem"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "A Bun.serve fetch handler returns new Response(readableStream) where the stream enqueues chunks over time. What does the client experience?",
    "options": [
      "The chunks streamed progressively as they are enqueued (chunked transfer), without Bun buffering the whole body first",
      "Bun rejects non-string/non-BunFile Response bodies with a 500",
      "Bun collects the entire stream before sending anything, negating streaming",
      "Only the first chunk is sent; the rest are dropped when the handler returns"
    ],
    "correctIndex": 0,
    "explanation": "A ReadableStream is a valid Response body in Bun.serve: the runtime pumps whatever the stream enqueues straight to the socket, so long-lived or generator-produced bodies reach the client incrementally. That — not returning a pre-built string — is the streaming-response path on Bun's web-standard APIs.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server",
      "workers-and-streams"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "routes: { '/greet/:name': ... } receives GET /greet/Jane%20Doe. What is req.params.name?",
    "options": [
      "'Jane%20Doe' — params are raw slices of the pathname",
      "'Jane Doe' — route params extracted by Bun are URL-decoded before you read them",
      "'Jane+Doe' — %20 is converted to a plus sign",
      "undefined: encoded characters make the route fail to match, falling through to fetch"
    ],
    "correctIndex": 1,
    "explanation": "Bun decodes path parameters when populating req.params, so %20 arrives as a real space and %2F would arrive as a slash inside the single segment value. Applications that need the raw form can read it back from new URL(req.url).pathname, but the documented param value is the decoded one.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Inside a plain HTTP (non-WebSocket) Bun.serve fetch handler, how do you broadcast to every socket subscribed to topic 'news'?",
    "options": [
      "ws.publish('news', msg) — callable from any handler, including fetch",
      "server.publish('news', msg) on the Bun.serve server object; ws.publish is the equivalent available inside a websocket handler for one socket's context",
      "Bun.publish('news', msg) on the Bun global",
      "There is no server-side broadcast; each socket must be tracked and sent to individually"
    ],
    "correctIndex": 2,
    "explanation": "server.publish(topic, data) sends to all subscribers of the topic from outside a socket handler — the HTTP-handler (or plain code) counterpart of ws.publish inside websocket callbacks. Both fan out over Bun's pub/sub subscriptions without you tracking individual socket objects.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets",
      "http-server"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "bun run app.ts alpha beta, and app.ts contains console.log(JSON.stringify(Bun.argv.slice(2))). What prints?",
    "options": [
      "\"bun run app.ts alpha beta\" — slice(2) keeps the full command line",
      "\"alpha\" — slice(2) keeps only the first user argument",
      "\"app.ts alpha beta\" — slice(2) removes only node/bun and run",
      "[\"alpha\",\"beta\"] — Bun.argv is [bunPath, scriptPath, ...userArgs], so slice(2) is exactly the user-supplied arguments"
    ],
    "correctIndex": 3,
    "explanation": "Bun.argv[0] is the bun executable, Bun.argv[1] is the entry script path, and the user's own arguments follow — which is why argv.slice(2) is the standard idiom for CLI flags and positionals. JSON.stringify of that slice prints [\"alpha\",\"beta\"] and nothing else.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "app.ts: import './lib.ts'; console.log('app', import.meta.main);  lib.ts: console.log('lib', import.meta.main); — running bun run app.ts prints:",
    "options": [
      "lib false, then app true — imports evaluate before the entry module's own body, and import.meta.main is true only in the entrypoint module",
      "app true, then lib false",
      "lib true, then app true — main propagates to imports",
      "app false, then lib false — import.meta.main is always false under bun run"
    ],
    "correctIndex": 0,
    "explanation": "Module evaluation runs lib.ts first, where import.meta.main is false because lib.ts was imported, not launched; the entry module app.ts then runs its body with import.meta.main === true. That asymmetry is exactly what the 'if (import.meta.main) run CLI' pattern relies on.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "class P { constructor(private x: number) {} } const p = new P(5); console.log(p.x); — under bun run this prints:",
    "options": [
      "undefined, because private parameter properties are erased like other type syntax",
      "5 — the parameter property generates this.x = x at runtime, and TypeScript's private is a compile-time-only restriction that Bun does not enforce",
      "A TypeError: x is not accessible outside the class",
      "5 only after adding a getter, since Bun emits #x private fields"
    ],
    "correctIndex": 1,
    "explanation": "Parameter properties are the exception to erasure: Bun emits a real this.x = x assignment, so the property exists and holds 5. The private keyword, however, is purely a tsc-level access rule, so reading p.x in plain JavaScript-flavoured execution works — no #field is created.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "const arr = [1, 2] as const; arr.push(3); console.log(arr.join(',')); — under bun run this prints:",
    "options": [
      "1,2 — as const freezes the array, so push silently does nothing",
      "An error at startup: Bun type-checks as const and rejects push on a readonly tuple",
      "1,2,3 — as const is erased at runtime (the array is a plain mutable array), and Bun performs no type checking of the push",
      "1,2,3,undefined — push appends but join exposes a hole"
    ],
    "correctIndex": 2,
    "explanation": "as const only narrows the type to a readonly tuple; at runtime it emits nothing, leaving an ordinary array that push can mutate. tsc would flag the push, but Bun only transpiles, so the program runs and prints 1,2,3. Nothing is frozen — Object.freeze would be needed for that.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "let ran = false; test.skip('later', () => { ran = true; }); — after bun test, ran is and the test is reported as:",
    "options": [
      "true, and failed because skipped tests still execute their bodies",
      "true, and passed — skip only hides the test from the summary",
      "undefined at the point of assertion because the file is skipped wholesale",
      "false, and reported as skipped — the callback is never invoked"
    ],
    "correctIndex": 3,
    "explanation": "test.skip registers the case without running it: bun test counts it as skipped and the body — including the ran = true assignment — never executes. That is the difference from a test that runs and is then ignored, and from test.todo cases that were never written.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "bun test --test-name-pattern='add' on a file with test('add works', ...) (passing) and test('delete works', () => { throw ... }) — what happens?",
    "options": [
      "Only 'add works' runs and passes; 'delete works' is skipped by the name filter, so the run exits 0",
      "Both run; the filter only renames the output, so the throwing test fails the run",
      "Neither runs, because --test-name-pattern requires a file argument too",
      "'delete works' runs first alphabetically regardless of the pattern"
    ],
    "correctIndex": 0,
    "explanation": "The name pattern selects tests before execution: 'add works' matches and passes, 'delete works' does not match and is reported skipped, so its throw never happens and the exit code reflects only the selected tests. File path selection and name-pattern selection compose: path picks files, pattern picks tests within them.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": ".env contains the line: export GREETING=\"hi there\" — and app.ts logs process.env.GREETING under bun run. It prints:",
    "options": [
      "export GREETING=\"hi there\" — the line is taken literally",
      "hi there — export is accepted, quotes are stripped, and the inner space is preserved",
      "\"hi there\" including the quote characters",
      "undefined — lines beginning with export are skipped by Bun's parser"
    ],
    "correctIndex": 1,
    "explanation": "Bun's dotenv parser accepts the conventional export prefix and strips one layer of matching quotes around the value, so the space inside survives and the quotes do not. The result is the bare string hi there, exactly as if the line read GREETING=hi there.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "const out = await $`echo $FOO`.env({ ...process.env, FOO: 'bar' }).text(); console.log(out); — with FOO unset in the shell, this prints:",
    "options": [
      "bar — .env({...}) on this one command supplies FOO=bar to its environment, overriding the inherited process.env for that command",
      "(empty line) — shell variables in $ templates always come from the literal template text, not .env()",
      "An error: .env() may only be called on the $ function itself, not per command",
      "$FOO — the shell echoes the unexpanded variable name"
    ],
    "correctIndex": 0,
    "explanation": "A per-command .env({...}) replaces the environment that single command starts with, so echo sees FOO=bar even though the parent process has no FOO. Spreading process.env first is the usual pattern when you want inheritance plus overrides; the parent process.env itself is untouched.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "hi.txt contains exactly hi (2 bytes). const n = await Bun.write(Bun.stdout, Bun.file('hi.txt')); console.log('bytes:', n); — output is:",
    "options": [
      "Nothing on stdout except 'bytes: 2' as a return value printed by the runtime",
      "An error thrown synchronously because Bun.stdout is read-only as a destination",
      "hi.txt printed to stdout, and bytes: 2 logged",
      "hi written to stdout by Bun.write, running the bytes: 2 log line — n resolves to the 2 bytes written"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write accepts Bun.stdout as a destination and streams the BunFile there (the sendfile-backed cat path), resolving with the byte count written. So the terminal shows hi from the write itself, followed by the console.log line reporting 2.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "const w = Bun.file('out.txt').writer(); w.write('a'); w.write('b'); w.end(); — afterwards out.txt contains:",
    "options": [
      "ab — the FileSink buffers both writes and end() flushes and closes the file with both chunks in order",
      "only b — each write() replaces the buffered content",
      "a — only the first chunk is flushed; end() discards the rest",
      "An empty file — write() requires await before anything is buffered"
    ],
    "correctIndex": 0,
    "explanation": "FileSink.write() appends chunks to its internal buffer (auto-flushing at the high-water mark), and end() flushes whatever remains and closes the file. Two writes followed by end() therefore produce the concatenation ab, with no reopening of the file between chunks.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "console.log(Bun.file('blob', { type: 'application/json' }).type); — prints:",
    "options": [
      "text/plain;charset=utf-8 — the { type } option is ignored for extensionless paths",
      "application/json;charset=utf-8 — the explicit type option overrides the extension-based guess (whose fallback would be text/plain)",
      "application/json — exactly, with no charset ever appended",
      "undefined — type is only available after the file is read"
    ],
    "correctIndex": 1,
    "explanation": "Bun.file's second argument overrides the MIME type guessed from the extension; Bun reports the supplied type with its charset suffix, as in its own documentation example (\"application/json;charset=utf-8\"). Without the option, an extensionless path falls back to text/plain;charset=utf-8.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "const r = await $`echo hi`.quiet(); console.log(JSON.stringify(r.stdout.toString())); — the terminal shows:",
    "options": [
      "hi printed by the shell command, then the JSON line — quiet() is a no-op when awaited",
      "Nothing at all: quiet() also discards the captured stdout on the result",
      "Just \"hi\\n\" logged — the command's own echo is suppressed by quiet(), but r.stdout still holds hi plus newline",
      "An error: quiet() may not be combined with destructuring stdout"
    ],
    "correctIndex": 2,
    "explanation": "quiet() only stops Bun Shell from echoing the command's output to your terminal; the awaited result still carries stdout as a Buffer. So the sole output is the JSON.stringify line, showing \"hi\\n\" — note the trailing newline is present in the raw buffer (only .text() trims it).",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "const data = await $`echo '{\"n\": 5}'`.json(); console.log(data.n); — prints:",
    "options": [
      "{\"n\": 5} — .json() returns the raw stdout string for you to parse",
      "undefined — .json() reads the last package.json instead of stdout",
      "An error: shell output with quotes cannot be JSON-parsed by Bun",
      "5 — .json() parses stdout as JSON and .text()-style trimming does not apply"
    ],
    "correctIndex": 3,
    "explanation": "Bun Shell's .json() reads the command's stdout and parses it as JSON, returning the resulting object, so data.n is the number 5. It is the shell counterpart of .text() (string) and .blob() (Blob), and like them it implies quiet output.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "w1.ts and w2.ts each contain: let n = 0; self.onmessage = () => { n++; self.postMessage(n); }; Main posts to both workers, then posts to the first again. The replies are:",
    "options": [
      "1 from w1, 1 from w2, then 2 from w1 — each worker has its own n starting at 0",
      "1, 2, 3 — the workers share one counter through the main thread's heap",
      "1, 1, 1 — postMessage copies n by value so increments never accumulate",
      "w2 never replies: only the first-created worker receives messages"
    ],
    "correctIndex": 0,
    "explanation": "Each Worker is an isolated realm with its own copy of n. The first post bumps each worker's private counter to 1; the second post to w1 bumps only w1's counter to 2, while w2 stays at 1. Sharing such a counter would require sending the value back and forth in messages.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Monorepo: packages/a/package.json is { \"name\": \"a\", \"version\": \"1.0.0\", \"main\": \"index.js\" }, root depends on \"a\": \"*\", and you run bun install then import x from 'a'. What loads?",
    "options": [
      "The published a@1.0.0 tarball downloaded from the registry",
      "packages/a/index.js via the node_modules/a symlink Bun creates for the local workspace package",
      "An error until a is published, because workspaces cannot satisfy registry ranges",
      "node_modules/a/index.js as a hard copy refreshed at install time"
    ],
    "correctIndex": 1,
    "explanation": "Because a is a member of the workspace (matched by the root workspaces declaration/top-level layout), Bun installs it as a symlink from node_modules/a to packages/a rather than fetching a registry copy. Edits inside packages/a are therefore live in the root project without reinstalling.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Root package.json has \"overrides\": { \"lodash\": \"4.17.21\" } and a dependency requires lodash ^3.0.0. After bun install, the lodash in node_modules is:",
    "options": [
      "3.x — overrides only warn about the mismatch, the parent range still wins",
      "Not installed at all — overrides remove conflicting transitive dependencies",
      "4.17.21 — the root override forces that exact version for every consumer in the tree, superseding the parent's ^3.0.0 range",
      "Two copies side by side: 3.x nested and 4.17.21 hoisted"
    ],
    "correctIndex": 2,
    "explanation": "overrides is an instruction to the resolver: wherever lodash appears in the dependency graph, version 4.17.21 is used, even though the parent package declared ^3.0.0. That is its purpose — patching a transitive dependency you do not control, with the trade-off that the parent then runs against a major version it did not ask for.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./main.ts'], outdir: './out', format: 'iife', globalName: 'MyApp' }) where main.ts has export const answer = 42. The emitted bundle:",
    "options": [
      "Is an ESM file whose importers must use import statements",
      "Contains top-level export const answer that a classic <script> tag can read directly",
      "Fails, because iife format cannot expose exports at all",
      "Wraps everything in an IIFE and assigns the exports onto the MyApp global, so window.MyApp.answer is 42 with no top-level exports in the file"
    ],
    "correctIndex": 3,
    "explanation": "IIFE output is a single self-contained script: Bun wraps the bundle in an immediately-invoked function (keeping internals private) and attaches the entrypoint's exports to the global named by globalName. A plain <script src> include therefore receives MyApp.answer without any module syntax.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./i.ts'], outdir: './out', loader: { '.md': 'text' } }) where i.ts does import md from './note.md' and note.md contains '# Title'. The bundled code sees md as:",
    "options": [
      "The string '# Title' — the loader option maps the .md extension to Bun's text loader, so the import inlines the file's contents as a string",
      "An object { default: '# Title', loader: 'text' } that must be destructured",
      "The parsed output of a markdown-to-HTML conversion",
      "A runtime Bun.file('note.md') that reads the disk when the bundle runs"
    ],
    "correctIndex": 0,
    "explanation": "loader: { '.md': 'text' } assigns the built-in text loader to .md files for this build, so importing note.md yields its raw contents as a string constant in the bundle. No plugin is needed because an existing loader already does the job; plugins earn their keep when contents must be synthesised or transformed.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'jsx', jsx: { runtime: 'classic' } }).transformSync('const el = <div>hi</div>;').code contains:",
    "options": [
      "A document.createElement('div') call generated by the classic runtime",
      "React.createElement(\"div\", null, \"hi\") (the default classic factory/fragment) — the identifier React must be in scope at runtime",
      "A call to jsx() imported from react/jsx-runtime",
      "The literal string '<div>hi</div>' passed through unchanged"
    ],
    "correctIndex": 1,
    "explanation": "Classic runtime compiles JSX to factory calls with the default React.createElement/React.Fragment unless jsx.factory/jsx.fragment say otherwise. The automatic runtime would instead emit jsx() calls backed by an imported runtime module — confusing the two is why code transpiled with classic fails with 'React is not defined' in scope-free modules.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "build-info.ts: export function answer() { return 42; }  main.ts: import { answer } from './build-info.ts' with { type: 'macro' }; console.log(answer()); — after bun build ./main.ts, the bundle contains:",
    "options": [
      "import { answer } preserved, resolved at runtime",
      "The macro function body copied next to the call",
      "console.log(42) with the macro replaced by its return value 42 inlined — the function itself does not appear in the bundle",
      "A runtime call to answer() that Bun's runtime can never satisfy, failing at startup"
    ],
    "correctIndex": 2,
    "explanation": "Macros run during bundling: Bun calls answer() on its macro thread, serialises the returned 42, and splices it into the AST in place of the call. The bundled output therefore already contains the literal 42 — performing the function's work (file reads, git, fetch) at build time is precisely the point.",
    "docUrl": "https://bun.sh/docs/bundler/macros",
    "topics": [
      "transpiler",
      "bundler"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "On a Mac you run: bun build --compile --target=bun-linux-x64 ./main.ts --outfile app — then ./app on the Mac and ./app on a Linux box. Results:",
    "options": [
      "./app runs on both; --target only affects optimisation flags",
      "./app runs on the Mac; on Linux it fails because it needs Bun installed",
      "Both fail: cross-compiled binaries are crippled placeholders",
      "./app cannot execute on the Mac (it is a Linux x86-64 ELF), but runs on the Linux machine with no Bun installed"
    ],
    "correctIndex": 3,
    "explanation": "--target=bun-linux-x64 with --compile produces a standalone Linux executable embedding the Bun runtime for that platform. Your Mac cannot execute a Linux ELF, while a Linux host runs it directly — cross-compilation trades local runnability for shipping artifacts to the deployment OS.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Handler: fetch() { const s = new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode('a')); c.enqueue(new TextEncoder().encode('b')); c.close(); } }); return new Response(s); } — the client body is:",
    "options": [
      "ab — both enqueued chunks are streamed to the client and concatenated by the HTTP client",
      "a — only the first chunk before the handler returns is sent",
      "An empty body, because Response from a stream requires Bun.serve's streaming:false option",
      "The literal text [object ReadableStream]"
    ],
    "correctIndex": 0,
    "explanation": "new Response(stream) is a streaming body: Bun pumps each enqueued chunk to the socket as it arrives and terminates the body at close(), so the client reassembles 'a' + 'b' into ab. Returning the stream does not wait for it to finish before responding — that is the point of streaming responses.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server",
      "workers-and-streams"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "routes: { '/greet/:name': req => new Response(req.params.name) } — GET /greet/Jane%20Doe returns body:",
    "options": [
      "Jane%20Doe — params carry the raw encoded segment",
      "Jane Doe — the extracted param is URL-decoded before it reaches req.params.name",
      "Jane+Doe — %20 is decoded as a plus",
      "A 404 from the fallback handler, because %20 does not match :name"
    ],
    "correctIndex": 1,
    "explanation": "Route param extraction URL-decodes the segment value, so %20 becomes a real space in req.params.name and the response body is 'Jane Doe'. The raw encoded form remains available in the request URL if a handler ever needs it.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Two WebSocket clients are subscribed to 'news'. An HTTP fetch handler runs server.publish('news', 'hello'). What do the clients observe?",
    "options": [
      "Nothing: server.publish only works inside a websocket message handler",
      "Only the client whose upgrade request most recently called server.publish",
      "Both clients receive a message with data 'hello', even though publish was called from an HTTP handler with no ws in scope",
      "An error: publish requires at least one ws argument"
    ],
    "correctIndex": 2,
    "explanation": "server.publish(topic, data) on the Bun.serve server object fans out to every socket subscribed to that topic, from any code that holds the server reference — HTTP handlers included. Inside a websocket handler the same fan-out is available as ws.publish(topic, data).",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets",
      "http-server"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "db.exec('PRAGMA foreign_keys = ON'); CREATE TABLE child(parent_id INTEGER REFERENCES parent(id)); then INSERT INTO child VALUES (999) with no parent 999 — the insert:",
    "options": [
      "Succeeds silently, because bun:sqlite enforces references only for tables created with { strict: true }",
      "Succeeds, but logs a warning — bun:sqlite never throws constraint errors",
      "Stores NULL in parent_id instead of 999",
      "Throws a constraint error (FOREIGN KEY constraint failed) and inserts nothing, now that enforcement is enabled on this connection"
    ],
    "correctIndex": 3,
    "explanation": "With PRAGMA foreign_keys = ON executed on the connection, SQLite checks REFERENCES clauses on every write, so inserting a child row pointing at a nonexistent parent throws instead of persisting a dangling reference. Without the pragma, the same insert would happily succeed — the classic SQLite footgun this line exists to avoid.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "db.query('SELECT NULL AS v').get() in bun:sqlite returns:",
    "options": [
      "{ v: null } — SQL NULL maps to JavaScript null on returned rows",
      "{ v: undefined } — bun:sqlite uses undefined for NULL columns",
      "{ v: '' } — NULL becomes the empty string",
      "{} — NULL columns are omitted from row objects entirely"
    ],
    "correctIndex": 0,
    "explanation": "bun:sqlite materialises NULL as null (numbers for INTEGER/REAL, strings for TEXT, Uint8Array for BLOB, null for NULL), so the row is { v: null } and 'v' in row is true. Code distinguishing missing columns from present-but-NULL should test against null, not undefined.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "dlopen('./libx.so', { len: { args: ['cstring'], returns: 'i32' } }) for a C size_t-like int len(const char*), then lib.symbols.len('hello') — result:",
    "options": [
      "Throws: cstring arguments must be Uint8Array, JS strings are rejected",
      "5 — Bun marshals 'hello' into a temporary NUL-terminated UTF-8 buffer for the call, and the C function returns its length",
      "The pointer value of the temporary buffer, as a number",
      "9 — the JS string's UTF-16 code units are passed through including a NUL"
    ],
    "correctIndex": 1,
    "explanation": "A 'cstring' parameter marshals a JavaScript string into a temporary NUL-terminated UTF-8 buffer valid for the duration of the call; the C len function therefore sees hello and returns 5. The buffer is freed on return, so C code must copy anything it needs to keep.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "const lib = dlopen('./does-not-exist.so', { f: { args: [], returns: 'void' } }); console.log('loaded'); — what happens?",
    "options": [
      "'loaded' prints, and the error appears only when lib.symbols.f is first called",
      "'loaded' prints and missing symbols become no-op stubs",
      "dlopen throws immediately (cannot open the library), so 'loaded' never prints",
      "Process exits silently with code 0 before the log line"
    ],
    "correctIndex": 2,
    "explanation": "dlopen opens the shared library eagerly: a nonexistent path throws at the dlopen call, before any symbol access. Code that wants to tolerate an optional native library must wrap dlopen itself in try/catch and fall back to a pure-JS implementation.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "import { readFileSync } from 'fs'; console.log(readFileSync('./cfg.json', 'utf8')); under bun run (cfg.json exists) — result:",
    "options": [
      "Error: module not found 'fs' — the node: prefix is mandatory under Bun",
      "Reads node_modules/fs instead and fails if no such package is installed",
      "undefined — bare 'fs' resolves but is an empty stub",
      "The file's contents as a string — bare built-in names resolve to the same implementations as node:fs"
    ],
    "correctIndex": 3,
    "explanation": "Bun resolves core built-ins both bare ('fs', 'path') and node:-prefixed, with identical implementations, so readFileSync returns the file text exactly as the node:fs spelling would. The prefix is a clarity/shadowing guard, not a requirement for the import to work.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "const e = new EventEmitter(); const p = once(e, 'x'); e.emit('x', 9); console.log(JSON.stringify(await p)); — prints:",
    "options": [
      "[9] — once() resolves with an array of the next emission's arguments",
      "9 — once() resolves with the single argument unwrapped",
      "undefined — once() only resolves if a listener was attached via e.once first",
      "[\"x\",9] — once() includes the event name in the payload"
    ],
    "correctIndex": 0,
    "explanation": "node:events once() returns a promise for the next emission, resolving with the arguments array ([9] here) rather than a bare value. That array shape mirrors rest parameters, so `const [value] = await once(emitter, 'x')` is the idiomatic destructure.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "In an ESM .ts file run by Bun: console.log(typeof __dirname); — prints:",
    "options": [
      "'undefined' — like Node ESM, Bun leaves __dirname unset in modules",
      "'string' — Bun provides __dirname (__filename) as globals even in ESM modules, the string being the containing directory",
      "'object' — __dirname is a URL object under Bun",
      "It throws ReferenceError: __dirname is not defined in ESM scope"
    ],
    "correctIndex": 1,
    "explanation": "Bun injects the CommonJS-era __dirname/__filename globals into every module, ESM included, so typeof __dirname is 'string' and the value is the source file's directory. Node ESM would be undefined here and force the fileURLToPath(import.meta.url) dance that Bun code can skip.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "server.ts logs 'started v1'. You launch bun --watch run server.ts, then edit the log line to 'started v2' and save. What happens?",
    "options": [
      "Nothing: --watch only watches test files, not run targets",
      "An error is printed and the process exits on the first file change",
      "Bun detects the change, terminates the old process and reruns server.ts, logging 'started v2' — the built-in nodemon replacement",
      "The edit is loaded into the running process without restart, so the old handler keeps serving the v1 code"
    ],
    "correctIndex": 2,
    "explanation": "bun --watch run <entry> watches the entry's module graph, restarts the process on changes, and reruns it from the top — so the saved edit produces a fresh 'started v2' execution. It is the direct replacement for wrapping the server in nodemon/ts-node during development.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Folder contains a.txt and directory sub/. [...new Bun.Glob('*').scanSync({ cwd: '.', onlyFiles: false })] includes:",
    "options": [
      "Only a.txt — scanSync always filters directories regardless of onlyFiles",
      "Only sub — '*' matches the directory name preferentially",
      "Nothing: '*' with onlyFiles:false is an invalid combination",
      "Both 'a.txt' and 'sub' — with onlyFiles disabled, matching directories are returned as entries alongside files"
    ],
    "correctIndex": 3,
    "explanation": "onlyFiles defaults to true and would hide sub; setting it false makes scanSync emit matching directories too, so the '*' scan over the folder yields both the file a.txt and the directory sub. Match patterns and options compose: '*' selects the names, onlyFiles decides which kinds of entries survive.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "const g = new Bun.Glob('@(a|b).ts'); console.log(g.match('b.ts'), g.match('c.ts')); — prints:",
    "options": [
      "true false — @(a|b) is extglob 'exactly one of', so b.ts matches and c.ts does not",
      "true true — @(...) is a capture group that matches any single character",
      "false false — parentheses are literal in Bun glob patterns",
      "true false, but match() returns the captured 'b' and undefined instead of booleans"
    ],
    "correctIndex": 0,
    "explanation": "The @ prefix quantifies the alternation as exactly-one-of: 'b.ts' satisfies @(a|b) followed by .ts, 'c.ts' does not. match() returns booleans (true/false), never capture text — pattern syntax (including extglob) affects only which strings match.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "package.json: \"imports\": { \"#util\": \"./src/util.ts\" }. src/util.ts exports const x = 1. import { x } from '#util' in a sibling module under bun run — x is:",
    "options": [
      "An error: #-specifiers require a bundler plugin under Bun",
      "1 — the private imports mapping resolves '#util' to ./src/util.ts relative to that package.json",
      "undefined — imports fields are only honoured by TypeScript, not at runtime",
      "The contents of node_modules/#util if present, else 1"
    ],
    "correctIndex": 1,
    "explanation": "Bun implements the standard imports-field subpath mapping: '#util' is looked up in the nearest package.json's imports map and resolved to ./src/util.ts, so x === 1. The mapping is private to that package — downstream consumers cannot import '#util' from outside it.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "util.ts contains export const x = 7. entry.ts: import { x } from './util.ts'; console.log(x); — under bun run this prints:",
    "options": [
      "An error: explicit .ts extensions are rejected, imports must be extensionless",
      "undefined — the .ts specifier resolves to a type-only stub",
      "7 — Bun loads the explicitly-named .ts file directly, transpiling it, with no extension probing needed",
      "7 only if a util.js also exists as the real runtime file"
    ],
    "correctIndex": 2,
    "explanation": "Bun accepts explicit .ts (and .tsx/.js/.jsx) extensions in relative imports and loads that exact file, transpiled on the fly. The extensionless style works too via probing, but the explicit form is unambiguous — and is valid Bun code even though plain Node ESM would reject the .ts extension.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution",
      "typescript"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "const h = new Bun.CryptoHasher('sha256'); h.update('hello'); console.log(h.digest('hex').slice(0, 8)); — prints:",
    "options": [
      "b94d27b9 — that is SHA-256 of 'hello world', so update() appended a hidden suffix",
      "An object dump like Uint8Array(32) [...] — digest('hex') is ignored",
      "The empty string — digest() must be awaited first",
      "2cf24dba — the first 8 hex chars of SHA-256('hello'), returned because digest('hex') finalises the hasher as a hex string"
    ],
    "correctIndex": 3,
    "explanation": "CryptoHasher.update() feeds 'hello' into SHA-256 and digest('hex') returns the full lowercase hex digest, whose beginning is the well-known 2cf24dba for 'hello'. The b94d27b9 prefix belongs to 'hello world' — a word boundary difference update() would faithfully hash if present.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing",
      "runtime-apis"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "const hash = await Bun.password.hash('pw'); console.log(await Bun.password.verify('pw', hash)); — prints:",
    "options": [
      "true — hash() defaults to argon2id with a fresh salt encoded into the hash string, and verify() detects the algorithm from the hash and confirms the match",
      "false — verify needs the original params object passed a second time",
      "The hash string itself — verify returns the stored hash on success",
      "An error: Bun.password is synchronous-only"
    ],
    "correctIndex": 0,
    "explanation": "Bun.password.hash generates a salted argon2id hash (algorithm and cost parameters embedded in the PHC string), and verify() parses that metadata, recomputes, and resolves to true for the correct password. No algorithm argument is needed at verify time because the hash carries it.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "namespace NS { export const x = 1; } console.log(NS.x); — under bun run this prints:",
    "options": [
      "undefined — namespaces are erased, so NS does not exist at runtime",
      "1 — a value-containing namespace emits a real runtime object NS holding its exported values",
      "A TypeError: NS is not exported to the global scope",
      "An error at startup: Bun does not support namespaces"
    ],
    "correctIndex": 1,
    "explanation": "Because the namespace declares a value, the transpiler emits an actual NS object (the classic IIFE-merge pattern) with x = 1, so NS.x reads 1 at runtime. Only purely type-level namespaces vanish during transpilation; value namespaces behave like enums in this respect.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "let n = 0; describe('A', () => { beforeEach(() => { n++; }); test('a1', () => console.log('a1', n)); test('a2', () => console.log('a2', n)); }); describe('B', () => { test('b1', () => console.log('b1', n)); }); — bun test logs, in order:",
    "options": [
      "a1 1, a2 1, b1 1 — the scoped hook runs once for the whole file",
      "a1 0, a2 0, b1 0 — hooks registered in a describe never run",
      "a1 1, a2 2, b1 2 — the describe-scoped beforeEach increments n before each of A's tests only; B's test runs no hook (n stays 2, it is not reset)",
      "a1 1, a2 2, b1 3 — the hook is file-global and also wraps B's test"
    ],
    "correctIndex": 2,
    "explanation": "The beforeEach lives inside describe('A'), so it runs before a1 (n becomes 1) and again before a2 (n becomes 2). B's b1 is outside that scope: no hook runs for it, but n is a shared outer variable that nothing resets, so it still reads 2. Hook scoping controls which tests trigger the hook, not a copy of outer state per describe.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "const fn = mock(() => 7); fn(); fn.mockClear(); expect(fn).toHaveBeenCalledTimes(0); console.log(fn()); — what happens?",
    "options": [
      "The expect fails: mockClear() also removes the implementation, so the call count assertion is checked against a stub that throws",
      "fn() returns undefined and the call count is 2 — mockClear() is a no-op in bun:test",
      "An error: mockClear is not a bun:test API and the line throws TypeError",
      "The expect passes (call history reset to zero) and fn() then returns 7 (implementation kept), printing 7"
    ],
    "correctIndex": 3,
    "explanation": "mockClear() empties the mock's recorded calls/results while leaving the implementation in place: the zero-call expectation passes, and calling fn() afterwards still returns 7 (recording one fresh call). Removing the implementation as well is mockReset's job in the Jest-compatible API.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "$.env({ FOO: 'global' }); const out = await $`echo $FOO`.text(); console.log(out); const out2 = await $`echo $FOO`.env({ FOO: 'local' }).text(); console.log(out2); — prints:",
    "options": [
      "global, then local — $.env() sets the shell's ambient default, and a per-command .env() overrides it for that command only",
      "(empty), then local — ambient $.env applies only to commands without their own .env()",
      "global, then global — per-command .env() is ignored once $.env() was called",
      "An error: $.env may be called only once per process"
    ],
    "correctIndex": 0,
    "explanation": "Calling .env() on the $ function itself establishes Bun Shell's default environment ('global' here); chaining .env() onto a single command layers 'local' over that default for that command alone. Neither call writes into process.env, and $.env() with no arguments resets the shell default.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "await Bun.write('tmp.txt', 'x'); await Bun.file('tmp.txt').delete(); console.log(await Bun.file('tmp.txt').exists()); — prints:",
    "options": [
      "true — delete() only removes the BunFile reference, not the file",
      "false — delete() unlinks the file, and exists() then resolves false for the same path",
      "It throws: delete() on an existing file is an error in Bun",
      "0 — exists() returns the file size after deletion"
    ],
    "correctIndex": 1,
    "explanation": "BunFile.delete() removes the underlying file from disk; a fresh Bun.file('tmp.txt') afterwards reports exists() === false (and size 0), because each BunFile is just a lazy path reference. Deleting is the one mutating operation on the otherwise read-oriented BunFile.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "const out = await $`echo $(printf hi)`.text(); console.log(out); — prints:",
    "options": [
      "`echo hi` — backticks and $(...) are both literal in Bun Shell templates",
      "$(printf hi) — command substitution is unsupported in Bun.$",
      "hi — $(...) runs printf, inserts its output hi into the outer echo command, whose trimmed stdout .text() returns",
      "An error: nested commands are not allowed inside $ templates"
    ],
    "correctIndex": 2,
    "explanation": "Bun Shell implements bash-style $(...) substitution: the inner printf hi runs, its stdout ('hi') is spliced into the outer command line, echo prints it, and .text() returns the trimmed result 'hi'. Nested backticks would not work — the raw template ends at the inner backtick — which is why $(...) is the substitution form.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "const w = new Worker('./w.ts'); w.onmessage = (e) => console.log('got', e.data); w.terminate(); w.postMessage('go'); — the console shows:",
    "options": [
      "got go — terminate() only pauses the worker until the next message",
      "got go, then the process hangs because a terminated worker cannot exit",
      "An error thrown synchronously by the postMessage line itself",
      "Nothing from onmessage — terminate() stops the worker thread immediately, so the later postMessage is never answered"
    ],
    "correctIndex": 3,
    "explanation": "worker.terminate() kills the worker thread outright: no further messages are processed and its onmessage/postMessage pair goes silent, so the 'got' line never prints. Graceful shutdown would require the worker to reply to a stop message before termination.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "console.log(Bun.semver.satisfies('1.2.3', '^1.0.0'), Bun.semver.satisfies('2.0.0', '^1.0.0')); — prints:",
    "options": [
      "true false — 1.2.3 is within ^1.0.0 (>=1.0.0 <2.0.0), while 2.0.0 crosses the major boundary the caret range forbids",
      "true true — ^1.0.0 means '1.x or newer' with no upper bound",
      "false false — satisfies() expects (range, version) argument order",
      "1.2.3 2.0.0 — satisfies returns the matched version string"
    ],
    "correctIndex": 0,
    "explanation": "A caret range ^1.0.0 admits any version from 1.0.0 up to (but not including) 2.0.0, so 1.2.3 satisfies it and 2.0.0 does not, and Bun.semver.satisfies returns plain booleans in (version, range) order. It is the same range logic package managers use for dependency resolution.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./src/deep/index.ts'], root: './src', outdir: './out' }) emits the bundle at:",
    "options": [
      "./out/index.js — root makes Bun.build flatten entrypoints to their file names",
      "./out/deep/index.js — output paths are computed relative to root ('./src'), so src/ is stripped and deep/ survives",
      "./out/src/deep/index.js — root is prepended to the output path",
      "./src/deep/index.js — root replaces outdir as the destination"
    ],
    "correctIndex": 1,
    "explanation": "root sets the base directory output paths are relativised against: with root './src', the entrypoint ./src/deep/index.ts lands at out/deep/index.js. Without it, Bun would use the entrypoints' common ancestor — here the same './src', but for multiple entrypoints spread across directories root gives you explicit control over that mapping.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "NODE_ENV=production in the shell (MODE unset there). .env has MODE=base, .env.production has MODE=prod and .env.production.local has MODE=prod-local. Under bun run, process.env.MODE is:",
    "options": [
      "base — .env always loads last and wins over environment-specific files",
      "prod — .env.<NODE_ENV> outranks .env.<NODE_ENV>.local",
      "prod-local — .env.production.local is the most specific file and loads with the highest priority among .env files",
      "undefined — MODE must be exported in the shell to be read at all"
    ],
    "correctIndex": 2,
    "explanation": "Files load from least to most specific and later values replace earlier ones, so .env.production.local wins with 'prod-local' when NODE_ENV=production and the shell provides no MODE. Any MODE already in the real environment would beat all four files, but here the shell leaves it unset.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "main.ts does await Bun.file('./data.txt').text() at startup. You bun build --compile ./main.ts --outfile app, copy only app to a fresh machine, and run it. Startup:",
    "options": [
      "Prints data.txt's contents — --compile embeds every file in the project directory automatically",
      "Prints an empty string and continues normally, because text() on a missing BunFile resolves '' rather than throwing",
      "Fails at build time: --compile refuses entrypoints that read files from disk paths",
      "The awaited .text() rejects (ENOENT from the missing path) at startup — the file was never embedded, only the bundled code was"
    ],
    "correctIndex": 3,
    "explanation": "A compiled executable embeds the JS bundle (plus assets imported through the module graph), not arbitrary files the program opens by path at runtime. Copying only the binary to a machine without data.txt leaves that BunFile pointing at a nonexistent path, and because BunFile creation is lazy the failure surfaces when the awaited .text() read hits ENOENT. The intended fix is to import the asset into the bundle or ship the file alongside the binary.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "filesystem"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Server websocket handler calls ws.close(1000, 'bye'). The browser client's close event observes:",
    "options": [
      "code 1000 with reason 'bye' — close(code, reason) delivers exactly those values to the peer's close event",
      "code 1006 (abnormal closure) with empty reason — custom codes are stripped by Bun",
      "No close event: the client socket stays open until its own idle timeout",
      "code 1000 with reason 'bye', but only if the client first sends a ping"
    ],
    "correctIndex": 0,
    "explanation": "ws.close(code, reason) initiates the WebSocket closing handshake carrying the given code and reason; the browser peer's close event surfaces code 1000 and reason 'bye'. Calling close() with no arguments defaults that code to 1000 with an empty reason.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "What does `Bun.nanoseconds()` return, and what is it for?",
    "options": [
      "A monotonic nanosecond timestamp for measuring elapsed time without clock jumps",
      "A wall-clock Date string in milliseconds",
      "A random seed for Math.random()",
      "The current Unix epoch in seconds"
    ],
    "correctIndex": 0,
    "explanation": "Bun.nanoseconds() reads a monotonic clock, so differences between two calls measure elapsed time reliably even if the system clock is adjusted.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "What does `Bun.deepEquals(a, b)` do differently from a hand-written JSON.stringify comparison?",
    "options": [
      "It only compares object identity with ===",
      "It performs a fast structural deep-equality check, treating values like NaN as equal to themselves",
      "It serializes both values and compares the strings, key order included",
      "It always returns false for nested objects"
    ],
    "correctIndex": 1,
    "explanation": "Bun.deepEquals compares structure directly and handles cases such as NaN that a naive === or stringify comparison gets wrong.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "What does `Bun.peek(promise)` give you without awaiting a new promise chain?",
    "options": [
      "A cancelled version of the promise",
      "A synchronously thrown rejection for any input",
      "The resolved value if the promise has already fulfilled, or the promise itself if it is still pending",
      "Only string inputs converted to UTF-16"
    ],
    "correctIndex": 2,
    "explanation": "Bun.peek unwraps an already-settled promise in place; for a pending promise it hands the promise back so callers can still await it.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "What does `Bun.resolveSync(specifier, parent)` do?",
    "options": [
      "Downloads the package from the npm registry",
      "Transpiles the module and returns its code",
      "Deletes a stale entry from the module cache",
      "Synchronously resolves a module specifier to an absolute file path, like the resolver used by bun run"
    ],
    "correctIndex": 3,
    "explanation": "Bun.resolveSync exposes Bun's own module resolution: give it a specifier and a parent path and it returns where that module would load from.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "What build identifier does `Bun.revision` expose?",
    "options": [
      "The short Git commit hash of the Bun build that is running",
      "The semantic version number of your project",
      "The operating system kernel revision",
      "The revision of the currently running script"
    ],
    "correctIndex": 0,
    "explanation": "Bun.revision identifies the exact source build, which is useful in bug reports alongside Bun.version.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Under Bun, what does `process.execPath` point to when you run `bun run app.ts`?",
    "options": [
      "The app.ts entry file",
      "The Bun binary itself, not the app.ts file",
      "The node binary Bun downloaded",
      "The current working directory"
    ],
    "correctIndex": 1,
    "explanation": "process.execPath is the executable that is actually running the code, so under Bun it is the bun binary path.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Which statement about the `Bun` global is correct?",
    "options": [
      "It is a standard ECMAScript global every engine provides",
      "It is injected by Vite into every browser bundle",
      "It is provided by the Bun runtime and is not available in a plain browser page",
      "It is only available inside bun:test"
    ],
    "correctIndex": 2,
    "explanation": "Bun.* APIs exist because the Bun runtime puts them there; browser-targeted code that references Bun needs a guard or a different target.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "What can you do with `Bun.stdin` in a CLI tool?",
    "options": [
      "Write data to the terminal as stderr",
      "Read the script file back from disk",
      "Spawn a child process",
      "Read piped standard input as text, bytes or a stream"
    ],
    "correctIndex": 3,
    "explanation": "Bun.stdin exposes standard input for CLI tools, for example `await Bun.stdin.text()` when input is piped in.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Why does Bun expose both `globalThis.Bun` and a bare `Bun` identifier in modules?",
    "options": [
      "They refer to the same runtime-provided global object",
      "They are two different objects that must be kept in sync",
      "globalThis.Bun is an empty placeholder in modules",
      "The bare Bun identifier only exists in CommonJS"
    ],
    "correctIndex": 0,
    "explanation": "Bun installs a single global object reachable as globalThis.Bun and as the bare Bun binding in Bun-run code.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "What does `Object.hasOwn(Bun, 'version')` evaluate to under bun run?",
    "options": [
      "false, because version lives only on the prototype",
      "true",
      "It throws a TypeError",
      "Only true in bun:test"
    ],
    "correctIndex": 1,
    "explanation": "Bun.version is an own property of the Bun global, so Object.hasOwn reports true.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "What does the file extension `.mts` tell Bun's loader about a TypeScript file?",
    "options": [
      "Treat it as an ES module regardless of package.json \"type\"",
      "Always transpile it to CommonJS",
      "Type-check it before running",
      "Reject it unless tsconfig allows ESM"
    ],
    "correctIndex": 0,
    "explanation": "The .mts/.cts extensions force module format in the transpiler, mirroring TypeScript and Node conventions.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "What does the file extension `.cts` tell Bun's loader?",
    "options": [
      "Treat it as an ES module",
      "Treat it as a CommonJS module",
      "Strip JSX before transpiling",
      "Run it only inside bun:test"
    ],
    "correctIndex": 1,
    "explanation": "Just as .mts forces ESM, .cts forces CommonJS transpilation for that file.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "What happens at runtime to a TypeScript `implements` clause on a class?",
    "options": [
      "It generates a runtime interface check in the constructor",
      "It throws if a required method is missing",
      "It is erased completely; the class simply runs",
      "It converts the class to an interface"
    ],
    "correctIndex": 2,
    "explanation": "implements is pure type-level information, so Bun's transpiler deletes it and no runtime check remains.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "How does a `private` keyword field differ from a `#private` field at runtime under Bun?",
    "options": [
      "Both create inaccessible fields",
      "`private` fields are deleted from the instance",
      "`#field` is erased and `private` is enforced",
      "`private` is erased (still a normal property); `#field` is real runtime privacy"
    ],
    "correctIndex": 3,
    "explanation": "Only #-prefixed fields get engine-enforced privacy; TypeScript accessibility modifiers exist only in types.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "What is the runtime effect of a `readonly` modifier on a class property or array?",
    "options": [
      "None; the value stays mutable in JavaScript",
      "It freezes the object with Object.freeze",
      "It makes assignments throw at runtime",
      "It converts the array to a Uint8Array"
    ],
    "correctIndex": 0,
    "explanation": "readonly is a compile-time contract that Bun erases, so plain JavaScript mutability applies.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "What does a definite-assignment assertion `let x!: number` do at runtime?",
    "options": [
      "It assigns undefined to x immediately",
      "Nothing; it only tells the type checker x will be assigned before use",
      "It declares x as a global",
      "It throws until x is first assigned"
    ],
    "correctIndex": 1,
    "explanation": "The ! assertion is type-only syntax that disappears during transpilation.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Why must generic arrow functions in .tsx files usually write `<T,>` instead of `<T>`?",
    "options": [
      "Bun rejects generics without a trailing comma everywhere",
      "The comma enables runtime generic instantiation",
      "`<T>` would be parsed as a JSX element start; the trailing comma forces a type-parameter reading",
      "It is a stylistic rule only for .ts files"
    ],
    "correctIndex": 2,
    "explanation": "In JSX-capable files `<T>` looks like a tag, so `<T,>` disambiguates a generic parameter list.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "What happens to a function overload list (multiple signatures, one implementation) under Bun?",
    "options": [
      "All signatures become runtime validators",
      "Calling with a non-overload type throws",
      "Overloads are kept as comments that execute",
      "Only the implementation survives; the overload signatures are erased"
    ],
    "correctIndex": 3,
    "explanation": "Overload signatures are types, so the transpiled output keeps just the single implementation function.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "What does Bun do with a type-only import such as `import type { User } from './types'` at runtime?",
    "options": [
      "It erases the import entirely; no module is loaded for it",
      "It loads the module and exposes User as a value",
      "It converts User into a class",
      "It throws unless types.ts also has a runtime export"
    ],
    "correctIndex": 0,
    "explanation": "import type is guaranteed erasable, so Bun drops it and keeps 'types' files side-effect free.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "A colleague wants runtime validation from a TypeScript interface used with zod-style parsing in Bun. What is true?",
    "options": [
      "Bun turns interfaces into validators automatically",
      "Interfaces vanish at runtime, so validation needs an actual runtime schema library",
      "The transpiler emits JSON-schema checks",
      "process.env validation kicks in for interfaces"
    ],
    "correctIndex": 1,
    "explanation": "Because Bun erases interfaces, runtime checks must come from a library or hand-written code, not the type declaration.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "What does `test.each` in bun:test do?",
    "options": [
      "Runs the same test body once per row of cases, with each row as arguments",
      "Skips every other test in the file",
      "Runs tests in parallel in separate processes",
      "Repeats a failing test until it passes"
    ],
    "correctIndex": 0,
    "explanation": "test.each expands a table of inputs into individual named test cases under one definition.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "What does the `.not` modifier on an expect chain do?",
    "options": [
      "Skips the test when the assertion fails",
      "Inverts the assertion that follows it",
      "Negates only the test name",
      "Forces the test to run twice"
    ],
    "correctIndex": 1,
    "explanation": "expect(x).not.toBe(y) asserts that x is not equal to y by flipping the next matcher.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "What do `expect(promise).resolves` and `.rejects` do in bun:test?",
    "options": [
      "Convert the promise into a synchronous value",
      "Retry the promise until it settles",
      "Unwrap the promise and apply the following matcher to its fulfilled value or rejection reason",
      "Mark the test as concurrent"
    ],
    "correctIndex": 2,
    "explanation": "resolves/rejects let async assertions read like synchronous ones on the settled outcome.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "What does `beforeAll` run once per in bun:test?",
    "options": [
      "Before every single test",
      "Once per test file process, never again",
      "After all tests, as cleanup only",
      "Once before the first test in its describe block or file"
    ],
    "correctIndex": 3,
    "explanation": "beforeAll is suite-level setup; per-test reset belongs in beforeEach.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "What does `afterEach` see in bun:test when it is declared inside a nested describe?",
    "options": [
      "It wraps every test in that describe and its nested describes",
      "It only wraps tests declared after it in the file",
      "It runs once after the whole file",
      "It replaces beforeEach entirely"
    ],
    "correctIndex": 0,
    "explanation": "Hooks follow the describe nesting: inner hooks apply to tests in their subtree.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "How does a snapshot name get chosen when you call toMatchSnapshot() without arguments in bun:test?",
    "options": [
      "It uses a random UUID each run",
      "Bun derives a stable name from the test and assertion context",
      "You must pass a name or it throws",
      "It uses the current timestamp"
    ],
    "correctIndex": 1,
    "explanation": "Auto-named snapshots are keyed to their call site so later runs find and compare the stored snapshot.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "What does `mockReturnValue(v)` on a bun:test mock do?",
    "options": [
      "Makes the mock throw v",
      "Records v as the first call argument",
      "Makes every subsequent call return v unless overridden",
      "Creates a new mock function"
    ],
    "correctIndex": 2,
    "explanation": "mockReturnValue sets the default return for calls to that mock.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "What does `spyOn(obj, 'method')` preserve that a plain mock assignment does not?",
    "options": [
      "It always replaces the method with a no-op",
      "It freezes the object",
      "It removes the method from the prototype",
      "By default the spy calls through to the original implementation"
    ],
    "correctIndex": 3,
    "explanation": "spies wrap the real method and record calls while still executing it, unless you change the implementation.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "What does `--test-name-pattern` (CLI) match against in bun:test?",
    "options": [
      "The full test name, including describe prefixes",
      "Only the file name",
      "Only test bodies, not names",
      "Line numbers"
    ],
    "correctIndex": 0,
    "explanation": "Filtering is by test name, so describe-group names are part of what can match.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Why does `expect(fn).toHaveBeenCalledWith(42)` not care about extra earlier calls with other arguments?",
    "options": [
      "It requires the very first call to match",
      "It passes if any recorded call matches those arguments",
      "It only works right after one call",
      "It compares against the last call only"
    ],
    "correctIndex": 1,
    "explanation": "toHaveBeenCalledWith searches the call history for a matching invocation.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Relative to what does Bun resolve `.env` files — the entry file or the current working directory?",
    "options": [
      "The current working directory when the process starts",
      "The directory of the entry file",
      "The directory containing package.json, always",
      "The user's home directory"
    ],
    "correctIndex": 0,
    "explanation": "Env files are loaded from the working directory at startup, so launching from a subdirectory changes which files are found.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "What type does every value in process.env have in Bun?",
    "options": [
      "Number for numeric-looking values",
      "Always a string (or undefined when absent)",
      "Boolean for true/false text",
      "The type written in the .env file"
    ],
    "correctIndex": 1,
    "explanation": "Environment variables are strings; numeric text like PORT=3000 must be parsed by your code.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "What happens when code assigns a number to process.env.X in Bun?",
    "options": [
      "It stays a number in process.env",
      "It throws a TypeError",
      "It is coerced to its string form when read back",
      "It is silently dropped"
    ],
    "correctIndex": 2,
    "explanation": "process.env coerces assigned values to strings, so process.env.X reads back as '42', not 42.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "What does deleting a key with `delete process.env.X` do?",
    "options": [
      "Sets it to the string 'undefined'",
      "Sets it to an empty string",
      "Only affects Bun.env, not process.env",
      "Removes the variable so reads give undefined"
    ],
    "correctIndex": 3,
    "explanation": "delete removes the entry entirely, which reads as undefined.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "How are blank lines and lines starting with # handled in a Bun .env file?",
    "options": [
      "Ignored: they are not variables",
      "Stored as keys '' and '#'",
      "Treated as syntax errors",
      "Parsed as empty-string values"
    ],
    "correctIndex": 0,
    "explanation": "Comments and blank lines are skipped by the dotenv-style parser.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "What does the `export ` prefix on a .env line do?",
    "options": [
      "It exports the variable to child shells only",
      "It is accepted and ignored; the variable is still loaded",
      "It makes the line a syntax error at runtime",
      "It marks the value as a secret"
    ],
    "correctIndex": 1,
    "explanation": "Shell-style `export KEY=val` lines are accepted by the parser and behave like plain KEY=val.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "What happens with a duplicate key inside the same .env file?",
    "options": [
      "Bun throws a duplicate-key error",
      "The first line wins and later lines are ignored",
      "The later line wins",
      "Both values are concatenated"
    ],
    "correctIndex": 2,
    "explanation": "When a key repeats in one file, the last assignment overwrites earlier ones.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Why does Bun look for .env files by NODE_ENV-specific names?",
    "options": [
      "To encrypt production secrets automatically",
      "Because only one .env file may exist per project",
      "To skip loading .env in production",
      "So dev/test/prod configuration stays in separate committed templates instead of one overwritten file"
    ],
    "correctIndex": 3,
    "explanation": "Layered filenames let environments override shared defaults without editing the same file.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "What is the risk of logging the whole process.env object at startup?",
    "options": [
      "It can leak secrets such as tokens injected by the platform",
      "It slows startup measurably",
      "It mutates the environment",
      "It disables the .env loader"
    ],
    "correctIndex": 0,
    "explanation": "Platforms inject credentials via env vars, so dumping process.env to logs commonly leaks them.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "How does Bun treat single-quoted values in .env, e.g. Q='a\\nb'?",
    "options": [
      "Escape sequences are expanded like double quotes",
      "Quotes are stripped and the contents stay literal (no escape expansion)",
      "Single quotes become part of the value",
      "The line is rejected as invalid"
    ],
    "correctIndex": 1,
    "explanation": "Single-quoted dotenv values are literal; expansion is a double-quote (and unquoted) behaviour.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "What does `BunFile` extend in the web platform model?",
    "options": [
      "The Blob interface, adding a path and filesystem-aware methods",
      "The Node Buffer class",
      "ReadableStream directly",
      "A DOM File input element"
    ],
    "correctIndex": 0,
    "explanation": "BunFile builds on Blob, so size/type/slice behave like Blob while reads hit the filesystem.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "What does `await Bun.file(path).arrayBuffer()` return?",
    "options": [
      "A string of decoded text",
      "An ArrayBuffer containing the file's bytes",
      "A ReadableStream of chunks",
      "The number of bytes in the file"
    ],
    "correctIndex": 1,
    "explanation": "arrayBuffer() loads the whole file as binary, complementing text() and stream().",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "What does `BunFile.bytes()` (where available) return that text() does not?",
    "options": [
      "A base64 string",
      "Decoded text with replacement characters",
      "The raw bytes as a Uint8Array without decoding",
      "Only the byte count"
    ],
    "correctIndex": 2,
    "explanation": "bytes() exposes undecoded Uint8Array data, avoiding UTF-8 replacement of invalid sequences.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "What does `await Bun.file('bad.json').json()` do when the file contains invalid JSON?",
    "options": [
      "It resolves to null",
      "It resolves to the raw text",
      "It returns an empty object",
      "The promise rejects/throws a parse error"
    ],
    "correctIndex": 3,
    "explanation": "json() parses after reading, so malformed content surfaces as a thrown parse error.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "What does text() do with bytes that are not valid UTF-8?",
    "options": [
      "Decodes them with replacement characters (U+FFFD) in the resulting string",
      "Throws a TypeError",
      "Returns the raw bytes as a string",
      "Detects the encoding automatically"
    ],
    "correctIndex": 0,
    "explanation": "Text decoding follows the web standard: invalid sequences become replacement characters rather than errors.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "What does `Bun.write(destination, data)` return?",
    "options": [
      "A promise resolving to true",
      "A promise resolving to the number of bytes written",
      "The destination path string",
      "A BunFile for the new file"
    ],
    "correctIndex": 1,
    "explanation": "Bun.write resolves with the byte count, which is handy for logging and progress.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "What happens by default when Bun.write targets a path in a non-existent directory?",
    "options": [
      "It throws ENOENT",
      "It writes to the current directory instead",
      "Parent folders are created automatically",
      "It queues until the folder exists"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write creates parent directories, so nested output paths work without manual mkdir.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "What is `FileSink.flush()` for on a BunFile writer?",
    "options": [
      "Closes the file immediately",
      "Reads the file back into memory",
      "Truncates the file to zero",
      "Pushes buffered writes to disk without ending the writer"
    ],
    "correctIndex": 3,
    "explanation": "flush() makes written data durable while keeping the writer open for more writes.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "When would you pass a BunFile as a fetch() upload body instead of reading it into memory first?",
    "options": [
      "To stream the file from disk as the request body without loading it all",
      "Never; fetch cannot accept a BunFile",
      "Only for files smaller than 1 KB",
      "Only when the server runs on the same machine"
    ],
    "correctIndex": 0,
    "explanation": "A BunFile is a Blob, so fetch sends it directly from disk, avoiding an in-memory copy.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "What does the `type` property of a BunFile report for a `.html` file?",
    "options": [
      "Always application/octet-stream",
      "A MIME type derived from the extension, such as text/html",
      "The file's last-modified time",
      "Its size in bytes"
    ],
    "correctIndex": 1,
    "explanation": "Type is guessed from the extension (or overridden by the second options argument).",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "What does `Bun.spawnSync(argv, opts)` return synchronously that Bun.spawn only gives asynchronously?",
    "options": [
      "The completed result object with stdout/stderr/exitCode right away",
      "A promise for the exit code",
      "Only a pid, nothing else",
      "A ReadableStream"
    ],
    "correctIndex": 0,
    "explanation": "spawnSync blocks and returns the full result (Buffers plus exitCode), trading responsiveness for simplicity.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "What does the `cwd` option on a Bun.$ command do?",
    "options": [
      "Changes the shell's install directory",
      "Runs that command with the given directory as its working directory",
      "Sets where Bun loads .env from",
      "Changes the parent process directory"
    ],
    "correctIndex": 1,
    "explanation": "Per-command cwd chains onto the shell call like .env() does, without affecting the parent.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "What types can the stdio options of Bun.spawn take for a child stream?",
    "options": [
      "Only 'pipe' and 'inherit'",
      "Only file paths",
      "'pipe', 'inherit', 'ignore', a file descriptor number, or a BunFile",
      "Only streams, never inherit"
    ],
    "correctIndex": 2,
    "explanation": "spawn accepts pipe/inherit/ignore plus fds and files, mirroring how output can be redirected.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "What does `.quiet()` on a Bun.$ command change?",
    "options": [
      "It suppresses the command's stdout entirely",
      "It runs the command in the background",
      "It discards the exit code",
      "It stops echoing the command to the terminal (stderr stays silent about the command line)"
    ],
    "correctIndex": 3,
    "explanation": "quiet() silences Bun's command echo; the command still runs and its output is still captured.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "How does Bun.$ interpolation treat a string containing spaces, like `echo ${'a b'}`?",
    "options": [
      "It is shell-escaped as a single argument \"a b\"",
      "It splits into two arguments a and b",
      "It is rejected as unsafe",
      "It is passed through raw"
    ],
    "correctIndex": 0,
    "explanation": "Tagged-template interpolation escapes values, so 'a b' stays one argument — unlike raw template text.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "What does `proc.kill(signal)` do when called with no signal argument in Bun.spawn?",
    "options": [
      "Sends SIGKILL immediately",
      "Sends the default termination signal (SIGTERM on POSIX)",
      "Does nothing until exited is awaited",
      "Only works on Windows"
    ],
    "correctIndex": 1,
    "explanation": "kill() defaults to SIGTERM, giving the child a chance to shut down cleanly.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "What does `proc.exited` resolve to after a spawned process ends?",
    "options": [
      "Its stdout as text",
      "true when it finishes",
      "Its exit code",
      "A pid number"
    ],
    "correctIndex": 2,
    "explanation": "exited is a promise for the numeric exit code of the child.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "What does the `env` option on Bun.spawn control?",
    "options": [
      "Only variables starting with BUN_",
      "The parent process environment afterwards",
      "Variables for the next spawn call globally",
      "Environment variables for the child process, merged over the parent's by default"
    ],
    "correctIndex": 3,
    "explanation": "spawn's env replaces/augments the child's environment without mutating the parent's.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "What does `Bun.$` return when you await a command WITHOUT .nothrow() and it exits non-zero?",
    "options": [
      "It throws a ShellError carrying exitCode/stdout/stderr",
      "It resolves with exitCode set",
      "It resolves to undefined silently",
      "It retries the command once"
    ],
    "correctIndex": 0,
    "explanation": "Awaiting a failed command throws by default; .nothrow() opts into inspecting the result instead.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "What does `await $`echo hi`.text()` do with trailing newlines?",
    "options": [
      "Trims to \"hi\" automatically",
      "Returns \"hi\\n\" — the newline is preserved",
      "Returns a Buffer",
      "Returns 'hi\\n' plus the exit code"
    ],
    "correctIndex": 1,
    "explanation": "text() returns raw stdout as a string, newline included; trimming is up to you.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "What does the `{ type: 'module' }` option on `new Worker(url, ...)` select?",
    "options": [
      "Loads the worker as an ES module, so imports/exports work inside it",
      "Runs the worker in the main thread",
      "Enables transfer of ArrayBuffers only",
      "Makes the worker a service worker"
    ],
    "correctIndex": 0,
    "explanation": "Module workers parse the entry as ESM; the default classic mode has no import/export statements.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "What happens when a Worker handler throws and the worker has an `error` handler on the main side?",
    "options": [
      "The main thread silently ignores it always",
      "The main thread's worker error event/report receives it, and the worker may keep running or die depending on the failure",
      "The whole process exits with that error",
      "Bun falls back to running the code on the main thread"
    ],
    "correctIndex": 1,
    "explanation": "Worker errors are reported to the creator via error events rather than crashing the parent by default.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "What does structured cloning guarantee for a non-transferable object posted to a Worker?",
    "options": [
      "Both sides share the same object reference",
      "The object is serialized to JSON text",
      "The worker gets an independent copy; later mutations on either side are invisible to the other",
      "Functions are reconstructed on the other side"
    ],
    "correctIndex": 2,
    "explanation": "postMessage clones data, so references diverge after sending unless transferred.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "What is `reader.releaseLock()` on a ReadableStream reader for?",
    "options": [
      "It closes the stream",
      "It cancels pending reads with an error",
      "It flushes buffered chunks to disk",
      "It unlocks the stream so another reader (or pipeTo) can lock it again"
    ],
    "correctIndex": 3,
    "explanation": "Releasing the lock frees the stream for a new consumer after partial reading.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "What does cancelling a ReadableStream reader do to the source?",
    "options": [
      "It signals the underlying source to stop, and pending/future reads resolve done",
      "It throws in the writer",
      "It pauses but keeps pulling",
      "It converts the stream to a string"
    ],
    "correctIndex": 0,
    "explanation": "cancel() tears down production; subsequent reads report done: true.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "What does a TransformStream's transform callback do with each chunk?",
    "options": [
      "It must return exactly one chunk per input",
      "It can push zero, one or many chunks to the writable side via the controller",
      "It writes chunks directly to stdout",
      "It ends the stream after each chunk"
    ],
    "correctIndex": 1,
    "explanation": "TransformStream is a programmable pipe stage: enqueue as many outputs as make sense per input.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "What does `new Response(stream).body` give you in Bun?",
    "options": [
      "The full text already loaded",
      "A BunFile on disk",
      "A ReadableStream you can read chunk by chunk or pipe onward",
      "Only the response headers"
    ],
    "correctIndex": 2,
    "explanation": "Response bodies are streams, enabling streaming reads and pipeThrough/pipeTo chains.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Why prefer `for await...of` over manual reader.read() loops for a file stream?",
    "options": [
      "It loads the file fully first",
      "It is faster because it avoids chunking",
      "It disables backpressure",
      "It abstracts lock/read/done handling and releases the reader when the loop finishes or breaks"
    ],
    "correctIndex": 3,
    "explanation": "The async iterator handles locking and cleanup, including early break via return().",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "What does posting a message with a transfer list do to a transferred ArrayBuffer on the sender?",
    "options": [
      "It neuters it: byteLength becomes 0 on the sender while the receiver owns the data",
      "It copies it and keeps the original intact",
      "It only transfers when byteLength is 0",
      "It converts it to a Uint8Array"
    ],
    "correctIndex": 0,
    "explanation": "Transfer moves ownership; the sender's handle is detached (length 0).",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "When is a Worker preferable to async/await in the main thread for CPU-heavy work?",
    "options": [
      "For any file read",
      "When the work would block the event loop, e.g. heavy parsing or compression",
      "For sequential database queries",
      "Whenever you use ESM imports"
    ],
    "correctIndex": 1,
    "explanation": "Workers run on their own thread, so blocking computation does not stall main-thread I/O.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "What does `bun install --dry-run` do?",
    "options": [
      "Reports what would be installed/changed without modifying node_modules or the lockfile",
      "Installs without lifecycle scripts",
      "Runs installs in a sandbox copy",
      "Deletes node_modules first"
    ],
    "correctIndex": 0,
    "explanation": "Dry-run previews the install plan so CI can inspect changes safely.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "What does the install `backend` (hardlink/copyfile/clonefile/symlink) control in Bun?",
    "options": [
      "Which registry mirrors are used",
      "How cached package files are materialized into node_modules",
      "Whether the lockfile is text or binary",
      "The JavaScript engine for scripts"
    ],
    "correctIndex": 1,
    "explanation": "The backend decides e.g. hardlinking from the global cache versus copying, trading disk space against isolation.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "What does bunfig `[install] strategy = \"isolated\"` get you?",
    "options": [
      "A hoisted flat layout like npm default",
      "Skipping the lockfile entirely",
      "A pnpm-style isolated layout where each dependent gets its own node_modules view",
      "Installing from source only"
    ],
    "correctIndex": 2,
    "explanation": "Isolated strategy avoids phantom dependencies by not hoisting everything to the root.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "What does `bun pm cache rm` do?",
    "options": [
      "Removes node_modules in the project",
      "Deletes the lockfile",
      "Uninstalls global packages",
      "Clears Bun's downloaded-package cache"
    ],
    "correctIndex": 3,
    "explanation": "Clearing the cache forces fresh downloads on the next install.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "What happens on `bun add ./vendor.tgz`?",
    "options": [
      "Installs the local tarball as that dependency",
      "Publishes the tarball to a registry",
      "Extracts it to the project root loose",
      "Only runs its lifecycle scripts"
    ],
    "correctIndex": 0,
    "explanation": "Local tarball specs install like registry specs, sourced from the file.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "What does `bun link` (in a package directory) register?",
    "options": [
      "A symlink in the OS hosts file",
      "That package so other projects can depend on it by name via the global link registry",
      "A git remote for the package",
      "A system-wide binary"
    ],
    "correctIndex": 1,
    "explanation": "bun link registers a named local package that `bun link <name>` can then consume elsewhere.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Where does Bun's global package cache live by default (typical path)?",
    "options": [
      "Inside each project's node_modules",
      "In /usr/local/lib/node_modules",
      "Under ~/.bun/install/cache in the user home",
      "In the temp directory of the OS"
    ],
    "correctIndex": 2,
    "explanation": "One shared cache across projects makes later installs fast and disk-efficient.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "What does recording a version like `bun add react@18` in package.json produce?",
    "options": [
      "Exactly \"18\" with no caret and no patch",
      "A git URL to React's repo",
      "\"latest\", resolved at install time",
      "A caret range for the resolved 18.x release, e.g. \"^18.x.y\""
    ],
    "correctIndex": 3,
    "explanation": "Version specs resolve to a concrete release and are saved as a semver range in dependencies.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Why does `--frozen-lockfile` fail when package.json gains a dependency but the lockfile does not?",
    "options": [
      "Because frozen installs must reproduce the lockfile exactly and refuse to update it",
      "Because frozen mode disables network access",
      "Because lockfiles cannot contain new packages",
      "Because package.json edits are ignored in CI"
    ],
    "correctIndex": 0,
    "explanation": "Frozen installs treat lockfile drift as an error instead of silently resolving anew.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "What does `bun install` do in a workspace package subdirectory?",
    "options": [
      "Installs only that package in isolation",
      "Installs the whole workspace from the root lockfile",
      "Errors: installs must run at root",
      "Creates a nested separate lockfile"
    ],
    "correctIndex": 1,
    "explanation": "Workspace installs are root-driven, so subdirectories share the root lockfile.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "What does `Bun.build` resolve to in its result object on success?",
    "options": [
      "An object with `success: true`, `outputs` (BunFiles) and `logs`",
      "Just the bundled string in `code`",
      "A running server handle",
      "Only an exit code"
    ],
    "correctIndex": 0,
    "explanation": "The result carries outputs you can write out, plus any build logs.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "What does the `packages` option ('bundle' vs 'external') of Bun.build control?",
    "options": [
      "Which targets are supported",
      "Whether node_modules packages are bundled in or left as runtime imports",
      "The output file permissions",
      "Whether sourcemaps are emitted"
    ],
    "correctIndex": 1,
    "explanation": "packages:'external' keeps dependencies external in bulk instead of listing each one.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "What does `entryNaming` control that `naming` as a shorthand does not separate?",
    "options": [
      "Entry file permissions",
      "The HTML title tag",
      "How entrypoint output files are named, independently from chunks and assets",
      "Which loaders run first"
    ],
    "correctIndex": 2,
    "explanation": "Nesting naming into entry/chunk/asset patterns gives finer output control.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "What are `chunkNaming` and `assetNaming` for in Bun.build?",
    "options": [
      "Patterns for error messages",
      "Names of input entrypoints",
      "CSS class names in output",
      "Filename patterns for shared chunks and copied asset files respectively"
    ],
    "correctIndex": 3,
    "explanation": "Separate patterns let shared chunks and assets have cache-friendly names.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "How does Bun.build treat an HTML entrypoint such as './index.html'?",
    "options": [
      "It bundles the linked scripts/styles and emits a processed HTML output",
      "It copies the HTML verbatim and ignores scripts",
      "It errors: HTML is not a JS entrypoint",
      "It converts HTML to JSON"
    ],
    "correctIndex": 0,
    "explanation": "HTML entrypoints run the bundler over referenced assets and rewrite the markup.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "What does `target: 'browser'` change about condition resolution in Bun.build?",
    "options": [
      "It minifies by default",
      "It resolves package `browser` conditions instead of `bun`/`node` ones",
      "It forces format:'iife'",
      "It disables transpilation"
    ],
    "correctIndex": 1,
    "explanation": "Target picks which exports conditions apply, so browser builds get browser builds of libraries.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "What does a `loader` entry for '.json' set to 'json' (the default) produce for an import?",
    "options": [
      "The raw file text as a string",
      "A fetch to the JSON URL",
      "An object parsed from the JSON file",
      "A BunFile handle"
    ],
    "correctIndex": 2,
    "explanation": "The json loader parses the file so the import binding is the data.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Does `splitting: false` lose code sharing between two entries?",
    "options": [
      "No, splitting only affects file naming",
      "Yes, but shared code is dropped entirely",
      "No, Bun always emits a shared chunk",
      "Yes, shared modules are duplicated into each entry bundle"
    ],
    "correctIndex": 3,
    "explanation": "Without splitting each entry is self-contained, duplicating shared code per bundle.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "What does the `publicPath` option of Bun.build prefix?",
    "options": [
      "URLs/paths referencing emitted assets inside the bundle",
      "Input entry paths",
      "Sourcemap file paths only",
      "The outdir on disk"
    ],
    "correctIndex": 0,
    "explanation": "publicPath is prepended to asset URLs so they resolve when served from another root.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "What does `minify: { identifiers: true, whitespace: true, syntax: true }` do beyond whitespace removal?",
    "options": [
      "Also tree-shakes node_modules",
      "Also renames local identifiers and applies syntax-level optimizations",
      "Also encrypts the output",
      "Also inlines all imports as text"
    ],
    "correctIndex": 1,
    "explanation": "Full minify combines renaming, whitespace stripping and syntax transforms.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "What does `Bun.Transpiler`'s `target` option influence?",
    "options": [
      "Which syntax is lowered for the target runtime (bun/node/browser)",
      "The output file name",
      "Whether types are checked",
      "Which registry packages load"
    ],
    "correctIndex": 0,
    "explanation": "Target tells the transpiler how much modern syntax it may leave in place.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "What does `transpiler.scanImports(code)` return?",
    "options": [
      "The transpiled code string",
      "The list of import/require specifiers found in the code, without transpiling",
      "A list of exported names only",
      "Type errors found in the code"
    ],
    "correctIndex": 1,
    "explanation": "scanImports extracts module specifiers cheaply for dependency-graph tooling.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Why would a build tool use scanImports instead of a full transform?",
    "options": [
      "scanImports also type-checks the code",
      "Transforms cannot parse imports",
      "It needs the dependency list without paying for (or being affected by) full transpilation",
      "scanImports returns minified code"
    ],
    "correctIndex": 2,
    "explanation": "Listing imports is enough to walk a graph, so a lightweight scan suffices.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "What does loader 'js' vs 'ts' change in Bun.Transpiler?",
    "options": [
      "'js' minifies, 'ts' does not",
      "'ts' runs type checking",
      "'js' only accepts JSX",
      "'ts' strips TypeScript types; 'js' expects plain JavaScript"
    ],
    "correctIndex": 3,
    "explanation": "The loader declares the input dialect so the parser knows whether annotations are legal.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "What does the JSX fragment shorthand <>...</> compile to with the automatic runtime?",
    "options": [
      "A jsx(Fragment, ...) call with the imported Fragment",
      "A <div> wrapper element",
      "Plain text children joined by '+'",
      "A React.createElement('') call"
    ],
    "correctIndex": 0,
    "explanation": "Automatic runtime imports Fragment and emits jsx calls for fragments too.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "What does `transformSync` return for loader 'ts' on code with only types?",
    "options": [
      "An empty string overall",
      "An object whose `code` is the same JS with types removed",
      "The original code unchanged",
      "A thrown error"
    ],
    "correctIndex": 1,
    "explanation": "Type-only code transpiles away, leaving the remaining JavaScript.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "How do macro imports differ from normal imports at transpile time in Bun?",
    "options": [
      "Macros are loaded at runtime like workers",
      "Macros only work in bun:test",
      "Macro functions run during transpilation and their return values are inlined",
      "Macros are type-checked then erased"
    ],
    "correctIndex": 2,
    "explanation": "With { type: 'macro' }, calls execute at build time and results are baked into the output.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "What does `jsx: { runtime: 'automatic' }` emit for <div>hi</div>?",
    "options": [
      "React.createElement('div', null, 'hi') always",
      "The JSX text unchanged",
      "document.createElement calls",
      "jsx('div', { children: 'hi' }) calls with an auto-imported jsxDEV/jsx function"
    ],
    "correctIndex": 3,
    "explanation": "Automatic runtime avoids importing React itself and calls the jsx factory.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "What does the transpiler do with a numeric separator like 1_000_000 for target 'bun'?",
    "options": [
      "Leaves it as-is (valid modern JS)",
      "Errors: separators need target es2015",
      "Rewrites it to 1000000 always",
      "Converts it to a string"
    ],
    "correctIndex": 0,
    "explanation": "Bun/JSC supports numeric separators natively, so no lowering is needed.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "What does `new Bun.Transpiler({ loader: 'ts' })` do with an `enum` declaration?",
    "options": [
      "Erases it like an interface",
      "Emits a real runtime object for the enum",
      "Throws: enums need const assertions",
      "Converts it to a union type string"
    ],
    "correctIndex": 1,
    "explanation": "Enums (unlike types) have runtime presence, so the transpiler generates the enum object code.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "What does the `oven/bun:1-slim` Docker image give you versus `oven/bun:1`?",
    "options": [
      "A smaller image without extra build tools, still able to run Bun apps",
      "Only a shell, no Bun runtime",
      "A Windows-based image",
      "Automatic HTTPS termination"
    ],
    "correctIndex": 0,
    "explanation": "Slim variants drop compilers and utilities that production runtime images do not need.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Why copy package.json and bun.lock into a Docker image before copying the source tree?",
    "options": [
      "Because Bun cannot read them after COPY . .",
      "So `bun install` layer-caches and only re-runs when dependencies change",
      "To hide them from the final image",
      "So lockfile hashes match the host"
    ],
    "correctIndex": 1,
    "explanation": "Layer ordering keeps installs cached across source-only rebuilds.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "What does `--target=bun-windows-x64` on a Linux build produce?",
    "options": [
      "A Linux binary with Windows paths",
      "A script with a .exe shebang",
      "A Windows .exe executable",
      "An error: cross-compile is unsupported"
    ],
    "correctIndex": 2,
    "explanation": "Bun can cross-compile single-file executables for other platforms.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "What extra does a compiled executable still need for files read via relative paths at runtime, like ./data.txt?",
    "options": [
      "Nothing: the whole project directory is embedded",
      "Only files under src/ are embedded",
      "Bun embeds every file in cwd automatically",
      "Those files must be embedded or shipped alongside; --compile embeds code, not arbitrary disk reads"
    ],
    "correctIndex": 3,
    "explanation": "Unbundled relative reads hit the real filesystem, so data files must be embedded (e.g. text imports) or copied next to the binary.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "What does `--minify` combined with `--compile` do?",
    "options": [
      "Minifies the bundled code before embedding it in the executable",
      "Removes the embedded runtime",
      "Strips all source files from the binary",
      "Disables sourcemaps in the binary only"
    ],
    "correctIndex": 0,
    "explanation": "Minified compile builds shrink the payload while keeping the standalone runtime.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "What is the `baseline` target variant (e.g. bun-linux-x64-baseline) for?",
    "options": [
      "Faster binaries on modern machines only",
      "Binaries that run on older CPUs without newer instruction sets like AVX2",
      "ARM64 emulation builds",
      "Statically linked musl builds"
    ],
    "correctIndex": 1,
    "explanation": "Baseline targets trade a little speed for compatibility with older hardware.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "Why might a compiled Bun executable be tens of megabytes even for a tiny script?",
    "options": [
      "It bundles node_modules wholesale",
      "It embeds the OS kernel",
      "It embeds the Bun runtime itself so no Bun install is needed on the target",
      "It stores a full copy of the filesystem"
    ],
    "correctIndex": 2,
    "explanation": "Standalone means carrying JSC and the runtime, hence the size.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "What belongs in a multi-stage Dockerfile's final stage when the app was built with --compile?",
    "options": [
      "The full oven/bun image plus node_modules",
      "Only package.json and the lockfile",
      "The source tree for debugging",
      "Just the compiled binary (copied from the build stage), no Bun needed"
    ],
    "correctIndex": 3,
    "explanation": "A compiled binary runs on a scratch/minimal base because the runtime is inside it.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "What does `bun build --compile` do about the entry file's imports?",
    "options": [
      "Bundles them into the single executable like a normal Bun.build",
      "Leaves import statements to resolve at runtime from node_modules",
      "Requires every import to be external",
      "Only compiles one file with no imports"
    ],
    "correctIndex": 0,
    "explanation": "Compile = bundle + embed runtime, so imports are inlined.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Why set a non-root USER in a Bun Docker image?",
    "options": [
      "Bun requires root to bind ports",
      "Limits damage if the app process is compromised",
      "Non-root enables hot reload",
      "Root cannot read .env files"
    ],
    "correctIndex": 1,
    "explanation": "Dropping privileges is standard container hygiene and unrelated to Bun specifics.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "What does `server.timeout(req, 0)` do for one request?",
    "options": [
      "Disables the idle timeout for that request only (e.g. long-lived SSE streams)",
      "Disables the global idleTimeout",
      "Cancels the request immediately",
      "Sets a 0ms handler deadline"
    ],
    "correctIndex": 0,
    "explanation": "Per-request timeout overrides the server default so streaming responses stay alive.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "What does `server.closeIdleConnections()` do without stopping the server?",
    "options": [
      "Stops accepting new connections",
      "Closes idle keep-alive connections and returns how many it closed",
      "Closes in-flight requests too",
      "Returns the pending request count"
    ],
    "correctIndex": 1,
    "explanation": "It reaps idle sockets while in-flight work and WebSockets continue.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "What do `server.ref()` / `server.unref()` control?",
    "options": [
      "Whether requests are logged",
      "TLS session resumption",
      "Whether the server keeps the Bun process alive",
      "Connection reuse"
    ],
    "correctIndex": 2,
    "explanation": "unref() lets the process exit even with the server listening; ref() restores the keep-alive default.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "What does the `unix` option of Bun.serve do?",
    "options": [
      "Serves files from a unix path",
      "Enables HTTP/3 over UDP",
      "Writes logs to a socket file",
      "Listens on a Unix domain socket path instead of a TCP port"
    ],
    "correctIndex": 3,
    "explanation": "unix sockets serve local IPC without a network port.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "What does `server.subscriberCount(topic)` return?",
    "options": [
      "How many WebSocket clients are subscribed to that topic",
      "Pending HTTP requests",
      "Open TCP connections total",
      "Bytes published this minute"
    ],
    "correctIndex": 0,
    "explanation": "It counts topic subscribers for metrics such as online-user displays.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "What does `server.pendingWebSockets` expose?",
    "options": [
      "Total requests served",
      "The number of currently open WebSocket connections",
      "Idle keep-alive sockets",
      "Queued outbound messages"
    ],
    "correctIndex": 1,
    "explanation": "pendingWebSockets is a live gauge of open sockets on the server.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "What happens to a request whose handler never writes, passing the idleTimeout?",
    "options": [
      "Bun waits forever by default",
      "The handler is restarted",
      "Bun closes the connection; the client sees a reset",
      "A 408 is automatically sent"
    ],
    "correctIndex": 2,
    "explanation": "Idle timeout bounds hung handlers, surfacing as a dropped connection.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "What does an `error(error)` handler on Bun.serve receive and return?",
    "options": [
      "Only the request",
      "Nothing; it only logs",
      "A status code number",
      "The thrown error, and its returned Response becomes the reply"
    ],
    "correctIndex": 3,
    "explanation": "The serve-level error handler turns uncaught fetch throws into a controlled response.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "What does `server.reload({ fetch })` NOT allow changing?",
    "options": [
      "Only fetch/error/routes/websocket can be updated; port/TLS stay as started",
      "The fetch handler",
      "The routes object",
      "The websocket handlers"
    ],
    "correctIndex": 0,
    "explanation": "Reload swaps handlers live; listen configuration is fixed at startup.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "What does passing port via the `--port` CLI flag do when options omit port?",
    "options": [
      "It overrides an explicit port option",
      "It becomes the default listen port",
      "It is ignored under bun run",
      "It only applies to bun --hot"
    ],
    "correctIndex": 1,
    "explanation": "CLI/env defaults fill in when the options object does not set a port.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "How are route paths matched with respect to case in Bun.serve routes?",
    "options": [
      "Case-sensitively: /Users does not match /users",
      "Case-insensitively by default",
      "Lower-cased before matching",
      "Depends on the OS filesystem"
    ],
    "correctIndex": 0,
    "explanation": "URL paths are case-sensitive, so differently-cased paths fall through to the fallback.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "What does a per-method route map do when the request method has no handler?",
    "options": [
      "It returns 405 automatically",
      "It falls through to the fetch fallback",
      "It calls the GET handler",
      "It throws a routing error"
    ],
    "correctIndex": 1,
    "explanation": "No matching method handler means no route match, so fetch handles it.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "How are static Response routes in Bun.serve treated on repeat hits?",
    "options": [
      "A fresh handler runs each time",
      "The Response is rebuilt per request",
      "The same prebuilt Response is served repeatedly, without re-running user code",
      "It is converted to a redirect"
    ],
    "correctIndex": 2,
    "explanation": "Static entries skip handler invocation entirely.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "What does req.path contain on a Bun request in routes?",
    "options": [
      "The full URL with query",
      "Only the matched route pattern",
      "The HTTP method",
      "The URL pathname, e.g. /users/42"
    ],
    "correctIndex": 3,
    "explanation": "req.path is the matched request's path portion.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Does a query string affect which path route matches in Bun.serve?",
    "options": [
      "No; matching uses the pathname, query is available separately",
      "Yes, ?q= changes the route",
      "Only if the pattern includes ?",
      "Routes must declare query params"
    ],
    "correctIndex": 0,
    "explanation": "Route matching ignores the query string.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "What captures a wildcard segment in Bun.serve routes, e.g. '/static/*'?",
    "options": [
      "Nothing is ever captured",
      "The remainder of the path after the prefix",
      "Only one segment like :id",
      "The HTTP method"
    ],
    "correctIndex": 1,
    "explanation": "Wildcard routes match the whole remaining suffix.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "What does a directory route `'/static/*': { dir: './public' }` in Bun.serve do?",
    "options": [
      "Copies ./public into memory at serve() startup",
      "Turns wildcard matches into 301 redirects to disk paths",
      "Serves allowed files from ./public under /static/, rejecting traversal outside it",
      "Only serves index.html files"
    ],
    "correctIndex": 2,
    "explanation": "Directory routes map the URL prefix onto a folder with path-traversal and symlink containment, instead of a hand-written handler.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "What happens to percent-encoded characters in a :param capture?",
    "options": [
      "It stays %20-encoded",
      "Decoding throws on %2F",
      "It becomes the raw URL",
      "The param value is the decoded text"
    ],
    "correctIndex": 3,
    "explanation": "Params are decoded, so Jane%20Doe arrives as 'Jane Doe'.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Which wins between a static segment and a :param at the same position?",
    "options": [
      "The static (more specific) route",
      "The :param route",
      "Whichever was declared first",
      "Declaration order in the object"
    ],
    "correctIndex": 0,
    "explanation": "Specificity, not declaration order, resolves overlaps.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "What does spreading route groups into the routes object give you?",
    "options": [
      "Separate servers per group",
      "One combined routing table from multiple modules",
      "Automatic method merging",
      "Duplicate-key errors on spread"
    ],
    "correctIndex": 1,
    "explanation": "Plain-object spread composes route tables from separate files.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "What does `ws.send()` return on the server for a successfully queued message?",
    "options": [
      "The number of bytes sent (or queued), with -1 signalling backpressure and 0 a dropped/empty send",
      "Always true on success",
      "The message echoed back",
      "undefined in all cases"
    ],
    "correctIndex": 0,
    "explanation": "ServerWebSocket.send reports a ServerWebSocketSendStatus number describing the outcome.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "What does `ws.terminate()` do differently from `ws.close()`?",
    "options": [
      "Sends a 1000 close frame politely",
      "Closes the TCP connection immediately without a WebSocket close handshake",
      "Only stops receiving messages",
      "Is a no-op in Bun"
    ],
    "correctIndex": 1,
    "explanation": "terminate() is abrupt; close() performs the closing handshake with code/reason.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "What does `ws.pause()` do on a Bun WebSocket (server or client)?",
    "options": [
      "Pauses only outbound sends",
      "Buffers messages in JS memory instead",
      "Stops reading from the socket so the peer sees TCP backpressure",
      "Closes the connection after a delay"
    ],
    "correctIndex": 2,
    "explanation": "pause()/resume() are Bun extensions that apply flow control at the socket level.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "What does the `publishToSelf` websocket option control?",
    "options": [
      "Whether server.publish includes everyone",
      "Compression for publish",
      "Topic subscription persistence",
      "Whether ws.publish() also delivers to the publishing socket itself"
    ],
    "correctIndex": 3,
    "explanation": "Default publish excludes the sender; publishToSelf opts back into self-delivery.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "What does `sendPings: false` in the websocket options disable?",
    "options": [
      "Bun's automatic ping before the idle timeout",
      "All client pings",
      "The drain handler",
      "Compression negotiation"
    ],
    "correctIndex": 0,
    "explanation": "Without auto-pings, idle connections rely solely on the idleTimeout to close.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "What does the server `ping(ws, data)` handler receive?",
    "options": [
      "Only pong frames",
      "Ping frames sent by the client, with their payload data",
      "Connect events",
      "Close reasons"
    ],
    "correctIndex": 1,
    "explanation": "Client ws.ping() surfaces in the server's ping handler.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "What does `backpressureLimit` bound in Bun WebSockets?",
    "options": [
      "Message size inbound",
      "Number of topics per socket",
      "Bytes buffered per connection before sends start dropping/backpressuring",
      "Handshake header size"
    ],
    "correctIndex": 2,
    "explanation": "It caps queued outbound buffering per socket.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "What does `ws.cork(fn)` do in Bun server sockets?",
    "options": [
      "Encrypts messages inside fn",
      "Pauses the socket during fn execution",
      "Converts messages to binary",
      "Batches sends made inside fn so they flush together efficiently"
    ],
    "correctIndex": 3,
    "explanation": "Corking coalesces writes, similar to Nagle-style batching.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "What close code does Bun send when a client message exceeds maxPayloadLength?",
    "options": [
      "1009 (message too big)",
      "1000 normal closure",
      "1011 internal error",
      "1002 protocol error"
    ],
    "correctIndex": 0,
    "explanation": "Oversize messages fail the connection with 1009.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "How does `server.publish(topic, data)` differ from `ws.publish(topic, data)` regarding compression defaults?",
    "options": [
      "ws.publish always compresses",
      "server.publish compresses by default (when negotiated); ws.publish does not unless passed true",
      "Neither ever compresses",
      "Compression is impossible on publish"
    ],
    "correctIndex": 1,
    "explanation": "The Server.publish exception compresses unless told false.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "What does `new Database(path)` do when the file does not exist and no options are given?",
    "options": [
      "Creates the database file (create defaults to true)",
      "Throws ENOENT until create:true",
      "Creates it read-only",
      "Waits for the first query to create it"
    ],
    "correctIndex": 0,
    "explanation": "Default options create the file on open, unlike opening an existing-only handle.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "What does the `readonly: true` option of new Database change?",
    "options": [
      "Hides tables from queries",
      "Opens the file read-only; writes throw",
      "Disables transactions",
      "Prevents creating a missing file only"
    ],
    "correctIndex": 1,
    "explanation": "Readonly mode refuses mutations, there to protect shared files.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "What does `db.query(sql)` return compared with a plain string execution?",
    "options": [
      "Rows resolved immediately",
      "A transaction function",
      "A prepared Statement you can run/get/all with bound parameters",
      "The raw SQL echoed back"
    ],
    "correctIndex": 2,
    "explanation": "query() prepares a reusable statement with parameter binding.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "What does `stmt.values()` return that `stmt.all()` does not?",
    "options": [
      "Only primitive values",
      "A stream of changes",
      "Column names only",
      "Rows as arrays of column values instead of objects"
    ],
    "correctIndex": 3,
    "explanation": "values() skips object construction and yields value tuples.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "What JS type do BLOB columns come back as in bun:sqlite?",
    "options": [
      "Uint8Array",
      "ArrayBuffer always",
      "Base64 string",
      "Buffer from node:buffer only"
    ],
    "correctIndex": 0,
    "explanation": "Bun maps SQLite blobs to Uint8Array views.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "What does `db.exec(sql)` accept that `db.query(sql)` does not?",
    "options": [
      "Named parameters",
      "Multiple statements and statements with no result set, like PRAGMA or DDL scripts",
      "Transactions",
      "Only SELECT statements"
    ],
    "correctIndex": 1,
    "explanation": "exec runs script-style SQL; query prepares a single result-producing statement.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "What does `db.close()` do to subsequent statement calls?",
    "options": [
      "It flushes but keeps the handle usable",
      "It deletes the database file",
      "Any further use throws because the database is closed",
      "It starts a new transaction"
    ],
    "correctIndex": 2,
    "explanation": "Closing releases the handle; later queries fail.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Why is PRAGMA foreign_keys off by default in a fresh bun:sqlite database?",
    "options": [
      "Bun disables FK enforcement entirely",
      "Foreign keys need the CLI to enable",
      "It is on only for :memory: databases",
      "SQLite defaults it off per connection; Bun follows SQLite"
    ],
    "correctIndex": 3,
    "explanation": "Enforcement is a per-connection pragma you opt into with db.exec.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "What does stmt.iterate() give you over stmt.all() for huge results?",
    "options": [
      "Rows one at a time without materializing the whole array",
      "All rows plus metadata",
      "A Promise of rows",
      "Faster inserts"
    ],
    "correctIndex": 0,
    "explanation": "Iterators stream rows lazily, bounding memory for large sets.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "What happens on nested db.transaction(fn)() calls in bun:sqlite?",
    "options": [
      "It throws: transactions cannot nest",
      "Inner calls use savepoints, so an inner failure rolls back to the savepoint",
      "The inner call is ignored",
      "Both commit independently"
    ],
    "correctIndex": 1,
    "explanation": "Savepoint nesting makes composed transactions safe.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "What does `toCString(ptr)` from bun:ffi do?",
    "options": [
      "Copies the null-terminated C string at ptr into a JavaScript string",
      "Returns the raw pointer number",
      "Writes a JS string into C memory",
      "Frees the C string"
    ],
    "correctIndex": 0,
    "explanation": "toCString converts a char* address into an owned JS string copy.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "What does `ptr(buffer)` from bun:ffi give you?",
    "options": [
      "A JS string of the buffer",
      "A native pointer to the buffer's bytes, usable in FFI signatures",
      "A copy of the buffer in C heap",
      "Only works for ArrayBuffer, never views"
    ],
    "correctIndex": 1,
    "explanation": "ptr() exposes typed-array/ArrayBuffer storage as a C pointer without copying.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "What do the 'u8'/'i32'/'f64' entries in a bun:ffi signature name?",
    "options": [
      "JavaScript number subtypes",
      "SQLite column types",
      "The C ABI types for arguments/returns of that function",
      "HTTP status classes"
    ],
    "correctIndex": 2,
    "explanation": "FFIType names map JS values to the machine types the C function expects.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "What does declaring returns:'cstring' for a char*-returning C function do?",
    "options": [
      "Returns the raw address",
      "Throws: cstring is input-only",
      "Leaks the pointer as a number",
      "Bun converts the returned pointer to a JS string automatically"
    ],
    "correctIndex": 3,
    "explanation": "cstring return type marshals char* results into strings.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "What does FFIType.fun({ args, returns }, { threads: 'safe' }) express?",
    "options": [
      "A callback that native code may invoke from other threads safely",
      "An async JS callback",
      "A callback that must never be called",
      "A function pointer stored in a struct only"
    ],
    "correctIndex": 0,
    "explanation": "Thread-safe callbacks can be entered from non-JS threads (with the documented constraints).",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "What does a 'bool' FFI type map to on the JS side?",
    "options": [
      "Only 0/1 numbers",
      "JavaScript true/false from a C boolean byte",
      "'true'/'false' strings",
      "A pointer"
    ],
    "correctIndex": 1,
    "explanation": "bool marshals between JS booleans and C _Bool values.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Why pass 'ptr' for opaque handles in C APIs?",
    "options": [
      "Because ptr copies the pointee",
      "Because handles are always strings",
      "Because the JS side only stores/forwards the address and never dereferences it",
      "ptr is needed for every argument"
    ],
    "correctIndex": 2,
    "explanation": "Opaque pointers are transported untouched between calls.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "What does toArrayBuffer(ptr, offset, byteLength) help with?",
    "options": [
      "Freeing C memory",
      "Converting JS strings to C strings",
      "Opening shared libraries",
      "Viewing native memory as an ArrayBuffer window"
    ],
    "correctIndex": 3,
    "explanation": "It wraps a native address range so JS can read/write it as bytes.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "What happens to a JS callback passed to C after the FFI call that received it returns?",
    "options": [
      "Unless kept alive (e.g. a persistent/thread-safe callback), it may be collected — lifetime is the caller's problem",
      "Bun keeps all callbacks forever",
      "C automatically unregisters it",
      "It becomes a zombie pointer Bun tracks"
    ],
    "correctIndex": 0,
    "explanation": "Callback lifetime management is manual; escape analysis is not magic.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "When does dlopen('./lib.so', symbols) fail if the file is missing?",
    "options": [
      "Only on first symbol call",
      "Immediately, at dlopen() call time",
      "Never: symbols resolve lazily",
      "At process exit"
    ],
    "correctIndex": 1,
    "explanation": "dlopen loads eagerly and throws when the library cannot be opened.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "What guarantees does importing with the `node:` prefix give under Bun?",
    "options": [
      "Resolves to Bun's built-in Node-compatible implementation of that module",
      "Downloads the package from npm",
      "Only works in CommonJS",
      "Emulates a remote Node process"
    ],
    "correctIndex": 0,
    "explanation": "node: specifiers always hit builtins, avoiding userland packages of the same name.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Why does process.version in Bun report a Node-looking version like v24.x?",
    "options": [
      "Because Bun is a Node fork",
      "For compatibility with tools that sniff a Node version number",
      "Bun.version is deprecated",
      "It is the JSC version"
    ],
    "correctIndex": 1,
    "explanation": "Bun fakes the Node version string so version checks in libraries pass; Bun.version is the real one.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Which class of Node APIs is most often partial in Bun?",
    "options": [
      "fs.readFile and path.join",
      "fetch and URL",
      "Deep process/clustering/inspector internals rather than everyday fs/path/http utilities",
      "Buffer basics"
    ],
    "correctIndex": 2,
    "explanation": "Core utilities are complete; exotic runtime introspection lags behind.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "How does Bun load `require()` of an ES module in mixed codebases?",
    "options": [
      "It always throws ERR_REQUIRE_ESM",
      "It transpiles it to CJS first",
      "require is removed entirely",
      "It can require ESM and returns its namespace/exports"
    ],
    "correctIndex": 3,
    "explanation": "Bun's loader bridges CJS require and ESM modules.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "What does worker_threads support in Bun map onto?",
    "options": [
      "A compatibility layer over Bun Workers for the common message APIs",
      "Separate OS processes per thread",
      "The main thread only",
      "A no-op stub that throws"
    ],
    "correctIndex": 0,
    "explanation": "worker_threads APIs are implemented atop Workers where practical.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Why do Node-API native addons often work in Bun without recompilation?",
    "options": [
      "Addons are run under real Node subprocesses",
      "Bun implements the N-API surface addon authors compile against",
      "Addons are transpiled from source",
      "Bun ships V8 for addons"
    ],
    "correctIndex": 1,
    "explanation": "N-API compatibility lets prebuilt .node binaries load under JSC via Bun's shim.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "What does `process.cpuUsage()` returning values under Bun imply?",
    "options": [
      "Exact kernel accounting parity",
      "CPU usage is always zero",
      "Node-shaped introspection APIs are present even if accounting differs underneath",
      "It throws in Bun"
    ],
    "correctIndex": 2,
    "explanation": "Bun fills the Node-shaped process stats APIs with its own measurements.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "What is the safe assumption about an obscure node:http edge-case quirk under Bun?",
    "options": [
      "Node and Bun are byte-identical everywhere",
      "node:http is unimplemented",
      "Only Bun.serve may be used",
      "Test it: everyday APIs match, uncommon corners may differ"
    ],
    "correctIndex": 3,
    "explanation": "Compatibility is broad but not universally perfect in the long tail.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "What does importing 'fs' without the node: prefix do in Bun?",
    "options": [
      "It resolves to the builtin implementation just like node:fs",
      "It loads an npm package named fs",
      "It fails: the prefix is mandatory",
      "It prefers ./fs.js in cwd"
    ],
    "correctIndex": 0,
    "explanation": "Bare builtin names resolve to builtins in Bun.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Why might a library check `process.versions.bun` under Bun?",
    "options": [
      "To read the Node version",
      "To detect the Bun runtime specifically",
      "To enable strict mode",
      "That field only exists in browsers"
    ],
    "correctIndex": 1,
    "explanation": "process.versions carries a bun entry identifying the runtime.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "What is the minimal change to run a Node TypeScript server under Bun?",
    "options": [
      "Replace the launcher: `bun server.ts` instead of a ts-node/tsx wrapper",
      "Rewrite all imports to bun: specifiers",
      "Convert the project to Bun.serve handlers",
      "Add a bundling step before startup"
    ],
    "correctIndex": 0,
    "explanation": "Interop means most Node code runs unchanged; the launcher swap is usually enough.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "What happens to a `#!/usr/bin/env node` shebang when migrating a TS CLI to Bun?",
    "options": [
      "Shebangs are ignored by both runtimes",
      "Change it to `#!/usr/bin/env bun` so the file executes under Bun directly",
      "Keep node: Bun delegates to Node binaries",
      "Add a second shebang line"
    ],
    "correctIndex": 1,
    "explanation": "Executable TS files need Bun in the shebang to run without a loader.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Which Node flags become unnecessary when running TS with Bun?",
    "options": [
      "--watch (Bun has its own equivalent)",
      "All CLI flags whatsoever",
      "--experimental-strip-types / ts-node registration flags",
      "NODE_ENV assignments"
    ],
    "correctIndex": 2,
    "explanation": "Bun transpiles TS natively, so strip-types style flags are redundant.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "What do you do with a `node --watch` dev script when migrating?",
    "options": [
      "Keep nodemon and ignore Bun watch",
      "Add --experimental-watch",
      "Bun watch only works in tests",
      "Use `bun --watch run <file>`"
    ],
    "correctIndex": 3,
    "explanation": "bun --watch restarts on changes natively.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "What happens to ts-jest transforms in a Jest config after moving to bun test?",
    "options": [
      "They become unnecessary; Bun transpiles TS itself",
      "They must be kept for types",
      "Bun reads ts-jest config literally",
      "Tests must be rewritten in JS"
    ],
    "correctIndex": 0,
    "explanation": "Remove the transform; bun:test loader handles .ts sources.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "What replaces a webpack/esbuild build step in many Bun migrations?",
    "options": [
      "A mandatory Rollup config",
      "`bun build` (Bun.build) for bundling",
      "vite build always",
      "No build is ever needed for browser code"
    ],
    "correctIndex": 1,
    "explanation": "Bun's bundler covers the common build step; browser apps may still use other tools.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "What is the migration path for an Express app's entry point?",
    "options": [
      "Express cannot load under Bun",
      "Rewrite routes to Bun.serve mandatory",
      "It usually keeps running as-is under bun; optionally migrate handlers to Bun.serve",
      "Add an Express-to-Bun adapter package"
    ],
    "correctIndex": 2,
    "explanation": "Node http compatibility carries frameworks over unchanged.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "What does running bare `bun` with no arguments open in a terminal?",
    "options": [
      "A help page only",
      "The package-manager UI",
      "An error demanding a file",
      "The Bun REPL, analogous to node's REPL"
    ],
    "correctIndex": 3,
    "explanation": "Bare bun drops into a REPL like bare node.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "What typically happens to ts-node, nodemon, and tsx devDependencies after migrating scripts to Bun?",
    "options": [
      "They can be removed from devDependencies",
      "They must stay for type checking",
      "Bun installs them automatically",
      "They conflict and must be pinned"
    ],
    "correctIndex": 0,
    "explanation": "Removing the wrapper tools is the point of the migration; tsc stays for type checks.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Why keep `tsc --noEmit` in CI even after migrating runtime to Bun?",
    "options": [
      "Bun's types are stricter than tsc",
      "Bun transpiles without type-checking, so type errors need a separate check",
      "CI requires tsc for Bun to install",
      "Type checking is runtime in Bun"
    ],
    "correctIndex": 1,
    "explanation": "Type safety still comes from tsc; Bun only strips types.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "What hashing algorithm backs plain `Bun.hash(value)` by default?",
    "options": [
      "A fast non-cryptographic 32-bit hash (wyhash family), not a cryptographic digest",
      "SHA-256 truncated to 32 bits",
      "MD5 as a number",
      "CRC32 (same guarantees as crypto)"
    ],
    "correctIndex": 0,
    "explanation": "Bun.hash is for fast fingerprints/cache keys; cryptographic needs use Bun.CryptoHasher.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "What does the second argument (seed) of Bun.hash(value, seed) do?",
    "options": [
      "Makes a weak hash cryptographic",
      "Changes the hash output domain so identical inputs hash differently per seed",
      "Appends the seed text to the result",
      "Encrypts the value first"
    ],
    "correctIndex": 1,
    "explanation": "Seeding separates hash spaces, e.g. per-table hash seeds.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "In Bun.Glob patterns, how does `**` differ from `*` as a full path segment?",
    "options": [
      "`**` matches exactly two segments",
      "Both are identical",
      "`**` matches zero or more path segments; `*` stays within one segment",
      "`*` crosses separators, `**` does not"
    ],
    "correctIndex": 2,
    "explanation": "Globstar spans directories; a single star never crosses '/'.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "What do character classes like `[a-z].ts` match in Bun.Glob?",
    "options": [
      "Any filename ending .ts",
      "Files starting with a letter",
      "Only literal '[a-z].ts'",
      "One character from the set/range, then .ts"
    ],
    "correctIndex": 3,
    "explanation": "Classes constrain a single character position.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "How do you match a literal star filename character with Bun.Glob?",
    "options": [
      "Escape it, e.g. `\\*`",
      "Quote the whole pattern",
      "Use `[*]`... actually escaping needed",
      "It's impossible"
    ],
    "correctIndex": 0,
    "explanation": "Backslash escapes magic characters so they're treated literally.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "What does `scan({ absolute: true })` change about yielded paths?",
    "options": [
      "Only files under root",
      "They are absolute paths instead of cwd-relative",
      "Sorted results",
      "Followed symlinks"
    ],
    "correctIndex": 1,
    "explanation": "Absolute scanning resolves each hit against the scan root.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "What does `new Bun.Glob('*.ts').match('sub/app.ts')` return and why?",
    "options": [
      "true — `*` spans directories",
      "It throws on separators",
      "false — `*` does not cross the '/' separator",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Single-star patterns segment-local by design.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Why must passwords never be verified with plain Bun.hash?",
    "options": [
      "Bun.hash is salted already",
      "It returns hex by default",
      "It is deterministic per process only",
      "It's a fast 32-bit fingerprint; password hashing needs a slow salted KDF (argon2id/bcrypt)"
    ],
    "correctIndex": 3,
    "explanation": "Fast hashes are brute-forced instantly if leaked; use Bun.password.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "What does CryptoHasher.update() accepting multiple chunks buy you?",
    "options": [
      "Incremental hashing of streamed data without buffering it all",
      "Encryption of the chunks",
      "Automatic compression",
      "Salt generation"
    ],
    "correctIndex": 0,
    "explanation": "Feed chunks as they arrive; digest() finishes the hash.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "What does `digest('base64')` on a CryptoHasher return versus 'hex'?",
    "options": [
      "A different (weaker) hash",
      "The same digest bytes encoded as base64 text instead of hex",
      "Bytes plus the algorithm name",
      "Only for sha256"
    ],
    "correctIndex": 1,
    "explanation": "Encoding options repackage identical digest bytes.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "What does Bun do for a bare specifier like `import x from 'lodash'`?",
    "options": [
      "Walks node_modules directories upward from the importing file",
      "Looks only in the cwd node_modules",
      "Downloads it on demand",
      "Errors unless aliased in tsconfig"
    ],
    "correctIndex": 0,
    "explanation": "Bare specifiers resolve through ancestor node_modules folders.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "What does a package.json `exports` field with a `bun` condition do under Bun?",
    "options": [
      "It is ignored by all runtimes",
      "Bun picks the bun-targeted entry when resolving that package",
      "It forces CommonJS",
      "It only affects bundling, never bun run"
    ],
    "correctIndex": 1,
    "explanation": "Conditions let packages ship runtime-specific entries; Bun selects its own.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "What does the `types` condition in exports affect?",
    "options": [
      "Which JS file Bun loads",
      "The transpile target",
      "TypeScript's declaration lookup only, not runtime resolution",
      "Node's CJS loading"
    ],
    "correctIndex": 2,
    "explanation": "types conditions serve the type checker, invisible at runtime.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "How does Bun resolve a `.js` specifier when only the `.ts` file exists (TS ESM style)?",
    "options": [
      "It throws module-not-found",
      "It downloads a .js build",
      "It loads the directory index",
      "It falls back to the .ts sibling (and similar substitutions)"
    ],
    "correctIndex": 3,
    "explanation": "Bun mirrors TS conventions so './util.js' can land on util.ts.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "What does `import.meta.resolve(specifier)` return?",
    "options": [
      "A resolved URL string for that specifier relative to the current module",
      "The file contents",
      "A Promise of the module",
      "Only for bare package names"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.resolve performs resolution without loading/evaluating the module.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "What happens on a self-referencing import using the package's own name?",
    "options": [
      "It always hits node_modules copies",
      "It resolves via the package's own exports to its entry",
      "It throws circular-import errors",
      "It is treated as a relative path"
    ],
    "correctIndex": 1,
    "explanation": "Packages can import themselves by name when exports are defined.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "What does `imports` (#-prefixed) in package.json enable?",
    "options": [
      "Public deep imports for consumers",
      "Global variables",
      "Private subpath aliases internal to the package, e.g. import from '#util'",
      "Automatic ESM conversion"
    ],
    "correctIndex": 2,
    "explanation": "# specifiers are package-private mappings resolved by the runtime.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Does Bun require file extensions on relative ESM imports like './util'?",
    "options": [
      "Yes, Node-style exact paths only",
      "Only .js is probed",
      "Only inside bun:test",
      "No; it probes extensions and index files"
    ],
    "correctIndex": 3,
    "explanation": "Extensionless relative imports resolve by probing like CJS-style loaders.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "What does a directory import './lib' fall back to after exact file misses?",
    "options": [
      "<dir>/index.* files and package.json main/module in that folder",
      "The parent directory listing",
      "The nearest package.json at root",
      "An empty module"
    ],
    "correctIndex": 0,
    "explanation": "Directory resolution tries index files and manifest entries.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "What does tsconfig `paths` without `baseUrl` resolve relative to in Bun?",
    "options": [
      "The cwd",
      "The tsconfig file's directory",
      "node_modules",
      "The entry file's folder"
    ],
    "correctIndex": 1,
    "explanation": "Paths mappings are anchored at the tsconfig location.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "```js\nconsole.log(typeof Bun.nanoseconds());\n```\nWhat prints?",
    "options": [
      "\"bigint\"",
      "\"string\"",
      "\"number\"",
      "\"undefined\""
    ],
    "correctIndex": 2,
    "explanation": "Bun.nanoseconds() returns a plain number count of nanoseconds from a monotonic clock.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "```js\nconsole.log(Bun.deepEquals({ a: [1, 2] }, { a: [1, 2] }));\n```\nWhat prints?",
    "options": [
      "false",
      "undefined",
      "It throws because objects differ by identity",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "deepEquals compares structure, so two separately built objects with the same nested values are equal.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```js\nconst v = await Bun.peek(Promise.resolve(42));\nconsole.log(v);\n```\nWhat prints?",
    "options": [
      "42",
      "42 (as a string)",
      "Promise { 42 }",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "peek returns the already-available fulfillment value, and awaiting it still yields 42.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "```js\nconsole.log(Bun.resolveSync('./util.ts', '/app/src/main.ts'));\n```\nWith /app/src/util.ts present, what prints?",
    "options": [
      "\"./util.ts\"",
      "\"/app/src/util.ts\" (an absolute path)",
      "\"util\"",
      "It throws because resolveSync is async-only"
    ],
    "correctIndex": 1,
    "explanation": "Resolution is relative to the parent file and returns an absolute path.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```js\nconsole.log(Bun.version.split('.').length >= 2);\n```\nWhat prints?",
    "options": [
      "false",
      "undefined",
      "true",
      "It throws a TypeError"
    ],
    "correctIndex": 2,
    "explanation": "Bun.version is a dotted release string such as 1.2.3, so splitting on '.' yields at least two parts.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "```js\nconsole.log(Object.hasOwn(globalThis, 'Bun'));\n```\nUnder bun run, what prints?",
    "options": [
      "false",
      "\"true\"",
      "It throws a ReferenceError",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "The Bun runtime installs Bun as an own property of the global object.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```js\nconsole.log(import.meta.url.startsWith('file://'));\n```\nIn a file run with bun run, what prints?",
    "options": [
      "true",
      "false",
      "undefined",
      "The full file path itself"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.url is a file URL for the current module, so the prefix check is true.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "```js\nconst u = new TextEncoder().encode('héllo');\nconsole.log(u.byteLength);\n```\nUnder bun run, what prints?",
    "options": [
      "5",
      "6",
      "7",
      "It throws on non-ASCII input"
    ],
    "correctIndex": 1,
    "explanation": "UTF-8 encodes é as two bytes, so the 5-character string occupies 6 bytes.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "```js\nconsole.log(typeof queueMicrotask);\n```\nUnder bun run, what prints?",
    "options": [
      "\"undefined\"",
      "\"object\"",
      "\"function\"",
      "It throws because Bun has no microtask queue"
    ],
    "correctIndex": 2,
    "explanation": "queueMicrotask is a standard global Bun implements.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 710,
    "type": "practical",
    "question": "```js\nconsole.log(Bun.deepEquals(NaN, NaN));\n```\nWhat prints?",
    "options": [
      "false",
      "It throws a TypeError",
      "undefined",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "deepEquals uses value equality where NaN equals NaN, unlike === which reports them unequal.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```ts\ninterface User { name: string }\nconst u: User = { name: 'Ada' };\nconsole.log(u.name);\n```\nUnder bun run this prints:",
    "options": [
      "undefined",
      "{ name: 'Ada' }",
      "Ada",
      "It throws a type error"
    ],
    "correctIndex": 2,
    "explanation": "The interface annotation is erased and the object literal runs normally.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "```ts\nclass Box<T> { constructor(private v: T) {} get() { return this.v; } }\nconsole.log(new Box<number>(7).get());\n```\nUnder bun run this prints:",
    "options": [
      "undefined",
      "It throws because generics need instantiating",
      "NaN",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Generics and private are type-only; the constructor stores 7 as a normal property.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```ts\nenum Animal { Dog, Cat }\nconsole.log(Animal[0]);\n```\nUnder bun run this prints:",
    "options": [
      "\"Dog\"",
      "undefined",
      "0",
      "It throws because enums are erasable"
    ],
    "correctIndex": 0,
    "explanation": "Numeric enums exist at runtime as objects with reverse mappings, so Animal[0] is 'Dog'.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "```ts\nenum Animal { Dog = 'dog' }\nconsole.log(Animal.Dog);\n```\nUnder bun run this prints:",
    "options": [
      "\"Dog\"",
      "\"dog\"",
      "undefined",
      "Animal"
    ],
    "correctIndex": 1,
    "explanation": "String enums keep their assigned string values as ordinary properties.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "```ts\nfunction greet(): string;\nfunction greet(): string { return 'hi'; }\nconsole.log(greet());\n```\nUnder bun run this prints:",
    "options": [
      "It throws: overloads need a dispatcher",
      "undefined",
      "\"hi\"",
      "\"function greet\""
    ],
    "correctIndex": 2,
    "explanation": "Only the implementation signature remains after transpilation, so greet() returns 'hi'.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "```ts\nclass Counter { private secret = 41; }\nconst c = new Counter() as unknown as { secret: number };\nconsole.log(c.secret + 1);\n```\nUnder bun run this prints:",
    "options": [
      "undefined (private hides it)",
      "It throws a privacy TypeError at runtime",
      "NaN",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "private is erased, so secret is a readable property holding 41.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "```ts\nlet n!: number;\nn = 3;\nconsole.log(n * 2);\n```\nUnder bun run this prints:",
    "options": [
      "6",
      "undefined",
      "It throws because n was never declared",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "The definite-assignment assertion is erased; the later assignment works normally.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```ts\nconst v = 'x' as unknown as string;\nconsole.log(typeof v);\n```\nUnder bun run this prints:",
    "options": [
      "\"undefined\"",
      "\"string\"",
      "\"unknown\"",
      "It throws a cast error"
    ],
    "correctIndex": 1,
    "explanation": "`as` assertions are erased, so typeof sees the actual string value.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "```ts\nconst xs: readonly number[] = [1, 2];\n(xs as number[]).push(3);\nconsole.log(xs.length);\n```\nUnder bun run this prints:",
    "options": [
      "2, because readonly freezes arrays",
      "It throws a TypeError on push",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "readonly is erased, so the push succeeds and length becomes 3.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```ts\nimport type { Id } from './ids.ts';\nconst id: Id = 'u1';\nconsole.log(id);\n```\nGiven that ids.ts only exports types, under bun run this prints:",
    "options": [
      "It throws because Id is not a value",
      "undefined, because type imports erase the variable",
      "{}",
      "\"u1\""
    ],
    "correctIndex": 3,
    "explanation": "The type-only import and annotation vanish; the string assignment runs fine.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('len', () => { expect([1, 2, 3]).toHaveLength(3); });\n```\nResult:",
    "options": [
      "It fails because toHaveLength checks bytes",
      "It throws: arrays have no length matcher",
      "The test passes",
      "It is skipped"
    ],
    "correctIndex": 2,
    "explanation": "toHaveLength asserts the length property equals 3, which holds.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('contains', () => { expect([1, 2, 3]).toContain(2); });\n```\nResult:",
    "options": [
      "It fails: toContain only works for strings",
      "It throws because 2 is not an object",
      "It is reported as todo",
      "The test passes"
    ],
    "correctIndex": 3,
    "explanation": "toContain finds the element 2 in the array, so the assertion passes.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('partial', () => { expect({ a: 1, b: 2 }).toMatchObject({ a: 1 }); });\n```\nResult:",
    "options": [
      "The test passes",
      "It fails because b is extra",
      "It throws: toMatchObject needs two objects",
      "It is skipped"
    ],
    "correctIndex": 0,
    "explanation": "toMatchObject checks only the specified subset of properties.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('nullish', () => { expect(null).toBeNull(); });\n```\nResult:",
    "options": [
      "It fails: null is not undefined",
      "The test passes",
      "It throws because toBeNull is Jest-only",
      "It passes only on retry"
    ],
    "correctIndex": 1,
    "explanation": "toBeNull asserts strict null, which matches.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('regex', () => { expect('hello bun').toMatch(/bun/); });\n```\nResult:",
    "options": [
      "It fails because toMatch needs equal strings",
      "It throws: strings cannot be matched",
      "The test passes",
      "It is reported as skipped"
    ],
    "correctIndex": 2,
    "explanation": "toMatch tests the substring/regex against the string and finds 'bun'.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('gt', () => { expect(5).toBeGreaterThan(3); });\n```\nResult:",
    "options": [
      "It fails because 5 is not greater than 3",
      "It throws: matcher is for strings only",
      "It is reported as todo",
      "The test passes"
    ],
    "correctIndex": 3,
    "explanation": "5 is greater than 3, so the assertion passes.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('async-ok', async () => { await expect(Promise.resolve(2)).resolves.toBe(2); });\n```\nResult:",
    "options": [
      "The test passes",
      "It fails: resolves needs a rejection",
      "It throws because the test is not async",
      "It hangs until timeout"
    ],
    "correctIndex": 0,
    "explanation": "resolves unwraps the fulfilled promise to 2 and toBe(2) passes.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 728,
    "type": "practical",
    "question": "```ts\nimport { expect, mock, test } from 'bun:test';\ntest('ret', () => { const f = mock(() => 1); f.mockReturnValue(9); expect(f()).toBe(9); });\n```\nResult:",
    "options": [
      "It fails because the original impl returns 1",
      "The test passes",
      "It prints 1 and fails",
      "It throws: mockReturnValue is not a function"
    ],
    "correctIndex": 1,
    "explanation": "mockReturnValue overrides the implementation result, so f() is 9.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest('not', () => { expect(1).not.toBe(2); });\n```\nResult:",
    "options": [
      "It fails because .not inverts to equality",
      "It throws: .not only works on mocks",
      "The test passes",
      "It is skipped"
    ],
    "correctIndex": 2,
    "explanation": "not.toBe(2) holds because 1 is not 2.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "```ts\nimport { expect, test } from 'bun:test';\ntest.each([1, 2])('n=%i', (n) => { expect(n).toBeGreaterThan(0); });\n```\nResult:",
    "options": [
      "One test runs twice",
      "It throws: test.each needs objects",
      "Both tests fail on the second case",
      "Two tests are created, both pass"
    ],
    "correctIndex": 3,
    "explanation": "Each row becomes its own test; 1 and 2 are both greater than 0.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 731,
    "type": "practical",
    "question": "```\n# comment\nGREETING=hello\nPORT=3000\n```\nWith .env as shown and a clean shell, what does `console.log(process.env.GREETING, typeof process.env.PORT)` print under bun run?",
    "options": [
      "hello number",
      "undefined string",
      "hello string",
      "hello undefined"
    ],
    "correctIndex": 2,
    "explanation": "Values load as strings, so PORT reads back with typeof 'string'.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "```\nSPACED    =    trimmed value\n```\nWith .env as shown, what is process.env.SPACED?",
    "options": [
      "\"   trimmed value\"",
      "undefined",
      "\"SPACED    =    trimmed value\"",
      "\"trimmed value\""
    ],
    "correctIndex": 3,
    "explanation": "Whitespace around the key and equals sign is trimmed by the parser.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 733,
    "type": "practical",
    "question": "```ts\nprocess.env.COUNT = 42 as any;\nconsole.log(typeof process.env.COUNT, process.env.COUNT);\n```\nWhat prints?",
    "options": [
      "string 42",
      "number 42",
      "undefined 42",
      "boolean true"
    ],
    "correctIndex": 0,
    "explanation": "Assignments into process.env are coerced to strings.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "```ts\nprocess.env.TMP_X = '1';\ndelete process.env.TMP_X;\nconsole.log(process.env.TMP_X);\n```\nWhat prints?",
    "options": [
      "\"null\"",
      "undefined",
      "\"\" (empty string)",
      "It throws a ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "delete removes the variable, so the read is undefined.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```\nA=first\nA=second\n```\nWith .env as shown, what is process.env.A?",
    "options": [
      "\"first\"",
      "\"firstsecond\"",
      "\"second\"",
      "It throws on duplicate keys"
    ],
    "correctIndex": 2,
    "explanation": "Within one file the later duplicate assignment wins.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "```\nEMPTYQ=\"\"\n```\nWith .env as shown, what is process.env.EMPTYQ?",
    "options": [
      "undefined",
      "\"\\\"\\\"\" (two quote characters)",
      "It throws a parse error",
      "\"\" (empty string)"
    ],
    "correctIndex": 3,
    "explanation": "Double quotes are stripped, leaving an empty string value.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "```\nBASE=one\nDERIVED=$BASE-two\n```\nWith .env as shown, what is process.env.DERIVED?",
    "options": [
      "\"one-two\"",
      "\"$BASE-two\" (unexpanded)",
      "undefined",
      "\"one\""
    ],
    "correctIndex": 0,
    "explanation": "Bun expands $BASE references to earlier variables in the file.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "```ts\n// run from /app/sub with: bun run ../app.ts\n// /app/.env has MARKER=root ; /app/sub has no .env\nconsole.log(process.env.MARKER);\n```\nWhat prints?",
    "options": [
      "\"root\"",
      "undefined",
      "It throws because .env was not found",
      "\"sub\""
    ],
    "correctIndex": 1,
    "explanation": "Env files load relative to the working directory (/app/sub), not the entry file's directory.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "```\nexport MODE=fast # trailing comment\n```\nWith .env as shown, what is process.env.MODE?",
    "options": [
      "\"fast # trailing comment\"",
      "undefined",
      "\"fast\"",
      "\"export MODE\""
    ],
    "correctIndex": 2,
    "explanation": "The parser accepts the export prefix and drops the unquoted trailing comment.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```\nMULTILINE=\"a\\nb\"\n```\nWith .env as shown (backslash-n inside double quotes), what is process.env.MULTILINE?",
    "options": [
      "The literal text a\\nb with a backslash",
      "undefined",
      "\"a\" (truncated at the escape)",
      "A two-line string a\\nb (real newline)"
    ],
    "correctIndex": 3,
    "explanation": "Double-quoted dotenv values expand \\n into a real newline.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```ts\nawait Bun.write('a.txt', 'héllo');\nconsole.log((await Bun.file('a.txt').arrayBuffer()).byteLength);\n```\nWhat prints?",
    "options": [
      "5",
      "7",
      "6",
      "It throws because text cannot be written"
    ],
    "correctIndex": 2,
    "explanation": "é is two bytes in UTF-8, so 'héllo' occupies 6 bytes.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```ts\nawait Bun.write('arr.json', '[1,2,3]');\nconsole.log(await Bun.file('arr.json').json());\n```\nWhat prints?",
    "options": [
      "\"[1,2,3]\" (a string)",
      "1",
      "It throws because json() needs objects",
      "[ 1, 2, 3 ] (an array)"
    ],
    "correctIndex": 3,
    "explanation": "json() parses JSON arrays as well as objects.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "```ts\nawait Bun.write('x.txt', 'abcdef');\nconsole.log(await Bun.file('x.txt').slice(2, 4).text());\n```\nWhat prints?",
    "options": [
      "\"cd\"",
      "\"ab\"",
      "\"cdef\"",
      "\"\" (empty)"
    ],
    "correctIndex": 0,
    "explanation": "slice(start, end) follows Blob semantics: bytes 2..3 of 'abcdef' are 'cd'.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "```ts\nawait Bun.write('empty.txt', '');\nconsole.log(Bun.file('empty.txt').size);\n```\nWhat prints?",
    "options": [
      "undefined",
      "0",
      "-1",
      "It throws for empty files"
    ],
    "correctIndex": 1,
    "explanation": "An empty file reports size 0.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```ts\nconst w = Bun.file('out.txt').writer();\nw.write('a');\nawait w.flush();\nw.write('b');\nw.end();\nconsole.log(await Bun.file('out.txt').text());\n```\nWhat prints?",
    "options": [
      "\"a\" (flush ends the writer)",
      "\"b\"",
      "\"ab\"",
      "It throws because flush closed the file"
    ],
    "correctIndex": 2,
    "explanation": "flush pushes 'a' without ending, then 'b' appends to make 'ab'.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 746,
    "type": "practical",
    "question": "```ts\nconsole.log(Bun.file('page.html', { type: 'text/html' }).type);\n```\nWhat prints?",
    "options": [
      "\"text/html;charset=utf-8\" always",
      "\"application/octet-stream\"",
      "undefined",
      "\"text/html\""
    ],
    "correctIndex": 3,
    "explanation": "An explicit type option is used verbatim for the BunFile's type.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```ts\nawait Bun.write('n.bin', new Uint8Array([104, 105]));\nconsole.log(await Bun.file('n.bin').text());\n```\nWhat prints?",
    "options": [
      "\"hi\"",
      "undefined",
      "It throws: binary cannot be text",
      "\"104,105\""
    ],
    "correctIndex": 0,
    "explanation": "Bytes 104 and 105 decode as ASCII 'h' and 'i'.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "```ts\nawait Bun.write('bad.json', 'not json');\ntry { await Bun.file('bad.json').json(); console.log('ok'); }\ncatch { console.log('threw'); }\n```\nWhat prints?",
    "options": [
      "ok",
      "threw",
      "not json",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Invalid JSON makes json() reject, which the catch reports.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 749,
    "type": "practical",
    "question": "```ts\nconst n = await Bun.write('five.txt', 'hello');\nconsole.log(n);\n```\nWhat prints?",
    "options": [
      "true",
      "\"hello\"",
      "5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write resolves to the number of bytes written.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "```ts\nconsole.log(Bun.file('pic.png').type);\n```\nFor a .png path, what prints?",
    "options": [
      "\"application/octet-stream\"",
      "\"text/png\"",
      "undefined",
      "\"image/png\""
    ],
    "correctIndex": 3,
    "explanation": "Bun guesses the MIME type from the .png extension.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "```ts\nconst r = Bun.spawnSync(['echo', 'hi']);\nconsole.log(r.stdout.toString().trim(), r.exitCode);\n```\nWhat prints?",
    "options": [
      "undefined 0",
      "hi undefined",
      "hi 0",
      "It throws: spawnSync has no stdout"
    ],
    "correctIndex": 2,
    "explanation": "spawnSync returns stdout as a Buffer alongside exitCode 0.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```ts\nconst out = await $`pwd`.cwd(import.meta.dir).text();\nconsole.log(out.trim() === import.meta.dir);\n```\nWhat prints?",
    "options": [
      "false",
      "undefined",
      "It throws: cwd is spawn-only",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "The chained .cwd() runs pwd inside the module's directory.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "```js\nconst p = Bun.spawn(['echo', 'hi']);\nconsole.log(typeof p.pid);\n```\nWhat prints for a successfully spawned process?",
    "options": [
      "\"number\"",
      "\"string\"",
      "\"undefined\"",
      "\"bigint\""
    ],
    "correctIndex": 0,
    "explanation": "Spawned processes expose a numeric pid immediately.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "```ts\nconst out = await $`echo ${4 + 2}`.text();\nconsole.log(out.trim());\n```\nWhat prints?",
    "options": [
      "\"4 + 2\"",
      "6",
      "undefined",
      "It throws on number interpolation"
    ],
    "correctIndex": 1,
    "explanation": "Interpolated numbers are stringified and escaped into the command.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "```ts\nconst out = await $`echo ${['a', 'b']}`.text();\nconsole.log(out.trim());\n```\nWhat prints?",
    "options": [
      "[a,b]",
      "\"a\"",
      "a b",
      "It throws: arrays cannot interpolate"
    ],
    "correctIndex": 2,
    "explanation": "Arrays interpolate as space-joined escaped arguments.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "```ts\nconst out = await $`echo ${\"$HOME\"}`.text();\nconsole.log(out.trim());\n```\nWhat prints?",
    "options": [
      "The user's home directory",
      "undefined",
      "(an empty line)",
      "$HOME"
    ],
    "correctIndex": 3,
    "explanation": "Interpolation is escaped/quoted, so the literal text $HOME is echoed.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```ts\nconst p = Bun.spawn(['cat'], { stdin: 'pipe', stdout: 'pipe' });\np.stdin.write('hi');\np.stdin.end();\nconsole.log(await new Response(p.stdout).text());\n```\nWhat prints?",
    "options": [
      "hi",
      "\"\" (nothing, cat got no stdin)",
      "It throws: stdin is not writable",
      "hi\\n only if echoed"
    ],
    "correctIndex": 0,
    "explanation": "Writing to the child's stdin pipe and ending it makes cat output 'hi'.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 758,
    "type": "practical",
    "question": "```ts\nconst r = await $`printf x`.bytes();\nconsole.log(r.length);\n```\nWhat prints?",
    "options": [
      "2",
      "1",
      "undefined",
      "It throws: bytes() is Response-only"
    ],
    "correctIndex": 1,
    "explanation": "ShellPromise.bytes() resolves to the stdout bytes; 'x' is one byte.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "```ts\nconst r = await $`false`.quiet().nothrow();\nconsole.log(r.exitCode);\n```\nWhat prints?",
    "options": [
      "0",
      "undefined",
      "1",
      "It throws despite .nothrow()"
    ],
    "correctIndex": 2,
    "explanation": "false exits 1, and nothrow hands back the result instead of throwing.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "```ts\ntry { await $`exit 3`; console.log('ok'); } catch (e: any) { console.log(e.exitCode); }\n```\nWhat prints?",
    "options": [
      "ok",
      "undefined",
      "1",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Without nothrow, a non-zero exit throws a ShellError carrying exitCode 3.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "```ts\n// w.ts\nself.onmessage = (e) => { const d = e.data as Date; self.postMessage(d.getTime()); };\n// main\nconst w = new Worker('./w.ts', { type: 'module' });\nw.onmessage = (e) => console.log(e.data);\nw.postMessage(new Date(0));\n```\nWhat prints?",
    "options": [
      "undefined",
      "A Date object",
      "0",
      "Thu Jan 01 1970..."
    ],
    "correctIndex": 2,
    "explanation": "Structured clone preserves Date on the worker side; getTime() replies 0.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "```ts\nconst rs = new ReadableStream({\n  start(c) { c.enqueue(new TextEncoder().encode('a')); c.enqueue(new TextEncoder().encode('b')); c.close(); }\n});\nconsole.log(await new Response(rs).text());\n```\nWhat prints?",
    "options": [
      "\"a\" only",
      "It throws: Response needs a string",
      "undefined",
      "\"ab\""
    ],
    "correctIndex": 3,
    "explanation": "Response consumes the stream chunks in order, giving 'ab'.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 763,
    "type": "practical",
    "question": "```ts\nconst chunks: string[] = [];\nconst ws = new WritableStream({ write(chunk) { chunks.push(chunk); } });\nconst writer = ws.getWriter();\nawait writer.write('x');\nawait writer.close();\nconsole.log(chunks.join(''));\n```\nWhat prints?",
    "options": [
      "\"x\"",
      "\"\" (close discards writes)",
      "undefined",
      "It throws: WritableStream is browser-only"
    ],
    "correctIndex": 0,
    "explanation": "The writer delivers 'x' to the sink before close.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 764,
    "type": "practical",
    "question": "```ts\nconst ts = new TransformStream({ transform(chunk, c) { c.enqueue(String(chunk).toUpperCase()); } });\nconst out = new Response(new Blob(['ab']).stream().pipeThrough(ts));\nconsole.log(await out.text());\n```\nWhat prints?",
    "options": [
      "\"ab\" unchanged",
      "\"AB\"",
      "It throws: pipeThrough needs a reader",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The transform upper-cases each chunk before it reaches the response.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "```ts\nconst reader = new Blob(['hé']).stream().getReader();\nlet total = 0;\nfor (;;) { const { done, value } = await reader.read(); if (done) break; total += value.byteLength; }\nconsole.log(total);\n```\nWhat prints?",
    "options": [
      "2",
      "5",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "é is two UTF-8 bytes, so the blob stream carries 3 bytes total.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "```ts\nconst rs = new ReadableStream({ start(c) { c.enqueue(1); } });\nconst reader = rs.getReader();\nawait reader.cancel();\nconsole.log((await reader.read()).done);\n```\nWhat prints?",
    "options": [
      "false",
      "It throws: cannot read after cancel",
      "undefined",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "After cancel(), further reads resolve with done: true.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```ts\n// module worker\nimport { helper } from './helper.ts';\nself.onmessage = () => self.postMessage(helper());\nconsole.log('worker with type module loaded');\n```\nCreated with { type: 'module' }, the worker:",
    "options": [
      "Runs — imports inside the module worker resolve",
      "Fails: workers cannot import",
      "Runs only in browsers",
      "Throws because type:'module' is invalid"
    ],
    "correctIndex": 0,
    "explanation": "Module workers support ESM imports like the main module graph.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 768,
    "type": "practical",
    "question": "```ts\nconst w = new Worker('./w.ts');\nw.terminate();\nw.terminate();\nconsole.log('ok');\n```\nWhat prints?",
    "options": [
      "It throws on second terminate",
      "ok",
      "undefined",
      "It hangs waiting for the worker"
    ],
    "correctIndex": 1,
    "explanation": "terminate() is idempotent; calling it twice is harmless.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "```ts\nlet total = 0;\nfor await (const chunk of new Blob(['ab', 'cde']).stream()) total += chunk.byteLength;\nconsole.log(total);\n```\nWhat prints?",
    "options": [
      "2",
      "3",
      "5",
      "It throws: Blob streams need a reader"
    ],
    "correctIndex": 2,
    "explanation": "Iterating the blob stream sums 2 + 3 = 5 bytes.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "```ts\nconst s = new Blob(['hi']).stream();\nconst r1 = s.getReader();\nr1.releaseLock();\nconst r2 = s.getReader();\nconsole.log(typeof r2.read);\n```\nWhat prints?",
    "options": [
      "It throws: a stream can be locked only once ever",
      "\"undefined\"",
      "\"object\"",
      "\"function\""
    ],
    "correctIndex": 3,
    "explanation": "After releaseLock the stream can be locked again by a new reader.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 771,
    "type": "practical",
    "question": "```\n$ bun install --dry-run\n```\nIn a fresh clone with a lockfile, afterwards:",
    "options": [
      "node_modules is fully installed",
      "The lockfile was deleted",
      "node_modules is still absent; only a plan was printed",
      "Lifecycle scripts ran"
    ],
    "correctIndex": 2,
    "explanation": "Dry-run changes nothing on disk.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "```json\n{ \"dependencies\": { \"left-pad\": \"1.3.0\" } }\n```\nAfter `bun add left-pad@1.3.0`, package.json records left-pad as:",
    "options": [
      "Exactly \"1.3.0\" unless --exact is passed",
      "\"latest\"",
      "A tarball URL",
      "A range resolved from 1.3.0 (caret range by default)"
    ],
    "correctIndex": 3,
    "explanation": "Plain add saves a caret range; --exact is needed to pin the bare version.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 773,
    "type": "practical",
    "question": "```\n$ bun add ./vendor.tgz\n```\nAfterwards, importing the vendored package from node_modules:",
    "options": [
      "Works like any installed dependency",
      "Fails: tarballs need manual extraction",
      "Only works inside bun:test",
      "Requires a restart of the shell"
    ],
    "correctIndex": 0,
    "explanation": "Tarball installs land in node_modules with normal resolution.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 774,
    "type": "practical",
    "question": "```\n$ bun pm cache rm\n$ bun install\n```\nThe install afterwards:",
    "options": [
      "Fails because the cache is required",
      "Re-downloads packages into a fresh cache",
      "Reuses node_modules and skips downloads",
      "Deletes package.json"
    ],
    "correctIndex": 1,
    "explanation": "Clearing the cache forces re-download but installs still succeed.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "```toml\n[install]\nstrategy = \"isolated\"\n```\nWith this bunfig.toml, `bun install` produces:",
    "options": [
      "A single flat tree at the root",
      "No node_modules at all",
      "Per-package isolated node_modules rather than one flat hoisted tree",
      "Only an isolated lockfile directory"
    ],
    "correctIndex": 2,
    "explanation": "Isolated strategy mirrors pnpm's per-dependent layout.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 776,
    "type": "practical",
    "question": "```\n$ bun install --ignore-scripts\n```\nFor a dependency with a postinstall script, that script:",
    "options": [
      "Runs but its output is hidden",
      "Runs twice for safety",
      "Blocks the install with an error",
      "Is not executed during this install"
    ],
    "correctIndex": 3,
    "explanation": "ignore-scripts skips lifecycle scripts, useful when they are untrusted or unnecessary.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 777,
    "type": "practical",
    "question": "```\n$ NODE_ENV=production bun install\n```\ndevDependencies such as vitest are:",
    "options": [
      "Omitted, as with --production",
      "Installed anyway",
      "Installed but not linked",
      "Promoted to dependencies"
    ],
    "correctIndex": 0,
    "explanation": "Production installs skip devDependencies even without the explicit flag.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 778,
    "type": "practical",
    "question": "```\n# in packages/a of a monorepo\n$ bun install\n```\nWhat gets installed?",
    "options": [
      "Only packages/a's deps, separately locked",
      "The root workspace's full dependency set per the root lockfile",
      "Nothing: it errors outside the root",
      "Only production deps"
    ],
    "correctIndex": 1,
    "explanation": "Subdirectory installs delegate to the workspace root.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 779,
    "type": "practical",
    "question": "```\n$ bun add --exact lodash\n```\npackage.json records lodash as:",
    "options": [
      "\"^4.x\" range",
      "\"latest\"",
      "The exact resolved version with no caret",
      "\"*\""
    ],
    "correctIndex": 2,
    "explanation": "--exact pins the bare version string instead of a caret range.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 780,
    "type": "practical",
    "question": "```\n$ bun link ../shared-lib\n```\nIn another project, `bun link shared-lib` then makes imports of shared-lib:",
    "options": [
      "Copy code into node_modules",
      "Download from the registry",
      "Fail unless published",
      "Resolve to the linked directory's files"
    ],
    "correctIndex": 3,
    "explanation": "Linking wires the local directory into resolution by package name.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 781,
    "type": "practical",
    "question": "```ts\nconst r = await Bun.build({ entrypoints: ['./a.ts'], outdir: './out' });\nconsole.log(r.success, r.outputs[0].path.endsWith('.js'));\n```\nWith a valid a.ts, what prints?",
    "options": [
      "false true",
      "true undefined",
      "true true",
      "It throws: outputs has no path"
    ],
    "correctIndex": 2,
    "explanation": "A successful build reports success and a .js output path.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```ts\nconst r = await Bun.build({ entrypoints: ['./i.ts'], outdir: './out', entryNaming: '[name].bundle.js' });\n```\nEntry i.ts emits to:",
    "options": [
      "out/i.js (entryNaming ignored)",
      "out/[name].bundle.js literally",
      "It errors: brackets need escaping",
      "out/i.bundle.js"
    ],
    "correctIndex": 3,
    "explanation": "The [name] token expands to the entry basename without extension.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```html\n<script type=\"module\" src=\"./app.ts\"></script>\n```\nWith Bun.build({ entrypoints: ['./index.html'], outdir: './out' }), the output:",
    "options": [
      "Contains bundled JS with the script tag rewritten",
      "Is the HTML copied verbatim, app.ts ignored",
      "Errors because HTML entries are unsupported",
      "Is a JSON manifest only"
    ],
    "correctIndex": 0,
    "explanation": "HTML entrypoints bundle referenced assets and emit rewritten HTML.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 784,
    "type": "practical",
    "question": "```ts\nawait Bun.build({ entrypoints: ['./a.ts', './b.ts'], outdir: './out', splitting: false });\n```\nBoth a.ts and b.ts import shared.ts; the output:",
    "options": [
      "Emits one shared chunk both import",
      "Duplicates shared.ts code into both a.js and b.js",
      "Drops shared.ts from the second bundle",
      "Fails: splitting is required for two entries"
    ],
    "correctIndex": 1,
    "explanation": "Non-split builds make each entry self-contained.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 785,
    "type": "practical",
    "question": "```ts\nconst r = await Bun.build({ entrypoints: ['./i.ts'], outdir: './out', packages: 'external' });\n```\ni.ts imports 'lodash'; the bundle:",
    "options": [
      "Inlines all of lodash into the bundle",
      "Errors because lodash was not listed",
      "Leaves `import ... from 'lodash'` as a runtime import",
      "Downloads lodash at build time"
    ],
    "correctIndex": 2,
    "explanation": "packages:'external' keeps every package import external.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "```ts\nawait Bun.build({ entrypoints: ['./i.ts'], outdir: './out', define: { 'process.env.DEBUG': 'false' }, minify: true });\n```\nCode `if (process.env.DEBUG) { expensive() }` in the bundle:",
    "options": [
      "Runs expensive() because define is runtime-only",
      "Throws ReferenceError for DEBUG",
      "Keeps the branch but prints a warning",
      "Has the dead branch removed by the minifier"
    ],
    "correctIndex": 3,
    "explanation": "define substitutes false and minify folds away the dead branch.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 787,
    "type": "practical",
    "question": "```ts\nimport cfg from './cfg.json';\nconsole.log(cfg.n);\n```\nBundled with the default json loader, cfg.json = {\"n\": 5}, this prints:",
    "options": [
      "5",
      "\"{\\\"n\\\": 5}\" (raw text)",
      "undefined",
      "It throws: JSON needs a plugin"
    ],
    "correctIndex": 0,
    "explanation": "The default json loader parses the file into an object.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "```ts\nawait Bun.build({ entrypoints: ['./i.ts'], outdir: './out', target: 'browser' });\n```\ni.ts imports a package with browser and node exports conditions; the bundle uses:",
    "options": [
      "The bun condition",
      "The browser condition",
      "The node condition always",
      "Both, duplicated"
    ],
    "correctIndex": 1,
    "explanation": "Browser target resolves the browser exports condition.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 789,
    "type": "practical",
    "question": "```ts\nconst r = await Bun.build({ entrypoints: ['./i.ts'], root: './src', outdir: './out', naming: '[dir]/[name]-[hash].[ext]' });\n```\nFor src/pages/home.ts the output path contains:",
    "options": [
      "home.js with no directory",
      "src/pages/home.js literally",
      "pages/home-<hash>.js (dir token preserved)",
      "It errors: [dir] needs splitting"
    ],
    "correctIndex": 2,
    "explanation": "The [dir] token mirrors the path relative to root.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "```ts\nawait Bun.build({ entrypoints: ['./i.ts'], outdir: './out', loader: { '.md': 'text' } });\n```\ni.ts: `import md from './note.md'` with note.md = '# Hi' — md is:",
    "options": [
      "An object parsed from markdown",
      "The file path string",
      "undefined",
      "The string \"# Hi\""
    ],
    "correctIndex": 3,
    "explanation": "The text loader turns the file contents into a string binding.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 791,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'ts' });\nconsole.log(tr.transformSync('export interface U { a: number } const x = 1;').code.includes('interface'));\n```\nWhat prints?",
    "options": [
      "true",
      "It throws on interfaces",
      "false",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Interfaces are erased from the transformed code.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'jsx' });\nconst { code } = tr.transformSync('const el = <>hi</>;');\nconsole.log(code.includes('Fragment'));\n```\nWhat prints?",
    "options": [
      "false",
      "It throws: fragments need React 18",
      "undefined",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Fragments compile to Fragment jsx calls under the automatic runtime.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 793,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'ts' });\nconsole.log(tr.scanImports(\"import a from './a'; import b from 'react';\"));\n```\nWhat prints?",
    "options": [
      "[ './a', 'react' ]",
      "[ 'a', 'b' ]",
      "[] (empty)",
      "It throws: scanImports needs a file path"
    ],
    "correctIndex": 0,
    "explanation": "scanImports lists the module specifiers in source order.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'ts' });\nconsole.log(tr.transformSync('enum E { A }').code.includes('E'));\n```\nWhat prints?",
    "options": [
      "false",
      "true",
      "It throws on enums",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Enums generate runtime code mentioning E.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'tsx', jsx: { runtime: 'automatic', importSource: 'react' } });\nconsole.log(tr.transformSync('<span>x</span>').code.includes('jsx'));\n```\nWhat prints?",
    "options": [
      "false",
      "React.createElement",
      "true",
      "It throws: automatic needs classic"
    ],
    "correctIndex": 2,
    "explanation": "Automatic runtime emits jsx() calls.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 796,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'js' });\nconsole.log(tr.transformSync('const n = 1_000;').code.includes('1_000'));\n```\nWhat prints?",
    "options": [
      "false",
      "It throws: separators unsupported",
      "1000 as a number",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "The separator is preserved for modern targets.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```ts\n// build-info.ts: export function answer() { return 42; }\nimport { answer } from './build-info.ts' with { type: 'macro' };\nconsole.log(answer);\n```\nRunning main.ts with bun run, answer in the output code is:",
    "options": [
      "The inlined literal 42",
      "A function value at runtime",
      "A thrown macro error",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Macro calls evaluate at transpile time and inline their result.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'tsx' });\nconst { code } = tr.transformSync('const el = <p>hi</p>;');\nconsole.log(code.includes('<p>'));\n```\nWhat prints?",
    "options": [
      "true",
      "false",
      "It throws: loader tsx needs files",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "JSX is transformed away, so no raw tag remains.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 799,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'ts' });\nconsole.log(tr.transformSync('type ID = string;').code.trim());\n```\nWhat prints?",
    "options": [
      "\"type ID = string;\"",
      "undefined",
      "\"\" (empty, type-only code erased)",
      "It throws on type aliases"
    ],
    "correctIndex": 2,
    "explanation": "A lone type alias transpiles to nothing.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "```ts\nconst tr = new Bun.Transpiler({ loader: 'ts', target: 'browser' });\nconsole.log(tr.transformSync('const y = a?.b;').code.includes('?.'));\n```\nWhat prints?",
    "options": [
      "true (never lowered)",
      "It throws: target browser unsupported",
      "undefined",
      "false (lowered for older browsers)"
    ],
    "correctIndex": 3,
    "explanation": "Browser target transpiles optional chaining into a conditional expression.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```dockerfile\nFROM oven/bun:1-slim\nWORKDIR /app\nCOPY app ./app\nENTRYPOINT [\"./app\"]\n```\nWhere ./app came from `bun build --compile` on the host, this image:",
    "options": [
      "Fails: no bun binary in the slim image",
      "Needs node_modules copied too",
      "Runs without installing Bun inside it",
      "Needs the source tree copied too"
    ],
    "correctIndex": 2,
    "explanation": "The compiled binary carries its runtime, so the slim base suffices.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "```dockerfile\nCOPY package.json bun.lock ./\nRUN bun install --production\nCOPY . .\n```\nCopying only the source afterwards (no manifest change) means the install layer:",
    "options": [
      "Reruns because COPY . . touched it",
      "Fails because bun.lock is missing",
      "Downloads everything again",
      "Is reused from cache on rebuild"
    ],
    "correctIndex": 3,
    "explanation": "Manifest-first layering caches installs across code changes.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "```bash\nbun build --compile --target=bun-windows-x64 ./main.ts --outfile app\n```\nOn the Linux build machine, the produced file is:",
    "options": [
      "A Windows executable (PE), despite the missing .exe in the name",
      "A Linux ELF binary",
      "A shell script",
      "An error: cross targets need --compile --outfile .exe"
    ],
    "correctIndex": 0,
    "explanation": "Cross-compile targets the Windows format regardless of the outfile name.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "```ts\nconst txt = await Bun.file('./data.txt').text();\nconsole.log(txt);\n```\nAfter `bun build --compile ./main.ts --outfile app` and copying ONLY app to a clean machine, running ./app:",
    "options": [
      "Prints the file contents embedded at build time",
      "Fails/reads nothing for data.txt: it was not embedded",
      "Embeds data.txt automatically",
      "Reads data.txt from the build machine path"
    ],
    "correctIndex": 1,
    "explanation": "Relative disk reads are not embedded by --compile.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 805,
    "type": "practical",
    "question": "```ts\nimport txt from './data.txt' with { type: 'text' };\nconsole.log(txt);\n```\nCompiled with `bun build --compile`, copied alone to a clean machine, ./app:",
    "options": [
      "Fails exactly like a relative read",
      "Prints the file path",
      "Still prints the data.txt contents (embedded as text)",
      "Prints undefined"
    ],
    "correctIndex": 2,
    "explanation": "Text imports are bundled into the executable payload.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "```bash\nbun build --compile --minify ./app.ts --outfile app\n./app\n```\nOn a machine without Bun, ./app:",
    "options": [
      "Fails: minify requires Bun at runtime",
      "Prints the source code",
      "Requires node_modules next to it",
      "Runs the (minified) program normally"
    ],
    "correctIndex": 3,
    "explanation": "Minification is build-time only; the binary is standalone.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```dockerfile\nFROM scratch\nCOPY app /app\nENTRYPOINT [\"/app\"]\n```\nWith app from `bun build --compile`, the container:",
    "options": [
      "Runs fine on an empty base image",
      "Fails: scratch has no libc for Bun",
      "Needs oven/bun as the base anyway",
      "Needs a shell to start"
    ],
    "correctIndex": 0,
    "explanation": "A compiled executable is statically self-contained enough for a scratch base.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "```bash\nls -la app\n```\nAfter `bun build --compile ./tiny.ts --outfile app` for a 3-line script, app's size is typically:",
    "options": [
      "About 200 bytes, like the script",
      "Tens of megabytes (embedded runtime)",
      "Exactly the script size plus 1 KB",
      "0 bytes until first run"
    ],
    "correctIndex": 1,
    "explanation": "Carrying the runtime dominates the size.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "```dockerfile\nFROM oven/bun:1\nUSER bun\nWORKDIR /app\n```\nThe USER line:",
    "options": [
      "Creates the bun user if missing (it errors otherwise)",
      "Switches FROM parsing off",
      "Runs later commands/processes as the unprivileged bun user",
      "Is required for COPY to work"
    ],
    "correctIndex": 2,
    "explanation": "The official image ships a bun user; USER selects it for reduced privilege.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "```bash\nbun build --compile --target=bun-linux-x64-baseline ./main.ts --outfile app && ./app\n```\nThe baseline binary's advantage:",
    "options": [
      "Runs faster on AVX2 machines",
      "Runs on ARM machines",
      "Is smaller than the modern target",
      "Runs on older x64 CPUs lacking AVX2"
    ],
    "correctIndex": 3,
    "explanation": "Baseline avoids newer instruction sets for wider CPU compatibility.",
    "docUrl": "https://bun.sh/docs/bundler/executables",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```ts\nconst server = Bun.serve({ port: 3000, fetch: () => new Response('x') });\nconsole.log(server.port);\n```\nWhat prints?",
    "options": [
      "undefined",
      "\"3000\" (string)",
      "3000",
      "It throws: port is write-only"
    ],
    "correctIndex": 2,
    "explanation": "server.port reflects the configured/actual listen port as a number.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "```ts\nBun.serve({\n  fetch(req, server) {\n    server.timeout(req, 0);\n    return new Response('slow');\n  }\n});\n```\nThe effect of server.timeout(req, 0) is:",
    "options": [
      "The whole server loses its timeout",
      "The request is cancelled instantly",
      "It sets a 0-second handler deadline",
      "That request is exempt from the idle timeout"
    ],
    "correctIndex": 3,
    "explanation": "Per-request 0 disables idle timeout for streaming handlers.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 813,
    "type": "practical",
    "question": "```ts\nconst server = Bun.serve({ fetch: () => new Response('x') });\nserver.unref();\nconsole.log('main done');\n```\nIf nothing else keeps the loop alive, the process:",
    "options": [
      "Exits after printing, despite the listening server",
      "Hangs forever serving",
      "Crashes with an unref error",
      "Restarts the server automatically"
    ],
    "correctIndex": 0,
    "explanation": "unref removes the server's keep-alive hold on the event loop.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "```ts\nconst server = Bun.serve({ unix: '/tmp/app.sock', fetch: () => new Response('x') });\n```\nClients reach this server by:",
    "options": [
      "http://localhost:3000",
      "Connecting to the /tmp/app.sock Unix socket",
      "http://localhost:80",
      "The file path as a URL host"
    ],
    "correctIndex": 1,
    "explanation": "The unix option binds a socket file instead of a TCP port.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "```ts\nBun.serve({\n  error(e) { return new Response('boom', { status: 500 }); },\n  fetch() { throw new Error('kaput'); }\n});\n```\nA request receives:",
    "options": [
      "An uncaught crash page",
      "200 empty",
      "500 with body 'boom'",
      "It hangs until idle timeout"
    ],
    "correctIndex": 2,
    "explanation": "The error handler converts the throw into the 500 response.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "```ts\nconst n = server.closeIdleConnections();\nconsole.log(n >= 0);\n```\nAfter closing idle keep-alives, this prints:",
    "options": [
      "false",
      "undefined",
      "It throws: method needs a callback",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "closeIdleConnections returns a count, which is >= 0.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 817,
    "type": "practical",
    "question": "```ts\nBun.serve({ fetch(req) { return new Response(req.headers.get('x-test') ?? 'none'); } });\n```\nA request with header `x-test: 42` gets body:",
    "options": [
      "42",
      "none",
      "It throws: headers need req.headers()",
      "42 as JSON"
    ],
    "correctIndex": 0,
    "explanation": "Headers are readable case-insensitively via req.headers.get.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "```ts\nreturn Response.redirect('/login');\n```\nThe status of that response is:",
    "options": [
      "301 always",
      "302 by default",
      "307 with body preserved",
      "200"
    ],
    "correctIndex": 1,
    "explanation": "Response.redirect defaults to 302 Found.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "```ts\nreturn Response.json(null);\n```\nThe body sent is:",
    "options": [
      "\"\" (empty)",
      "undefined",
      "null",
      "It throws on null"
    ],
    "correctIndex": 2,
    "explanation": "json(null) serializes to the JSON text null.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "```ts\nconst server = Bun.serve({ fetch: () => new Response('x') });\nawait server.stop();\nawait fetch(`http://localhost:${server.port}/`);\n```\nThe fetch after stop():",
    "options": [
      "Returns 'x' from a cached socket",
      "Hangs forever",
      "Returns 404",
      "Rejects (connection refused)"
    ],
    "correctIndex": 3,
    "explanation": "A stopped server accepts no new connections.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 821,
    "type": "practical",
    "question": "```ts\nBun.serve({ routes: { '/users/:id': req => new Response(req.params.id) },\n  fetch: () => new Response('fallback', { status: 404 }) });\n```\nGET /USERS/42 returns:",
    "options": [
      "42",
      "It throws on uppercase paths",
      "404 'fallback' (case-sensitive miss)",
      "301 to /users/42"
    ],
    "correctIndex": 2,
    "explanation": "Paths are case-sensitive, so the route does not match.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```ts\nroutes: { '/search': req => new Response(new URL(req.url).searchParams.get('q') ?? 'none') }\n```\nGET /search?q=bun+test returns body:",
    "options": [
      "bun+test literally",
      "none",
      "It 404s because of the query",
      "bun test"
    ],
    "correctIndex": 3,
    "explanation": "The route matches on path; '+' in query decoding becomes a space.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "```ts\nroutes: { '/items/:id.json': req => new Response(req.params.id) }\n```\nGET /items/42.json returns:",
    "options": [
      "42",
      "42.json",
      "items",
      "It 404s: params cannot precede suffixes"
    ],
    "correctIndex": 0,
    "explanation": "The :id capture stops before the literal .json suffix.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "```ts\nroutes: { '/greet/:name': req => new Response(req.params.name) }\n```\nGET /greet/Jane%20Doe returns:",
    "options": [
      "Jane%20Doe",
      "Jane Doe",
      "Jane+Doe",
      "It throws on encoded input"
    ],
    "correctIndex": 1,
    "explanation": "Params are percent-decoded for the handler.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```ts\nroutes: { '/files/:name': req => new Response(req.params.name) }\n```\nGET /files/a%2Fb returns param name:",
    "options": [
      "a%2Fb",
      "a",
      "a/b",
      "It 404s on encoded slashes"
    ],
    "correctIndex": 2,
    "explanation": "Decoding %2F yields a slash inside the param value.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "```ts\nroutes: { '/a': new Response('A'), '/a/b': new Response('AB') }\n```\nGET /a?x=1 returns:",
    "options": [
      "404 fallback",
      "A?x=1",
      "It throws on query strings",
      "A (query ignored for matching)"
    ],
    "correctIndex": 3,
    "explanation": "Static route matches on pathname alone.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 827,
    "type": "practical",
    "question": "```ts\nroutes: { '/static/*': req => new Response(req.path) }\n```\nGET /static/css/app.css returns body:",
    "options": [
      "/static/css/app.css",
      "css/app.css",
      "static",
      "It 404s: wildcard is single-segment"
    ],
    "correctIndex": 0,
    "explanation": "req.path is the full request pathname.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```ts\nroutes: { '/static/*': { dir: './public' } }\n```\nGET /static/../secret.txt returns:",
    "options": [
      "The contents of ../secret.txt",
      "404 (non-canonical .. segments are rejected)",
      "301 to /secret.txt",
      "It serves ./public/secret.txt"
    ],
    "correctIndex": 1,
    "explanation": "Directory routes percent-decode once and reject paths containing . or .. segments with 404, so traversal cannot escape the served directory.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 829,
    "type": "practical",
    "question": "```ts\nroutes: { '/t': { GET: () => new Response('get') } }, fetch: () => new Response('fb')\n```\nPOST /t returns:",
    "options": [
      "get",
      "405 from Bun automatically",
      "fb (no POST handler, falls through)",
      "It throws"
    ],
    "correctIndex": 2,
    "explanation": "Method maps without the verb fall back to fetch.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "```ts\nconst u = new URL(req.url);\nu.searchParams.get('tag');\n```\nFor GET /x?tag=a&tag=b, get('tag') returns:",
    "options": [
      "\"b\" (the last value)",
      "\"a,b\"",
      "[\"a\", \"b\"]",
      "\"a\" (the first value)"
    ],
    "correctIndex": 3,
    "explanation": "URLSearchParams.get returns the first matching value.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "```ts\nconst n = ws.send('hello');\nconsole.log(n);\n```\nOn a healthy open socket, n is:",
    "options": [
      "-1",
      "true",
      "5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "send returns the byte count for a queued 'hello' message.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "```ts\nwebsocket: { open(ws) { ws.terminate(); } }\n```\nThe client observes:",
    "options": [
      "A normal close 1000 'bye'",
      "Nothing: terminate is a no-op server-side",
      "A 1011 close frame",
      "The connection drops without a clean 1000 close (abnormal/1006)"
    ],
    "correctIndex": 3,
    "explanation": "terminate() skips the close handshake, so browsers report abnormal closure.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 833,
    "type": "practical",
    "question": "```ts\nfetch(req, server) { server.upgrade(req, { headers: { 'X-Room': '42' } }); }\n```\nThe client handshake response includes:",
    "options": [
      "Header x-room: 42",
      "No custom headers possible on upgrade",
      "A 302 redirect instead",
      "It throws: upgrade takes only data"
    ],
    "correctIndex": 0,
    "explanation": "Upgrade headers are attached to the 101 Switching Protocols response.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 834,
    "type": "practical",
    "question": "```ts\nwebsocket: { message(ws, msg) { ws.pause(); console.log(ws.isPaused); ws.resume(); } }\n```\nThe log prints:",
    "options": [
      "false",
      "true",
      "It throws: pause is client-only",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Between pause() and resume(), isPaused reports true.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "```ts\nconst socket = new WebSocket('ws://localhost:3000', { headers: { Authorization: 'Bearer t' } });\n```\nIn Bun, this client:",
    "options": [
      "Throws: browsers forbid custom headers everywhere",
      "Ignores headers silently",
      "Sends the Authorization header on the upgrade request",
      "Sends it as a first message instead"
    ],
    "correctIndex": 2,
    "explanation": "Bun's client accepts a headers option browsers do not.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```ts\nwebsocket: { close(ws, code, reason) { console.log(code, reason); } }\n// client: socket.close(4001, 'going away')\n```\nThe server logs:",
    "options": [
      "1000 (empty)",
      "1006 (custom codes stripped)",
      "It never fires for client closes",
      "4001 going away"
    ],
    "correctIndex": 3,
    "explanation": "close(code, reason) delivers exactly those values to the close handler.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "```ts\nws.cork(() => { ws.send('a'); ws.send('b'); });\n```\nThe client receives:",
    "options": [
      "Both 'a' and 'b' messages, flushed after the callback",
      "Only 'b' (last write wins)",
      "Nothing until the next tick manually",
      "One merged 'ab' text message"
    ],
    "correctIndex": 0,
    "explanation": "Corking batches the underlying writes; each send is still its own message.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 838,
    "type": "practical",
    "question": "```ts\nwebsocket: { maxPayloadLength: 1024 }\n// client sends a 2048-byte message\n```\nThe server:",
    "options": [
      "Truncates it to 1024 bytes",
      "Closes that socket with 1009",
      "Delivers it in two messages",
      "Throws in the message handler only"
    ],
    "correctIndex": 1,
    "explanation": "Messages over maxPayloadLength (default 16 MB) close with 1009.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 839,
    "type": "practical",
    "question": "```ts\nconsole.log(ws.send(''));\n```\nSending an empty payload returns:",
    "options": [
      "-1",
      "false",
      "0",
      "It throws on empty sends"
    ],
    "correctIndex": 2,
    "explanation": "Empty sends succeed but report 0 bytes.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "```ts\n// client\nsocket.ping();\n// server websocket: { ping(ws, data) { console.log('ping', data.length); } }\n```\nThe server logs:",
    "options": [
      "pong 0",
      "It throws: clients cannot ping",
      "Nothing: ping is server-only",
      "ping 0"
    ],
    "correctIndex": 3,
    "explanation": "Bun clients can ping, and the server ping handler fires with the (empty) payload.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```ts\nconst db = new Database(':memory:');\ndb.run('CREATE TABLE t(id INTEGER PRIMARY KEY, name TEXT)');\ndb.query('INSERT INTO t(name) VALUES (?)').run('Ada');\nconsole.log(db.query('SELECT name FROM t').get());\n```\nWhat prints?",
    "options": [
      "[ 'Ada' ]",
      "undefined",
      "{ name: 'Ada' }",
      "It throws: get needs parameters"
    ],
    "correctIndex": 2,
    "explanation": "get() returns the first row as an object.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "```ts\nconsole.log(db.query('SELECT COUNT(*) AS n FROM t').get());\n```\nWith 3 rows in t, what prints?",
    "options": [
      "3",
      "{ count: 3 }",
      "undefined",
      "{ n: 3 }"
    ],
    "correctIndex": 3,
    "explanation": "The alias n shapes the returned object.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```ts\nconst r = db.query('UPDATE t SET name=? WHERE id=?').run('x', 999);\nconsole.log(r.changes);\n```\nWhen no row has id 999, changes is:",
    "options": [
      "0",
      "1",
      "undefined",
      "It throws on zero-row updates"
    ],
    "correctIndex": 0,
    "explanation": "run() reports how many rows changed: zero here.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 844,
    "type": "practical",
    "question": "```ts\nconsole.log(db.query('SELECT 1 AS one WHERE 0').get());\n```\nWhat prints?",
    "options": [
      "undefined",
      "null",
      "{ one: 1 }",
      "It throws"
    ],
    "correctIndex": 1,
    "explanation": "get() returns null when the result has no rows.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 845,
    "type": "practical",
    "question": "```ts\nconst a = new Database(':memory:');\na.exec('CREATE TABLE t(x)');\nconst b = new Database(':memory:');\nconsole.log(b.query('SELECT * FROM t').all());\n```\nWhat happens?",
    "options": [
      "It returns a's rows",
      "It returns []",
      "It throws: no such table in b",
      "It returns undefined"
    ],
    "correctIndex": 2,
    "explanation": "Each :memory: Database is a separate empty database.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 846,
    "type": "practical",
    "question": "```ts\nconst db = new Database('app.db');\ndb.exec('PRAGMA journal_mode=WAL');\nconsole.log(db.query('PRAGMA journal_mode').get());\n```\nWhat prints?",
    "options": [
      "{ journal_mode: 'delete' }",
      "undefined",
      "It throws: WAL needs a file (it works on files)",
      "{ journal_mode: 'wal' }"
    ],
    "correctIndex": 3,
    "explanation": "On a file-backed database, WAL mode takes effect and the pragma reports 'wal'.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 847,
    "type": "practical",
    "question": "```ts\nconst ins = db.query('INSERT INTO b(data) VALUES (?)');\nins.run(new Uint8Array([1, 2, 3]));\nconsole.log(db.query('SELECT data FROM b').get().data);\n```\nWhat prints?",
    "options": [
      "Uint8Array(3) [ 1, 2, 3 ]",
      "\"\\x01\\x02\\x03\" string",
      "ArrayBuffer",
      "It throws: blobs need Buffer"
    ],
    "correctIndex": 0,
    "explanation": "Blobs round-trip as Uint8Array.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 848,
    "type": "practical",
    "question": "```ts\ndb.query('SELECT ? AS v').get(1.5);\nconsole.log(typeof db.query('SELECT 1.5 AS v').get().v);\n```\nWhat prints?",
    "options": [
      "\"string\"",
      "\"number\"",
      "\"bigint\"",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "REAL columns come back as JavaScript numbers.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 849,
    "type": "practical",
    "question": "```ts\nfor (const row of db.query('SELECT n FROM t ORDER BY n').iterate()) console.log(row.n);\n```\nWith n = 1, 2 inserted, it prints:",
    "options": [
      "{ n: 1 } then { n: 2 } as text",
      "A single array",
      "1 then 2",
      "It throws: iterate needs async"
    ],
    "correctIndex": 2,
    "explanation": "iterate() yields row objects one at a time.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 850,
    "type": "practical",
    "question": "```ts\ndb.close();\nconsole.log(db.query('SELECT 1').get());\n```\nWhat happens?",
    "options": [
      "Prints { '1': 1 }",
      "Returns null",
      "Reopens automatically",
      "It throws: the database is closed"
    ],
    "correctIndex": 3,
    "explanation": "Using a closed Database throws.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "```ts\nimport { dlopen, toCString } from 'bun:ffi';\n// C: const char* greeting() returns pointer to \"hi\"\nconst lib = dlopen('./x.so', { greeting: { args: [], returns: 'ptr' } });\nconsole.log(toCString(lib.symbols.greeting()));\n```\nWhat prints (for that C function)?",
    "options": [
      "The numeric address",
      "undefined",
      "hi",
      "It throws: ptr returns cannot be read"
    ],
    "correctIndex": 2,
    "explanation": "toCString copies the pointee string 'hi'.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\nconst lib = dlopen('./m.so', { answer: { args: [], returns: 'u8' } });\nconsole.log(lib.symbols.answer());\n```\nFor a C function returning (unsigned char)255, what prints?",
    "options": [
      "-1",
      "\"255\"",
      "It wraps to 0",
      "255"
    ],
    "correctIndex": 3,
    "explanation": "u8 marshals the full unsigned byte range 0–255.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 853,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\nconst lib = dlopen('./m.so', { neg: { args: ['i32'], returns: 'i32' } });\nconsole.log(lib.symbols.neg(5));\n```\nFor C int neg(int x){ return -x; }, what prints?",
    "options": [
      "-5",
      "5",
      "4294967291",
      "It throws on negatives"
    ],
    "correctIndex": 0,
    "explanation": "i32 is signed, so the result is -5.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```ts\nimport { dlopen, ptr } from 'bun:ffi';\nconst lib = dlopen('./s.so', { slen: { args: ['ptr'], returns: 'i32' } });\nconst buf = new TextEncoder().encode('hello\\0');\nconsole.log(lib.symbols.slen(ptr(buf)));\n```\nFor C int slen(const char*), what prints?",
    "options": [
      "6",
      "5",
      "undefined",
      "It throws: ptr needs ArrayBuffer only"
    ],
    "correctIndex": 1,
    "explanation": "ptr(buf) + the NUL terminator lets C strlen see 'hello'.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\nconst lib = dlopen('./b.so', { yes: { args: [], returns: 'bool' } });\nconsole.log(lib.symbols.yes());\n```\nFor C bool yes(){ return true; }, what prints?",
    "options": [
      "1",
      "\"true\"",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "bool returns a JS boolean.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\nconst lib = dlopen('./f.so', { half: { args: ['f32'], returns: 'f32' } });\nconsole.log(lib.symbols.half(5));\n```\nFor C float half(float x), what prints (approximately)?",
    "options": [
      "2",
      "\"2.5\"",
      "It throws: f32 needs f64 args",
      "2.5"
    ],
    "correctIndex": 3,
    "explanation": "f32 marshals single-precision floats; 5/2 = 2.5.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 857,
    "type": "practical",
    "question": "```ts\nimport { dlopen, FFIType } from 'bun:ffi';\nconst calls: number[] = [];\nconst lib = dlopen('./c.so', { run: { args: [FFIType.fun({ args: ['i32'], returns: 'void' })], returns: 'void' } });\nlib.symbols.run((n: number) => calls.push(n));\n// C calls cb(3) then cb(4)\nconsole.log(calls.join(','));\n```\nWhat prints?",
    "options": [
      "3,4",
      "undefined",
      "It throws: JS callbacks are async-only",
      "4 only"
    ],
    "correctIndex": 0,
    "explanation": "The C function invokes the JS callback synchronously with 3 then 4.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "```ts\nimport { dlopen, CString } from 'bun:ffi';\nconst lib = dlopen('./x.so', { name: { args: [], returns: 'ptr' } });\nconsole.log(new CString(lib.symbols.name()).toString());\n```\nFor a C name() returning \"bun\", what prints?",
    "options": [
      "The address as a string",
      "bun",
      "undefined",
      "It throws: CString is input-only"
    ],
    "correctIndex": 1,
    "explanation": "CString wraps the pointer and toString() reads it as a JS string.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\nconst lib = dlopen('./b.so', { code: { args: ['bool'], returns: 'i32' } });\nconsole.log(lib.symbols.code(true));\n```\nFor C int code(bool flag) { return flag ? 7 : 9; }, what prints?",
    "options": [
      "9",
      "true",
      "7",
      "It throws: bool args need FFIType.bool"
    ],
    "correctIndex": 2,
    "explanation": "Declaring the arg 'bool' lets Bun marshal JS true into a C boolean, so the C branch returns 7.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "```ts\nimport { dlopen } from 'bun:ffi';\ntry { dlopen('./does-not-exist.so', { f: { args: [], returns: 'void' } }); console.log('loaded'); }\ncatch { console.log('failed'); }\n```\nWhat prints?",
    "options": [
      "loaded",
      "undefined",
      "It hangs",
      "failed"
    ],
    "correctIndex": 3,
    "explanation": "dlopen throws synchronously for a missing library.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "```ts\nimport { basename, extname } from 'node:path';\nconsole.log(basename('/a/b/c.txt'), extname('app.test.ts'));\n```\nUnder bun run, what prints?",
    "options": [
      "c.txt app.test.ts",
      "a/b/c.txt .ts",
      "c.txt .ts",
      "It throws: node:path is a stub"
    ],
    "correctIndex": 2,
    "explanation": "path helpers work as in Node.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "```ts\nimport { format } from 'node:util';\nconsole.log(format('%s-%d', 'a', 3));\n```\nWhat prints?",
    "options": [
      "%s-%d a 3",
      "a 3",
      "It throws: util.format is missing",
      "a-3"
    ],
    "correctIndex": 3,
    "explanation": "util.format substitutes the placeholders.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "```ts\nimport { createHash } from 'node:crypto';\nconsole.log(createHash('sha256').update('abc').digest('hex').slice(0, 8));\n```\nWhat prints?",
    "options": [
      "ba7816bf",
      "e3b0c442",
      "5d41402a",
      "It throws: crypto needs OpenSSL CLI"
    ],
    "correctIndex": 0,
    "explanation": "SHA-256 of 'abc' begins ba7816bf….",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 864,
    "type": "practical",
    "question": "```ts\nconsole.log(Buffer.concat([Buffer.from('a'), Buffer.from('b')]).toString());\n```\nUnder bun run, what prints?",
    "options": [
      "[object Object]",
      "ab",
      "a,b",
      "It throws: Buffer is Node-only"
    ],
    "correctIndex": 1,
    "explanation": "Buffer works under Bun, including concat.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 865,
    "type": "practical",
    "question": "```ts\nimport { setTimeout as delay } from 'node:timers/promises';\nconsole.log(await delay(1, 'x'));\n```\nWhat prints?",
    "options": [
      "undefined",
      "It throws: timers/promises missing",
      "x",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "The promise resolves with the supplied value after the delay.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "```ts\nimport { promisify } from 'node:util';\nconst fn = (cb: any) => cb(null, 5);\nconsole.log(await promisify(fn)());\n```\nWhat prints?",
    "options": [
      "undefined",
      "It throws on sync callbacks",
      "null",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "promisify adapts the callback to a promise resolving 5.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```ts\nimport { parse } from 'node:querystring';\nconsole.log(parse('a=1&b=2'));\n```\nWhat prints?",
    "options": [
      "{ a: '1', b: '2' }",
      "{ a: 1, b: 2 }",
      "\"a=1&b=2\"",
      "It throws: querystring removed"
    ],
    "correctIndex": 0,
    "explanation": "Values stay strings in querystring parsing.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "```ts\nimport { strict as assert } from 'node:assert';\nassert.equal(1 + 1, 2);\nconsole.log('ok');\n```\nWhat prints?",
    "options": [
      "AssertionError output",
      "ok",
      "It throws: assert differs in Bun",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "assert passes for a true equality.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "```ts\nconst cjs = require('./cjs.js');\nconsole.log(cjs.x);\n```\nWith cjs.js = `module.exports = { x: 1 }`, what prints?",
    "options": [
      "undefined",
      "It throws: require is ESM-only",
      "1",
      "\"{ x: 1 }\""
    ],
    "correctIndex": 2,
    "explanation": "require of CJS returns its exports object.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof process.pid);\n```\nUnder bun run, what prints?",
    "options": [
      "\"string\"",
      "\"undefined\"",
      "It throws: pid is Node-internal",
      "\"number\""
    ],
    "correctIndex": 3,
    "explanation": "process.pid is filled in by Bun.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "```json\n{ \"scripts\": { \"dev\": \"ts-node src/index.ts\" } }\n```\nMinimally migrated dev script:",
    "options": [
      "\"dev\": \"bun run dev\"",
      "\"dev\": \"node src/index.ts\"",
      "\"dev\": \"bun src/index.ts\"",
      "Unchanged: ts-node forwards to Bun"
    ],
    "correctIndex": 2,
    "explanation": "Swap the launcher; the entry file stays.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "```json\n{ \"scripts\": { \"dev\": \"nodemon --exec ts-node src/index.ts\" } }\n```\nMigrated with Bun's watcher:",
    "options": [
      "\"dev\": \"bun run nodemon\"",
      "\"dev\": \"node --watch src/index.ts\"",
      "\"dev\": \"bunx nodemon\"",
      "\"dev\": \"bun --watch src/index.ts\""
    ],
    "correctIndex": 3,
    "explanation": "bun --watch replaces nodemon+ts-node in one.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof __dirname);\n```\nIn an ESM .ts file run by Bun, this prints:",
    "options": [
      "\"string\"",
      "\"undefined\"",
      "It throws: __dirname is CJS-only",
      "\"object\""
    ],
    "correctIndex": 0,
    "explanation": "Bun provides __dirname for modules, unlike pure Node ESM.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "```bash\n#!/usr/bin/env node\n```\nFor an executable .ts CLI migrated to Bun, the shebang becomes:",
    "options": [
      "#!/usr/bin/env ts-node",
      "#!/usr/bin/env bun",
      "Delete the shebang line",
      "#!/usr/local/bin/node (unchanged)"
    ],
    "correctIndex": 1,
    "explanation": "The env launcher must name bun for direct execution.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 875,
    "type": "practical",
    "question": "```ts\nimport express from 'express';\nconst app = express();\napp.listen(3000);\n```\nRunning this file with `bun app.ts` (minimal migration):",
    "options": [
      "Throws: express needs node:http from Node",
      "Requires Bun.serve rewrite",
      "Serves exactly as under Node",
      "Fails without --experimental flags"
    ],
    "correctIndex": 2,
    "explanation": "Express keeps working via Node compatibility.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "```json\n{ \"scripts\": { \"start\": \"node dist/index.js\" } }\n```\nUnder Bun the equivalent start script:",
    "options": [
      "\"start\": \"bun run start\"",
      "\"start\": \"node dist/index.js\" (unchanged, required)",
      "\"start\": \"bunx dist/index.js\"",
      "\"start\": \"bun dist/index.js\""
    ],
    "correctIndex": 3,
    "explanation": "Plain JS runs under bun with the launcher swapped.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 877,
    "type": "practical",
    "question": "```ts\n// server.ts\nconsole.log('started v1');\n```\nLaunched with `bun --watch server.ts`, then the log line edited to v2 and saved:",
    "options": [
      "The process restarts and prints started v2",
      "Nothing happens without nodemon",
      "It errors: watch needs bundling",
      "It requires a manual restart"
    ],
    "correctIndex": 0,
    "explanation": "bun --watch reruns on file changes.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "```json\n{ \"jest\": { \"transform\": { \"^.+\\\\.ts$\": \"ts-jest\" } } }\n```\nAfter migrating tests to bun test, that transform:",
    "options": [
      "Must be kept verbatim",
      "Is removed; bun test transpiles .ts natively",
      "Causes bun test to run Jest",
      "Is converted to a bunfig plugin automatically"
    ],
    "correctIndex": 1,
    "explanation": "No transform configuration is needed.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "```dockerfile\nFROM node:22\n```\nMigrated Bun equivalent base image:",
    "options": [
      "FROM bun:1 (no official image)",
      "FROM node:22 with bun installed via apt",
      "FROM oven/bun:1",
      "FROM scratch"
    ],
    "correctIndex": 2,
    "explanation": "oven/bun is the official Bun image family.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```json\n{ \"scripts\": { \"typecheck\": \"tsc --noEmit\" } }\n```\nAfter migrating runtime to Bun, this script:",
    "options": [
      "Is deleted: bun run checks types",
      "Becomes bun build --noEmit",
      "Is replaced by bun test only",
      "Stays — Bun does not type-check"
    ],
    "correctIndex": 3,
    "explanation": "Type checking remains a tsc step.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "```ts\nconst g = new Bun.Glob('[a-c].ts');\nconsole.log(g.match('b.ts'), g.match('d.ts'));\n```\nWhat prints?",
    "options": [
      "true true",
      "false false",
      "true false",
      "true undefined"
    ],
    "correctIndex": 2,
    "explanation": "b is in [a-c]; d is not.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "```ts\nconsole.log(new Bun.Glob('*.ts').match('sub/app.ts'));\n```\nWhat prints?",
    "options": [
      "true",
      "It throws on '/'",
      "undefined",
      "false"
    ],
    "correctIndex": 3,
    "explanation": "`*` does not cross path separators.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 883,
    "type": "practical",
    "question": "```ts\nconsole.log(new Bun.Glob('**/*.ts').match('app.ts'));\n```\nWhat prints?",
    "options": [
      "true",
      "false",
      "undefined",
      "It throws: ** needs a subdirectory"
    ],
    "correctIndex": 0,
    "explanation": "`**/` matches zero directories, so a root file matches.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "```ts\nconsole.log(new Bun.Glob('\\\\*.ts').match('*.ts'));\n```\nWith the pattern escaping the star, what prints?",
    "options": [
      "false",
      "true",
      "It throws on escapes",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Escaped \\* matches a literal asterisk in the name.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 885,
    "type": "practical",
    "question": "```ts\nconst h1 = new Bun.CryptoHasher('sha256');\nh1.update('hel'); h1.update('lo');\nconst h2 = new Bun.CryptoHasher('sha256');\nh2.update('hello');\nconsole.log(h1.digest('hex') === h2.digest('hex'));\n```\nWhat prints?",
    "options": [
      "false",
      "It throws: update twice is illegal",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Chunked updates equal one-shot updates.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```ts\nconsole.log(new Bun.Glob('+(a|b).ts').match('ab.ts'));\n```\nWhat prints?",
    "options": [
      "false",
      "It throws on extglob +",
      "undefined",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "`+(...)` means one or more of the alternatives.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 887,
    "type": "practical",
    "question": "```ts\nconsole.log(Bun.hash('data', 1) === Bun.hash('data', 2));\n```\nWhat prints (absent a freak collision)?",
    "options": [
      "false",
      "true",
      "It throws: seed must be string",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Different seeds put the same input in different hash domains.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "```ts\nfor await (const p of new Bun.Glob('**/*.md').scan({ cwd: '.', absolute: true })) console.log(p.startsWith('/'));\n```\nWith macOS/Linux paths, each line prints:",
    "options": [
      "false",
      "true",
      "It throws: scan is sync-only",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "absolute:true yields absolute paths starting with '/'.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "```ts\nconst h = new Bun.CryptoHasher('sha256');\nh.update('hello');\nconsole.log(h.digest('hex').length);\n```\nWhat prints?",
    "options": [
      "32",
      "40",
      "64",
      "It throws: digest needs bytes"
    ],
    "correctIndex": 2,
    "explanation": "SHA-256 hex is 64 characters.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof Bun.hash(''));\n```\nWhat prints?",
    "options": [
      "\"string\"",
      "\"bigint\"",
      "undefined",
      "\"number\""
    ],
    "correctIndex": 3,
    "explanation": "Bun.hash returns a 32-bit number.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```ts\n// util.ts: export const x = 7;\nimport { x } from './util.js';\nconsole.log(x);\n```\nRun with bun run (only util.ts exists), what prints?",
    "options": [
      "It throws: util.js does not exist",
      "undefined",
      "7",
      "{}"
    ],
    "correctIndex": 2,
    "explanation": "Bun maps the .js specifier onto util.ts.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "```ts\nimport { readFileSync } from 'fs';\nconsole.log(readFileSync('./cfg.json', 'utf8'));\n```\nWith cfg.json present, run with bun run:",
    "options": [
      "Throws: 'fs' needs node: prefix",
      "Prints undefined",
      "Requires --preload",
      "Prints the file contents"
    ],
    "correctIndex": 3,
    "explanation": "Bare builtin names resolve to Node-compatible builtins.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 893,
    "type": "practical",
    "question": "```ts\nconsole.log(import.meta.resolve('./util.ts').endsWith('util.ts'));\n```\nRun from the folder containing util.ts, what prints?",
    "options": [
      "true",
      "false",
      "It throws: resolve returns a path not URL",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.resolve returns a file URL ending in util.ts.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "```ts\n// src/deep/entry.ts imports 'pkg'; root node_modules/pkg exists\nimport 'pkg';\nconsole.log('loaded');\n```\nWith pkg only in the project-root node_modules, bun run:",
    "options": [
      "Throws module-not-found",
      "Loads pkg by walking up ancestors",
      "Loads a package from cwd only if cwd=root",
      "Downloads pkg from registry"
    ],
    "correctIndex": 1,
    "explanation": "Ancestor node_modules are searched upward.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "```ts\n// package.json: { \"imports\": { \"#util\": \"./src/util.ts\" } }\n// src/util.ts: export const x = 1;\nimport { x } from '#util';\nconsole.log(x);\n```\nUnder bun run, what prints?",
    "options": [
      "It throws: # imports are bundler-only",
      "undefined",
      "1",
      "It looks for node_modules/#util"
    ],
    "correctIndex": 2,
    "explanation": "The imports map resolves #util internally.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "```ts\nimport cfg from './cfg.json';\nconsole.log(cfg.n);\n```\nWith cfg.json = {\"n\": 5} and plain bun run, what prints?",
    "options": [
      "It throws: JSON needs assert {type:'json'}",
      "\"{\\\"n\\\":5}\" raw text",
      "undefined",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "Bun runtime JSON imports just work.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```ts\n// lib/index.ts: export const y = 9;\nimport { y } from './lib';\nconsole.log(y);\n```\nGiven only lib/index.ts exists, what prints?",
    "options": [
      "9",
      "It throws: directory imports need a file",
      "undefined",
      "{}"
    ],
    "correctIndex": 0,
    "explanation": "Directory imports fall back to index files.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "```ts\n// package.json name \"mypkg\", exports { \".\": \"./main.ts\" }\nimport { z } from 'mypkg';\nconsole.log(typeof z);\n```\nInside mypkg itself, run with bun run:",
    "options": [
      "Throws: self-imports forbidden",
      "Resolves to ./main.ts (self-reference); prints typeof z",
      "Loads node_modules/mypkg",
      "Prints \"undefined\""
    ],
    "correctIndex": 1,
    "explanation": "Self-referencing resolves through own exports.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```ts\n// tsconfig in /app: { \"compilerOptions\": { \"paths\": { \"@lib/*\": [\"./src/lib/*\"] } } }\nimport { x } from '@lib/util';\nconsole.log(x);\n```\nWith /app/src/lib/util.ts exporting x=3, what prints?",
    "options": [
      "It throws: paths need bundling",
      "undefined",
      "3",
      "It looks in node_modules/@lib"
    ],
    "correctIndex": 2,
    "explanation": "tsconfig paths aliases resolve at runtime under Bun.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "```ts\n// src/util.ts exists; entry in src/deep imports '../util.ts'\nimport { x } from '../util.ts';\nconsole.log(x);\n```\nRelative parent imports resolve:",
    "options": [
      "Against cwd always",
      "Only from project root",
      "Never with .ts extensions",
      "Against the importing file's location"
    ],
    "correctIndex": 3,
    "explanation": "Relative specifiers anchor at the importer file.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  }
];
