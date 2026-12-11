// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Qu'est-ce que Bun, en une phrase ?",
    "options": [
      "Un framework JavaScript réservé au navigateur, construit sur V8",
      "Un plugin Node.js qui accélère uniquement npm install",
      "Un runtime JavaScript, gestionnaire de paquets, bundler, transpiler et lanceur de tests construit autour du moteur JavaScriptCore",
      "Un préprocesseur CSS qui compile les feuilles de style en JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Bun combine runtime, gestion de paquets, bundling, transpilation et tests dans un seul binaire rapide.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Quel moteur JavaScript Bun utilise-t-il sous le capot ?",
    "options": [
      "V8, le moteur utilisé par Chrome et Node.js",
      "JavaScriptCore (JSC), le moteur également utilisé par Safari/WebKit",
      "SpiderMonkey, le moteur utilisé par Firefox",
      "Hermes, le moteur utilisé par React Native"
    ],
    "correctIndex": 1,
    "explanation": "Bun est écrit en Zig et embarque JavaScriptCore plutôt que V8, ce qui explique en partie pourquoi son démarrage et ses performances JavaScript diffèrent de Node.js.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "À quoi l'objet global Bun donne-t-il accès ?",
    "options": [
      "Uniquement à une chaîne de version, et à rien d'autre",
      "Aux API DOM du navigateur telles que document et window",
      "À un remplacement de tous les modules intégrés de Node.js",
      "Aux API runtime telles que Bun.file, Bun.write, Bun.serve, Bun.spawn, Bun.build et Bun.env"
    ],
    "correctIndex": 3,
    "explanation": "Le global Bun regroupe de nombreuses API spécifiques à Bun, des E/S de fichiers et du service HTTP au lancement de processus et à la construction de bundles.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Comment lire la version Bun en cours d'exécution depuis le code ?",
    "options": [
      "Bun.version",
      "process.bunVersion",
      "import.meta.bun",
      "globalThis.__bun_version__"
    ],
    "correctIndex": 0,
    "explanation": "Bun.version expose la version Bun actuelle sous forme de chaîne, ce qui est pratique pour adapter le comportement selon la version et pour les logs.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Quel est le lien entre Bun.env et process.env ?",
    "options": [
      "Bun.env ne contient que les variables des fichiers .env, contrairement à process.env",
      "Bun.env est en lecture seule et process.env n'a aucun lien avec lui",
      "Ils désignent les mêmes variables d'environnement ; Bun.env est une vue alias de process.env",
      "Bun.env doit être rempli manuellement avant utilisation"
    ],
    "correctIndex": 2,
    "explanation": "Dans Bun, Bun.env et process.env exposent les mêmes valeurs, donc le code existant de style Node qui lit process.env continue de fonctionner.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Quelle commande exécute un fichier TypeScript directement avec Bun, sans étape de compilation séparée ?",
    "options": [
      "bun compile index.ts",
      "bun run index.ts",
      "bun transpile index.ts",
      "bun build --run index.ts"
    ],
    "correctIndex": 1,
    "explanation": "Bun transpile TypeScript à la volée pendant son exécution, donc bun run fonctionne directement sur les fichiers .ts et .tsx.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Bun vérifie-t-il les types de votre TypeScript lorsqu'il exécute un fichier .ts ?",
    "options": [
      "Oui, bun run échoue sur toute erreur de type, comme tsc",
      "Oui, mais uniquement pour les génériques, pas pour les annotations simples",
      "Uniquement en mode production avec NODE_ENV=production",
      "Non. Bun supprime les types pendant la transpilation mais ne vérifie pas les types ; utilisez tsc ou bunx tsc --noEmit pour vérifier"
    ],
    "correctIndex": 3,
    "explanation": "Le transpiler de Bun supprime les annotations de type pour aller vite et n'effectue aucune vérification de types, donc une vérification séparée reste nécessaire.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Que devient une interface TypeScript ou un alias de type au runtime dans Bun ?",
    "options": [
      "Elle est entièrement effacée ; les types n'existent qu'au moment de la compilation, sur le papier",
      "Elle devient une classe JavaScript que l'on peut instancier",
      "Elle est convertie en schéma de validation au runtime",
      "Elle est conservée sous forme de commentaire dans le résultat"
    ],
    "correctIndex": 0,
    "explanation": "Bun efface les interfaces et les alias de type pendant la transpilation parce qu'ils n'ont aucune représentation au runtime.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Que fait le transpiler intégré de Bun à la syntaxe JavaScript moderne telle que l'enchaînement optionnel ou le top-level await ?",
    "options": [
      "Il réécrit automatiquement tout en ES5",
      "Il rejette toute syntaxe postérieure à ES2015",
      "Il laisse en général la syntaxe moderne telle quelle pour les runtimes qui la supportent, au lieu de tout abaisser comme Babel avec des presets",
      "Il transpile uniquement TypeScript, jamais le JavaScript simple"
    ],
    "correctIndex": 2,
    "explanation": "Bun transpile TypeScript et JSX, et pour JavaScript il conserve la syntaxe moderne intacte parce que ses runtimes cibles la supportent.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Comment transpiler un bout de code par programme dans Bun ?",
    "options": [
      "Avec Bun.transpile(code) qui renvoie un fichier sur le disque",
      "Avec new Bun.Transpiler({ loader: 'ts' }).transformSync(code)",
      "Avec require('typescript').transpile issu de la bibliothèque standard",
      "Uniquement avec Bun.build ; les chaînes ne peuvent pas être transpilées"
    ],
    "correctIndex": 1,
    "explanation": "La classe Bun.Transpiler transforme des chaînes de code source en mémoire, par exemple avec loader 'ts' pour une entrée TypeScript.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Qu'exige le top-level await dans un module de style Bun/Node ?",
    "options": [
      "Envelopper tout le fichier dans une déclaration de fonction async",
      "Appeler d'abord Bun.serve",
      "Il n'est autorisé que dans les fichiers de test",
      "Rien de spécial dans Bun : le top-level await fonctionne dans les modules, comme les fichiers .ts/.mjs"
    ],
    "correctIndex": 3,
    "explanation": "Bun prend en charge le top-level await dans les modules ES, donc les instructions au niveau racine peuvent attendre des promesses directement.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Quelle commande installe toutes les dépendances déclarées dans package.json ?",
    "options": [
      "bun install",
      "bun add .",
      "bun run install-deps",
      "bun link all"
    ],
    "correctIndex": 0,
    "explanation": "bun install lit package.json (et les workspaces) et installe les dépendances déclarées dans node_modules en utilisant le lockfile lorsqu'il est présent.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Que fait `bun add lodash` que `bun install` seul ne fait pas ?",
    "options": [
      "Il ne fait que télécharger lodash sans toucher à package.json",
      "Il installe lodash globalement par défaut",
      "Il installe lodash et l'ajoute aux dependencies dans package.json",
      "Il remplace npm comme lanceur de scripts pour les scripts lodash"
    ],
    "correctIndex": 2,
    "explanation": "bun add installe un paquet et l'enregistre dans package.json, alors que bun install installe ce qui est déjà déclaré.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Comment ajouter un paquet comme devDependency avec Bun ?",
    "options": [
      "bun add --global <package>",
      "bun add -d <package> (ou --dev)",
      "bun add --production <package>",
      "bun add --save-dev-exact <package>"
    ],
    "correctIndex": 1,
    "explanation": "L'indicateur -d/--dev enregistre le paquet sous devDependencies plutôt que sous dependencies.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Comment s'appelle le lockfile de Bun dans les versions actuelles ?",
    "options": [
      "package-lock.json, partagé avec npm",
      "yarn.lock, partagé avec Yarn",
      "bun-modules.json",
      "bun.lock, un lockfile texte (les versions antérieures utilisaient le binaire bun.lockb)"
    ],
    "correctIndex": 3,
    "explanation": "Les versions récentes de Bun écrivent le lockfile texte lisible par un humain bun.lock ; les anciens projets peuvent encore contenir le binaire bun.lockb.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Pourquoi exécuter `bun install --frozen-lockfile` en CI ?",
    "options": [
      "Il échoue si le lockfile n'est pas synchronisé avec package.json au lieu de le mettre à jour silencieusement",
      "Il supprime node_modules avant l'installation pour un cache propre",
      "Il ignore entièrement les scripts postinstall",
      "Il installe les paquets par ordre alphabétique"
    ],
    "correctIndex": 0,
    "explanation": "--frozen-lockfile rend les installations en CI reproductibles et échoue clairement lorsque package.json et le lockfile sont en désaccord.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Où Bun met-il en cache les paquets téléchargés pour accélérer les installations suivantes ?",
    "options": [
      "Uniquement dans le dossier node_modules/.cache de chaque projet",
      "Dans le cache npm à ~/.npm/_cacache",
      "Dans un cache global sous ~/.bun/install/cache, lié par liens durs/copié dans node_modules",
      "Nulle part ; chaque installation re-télécharge tout"
    ],
    "correctIndex": 2,
    "explanation": "Bun stocke les tarballs dans un cache global à la machine et les lie aux projets, ce qui rend une réinstallation dans un dossier neuf très rapide.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "À quoi sert bunx ?",
    "options": [
      "À installer Bun lui-même",
      "À exécuter l'exécutable/binaire d'un paquet sans l'installer d'abord comme dépendance du projet (semblable à npx)",
      "À bundler un projet en un seul fichier",
      "À exécuter les tests en mode watch"
    ],
    "correctIndex": 1,
    "explanation": "bunx récupère et exécute un binaire de paquet à la demande, par exemple bunx tsc ou bunx create-vite, sans l'ajouter aux dépendances.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Quels sont les deux points d'entrée qui exposent le bundler de Bun ?",
    "options": [
      "Uniquement un plugin webpack",
      "Uniquement la commande bunx bundler",
      "Bun.build() dans Node.js et tsc dans Bun",
      "La CLI bun build et l'API JavaScript Bun.build()"
    ],
    "correctIndex": 3,
    "explanation": "Vous pouvez bundler depuis le terminal avec bun build ou depuis le code avec await Bun.build({ entrypoints, outdir }).",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Quelle est la cible par défaut de Bun.build lorsque vous n'en précisez aucune ?",
    "options": [
      "browser",
      "bun",
      "node",
      "deno"
    ],
    "correctIndex": 0,
    "explanation": "Bun.build utilise par défaut la cible 'browser', en privilégiant la condition d'export navigateur ; utilisez target 'bun' pour du code destiné au runtime Bun et 'node' pour les bundles Node.js.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Que signifie le tree shaking dans le bundler de Bun ?",
    "options": [
      "Le bundle est automatiquement découpé en un fichier par import",
      "Les modules Node sont retirés du résultat",
      "Les exports inutilisés et le code mort sont supprimés du bundle lorsqu'on peut prouver qu'ils sont inutilisés",
      "Les fichiers CSS sont fusionnés dans le JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Bun effectue par défaut l'élimination du code mort et le tree shaking, donc importer une seule fonction d'une bibliothèque n'oblige pas à livrer toute la bibliothèque.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Comment exclure un paquet d'un bundle Bun et l'importer au runtime à la place ?",
    "options": [
      "L'ajouter aux devDependencies",
      "Le lister dans l'option external, par ex. external: ['lodash']",
      "Passer target: 'external'",
      "Le tree shaking le supprime automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "L'option external laisse ces imports tels quels dans le résultat au lieu d'y intégrer le code du paquet.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Que contrôle l'option minify de Bun.build ?",
    "options": [
      "Le nombre de fichiers dans node_modules",
      "La vérification ou non des types TypeScript",
      "La compression HTTP des fichiers servis",
      "La minification des espaces, le renommage des identifiants et/ou de la syntaxe du résultat"
    ],
    "correctIndex": 3,
    "explanation": "Bun.build({ minify: true }) active la minification des espaces, des identifiants et de la syntaxe pour réduire les bundles de production.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Quels loaders le bundler de Bun applique-t-il par défaut aux imports JSON ?",
    "options": [
      "Les fichiers JSON sont analysés et intégrés au bundle sous forme d'objets JavaScript",
      "Les imports JSON échouent et doivent être gérés par un plugin",
      "Le JSON est copié tel quel dans le dossier de sortie",
      "Le JSON est converti en fichier CSS"
    ],
    "correctIndex": 0,
    "explanation": "Importer un fichier .json dans du code bundlé intègre sa valeur analysée ; les fichiers .txt sont de même intégrés comme chaînes par défaut.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Sur quoi un plugin du bundler Bun peut-il se brancher ?",
    "options": [
      "Uniquement sur les requêtes HTTP vers le serveur de développement",
      "Uniquement sur les scripts d'installation npm",
      "La résolution et le chargement de modules, via les callbacks build.onResolve et build.onLoad",
      "Uniquement sur le traitement CSS postcss"
    ],
    "correctIndex": 2,
    "explanation": "Les plugins enregistrés avec Bun.plugin utilisent des callbacks setup(build) tels que onLoad/onResolve pour personnaliser la résolution et le chargement des modules, partagés entre bundler et runtime.",
    "docUrl": "https://bun.sh/docs/bundler/plugins",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Quelle est la façon minimale de démarrer un serveur HTTP dans Bun ?",
    "options": [
      "Bun.listen(3000, handler)",
      "Bun.serve({ fetch(req) { return new Response('OK'); } })",
      "require('bun:http').createServer(handler)",
      "new Bun.Server({ port: 3000 })"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve prend un handler fetch qui reçoit une Request standard et renvoie une Response ; il commence à écouter immédiatement.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Sur quel port Bun.serve écoute-t-il lorsqu'aucun port n'est configuré et qu'aucune variable d'environnement de type PORT n'est définie ?",
    "options": [
      "8080",
      "80",
      "5000",
      "3000"
    ],
    "correctIndex": 3,
    "explanation": "Bun.serve utilise par défaut le port 3000, et respecte les variables d'environnement de type $PORT/$BUN_PORT/$NODE_PORT lorsqu'elles sont présentes.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Que fait le passage de port: 0 à Bun.serve ?",
    "options": [
      "Le système d'exploitation attribue un port libre aléatoire, lisible ensuite depuis server.port",
      "Il désactive le réseau et n'autorise que les sockets Unix",
      "Il écoute sur tous les ports à partir de 0",
      "Il lève une erreur parce que 0 est invalide"
    ],
    "correctIndex": 0,
    "explanation": "port: 0 choisit un port éphémère ; server.port et server.url vous indiquent lequel a été choisi, ce qui est utile dans les tests.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Quel objet d'API web standard un handler fetch de Bun.serve renvoie-t-il ?",
    "options": [
      "Une ServerResponse Node sur laquelle appeler res.end()",
      "Une chaîne simple, que Bun rejette",
      "Une Response (ou une Promise qui se résout en une Response)",
      "Rien ; vous devez appeler req.respond()"
    ],
    "correctIndex": 2,
    "explanation": "Les handlers Bun.serve utilisent l'API Fetch : recevoir une Request, renvoyer une Response.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Comment un handler Bun.serve transforme-t-il une requête HTTP en connexion WebSocket ?",
    "options": [
      "Renvoyer new WebSocket(req.url) depuis fetch",
      "Appeler server.upgrade(req, { data }) dans fetch, et définir un objet de handler websocket dans les options de Bun.serve",
      "Définir l'en-tête Upgrade: websocket sur n'importe quelle Response",
      "Bun.serve effectue l'upgrade automatiquement pour chaque requête"
    ],
    "correctIndex": 1,
    "explanation": "server.upgrade(req) effectue le handshake ; les handlers websocket: { open, message, close } reçoivent ensuite la connexion.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Qu'est-ce que ws.data dans le handler WebSocket de Bun ?",
    "options": [
      "La dernière trame texte reçue du client",
      "Un magasin global partagé par tous les sockets",
      "Uniquement l'adresse IP du client",
      "Les données par connexion fournies au moment de l'upgrade, attachées à chaque socket"
    ],
    "correctIndex": 3,
    "explanation": "Les données passées à server.upgrade(req, { data }) sont disponibles sous ws.data dans les callbacks open/message/close, par ex. l'utilisateur authentifié.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Comment diffuser un message à tous les sockets abonnés à un sujet dans Bun ?",
    "options": [
      "ws.publish(topic, message) depuis un socket, ou server.publish(topic, message)",
      "Bun.broadcast(topic, message)",
      "globalThis.publishAll(message)",
      "Socket.emit(topic, message) côté client"
    ],
    "correctIndex": 0,
    "explanation": "S'abonner avec ws.subscribe(topic) regroupe les sockets ; ws.publish/server.publish envoie ensuite aux abonnés de ce sujet.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Que renvoie Bun.file(path) ?",
    "options": [
      "Le contenu du fichier sous forme de chaîne immédiatement",
      "Un objet fs.Stats de Node",
      "Un handle paresseux de type BunFile/Blob ; rien n'est lu sur le disque avant d'appeler await text()/arrayBuffer()/stream() etc.",
      "Une Promise qui rejette toujours tant qu'elle n'est pas attendue"
    ],
    "correctIndex": 2,
    "explanation": "Bun.file crée une référence de fichier paresseuse ; la lecture a lieu lorsque vous appelez .text(), .json(), .arrayBuffer(), .stream() ou que vous le passez à une Response/Bun.write.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Que fait await Bun.write(destination, data) ?",
    "options": [
      "Il écrit uniquement sur stdout",
      "Il écrit les données (chaîne, Blob, ArrayBuffer, Response, BunFile...) vers la destination, en créant les dossiers parents au besoin, et se résout en nombre d'octets écrits",
      "Il supprime le fichier de destination après l'écriture",
      "Il exige que le fichier existe déjà"
    ],
    "correctIndex": 1,
    "explanation": "Bun.write est l'API d'écriture haut niveau de Bun : elle accepte de nombreux types de sources, crée les dossiers parents et se résout avec le nombre d'octets écrits.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Comment vérifier si un BunFile existe sans le lire ?",
    "options": [
      "bunFile.exists est une propriété booléenne synchrone",
      "fs.existsSync est requis dans Bun",
      "Bun.file lève une erreur à la création si le chemin est absent",
      "await bunFile.exists()"
    ],
    "correctIndex": 3,
    "explanation": "exists() renvoie une Promise<boolean> ; la création du BunFile lui-même ne lit ni ne vérifie le fichier.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Quelle propriété BunFile indique le type MIME/contenu déduit de l'extension ?",
    "options": [
      "file.type",
      "file.mime",
      "file.contentTypeHeader uniquement",
      "file.kind"
    ],
    "correctIndex": 0,
    "explanation": "BunFile.type est le type MIME déduit de l'extension du fichier, pratique lorsque vous servez des fichiers avec une Response.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Comment ouvrir une base de données SQLite avec le client intégré de Bun ?",
    "options": [
      "import sqlite from 'node:sqlite' via npm better-sqlite3",
      "Bun.openDatabase('app.db')",
      "import { Database } from 'bun:sqlite'; new Database('app.db')",
      "new SQLite.Database(url) depuis bun:sql"
    ],
    "correctIndex": 2,
    "explanation": "bun:sqlite est intégré à Bun ; construire Database crée/ouvre le fichier (ou utilisez ':memory:' pour une base en mémoire).",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Que fournissent les instructions de requête renvoyées par db.query(sql) dans bun:sqlite ?",
    "options": [
      "Uniquement .exec() pour les chaînes SQL brutes",
      "Des requêtes préparées réutilisables avec les méthodes .get(), .all() et .run()",
      "Une couche ORM complète de modèle de données",
      "Uniquement des curseurs en flux continu"
    ],
    "correctIndex": 1,
    "explanation": "db.query prépare une instruction une fois ; .get renvoie une ligne, .all renvoie toutes les lignes, et .run exécute les insertions/mises à jour/suppressions.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Comment passer des valeurs en toute sécurité dans une requête bun:sqlite ?",
    "options": [
      "Concaténer les valeurs dans la chaîne SQL",
      "Utiliser des template literals évalués par SQLite lui-même",
      "Envoyer les valeurs sous forme de corps JSON à la base de données",
      "Utiliser des placeholders ? (ou des $params nommés) et passer les valeurs en arguments"
    ],
    "correctIndex": 3,
    "explanation": "Les paramètres liés empêchent l'injection SQL et permettent à SQLite de réutiliser le plan de la requête préparée.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Quels fichiers .env Bun charge-t-il automatiquement lorsque vous exécutez un script ?",
    "options": [
      ".env, .env.local, et .env.<NODE_ENV> comme .env.production lorsque NODE_ENV est défini en conséquence",
      "Uniquement .env.production",
      "Aucun fichier ; vous devez appeler dotenv.config()",
      ".env doit être importé avec --require dotenv"
    ],
    "correctIndex": 0,
    "explanation": "Bun charge automatiquement les fichiers .env selon NODE_ENV (development par défaut) avant que votre code lise process.env/Bun.env.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Si une variable est définie dans votre shell et aussi dans .env, quelle valeur l'emporte dans Bun ?",
    "options": [
      "Le fichier .env écrase toujours le shell",
      "Le fichier modifié en dernier",
      "La valeur déjà présente dans le vrai environnement (shell/CI) l'emporte ; les fichiers .env ne l'écrasent pas",
      "Elles sont concaténées avec une virgule"
    ],
    "correctIndex": 2,
    "explanation": "Les variables déjà définies dans l'environnement du processus ont préséance sur les fichiers .env, ce qui est important pour les secrets en CI.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Comment charger un fichier env supplémentaire précis avec la CLI bun ?",
    "options": [
      "bun run --dotenv .env.staging server.ts",
      "bun --env-file=.env.staging run server.ts",
      "import '.env.staging' en haut du fichier d'entrée",
      "définir NODE_ENV=dotenv-staging"
    ],
    "correctIndex": 1,
    "explanation": "L'indicateur --env-file charge un fichier env explicite supplémentaire pour cette exécution.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Comment exécuter le lanceur de tests de Bun ?",
    "options": [
      "bun run test (sauf si un script nommé test est défini)",
      "npx jest est requis",
      "bun --test uniquement",
      "bun test"
    ],
    "correctIndex": 3,
    "explanation": "`bun test` découvre et exécute les fichiers de test avec le lanceur intégré de Bun, compatible avec Jest.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Quels motifs de fichiers bun test découvre-t-il par défaut ?",
    "options": [
      "Les fichiers *.test.*, *_test.* et *.spec.* (js/ts/jsx/tsx/mjs/cjs/mts/cts)",
      "Uniquement les fichiers littéralement nommés test.js à la racine",
      "Uniquement les fichiers sous un dossier tests/",
      "Tous les fichiers .ts dans src/"
    ],
    "correctIndex": 0,
    "explanation": "Bun trouve récursivement les fichiers *.test.*, *_test.* et *.spec.* pour les extensions prises en charge.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "D'où viennent test/expect/describe dans bun:test ?",
    "options": [
      "Uniquement du paquet 'jest'",
      "Ils doivent être installés depuis @bun/test",
      "import { test, expect, describe } from 'bun:test' (les globaux sont aussi disponibles)",
      "Bun.injectGlobals() doit d'abord être appelé"
    ],
    "correctIndex": 2,
    "explanation": "bun:test exporte test, expect, describe, les hooks et les mocks ; Bun les fournit aussi comme globaux dans les fichiers de test par défaut.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Quelle est la différence entre expect(x).toBe(y) et .toEqual(y) ?",
    "options": [
      "toBe ne fonctionne qu'avec les nombres, toEqual seulement avec les chaînes",
      "toBe utilise l'identité/l'égalité Object.is pour les primitives et les références ; toEqual compare récursivement l'égalité structurelle des objets",
      "toEqual vérifie l'identité de référence, toBe compare en profondeur",
      "Ils sont identiques dans Bun"
    ],
    "correctIndex": 1,
    "explanation": "toBe est strict (Object.is), donc deux objets distincts mais d'apparence égale échouent ; toEqual compare en profondeur le contenu des objets.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Quel est le délai d'expiration par test par défaut dans bun test ?",
    "options": [
      "Aucune expiration",
      "1000 ms toujours",
      "30 secondes toujours",
      "5000 ms (5 secondes), configurable avec --timeout ou des options par test"
    ],
    "correctIndex": 3,
    "explanation": "Bun marque un test comme échoué s'il dépasse le délai d'expiration, 5000 ms par défaut.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "À quoi sert bun:ffi ?",
    "options": [
      "À appeler des fonctions de bibliothèques natives partagées (.so/.dylib/.dll) directement depuis JavaScript sans écrire un addon Node-API",
      "À compiler JavaScript en binaire natif",
      "À mocker des API réseau étrangères dans les tests",
      "Uniquement à se connecter à des bases de données compatibles FFI"
    ],
    "correctIndex": 0,
    "explanation": "bun:ffi charge des bibliothèques partagées avec dlopen et appelle leurs fonctions C exportées via des signatures typées.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Que renvoie dlopen depuis bun:ffi ?",
    "options": [
      "Juste un nombre représentant le handle",
      "Une Promise qui se résout en un module WebAssembly",
      "Un objet avec symbols (les fonctions appelables) et une méthode close",
      "Rien ; les fonctions deviennent globales"
    ],
    "correctIndex": 2,
    "explanation": "const lib = dlopen(path, { sum: { args: ['i32','i32'], returns: 'i32' } }); puis appelez lib.symbols.sum(1, 2).",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Quel est le niveau de maturité global de la compatibilité Node.js de Bun ?",
    "options": [
      "Bun ne fait fonctionner que Hello World ; les API Node ne sont pas prises en charge",
      "Vaste : la plupart des modules intégrés de Node (fs, path, http, events, streams, crypto...) et l'écosystème npm fonctionnent, avec quelques API marginales incomplètes",
      "100 % de chaque API de chaque version de Node est implémenté à l'identique",
      "Seules les API navigateur fonctionnent ; les imports node: lèvent une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Bun vise la compatibilité Node.js pour les modules intégrés courants et les paquets, tout en documentant les lacunes des API moins utilisées.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Que s'affiche lorsque ceci s'exécute dans Bun ? console.log(typeof Bun.version)",
    "options": [
      "'undefined'",
      "'number'",
      "'object'",
      "'string' — Bun.version est une chaîne comme \"1.x.x\""
    ],
    "correctIndex": 3,
    "explanation": "Bun.version contient la version sous forme de chaîne, donc typeof renvoie 'string'.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Étant donné un .env contenant `NAME=from-env` et aucun NAME dans le shell, que `console.log(process.env.NAME)` affiche-t-il sous `bun run app.ts` ?",
    "options": [
      "from-env",
      "undefined",
      "Bun planterait à cause de dotenv manquant",
      "Le texte littéral 'process.env.NAME'"
    ],
    "correctIndex": 0,
    "explanation": "Bun charge automatiquement .env avant l'exécution, donc process.env.NAME lit la valeur.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Que renvoie `db.query('SELECT * FROM users').all()` dans bun:sqlite lorsque la table contient 2 lignes ?",
    "options": [
      "Un seul objet de ligne",
      "Une Promise qui se résout en les lignes",
      "Un tableau de 2 objets de ligne",
      "undefined tant que vous n'appelez pas .run()"
    ],
    "correctIndex": 2,
    "explanation": ".all() exécute la requête préparée et renvoie chaque ligne correspondante sous forme d'objets simples.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Après `db.query('INSERT INTO t VALUES (?)').run(42)`, que décrit l'objet renvoyé ?",
    "options": [
      "Les valeurs insérées renvoyées sous forme d'objet",
      "Combien de lignes ont changé (changes) et le dernier rowid inséré",
      "Rien ; .run renvoie void/undefined",
      "Une nouvelle requête préparée"
    ],
    "correctIndex": 1,
    "explanation": "Statement.run renvoie des métadonnées telles que { changes: 1, lastInsertRowid: ... } pour l'instruction exécutée.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Quelle réponse HTTP ce handler produit-il pour toute requête ? Bun.serve({ fetch() { return Response.json({ ok: true }); } })",
    "options": [
      "500 parce que fetch doit accepter req",
      "Du texte simple 'ok' avec le statut 201",
      "Il bloque parce que Response.json est uniquement asynchrone",
      "200 OK avec un corps JSON {\"ok\":true} et un type de contenu JSON"
    ],
    "correctIndex": 3,
    "explanation": "Response.json sérialise l'objet, définit le type de contenu application/json et utilise par défaut le statut 200.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Dans Bun.serve({ port: 0, fetch(req){...} }), comment connaître le port choisi ?",
    "options": [
      "server.port (et server.url) sur l'objet renvoyé par Bun.serve",
      "req.port dans le handler",
      "Bun.env.PORT y est automatiquement défini",
      "On ne peut pas ; 0 reste 0"
    ],
    "correctIndex": 0,
    "explanation": "Avec port 0, le système d'exploitation choisit un port libre, exposé sous server.port sur la valeur renvoyée par Bun.serve.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Étant donné que `server.upgrade(req, { data: { user: 'Ada' } })` a réussi, que vaut `ws.data.user` dans les handlers open/message ?",
    "options": [
      "undefined ; data n'est lisible que dans fetch",
      "Tout l'objet Request",
      "'Ada' — les données attachées au moment de l'upgrade pour ce socket",
      "'Ada' uniquement sur le tout premier message"
    ],
    "correctIndex": 2,
    "explanation": "Les données de l'upgrade voyagent avec la connexion et sont exposées aux callbacks websocket sous ws.data.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Que fait `await Bun.file('note.txt').text()` si note.txt contient `hi` ?",
    "options": [
      "Renvoie le BunFile lui-même",
      "Se résout en la chaîne \"hi\" lue depuis le fichier",
      "Lève une erreur parce que Bun.file est uniquement synchrone",
      "Renvoie un Uint8Array des octets"
    ],
    "correctIndex": 1,
    "explanation": ".text() lit le BunFile paresseux de façon asynchrone et le décode comme chaîne UTF-8.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Que renvoie `await Bun.write('a/b/c.txt', 'hello')` ?",
    "options": [
      "undefined ; Bun.write renvoie void",
      "La chaîne 'OK'",
      "Il lève une erreur parce que a/b n'existe pas",
      "Le nombre d'octets écrits (5), en créant les dossiers a/b au besoin"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write se résout en le nombre d'octets et crée automatiquement les dossiers parents manquants.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Ce test passera-t-il dans bun:test ? expect(2 + 2).toBe(4)",
    "options": [
      "Oui, toBe passe pour des primitives égales",
      "Non, bun:test exige des fonctions async",
      "Non, expect doit d'abord être attendu avec await",
      "Il échoue parce que toBe est réservé à Jest"
    ],
    "correctIndex": 0,
    "explanation": "2 + 2 vaut 4 et Object.is(4, 4) est vrai, donc le test passe.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Ceci passera-t-il ? const a = { x: 1 }; expect(a).toBe({ x: 1 });",
    "options": [
      "Oui, toBe compare les objets en profondeur",
      "Oui, parce que les deux objets se sérialisent de la même façon",
      "Non — toBe compare par référence (Object.is), et les deux littéraux d'objet sont des références différentes",
      "Il lève une erreur spécifique à Bun"
    ],
    "correctIndex": 2,
    "explanation": "Utilisez toEqual pour une comparaison structurelle ; toBe exige la même référence.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Qu'est-ce qui s'exécute correctement sous `bun run app.ts` ? const n: number = 'oops' as unknown as number; console.log('ran');",
    "options": [
      "Il échoue avec une erreur TypeScript avant l'exécution",
      "Il affiche 'ran' — Bun supprime les types et ne vérifie pas les types, malgré le cast dangereux",
      "Il affiche undefined parce que n est effacé",
      "Bun insère une vérification au runtime et lève une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Les annotations de type et les casts sont effacés ; un cast mensonger n'est pas validé au runtime par bun run.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Quel code `new Bun.Transpiler({loader:'ts'}).transformSync('const x: number = 1;').code` contient-il à peu près ?",
    "options": [
      "Le TypeScript original inchangé",
      "Du code ES5 avec var et des wrappers de fonction",
      "Une chaîne d'erreur runtime",
      "Du JavaScript sans l'annotation `: number`, par ex. `const x = 1;`"
    ],
    "correctIndex": 3,
    "explanation": "Le transpiler supprime les annotations de type et renvoie du code JavaScript simple.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Vous exécutez `bun add -d vitest` dans un projet. Que change-t-il dans package.json ?",
    "options": [
      "\"vitest\" apparaît sous devDependencies",
      "\"vitest\" apparaît sous dependencies",
      "Rien ; -d ne fait que télécharger plus vite",
      "package.json est remplacé par bun.lockb"
    ],
    "correctIndex": 0,
    "explanation": "L'indicateur -d enregistre le paquet comme devDependency pendant son installation.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Avec Bun.build({ entrypoints:['./a.ts'], outdir:'./out', external:['pg'] }), que devient `import pg from 'pg'` dans a.ts dans le bundle de sortie ?",
    "options": [
      "pg est bundlé et soumis au tree shaking",
      "Le build échoue parce que pg n'est pas listé comme entrypoint",
      "L'import reste comme import externe résolu au runtime",
      "pg est remplacé par un stub vide"
    ],
    "correctIndex": 2,
    "explanation": "external laisse ces modules hors du bundle, pour être chargés lorsque le bundle s'exécute.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Que produit `new Response('hello', { status: 201 })` comme réponse Bun.serve ?",
    "options": [
      "Le statut 200 parce que Bun l'écrase",
      "Le statut 201 avec le corps 'hello'",
      "Une erreur : le statut doit être défini sur le serveur",
      "Le corps 'hello' avec le statut 201 uniquement dans les tests"
    ],
    "correctIndex": 1,
    "explanation": "Les options de Response transportent le statut/les en-têtes/le corps à travers l'API Fetch sans modification.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Étant donné routes: { '/users/:id': req => new Response(req.params.id) }, quel corps renvoie GET /users/42 ?",
    "options": [
      "':id' littéralement",
      "undefined (les params ne fonctionnent qu'avec une bibliothèque de routage)",
      "404 parce que les routes :id exigent Express",
      "'42'"
    ],
    "correctIndex": 3,
    "explanation": "Les motifs de routes de Bun.serve exposent les paramètres de chemin sur req.params.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Dans un handler fetch Bun.serve, comment lire un corps de requête JSON ?",
    "options": [
      "await req.json()",
      "req.json() renvoie l'objet analysé de façon synchrone",
      "Bun.parseBody(req) puis req.body",
      "req.body.json() sans await"
    ],
    "correctIndex": 0,
    "explanation": "Les corps de requête sont des flux ; req.json() est asynchrone et doit être attendu.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "NODE_ENV=production et un .env.production définit MODE=prod alors que .env définit MODE=dev. Sous bun run, que vaut process.env.MODE ?",
    "options": [
      "dev — le .env générique l'emporte toujours",
      "Les deux valeurs concaténées",
      "prod — le fichier spécifique à NODE_ENV l'emporte sur le .env générique pour cette clé",
      "undefined sauf si --env-file est passé"
    ],
    "correctIndex": 2,
    "explanation": "Bun charge .env.<NODE_ENV> en plus de .env, le fichier spécifique ayant préséance.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Que donne `import.meta.dir` dans Bun (et Node moderne) ?",
    "options": [
      "Le nom du répertoire de travail courant, toujours",
      "Le chemin absolu du dossier du fichier de module courant",
      "Un objet réservé à Bun listant les modules chargés",
      "L'URL de la documentation Bun"
    ],
    "correctIndex": 1,
    "explanation": "import.meta.dir est le dossier contenant le module courant, utile pour résoudre les fichiers voisins.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Que crée `new Database(':memory:')` depuis bun:sqlite ?",
    "options": [
      "Un fichier littéralement nommé :memory: à la racine du projet",
      "Une base partagée par tous les processus de la machine",
      "Une erreur ; un nom de fichier est requis",
      "Une base privée en mémoire qui disparaît à la fermeture de la connexion"
    ],
    "correctIndex": 3,
    "explanation": "':memory:' est le nom spécial de SQLite pour une base éphémère en mémoire, courante dans les tests.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Que fait db.transaction(fn)() dans bun:sqlite lorsque fn lève une erreur ?",
    "options": [
      "Toutes les écritures faites dans fn sont annulées et l'erreur se propage",
      "Les écritures avant l'erreur restent validées",
      "Bun journalise et avale l'erreur",
      "Il réessaie fn automatiquement 3 fois"
    ],
    "correctIndex": 0,
    "explanation": "L'assistant de transaction valide en cas de succès et annule en cas d'exception, donnant des mises à jour atomiques multi-instructions.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Étant donné dlopen avec returns:'i32', args:['i32','i32'] pour `sum`, à quoi `lib.symbols.sum(2, 3)` est-il évalué pour une fonction C sum ?",
    "options": [
      "'5' sous forme de chaîne",
      "Une Promise qui se résout en 5",
      "5, sous forme de nombre JavaScript",
      "undefined sauf si on l'attend"
    ],
    "correctIndex": 2,
    "explanation": "Les appels FFI sont synchrones et convertissent le résultat int32 C en nombre JS.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Pourquoi déclarer FFIType.cstring pour une fonction qui renvoie char* dans bun:ffi ?",
    "options": [
      "cstring est requis pour tous les arguments, y compris les nombres",
      "Pour que Bun convertisse automatiquement le pointeur de chaîne C renvoyé en chaîne JavaScript",
      "Il alloue la bibliothèque partagée",
      "Sans lui, la fonction ne peut pas être appelée du tout"
    ],
    "correctIndex": 1,
    "explanation": "Le type de retour cstring indique à Bun de lire la chaîne terminée par null à l'adresse du pointeur et de renvoyer une chaîne JS.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Que renvoie new Bun.Glob('*.ts').match('app.ts') ?",
    "options": [
      "'app.ts'",
      "undefined",
      "Il lève une erreur parce que match est uniquement asynchrone",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Glob.match teste un seul chemin par rapport au motif de façon synchrone.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Comment lister les fichiers correspondant à '**/*.test.ts' avec Bun.Glob ?",
    "options": [
      "for await (const path of glob.scan({ cwd: '.' })) ...",
      "glob.scan().then(paths => ...) uniquement",
      "Bun.Glob.list('**/*.test.ts') renvoie une chaîne",
      "fs.readdir est la seule option dans Bun"
    ],
    "correctIndex": 0,
    "explanation": "Glob.scan renvoie un itérateur asynchrone de chemins correspondants ; vous le consommez avec for await...of.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Que renvoie Bun.hash('hello') ?",
    "options": [
      "Une chaîne hexadécimale comme les hashes crypto",
      "Une Promise<number> à attendre",
      "Un nombre (un hash rapide non cryptographique, wyhash par défaut)",
      "undefined ; le hachage exige node:crypto"
    ],
    "correctIndex": 2,
    "explanation": "Bun.hash est un hash 32 bits synchrone et très rapide pour les tables de hachage/caches — pas pour les mots de passe ou les jetons de sécurité.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Dans Bun, que vaut `typeof Bun` dans du code normal côté serveur/navigateur exécuté sous Bun ?",
    "options": [
      "'undefined'; le global Bun n'existe que dans la CLI",
      "'object' — l'espace de noms global Bun est présent",
      "'function' parce que Bun est appelable",
      "Il lève une ReferenceError"
    ],
    "correctIndex": 1,
    "explanation": "Sous le runtime Bun, l'objet global Bun existe ; détectez la fonctionnalité avec typeof Bun !== 'undefined'.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Que fait await $`echo hello`.text() dans le shell Bun ?",
    "options": [
      "Il affiche hello et renvoie uniquement l'objet du processus shell",
      "Il lève une erreur parce que $ exige un plugin de shell",
      "Renvoie 'hello\\n' avec un saut de ligne final toujours conservé",
      "Exécute echo via le shell de Bun et se résout en la chaîne stdout épurée 'hello'"
    ],
    "correctIndex": 3,
    "explanation": "Bun.$ est un shell à template taggé ; .text() collecte stdout sous forme de chaîne (épurée).",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Comment empêcher une commande shell en échec dans Bun.$ de lever une erreur ?",
    "options": [
      "Chaîner .nothrow() avant d'attendre, puis inspecter exitCode",
      "Envelopper dans try/catch est le seul moyen",
      "Passer { throws: false } comme premier argument",
      "Bun.$ ne lève jamais d'erreur sur un code de sortie non nul"
    ],
    "correctIndex": 0,
    "explanation": "Par défaut, Bun.$ lève une erreur sur un code de sortie non nul ; .nothrow() renvoie le ShellOutput pour que vous puissiez vérifier result.exitCode.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Comment le thread principal envoie-t-il une valeur à un Worker Bun créé avec new Worker('./w.ts') ?",
    "options": [
      "worker.send(value) est la méthode propre à Bun",
      "En écrivant dans worker.stdin",
      "worker.postMessage(value); le worker écoute via self.onmessage",
      "SharedArrayBuffer est requis pour tout message"
    ],
    "correctIndex": 2,
    "explanation": "Les workers utilisent la messagerie standard postMessage/onmessage clonée entre threads.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Que se passe-t-il lorsqu'un handler fetch Bun.serve lève une erreur non interceptée et qu'aucun handler d'erreur n'est défini ?",
    "options": [
      "Tout le processus Bun plante immédiatement",
      "Bun renvoie une réponse 500 pour cette requête et journalise l'erreur ; le serveur continue de fonctionner",
      "La requête bloque jusqu'à idleTimeout",
      "Bun redémarre automatiquement le worker"
    ],
    "correctIndex": 1,
    "explanation": "Les erreurs non interceptées dans les handlers deviennent des réponses 500 (personnalisables via l'option error) au lieu de tuer le serveur.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Comment arrêter proprement un serveur Bun.serve dans le code ?",
    "options": [
      "server.close() comme node:http uniquement",
      "process.exit() est le seul moyen",
      "Bun.shutdown(server)",
      "await server.stop()"
    ],
    "correctIndex": 3,
    "explanation": "server.stop() cesse d'accepter de nouvelles connexions et (par défaut) laisse les requêtes en cours se terminer ; stop(true) ferme les connexions de force.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Dans un handler de message websocket, comment répondre uniquement à l'expéditeur ws ?",
    "options": [
      "ws.send(message)",
      "server.publish('*', message)",
      "ws.emit('reply', message)",
      "ws.reply(message) (aucune méthode de ce type n'existe)"
    ],
    "correctIndex": 0,
    "explanation": "ws.send livre au seul socket concerné ; publish/subscribe diffuse aux membres du sujet.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Que fait ws.close() appelé sans arguments dans Bun ?",
    "options": [
      "Il envoie le texte littéral 'close'",
      "Il désabonne de tous les sujets mais garde le socket ouvert",
      "Il ferme la connexion avec le code de fermeture par défaut (1000 fermeture normale)",
      "Il lève une erreur parce qu'un code est requis"
    ],
    "correctIndex": 2,
    "explanation": "ws.close() termine la connexion proprement avec le code 1000 lorsqu'aucun code/motif n'est fourni.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Que renvoie await Bun.file('data.json').json() pour un fichier contenant {\"a\":1} ?",
    "options": [
      "La chaîne brute '{\"a\":1}'",
      "L'objet analysé { a: 1 }",
      "Un BunFile à nouveau",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": ".json() lit et analyse en JSON le contenu du BunFile, en rejetant si le JSON est invalide.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Vous passez Bun.file('./logo.png') directement dans new Response(...) depuis Bun.serve. Quel type de contenu est envoyé ?",
    "options": [
      "application/octet-stream toujours",
      "text/html",
      "Aucun type de contenu n'est défini pour les fichiers",
      "Le type image/png déduit de l'extension .png (file.type)"
    ],
    "correctIndex": 3,
    "explanation": "BunFile transmet son type MIME déduit à Response, donc les fichiers statiques sont servis correctement.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Que fait `bun run` lorsque vous lui donnez un nom de script package.json au lieu d'un fichier ? Exemple : bun run dev",
    "options": [
      "Il exécute la commande du script 'dev' issu des scripts de package.json, comme npm run",
      "Il bundle le projet et le sert",
      "Il exécute le fichier dev.js à la racine",
      "Il échoue ; bun run n'accepte que des fichiers"
    ],
    "correctIndex": 0,
    "explanation": "bun run <script> reflète npm run, en exécutant les scripts de package.json (y compris les facilités de cycle de vie).",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "En CI, vous exécutez `bun install` à la racine d'un monorepo avec des workspaces. Qu'est-ce qui est installé ?",
    "options": [
      "Uniquement les dépendances propres au paquet racine",
      "Rien tant que vous ne vous placez pas dans chaque workspace",
      "Les dépendances de la racine et de tous les paquets workspace, liées dans la structure partagée de node_modules",
      "Uniquement les dépendances de production"
    ],
    "correctIndex": 2,
    "explanation": "Bun comprend le champ workspaces et installe tout l'arbre des workspaces en une seule opération.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Que renvoie Bun.build({ entrypoints:['./index.ts'] }) si outdir est omis ?",
    "options": [
      "Une erreur : outdir est requis",
      "Un résultat dont le tableau outputs contient le(s) bundle(s) en mémoire sous forme de Blobs, sans écrire de fichiers",
      "Des fichiers écrits dans ./dist par défaut",
      "undefined ; vous devez utiliser la CLI"
    ],
    "correctIndex": 1,
    "explanation": "Sans outdir, rien n'atteint le disque ; consommez result.outputs (ou result.logs en cas d'échec) par programme.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Un fichier .tsx avec du JSX s'exécute sous bun run. Qu'est-ce qui transforme le JSX ?",
    "options": [
      "Rien ; le JSX est laissé au navigateur pour l'analyser",
      "Une étape Babel séparée que Bun lance automatiquement",
      "React lui-même au runtime",
      "Le transpiler de Bun, utilisant le runtime JSX automatique par défaut (configurable via les réglages jsx de tsconfig/jsconfig)"
    ],
    "correctIndex": 3,
    "explanation": "Bun transpile le JSX pendant le chargement des fichiers .tsx, en honorant les réglages jsx: react-jsx de style tsconfig.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Étant donné test('x', () => { expect(mockFn).toHaveBeenCalledTimes(1); }) après un seul appel à mockFn(), avec mockFn = mock(() => {}), que se passe-t-il ?",
    "options": [
      "L'assertion passe ; mock() enregistre les appels",
      "Elle échoue parce que les mocks bun:test exigent Jest",
      "Elle passe uniquement si mockFn est asynchrone",
      "toHaveBeenCalledTimes n'est pas pris en charge dans Bun"
    ],
    "correctIndex": 0,
    "explanation": "mock() de bun:test crée un mock appelable qui suit les appels/instances pour des assertions comme toHaveBeenCalledTimes.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Que fait l'ajout de --watch à `bun test` ?",
    "options": [
      "Exécute les tests en parallèle sur plusieurs cœurs",
      "Exécute uniquement les tests modifiés depuis le dernier commit, une seule fois",
      "Ré-exécute les tests concernés dès que les fichiers surveillés changent",
      "Active le rapport de couverture"
    ],
    "correctIndex": 2,
    "explanation": "--watch garde le lanceur actif et ré-exécute les tests à chaque changement de fichier, comme bun run --watch.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Dans Bun, `import fs from 'node:fs'` fonctionne-t-il pour les opérations fichiers typiques ?",
    "options": [
      "Non, les imports node: lèvent toujours une erreur dans Bun",
      "Oui — node:fs est implémenté dans Bun (API sync et promises largement prises en charge)",
      "Seul fs.readFileSync fonctionne ; tout le reste lève une erreur",
      "Vous devez installer un shim npm pour fs"
    ],
    "correctIndex": 1,
    "explanation": "Bun implémente les modules intégrés courants de Node, y compris node:fs, donc le code de style Node fonctionne en général sans modification.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Vous remplacez `ts-node server.ts` dans un projet Node par Bun. Quel est l'équivalent direct ?",
    "options": [
      "bun build server.ts puis node dist.js",
      "bunx ts-node server.ts est toujours requis",
      "Compiler d'abord avec tsc, puis bun run le JS",
      "bun run server.ts (ou simplement bun server.ts)"
    ],
    "correctIndex": 3,
    "explanation": "Bun exécute TypeScript directement, supprimant l'étape de chargement ts-node/tsx.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Que produit `bun build ./cli.ts --compile --outfile mycli` ?",
    "options": [
      "Un exécutable natif autonome contenant votre point d'entrée plus une copie du runtime Bun",
      "Une archive zip de node_modules",
      "Un bundle JavaScript exigeant Bun installé pour s'exécuter",
      "Une image Docker"
    ],
    "correctIndex": 0,
    "explanation": "--compile embarque le runtime pour que le binaire unique s'exécute sans Bun installé sur la machine cible.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Du code lit process.env.PORT ?? 3000 sur une plateforme qui injecte PORT=8080. Quel port Bun.serve({fetch}) utilise-t-il effectivement si vous ne passez aucun port ? ",
    "options": [
      "3000 toujours, les variables d'environnement sont ignorées par Bun.serve",
      "Il plante parce que PORT n'est pas un nombre reconnu par Bun",
      "8080 environ : Bun.serve lui-même honore aussi $PORT lorsque le port est omis",
      "0 (aléatoire) parce que PORT l'emporte bizarrement sur les valeurs par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve lit $BUN_PORT/$PORT/$NODE_PORT pour son port par défaut, à l'image du comportement courant des PaaS.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Handler fetch : return new Response(null, { status: 204 }) — quel corps le client reçoit-il ?",
    "options": [
      "La chaîne 'null'",
      "Un corps vide avec le statut 204 No Content",
      "Bun lève une erreur parce que le corps ne peut pas être null",
      "204 est converti en 200 par Bun.serve"
    ],
    "correctIndex": 1,
    "explanation": "Un corps null avec 204 est un usage valide de l'API Fetch pour les réponses sans contenu.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "db.query('SELECT ? AS v').get(7) renvoie quelle forme ?",
    "options": [
      "7 directement, sans enveloppe",
      "[{ v: 7 }] comme .all()",
      "Une Promise<{v:7}>",
      "{ v: 7 } — un seul objet de ligne (ou un vide de style null/undefined lorsqu'aucune ligne ne correspond)"
    ],
    "correctIndex": 3,
    "explanation": ".get() renvoie un seul objet de ligne indexé par les noms de colonnes pour la première ligne correspondante.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Que vaut Bun.argv[0] sous `bun run app.ts hello` ?",
    "options": [
      "Le chemin/nom de l'exécutable Bun (argv[0] est le binaire runtime, pas votre script)",
      "'app.ts'",
      "'hello'",
      "'run'"
    ],
    "correctIndex": 0,
    "explanation": "Comme Node, argv[0] est l'exécutable ; le chemin de votre script est argv[1] et les arguments utilisateur suivent.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Pourquoi le démarrage de Bun est-il souvent plus rapide que celui de Node pour les petits scripts ?",
    "options": [
      "Bun précompile chaque script sur le disque de façon permanente",
      "Bun désactive entièrement le moteur JIT",
      "Binaire natif Zig avec JavaScriptCore, transpilation rapide et aucun processus de loader/outillage séparé pour TS",
      "Bun exécute les scripts dans le moteur du navigateur"
    ],
    "correctIndex": 2,
    "explanation": "La conception de Bun — un seul binaire natif, JSC et transpilation à la volée — maintient un surcoût de démarrage à froid faible.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Laquelle de ces API globales est propre à Bun plutôt que standard web/Node ?",
    "options": [
      "fetch()",
      "Bun.password.hash() pour le hachage de mots de passe",
      "TextEncoder",
      "setTimeout"
    ],
    "correctIndex": 1,
    "explanation": "Bun.password (hachage bcrypt/argon2 etc.) est un mécanisme intégré de Bun sans équivalent direct dans les standards Node/web.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Que fait Bun.main ?",
    "options": [
      "Une fonction pour redémarrer le thread principal",
      "Le contenu principal de package.json",
      "Le nom de la branche principale dans git",
      "Le chemin résolu du module point d'entrée actuellement en cours d'exécution"
    ],
    "correctIndex": 3,
    "explanation": "Bun.main reflète import.meta.path pour le fichier d'entrée et est pratique pour localiser des ressources par rapport à lui.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Comment Bun résout-il les alias de chemins tsconfig comme @/* pendant bun run ?",
    "options": [
      "Il lit les paths/baseUrl de tsconfig.json et les résout au runtime",
      "Les alias échouent ; vous devez d'abord bundler",
      "Seuls les alias webpack sont pris en charge",
      "Les alias exigent un plugin runtime"
    ],
    "correctIndex": 0,
    "explanation": "La résolution de modules de Bun honore les paths de tsconfig, donc les imports @/ fonctionnent sans bundler dans les configurations typiques.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Bun a-t-il besoin d'un tsconfig.json pour exécuter un fichier .ts ?",
    "options": [
      "Oui, bun run échoue sans tsconfig.json",
      "Uniquement pour les projets JSX il doit exister, strictement imposé",
      "Non — une configuration par défaut sensée est supposée ; tsconfig.json est utilisé lorsqu'il est présent pour ajuster le comportement",
      "tsconfig.json doit d'abord être généré par bunx tsc --init"
    ],
    "correctIndex": 2,
    "explanation": "Bun exécute TS avec des valeurs par défaut et charge tsconfig.json opportunément pour les options paths/JSX.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Un collègue dit 'Bun fait TypeScript, donc la CI n'a plus besoin de tsc.' Quel est le piège ?",
    "options": [
      "Bun vérifie bien les types mais seulement le mardi en CI",
      "Bun supprime les types sans les vérifier, donc les erreurs de type ne feront pas échouer la CI sauf si vous exécutez encore tsc/bunx tsc --noEmit",
      "tsc n'est nécessaire que pour .tsx, Bun vérifie .ts",
      "Le vérificateur de Bun ignore le mode strict par défaut uniquement en CI"
    ],
    "correctIndex": 1,
    "explanation": "La transpilation au runtime n'est pas une vérification de types ; gardez une étape explicite tsc --noEmit pour les garanties.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Quelle implication de type isolatedModules a la transpilation de Bun ?",
    "options": [
      "Bun charge tout le graphe du programme avant l'exécution du moindre fichier",
      "Tous les fichiers partagent une seule portée après transpilation",
      "Les ré-exports de type seulement deviennent des imports runtime par sécurité",
      "Chaque fichier est transpilé indépendamment sans information de types sur tout le programme, ce qui explique sa rapidité mais l'empêche de faire des suppressions de types entre fichiers"
    ],
    "correctIndex": 3,
    "explanation": "La transpilation fichier par fichier est le compromis qui rend Bun (et esbuild/SWC) rapide : aucune analyse entre fichiers.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Quels noms de loaders Bun.Transpiler accepte-t-il pour une entrée TypeScript/JSX ?",
    "options": [
      "'ts' pour TypeScript et 'tsx' pour TypeScript avec JSX (aussi 'js'/'jsx')",
      "Uniquement les noms longs 'typescript' et 'javascript'",
      "'node' et 'browser'",
      "Les noms de loaders sont des extensions de fichiers comme '.ts' avec le point"
    ],
    "correctIndex": 0,
    "explanation": "Loader sélectionne comment analyser le code source : ts supprime les types, tsx transforme aussi le JSX.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Que change `target: 'bun'` dans Bun.build par rapport à la valeur par défaut navigateur ?",
    "options": [
      "Il transpile en ES5 pour les vieux navigateurs",
      "Il force une sortie CommonJS",
      "La résolution de modules préfère les conditions Bun, les globaux Bun/les modules intégrés bun:* sont conservés, et la sortie est marquée pour le runtime Bun avec un pragma // @bun",
      "Il supprime tout le code de node_modules"
    ],
    "correctIndex": 2,
    "explanation": "La cible sélectionne les conditions d'export et les hypothèses runtime ; target 'bun' optimise pour une exécution sous Bun lui-même.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Que permet le code splitting (`splitting: true`) dans Bun.build ?",
    "options": [
      "Chaque import devient une requête HTTP séparée par défaut",
      "Le code partagé entre points d'entrée est factorisé en fichiers chunk chargés à la demande",
      "Le CSS est découpé par composant",
      "Les déclarations de types sont générées par chunk"
    ],
    "correctIndex": 1,
    "explanation": "Le splitting évite de dupliquer les modules partagés entre les bundles de points d'entrée en émettant des chunks communs.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Quelle option injecte des constantes au moment du build telles que des remplacements de process.env.NODE_ENV ?",
    "options": [
      "envReplace: ['NODE_ENV']",
      "globals: { NODE_ENV: 'production' }",
      "inject: { NODE_ENV: 'production' }",
      "define: { 'process.env.NODE_ENV': '\"production\"' }"
    ],
    "correctIndex": 3,
    "explanation": "define associe des identifiants/chemins globaux à des extraits de code intégrés au moment du bundling, permettant l'élimination du code mort.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Quels choix de sourcemap Bun.build offre-t-il ?",
    "options": [
      "'none' (par défaut), 'linked', 'external' et 'inline'",
      "Uniquement 'inline'",
      "Uniquement des fichiers externes nommés .map.js",
      "Aucun — Bun ne prend pas en charge les sourcemaps"
    ],
    "correctIndex": 0,
    "explanation": "sourcemap contrôle si/comment les fichiers .map sont émis à côté des bundles pour le débogage.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Comment faire en sorte que le bundler de Bun intègre un import .txt comme chaîne ?",
    "options": [
      "Importer .txt échoue toujours sans un plugin",
      "Utiliser target:'bun' pour activer les imports texte",
      "Il le fait par défaut avec le loader text ; ou configurez loader: { '.txt': 'text' }",
      "Renommer d'abord le fichier en .json"
    ],
    "correctIndex": 2,
    "explanation": "Les fichiers texte sont intégrés comme chaînes par le loader text par défaut dans le code bundlé.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Que contrôlent les options naming/publicPath de Bun.build ?",
    "options": [
      "Les noms de routes HTTP dans Bun.serve",
      "Les noms des fichiers de sortie (tokens comme [name]-[hash].[ext]) et le préfixe d'URL ajouté aux références d'assets/chunks",
      "Les noms de paquets npm dans bun.lock",
      "Les motifs de nommage des fichiers de test"
    ],
    "correctIndex": 1,
    "explanation": "naming met en forme les noms de fichiers générés ; publicPath préfixe les références aux assets/chunks, par ex. en pointant vers un CDN.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Sur quel hostname Bun.serve se lie-t-il par défaut ?",
    "options": [
      "127.0.0.1 uniquement",
      "localhost résolu via DNS à chaque démarrage",
      "Le hostname de la machine issu de os.hostname()",
      "0.0.0.0 (toutes les interfaces IPv4), sauf si hostname est défini"
    ],
    "correctIndex": 3,
    "explanation": "Par défaut, Bun.serve écoute sur 0.0.0.0 ; définissez hostname: '127.0.0.1' pour limiter au loopback.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Que contrôle l'option idleTimeout de Bun.serve ?",
    "options": [
      "Le nombre de secondes pendant lesquelles une connexion peut rester inactive (aucune donnée envoyée/reçue) avant que Bun la ferme ; 10 par défaut, 0 désactive",
      "La durée totale d'exécution autorisée des handlers fetch, en plafond strict",
      "Le TCP keep-alive pour les appels fetch sortants uniquement",
      "Exclusivement l'intervalle de ping WebSocket"
    ],
    "correctIndex": 0,
    "explanation": "idleTimeout protège contre les clients bloqués/lents ; les flux longue durée exigent en général de l'augmenter ou de le désactiver par requête.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Comment un handler Bun.serve peut-il servir un fichier statique efficacement ?",
    "options": [
      "Lire le fichier comme texte et l'envelopper manuellement dans une Response (obligatoire)",
      "Utiliser uniquement le middleware express.static",
      "Renvoyer Bun.file(path) comme corps de Response ; Bun définit le type de contenu/la longueur et peut utiliser sendfile",
      "Rediriger vers un serveur node:http pour les fichiers statiques"
    ],
    "correctIndex": 2,
    "explanation": "Renvoyer un BunFile permet à Bun de diffuser/envoyer le fichier avec les bons en-têtes sans le charger comme chaîne.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Que donne server.url après le démarrage de Bun.serve ?",
    "options": [
      "L'URL de la dernière requête reçue",
      "Un objet URL pour l'adresse de base du serveur, par ex. http://localhost:3000/",
      "Une chaîne à passer obligatoirement à fetch() comme seul argument valable",
      "undefined sauf si le port était explicite"
    ],
    "correctIndex": 1,
    "explanation": "server.url reflète le protocole/hôte/port réellement liés, y compris le port aléatoire choisi avec port: 0.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Dans l'objet routes de Bun.serve, comment exprimer des handlers par méthode ?",
    "options": [
      "routes: { 'GET /api/posts': handler } en chaînes uniquement",
      "Vous devez utiliser une chaîne if (req.method) séparée ; routes ne peut pas varier par méthode",
      "Les routes par méthode exigent que l'option routes soit un tableau",
      "routes: { '/api/posts': { GET: handler, POST: handler } }"
    ],
    "correctIndex": 3,
    "explanation": "La map routes prend en charge à la fois les handlers simples et les objets de handlers par méthode HTTP.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Que fait une route wildcard comme '/api/*' dans les routes de Bun.serve ?",
    "options": [
      "Elle correspond à tout chemin sous /api/ que des routes antérieures plus spécifiques n'ont pas revendiqué",
      "Elle correspond uniquement au chemin littéral '/api/*'",
      "Elle lève une erreur au démarrage ; les wildcards exigent une bibliothèque de routage",
      "Elle correspond à toute URL, y compris les autres préfixes"
    ],
    "correctIndex": 0,
    "explanation": "Les motifs wildcard offrent un repli fourre-tout dans leur préfixe après l'essai des routes spécifiques.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Comment définir une réponse d'erreur personnalisée pour les erreurs levées dans Bun.serve ?",
    "options": [
      "Envelopper chaque handler dans try/catch — il n'existe aucune option",
      "Définir uniquement process.on('uncaughtException')",
      "Passer un handler error(error) dans les options Bun.serve qui renvoie une Response",
      "Les erreurs ne peuvent pas être personnalisées ; Bun envoie toujours sa page par défaut"
    ],
    "correctIndex": 2,
    "explanation": "L'option error centralise les réponses d'erreur, par ex. journaliser et renvoyer des 500 JSON.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Que se passe-t-il si server.upgrade(req) est appelé sur une requête HTTP non-WebSocket ?",
    "options": [
      "Il lève toujours une erreur de façon synchrone",
      "Il renvoie false et la connexion n'est pas upgradée ; votre handler doit retomber sur une Response normale",
      "Il effectue l'upgrade quand même avec un socket vide",
      "Bun fait planter le worker"
    ],
    "correctIndex": 1,
    "explanation": "upgrade() signale le succès/l'échec par sa valeur booléenne renvoyée ; vérifiez-la avant de supposer qu'un socket existe.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Que fait ws.subscribe(topic) ?",
    "options": [
      "Il abonne le serveur à un flux réseau",
      "Il enregistre un sujet auprès du système d'exploitation",
      "Il lève une erreur sauf s'il est appelé uniquement dans open",
      "Il ajoute ce socket à un groupe de sujet pour que les publications pour ce sujet l'atteignent"
    ],
    "correctIndex": 3,
    "explanation": "Les abonnements par sujet sont le mécanisme de regroupement pub/sub pour la diffusion WebSocket de Bun.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Quels types de payloads ws.send peut-il accepter dans Bun ?",
    "options": [
      "Chaînes, Buffers/TypedArrays, ArrayBuffers et Blobs",
      "Uniquement des objets JSON, sérialisés automatiquement",
      "Uniquement des chaînes ; le binaire exige une seconde API",
      "Des fonctions qui diffusent des chunks"
    ],
    "correctIndex": 0,
    "explanation": "ws.send accepte des données textuelles ou binaires ; les objets doivent être sérialisés par vous (par ex. JSON.stringify).",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Comment Bun.write se compare-t-il à writeFile de node:fs pour le code d'application typique ?",
    "options": [
      "Signature identique en toutes circonstances",
      "Bun.write ne peut pas écrire de chaînes",
      "Niveau supérieur : accepte des sources Blob/Response/BunFile, crée les dossiers parents, renvoie les octets écrits",
      "node:fs n'existe pas dans Bun, donc Bun.write est la seule option"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write est l'API d'écriture ergonomique native de Bun ; node:fs reste disponible pour le code de compatibilité.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Sur quel standard web sous-jacent BunFile est-il construit ?",
    "options": [
      "Uniquement le fs.ReadStream de Node",
      "L'API Blob — BunFile étend/utilise la sémantique Blob, d'où .text()/.arrayBuffer()/.stream()/.type/.size",
      "Uniquement l'API File System Access des navigateurs",
      "Un stockage JSON uniquement"
    ],
    "correctIndex": 1,
    "explanation": "BunFile est un Blob adossé à un chemin de fichier, ce qui explique qu'il se branche sur les corps de Response et de fetch.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Que rapporte BunFile.size ?",
    "options": [
      "La longueur de la chaîne du chemin",
      "Le nombre de lignes du fichier",
      "undefined tant que le fichier n'est pas lu",
      "La taille du fichier en octets (issue de stat, sans lire le contenu)"
    ],
    "correctIndex": 3,
    "explanation": "size est une métadonnée du système de fichiers, disponible sans charger le contenu.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Que fait db.query(sql).all() contre l'injection SQL lorsque sql contient des placeholders '?' ?",
    "options": [
      "Les valeurs passées à .all(...) sont liées comme paramètres, jamais interpolées dans le texte SQL",
      "Les valeurs sont concaténées en chaînes puis mises entre guillemets par Bun",
      "Les placeholders sont réécrits en littéraux de chaîne avant l'analyse",
      "'.all' passe par un assainisseur qui échappe les guillemets"
    ],
    "correctIndex": 0,
    "explanation": "Les requêtes préparées avec paramètres liés sont le motif sûr contre l'injection dans bun:sqlite.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Que fait l'option `readonly` de new Database ?",
    "options": [
      "Elle rend le cache en mémoire en lecture seule",
      "Elle désactive le mode WAL",
      "Elle ouvre la base en lecture seule ; les écritures lèveront une erreur",
      "Elle crée le fichier s'il manque puis le verrouille"
    ],
    "correctIndex": 2,
    "explanation": "readonly: true est utile pour les réplicas/outils qui ne doivent jamais muter le fichier de base de données.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Comment exécuter une configuration de schéma multi-instructions dans bun:sqlite ?",
    "options": [
      "db.query(...).all() exécute le DDL implicitement",
      "db.exec('CREATE TABLE ...; CREATE INDEX ...') (ou db.run pour les instructions uniques)",
      "await db.migrate()` est intégré",
      "Une seule instruction par Database est autorisée, pour toujours"
    ],
    "correctIndex": 1,
    "explanation": "exec exécute du SQL possiblement multi-instructions, pratique pour les migrations/le bootstrap de schéma.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Pourquoi éviter de commiter des fichiers .env contenant des secrets dans git ?",
    "options": [
      "Bun refuse de s'exécuter si .env est commité",
      "Les fichiers .env écrasent les secrets CI, rendant les dépôts plus sûrs",
      "Git chiffre .env par défaut uniquement avec Bun",
      "Les secrets fuiraient vers toute personne ayant accès au dépôt ; Bun charge .env automatiquement, donc il est facile de les livrer par accident"
    ],
    "correctIndex": 3,
    "explanation": "Commitez des modèles .env.example avec des placeholders et gardez les vrais .env (et les secrets) hors du contrôle de version.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Qu'est-ce qui est préchargé avant le code utilisateur lorsque Bun s'exécute, en dehors de .env ?",
    "options": [
      "Optionnellement, les scripts passés via --preload/-r depuis la CLI ou le champ preload de bunfig.toml",
      "Tout l'arbre node_modules",
      "Un paquet dotenv automatiquement",
      "Rien, jamais ; le preload est une fonctionnalité Jest"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers --preload/setup (également configurés dans bunfig.toml) s'exécutent avant le point d'entrée, couramment pour la configuration de tests ou des ajustements d'environnement.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Que fait `bun install --production` ?",
    "options": [
      "Il force NODE_ENV=production dans les fichiers .env",
      "Il installe les paquets depuis le miroir de registre de production",
      "Il installe uniquement les dependencies (omet les devDependencies) — typique des déploiements en production",
      "Il échoue si des devDependencies existent dans package.json"
    ],
    "correctIndex": 2,
    "explanation": "--production élague les paquets réservés au développement de l'installation, allégeant les images CI/production.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Pourquoi Bun refuse-t-il/échoue-t-il sur un lockfile incohérent avec --frozen-lockfile en CI ?",
    "options": [
      "Parce qu'il est physiquement impossible de mettre à jour les lockfiles en CI",
      "Pour garantir que l'arbre installé correspond exactement au lockfile commité au lieu de dériver",
      "Le mode frozen désactive le cache",
      "C'est uniquement une fonctionnalité de sécurité contre les registres malveillants"
    ],
    "correctIndex": 1,
    "explanation": "Les installations reproductibles détectent tôt la dérive entre package.json et le lockfile dans les pipelines.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Comment installer un paquet globalement avec le gestionnaire de paquets de Bun ?",
    "options": [
      "bun install --global-all",
      "npm i -g est le seul moyen pris en charge",
      "bun link <package> installe globalement",
      "bun add -g <package> (l'exécutable arrive dans le dossier bin global de Bun)"
    ],
    "correctIndex": 3,
    "explanation": "-g installe dans l'emplacement global de Bun, rendant ses binaires disponibles sur le PATH.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Que fait `bun update` ?",
    "options": [
      "Met à jour les dépendances dans les plages de package.json et réécrit le lockfile",
      "Réécrit toutes les plages de versions de package.json vers latest",
      "Met uniquement à jour Bun lui-même",
      "Supprime node_modules et refuse de réinstaller"
    ],
    "correctIndex": 0,
    "explanation": "bun update rafraîchit les versions installées selon les plages semver et met le lockfile à jour en conséquence.",
    "docUrl": "https://bun.sh/docs/pm/cli/update",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Quel hook de cycle de vie s'exécute une fois avant tous les tests d'un fichier dans bun:test ?",
    "options": [
      "beforeEach",
      "setupSuite",
      "beforeAll",
      "preTest"
    ],
    "correctIndex": 2,
    "explanation": "beforeAll s'exécute une fois pour le bloc ; beforeEach/afterEach entourent chaque test, afterAll s'exécute à la fin.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Comment affirmer qu'une fonction async rejette dans bun:test ?",
    "options": [
      "expect(promise).fails au lieu de await",
      "await expect(promise).rejects.toThrow('...')",
      "try/catch est le seul motif pris en charge (aucun matcher)",
      ".rejects.toBeRejected() est le matcher propre à Bun"
    ],
    "correctIndex": 1,
    "explanation": "Les modificateurs de style Jest .rejects/.resolves fonctionnent avec les promesses/expectations attendues.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Que fait test.concurrent dans bun:test ?",
    "options": [
      "Il exécute tout le fichier dans un processus séparé",
      "Il affirme que le test est synchrone",
      "Il ignore le test en CI",
      "Il marque le test pour qu'il s'exécute concurremment avec d'autres tests concurrents dans le même fichier"
    ],
    "correctIndex": 3,
    "explanation": "Par défaut, les tests d'un fichier s'exécutent séquentiellement ; test.concurrent fait entrer les tests async indépendants en exécution parallèle.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Que vous donne spyOn(obj, 'method') de bun:test ?",
    "options": [
      "Un mock enveloppant obj.method qui enregistre les appels tout en appelant l'original par défaut",
      "Un remplacement qui est toujours un stub sans effet",
      "Un instantané de la forme de l'objet",
      "Disponible uniquement via les globaux Jest"
    ],
    "correctIndex": 0,
    "explanation": "spyOn enveloppe la méthode, enregistre les appels, et appelle l'original sauf si vous remplacez par mockImplementation.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Comment les snapshots sont-ils mis à jour dans bun:test ?",
    "options": [
      "En supprimant manuellement le dossier __snapshots__ à chaque fois (aucun indicateur n'existe)",
      "Les snapshots se mettent à jour automatiquement à chaque exécution",
      "En exécutant bun test --update-snapshots (alias -u) pour réécrire les snapshots stockés",
      "En définissant uniquement UPDATE_SNAPS=1"
    ],
    "correctIndex": 2,
    "explanation": "L'indicateur -u/--update-snapshots régénère les fichiers de snapshots pour que les changements examinés deviennent la nouvelle référence.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Que fait le passage de FFIType.fun dans une signature bun:ffi ?",
    "options": [
      "Il marque la fonction comme dépréciée",
      "Il déclare un argument ou un retour pointeur de fonction (callback), par ex. pour des callbacks C prenant des fonctions JS",
      "Il convertit le nom du symbole en minuscules",
      "C'est un raccourci uniquement pour les chaînes typées 'function'"
    ],
    "correctIndex": 1,
    "explanation": "callback/FFIType.fun permet d'appeler des fonctions JS depuis du code natif pendant un appel.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Comment lire/écrire la mémoire brute autour d'un pointeur FFI dans Bun ?",
    "options": [
      "Uniquement en appelant plus de fonctions C ; JS ne peut pas toucher les pointeurs",
      "new SharedArrayBuffer enveloppe automatiquement chaque pointeur",
      "Builds de débogage uniquement",
      "Des assistants comme ptr(), toArrayBuffer(ptr, byteOffset, length) et la lecture de chaînes C via FFIType.cstring"
    ],
    "correctIndex": 3,
    "explanation": "bun:ffi expose des utilitaires de pointeurs, mais préférez les signatures typées (i32/f64/cstring/ptr) à la manipulation manuelle de la mémoire.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Quand préférer bun:ffi à l'écriture d'un addon natif Node-API ?",
    "options": [
      "Pour des appels rapides/assez sûrs vers des bibliothèques C existantes sans compiler d'addon ni gérer les builds .node par ABI de plateforme",
      "Toujours, même pour des objets C++ complexes avec état",
      "FFI remplace les nouveaux modules WebAssembly dans tous les cas",
      "Les addons natifs ne peuvent pas du tout être chargés par Bun"
    ],
    "correctIndex": 0,
    "explanation": "dlopen + des signatures typées est la voie légère pour les bibliothèques C ; les cycles de vie d'objets complexes peuvent encore exiger un vrai addon.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Bun signale sa compatibilité avec Node principalement via quel mécanisme pour les addons natifs ?",
    "options": [
      "Bun exécute V8 pour héberger les addons Node",
      "Les addons doivent être transpilés en JS pur",
      "La prise en charge de Node-API (N-API), de sorte que de nombreux addons .node précompilés se chargent dans Bun",
      "Les addons natifs sont entièrement bloqués"
    ],
    "correctIndex": 2,
    "explanation": "Bun implémente Node-API pour que les prébuilds stables au niveau ABI fonctionnent souvent sans recompilation.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Quelle classe connue d'API Node est incomplète ou partielle dans Bun ?",
    "options": [
      "fs.readFile et path.join ne sont pas pris en charge",
      "Les recoins moins courants comme des parties de node:http2, certains détails d'inspector/worker_threads et des modules intégrés rarement utilisés",
      "Toutes les API node: sont absentes",
      "Seul crypto est partiel ; tout le reste est à 100 %"
    ],
    "correctIndex": 1,
    "explanation": "Bun documente les lacunes de compatibilité dans des API de niche tout en couvrant bien la surface couramment utilisée.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Une app Node utilise express. Quel est le chemin de migration Bun habituel pour le serveur ?",
    "options": [
      "Express ne peut fonctionner sur Bun en aucune circonstance",
      "Remplacer express par Bun.serve est obligatoire avant que quoi que ce soit ne fonctionne",
      "Utiliser bun:ffi pour brancher express",
      "Garder express (node:http fonctionne sous Bun) ou réécrire les handlers en handlers fetch Bun.serve pour des performances natives"
    ],
    "correctIndex": 3,
    "explanation": "Express fonctionne en général sur Bun via la compatibilité node:http ; adopter Bun.serve est une optimisation, pas un prérequis.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Quels indicateurs/préoccupations Node ont des équivalents directs dans Bun pendant la migration ?",
    "options": [
      "--watch (remplacement de nodemon), --env-file, bunfig.toml pour la configuration, et bun test pour les suites de style Jest",
      "Aucun ; la migration exige de réécrire tout l'outillage",
      "Vous devez garder nodemon et ts-node exactement tels quels",
      "Bun supprime délibérément le mode watch"
    ],
    "correctIndex": 0,
    "explanation": "Bun intègre le mode watch, le chargement env et l'exécution de tests pour éliminer des outils de développement séparés.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Quelle est la famille d'images Docker officielle pour les apps Bun ?",
    "options": [
      "node:alpine avec Bun copié manuellement est le seul moyen",
      "Les images bun/formal de Docker Inc. directement",
      "Les images oven/bun (par ex. oven/bun:1) basées sur des variantes Debian/Alpine",
      "Il n'existe aucune image Bun officielle"
    ],
    "correctIndex": 2,
    "explanation": "oven/bun est l'image publiée pour exécuter Bun dans des conteneurs, à l'image des outils oven-sh.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Sur une PaaS qui injecte $PORT, que le code serveur doit-il éviter avec Bun.serve ?",
    "options": [
      "Lire process.env.PORT du tout",
      "Coder en dur port: 3000 inconditionnellement ; omettre le port ou lire $PORT pour utiliser le port assigné par la plateforme",
      "Utiliser Bun.serve du tout sur une PaaS",
      "Se lier au hostname 127.0.0.1 uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Le routage PaaS attend votre app sur le $PORT injecté ; Bun.serve utilise déjà $PORT par défaut lorsque le port est omis.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Que s'affiche ? console.log(Bun.env === process.env)",
    "options": [
      "false — ce sont des copies distinctes",
      "false — Bun.env vaut undefined",
      "Ça lève une erreur, car les deux ne peuvent pas être lus",
      "true — Bun.env et process.env exposent le même objet de variables d'environnement dans Bun"
    ],
    "correctIndex": 3,
    "explanation": "Ils désignent le même environnement, donc la comparaison d'identité est vraie.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Bun exécute ce fichier .ts sans erreur, puis tsc --noEmit se plaint. Pourquoi cette différence ? const x: string = 42; console.log(x);",
    "options": [
      "Bun supprime uniquement les types ; tsc les vérifie réellement et signale l'erreur number-not-assignable-to-string",
      "Bun met le fichier en cache indéfiniment",
      "tsc et Bun sont en désaccord, car Bun transpile vers du JS avec des chaînes",
      "Bun corrige automatiquement le littéral en '42' à l'exécution"
    ],
    "correctIndex": 0,
    "explanation": "La transpilation n'est pas une vérification de types — bun run exécute, tsc valide.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Que change loader:'tsx' par rapport à loader:'ts' dans Bun.Transpiler ?",
    "options": [
      "ts active en fait JSX et tsx le désactive",
      "loader n'affecte que les extensions de fichiers .tsx sur le disque",
      "tsx transforme aussi la syntaxe JSX ; ts traite '<' de façon générique et ne s'attend pas à du JSX",
      "tsx vérifie les types, ts non"
    ],
    "correctIndex": 2,
    "explanation": "Choisissez tsx lorsque le source contient du JSX afin que les éléments soient convertis en appels à l'exécution.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Bun.build({entrypoints:['./index.ts'], outdir:'./out', minify:true}) — qu'est-ce qui est vrai pour out/index.js ?",
    "options": [
      "Il contient uniquement index.ts inchangé",
      "C'est un bundle minifié (identifiants/espaces raccourcis), toujours exécutable par Bun ou les navigateurs selon la cible",
      "Il est chiffré",
      "Il faut --compile pour l'exécuter"
    ],
    "correctIndex": 1,
    "explanation": "minify réduit la sortie tout en préservant la sémantique.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "result = await Bun.build({entrypoints:['./missing.ts']}) — que se passe-t-il ?",
    "options": [
      "Il écrit silencieusement un bundle vide",
      "Il télécharge missing.ts",
      "Bun crée automatiquement un entrypoint factice",
      "Bun.build rejette/renvoie des journaux d'échec (result.success false avec des messages) au lieu d'écrire la sortie"
    ],
    "correctIndex": 3,
    "explanation": "Les échecs de build remontent sous forme de journaux/erreurs avec des informations de fichier/ligne ; vérifiez result.success/logs.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Handler : fetch(req){ return new Response(req.method); } — GET /anything renvoie comme corps :",
    "options": [
      "'GET'",
      "undefined",
      "404, car des routes sont requises",
      "La chaîne 'fetch'"
    ],
    "correctIndex": 0,
    "explanation": "req.method est la méthode HTTP ; toute route atteint ce handler fetch de secours.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "routes {'/users/:id': req=>new Response(req.params.id)} et requête /users/abc/posts — qu'est-ce qui correspond ?",
    "options": [
      "req.params.id devient 'abc/posts'",
      "/users/:id correspond au préfixe et ignore le reste",
      "Aucune correspondance pour ce motif (segment supplémentaire), donc le fetch de secours ou la gestion 404 s'applique",
      "Cela lève une erreur de routage au démarrage"
    ],
    "correctIndex": 2,
    "explanation": "Le motif /users/:id compte exactement deux segments ; des chemins plus longs exigent un wildcard ou un autre motif.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "async fetch(req){ const body = await req.json(); return Response.json(body); } avec un POST {\"n\":5} renvoie :",
    "options": [
      "Le flux Request brut",
      "200 JSON {\"n\":5} qui renvoie le corps analysé",
      "Le résultat de req.json() non sérialisé en texte",
      "Une erreur, car Response.json exige un statut"
    ],
    "correctIndex": 1,
    "explanation": "await analyse le flux ; Response.json le resérialise.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "open(ws){ ws.subscribe('room'); ws.send('hi'); } message(ws,msg){ ws.publish('room', msg); } — qui reçoit les messages publiés ?",
    "options": [
      "Uniquement l'expéditeur",
      "Personne ; publish exige server.publish",
      "Les abonnés à tous les topics",
      "Tous les sockets abonnés à 'room', y compris celui-ci si le comportement publishToSelf s'applique comme documenté pour ws.publish (expéditeur inclus lorsqu'il est abonné)"
    ],
    "correctIndex": 3,
    "explanation": "La diffusion par topic atteint les sockets abonnés ; ws.publish est documenté pour aussi envoyer à soi-même si l'on est abonné (publishToSelf vaut true par défaut).",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "server.upgrade(req) renvoie false. Que doit faire fetch ensuite ?",
    "options": [
      "Renvoyer une Response normale (par exemple de type 400/426) au lieu de supposer un socket",
      "Appeler ws.send quand même",
      "Lever intentionnellement une erreur pour faire planter le handler",
      "Réessayer l'upgrade en boucle"
    ],
    "correctIndex": 0,
    "explanation": "false signifie que la requête n'est pas un upgrade valide (mauvais en-têtes), donc répondez normalement en HTTP.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "await Bun.write('out.txt', Bun.file('in.txt')) fait quoi ?",
    "options": [
      "Écrit le chemin littéral 'in.txt' sous forme de chaîne",
      "Supprime in.txt après la copie",
      "Copie le contenu de in.txt vers out.txt sans le charger comme chaîne dans le code utilisateur",
      "Lève une erreur ; un BunFile ne peut pas être une source"
    ],
    "correctIndex": 2,
    "explanation": "Bun.write accepte un BunFile comme source et le diffuse/copie vers la destination.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "const f = Bun.file('nope.txt'); console.log(typeof f.text) — qu'est-ce qui s'affiche, et quand l'erreur de fichier manquant apparaît-elle ?",
    "options": [
      "La création du BunFile lève immédiatement une erreur, donc rien ne s'affiche",
      "'function' — la création du BunFile est paresseuse ; la lecture via .text() est ce qui échoue avec ENOENT",
      "'undefined' tant que le fichier n'existe pas",
      "Cela affiche 'object' et la lecture renvoie le contenu de 'nope.txt' depuis le cache"
    ],
    "correctIndex": 1,
    "explanation": "BunFile diffère les E/S ; les erreurs remontent lors des lectures attendues (await), pas à la construction.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "db.query('SELECT 1 AS one').get() renvoie :",
    "options": [
      "1 (un nombre seul)",
      "[{ one: 1 }]",
      "undefined",
      "{ one: 1 }"
    ],
    "correctIndex": 3,
    "explanation": ".get() renvoie un seul objet ligne, indexé par l'alias.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "db.query('INSERT INTO t(name) VALUES (?)').run('Ada') puis lastInsertRowid — qu'est-ce que c'est après la première insertion dans une table autoincrement vide ?",
    "options": [
      "Généralement 1 (le premier rowid), exposé sur le résultat de run",
      "'Ada'",
      "undefined, toujours",
      "Une nouvelle chaîne UUID"
    ],
    "correctIndex": 0,
    "explanation": "Les rowids SQLite commencent à 1 pour la première ligne ; .run expose lastInsertRowid.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Motif dangereux : db.query(`SELECT * FROM u WHERE id=${id}`).all() avec id='1 OR 1=1' — quel est le résultat ?",
    "options": [
      "Bun assainit automatiquement les template literals",
      "SQLite rejette les nombres dans les emplacements de type LIMIT",
      "Le SQL injecté s'exécute et peut renvoyer toutes les lignes — une injection SQL classique ; utilisez des placeholders ?",
      "Rien ; .all lève une erreur sur l'interpolation"
    ],
    "correctIndex": 2,
    "explanation": "Le SQL construit par chaînes est injectable ; les paramètres liés via ? sont l'API sûre.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Shell : API_URL=https://shell.example bun run app.ts ; .env contient API_URL=https://env.example. process.env.API_URL vaut :",
    "options": [
      "https://env.example — .env gagne",
      "https://shell.example — l'environnement existant gagne sur .env",
      "Les deux concaténées par une virgule",
      "undefined, car les doublons sont supprimés"
    ],
    "correctIndex": 1,
    "explanation": "Les variables d'environnement réelles ont priorité sur les valeurs du fichier .env.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Bun.env.MISSING ?? 'fallback' s'évalue en :",
    "options": [
      "undefined (?? sur une clé manquante lève une erreur)",
      "Cela lève une ReferenceError",
      "La chaîne 'undefined'",
      "'fallback'"
    ],
    "correctIndex": 3,
    "explanation": "Les clés d'environnement manquantes se lisent comme undefined, donc l'opérateur de coalescence nullish fournit la valeur de repli.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Un clone frais contient package.json + bun.lock mais pas de node_modules. Commande pour installer exactement selon le lockfile :",
    "options": [
      "bun install --frozen-lockfile (ou un bun install simple honore le lockfile)",
      "bun add . --frozen",
      "npm install --ignore-scripts uniquement",
      "bun update --lockfile-only"
    ],
    "correctIndex": 0,
    "explanation": "Le mode frozen lockfile installe l'arbre commité et échoue en cas de dérive — idéal pour la CI.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "bun add react@18 — qu'est-ce qui est enregistré et installé ?",
    "options": [
      "La dernière version react 19 en ignorant la spécification @18",
      "react uniquement dans node_modules, package.json inchangé",
      "react@^18 (plage) dans dependencies, version 18.x installée selon le lockfile",
      "Une URL de dépendance git"
    ],
    "correctIndex": 2,
    "explanation": "Les spécificateurs de version dans bun add sont respectés et écrits dans package.json.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Un plugin setup(build){ build.onLoad({filter:/\\.md$/}, async args => ({ contents: ..., loader:'text' })) } — quel est l'effet ?",
    "options": [
      "Il enregistre une route HTTP pour les fichiers .md",
      "Le chargement des imports .md exécute le callback et utilise son contents/loader renvoyé au lieu du traitement par défaut",
      "Il installe automatiquement des packages markdown",
      "Les plugins ne s'exécutent que sous bun test"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks onLoad/onResolve interceptent le chargement des modules dans le bundler (et le système de plugins du runtime) pour personnaliser le contenu.",
    "docUrl": "https://bun.sh/docs/bundler/plugins",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Bun.serve({port:3000, fetch(){return new Response('x')}}) exécuté deux fois sur la même machine — deuxième instance ?",
    "options": [
      "Il choisit silencieusement 3001",
      "Les deux partagent le port via SO_REUSEPORT automatiquement pour HTTP",
      "Le noyau répartit au hasard entre les deux",
      "Le second bind échoue avec une erreur de type EADDRINUSE, car le port 3000 est déjà pris"
    ],
    "correctIndex": 3,
    "explanation": "Deux serveurs ne peuvent pas se lier au même port (sans reuseport) ; attendez-vous à une erreur d'adresse déjà utilisée.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "idleTimeout: 0 dans Bun.serve signifie :",
    "options": [
      "Les connexions inactives ne sont jamais expirées par Bun (désactivé)",
      "Les connexions expirent instantanément",
      "Les handlers ne peuvent s'exécuter que 0 seconde au maximum",
      "Les WebSockets sont désactivés"
    ],
    "correctIndex": 0,
    "explanation": "0 désactive entièrement le délai d'inactivité — à utiliser avec prudence pour le SSE/les flux de longue durée.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Que renvoie `Bun.sleep(100)` et comment attend-il ?",
    "options": [
      "Il bloque le thread de façon synchrone pendant 100 ms",
      "Renvoie immédiatement le nombre de millisecondes dormies",
      "Une Promise qui se résout après ~100 ms (helper basé sur setTimeout)",
      "undefined ; utilisez uniquement setTimeout"
    ],
    "correctIndex": 2,
    "explanation": "Bun.sleep est un utilitaire asynchrone qui renvoie une promesse ; l'attendre (await) cède la boucle d'événements.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Le motif expect(async () => { throw new Error('boom'); }).toThrow() — quel est le style correct Bun/Jest ?",
    "options": [
      "expect(fn).toThrow() intercepte automatiquement les rejets asynchrones",
      "await expect(promise).rejects.toThrow('boom') — ou expect(fn).toThrow uniquement pour les erreurs synchrones",
      ".rejects fonctionne sans await dans n'importe quel contexte",
      "Bun exige des callbacks done pour les erreurs asynchrones"
    ],
    "correctIndex": 1,
    "explanation": "Les échecs asynchrones exigent .rejects (attendu avec await) ; .toThrow synchrone n'observe pas une promesse rejetée.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "beforeEach(() => { counter = 0; }) avec test1 qui définit counter=5 — test2 voit counter :",
    "options": [
      "5 — l'état fuit toujours entre les tests",
      "undefined, car les hooks ne s'exécutent pas dans Bun",
      "Cela lève une erreur, car réassigner un let externe est interdit",
      "0 — beforeEach réinitialise l'état avant chaque test"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks s'exécutent autour de chaque test, isolant l'état préparé.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "const fn = mock(() => 7); fn(); fn(); expect(fn).toHaveBeenCalledTimes(2) — résultat ?",
    "options": [
      "Réussite — 2 appels enregistrés ; et fn() renvoie 7",
      "Échec — mock n'enregistre qu'1 appel maximum",
      "Échec — bun:test n'a pas de matcher de nombre d'appels",
      "Réussit uniquement si fn est async"
    ],
    "correctIndex": 0,
    "explanation": "L'implémentation de mock() s'exécute et les métadonnées d'appel s'accumulent pour les assertions.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Un fichier de test math.test.ts avec un expect en échec fait passer le code de sortie de `bun test` à :",
    "options": [
      "0, toujours, sauf avec --bail",
      "Un code de sortie égal au nombre de tests réussis",
      "Non nul (échec), adapté au blocage en CI",
      "Bun affiche l'échec mais sort avec 0"
    ],
    "correctIndex": 2,
    "explanation": "Les échecs de tests produisent un code de sortie non nul afin que la CI échoue.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "dlopen('./libm.so', { sqrt: { args:['f64'], returns:'f64' } }) puis lib.symbols.sqrt(9) pour le sqrt en C :",
    "options": [
      "La chaîne '3'",
      "3 (un nombre JS), en supposant que la bibliothèque/le symbole existe",
      "Une Promise<number>",
      "undefined, car FFI est un chargement asynchrone"
    ],
    "correctIndex": 1,
    "explanation": "Les appels FFI typés sont synchrones, avec conversion en nombre JS pour f64.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Pourquoi passer args:['ptr'] / returns:'ptr' pour des handles C opaques ?",
    "options": [
      "ptr signifie que la valeur est une chaîne",
      "Les arguments ptr sont copiés dans des objets du tas JS",
      "ptr est uniquement pour les callbacks",
      "Pour passer/renvoyer des pointeurs bruts comme nombres JS (adresses) sans que Bun les déréférence"
    ],
    "correctIndex": 3,
    "explanation": "Les handles opaques voyagent comme des adresses ; les signatures typées numériques/chaînes gèrent le déréférencement là où elles sont déclarées.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Code : import { join } from 'node:path'; join('a','b') sous Bun donne :",
    "options": [
      "'a/b' sur POSIX (règles du séparateur de plateforme comme Node)",
      "Ça lève une erreur — node:path n'est pas implémenté",
      "'a\\\\b' toujours, façon Windows",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "node:path est implémenté en suivant les conventions de la plateforme, comme dans Node.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Projet actuel : nodemon --exec ts-node src/index.ts. La boucle de remplacement native à Bun est :",
    "options": [
      "bun build --watch doit être combiné avec node",
      "Gardez nodemon ; Bun n'a pas de mode watch",
      "bun --watch src/index.ts (Bun exécute le TS et surveille les fichiers)",
      "bun run --hot src/index.ts compile le TS à chaque rechargement obligatoirement"
    ],
    "correctIndex": 2,
    "explanation": "bun --watch réexécute en cas de changements ; --hot est la variante serveur de dev/HMR pour les applications Bun.serve/fullstack.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Dockerfile : FROM oven/bun:1 / WORKDIR /app / COPY . . / RUN bun install --production / CMD ['bun','run','index.ts'] — quel est le rôle de --production ?",
    "options": [
      "Exécuter avec NODE_ENV=production automatiquement",
      "Omettre les devDependencies de l'installation dans l'image",
      "Ignorer la vérification du lockfile",
      "Installer uniquement les packages dont le nom contient prod"
    ],
    "correctIndex": 1,
    "explanation": "Les installations de production élaguent les outils/dépendances de dev des artefacts de déploiement.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "bun build --compile --target=bun par rapport à un bun build simple — exigence d'exécution de la sortie ?",
    "options": [
      "Le bundle simple est aussi un binaire natif autonome",
      "La sortie compilée est uniquement pour navigateur",
      "Les deux exigent node_modules à l'exécution",
      "Le binaire compilé s'exécute de façon autonome sans Bun installé ; le bundle simple a toujours besoin d'un runtime JS (Bun/navigateur/node selon la cible)"
    ],
    "correctIndex": 3,
    "explanation": "--compile embarque le runtime Bun + l'entrypoint dans un seul exécutable.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "new Bun.Glob('src/**/*.ts').scan({cwd:'.'}) renvoie des chemins avec des séparateurs — le motif '**/' signifie :",
    "options": [
      "Correspond aux fichiers dans des répertoires imbriqués à toute profondeur (y compris les enfants directs dans la sémantique glob de Bun pour **/)",
      "Uniquement un dossier littéral nommé **",
      "Exactement deux niveaux de répertoires uniquement",
      "Correspond exclusivement aux fichiers cachés"
    ],
    "correctIndex": 0,
    "explanation": "** traverse les frontières de répertoires dans les motifs glob.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Deux appels Bun.hash('same-input') dans un même processus renvoient :",
    "options": [
      "Des nombres aléatoires différents à chaque appel",
      "Une Promise à chaque fois",
      "Le même nombre — le hachage est déterministe pour le même algorithme/la même entrée",
      "Des objets à comparer par référence"
    ],
    "correctIndex": 2,
    "explanation": "Les fonctions de hachage sont pures/déterministes ; l'aléatoire rendrait les clés de cache inutilisables.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Un Worker poste {n:5} ; le handler main self.onmessage lit e.data.n — quelle valeur ?",
    "options": [
      "undefined ; postMessage n'envoie que des chaînes",
      "5 — les charges utiles clonables de façon structurée arrivent intactes",
      "L'objet Worker lui-même",
      "Cela lève une erreur, car les objets exigent JSON.stringify"
    ],
    "correctIndex": 1,
    "explanation": "postMessage utilise le clonage structuré pour les objets, contrairement à l'envoi WebSocket.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "new Response(Bun.file('big.bin')).body est :",
    "options": [
      "Une chaîne du fichier entier toujours chargée dans le handler",
      "undefined ; les Response ne peuvent pas diffuser des fichiers",
      "De nouveau un BunFile",
      "Un ReadableStream du contenu du fichier (ou null selon la sémantique du corps pour un fichier vide), utilisable/consommable par la machinerie fetch"
    ],
    "correctIndex": 3,
    "explanation": "Les corps de Response sont des flux web ; Bun peut diffuser des fichiers sans découpage manuel dans le code utilisateur.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "const out = await $`git rev-parse --abbrev-ref HEAD`.text(); ensuite out est :",
    "options": [
      "La chaîne du nom de la branche actuelle (trimée), le shell levant une erreur sur un code de sortie non nul par défaut",
      "Le nombre du code de sortie",
      "Un flux de morceaux stdout",
      "undefined — utilisez uniquement Bun.spawn"
    ],
    "correctIndex": 0,
    "explanation": "Les helpers shell à template tag renvoient la sortie collectée dans la forme demandée.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Bun.spawn(['echo','hi']) — comportement stdout par défaut par rapport à Bun.$ ?",
    "options": [
      "spawn affiche toujours sur le terminal comme $",
      "Les deux sont des API identiques",
      "spawn renvoie un handle de processus ; les valeurs stdio par défaut comptent — stdout n'est pipé que lorsqu'il est configuré (['pipe','inherit','ignore'])",
      "spawn renvoie directement la chaîne texte"
    ],
    "correctIndex": 2,
    "explanation": "Bun.spawn est l'API processus de bas niveau ; Bun.$ est le wrapper shell ergonomique avec collecte de la sortie.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "tsconfig paths {'@/*': ['./src/*']} et import x from '@/util' sous bun run se résolvent en :",
    "options": [
      "Cela échoue ; les alias exigent un bundling",
      "<project>/src/util(.ts/.js...) via la résolution tenant compte de tsconfig de Bun",
      "node_modules/@/util",
      "Le package npm nommé '@/util'"
    ],
    "correctIndex": 1,
    "explanation": "Bun lit les paths de tsconfig pendant la résolution de modules pour les exécutions directes.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Importer un fichier JSON : import cfg from './cfg.json' avec la sémantique { type: 'json' } dans le runtime Bun — cfg est :",
    "options": [
      "Une chaîne contenant toujours le texte JSON brut",
      "Un handle BunFile",
      "undefined, sauf si un loader est configuré (l'import runtime fonctionne)",
      "L'objet/valeur JSON analysé(e)"
    ],
    "correctIndex": 3,
    "explanation": "Bun importe nativement le JSON comme données analysées à l'exécution (le bundler l'inline de façon similaire).",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Un shebang #!/usr/bin/env bun sur un fichier .ts exécutable lancé comme ./app.ts fait :",
    "options": [
      "Exécute le fichier directement avec Bun (en transpilant le TS à la volée)",
      "Échoue toujours, car les shebangs doivent être node",
      "Exige un chmod +x que Bun oublie automatiquement",
      "S'exécute via V8 via un shim env"
    ],
    "correctIndex": 0,
    "explanation": "env localise bun sur le PATH ; Bun exécute ensuite l'entrypoint TS.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Un handler renvoie Bun.file('./index.html') pour '/' — le navigateur voit comme content-type :",
    "options": [
      "application/javascript",
      "application/octet-stream",
      "text/html (déduit de .html)",
      "Cela renvoie 404, car les fichiers exigent un helper sendFile"
    ],
    "correctIndex": 2,
    "explanation": "BunFile.type, déduit de l'extension, pilote le content-type de la Response.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Analyse de la query string : new URL(req.url).searchParams.get('q') pour /s?q=bun renvoie :",
    "options": [
      "'?q=bun'",
      "'bun'",
      "undefined, car Bun supprime les query strings",
      "Un objet {q:'bun'} directement"
    ],
    "correctIndex": 1,
    "explanation": "L'API URL standard est disponible sur les requêtes Bun.serve.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "test.todo('later', () => {...}) dans bun test est rapporté comme :",
    "options": [
      "Un échec tant qu'il n'est pas implémenté",
      "Réussi silencieusement, comme s'il était asserté",
      "Éliminé entièrement avant la découverte",
      "Todo/ignoré — non exécuté comme une assertion dure réussie par défaut"
    ],
    "correctIndex": 3,
    "explanation": "test.todo marque des tests planifiés sans exécuter leur callback comme une exigence.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "const stmt = db.query('SELECT * FROM t WHERE id=?'); stmt.get(1); stmt.get(2); — quel est l'avantage de la réutilisation ?",
    "options": [
      "Préparé une fois, exécuté deux fois avec des valeurs liées différentes (réutilisation du plan, sûr face aux injections)",
      "Chaque get réanalyse le SQL depuis zéro de façon identique",
      "La réutilisation est impossible ; query() expire automatiquement",
      "Les valeurs sont mémorisées de l'appel get précédent si elles sont omises"
    ],
    "correctIndex": 0,
    "explanation": "db.query met en cache l'instruction préparée pour des exécutions paramétrées répétées.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "bun --env-file=.env.staging run app.ts avec .env.staging SECRET=s1 et SECRET absent du shell => process.env.SECRET :",
    "options": [
      "undefined ; --env-file n'affecte que le bundling",
      "Cela lève une erreur, car .env et --env-file entrent fatalement en conflit",
      "s1 — le fichier env explicite est chargé",
      "s1 uniquement dans les builds de production"
    ],
    "correctIndex": 2,
    "explanation": "--env-file ajoute ce fichier à l'ensemble des fichiers env chargés automatiquement pour l'exécution.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "import type { User } from './types.ts' dans du code Bun — effet à l'exécution ?",
    "options": [
      "Il importe une classe runtime User",
      "Aucun : les imports type-only sont effacés, le module n'a pas besoin d'exports runtime pour User",
      "Il charge toujours types.ts pour ses effets de bord",
      "Cela échoue, sauf si types.ts exporte une valeur User"
    ],
    "correctIndex": 1,
    "explanation": "import type est entièrement éliminé pendant la transpilation.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Le transpiler avec le loader 'jsx' transforme <div>hi</div> en :",
    "options": [
      "Une chaîne HTML écrite automatiquement dans ./out",
      "Une définition de classe de composant React",
      "Rien ; JSX exige React DOM monté",
      "Des appels JSX à l'exécution (par exemple jsx()/_jsx()) produisant une valeur JS, selon le JSX runtime configuré"
    ],
    "correctIndex": 3,
    "explanation": "La gestion JSX du bundler/transpiler émet des appels de création d'éléments selon les réglages du runtime automatic/classic.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "define {'process.env.NODE_ENV':'\"production\"'} + minify — les branches if(false) sur NODE_ENV sont généralement :",
    "options": [
      "Éliminées comme code mort du bundle (branche connue comme fausse au moment du build)",
      "Conservées telles quelles, toujours",
      "Converties en if à l'exécution sur Bun.env",
      "Cause d'un échec de build"
    ],
    "correctIndex": 0,
    "explanation": "L'inlining de define + minify permet la suppression du code mort pour les branches d'environnement.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "À quoi sert bunfig.toml ?",
    "options": [
      "Remplacer package.json pour les dépendances uniquement",
      "Un format de lockfile",
      "Le fichier de configuration de projet de Bun (valeurs par défaut install/test/run telles que preload, registry, timeouts) lu automatiquement depuis la racine du projet",
      "Des tables de routage serveur pour Bun.serve"
    ],
    "correctIndex": 2,
    "explanation": "bunfig.toml centralise les réglages CLI/outils de Bun qui seraient sinon des flags/variables d'environnement à de nombreux endroits.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Quel global Bun aide à lancer des commandes shell comme un template tag ?",
    "options": [
      "L'API chaîne Bun.exec() uniquement",
      "Bun.$ (le tag template du shell)",
      "Bun.runShell",
      "process.$"
    ],
    "correctIndex": 1,
    "explanation": "Le style $`...` de Bun.$`cmd` offre un shell fluide (cwd/env/quiet/nothrow/text/json) au-dessus de la machinerie Bun.spawn.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "À quoi sert Bun.file().stream() ?",
    "options": [
      "Compresser le fichier sur le disque",
      "Surveiller le fichier pour détecter des changements",
      "Réécrire le fichier avec des appels .stream()",
      "Diffuser le contenu du fichier en morceaux (ReadableStream) au lieu de charger tout le fichier"
    ],
    "correctIndex": 3,
    "explanation": "Les lectures en streaming conviennent aux gros fichiers/journaux sans tout mettre en tampon mémoire.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Pour quoi Bun.hash est-il optimisé par rapport aux hash cryptographiques ?",
    "options": [
      "La vitesse pour des usages non liés à la sécurité comme les hash maps, les clés de cache et les checksums où le risque de collision est géré",
      "Le stockage de mots de passe remplaçant bcrypt",
      "La signature sécurisée de JWT par défaut",
      "La génération de tokens aléatoires"
    ],
    "correctIndex": 0,
    "explanation": "Les hash rapides non cryptographiques échangent la résistance aux collisions contre la vitesse et ne doivent pas protéger les mots de passe/tokens.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Quelle API Bun analyse/crée les URLs et les UUID de façon compatible avec les standards ?",
    "options": [
      "Seule une fonction non standard Bun.uuid() existe",
      "Bun n'a aucune prise en charge des UUID",
      "Les API web standard (URL, crypto.randomUUID()) sont prises en charge aux côtés des utilitaires Bun",
      "URL est uniquement pour navigateur et absent dans Bun"
    ],
    "correctIndex": 2,
    "explanation": "Bun implémente les standards web modernes (URL, crypto.randomUUID, fetch, streams) afin que le code standard s'exécute.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Qu'ajoute `bunx tsc --noEmit` que `bun run` n'ajoute pas ?",
    "options": [
      "Un bundling vers dist/",
      "Une vraie vérification de types sur tout le projet avec votre tsconfig, qui échoue sur les erreurs de types",
      "Une transpilation du JSX différente",
      "Une installation permanente de TypeScript comme dépendance"
    ],
    "correctIndex": 1,
    "explanation": "Lancez tsc (via bunx ou une devDependency) pour vérifier ; bun run supprime uniquement les types.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Pourquoi Bun peut-il exécuter du .tsx alors qu'un navigateur ne peut pas le consommer directement ?",
    "options": [
      "Les navigateurs bloquent les extensions .tsx par une loi MIME",
      "La syntaxe TypeScript est un script HTML valide",
      "Bun réécrit automatiquement les fichiers .tsx servis côté serveur pour les navigateurs",
      "Les navigateurs exécutent du JS plain ; les types TS/JSX doivent d'abord être transpilés par le runtime/bundler de Bun"
    ],
    "correctIndex": 3,
    "explanation": "Les serveurs de dev/bundlers transpilent le TSX en JS avant même que le navigateur ne le voie.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "L'objet renvoyé par Bun.Transpiler transformSync a la forme :",
    "options": [
      "{ code, map? } — chaîne source transpilée (et sourcemap optionnelle selon les options)",
      "{ path, size } comme un stat de fichier",
      "Juste une chaîne, jamais un objet",
      "Une Promise<code> toujours"
    ],
    "correctIndex": 0,
    "explanation": "transformSync est synchrone et renvoie code (plus map lorsque demandé).",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Pourquoi Bun n'a-t-il pas besoin de @swc/core ou ts-node dans un projet CLI TS typique ?",
    "options": [
      "Les fichiers TS sont exécutés nativement par le moteur du navigateur",
      "Bun télécharge SWC en interne à la première exécution",
      "La transpilation de TS/JSX est intégrée au loader du runtime",
      "TypeScript est compilé à l'avance lors de l'installation"
    ],
    "correctIndex": 2,
    "explanation": "La transpilation intégrée remplace l'outillage séparé loader/register pour exécuter du TS.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Quand Bun.build est-il préférable à simplement exécuter le source avec bun run ?",
    "options": [
      "Jamais ; le bundling est obsolète dans Bun",
      "Pour les bundles navigateur, le splitting/la minification, les externals, les plugins, ou la livraison d'un seul artefact sans loaders TS",
      "Uniquement pour les projets Node.js",
      "Le bundling vérifie automatiquement les types, donc tsc peut être abandonné"
    ],
    "correctIndex": 1,
    "explanation": "Exécuter le source est pratique en dev ; bundler façonne les artefacts de production et les cibles.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Que signifie entrypoints dans Bun.build ?",
    "options": [
      "Les entrypoints de routes HTTP pour Bun.serve",
      "Uniquement les entrypoints bin de npm",
      "Les fonctions d'entrée appelées pour chaque test",
      "Les fichiers d'entrée d'où part le bundling ; un bundle (ou ensemble de bundles) est produit par entrypoint"
    ],
    "correctIndex": 3,
    "explanation": "Les entrypoints amorcent le parcours du graphe de modules pour le bundler.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Que deviennent les imports CSS dans un bundle Bun par défaut ?",
    "options": [
      "Le CSS est bundlé/extrait dans la sortie .css dans outdir (avec des loaders pour les assets)",
      "Les imports CSS lèvent une erreur avec la cible browser",
      "Le CSS est uniquement inliné comme chaînes JS",
      "Le CSS doit être importé via Bun.file à l'exécution"
    ],
    "correctIndex": 0,
    "explanation": "Le bundler de Bun traite le CSS aux côtés du JS pour les cibles web.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "À quoi sert le handler onResolve d'un plugin Bun ?",
    "options": [
      "Gérer les requêtes HTTP",
      "Résoudre le DNS pour fetch()",
      "Personnaliser/intercepter la résolution des spécificateurs de modules (renvoyer des décisions path/namespace/external)",
      "Signer les packages pendant bun install"
    ],
    "correctIndex": 2,
    "explanation": "onResolve décide où pointe un import avant qu'onLoad fournisse le contenu.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Qu'est-ce qui diffère entre Bun.serve et node:http createServer ?",
    "options": [
      "Bun.serve est uniquement un serveur de fichiers statiques",
      "Des handlers de style Fetch (Request en entrée, Response en sortie) au lieu d'émetteurs d'événements req/res",
      "node:http est indisponible dans Bun",
      "Les handlers Bun.serve reçoivent des triplets middleware (req,res,next)"
    ],
    "correctIndex": 1,
    "explanation": "Bun.serve parle Fetch API ; les serveurs node:http fonctionnent aussi dans Bun pour la compatibilité/les piles middleware.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Que renvoie server.requestIP(req) dans Bun.serve ?",
    "options": [
      "L'objet analysé de l'en-tête de clé API",
      "Toujours une chaîne de nom d'hôte DNS",
      "undefined dans Bun (Node utilise req.socket.remoteAddress)",
      "L'adresse du socket client {address, port} ou null pour les requêtes fermées/unix-socket"
    ],
    "correctIndex": 3,
    "explanation": "Utilisez requestIP pour la journalisation/la limitation de débit par IP client sans fouiller dans les sockets.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Qu'est-ce que pendingRequests sur un serveur Bun.serve ?",
    "options": [
      "Le nombre de requêtes HTTP en cours de traitement actuellement",
      "Les requêtes en attente d'un thread worker",
      "Le total des requêtes depuis le démarrage",
      "Uniquement les WebSockets en attente d'upgrade"
    ],
    "correctIndex": 0,
    "explanation": "pendingRequests (et pendingWebSockets) exposent des métriques de charge en direct pour les endpoints de santé.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "En quoi les routes statiques dans routes de Bun.serve diffèrent-elles des handlers ?",
    "options": [
      "Les routes statiques exigent toujours des fonctions fetch(req)",
      "Les chaînes sont interprétées automatiquement comme des chemins de fichiers",
      "Des réponses/fichiers statiques (Response, BunFile, string) sont appariés sans exécuter une fonction par requête",
      "Statique signifie mis en cache pour toujours par Bun"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs des routes peuvent être des Response/BunFile/imports HTML préconstruits pour un coût de fonction nul par requête.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Que doit renvoyer un handler fetch lorsqu'il veut que Bun serve un import de fichier HTML en mode build ?",
    "options": [
      "Une chaîne HTML fs.readFileSync enveloppée manuellement est requise",
      "La valeur du bundle HTML importé depuis les routes/fetch de Bun.serve, résolue par la gestion d'import HTML de Bun",
      "Une redirection vers un serveur statique",
      "Rien ; les imports HTML ne s'exécutent que côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les imports HTML relient les assets du bundler aux routes Bun.serve pour les applications fullstack.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Quelle est la considération par défaut sur la taille maximale des charges utiles WebSocket dans les handlers Bun ?",
    "options": [
      "Les charges utiles sont illimitées par conception, sans option",
      "Les messages sont plafonnés à 1KB toujours",
      "Les messages binaires ne peuvent pas dépasser des limites de taille texte différentes, non documentées",
      "Les handlers peuvent définir maxPayloadLength ; les grosses trames au-delà des limites/de la contre-pression sont un garde-fou documenté à configurer"
    ],
    "correctIndex": 3,
    "explanation": "Bun expose maxPayloadLength/les réglages de contre-pression ; ne supposez pas des tailles de messages illimitées en production.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "À quoi se rapporte le handler drain WebSocket ?",
    "options": [
      "Le contrôle de flux : appelé lorsqu'un socket précédemment sous contre-pression peut de nouveau accepter plus d'envois",
      "La fermeture des sockets inactifs",
      "Le vidage des listes d'abonnés lors de l'arrêt",
      "Uniquement le vidage des réponses HTTP"
    ],
    "correctIndex": 0,
    "explanation": "La contre-pression d'envoi (ws.send renvoie un statut) est soulagée via les callbacks drain dans les diffusions à contrôle de flux.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Quand node:fs est-il préférable à Bun.file/Bun.write dans du code Bun ?",
    "options": [
      "Jamais ; fs lève une erreur dans Bun",
      "Bun.file ne peut pas lire les fichiers texte",
      "Pour des API que BunFile n'a pas (watchers, opérations fd détaillées) ou du code partagé ciblant Node/les internes de bibliothèques",
      "Uniquement dans les cibles browser du bundler"
    ],
    "correctIndex": 2,
    "explanation": "Mélangez librement : API Bun pour le code applicatif, node:fs là où sa surface (watch, streams, chmod...) est nécessaire ou que le code est isomorphe.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Qu'obtient-on en passant un BunFile à fetch() comme corps ?",
    "options": [
      "Il est d'abord lu dans une chaîne JS dans le code utilisateur",
      "Il téléverse/diffuse le fichier comme corps de la requête avec son type MIME",
      "Il l'attache automatiquement comme champ multipart (ce qu'il ne fait pas)",
      "Cela échoue ; les corps fetch n'acceptent que des chaînes"
    ],
    "correctIndex": 1,
    "explanation": "Les corps Blob/BunFile se diffusent efficacement dans fetch.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Bun.write(here, response) où response est une Response fetch — usages ?",
    "options": [
      "Écrit uniquement les en-têtes de la réponse comme texte",
      "Lève une erreur ; Response n'est pas une source valide",
      "Stocke l'objet Response sérialisé en JSON",
      "Écrit les octets du corps de la réponse vers here (courant pour les téléchargements/caches), en résolvant le nombre d'octets écrits"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write accepte des sources Response, ce qui rend le téléchargement-vers-disque une opération en une ligne.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Qu'implique l'ouverture de bun:sqlite avec ':memory:' pour plusieurs instances Database ?",
    "options": [
      "Chaque instance obtient sa propre base en mémoire séparée",
      "Toutes les instances partagent une seule base mémoire globale",
      "Elles partagent les données via des fichiers dans /tmp automatiquement",
      "La deuxième instance lève une erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les bases en mémoire sont par connexion ; les fixtures partagées exigent un fichier temporaire ou une seule connexion.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Que donne stmt.values() par rapport à .all() ?",
    "options": [
      "Des valeurs avec les placeholders SQL remplacés",
      "Uniquement la première colonne",
      "Des tableaux bruts de valeurs de colonnes par ligne au lieu d'objets indexés par nom de colonne",
      "Une Promise de lignes"
    ],
    "correctIndex": 2,
    "explanation": "values() est la forme tuple à moindre surcoût ; all() mappe les lignes vers des objets.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Les colonnes BLOB dans bun:sqlite reviennent comme quel type JS ?",
    "options": [
      "Des chaînes Base64 automatiquement",
      "Des valeurs Uint8Array (typed array) que vous pouvez transmettre à Response/Bun.write",
      "Toujours un ArrayBuffer (pas des vues)",
      "Uniquement un Buffer Node"
    ],
    "correctIndex": 1,
    "explanation": "Les données binaires remontent comme Uint8Array ; convertissez explicitement si vous avez besoin de base64/ArrayBuffer.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Quels fichiers env se chargent lorsque NODE_ENV=test (par exemple dans le contexte bun test) ?",
    "options": [
      "Uniquement .env.test, les fichiers génériques sont entièrement ignorés",
      "Aucun fichier env ne se charge pendant les tests, par conception",
      ".env.production se charge à la place",
      ".env, .env.local et .env.test figurent dans l'ensemble chargé selon les règles de chargement basées sur NODE_ENV de Bun"
    ],
    "correctIndex": 3,
    "explanation": "Le chargement est en couches selon NODE_ENV, avec .env.local toujours inclus selon la doc ; les surcharges spécifiques aux tests gagnent.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Quel comportement équivalent à dotenv Bun intègre-t-il que Node n'a pas par défaut (avant node --env-file) ?",
    "options": [
      "Le chargement automatique de .env avec bun run sans importer un package dotenv ni appeler config()",
      "Node n'a aucune variable d'environnement",
      "Bun invente process.env (Node ne l'a pas)",
      "Bun ne charge .env qu'en production"
    ],
    "correctIndex": 0,
    "explanation": "Bun charge automatiquement les fichiers .env en couches, une commodité de migration que les utilisateurs Node remplacent par dotenv/--env-file.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Quels fichiers `bun install` consulte-t-il pour les versions exactes outre package.json ?",
    "options": [
      "Uniquement les dernières métadonnées du registry",
      "Les fichiers .env pour les versions",
      "Le lockfile (bun.lock/bun.lockb legacy) lorsqu'il est présent",
      "node_modules/.package-lock.json"
    ],
    "correctIndex": 2,
    "explanation": "Les lockfiles épinglent l'arbre résolu afin que les installations se reproduisent entre machines/CI.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "bun add <git-url-or-github-spec> installe quel type de dépendance ?",
    "options": [
      "Un package npm portant ce nom littéral depuis le registry",
      "Une dépendance git/GitHub résolue vers un commit et enregistrée dans package.json/le lockfile",
      "Rien ; les specs git sont rejetées par Bun",
      "Uniquement un binaire global"
    ],
    "correctIndex": 1,
    "explanation": "Bun prend en charge les specs registry, version/tag, file:, link: et de style git comme npm.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Contre quoi `bun install --ignore-scripts` protège-t-il ?",
    "options": [
      "Les mises à jour du lockfile",
      "Les erreurs de types dans votre code",
      "L'empoisonnement du cache en ignorant les tarballs",
      "Les scripts de cycle de vie (preinstall/install/postinstall) des dépendances ne s'exécutent pas pendant l'installation"
    ],
    "correctIndex": 3,
    "explanation": "Ignorer les scripts est utile pour des installations hermétiques/en bac à sable d'arbres non fiables.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Comment bun test gère-t-il le rapport --coverage ?",
    "options": [
      "bun test --coverage émet un rapport de couverture texte (et éventuellement lcov) ; c'est une instrumentation du runtime, pas tsc",
      "La couverture exige toujours Istanbul séparément",
      "La couverture ne fonctionne qu'en mode watch",
      "--coverage vérifie les types des fichiers"
    ],
    "correctIndex": 0,
    "explanation": "--coverage intégré rapporte la couverture lignes/fonctions avec des reporters comme text/lcov.",
    "docUrl": "https://bun.sh/docs/test",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Que fait le regroupement en blocs describe dans bun:test ?",
    "options": [
      "Exécute automatiquement les tests du bloc en parallèle",
      "Ignore les tests lorsque le nom de la suite correspond à un filtre",
      "Organise les tests sous une suite nommée, en délimitant les hooks (beforeEach etc.) aux tests imbriqués",
      "Crée un processus séparé par describe"
    ],
    "correctIndex": 2,
    "explanation": "describe est organisationnel/de portée, pas un isolement ou un parallélisme en soi.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "À quoi sert mock.module dans bun:test ?",
    "options": [
      "Mocker uniquement les réponses HTTP",
      "Remplacer les exports d'un module pour le code chargé ensuite dans les tests (mocking de module)",
      "Créer des bases de données factices",
      "Supprimer node_modules pendant les tests"
    ],
    "correctIndex": 1,
    "explanation": "mock.module intercepte la résolution de modules dans le processus de test pour stubber les dépendances.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "À quoi aide toArrayBuffer(ptr, offset, byteLength) dans bun:ffi ?",
    "options": [
      "Convertir automatiquement des chaînes JS en chaînes C",
      "Allouer des bibliothèques partagées",
      "Enregistrer des callbacks",
      "Créer une vue ArrayBuffer JS sur la mémoire native à un pointeur/offset afin que JS puisse lire/écrire des octets"
    ],
    "correctIndex": 3,
    "explanation": "L'accès manuel à la mémoire est possible, mais les signatures typées sont préférables pour les appels ordinaires.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Les appels bun:ffi traversent-ils automatiquement une frontière de thread/async ?",
    "options": [
      "Non — les appels sont synchrones sur le thread appelant ; de longs appels natifs le bloquent",
      "Chaque appel lance automatiquement un worker",
      "Les appels FFI sont mis en file sur la boucle d'événements",
      "Ils exigent un parent Worker"
    ],
    "correctIndex": 0,
    "explanation": "Les appels natifs s'exécutent en ligne ; gardez-les courts ou déportez le travail/thread avec prudence.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Comment Bun gère-t-il le `require()` d'un module ES dans des codebases mixtes ?",
    "options": [
      "Le require ESM lève toujours ERR_REQUIRE_ESM dans Bun",
      "Seul l'ESM .js sous type:module fonctionne, rien d'autre",
      "L'interopérabilité entre require CommonJS et import ESM fonctionne largement, y compris exiger de nombreux packages ESM depuis du CJS et vice versa",
      "Bun force la conversion de tous les fichiers en TS"
    ],
    "correctIndex": 2,
    "explanation": "Le loader de Bun est permissif entre systèmes de modules par rapport aux restrictions historiques de Node — testez les cas critiques.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Que suggère l'introspection de type process.report / process.cpuUsage ?",
    "options": [
      "L'objet process est absent dans Bun",
      "Une grande partie du global process est implémentée pour la compatibilité observabilité/outillage, avec certains champs partiels",
      "Seul process.env existe",
      "Toutes les API process sont des clones exacts de Node"
    ],
    "correctIndex": 1,
    "explanation": "process est largement compatible ; les champs/méthodes exotiques peuvent différer — vérifiez les usages critiques pour les bibliothèques.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Utiliser node:http createServer sous Bun — quelles attentes en performance ?",
    "options": [
      "node:http est plus rapide que Bun.serve sur Bun",
      "Les deux sont des implémentations identiques",
      "node:http lève une erreur sous Bun par défaut",
      "Ça fonctionne via la couche de compatibilité ; les handlers fetch de Bun.serve sont le chemin natif rapide"
    ],
    "correctIndex": 3,
    "explanation": "Les chemins de compatibilité s'exécutent, mais Bun.serve natif est optimisé pour le runtime Bun.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Migration d'une suite de tests Jest vers bun:test — principal levier de compatibilité ?",
    "options": [
      "bun:test reflète les API test/expect/mock et les globals de Jest, donc de nombreuses suites s'exécutent avec des changements d'import/des éditions minimes",
      "Réécrire chaque assertion vers des portes d'API spécifiques à Bun",
      "Jest ne peut pas être remplacé ; exécutez les deux pour toujours",
      "Bun test invoque Jest en interne"
    ],
    "correctIndex": 0,
    "explanation": "La surface d'API compatible Jest (plus des possibilités de style node:test dans les configurations récentes) facilite la migration ; les lacunes snapshot/mock peuvent exiger de l'attention.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Migration de l'étape de build Webpack/esbuild avec Bun — équivalent ?",
    "options": [
      "La config Webpack est lue nativement par Bun.build sans changement",
      "Bun ne peut pas bundler des applications navigateur",
      "Remplacez par bun build / Bun.build, en conservant les plugins via l'API plugin de Bun au besoin",
      "Utilisez tsc pour bundler du code navigateur"
    ],
    "correctIndex": 2,
    "explanation": "Bun.build couvre entrypoints/cibles/minify/splitting/plugins, bien que les loaders spécifiques à webpack exigent des équivalents.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Le remplacement de nodemon dans les workflows de dev Bun est :",
    "options": [
      "Rien ; une boucle de redémarrages manuels",
      "bun --watch run <entry/script> (surveillance/réexécution de fichiers intégrée)",
      "Bun.serve --hot pour chaque script CLI",
      "nodemon est toujours requis pour le TS"
    ],
    "correctIndex": 1,
    "explanation": "Le mode watch est intégré aux commandes run/test/build.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Pour le déploiement d'une petite API HTTP, quelle est l'histoire du déploiement en binaire unique de Bun ?",
    "options": [
      "Vous devez toujours livrer node_modules + le binaire Bun séparément",
      "Le binaire unique ne fonctionne que sur macOS",
      "Les binaires compilés interprètent le source au démarrage depuis le disque",
      "bun build --compile produit un seul exécutable (avec runtime embarqué) exécutable sans installer Bun/Node sur la cible"
    ],
    "correctIndex": 3,
    "explanation": "--compile est la simplification de déploiement phare pour les exécutables CLI/API.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Les installations CI reproductibles dans GitHub Actions avec Bun utilisent généralement quelles actions/commandes ?",
    "options": [
      "oven-sh/setup-bun pour installer Bun, puis bun install --frozen-lockfile, puis les étapes bun test/run build",
      "actions/setup-node avec npm ci est obligatoire pour les projets Bun",
      "Bun s'installe uniquement via un package npm",
      "La CI ne peut pas utiliser de lockfiles avec Bun"
    ],
    "correctIndex": 0,
    "explanation": "setup-bun + installation frozen est le motif de pipeline standard.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Pour des déploiements gracieux derrière un load balancer, le comportement par défaut de server.stop() de Bun.serve est :",
    "options": [
      "Détruire immédiatement tous les sockets, toujours",
      "Attendre indéfiniment que les WebSockets se ferment d'eux-mêmes",
      "Arrêter d'accepter de nouvelles connexions, fermer le keep-alive inactif, laisser les requêtes en cours se terminer (pas de mise à mort instantanée)",
      "Exige un SIGKILL du processus pour prendre effet"
    ],
    "correctIndex": 2,
    "explanation": "Les sémantiques d'arrêt gracieux comptent pour les déploiements continus sans interruption ; une variante forcée existe.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "deployment",
      "http-server"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Quels sont les trois choix stdio pour les flux de Bun.spawn ?",
    "options": [
      "Seul 'pipe' est jamais autorisé",
      "'pipe', 'inherit' et 'ignore' par fd stdout/stderr/stdin",
      "Les enums 'file', 'socket', 'stream'",
      "stdio ne peut pas être configuré"
    ],
    "correctIndex": 1,
    "explanation": "Configurez comment les stdio de l'enfant se connectent : capturer (pipe), partager le terminal (inherit), ou jeter (ignore).",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "À quoi sert un Worker dans Bun par rapport à async/await dans le thread principal ?",
    "options": [
      "Remplacer les promesses pour les appels réseau",
      "Exécuter un second serveur HTTP par worker (obligatoire)",
      "Les Workers partagent le tas JS avec le thread principal",
      "Le travail CPU-bound/long hors du thread principal ; async gère l'attente d'E/S sans thread"
    ],
    "correctIndex": 3,
    "explanation": "Les threads parallélisent le travail CPU ; l'async de la boucle d'événements suffit pour les tâches liées aux E/S.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Le motif glob 'src/*.{ts,tsx}' illustre :",
    "options": [
      "L'expansion d'accolades appariant l'une ou l'autre extension dans un seul motif",
      "Des groupes de capture regex enregistrés dans params",
      "Uniquement les fichiers .ts, car la virgule signifie une erreur d'alternation",
      "L'expansion shell par le système d'exploitation avant que Bun ne le voie"
    ],
    "correctIndex": 0,
    "explanation": "Bun.Glob prend en charge *, **, ? et l'alternance par accolades comme les motifs de style micromatch.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Bun résout les imports relatifs sans extension comme './util' en essayant :",
    "options": [
      "D'échouer ; les extensions sont obligatoires dans Bun",
      "Uniquement les fichiers .js",
      "Les extensions connues (.ts/.tsx/.js/.jsx/.json etc.) et les fichiers index de répertoire, comme Node/les bundlers",
      "D'abord la racine du système de fichiers"
    ],
    "correctIndex": 2,
    "explanation": "Les imports sans extension fonctionnent avec le résolveur de Bun qui sonde les extensions/fichiers index pris en charge.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Que fait Bun.gc(force?) ?",
    "options": [
      "Libérer immédiatement un objet précis comme le free() en C",
      "Demander un ramasse-miettes du tas JavaScript (en forçant éventuellement une collecte) — une indication au moteur, pas un free() manuel",
      "Compacter node_modules",
      "Redémarrer le runtime Bun dans le processus"
    ],
    "correctIndex": 1,
    "explanation": "Bun.gc demande à JavaScriptCore de collecter ; il n'y a pas de libération mémoire manuelle déterministe depuis JS.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Que s'affiche ? console.log(Bun.main.endsWith('app.ts')) lorsque le fichier d'entrée est app.ts",
    "options": [
      "false — Bun.main est une fonction",
      "Ça lève une erreur, car Bun.main est undefined dans les modules",
      "false — main vaut toujours 'index.js'",
      "true — Bun.main est le chemin de l'entrypoint"
    ],
    "correctIndex": 3,
    "explanation": "Bun.main se résout en le chemin du fichier du module principal.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "const { file } = Bun; await file('x.txt').text() — pourquoi la déstructuration fonctionne/conserve le comportement ?",
    "options": [
      "Les API Bun sont conçues pour fonctionner sans liaison depuis l'objet namespace Bun",
      "La déstructuration lève une erreur ; Bun.* doit être appelé de façon qualifiée",
      "Elle lie this à globalThis, ce qui casse file()",
      "Fonctionne uniquement en mode strict"
    ],
    "correctIndex": 0,
    "explanation": "Les fonctions du namespace Bun ne dépendent pas d'un this dynamique, donc la déstructuration est sûre ici.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Fichier : export const f = (n:number) => n+1; console.log(f(1)) sous bun run affiche :",
    "options": [
      "'number1' (les types fuient dans la sortie)",
      "Erreur de compilation TS7006 implicit any (si tsc strict)",
      "2",
      "undefined, car l'effacement des paramètres des fonctions fléchées casse les appels"
    ],
    "correctIndex": 2,
    "explanation": "Les types se suppriment proprement ; le JS à l'exécution calcule 2.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "enum Animal { Dog } dans un fichier .ts sous Bun — résultat à l'exécution ?",
    "options": [
      "Les enums sont effacés, laissant Animal toujours undefined",
      "Le transpiler de Bun gère les enums TS en émettant l'objet runtime (les enums ne sont pas une syntaxe purement de type)",
      "Bun rejette les enums ; utilisez uniquement des chaînes union",
      "Les enums deviennent des classes"
    ],
    "correctIndex": 1,
    "explanation": "Contrairement aux interfaces, les enums ont une émission au runtime et Bun prend en charge cette transformation.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "new Bun.Transpiler({loader:'ts'}).transformSync('let x: string = `a`;').code contient :",
    "options": [
      "let x: string = `a`; inchangé",
      "var x = 'a'; toujours rétrogradé en ES5",
      "Lève une erreur, car les templates exigent le loader js",
      "let x = `a`; (annotation disparue, template intact)"
    ],
    "correctIndex": 3,
    "explanation": "Seule l'annotation de type est supprimée.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Bun.build({entrypoints:['./in.ts'], outdir:'./out', target:'node'}) — la sortie d'entrée commence-t-elle par un pragma ?",
    "options": [
      "Pas de pragma // @bun (celui-ci marque la cible bun) ; la cible node privilégie les conditions d'export node",
      "Toujours // @bun, quelle que soit la cible",
      "Un pragma // @deno",
      "Le pragma est un shebang #!/usr/bin/env node inséré automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "Les sorties à cible bun portent // @bun afin que le runtime saute la retranspilation ; les cibles node/navigateur diffèrent.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "external:['*'] avec import _ from 'lodash' — bundle de sortie :",
    "options": [
      "Bundle uniquement lodash",
      "Échoue le build, car * est invalide",
      "Conserve import _ from 'lodash' comme externe à l'exécution au lieu de bundler lodash",
      "Remplace lodash par un stub"
    ],
    "correctIndex": 2,
    "explanation": "L'external wildcard rend (presque) tous les imports de packages résolus à l'exécution.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "minify:{identifiers:true, whitespace:false, syntax:false} minifie uniquement :",
    "options": [
      "Tout (comme minify:true)",
      "Les noms d'identifiants (renommage des locaux), en préservant les choix d'espaces/syntaxe",
      "Rien ; un objet granulaire désactive minify",
      "Uniquement les espaces"
    ],
    "correctIndex": 1,
    "explanation": "Les options granulaires de minify activent chaque transformation indépendamment.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "import txt from './note.txt'; console.log(txt) dans un bundle Bun, note.txt='hello' affiche la valeur bundlée :",
    "options": [
      "Un objet BunFile à l'exécution dans un bundle navigateur",
      "undefined",
      "Le chemin './note.txt'",
      "hello (le loader texte inline le contenu du fichier comme chaîne)"
    ],
    "correctIndex": 3,
    "explanation": "Le loader texte par défaut inline le contenu .txt.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "splitting:true, entry-a et entry-b importent tous deux shared.ts — la sortie inclut :",
    "options": [
      "entry-a, entry-b, plus un fichier chunk partagé contenant le code partagé",
      "shared.ts dupliqué tel quel dans les deux entries",
      "Aucun chunk ; splitting ne divise que le CSS",
      "Une erreur, car splitting exige du HTML"
    ],
    "correctIndex": 0,
    "explanation": "Les modules partagés se factorisent en chunks pour éviter la duplication.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Bun.serve({fetch(req){ return new Response(Bun.file('./missing.txt')); }}) pour / — le client reçoit :",
    "options": [
      "200 avec un corps vide, toujours",
      "La chaîne de chemin littérale './missing.txt' comme corps",
      "Une réponse 404/de type erreur lorsque Bun essaie d'envoyer le fichier manquant (BunFile sur un chemin manquant échoue au moment de l'envoi)",
      "Un crash du serveur au démarrage à cause du fichier manquant à la création du serveur"
    ],
    "correctIndex": 2,
    "explanation": "BunFile est paresseux ; les erreurs de fichier manquant remontent lorsque la réponse est produite.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "routes {'/': new Response('home')} plus un fetch de secours — GET /other atteint :",
    "options": [
      "'home' de nouveau",
      "Le handler fetch de secours (les routes sont vérifiées d'abord, les non appariées retombent ensuite)",
      "Des 404 automatiques lancées",
      "Bun.serve refuse de démarrer sans une route catch-all"
    ],
    "correctIndex": 1,
    "explanation": "Les routes exactes/statiques correspondent d'abord ; les requêtes restantes vont à fetch.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "routes {'/api/*': Response.json({message:'Not found'},{status:404})} GET /api/nope renvoie :",
    "options": [
      "200 texte 'Not found'",
      "req.params['*'] du handler doit être lu, sinon cela fait erreur",
      "Cela ne correspond qu'à /api/ lui-même",
      "404 JSON {\"message\":\"Not found\"}"
    ],
    "correctIndex": 3,
    "explanation": "La route wildcard est un repli JSON tout prêt (correspondance du motif sur le sous-arbre /api/).",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Carte de méthodes {'/items':{GET:()=>new Response('list'), POST:async req=>Response.json(await req.json(),{status:201})}} POST /items {\"a\":1} =>",
    "options": [
      "201 JSON {\"a\":1}",
      "405, car un objet handler POST n'est pas pris en charge",
      "200 texte 'list' pour toutes les méthodes",
      "req.json() renvoie une chaîne, renvoyée comme texte"
    ],
    "correctIndex": 0,
    "explanation": "Les handlers par méthode se répartissent sur la méthode de la requête ; la branche POST s'exécute.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Un client new WebSocket('ws://localhost:3000/chat') contre un socket Bun.serve upgradé qui fait écho dans message(ws,msg){ws.send(msg)} — l'envoi de 'ping' donne :",
    "options": [
      "Le serveur doit utiliser server.publish pour répondre à l'expéditeur",
      "Le client ne reçoit que s'il s'est abonné à un topic",
      "Le client reçoit 'ping' en retour du socket serveur",
      "L'écho exige ws.publish('ping-topic', msg)"
    ],
    "correctIndex": 2,
    "explanation": "ws.send répond directement à cette connexion.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "ws.send(new Uint8Array([1,2,3])) depuis le serveur — le onmessage du client reçoit :",
    "options": [
      "Le texte '[1,2,3]'",
      "Des données binaires (Blob/ArrayBuffer selon l'API client) avec les octets 1,2,3",
      "Une chaîne JSON automatiquement",
      "Cela lève une erreur ; le binaire exige un appel séparé ws.sendBinary()"
    ],
    "correctIndex": 1,
    "explanation": "Les charges utiles binaires sont de première classe dans l'envoi WebSocket de Bun.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "await Bun.write('copy.bin', await Bun.file('orig.bin').arrayBuffer()) — garanties du résultat ?",
    "options": [
      "Une copie avec un BOM/une nouvelle ligne ajouté(e)",
      "orig.bin supprimé après l'écriture",
      "Lève une erreur, car les sources ArrayBuffer ne sont pas prises en charge",
      "copy.bin identique octet à octet à orig.bin ; résout le nombre d'octets écrits"
    ],
    "correctIndex": 3,
    "explanation": "arrayBuffer + write reproduit exactement le binaire.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "const t = await Response(Bun.file('a.txt')).text() après que Bun.file existe avec 'A' =>",
    "options": [
      "'A'",
      "'a.txt'",
      "L'objet BunFile",
      "Promise<BunFile>"
    ],
    "correctIndex": 0,
    "explanation": "Une Response enveloppant un BunFile expose son contenu via les lecteurs de corps standard.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "db.run('CREATE TABLE t(id INTEGER)') — retour/utilisation ?",
    "options": [
      "Renvoie une instruction préparée exigeant .all()",
      "Lève une erreur, car le DDL exige query()",
      "Exécute le DDL ; Database a des helpers run/exec aussi pour les instructions non-requête",
      "Fonctionne uniquement dans transaction()"
    ],
    "correctIndex": 2,
    "explanation": "db.run/exec exécutent des instructions qui ne renvoient pas de lignes.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "stmt.all() avec un paramètre nommé : db.query('SELECT * FROM t WHERE name=$name').all({$name:'Ada'}) renvoie quoi ?",
    "options": [
      "Lève une erreur, car les paramètres nommés exigent ? uniquement",
      "Renvoie les lignes où name='Ada' en utilisant la liaison par objet nommé",
      "Traite {$name} comme une colonne à insérer",
      "Renvoie l'objet lui-même"
    ],
    "correctIndex": 1,
    "explanation": "Les paramètres nommés se lient depuis un argument objet indexé par $param.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Avec .env.local PORT=4000, .env PORT=3000, PORT absent du shell, bun run charge PORT comme :",
    "options": [
      "3000 — l'ordre de chargement est toujours alphabétique par fichier",
      "Undefined à cause des clés en double",
      "Il concatène '3000,4000'",
      "4000 — .env.local surcharge .env pour la même clé"
    ],
    "correctIndex": 3,
    "explanation": "Les fichiers env plus tardifs/plus spécifiques gagnent dans l'ordre de chargement de Bun (.env.local après .env).",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "process.env.NODE_ENV lorsqu'il est absent et que l'exécution se fait via bun run — valeur par défaut typique de Bun :",
    "options": [
      "'development' est défini pour l'exécution (affectant la sélection de .env.<NODE_ENV>)",
      "undefined, toujours dans Bun",
      "'production' par défaut",
      "Une chaîne vide qui casse la sélection de .env"
    ],
    "correctIndex": 0,
    "explanation": "Bun définit NODE_ENV à development par défaut pour les exécutions lorsqu'il est absent, ce qui pilote quel fichier en couches se charge.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "bun add -g cowsay puis dans un autre shell `cowsay hi` fonctionne car -g :",
    "options": [
      "A copié cowsay dans chaque projet",
      "A ajouté manuellement cowsay au fichier ~/.bashrc",
      "A installé cowsay globalement et lié son bin dans le bin global de Bun sur le PATH",
      "A fait de cowsay une devDependency partout"
    ],
    "correctIndex": 2,
    "explanation": "Les installations globales exposent les binaires sur toute la machine via le répertoire install/bin de Bun.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "bun install dans un dossier sans package.json et sans lockfile :",
    "options": [
      "Télécharge tout l'index du registry npm",
      "Crée un échafaudage package.json/lockfile et n'installe rien (ou avertit) — aucune dépendance déclarée",
      "Échoue fatalement, toujours",
      "Installe react par défaut en démo"
    ],
    "correctIndex": 1,
    "explanation": "Sans manifeste, il n'y a rien à installer ; Bun initialise des fichiers projet minimaux.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "expect([1,2]).toEqual([1,2]) — résultat ?",
    "options": [
      "Échec — des références de tableaux différentes",
      "Échec — toEqual est uniquement pour les objets",
      "Réussit uniquement avec toBe",
      "Réussite — l'égalité profonde compare le contenu des tableaux"
    ],
    "correctIndex": 3,
    "explanation": "toEqual compare récursivement les tableaux/objets structurellement.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "test('async', async () => { expect(await Promise.resolve(3)).toBe(3); }) réussit parce que :",
    "options": [
      "Le callback du test renvoie une promesse que Bun attend avant de juger réussite/échec",
      "Les tests async sont automatiquement ignorés dans Bun",
      "expect dans des fonctions async s'exécute de façon synchrone à l'enregistrement",
      "Bun sonde l'état global jusqu'à ce que 3 apparaisse"
    ],
    "correctIndex": 0,
    "explanation": "Les fonctions de test async sont attendues par le runner.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "const fn = mock(() => 1); fn.mockImplementation(() => 2); console.log(fn()) affiche :",
    "options": [
      "1 — l'implémentation originale est immuable",
      "undefined — les mocks deviennent des stubs après le premier appel",
      "2 — mockImplementation remplace l'implémentation",
      "Lève une erreur dans Bun ; utilisez uniquement jest.fn"
    ],
    "correctIndex": 2,
    "explanation": "Les fonctions mock prennent en charge des changements dynamiques d'implémentation.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "bun test --timeout 20 avec un test qui dort 100ms avant d'asserter =>",
    "options": [
      "Le test réussit, car le timeout est indicatif",
      "Le test échoue par timeout (~20ms) même si l'assertion réussirait plus tard",
      "Toute l'exécution pend jusqu'à la fin du test, puis réussit",
      "Le flag timeout est ignoré dans Bun"
    ],
    "correctIndex": 1,
    "explanation": "Le timeout par test (5000ms par défaut, ici 20) fait échouer les tests qui le dépassent.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "dlopen('./x.so', {}) sans définitions de symboles — lib.symbols contient :",
    "options": [
      "Chaque export automatiquement enveloppé sans typage",
      "Uniquement la fonction 'close'",
      "Lève une erreur, car les signatures sont obligatoires non vides",
      "Aucun symbole appelable (vide) tant que vous ne déclarez pas de signatures dans le deuxième argument"
    ],
    "correctIndex": 3,
    "explanation": "Vous déclarez les signatures FFI que vous comptez appeler ; des définitions vides = aucun symbole.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Une fonction C prend un callback void(*)(int) ; déclarer args:[FFIType.fun(...)]/callback passe une fonction JS que le natif appelle avec :",
    "options": [
      "Des arguments convertis selon les types de signature C déclarés (par exemple un nombre JS pour int)",
      "L'entier pointeur brut, sans jamais de conversion",
      "Un BunFile",
      "Rien ; les callbacks ne peuvent pas recevoir d'arguments"
    ],
    "correctIndex": 0,
    "explanation": "Les signatures de callback typées convertissent les valeurs qui traversent la frontière.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "import { createServer } from 'node:http'; createServer((req,res)=>res.end('ok')).listen(0) sous Bun :",
    "options": [
      "Lève ERR_NOT_IMPLEMENTED pour listen(0)",
      "listen(0) se lie plutôt au port 3000",
      "Fonctionne — server.address().port donne le port éphémère comme Node",
      "Exige un adaptateur express pour s'exécuter"
    ],
    "correctIndex": 2,
    "explanation": "La compatibilité node:http couvre createServer/listen pour le code applicatif.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "const buf = Buffer.from('hi'); buf.toString() sous Bun affiche :",
    "options": [
      "Lève ReferenceError, Buffer is not defined",
      "hi — le global Buffer de Node est implémenté",
      "La forme de débogage '<Buffer hi>'",
      "undefined, car Bun utilise uniquement une surface API Uint8Array"
    ],
    "correctIndex": 1,
    "explanation": "Bun fournit un Buffer compatible avec Node pour le code d'écosystème.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Scripts : {\"dev\":\"ts-node src/index.ts\"} migré minimalement : changer dev en quoi sous Bun ?",
    "options": [
      "\"dev\": \"node --loader ts-node/esm src/index.ts\" inchangé",
      "\"dev\": \"bun build src/index.ts\" (build n'est pas une exécution)",
      "\"dev\": \"bunx nodemon\" wrapper requis",
      "\"dev\": \"bun --watch src/index.ts\" (ou bun run --watch src/index.ts)"
    ],
    "correctIndex": 3,
    "explanation": "Remplacez le runner par le TS+watch natif de Bun dans le script.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "jest.config.ts avec une transform ts-jest — la migration bun test fait quoi de la config de transform ?",
    "options": [
      "Rien n'est nécessaire pour les tests TS : bun test transpile le TS nativement ; gardez la config uniquement pour Jest",
      "Vous devez garder ts-jest installé, sinon les tests échouent à l'analyse",
      "Bun exige une config de transformateur SWC jest",
      "Bun test lit automatiquement la transform de jest.config"
    ],
    "correctIndex": 0,
    "explanation": "La transpilation native supprime l'étape de transformation ts-jest/Babel.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "bun build ./server.ts --compile --outfile server && ./server — machine cible sans Bun :",
    "options": [
      "Échoue avec 'bun: command not found' dans le binaire",
      "Exige node server.js à côté",
      "S'exécute — l'exécutable embarque le runtime Bun et l'entrypoint du serveur",
      "Fonctionne uniquement si server.ts est aussi copié"
    ],
    "correctIndex": 2,
    "explanation": "Les exécutables compilés sont autonomes (runtime inclus).",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Étape CI : bun install --production && bun run migrate && bun server.ts — devDeps (vitest) dans cette image :",
    "options": [
      "Présentes mais inutilisées",
      "Absentes — --production omet les devDependencies, donc importer vitest à l'exécution échouerait",
      "Installées globalement automatiquement",
      "A provoqué le saut de l'étape migrate"
    ],
    "correctIndex": 1,
    "explanation": "Les installations de production excluent par conception l'outillage de dev.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "[...new Bun.Glob('*.md').scanSync({cwd:'.'})] dans un dossier avec a.md,b.txt,c.md =>",
    "options": [
      "['b.txt'] uniquement",
      "Lève une erreur, car scanSync n'existe pas dans la famille d'API Bun",
      "Tous les fichiers, y compris les .txt en ignorant le motif",
      "['a.md','c.md'] dans l'ordre de scan"
    ],
    "correctIndex": 3,
    "explanation": "Le scan glob ne renvoie que les correspondances au motif ; une variante de scan synchrone existe pour l'outillage/les scripts.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Utiliser Bun.hash('token') pour stocker des vérificateurs de mots de passe est :",
    "options": [
      "Dangereux — un hash rapide non cryptographique ; utilisez Bun.password.hash (classe bcrypt/argon2) ou un KDF de qualité crypto",
      "Sûr — Bun.hash est bcrypt sous le capot",
      "Sûr si vous hashez deux fois",
      "Équivalent à node:crypto scrypt"
    ],
    "correctIndex": 0,
    "explanation": "Les hash de vitesse sont pour les caches/maps, pas pour le stockage d'identifiants.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Main : const w=new Worker('./w.ts'); w.postMessage('go'); w.onmessage=e=>console.log(e.data) avec un worker qui fait écho 'done' journalise :",
    "options": [
      "go (l'écho renvoie automatiquement l'entrée postMessage)",
      "undefined tant que w.terminate() n'est pas appelé",
      "done",
      "Lève une erreur, car les Workers exigent uniquement le préfixe node:worker_threads"
    ],
    "correctIndex": 2,
    "explanation": "Les événements de message portent les données postées par le pair dans les deux sens.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "const s = Bun.file('big.log').stream() produit des morceaux du reader qui sont :",
    "options": [
      "Des chaînes découpées par nouvelle ligne automatiquement",
      "Des morceaux Uint8Array des données du fichier dans l'ordre",
      "Le fichier complet comme un seul morceau chaîne",
      "Des objets {chunk, offset}"
    ],
    "correctIndex": 1,
    "explanation": "stream() de Blob émet des morceaux binaires via le lecteur ReadableStream.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "await $`echo ${'a b'}`.text() — l'interpolation shell de Bun de 'a b' est traitée comme :",
    "options": [
      "Deux mots shell séparés (découpage en mots en arguments a et b)",
      "Une injection brute non échappée dans la chaîne de commande shell",
      "Lève une erreur, car les espaces sont illégaux dans les templates $",
      "Un seul argument avec l'espace cité/échappé en toute sécurité (pas de découpage en deux arguments)"
    ],
    "correctIndex": 3,
    "explanation": "Le shell de Bun échappe les valeurs interpolées afin que l'entrée utilisateur reste un seul argument — le motif sûr.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "const r = await $`false`.nothrow(); r.exitCode vaut :",
    "options": [
      "1 (code de sortie non nul capturé sans lever d'erreur)",
      "0, car nothrow avale vers le succès",
      "undefined ; exitCode uniquement sur Bun.spawn",
      "Lève quand même une erreur ; nothrow est uniquement pour spawn"
    ],
    "correctIndex": 0,
    "explanation": "nothrow renvoie ShellOutput ; inspectez explicitement exitCode/stderr/stdout.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "import './setup.ts' (import à effet de bord) dans l'entry exécute le haut de setup.ts avant le reste du corps du module d'entrée parce que :",
    "options": [
      "Bun exécute setup.ts paresseusement au premier appel de fonction",
      "Le corps de l'entry s'exécute d'abord, les imports ne sont que des enregistrements hissés",
      "Les imports ESM exécutent les dépendances avant le corps du module importateur (profondeur d'abord)",
      "Les imports à effet de bord sont ignorés dans Bun"
    ],
    "correctIndex": 2,
    "explanation": "Les graphes de modules évaluent d'abord les imports — la base des motifs preload/setup.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Condition d'exports 'bun' dans le package.json d'une dépendance : un bundle à cible bun par rapport à un bundle navigateur résout :",
    "options": [
      "'bun' gagne toujours dans toute cible",
      "La condition 'bun' choisie pour la cible bun ; la condition browser pour la cible browser (les conditions pilotent la résolution)",
      "Les conditions d'exports sont ignorées par Bun.build",
      "Seule la condition 'bun' est lue, les autres font erreur"
    ],
    "correctIndex": 1,
    "explanation": "Les exports conditionnels permettent aux packages de livrer des entrées spécifiques au runtime ; les cibles les sélectionnent.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "await Bun.password.hash('hunter2') renvoie :",
    "options": [
      "'hunter2' haché avec le hash rapide Bun.hash",
      "Un nombre",
      "undefined ; le hachage de mots de passe exige le package npm bcrypt dans Bun",
      "Une chaîne de hachage de mot de passe salé (par défaut de classe bcrypt dans Bun.password) vérifiable plus tard — pas le texte clair"
    ],
    "correctIndex": 3,
    "explanation": "Bun.password fournit des valeurs par défaut de hachage de mots de passe correctes ; ne fabriquez jamais de hash rapides pour les identifiants.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "import { $ } from 'bun' par rapport au global Bun.$ — équivalent ?",
    "options": [
      "Oui, le tag shell Bun.$ est aussi exporté depuis le module \"bun\" pour des imports explicites",
      "$ n'existe que comme identifiant magique global",
      "Importer $ lève une erreur ; le shell est uniquement CLI",
      "Le module \"bun\" n'exporte que des informations de version"
    ],
    "correctIndex": 0,
    "explanation": "La surface du module bun:/bun reflète les API globales Bun pour un accès importable.",
    "docUrl": "https://bun.sh/docs/runtime",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "declare module '*.svg' (types ambiants) dans un .d.ts — effet sur bun run ?",
    "options": [
      "Bun enregistre un loader SVG depuis les déclarations",
      "Bun échoue si la déclaration est manquante à l'exécution",
      "Éditeur/tsc uniquement ; Bun exécute les imports quelles que soient les déclarations ambiantes (pas de vérification de types)",
      "Les types ambiants s'exécutent comme du JS"
    ],
    "correctIndex": 2,
    "explanation": "Les déclarations .d.ts informent l'outillage ; le chargement runtime est un comportement séparé de bundler/loader.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "server.stop(true) diffère de server.stop() par :",
    "options": [
      "L'arrêt uniquement du keep-alive inactif",
      "La fermeture forcée des connexions actives (WebSockets code 1001) au lieu de drainer le travail en cours",
      "Aucun effet sur HTTP, uniquement TLS",
      "L'exigence d'un argument callback"
    ],
    "correctIndex": 1,
    "explanation": "Le booléen force une fermeture immédiate ; stop par défaut est gracieux.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "const move = db.transaction((from,to,amt)=>{ db.query('UPDATE a SET n=n-? WHERE id=?').run(amt,from); db.query('UPDATE a SET n=n+? WHERE id=?').run(amt,to); }); move(1,2,50); si la deuxième mise à jour lève une erreur, le résultat est :",
    "options": [
      "Le premier débit se commite, le second est perdu (argent détruit)",
      "move() réessaie jusqu'à ce que les deux réussissent",
      "Bun journalise l'erreur et continue à l'instruction suivante",
      "Les deux mises à jour sont annulées — aucun solde ne change, car la transaction est atomique"
    ],
    "correctIndex": 3,
    "explanation": "db.transaction enveloppe fn dans BEGIN/COMMIT et annule en cas d'erreur levée.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "routes: { '/old': Response.redirect('/new', 301) } — GET /old le client reçoit :",
    "options": [
      "301 Moved Permanently avec l'en-tête Location: /new",
      "200 avec le corps '/new'",
      "404, car les redirections exigent une fonction handler",
      "Bun suit la redirection côté serveur et renvoie directement le contenu de /new"
    ],
    "correctIndex": 0,
    "explanation": "Response.redirect construit une réponse de redirection utilisable comme route statique.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Quel global Bun renvoie un horodatage monotone haute résolution en nanosecondes, adapté à la mesure du temps écoulé ?",
    "options": [
      "Date.now(), qui renvoie les nanosecondes depuis minuit UTC",
      "Bun.nanoseconds(), une horloge monotone dont l'origine absolue est arbitraire — seules les différences entre deux lectures ont un sens",
      "performance.timeOrigin, que Bun met à jour à chaque appel",
      "Bun.Date.now() en nanosecondes, basée sur l'horloge murale"
    ],
    "correctIndex": 1,
    "explanation": "Bun.nanoseconds() est un minuteur monotone haute résolution pour mesurer des durées ; comme performance.now(), son origine est arbitraire, on soustrait donc deux lectures. Les horloges basées sur la date peuvent sauter quand l'horloge système est ajustée, c'est pourquoi elles sont inadaptées à la mesure d'intervalles.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Que fait Bun.which('git') quand git est installé, et que renvoie-t-il quand git n'est pas sur le PATH ?",
    "options": [
      "Renvoie la chaîne 'git' inchangée quand il est trouvé, et lève ENOENT quand il est absent",
      "Lance git --version et renvoie sa sortie standard, ou une chaîne vide quand il est absent",
      "Renvoie le chemin absolu vers l'exécutable git quand il est trouvé, et null quand aucun exécutable nommé git n'est sur le PATH",
      "Renvoie une Promise qui se résout avec le chemin, et se rejette avec une erreur quand il est absent"
    ],
    "correctIndex": 2,
    "explanation": "Bun.which recherche dans le PATH (de façon synchrone, comme le which du shell) et renvoie le chemin résolu de l'exécutable ou null, pour que les appelants puissent détecter la présence d'un outil avant de le lancer. Il n'exécute jamais la commande.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis",
      "process-and-shell"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Quand Bun.escapeHTML(value) est-il le bon outil ?",
    "options": [
      "Pour minifier une sortie HTML en supprimant les balises obsolètes",
      "Pour analyser du HTML en arbre DOM dans un handler Bun.serve",
      "Pour définir un en-tête Content-Type à text/html sur une Response",
      "Pour interpoler une chaîne non fiable dans du balisage HTML, afin que des caractères comme <, >, & et les guillemets deviennent des entités HTML au lieu de balisage"
    ],
    "correctIndex": 3,
    "explanation": "escapeHTML neutralise les caractères qui permettraient à une valeur de sortir de son contexte HTML ; les autres options décrivent la minification, l'analyse (pour laquelle Bun n'a pas d'analyseur DOM intégré) et les en-têtes, que l'échappement ne fait pas.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Que fait l'opérateur TypeScript 'satisfies' au runtime sous Bun ?",
    "options": [
      "Rien au runtime : l'expression conserve sa valeur JavaScript simple, et satisfies n'est qu'une vérification à la compilation que la valeur correspond au type donné",
      "Il enveloppe la valeur dans un garde de type runtime qui lève une erreur si elle ne correspond pas au type",
      "Il fige l'objet pour que ses propriétés ne puissent pas être réassignées ensuite",
      "Il convertit le littéral d'objet en instance de classe du type nommé"
    ],
    "correctIndex": 0,
    "explanation": "satisfies est effacé par le transpiler comme toute autre syntaxe de niveau type ; la valeur est intacte. Une vérification runtime ou un gel nécessiterait du code explicite, que satisfies n'émet pas.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Quelle syntaxe TypeScript force le transpiler de Bun à générer du vrai code runtime, contrairement aux interfaces et alias de type simplement effacés ?",
    "options": [
      "Les alias de type comme type Id = string, qui deviennent des objets runtime marqueurs",
      "Les enums : un enum classique devient un véritable objet JavaScript associant noms et valeurs au runtime",
      "Les interfaces, émises comme classes de base abstraites",
      "Les assertions as-const, qui figent la valeur au runtime"
    ],
    "correctIndex": 1,
    "explanation": "Seuls les enums (et les propriétés de paramètres de classe) ont une empreinte runtime ; les interfaces, alias et as-const sont entièrement effacés. C'est pourquoi les valeurs d'enum peuvent être lues en JavaScript simple après transpilation.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Quel est l'effet runtime d'une déclaration ambiante 'declare' comme declare const VERSION: string; dans un fichier .ts exécuté par Bun ?",
    "options": [
      "Bun crée la liaison avec la valeur undefined et journalise un avertissement",
      "Bun émet une déclaration JavaScript const VERSION initialisée à la chaîne vide",
      "Rien n'est émis : declare indique seulement au vérificateur de types qu'une liaison existe ailleurs, donc lire VERSION au runtime échoue sauf si du vrai code la définit",
      "La déclaration est convertie en recherche process.env au runtime"
    ],
    "correctIndex": 2,
    "explanation": "declare est purement une instruction du système de types et est effacée ; elle ne crée aucune liaison JavaScript. Les déclarations ambientes décrivent des globaux fournis par d'autres scripts, elles ne les fournissent pas.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Dans bun:test, quand un hook afterAll s'exécute-t-il par rapport aux tests de son fichier ou bloc describe ?",
    "options": [
      "Avant chaque test, pour réinitialiser l'état partagé entre les tests",
      "Seulement quand au moins un test de la portée a échoué",
      "Immédiatement après la fin du premier test, puis il est ignoré",
      "Une fois, après la fin de tous les tests de cette portée, qu'ils aient réussi ou échoué"
    ],
    "correctIndex": 3,
    "explanation": "afterAll est le pendant de nettoyage de beforeAll : il s'exécute exactement une fois quand les tests de la portée sont terminés, et les hooks d'une portée s'exécutent même si des tests individuels ont échoué. La réinitialisation par test relève de beforeEach/afterEach.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Quel matcher bun:test vérifie qu'une fonction mock a été appelée avec des arguments particuliers ?",
    "options": [
      "expect(fn).toHaveBeenCalledWith(arg1, arg2), qui compare les arguments d'appel enregistrés (en profondeur pour les objets)",
      "expect(fn).toHaveBeenCalled(arg1) vérifie seulement le nombre d'arguments, pas leurs valeurs",
      "expect(fn).withArgs(arg1) enregistre les arguments attendus pour les appels futurs",
      "expect(fn).toBeCalled(arg1) réussit si le mock a déjà été appelé, ignorant les arguments"
    ],
    "correctIndex": 0,
    "explanation": "toHaveBeenCalledWith inspecte les arguments d'au moins un appel enregistré ; les autres noms n'existent pas dans bun:test ou vérifient quelque chose de plus faible, comme le simple fait d'avoir été appelé.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Le code définit process.env.FEATURE_X = 'on' au runtime, puis lit Bun.env.FEATURE_X. Quelle valeur est lue ?",
    "options": [
      "undefined jusqu'à ce que l'objet soit rechargé depuis les fichiers .env sur disque",
      "'on' — les écritures via un nom sont visibles via l'autre car ils sont des vues du même magasin d'environnement",
      "La valeur initialement chargée depuis .env, car Bun.env est un instantané figé",
      "Seulement la valeur du shell, car les écritures runtime vont dans une copie privée"
    ],
    "correctIndex": 1,
    "explanation": "Bun.env et process.env partagent un seul magasin sous-jacent dans Bun, donc les mutations via l'un sont immédiatement visibles via l'autre. Aucun des deux n'est un instantané pris au démarrage.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Un fichier .env contient la ligne EMPTY= sans rien après le signe égal. Que contient process.env.EMPTY sous Bun ?",
    "options": [
      "undefined, exactement comme si la variable était absente",
      "null, indiquant une variable explicitement vidée",
      "La chaîne vide '' — la variable est définie, avec une valeur vide",
      "Le texte littéral '=' comme valeur"
    ],
    "correctIndex": 2,
    "explanation": "Une affectation vide définit quand même la variable avec la valeur ''. Distinguer '' de undefined compte : 'EMPTY' in process.env vaut true, alors qu'une variable absente se lit undefined.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Pourquoi est-il dangereux de faire aussi COPY . dans une image Docker dont le contexte de build contient un fichier .env local, même si l'app lit les secrets depuis l'environnement runtime ?",
    "options": [
      "Docker fusionne .env dans les métadonnées de l'image et le sert sur le port HTTP du conteneur",
      "Bun refuse de démarrer dans un conteneur quand il détecte un fichier .env dans l'image",
      "Le build de l'image échoue car bun install vérifie qu'aucun fichier .env n'est présent",
      "Le fichier .env est figé dans une couche d'image que quiconque possède l'image peut extraire, fuyant ces secrets définitivement, y compris dans des couches écrasées plus tard"
    ],
    "correctIndex": 3,
    "explanation": "Les fichiers copiés dans une couche restent récupérables depuis l'historique/zip de l'image même si une couche ultérieure les supprime. Les secrets appartiennent à des variables d'environnement injectées au runtime, et un .env dans le contexte doit être exclu via .dockerignore.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment",
      "deployment"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Que produit BunFile.slice(start, end), en suivant le Blob Web qu'il étend ?",
    "options": [
      "Une nouvelle vue paresseuse Blob/BunFile sur la seule plage d'octets [start, end), sans lire tout le fichier en mémoire",
      "Une copie du fichier sur disque tronquée à la plage d'octets donnée",
      "Un ReadableStream qui ne produit que les lignes complètes dans la plage",
      "Un ArrayBuffer contenant les octets découpés, lu de façon eager"
    ],
    "correctIndex": 0,
    "explanation": "slice() suit la sémantique Blob : il crée une vue de sous-plage qui lit toujours le fichier sous-jacent paresseusement quand elle est consommée. Il n'écrit pas un nouveau fichier et ne lit pas de façon eager dans un ArrayBuffer.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Pour un gros fichier binaire, quelle méthode de lecture BunFile diffuse le contenu morceau par morceau au lieu de tout charger en mémoire d'un coup ?",
    "options": [
      "file.arrayBuffer() avec l'option streaming: true",
      "file.stream(), qui renvoie un ReadableStream de morceaux Uint8Array que vous pouvez pomper via un reader ou rediriger ailleurs",
      "file.bytes() attendu en boucle sur la taille du fichier",
      "file.text() appelé répétitivement avec un argument de taille de morceau"
    ],
    "correctIndex": 1,
    "explanation": "stream() est le chemin de lecture en streaming ; arrayBuffer() et text() matérialisent tout le contenu, et aucun ne prend les options streaming listées. Utilisez stream() (ou passez le BunFile à une Response/fetch) pour les gros payloads.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Que fait await Bun.write('logs/app.log', data, { append: true }) différemment du comportement par défaut de Bun.write ?",
    "options": [
      "Il écrit les données deux fois, une fois dans le fichier et une fois sur stdout",
      "Il diffère l'écriture jusqu'à la sortie du processus, en la regroupant avec les écritures suivantes",
      "Il ajoute les données à la fin du fichier existant au lieu de tronquer et remplacer son contenu",
      "Il crée le fichier en lecture seule pour que les écritures suivantes échouent immédiatement"
    ],
    "correctIndex": 2,
    "explanation": "L'option append fait passer Bun.write de tronquer-et-remplacer à ajouter-en-fin, le choix habituel pour les fichiers journaux. Les répertoires parents sont toujours créés au besoin, comme pour une écriture normale.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "En quoi Bun.spawnSync diffère-t-il de Bun.spawn pour la même commande ?",
    "options": [
      "spawnSync exécute la commande dans un thread Worker pour que la boucle d'événements reste libre",
      "spawnSync ne prend en charge que les built-ins du shell, tandis que spawn prend en charge les vrais exécutables",
      "spawnSync renvoie une Promise qui se résout plus vite car elle saute la création du processus",
      "spawnSync bloque la boucle d'événements jusqu'à la fin du processus enfant et renvoie sa sortie directement ; spawn est asynchrone et diffuse les événements"
    ],
    "correctIndex": 3,
    "explanation": "Le suffixe Sync signifie synchrone : pratique pour de petites recherches ponctuelles au démarrage, nuisible dans un serveur car rien d'autre ne s'exécute entre-temps. spawn renvoie immédiatement un handle de sous-processus que vous attendez ou depuis lequel vous diffusez.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Dans Bun.spawn et Bun.$, que contrôle l'option cwd ?",
    "options": [
      "Le répertoire de travail dans lequel le processus enfant démarre, sans changer le répertoire de travail propre du processus parent",
      "Le répertoire depuis lequel Bun charge les fichiers .env pour le processus parent",
      "Le dossier où Bun écrit la sortie standard de l'enfant quand elle est redirigée vers un fichier",
      "Un répertoire qui doit déjà contenir l'exécutable, résolu ensuite relativement à lui"
    ],
    "correctIndex": 0,
    "explanation": "cwd définit le répertoire initial de l'enfant (par défaut celui du parent) ; process.chdir dans le parent serait un effet de bord global affectant tout. La recherche de l'exécutable utilise toujours le PATH comme d'habitude.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Comment le thread principal arrête-t-il correctement un Bun Worker dont il n'a plus besoin ?",
    "options": [
      "Appeler worker.close(), qui termine gracieusement d'abord la file de messages en cours",
      "Appeler worker.terminate(), qui arrête le thread du worker ; son handler onmessage ne se déclenchera plus pour ce worker",
      "Envoyer un message spécial 'terminate' et attendre la réponse du worker",
      "Supprimer toutes les références au worker et laisser le ramasse-miettes l'arrêter"
    ],
    "correctIndex": 1,
    "explanation": "terminate() est l'arrêt Web Worker standard : il tue le thread immédiatement. Il n'y a pas de close() sur Worker ni de protocole par messages — un worker qui cesse simplement de recevoir des messages continue de tourner.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Lors de l'envoi d'un message à un Worker avec une liste de transfert, par ex. worker.postMessage(buffer, [buffer]), que devient l'ArrayBuffer côté expéditeur ?",
    "options": [
      "Le buffer est copié vers le worker et aussi marqué en lecture seule côté expéditeur",
      "Le buffer est sérialisé en JSON et réanalysé dans le worker",
      "La propriété est transférée au worker : le buffer est détaché côté expéditeur (son byteLength devient 0) et le worker le reçoit intact, évitant une copie",
      "Rien ne change jusqu'à ce que le worker réponde, moment où les deux côtés partagent la même mémoire"
    ],
    "correctIndex": 2,
    "explanation": "Le transfert neutralise le buffer de l'expéditeur pour que la même mémoire puisse être remise sans copie — le chemin classique de données volumineuses zéro-copie. Un postMessage simple sans liste de transfert clone (copie) les données à la place.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Que fait bun remove <package> à package.json, au lockfile et à node_modules ?",
    "options": [
      "Il supprime seulement le dossier de node_modules et laisse package.json intact",
      "Il archive le paquet dans le cache global pour pouvoir le restaurer hors ligne",
      "Il retire le paquet seulement de node_modules et le marque optionnel dans package.json",
      "Il retire le paquet des dépendances de package.json, met à jour bun.lock, et le supprime de node_modules si rien d'autre n'en a besoin"
    ],
    "correctIndex": 3,
    "explanation": "remove est l'inverse de add : le manifeste, le lockfile et l'arborescence installée sont tous mis à jour de façon cohérente. Supprimer node_modules à la main laisse des entrées de manifeste obsolètes qu'une installation ultérieure restaurerait.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Pourquoi Bun vous demande-t-il de faire confiance aux paquets avec des scripts de cycle de vie (postinstall) avant de les exécuter, et comment cette confiance est-elle normalement enregistrée ?",
    "options": [
      "Les scripts de cycle de vie des paquets non fiables sont bloqués à l'installation ; exécuter bun pm trust <pkg> (ou le lister dans trustedDependencies dans package.json) les approuve explicitement",
      "Les scripts de cycle de vie sont toujours exécutés, mais Bun affiche un avertissement pour les paquets non fiables",
      "Seuls les paquets publiés avant une certaine date ont besoin de confiance ; les nouveaux sont fiables automatiquement",
      "Faire confiance à un paquet fait sauter son téléchargement par bun install pour utiliser le cache local"
    ],
    "correctIndex": 0,
    "explanation": "Bun n'exécute pas silencieusement les scripts d'installation de paquets arbitraires ; l'approbation est opt-in afin qu'une dépendance compromise ou typosquattée ne puisse pas exécuter de code à l'installation sans votre consentement.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Que bun add --exact <package> enregistre-t-il dans package.json par rapport à bun add simple ?",
    "options": [
      "Une URL git épinglée au commit courant au moment de l'installation",
      "La version exacte installée sans préfixe ^ ni ~, pour que les installations futures ne puissent pas dériver vers une version compatible plus récente",
      "Le paquet à la fois dans dependencies et devDependencies pour garantir sa disponibilité",
      "Un hash d'intégrité au lieu d'une plage semver pour le paquet"
    ],
    "correctIndex": 1,
    "explanation": "--exact (court -E) écrit la chaîne de version nue ; bun add simple écrit une plage caret qui laisse les installations bouger dans la version majeure. Il ne change pas la source du paquet ni ne contourne le lockfile.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "À quoi les jetons [name], [ext] et [hash] dans l'option naming de Bun.build s'étendent-ils dans les noms de fichiers de sortie ?",
    "options": [
      "Des compartiments pour les formats cibles dans lesquels le bundle est émis (esm, cjs, iife)",
      "Des jetons remplacés par les valeurs des variables process.env de ces noms au moment du build",
      "Des espaces réservés par sortie : le nom de base du fichier d'entrée, son extension, et un hash de contenu du fichier émis, par ex. naming: '[name]-[hash].[ext]'",
      "Des segments fixes que Bun insère automatiquement entre outdir et le nom du fichier de sortie"
    ],
    "correctIndex": 2,
    "explanation": "naming contrôle les noms des fichiers de sortie avec des jetons pour le nom d'entrée, l'extension et un hash de contenu (utile pour le cache-busting). Les variables d'environnement sont substituées via define, pas naming.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Que sélectionne l'option format de Bun.build ('esm', 'cjs' ou 'iife') ?",
    "options": [
      "La disposition sur disque du répertoire de sortie (fichiers plats contre dossiers imbriqués)",
      "Si les source maps sont émises en ligne ou comme fichiers .map séparés",
      "Le préréglage de minification appliqué aux identifiants, espaces et syntaxe",
      "Le système de modules du bundle émis : syntaxe de module ES, require/exports CommonJS, ou un seul script immédiatement invoqué sans exports de module"
    ],
    "correctIndex": 3,
    "explanation": "format choisit l'enveloppe/syntaxe de la sortie pour qu'elle se charge dans l'environnement prévu ; le code splitting ne fonctionne qu'avec une sortie esm. La minification et les sourcemaps sont contrôlées par leurs propres options.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Pourquoi splitting: true dans Bun.build exige-t-il format: 'esm' (la valeur par défaut) pour prendre effet ?",
    "options": [
      "Le code splitting émet plusieurs chunks qui s'importent mutuellement, ce que seule une sortie en module ES peut exprimer ; les sorties cjs/iife sont des fichiers uniques autonomes",
      "Parce que la cible navigateur force ESM, et le splitting n'est honoré que pour les bundles navigateur",
      "Le splitting est désactivé en format cjs/iife par simple restriction de licence du bundler",
      "Les chunks ne peuvent être chargés paresseusement que si minify est aussi activé, ce qui vaut par défaut esm"
    ],
    "correctIndex": 0,
    "explanation": "Les chunks partagés sont des fichiers séparés référencés par des instructions import, donc un format mono-fichier comme cjs ou iife ne peut pas les représenter. C'est une limite de capacité de format, pas une restriction de cible ou de minify.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Que renvoie transpiler.scanImports(code), et pourquoi l'utiliser plutôt que transformSync ?",
    "options": [
      "Un bundle transformé avec tous les imports intégrés comme chunks de sortie séparés",
      "La liste des spécificateurs d'import trouvés dans la source (sans la transformer), par ex. pour construire un graphe de dépendances à bas coût",
      "Une Promise pour l'objet namespace du module que le code exporterait s'il était exécuté",
      "Des diagnostics décrivant quels imports sont dangereux ou obsolètes"
    ],
    "correctIndex": 1,
    "explanation": "scanImports analyse seulement assez pour rapporter les imports — aucune sortie transpilée n'est produite. C'est le chemin rapide quand il faut le graphe/les spécificateurs plutôt que du code converti.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Qu'influence l'option target de new Bun.Transpiler({ target: 'bun' | 'node' | 'browser' }) ?",
    "options": [
      "L'extension du nom de fichier sous laquelle le transpiler renvoie son résultat",
      "Si transformSync s'exécute de façon synchrone ou renvoie une Promise",
      "Quels globaux/builtins de plateforme le transpiler peut supposer exister et quelles conditions d'import il résout, selon l'environnement où la sortie tournera",
      "Le format de source map attaché au code transformé"
    ],
    "correctIndex": 2,
    "explanation": "Target indique au transpiler quelles fonctionnalités runtime il peut émettre en toute sécurité et comment les spécificateurs nus se résolvent (par ex. la condition bun). Il ne change pas la forme de l'API : transformSync reste synchrone pour chaque cible.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Comment passer des options aux fichiers JSX via Bun.Transpiler, au-delà du choix du loader 'tsx' ?",
    "options": [
      "Via un commentaire pragma sur la première ligne de la chaîne source, que le transpiler recherche",
      "Seulement via tsconfig.json sur disque ; le constructeur Transpiler n'accepte aucun réglage JSX",
      "Via l'option define, avec la clé 'jsx.runtime' pour sélectionner la transformation",
      "Via une option jsx comme { runtime: 'automatic', importSource: 'preact' }, contrôlant si JSX devient des appels jsx()/jsxs() importés depuis ce runtime"
    ],
    "correctIndex": 3,
    "explanation": "Bun.Transpiler accepte des réglages jsx reflétant les champs jsx/importSource de tsconfig, pour que les transformations de chaînes puissent utiliser des runtimes automatic ou classic sans fichier tsconfig. Le loader 'tsx' active simplement l'analyse JSX.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Quels flags supplémentaires peuvent être combinés avec bun build --compile pour réduire et déboguer un exécutable mono-fichier ?",
    "options": [
      "Par exemple --minify pour une sortie plus petite et --sourcemap pour livrer des source maps à côté du binaire ; le résultat reste un seul exécutable autonome",
      "Seul --outfile peut être combiné ; tout autre flag fait échouer --compile",
      "--target est incompatible avec --compile, donc la cross-compilation n'est jamais possible",
      "Un flag --splitting est requis, sinon le compilateur refuse les chunks partagés"
    ],
    "correctIndex": 0,
    "explanation": "--compile transforme le bundle en exécutable autonome et se compose avec les flags de build habituels comme --minify, --sourcemap et --target pour la cross-compilation. Le splitting n'a pas de pertinence dans un seul binaire.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "À quoi sert une cible 'baseline' dans les exécutables compilés de Bun (par ex. --target=bun-linux-x64-baseline) ?",
    "options": [
      "Elle compile pour x86 32 bits pour que le binaire tourne sur du matériel très ancien",
      "Elle cible les CPU x86-64 sans instructions AVX2, échangeant un peu de performance contre la compatibilité avec des machines anciennes/virtualisées qui planteraient sinon",
      "Elle retire le moteur JavaScriptCore pour réduire la taille du binaire sous une limite fixe",
      "Elle force le binaire à tourner en mode interprété (sans JIT) pour une portabilité maximale"
    ],
    "correctIndex": 1,
    "explanation": "La cible x64 par défaut peut utiliser AVX2 ; sur les CPU qui en manquent, le processus meurt avec SIGILL. Le build baseline évite ces instructions pour que le même binaire tourne sur des hôtes plus anciens, à un certain coût en vitesse.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Après le démarrage de const server = Bun.serve({ port: 8080, fetch }), quelles propriétés décrivent où il écoute ?",
    "options": [
      "server.listenAddress seulement, puisque port est consommé depuis l'objet d'options",
      "server.address() à la node:http, renvoyant un objet { port, family }",
      "server.port (8080) et server.hostname, avec server.url pour l'origine complète",
      "Rien : la valeur renvoyée par Bun.serve ne porte aucune information d'écoute"
    ],
    "correctIndex": 2,
    "explanation": "Bun.serve renvoie un objet Server exposant port, hostname, url et pendingRequests ; il n'y a pas de méthode address() à la node:http. server.url combine hostname et port en une URL utilisable.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Que contrôle l'option maxRequestBodySize de Bun.serve ?",
    "options": [
      "La taille du tampon interne que Bun utilise pour diffuser une Response au client",
      "Le nombre maximal de requêtes en file pendant que le handler fetch est occupé",
      "La taille de corps de réponse au-dessus de laquelle Bun active automatiquement la compression gzip",
      "Le plus gros corps de requête (en octets) que le serveur acceptera ; les corps plus gros sont rejetés au lieu d'être mis en tampon sans limite"
    ],
    "correctIndex": 3,
    "explanation": "maxRequestBodySize borne la mise en tampon des corps entrants comme garde-fou contre les uploads abusifs (la valeur par défaut est généreuse, 128 Mo). Le streaming sortant et la mise en file des connexions sont gouvernés par d'autres mécanismes.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Comment faire en sorte que Bun.serve termine lui-même TLS au lieu de faire du HTTP simple ?",
    "options": [
      "Passer des options tls comme Bun.serve({ tls: { key: <clé privée>, cert: <certificat> }, fetch }) et les clients se connectent en https:// au même serveur",
      "Définir process.env.HTTPS = '1' avant d'appeler Bun.serve et Bun provisionne un certificat",
      "Envelopper la Response du handler fetch avec Bun.tls(response) pour upgrader chaque connexion",
      "Bun.serve ne peut pas terminer TLS ; TLS doit toujours être géré par un reverse proxy devant lui"
    ],
    "correctIndex": 0,
    "explanation": "Bun.serve accepte tls: { key, cert, ca, passphrase ... } comme les options node:https, donc un serveur Bun peut servir HTTPS directement. Un reverse proxy reste courant, mais il n'est pas requis.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Que fait server.reload({ fetch: newFetch }) à un serveur Bun.serve en cours d'exécution ?",
    "options": [
      "Il redémarre tout le processus et relit le fichier d'entrée depuis le disque",
      "Il échange le nouveau handler fetch (et d'autres options) sur le même socket d'écoute, pour que les nouvelles requêtes utilisent newFetch sans abandonner le port ni les connexions en cours",
      "Il recharge tous les fichiers .env et redémarre l'écoute sur un nouveau port aléatoire",
      "Il rejoue les requêtes en attente arrivées pendant que l'ancien handler était occupé"
    ],
    "correctIndex": 1,
    "explanation": "reload échange à chaud la logique du handler dans le processus — le socket, le port et les connexions WebSocket actives survivent. Ce n'est pas un redémarrage de processus et il ne relit ni les fichiers env ni les fichiers sur disque.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Dans l'objet routes de Bun.serve, une requête correspond à la fois à '/users/new' et '/users/:id'. Quel handler s'exécute ?",
    "options": [
      "Celui dont la clé apparaît en premier dans le littéral d'objet que vous avez écrit",
      "La route à paramètre, car les handlers :id sont vérifiés avant les statiques",
      "La route statique exacte '/users/new' — Bun préfère le segment le plus spécifique (statique) à une correspondance par paramètre",
      "Bun lève une erreur d'ambiguïté au démarrage listant les deux routes en conflit"
    ],
    "correctIndex": 2,
    "explanation": "La précédence de routage est par spécificité, pas par ordre de déclaration : les segments statiques battent les :params, qui battent les wildcards. Vous pouvez donc enregistrer /users/new à côté de /users/:id en toute sécurité.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Quel motif de route est le fallback catch-all dans l'objet routes de Bun.serve, et où se situe-t-il en précédence ?",
    "options": [
      "'' (la clé chaîne vide) correspond à chaque requête que les autres routes manquent",
      "Une entrée de routes nommée 'default' reçoit les requêtes qu'aucun motif n'a matchées",
      "Il n'y a pas de concept catch-all ; sans handler fetch, les chemins non matchés pendent",
      "'/*' (un wildcard nu) correspond à tout chemin non matché par une route plus spécifique, agissant comme fallback quand aucun handler fetch ne le gère"
    ],
    "correctIndex": 3,
    "explanation": "Une route wildcard comme '/*' est la correspondance de plus basse précédence et donc le fallback idiomatique (souvent associé à un handler statique). Définir des clés comme '' ou 'default' n'a aucun sens spécial.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Quels arguments ws.close(code, reason) peut-il accepter au-delà de la valeur par défaut sans argument, et que communiquent-ils ?",
    "options": [
      "Un code de fermeture WebSocket numérique optionnel (par ex. 1008 policy violation) et une courte chaîne de motif UTF-8, livrés à l'événement close du pair",
      "Un payload de message envoyé comme trame texte finale avant la fermeture de la connexion",
      "Un nom de topic dont le socket se désabonne en se fermant",
      "Un objet d'options { drain: boolean } contrôlant si les données en tampon sont vidées"
    ],
    "correctIndex": 0,
    "explanation": "close(code, reason) effectue le handshake de fermeture WebSocket avec ce code/motif (les valeurs par défaut sont 1000 et ''). Il n'envoie aucun message applicatif ; le désabonnement est une opération distincte.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Que sacrifie la définition de perMessageDeflate: true dans les options websocket de Bun.serve ?",
    "options": [
      "Elle désactive entièrement la compression pour que chaque trame soit envoyée non compressée",
      "La compression DEFLATE par message des trames WebSocket : moins de bande passante pour les messages gros/répétitifs, au prix de CPU par message et d'un peu de latence",
      "Elle regroupe les messages pendant un intervalle fixe avant l'envoi, réduisant le surcoût des petits paquets",
      "Elle chiffre les trames avec des clés dérivées de zlib que le pair doit négocier"
    ],
    "correctIndex": 1,
    "explanation": "perMessageDeflate active l'extension standard permessage-deflate : bien pour les gros payloads texte, gaspillé pour de petits messages fréquents. C'est de la compression, pas du chiffrement ni du regroupement.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Que fait db.exec(sql) dans bun:sqlite que db.query(sql) ne fait pas ?",
    "options": [
      "Il prépare le SQL et renvoie une instruction dont .all() diffuse les lignes de façon asynchrone",
      "Il exécute le SQL dans une transaction et ne commite que si un callback se résout",
      "Il exécute une ou plusieurs instructions SQL brutes (y compris des scripts de schéma multi-instructions et des PRAGMA) sans préparer d'instruction réutilisable ni renvoyer de lignes",
      "Il valide le SQL contre le schéma courant et lève SyntaxError de façon eager"
    ],
    "correctIndex": 2,
    "explanation": "exec est le chemin fire-and-forget pour le DDL/PRAGMA/les chaînes multi-instructions ; query() prépare une seule instruction paramétrable pour des appels répétés .get/.all/.run.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Que se passe-t-il quand vous ouvrez un fichier de base bun:sqlite qui n'existe pas encore avec new Database('app.db') et les options par défaut ?",
    "options": [
      "Une erreur est levée jusqu'à ce que vous appeliez db.exec('CREATE DATABASE app.db')",
      "Bun crée le fichier paresseusement à la première écriture, et les lectures se comportent comme un ensemble de tables vide",
      "Le constructeur lève ENOENT sauf si { create: true } est passé explicitement",
      "SQLite crée le fichier (et la connexion fonctionne immédiatement) ; créer des bases vides est le comportement par défaut"
    ],
    "correctIndex": 3,
    "explanation": "SQLite s'ouvre avec create activé par défaut : un fichier absent est créé vide, prêt pour CREATE TABLE. Passez { create: false } (ou readonly) si vous voulez qu'un fichier absent soit une erreur.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Que se passe-t-il si un callback db.transaction(fn) invoque lui-même une autre transaction pendant que la transaction externe tourne dans bun:sqlite ?",
    "options": [
      "La transaction interne s'exécute comme un SAVEPOINT dans la transaction externe, donc le commit/rollback externe gouverne toujours les deux",
      "Bun lève 'transaction already active' et les écritures internes sont jetées",
      "L'appel interne devient silencieusement un no-op et son fn ne s'exécute jamais",
      "SQLite commite la transaction externe tôt, brisant l'atomicité des instructions restantes"
    ],
    "correctIndex": 0,
    "explanation": "Les helpers de transaction imbriqués correspondent à des savepoints : un échec interne revient à son savepoint, et seul le commit le plus externe rend tout durable. Cela garde les helpers multi-étapes composables.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Dans bun:ffi, quel type JavaScript une signature avec returns: 'u64' (ou 'i64') produit-elle ?",
    "options": [
      "Un number classique, arrondi silencieusement au double représentable le plus proche",
      "Un BigInt, car les entiers 64 bits dépassent la plage sûre que les numbers JavaScript peuvent représenter exactement",
      "Une chaîne de chiffres décimaux que vous devez analyser vous-même",
      "Un tableau à deux éléments [high, low] d'entiers 32 bits"
    ],
    "correctIndex": 1,
    "explanation": "Les résultats FFI 64 bits sont convertis en BigInt pour ne perdre aucune précision ; repassez des valeurs BigInt en retour de même. Les types 32 bits comme i32 renvoient des numbers ordinaires.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Que fait le helper CString de bun:ffi avec un pointeur numérique vers une chaîne C terminée par NUL ?",
    "options": [
      "Il écrit une chaîne JavaScript dans une mémoire nouvellement allouée et renvoie son pointeur",
      "Il convertit la valeur du pointeur elle-même en chaîne décimale",
      "Il lit les octets à ce pointeur jusqu'au NUL final et les renvoie comme chaîne JavaScript (une chaîne vide pour un pointeur null)",
      "Il enregistre le pointeur pour que Bun libère la chaîne C quand le ramasse-miettes tourne"
    ],
    "correctIndex": 2,
    "explanation": "CString(ptr) est la commodité côté lecture pour les données char* ; l'écriture de chaînes utilise des tampons TextEncoder.encodeInto/toArrayBuffer que vous gérez. Il n'alloue ni ne libère jamais de mémoire C pour vous.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Qu'importe un import de built-in avec le préfixe node: (par ex. import { join } from 'node:path') sous Bun ?",
    "options": [
      "Que le module soit téléchargé depuis le registre Node.js à la première utilisation et mis en cache",
      "Que Bun exécute le code via une couche de traduction vers du JavaScript navigateur pur",
      "Qu'un stub type-only TypeScript soit substitué au runtime",
      "Que le module built-in de Node soit chargé (l'implémentation de compatibilité de Bun), jamais un paquet npm portant par hasard le même nom"
    ],
    "correctIndex": 3,
    "explanation": "Le schéma node: force la résolution builtin, c'est aussi pourquoi il est préféré dans le code portable. Bun implémente ces builtins nativement ; rien n'est téléchargé ni transpilé hors usage.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Sous Bun, pourquoi process.version peut-il rapporter quelque chose comme 'v24.x.x' alors que Bun.version rapporte la vraie version de Bun ?",
    "options": [
      "Les vérifications de fonctionnalités de package.json/dépendances se basent souvent sur process.version en attendant une version Node, donc Bun rapporte là une chaîne de version Node compatible et garde sa propre version dans Bun.version",
      "Bun embarque un vrai runtime Node.js utilisé seulement pour les requêtes process.version",
      "process.version est mis en cache depuis la dernière invocation Node.js sur la machine",
      "Bun.version est défini depuis la version du dernier paquet installé avec bun add -g"
    ],
    "correctIndex": 0,
    "explanation": "process.version est un shim de compatibilité pour que les vérifications de capacités userland écrites pour Node continuent de fonctionner ; Bun.version est la vraie version du runtime sur laquelle brancher pour un comportement spécifique à Bun.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility",
      "migration-from-node"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Un projet Node a des scripts comme { \"start\": \"node dist/index.js\", \"dev\": \"node --watch src/index.ts\" }. Quelle est la migration Bun minimale pour ces scripts ?",
    "options": [
      "Renommer chaque script en un nom spécifique à Bun et supprimer la section scripts de package.json",
      "Remplacer node par bun : \"start\": \"bun dist/index.js\" ou simplement \"bun run start\", et \"dev\": \"bun --watch src/index.ts\" — les mêmes noms de scripts continuent de fonctionner via bun run",
      "Garder node dans les scripts mais ajouter un champ \"bun\" surchargeant chaque commande",
      "Bun ignore les scripts de package.json, donc start/dev doivent migrer vers une section tasks de bunfig.toml"
    ],
    "correctIndex": 1,
    "explanation": "Bun est un exécuteur de commandes drop-in : bun run <script> exécute les scripts de package.json exactement comme npm run, et bun lui-même exécute les fichiers que Node exécutait. Aucun renommage de script ni config supplémentaire n'est nécessaire pour les cas courants.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Quelles devDependencies deviennent typiquement inutiles après la migration d'une CLI TypeScript de Node vers Bun ?",
    "options": [
      "Toutes les devDependencies, puisque Bun bundle ses propres copies des frameworks de test",
      "TypeScript lui-même, car bun run effectue une vérification de types complète au lieu de tsc",
      "Les loaders façon ts-node/tsx/esbuild-register (et souvent une étape de transpile séparée), car bun run exécute directement .ts/.tsx",
      "nodemon spécifiquement, car bun run n'a pas d'équivalent et le mode watch n'est pas pris en charge"
    ],
    "correctIndex": 2,
    "explanation": "Le transpiler intégré de Bun supprime le besoin d'un loader TS au runtime ; la vérification de types relève toujours de tsc en CI. Le mode watch est couvert par bun --watch, donc les autres affirmations ne tiennent pas.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "typescript"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Dans un motif Bun.Glob, quelle est la différence entre '*' et '**' comme segments de chemin ?",
    "options": [
      "'*' correspond aussi à travers les répertoires ; '**' est simplement un alias gardé pour compatibilité",
      "'**' correspond à exactement deux segments de chemin, là où '*' en correspond un",
      "'*' est un astérisque littéral dans les motifs Glob ; seul '**' agit comme wildcard",
      "'*' correspond à n'importe quels caractères dans un seul segment de chemin (sans jamais traverser '/'), tandis qu'un segment '**' correspond à zéro ou plusieurs segments de chemin entiers"
    ],
    "correctIndex": 3,
    "explanation": "Glob suit la sémantique minimatch habituelle : * reste dans un segment, ** traverse les segments (donc 'src/**/*.ts' correspond aussi aux fichiers directement dans src/). Les descriptions littéral-star et nombre-fixe sont fausses.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Que change le deuxième argument (seed) de Bun.hash(value, seed) au résultat ?",
    "options": [
      "Il initialise l'algorithme de hash, donc la même entrée hashe vers des nombres différents selon la seed — utile pour éviter des collisions de hash-flooding choisies contre une valeur par défaut connue",
      "Il ajoute la seed à la chaîne d'entrée avant le hashage, et une seed à 0 désactive le hashage",
      "Il sélectionne un algorithme cryptographique comme sha256 quand seed est une chaîne",
      "Une seed non nulle fait renvoyer à Bun.hash une chaîne hex au lieu d'un nombre"
    ],
    "correctIndex": 0,
    "explanation": "Bun.hash accepte une seed numérique optionnelle qui perturbe le hash (toujours non cryptographique, toujours 32 bits). Ce n'est pas un sélecteur d'algorithme et ne rend jamais le hash sûr pour les mots de passe.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Dans le package.json d'une dépendance, que fait une condition \"bun\" dans sa carte \"exports\" quand Bun résout l'import ?",
    "options": [
      "Elle marque le paquet comme Bun-only et fait refuser son installation aux autres runtimes",
      "Le résolveur de Bun choisit la cible d'export sous la condition \"bun\" (de préférence aux conditions génériques/default), permettant aux paquets de livrer un point d'entrée spécifique à Bun",
      "Elle instruit Bun de bundler ce paquet avec Bun.build même quand il est marqué external ailleurs",
      "Elle restreint le paquet aux bundles navigateur construits avec target: 'bun' au moment du build seulement"
    ],
    "correctIndex": 1,
    "explanation": "Les conditions d'export sont matchées à la résolution contre la cible/runtime actif : sous Bun la condition bun gagne, dans un bundle navigateur les conditions browser/default gagnent. Aucune restriction à l'installation n'est impliquée.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Quand Bun résout un import de répertoire relatif comme import x from './lib', quels fallbacks essaie-t-il après les fichiers exacts ?",
    "options": [
      "Il lève immédiatement ERR_MODULE_NOT_FOUND, car les imports de répertoire ne sont pas pris en charge",
      "Il délègue à la recherche node_modules, traitant './lib' comme un nom de paquet",
      "Il sonde les extensions de fichier (comme .ts/.tsx/.js/.jsx/.mjs/.cjs et .json) puis les points d'entrée de répertoire comme ./lib/index.* et les champs d'entrée de package.json",
      "Il essaie seulement './lib/index.js', exactement comme la résolution CommonJS legacy de Node"
    ],
    "correctIndex": 2,
    "explanation": "Le résolveur de Bun est conscient des extensions et index (un sur-ensemble des règles ESM de Node), c'est pourquoi les imports sans extension et de répertoire fonctionnent sous bun run. Il ne retombe pas sur node_modules pour les spécificateurs relatifs.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Qu'est-ce qui s'affiche ? const out = await $`printf 'a\\nb\\n'`.text(); console.log(JSON.stringify(out))",
    "options": [
      "\"a\\nb\\n\" — .text() préserve stdout exactement, y compris le saut de ligne final",
      "\"a b\" — les sauts de ligne de stdout sont remplacés par des espaces par .text()",
      "undefined — la sortie de printf va sur stderr du shell, pas stdout",
      "\"a\\nb\" — .text() renvoie stdout trimé, donc le saut de ligne final a disparu mais le saut interne reste"
    ],
    "correctIndex": 3,
    "explanation": ".text() collecte stdout et trime les espaces entourants, ce qui explique le saut de ligne final manquant ; le saut de ligne intérieur est une donnée, pas un trimming. printf écrit sur stdout, comme echo.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "const p = Bun.spawn(['sleep', '5']); p.kill(); await p.exited; — à quoi p.exited se résout-il, et en combien de temps ?",
    "options": [
      "Il se résout rapidement (pas après 5 s) avec le signal de kill, par ex. la chaîne 'SIGTERM', puisque l'enfant a été terminé",
      "Il se résout après les 5 secondes complètes avec le code de sortie 0 car kill() demande seulement la terminaison à la sortie",
      "Il se rejette avec une Error car tuer un processus fait rejeter exited",
      "Il ne se résout jamais ; un processus tué doit être récolté avec spawnSync à la place"
    ],
    "correctIndex": 0,
    "explanation": "kill() termine l'enfant, donc exited se règle immédiatement avec le signal qui l'a terminé (SIGTERM par défaut) au lieu d'un code de sortie. Le sleep ne se termine jamais.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "export const add = (a: number, b: number) => a + b; console.log(add(2, 3)); — sous bun run cela affiche :",
    "options": [
      "undefined — les fonctions fléchées avec paramètres typés sont effacées",
      "5 — les annotations sont retirées et la fonction fléchée s'exécute comme du JavaScript simple",
      "Une ReferenceError, car Bun ne trouve pas la liaison exportée",
      "Une TypeError au démarrage, car les annotations numériques ont besoin d'un schéma runtime"
    ],
    "correctIndex": 1,
    "explanation": "La transpilation retire les annotations : number et exécute la fonction normalement ; 2 + 3 vaut 5. L'effacement ne concerne que les types, jamais les valeurs runtime.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "const s = 'x' satisfies string; console.log(typeof s); sous bun run affiche :",
    "options": [
      "\"object\" — satisfies enveloppe la valeur dans un objet descripteur de type",
      "undefined — s est effacé comme une déclaration type-only",
      "\"string\" — satisfies laisse la valeur intacte, donc s est toujours la chaîne 'x'",
      "Cela lève une erreur au démarrage car satisfies exige le mode strict de tsconfig"
    ],
    "correctIndex": 2,
    "explanation": "satisfies n'effectue aucune transformation runtime : la liaison contient la chaîne originale. Seul le compilateur la vérifie contre le type ; rien n'est enveloppé, effacé ni conditionné au mode strict au runtime.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "test('cleanup', () => { expect(log).toEqual(['start', 'done']); }) après log.push('start'); log.push('done'); — résultat ?",
    "options": [
      "Échoue — toEqual ne fonctionne que pour les objets simples, pas les tableaux",
      "Échoue — les tableaux doivent être comparés avec toContainEqual élément par élément",
      "Réussit seulement si log est figé, sinon toEqual compare par référence",
      "Réussit — toEqual compare profondément le contenu du tableau, et les deux côtés valent ['start', 'done']"
    ],
    "correctIndex": 3,
    "explanation": "toEqual effectue une égalité structurelle récursive, tableaux inclus ; l'identité de référence relève de toBe. Aucune exigence de gel n'existe.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "const f = mock((x: number) => x * 2); f(21); expect(f).toHaveBeenCalledWith(42); — que se passe-t-il ?",
    "options": [
      "L'assertion échoue — le mock a été appelé avec 21 (son argument), pas avec sa valeur de retour 42",
      "L'assertion réussit — toHaveBeenCalledWith compare aux valeurs de retour",
      "L'assertion échoue à l'analyse car les mocks ne peuvent pas prendre de paramètres typés",
      "L'assertion ne réussit qu'après await f, car les appels mock sont enregistrés de façon asynchrone"
    ],
    "correctIndex": 0,
    "explanation": "toHaveBeenCalledWith vérifie les arguments d'appel enregistrés : f a été appelé avec 21. Les paramètres typés sont effacés avant que le mock enregistre quoi que ce soit, et l'enregistrement est synchrone.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "afterAll(() => { cleaned = true; }); test('a', () => {}); test('b', () => { expect(cleaned).toBe(false); }); — que se passe-t-il ?",
    "options": [
      "Le test b échoue car afterAll s'exécute avant chaque test du fichier par défaut",
      "Les deux tests réussissent : afterAll ne s'est pas encore exécuté pendant que le test b tourne, donc cleaned vaut toujours false là",
      "Le test b réussit mais cleaned est vérifié à nouveau après la suite et fait échouer tout le fichier",
      "Le fichier erreur à la collecte car afterAll doit être dans un bloc describe"
    ],
    "correctIndex": 1,
    "explanation": "afterAll s'exécute une fois après la fin de tous les tests de sa portée, donc pendant le test b il ne s'est pas exécuté. Il peut être enregistré au niveau fichier ; aucun wrapper describe n'est requis.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Étant donné un .env avec A=1 et B=$A, sous bun run process.env.B vaut :",
    "options": [
      "La chaîne littérale '$A' — les valeurs .env ne sont jamais étendues",
      "undefined — B est abandonné car il référence une autre variable",
      "\"1\" — Bun étend les références $A dans les valeurs .env en utilisant les variables déjà chargées",
      "Une erreur au démarrage : l'expansion de variables dans .env n'est pas prise en charge et fait planter Bun"
    ],
    "correctIndex": 2,
    "explanation": "Le chargeur dotenv de Bun étend les références $VAR dans les valeurs contre l'environnement construit jusque-là, dans la tradition dotenv. B finit donc à '1', pas le texte brut $A.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "`EMPTY= bun run app.ts` (EMPTY défini à la chaîne vide dans le shell) avec un .env contenant EMPTY=from-file — process.env.EMPTY vaut :",
    "options": [
      "\"from-file\" — .env surcharge toujours l'environnement du shell",
      "undefined — les variables shell vides sont supprimées avant que Bun charge .env",
      "\"from-file\" seulement si NODE_ENV=development, sinon vide",
      "\"\" — une variable déjà présente dans le vrai environnement (même vide) gagne sur les fichiers .env"
    ],
    "correctIndex": 3,
    "explanation": "La présence, pas la non-vacuité, décide de la précédence : une variable exportée vide compte toujours comme définie, donc la valeur .env ne l'écrase pas. Cela correspond à la règle shell-gagne pour les valeurs non vides aussi.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "await Bun.write('dir/sub/out.txt', 'x'); await Bun.file('dir/sub/out.txt').text(); — le second await se résout à :",
    "options": [
      "\"x\" — Bun.write a créé les répertoires parents, écrit le fichier, et le BunFile paresseux le relit ensuite",
      "Il se rejette avec ENOENT car Bun.write ne crée pas les répertoires intermédiaires",
      "\"x\" seulement après un Bun.sleep(0), car les écritures se vident de façon asynchrone sur un minuteur",
      "Le handle BunFile lui-même, car .text() sur un fichier fraîchement écrit court-circuite"
    ],
    "correctIndex": 0,
    "explanation": ".text() effectue une vraie lecture d'un fichier que Bun.write a créé (en créant les répertoires parents automatiquement). Aucun délai artificiel ne sépare l'écrivain du lecteur dans le même processus.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "const f = Bun.file('data.bin'); console.log(f.size); exécuté quand data.bin est un fichier de 4 octets — affiche :",
    "options": [
      "undefined — size n'est disponible qu'après await .arrayBuffer()",
      "4 — BunFile.size rapporte la longueur en octets depuis les métadonnées du système de fichiers sans lire le contenu",
      "Une Promise pour la taille, car toutes les lectures BunFile sont asynchrones",
      "La chaîne '4 bytes', formatée pour l'affichage"
    ],
    "correctIndex": 1,
    "explanation": "size est une propriété de métadonnées synchrone du BunFile paresseux (façon stat), donc elle affiche le nombre 4. Lire le contenu est la partie asynchrone, pas les métadonnées.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "const r = await $`echo out; exit 3`.nothrow(); console.log(r.exitCode, r.stdout.toString()); — affiche :",
    "options": [
      "La ligne lève quand même une erreur, car nothrow() supprime seulement la sortie stderr",
      "0 et 'out\\n' — nothrow() masque le vrai code de sortie en succès",
      "3 suivi de 'out\\n' — nothrow() renvoie le ShellOutput au lieu de lever sur le code de sortie non nul",
      "3 suivi de undefined — stdout n'est disponible que quand la commande réussit"
    ],
    "correctIndex": 2,
    "explanation": "nothrow() convertit une sortie non nulle en résultat inspectable : exitCode 3 et le stdout capturé 'out\\n' sont tous deux présents. Sans nothrow(), Bun.$ lève une ShellError à la place.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "New Worker('./job.ts') avec job.ts contenant self.onmessage = (e) => { /* travail CPU lourd */ }; le thread principal appelle w.postMessage('go') et journalise immédiatement 'main free' — ordre des événements ?",
    "options": [
      "La ligne de log attend la fin du worker, car postMessage bloque jusqu'à traitement",
      "Une erreur est levée car les workers ne peuvent pas exécuter de fichiers d'entrée TypeScript",
      "Le thread principal exécute aussi le travail, dupliqué sur les deux threads",
      "'main free' se journalise tout de suite ; le travail lourd tourne sur le thread du worker sans bloquer la boucle d'événements du thread principal"
    ],
    "correctIndex": 3,
    "explanation": "postMessage est un fire-and-forget asynchrone : le thread principal continue immédiatement pendant que le worker exécute son onmessage en concurrence. Les workers acceptent directement les sources .ts.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Thread principal : const buf = new ArrayBuffer(8); w.postMessage(buf, [buf]); console.log(buf.byteLength); dans le thread principal — affiche :",
    "options": [
      "0 — le transfert du buffer l'a détaché côté expéditeur, même si le worker a reçu les 8 octets intacts",
      "8 — postMessage clone toujours, les listes de transfert sont ignorées par Bun",
      "8, mais le buffer est figé et toute écriture dedans lève une erreur",
      "Une TypeError est levée car le transfert d'ArrayBuffer exige un SharedArrayBuffer"
    ],
    "correctIndex": 0,
    "explanation": "Une liste de transfert déplace la propriété : le buffer de l'expéditeur est neutralisé (byteLength 0) pendant que le worker possède toutes les données. SharedArrayBuffer est le mécanisme de partage sans transfert et n'a besoin d'aucun transfert postMessage.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "const stream = Bun.file('big.log').stream(); const reader = stream.getReader(); const { value } = await reader.read(); — value est :",
    "options": [
      "Tout le fichier décodé en une seule chaîne, car stream() met en tampon en interne",
      "Un morceau du fichier comme Uint8Array, de taille choisie par l'implémentation (pas nécessairement tout le fichier, et pas une chaîne)",
      "Un BunFile représentant juste ce morceau, que vous .text() ensuite à nouveau",
      "undefined à la première lecture quand le fichier est gros ; les morceaux ne commencent qu'après reader.ready"
    ],
    "correctIndex": 1,
    "explanation": ".stream() produit des morceaux binaires (Uint8Array) dimensionnés par le runtime ; assembler le texte ou un tampon complet via le reader ou un sink relève de vous. Aucune porte .ready n'existe.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "for await (const chunk of Bun.file('big.log').stream()) { total += chunk.byteLength; } — total finit égal à :",
    "options": [
      "Le nombre de morceaux, car chunk.byteLength vaut toujours 1 pour les streams de fichiers",
      "Seulement la taille du premier morceau, car la boucle s'arrête après une itération",
      "La taille exacte en octets de big.log, sommée sur tous les morceaux quelle que soit la façon dont le runtime a décidé de les découper",
      "undefined, car l'itération async sur les streams de fichiers n'est pas prise en charge"
    ],
    "correctIndex": 2,
    "explanation": "Les longueurs en octets des morceaux somment à la taille du fichier indépendamment des frontières de morceaux, qui sont un détail d'implémentation. byteLength est la vraie longueur de chaque morceau, pas une constante.",
    "docUrl": "https://bun.sh/docs/runtime/streams",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "const w = new Worker('./w.ts'); w.onmessage = (e) => console.log('got', e.data); w.postMessage({ n: 7 }); le worker répond en postant 'pong' — le thread principal journalise :",
    "options": [
      "'got' suivi de l'objet original { n: 7 } renvoyé automatiquement en écho",
      "Rien — onmessage sur le thread principal ne se déclenche que pour les erreurs, les réponses ont besoin de addEventListener('message')",
      "Une erreur, car les objets ne peuvent pas être postés, seules les chaînes le peuvent",
      "'got pong' — le handler reçoit un événement dont les données sont ce que le worker a posté en retour, ici la chaîne 'pong'"
    ],
    "correctIndex": 3,
    "explanation": "La messagerie Worker est un clonage structuré événementiel symétrique : tout ce qui est clonable (y compris les objets) peut être posté dans les deux sens. onmessage est précisément le canal de réponse.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "bun remove cowsay dans un projet où cowsay est listé dans dependencies et installé — ensuite :",
    "options": [
      "cowsay a disparu des dependencies de package.json, de bun.lock, et son dossier est supprimé de node_modules",
      "cowsay reste dans node_modules jusqu'au prochain bun install, mais package.json est mis à jour immédiatement",
      "Seul bun.lock change ; package.json n'est jamais édité par remove",
      "Bun refuse car les paquets installés globalement ne peuvent pas être retirés d'un projet"
    ],
    "correctIndex": 0,
    "explanation": "remove met à jour le manifeste, le lockfile et l'arborescence installée en une opération, comme npm uninstall. Le dossier n'est pas laissé derrière pour la session courante.",
    "docUrl": "https://bun.sh/docs/pm/cli/add",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "package.json a \"trustedDependencies\": [\"esbuild\"] et vous lancez bun install — que devient le script postinstall d'esbuild ?",
    "options": [
      "Bun le saute quand même ; trustedDependencies n'affecte que la sortie de bun pm trust",
      "Bun exécute le script de cycle de vie d'esbuild pendant l'installation, car le paquet est explicitement de confiance dans le manifeste",
      "Bun exécute les scripts de tous les paquets car une entrée trusted active les scripts globalement",
      "Le script ne tourne que dans les installations globales, pas les installations projet"
    ],
    "correctIndex": 1,
    "explanation": "Lister un paquet dans trustedDependencies est la façon déclarative et committable d'approuver ses scripts de cycle de vie ; les scripts des paquets non listés restent bloqués. La confiance est par paquet, pas globale.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./a.ts', './b.ts'], outdir: './out' }) où a.ts importe shared.ts et b.ts non — avec splitting désactivé, out/ contient :",
    "options": [
      "Un seul fichier fusionné combinant les deux points d'entrée en un bundle unique",
      "a.js plus un fichier chunk partagé séparé que b.js importe aussi au runtime",
      "Deux sorties d'entrée (a.js et b.js), chacune autonome, avec le code partagé intégré dans a.js seulement",
      "Rien, car plusieurs points d'entrée exigent splitting: true"
    ],
    "correctIndex": 2,
    "explanation": "Sans splitting, chaque point d'entrée est bundlé indépendamment (en intégrant ce qu'il importe) ; plusieurs points d'entrée sont normaux et n'ont besoin d'aucun flag supplémentaire. Les chunks partagés sont ce que le splitting ajoute.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./i.ts'], outdir: './out', format: 'cjs' }) — out/i.js commence par des wrappers de module basés sur :",
    "options": [
      "La syntaxe import/export ESM avec une extension .js, identique à la sortie par défaut",
      "Un wrapper iife assignant tout à window ou globalThis",
      "Les déclarations TypeScript émises à côté du JavaScript pour chaque module",
      "Les exports/require CommonJS : les modules bundleés utilisent require() et module.exports au lieu d'instructions import/export"
    ],
    "correctIndex": 3,
    "explanation": "format: 'cjs' émet du CommonJS pour qu'un node/bun simple require() puisse charger le bundle sans type: module. Les déclarations ne font pas partie de la sortie de Bun.build.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "import msg from './msg.txt' avec le loader pour .txt réglé à 'text' (la valeur par défaut d'un bundle), msg.txt contenant 'hi' — le code bundleé voit msg comme :",
    "options": [
      "La chaîne 'hi' intégrée au moment du build",
      "Un handle BunFile sur lequel il doit await .text() au runtime",
      "Le nom de fichier './msg.txt' comme chaîne URL pour un fetch",
      "Un objet { default: 'hi' } exigeant une déstructuration dans tous les cas"
    ],
    "correctIndex": 0,
    "explanation": "Le loader text intègre le contenu du fichier comme constante chaîne (avec un export par défaut, importable comme la valeur elle-même). Les handles BunFile sont une API runtime, pas ce que produit un import text bundleé.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'ts' }).transformSync(\"import x from './x'; export const y: number = 1;\").code contient :",
    "options": [
      "require('./x') réécrit en CommonJS, car le transpiler cible CJS par défaut",
      "\"export const y = 1;\" (types retirés) et l'instruction import préservée comme import, car c'est déjà du JavaScript valide",
      "Seulement la valeur exportée, avec les imports retirés comme code mort",
      "Le TypeScript original inchangé, car transformSync ne minifie que les espaces"
    ],
    "correctIndex": 1,
    "explanation": "Le transpiler retire les types et laisse la syntaxe de module intacte (les cibles bun/node sont compatibles ESM) ; il ne convertit pas en require() ni n'abandonne les imports à effets de bord.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'tsx', jsx: { runtime: 'automatic', importSource: 'react' } }).transformSync('<div/>;').code utilise :",
    "options": [
      "React.createElement, car le runtime automatic ne s'applique que dans les fichiers .tsx sur disque",
      "Des appels h() depuis 'preact' quel que soit importSource",
      "Des appels jsx() importés depuis 'react/jsx-runtime', car le runtime automatic émet des appels factory au lieu de React.createElement",
      "Du JSX brut laissé dans la sortie pour que le navigateur le transforme"
    ],
    "correctIndex": 2,
    "explanation": "Les options jsx déterminent entièrement l'émission pour les transformations de chaînes : runtime automatic + importSource react signifie des appels jsx()/jsxs() de react/jsx-runtime, en mémoire ou depuis des fichiers indifféremment.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "FROM oven/bun:1 AS base ... l'image finale COPY --from=base /app/node_modules ./node_modules — pourquoi copier node_modules dans une couche séparée ?",
    "options": [
      "Parce que Bun ne peut pas installer dans l'image finale ; node_modules doit être construit dans une étape de base seulement",
      "Pour cacher node_modules à l'application au runtime, en le montant en lecture seule",
      "Pour que l'image finale saute entièrement bun install même quand des dépendances ont été ajoutées",
      "Les couches de dépendances changent rarement, donc Docker réutilise la couche d'installation en cache sauf si package.json/bun.lock changent, rendant rapides les rebuilds et déploiements sans changement de dépendances"
    ],
    "correctIndex": 3,
    "explanation": "Le cache de couches est l'intérêt : copier les manifestes d'abord et installer dans leur propre couche signifie que seuls les changements de source reconstruisent les couches supérieures bon marché. De nouvelles dépendances invalident cette couche et réinstallent comme d'habitude.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "bun build --compile ./main.ts --outfile app && ./app affiche la sortie du programme et sort avec 0 sur une machine sans Bun installé — le binaire contient :",
    "options": [
      "Le JavaScript bundleé plus un runtime Bun/JavaScriptCore embarqué, pour s'exécuter de façon autonome sans binaire bun présent",
      "Seulement du bytecode qui lance toujours un exécutable bun résolu depuis le PATH au runtime",
      "Une traduction native compilée du TypeScript via une chaîne d'outils compilateur C++",
      "Le main.ts original avec un shebang #!/usr/bin/env bun, comptant sur l'OS pour trouver Bun"
    ],
    "correctIndex": 0,
    "explanation": "--compile produit un seul exécutable embarquant le runtime et le bundle ; il est autonome (c'est aussi pourquoi ces binaires sont comparativement gros). Aucun bun sur le PATH n'est nécessaire.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Bun.serve({ port: 3000, fetch(req) { return new Response('port:' + req.url.includes(':3000')); } }) contacté à http://localhost:3000/x renvoie le corps :",
    "options": [
      "'port:false' — req.url ne contient jamais le port, seulement le chemin et la query",
      "'port:true' — la chaîne d'URL de requête inclut l'autorité :3000 vers laquelle elle a été envoyée",
      "Cela lève une erreur car req.url est un objet URL sans includes()",
      "Le corps vaut 'port:' plus undefined, car includes() renvoie undefined pour un texte absent"
    ],
    "correctIndex": 1,
    "explanation": "req.url est la chaîne d'URL complète de la requête (schéma, hôte, port, chemin), donc includes(':3000') vaut true pour une requête vers le port 3000. Les objets URL auraient besoin de .href/.toString(), mais Request.url est une chaîne dans l'API Fetch.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "routes: { '/files/:name.:ext': (req) => new Response(req.params.name + '|' + req.params.ext) } — GET /files/report.pdf renvoie :",
    "options": [
      "'report.pdf|' — seul le premier :param d'un segment est capturé, :ext reste vide",
      "'undefined|undefined' — les params exigent que le segment soit exactement un paramètre",
      "'report|pdf' — le motif capture deux paramètres dans un segment, découpés au point",
      "Un 404, car les points dans les motifs de route sont traités comme extensions de fichier par le routeur de Bun"
    ],
    "correctIndex": 2,
    "explanation": "Les motifs de route de Bun prennent en charge plusieurs :params dans un segment séparés par du texte littéral (ici le point) ; les deux captures remplissent req.params. Les points n'ont aucun sens de suffixe spécial dans les routes.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Bun.serve({ routes: { '/a': new Response('A') }, fetch: () => new Response('fallback') }) — GET /b renvoie :",
    "options": [
      "'A' — la première route statique gagne pour chaque chemin non matché",
      "404 avec un corps vide, car routes désactive le fallback fetch",
      "'A' seulement pour GET, et un blocage pour les autres méthodes sur les chemins non matchés",
      "'fallback' — les chemins non matchés retombent sur le handler fetch quand il est fourni"
    ],
    "correctIndex": 3,
    "explanation": "Les routes statiques sont vérifiées en premier ; ce qu'elles manquent va à fetch si défini (sinon Bun répond 404). routes et fetch sont complémentaires, pas exclusifs.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "const u = new URL(req.url); u.searchParams.get('q') pour GET /s?q=bun+test renvoie :",
    "options": [
      "'bun test' — URLSearchParams décode '+' comme un espace dans la chaîne de requête",
      "'bun+test' — searchParams renvoie la valeur de requête brute encodée",
      "null — '+' est invalide dans une valeur de requête et get() rejette la paire",
      "'bun test' seulement après application manuelle de decodeURIComponent au résultat"
    ],
    "correctIndex": 0,
    "explanation": "searchParams.get décode déjà l'URL (y compris '+' → espace selon application/x-www-form-urlencoded). Appliquer decodeURIComponent à nouveau double-décoderait, par ex. en transformant '%2520' à tort.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Dans le handler message(ws, message), renvoyer avec ws.send(message) quand message est arrivé en texte — que voit le onmessage du client ?",
    "options": [
      "Le message diffusé à chaque socket abonné y compris l'expéditeur",
      "Un message texte avec le même contenu chaîne, livré seulement au ws expéditeur",
      "Un Blob, car les échos envoyés par le serveur arrivent toujours en binaire",
      "Rien — l'écho exige ws.publish('direct', message)"
    ],
    "correctIndex": 1,
    "explanation": "ws.send cible exactement ce socket et préserve la nature texte/binaire du payload (une chaîne est envoyée en texte). La diffusion relève du publish/subscribe.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "ws.send(new TextEncoder().encode('héllo')) depuis le serveur — le client navigateur reçoit :",
    "options": [
      "Un message texte 'héllo', car Bun détecte l'UTF-8 dans les payloads Uint8Array",
      "Une erreur : ws.send n'accepte que des chaînes dans Bun",
      "Des données binaires (ArrayBuffer/Blob dans onmessage) se décodant en les octets UTF-8 de 'héllo', pas un message texte",
      "La représentation chaîne littérale du tableau, comme '[104,195,169]'"
    ],
    "correctIndex": 2,
    "explanation": "Les payloads Uint8Array sont envoyés en trames binaires par conception ; le récepteur les décode. ws.send accepte indifféremment chaînes, ArrayBuffers et tableaux typés.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Un socket client appelle ws.close(4001, 'going away') dans Bun — que le handler close du serveur observe-t-il ?",
    "options": [
      "Seulement le code 1000, car les codes personnalisés sont normalisés par Bun.serve",
      "Le handler close ne se déclenche jamais pour les fermetures initiées par le client, seulement pour les arrêts serveur",
      "close se déclenche avec le texte du dernier message au lieu du code/motif",
      "Sémantique ws.close(ws, code, reason) : le callback close reçoit le code 4001 et le motif 'going away' pour cette connexion"
    ],
    "correctIndex": 3,
    "explanation": "Le callback close(ws, code, reason) fait remonter le code et le motif du pair (4001 est dans la plage applicative 4000-4999). Les fermetures initiées par le client sont le cas normal.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "db.query('SELECT ? AS v').get('x') — l'objet ligne renvoyé est :",
    "options": [
      "{ v: 'x' } — le paramètre lié devient la valeur de colonne sous son alias SELECT",
      "{ '?': 'x' } — les colonnes gardent leurs noms d'espaces réservés quand elles n'ont pas d'alias",
      "['x'] — .get() renvoie des tableaux positionnels sauf si .asObject est défini (ce qui n'existe pas)",
      "null, car un SELECT sans FROM ne peut pas renvoyer de ligne dans bun:sqlite"
    ],
    "correctIndex": 0,
    "explanation": "SQLite évalue très bien les SELECT de paramètres seuls, et la ligne est un objet simple indexé par noms/alias de colonnes, comme chaque ligne bun:sqlite. Déstructurer { v } donne 'x'.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "const insert = db.query('INSERT INTO t VALUES (?)'); insert.run(1); insert.run(2); SELECT id FROM t — la réutilisation de l'instruction signifie :",
    "options": [
      "Seulement la deuxième ligne, car réexécuter une instruction préparée remplace la première",
      "Deux lignes (1 et 2) insérées avec une préparation : SQLite analyse/planifie une fois et chaque .run() lie de nouvelles valeurs",
      "Une erreur au deuxième .run() : les instructions préparées sont à usage unique dans bun:sqlite",
      "Les deux exécutions insèrent la valeur 1, car les liaisons collent depuis le premier appel"
    ],
    "correctIndex": 1,
    "explanation": "Les instructions préparées sont conçues pour être réutilisées avec de nouvelles liaisons par appel ; cette réutilisation est précisément leur intérêt en performance. Rien de la première liaison ne persiste dans le deuxième .run().",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "dlopen('./libm.so', { hypot: { args: ['f64', 'f64'], returns: 'f64' } }) puis lib.symbols.hypot(3, 4) pour le hypot C — résultat :",
    "options": [
      "Cela lève une erreur car les retours f64 ont besoin d'appels constructeur FFIType.f64()",
      "undefined jusqu'à déclaration du symbole avec FFIType.fun d'abord",
      "5, comme number JavaScript — f64 se marshal en type number JS dans les deux sens",
      "Un BigInt 5n, car tous les résultats FFI flottants s'élargissent en BigInt"
    ],
    "correctIndex": 2,
    "explanation": "Les flottants double précision correspondent directement aux numbers JS ; les noms de types chaîne dans la signature suffisent et aucun wrapper FFIType.fun n'est nécessaire pour une fonction simple. BigInt est pour les entiers 64 bits.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Passer un callback JS à bun:ffi pour une fonction C prenant void (*cb)(int) : avec args déclarés comme type callback, la fonction JS reçoit :",
    "options": [
      "Un handle de pointeur que vous devez déréférencer avec toArrayBuffer avant de lire l'int",
      "Une Promise, car les callbacks traversent automatiquement une frontière asynchrone",
      "L'adresse de retour de la fonction C comme chaîne au lieu de la valeur int",
      "Un number JavaScript simple pour l'argument int, invoqué de façon synchrone depuis l'appel natif, par ex. cb(41) appelle votre (n) => ... avec n === 41"
    ],
    "correctIndex": 3,
    "explanation": "Les callbacks FFI marshaltent les arguments selon les types déclarés de façon synchrone ; un int arrive comme number JS. Les pointeurs-en-nombres n'apparaissent que quand le type déclaré est un type pointeur.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "const lib = dlopen('./x.so', { f: { args: [], returns: 'void' } }); lib.close(); puis lib.symbols.f() — comportement :",
    "options": [
      "Lève une erreur car la bibliothèque a été fermée (dlclose) et ses symboles ne sont plus appelables",
      "Continue de fonctionner — close() désactive seulement l'énumération des symboles, pas les appels",
      "Renvoie undefined silencieusement, une bibliothèque fermée étant traitée comme un stub",
      "Plante le processus avec une segfault impossible à attraper"
    ],
    "correctIndex": 0,
    "explanation": "close() décharge la bibliothèque partagée, donc appeler via un symbole périmé est une erreur que Bun lève plutôt qu'un comportement indéfini. Les garde-fous existent précisément pour que cela ne segfaulte pas.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "import { Readable } from 'node:stream'; Readable.from(['a', 'b']) consommé avec for await sous Bun produit :",
    "options": [
      "Rien — node:stream n'est pas implémenté sous Bun et lève à l'import",
      "'a' puis 'b' — l'interop des streams Node fonctionne, l'itération async produit les morceaux chaîne",
      "Un seul morceau concaténé 'ab', car Bun met en tampon les lectures de streams",
      "Une boucle infinie de chaînes vides jusqu'à fermeture manuelle de l'itérateur"
    ],
    "correctIndex": 1,
    "explanation": "Bun implémente la surface Node streams utilisée par le code courant, y compris Readable.from et l'itération async. Les morceaux arrivent par élément tel que produit.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "const e = new EventEmitter(); e.on('x', (v) => console.log(v)); e.emit('x', 9); sous Bun affiche :",
    "options": [
      "Rien — emit() est un no-op quand Bun ne détecte aucun handle I/O attaché",
      "Cela lève ERR_EVENT_EMITTER_NOT_IMPLEMENTED pour le nom d'événement 'x'",
      "9 — la sémantique EventEmitter de node:events est implémentée, les listeners se déclenchent de façon synchrone avec les arguments émis",
      "9, mais seulement après un tick await car emit est planifié de façon asynchrone"
    ],
    "correctIndex": 2,
    "explanation": "L'emit d'EventEmitter est synchrone dans Node comme dans Bun ; le listener tourne pendant l'appel emit(). Aucun handle I/O n'est requis pour un émetteur nu.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "import fs from 'node:fs'; fs.readFileSync('./cfg.json', 'utf8') sous Bun :",
    "options": [
      "Lève une erreur car seule l'API async fs/promises est implémentée dans Bun",
      "Renvoie une Promise à await malgré le suffixe Sync",
      "Renvoie un BunFile au lieu d'une chaîne car node:fs est shimé sur Bun.file",
      "Fonctionne de façon synchrone et renvoie le contenu du fichier comme chaîne — node:fs fait partie des builtins implémentés"
    ],
    "correctIndex": 3,
    "explanation": "Les API synchrones node:fs sont implémentées (les API BunFile sont le chemin rapide idiomatique, pas un shim imposé aux appelants node:). readFileSync renvoie directement la chaîne décodée.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Un script package.json \"dev\": \"nodemon --exec ts-node src/index.ts\" migré vers Bun devient typiquement juste :",
    "options": [
      "\"dev\": \"bun --watch src/index.ts\" — Bun exécute l'entrée TS directement et la redémarre sur changement de fichier, remplaçant à la fois nodemon et ts-node",
      "\"dev\": \"bunx nodemon --exec bun src/index.ts\" — nodemon reste requis comme watcher",
      "\"dev\": \"node --watch src/index.ts\" — le contenu des scripts ne change jamais dans une migration Bun",
      "\"dev\": \"bun run --transpile-only src/index.ts\" — un flag ts-node que Bun a gardé pour compatibilité"
    ],
    "correctIndex": 0,
    "explanation": "bun --watch est le runner mode-watch intégré et Bun transpile .ts à la volée, donc les deux outils externes disparaissent. Il n'y a aucune émulation ts-node --transpile-only nécessaire.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "jest.config.js avec une transformation ts-jest migré vers bun test — que devient le réglage de transformation ?",
    "options": [
      "ts-jest doit être gardé et enregistré via une section [test] transform de bunfig.toml",
      "Il devient inutile : bun test transpile nativement les fichiers de test TS, tandis que les globaux/matchers façon Jest de vos tests continuent de fonctionner via la compatibilité bun:test",
      "Bun test refuse les tests .ts sauf si l'entrée ts-jest est renommée bun-transform",
      "Toute la config doit être convertie en vitest.config.ts pour que Bun exécute la suite"
    ],
    "correctIndex": 1,
    "explanation": "Aucun pipeline de transformation n'est nécessaire car la transpilation est intrinsèque au runtime ; les concepts de config Jest qui comptent (globaux, matchers, mocks) sont fournis par bun:test. Écrire une config vitest reviendrait à changer de framework, pas à migrer.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "bun-test"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Une app Express migrée minimalement vers Bun garde ses routes ; le plus petit changement au point d'entrée serveur est généralement :",
    "options": [
      "Réécrire chaque handler de route vers l'API Fetch, car Express ne peut pas être importé sous Bun",
      "Remplacer express() par Bun.serve() et supprimer entièrement la dépendance Express",
      "Exécuter la même entrée avec bun (bun run index.js / bun index.ts) ou échanger l'appel d'écoute pour Bun.serve — Express lui-même fonctionne sous la compatibilité Node de Bun",
      "Rien ne peut rester : Bun n'a aucune compatibilité serveur HTTP"
    ],
    "correctIndex": 2,
    "explanation": "Bun implémente assez de node:http etc. pour qu'Express tourne tel quel ; les équipes adoptent Bun.serve progressivement pour les nouveaux endpoints. Affirmer qu'Express ne peut même pas être importé contredit sa couche de compatibilité Node.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "http-server"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "[...new Bun.Glob('*.{js,ts}').scanSync({ cwd: '.' })] dans un dossier avec a.js, b.ts, c.json, sub/d.ts — résultat (ordre mis à part) :",
    "options": [
      "['a.js', 'b.ts', 'sub/d.ts'] — '*' traverse les sous-répertoires par défaut",
      "['a.js', 'b.ts', 'c.json'] — les groupes accolades correspondent à toute extension du dossier",
      "[] — scanSync ne fonctionne qu'avec des motifs '**'",
      "['a.js', 'b.ts'] — l'expansion d'accolades correspond aux deux extensions, et '*' ne descend pas dans sub/"
    ],
    "correctIndex": 3,
    "explanation": "Les accolades s'étendent en alternatives (js ou ts) dans un segment ; descendre exige '**/', et c.json ne correspond à aucune alternative. scanSync est la variante de scan synchrone.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Bun.hash('a') === Bun.hash('a') et Bun.hash('a') !== Bun.hash('b') (hors collision 32 bits réelle) — ce déterminisme rend Bun.hash adapté à :",
    "options": [
      "Les clés de cache, le sharding et la détection de changements dans une exécution — empreinte rapide, stable, non cryptographique, jamais stockage de secrets ni mots de passe",
      "La vérification de mots de passe, car les hashes déterministes peuvent être comparés pour se connecter",
      "Les signatures numériques, puisque quiconque peut recalculer le hash pour vérifier l'auteur",
      "Le salage, car la sortie du hash sert elle-même de secret aléatoire par exécution d'app"
    ],
    "correctIndex": 0,
    "explanation": "Le hash par défaut est une empreinte 32 bits rapide : même entrée, même sortie, trivialement falsifiable et collisionnable. Ce profil convient aux caches/maps, et seuls les contextes adversariaux exigent un vrai KDF/hash à la place.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "new Bun.Glob('SRC/*.ts').match('src/app.ts') renvoie false par défaut car :",
    "options": [
      "match() met les motifs en minuscules mais les chemins gardent leur casse, donc les chemins en casse mixte ne correspondent jamais",
      "La correspondance Glob est sensible à la casse sauf si l'option caseSensitive: false est passée — 'SRC' ne correspond pas à 'src'",
      "Les motifs Glob doivent être des chemins absolus ; les relatifs ne fonctionnent qu'avec scan()",
      "match() exige que le motif commence par '**/' pour tenter une comparaison"
    ],
    "correctIndex": 1,
    "explanation": "Les options Glob incluent caseSensitive (sémantique par défaut true) : SRC/*.ts correspond à SRC/app.ts, pas src/app.ts. match() est parfaitement capable de traiter des motifs relatifs.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Avec tsconfig \"paths\": { \"@lib/*\": [\"./src/lib/*\"] }, import { x } from '@lib/util' sous bun run importe :",
    "options": [
      "Un paquet littéralement nommé @lib depuis node_modules, car node_modules bat les paths de tsconfig",
      "Une erreur : Bun ne prend pas en charge les paths tsconfig au runtime, seul tsc les comprend",
      "./src/lib/util (résolu via le mapping paths de tsconfig relativement à l'emplacement du tsconfig), avec le sondage d'extensions normal de Bun appliqué",
      "util.ts depuis la racine du projet, car les paths sont résolus contre process.cwd() quel que soit l'emplacement du tsconfig"
    ],
    "correctIndex": 2,
    "explanation": "Bun lit les paths (et baseUrl) de tsconfig et les applique pendant la résolution de modules runtime, ancrés sur le répertoire du tsconfig, puis sonde les extensions comme d'habitude. Les paquets façon Node ne sont consultés que pour les spécificateurs nus sans correspondance paths.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "import data from './big.json' assert { type: 'json' } (ancienne syntaxe) ou avec { type: 'json' } dans un module exécuté par Bun — data est :",
    "options": [
      "Le texte brut du fichier, que vous devez JSON.parse vous-même",
      "Un BunFile pointant vers big.json sur lequel vous await .json()",
      "undefined — les imports JSON exigent des attributs d'import que Bun ne prend pas encore en charge",
      "L'objet JSON analysé (la valeur de plus haut niveau du fichier), chargé comme module sous la gestion JSON de Bun"
    ],
    "correctIndex": 3,
    "explanation": "Bun prend en charge nativement les imports de modules JSON : l'export par défaut est la valeur analysée. Le texte brut est ce que donnent le loader 'text' ou Bun.file().text(), un outil différent.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Importer un paquet dont le package.json a \"main\": \"cjs.js\" et \"module\": \"esm.js\" — sous bun run l'entrée \"module\" est :",
    "options": [
      "Préférée : Bun (comme d'autres résolveurs/bundlers modernes) favorise l'entrée ESM 'module' sur le 'main' CommonJS legacy pour les instructions import",
      "Ignorée : main gagne toujours dans chaque runtime, module n'est qu'un indice bundler pour webpack",
      "Sélectionnée seulement quand le fichier importateur a une extension .ts",
      "Jamais utilisée sous Bun, qui résout les spécificateurs nus directement vers main"
    ],
    "correctIndex": 0,
    "explanation": "Pour une résolution ESM-first, Bun honore le champ module (et les conditions d'exports) avant main ; main reste le fallback pour require(). L'extension de l'importateur ne conditionne pas la sélection de champ.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Comment Bun.password.verify(password, hash) sait-il si un hash stocké a été fait avec argon2id ou bcrypt ?",
    "options": [
      "Vous devez passer le nom de l'algorithme comme troisième argument, sinon verify échoue toujours",
      "Bun re-hashe le mot de passe avec chaque algorithme pris en charge et accepte une correspondance de l'un d'eux",
      "verify ne prend en charge que bcrypt, donc les hashes argon2id doivent être vérifiés avec le paquet propre d'argon2",
      "L'algorithme est encodé dans la chaîne du hash elle-même (format PHC pour argon2, Modular Crypt Format pour bcrypt), et verify le détecte depuis le hash"
    ],
    "correctIndex": 3,
    "explanation": "Bun.password.hash embarque l'algorithme choisi et ses paramètres dans le hash de sortie (argon2id par défaut). verify analyse ces métadonnées et aiguille vers le vérifieur correspondant, renvoyant un booléen. Avant bcrypt, Bun pré-hashe aussi les mots de passe de plus de 72 octets avec SHA-512 plutôt que de les tronquer silencieusement.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Que vous apporte le hashage incrémental avec Bun.CryptoHasher par rapport au hashage dans Bun.hash ?",
    "options": [
      "Les collisions sont impossibles car CryptoHasher répartit chaque update sur un thread séparé",
      "Bun.hash ne fonctionne que sur des chaînes entières, tandis que CryptoHasher accepte une clé secrète et calcule un HMAC",
      "CryptoHasher stocke l'état courant sur disque pour qu'un processus planté puisse reprendre le hashage plus tard",
      "new Bun.CryptoHasher('sha256') accepte des appels update() successifs et digest() renvoie ensuite le hash de tout ce qui a été fourni jusque-là (Uint8Array par défaut, ou une chaîne comme 'hex'), donc les données peuvent être hashées au fil du streaming"
    ],
    "correctIndex": 3,
    "explanation": "CryptoHasher est le hasheur cryptographique incrémental de Bun : update() peut être appelé répétitivement avec des chaînes ou des données binaires, et digest() finalise le résultat, éventuellement en 'hex' ou 'base64'. Cette forme streaming est ce que Bun.hash (une empreinte rapide non cryptographique) n'offre pas, et passer une clé au constructeur en fait un HMAC.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Que vérifie Bun.semver.satisfies(version, range) ?",
    "options": [
      "Si la chaîne de version est un semver valide tout court, ignorant l'argument range",
      "Si la version Bun en cours d'exécution est plus récente que la version donnée",
      "Si la comparaison de chaînes simple dit que version se trie après range alphabétiquement",
      "Si une version concrète (comme '1.2.3') satisfait une plage semver (comme '^1.0.0'), renvoyant un booléen — '^' autorise les changements qui ne modifient pas le composant non nul le plus à gauche"
    ],
    "correctIndex": 3,
    "explanation": "Bun.semver implémente la vérification de plages façon npm : satisfies('1.2.3', '^1.0.0') vaut true, tandis que '2.0.0' ne satisfait pas '^1.0.0'. C'est le pendant de correspondance de plage de l'analyse d'une version simple, pratique pour détecter une fonctionnalité d'une dépendance ou du runtime sans importer le paquet semver.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Les propriétés de paramètres TypeScript comme constructor(private name: string) {} sont différentes des annotations de type simples dans Bun. Pourquoi ?",
    "options": [
      "Elles génèrent du vrai code runtime : le transpiler émet this.name = name dans le constructeur, créant une vraie propriété d'instance",
      "Elles sont effacées avec le type, et la propriété n'existe silencieusement pas au runtime",
      "Elles font de la propriété un champ privé #name inaccessible depuis JavaScript",
      "Elles exigent qu'un helper décorateur soit émis avant que le fichier puisse tourner"
    ],
    "correctIndex": 0,
    "explanation": "Une propriété de paramètre est une syntaxe avec un effet de bord runtime, donc le transpiler de Bun ne peut pas simplement l'effacer : il émet l'affectation qui crée la propriété. Les annotations simples, interfaces et alias de type n'ont aucune empreinte runtime, c'est pourquoi les propriétés de paramètres (et les enums) se comportent différemment après transpilation.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Une classe déclarée abstract en TypeScript est instanciée avec new Shape() dans un fichier .ts exécuté par Bun. Que se passe-t-il au runtime ?",
    "options": [
      "Bun lève une TypeError car les classes abstraites ne peuvent pas être instanciées",
      "Le mot-clé abstract est effacé comme les autres syntaxes type-only, donc la classe JavaScript simple est créée et new Shape() réussit — Bun ne vérifie jamais les types du fichier",
      "Bun la convertit en interface et new Shape() renvoie un objet proxy",
      "L'instanciation ne réussit que si la classe est exportée depuis un fichier .d.ts"
    ],
    "correctIndex": 1,
    "explanation": "abstract est un modificateur uniquement à la compilation, donc le transpiler le retire et laisse une classe ordinaire. tsc rejetterait l'instanciation, mais Bun ne fait que transpiler, donc le runtime construit joyeusement l'objet. C'est la même raison pour laquelle d'autres erreurs statiques (mauvais types d'arguments, méthodes manquantes) n'arrêtent pas bun run.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Que fait test.skip('name', fn) dans bun:test ?",
    "options": [
      "Exécute fn une fois pour vérifier qu'il compile, puis rapporte le test comme ignoré",
      "Exécute fn mais ne comptabilise pas ses assertions dans succès ou échec",
      "Rapporte le test comme ignoré et n'exécute jamais fn, donc son corps (et ses effets de bord éventuels) ne tournent pas",
      "Diffère fn jusqu'au prochain rerun bun test --watch"
    ],
    "correctIndex": 2,
    "explanation": "skip marque le test comme volontairement non exécuté : le runner le rapporte dans le compteur skipped, et le callback n'est pas du tout invoqué. C'est l'outil pour garer un test dont les prérequis sont indisponibles, distinct de test.todo, qui enregistre des cas pas encore écrits.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Comment exécutez-vous seulement les tests bun:test dont les noms correspondent à un motif, depuis la CLI ?",
    "options": [
      "bun test --only='checkout' n'a aucun effet sur les noms ; le filtrage ne se fait que par chemin de fichier",
      "Il n'y a pas de filtre par nom : vous devez déplacer les tests correspondants dans leur propre fichier",
      "bun test --grep='checkout' fait correspondre les noms de tests avec cette sous-chaîne",
      "bun test --test-name-pattern='checkout' exécute seulement les tests dont le nom complet correspond au motif, ignorant les autres"
    ],
    "correctIndex": 3,
    "explanation": "Le flag --test-name-pattern filtre au moment de l'exécution : les tests dont le nom (éventuellement imbriqué dans des describe) correspond au motif s'exécutent, les autres sont ignorés. Il complète les arguments de chemin de fichier de bun test, qui sélectionnent des fichiers plutôt que des tests individuels dedans.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "NODE_ENV=production, et le projet a .env, .env.local, .env.production et .env.production.local, définissant tous MODE. Aucun MODE n'est dans le shell. Quel fichier gagne sous Bun ?",
    "options": [
      ".env.production.local — le fichier le plus spécifique (.env.<NODE_ENV>.local) a la plus haute priorité parmi les fichiers .env",
      ".env — le fichier de base surcharge toujours les autres",
      ".env.local — les fichiers locaux battent les fichiers spécifiques à l'environnement",
      "Les dépendances sont résolues alphabétiquement, donc .env.production gagne"
    ],
    "correctIndex": 0,
    "explanation": "Bun charge les fichiers .env du moins au plus spécifique, et .env.<NODE_ENV>.local dépasse .env.<NODE_ENV>, .env.local et .env — mais chaque fichier perd toujours face à une variable déjà présente dans le vrai environnement. Un build production doit donc aussi garder NODE_ENV défini dans la plateforme, sans MODE préexistant, pour que cette précédence s'applique.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Une ligne .env dit : export GREETING=\"hi there\"  # un commentaire. Que met Bun dans process.env.GREETING ?",
    "options": [
      "Tout le côté droit y compris le mot-clé export : 'export GREETING=\"hi there\"  # un commentaire'",
      "hi there — le préfixe export est accepté, les guillemets doubles entourants sont retirés, et un commentaire final est ignoré",
      "hi there\"  # un commentaire — les guillemets ne sont retirés qu'à la toute fin de la ligne",
      "undefined, car les lignes commençant par 'export' sont invalides dans l'analyseur dotenv de Bun"
    ],
    "correctIndex": 1,
    "explanation": "Le chargeur dotenv de Bun accepte le préfixe export conventionnel et retire les guillemets simples ou doubles correspondants autour d'une valeur, donc les espaces survivent intacts ; un commentaire # après la valeur n'en fait pas partie. Le résultat est la chaîne simple hi there, identique à écrire GREETING=hi there.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Que fait await Bun.write(Bun.stdout, Bun.file('input.txt')) ?",
    "options": [
      "Écrit la chaîne du chemin du BunFile 'input.txt' sur stdout",
      "Se rejette car Bun.write n'accepte que des destinations sur disque",
      "Diffuse le contenu du fichier vers stdout du processus (le chemin rapide façon cat) et se résout avec le nombre d'octets écrits",
      "Copie input.txt vers un fichier littéralement nommé 'stdout' dans le répertoire de travail"
    ],
    "correctIndex": 2,
    "explanation": "Bun expose stdin, stdout et stderr comme instances BunFile, et Bun.write les accepte comme destinations : écrire un fichier vers Bun.stdout est la façon dont Bun implémente un cat efficace, utilisant sendfile quand disponible au lieu de lire d'abord le fichier en mémoire. La promesse se résout avec le nombre d'octets écrits.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "À quoi sert le FileSink renvoyé par Bun.file(path).writer() ?",
    "options": [
      "Lire un fichier à rebours depuis la fin par blocs",
      "Compresser les données écrites avec zlib avant qu'elles n'atteignent le disque",
      "Supprimer un fichier par incréments en morceaux pour éviter de longues suppressions bloquantes",
      "L'écriture incrémentale : write() met les morceaux en tampon, flush() pousse les octets en tampon vers le disque, et end() vide puis ferme — oublier end() garde le processus en vie sauf appel à unref()"
    ],
    "correctIndex": 3,
    "explanation": "BunFile.writer() donne un FileSink pour ajouter de nombreux morceaux sans rouvrir le fichier à chaque écriture : les morceaux se tamponnent en mémoire (vidage automatique au high water mark), flush() force les octets dehors, et end() finalise. Parce qu'un sink ouvert garde la boucle d'événements en vie par défaut, un end() oublié est une cause classique de 'le processus ne sort pas' ; unref() opt-out.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Dans Bun.$, qu'appeler .quiet() sur une commande shell change-t-il ?",
    "options": [
      "Il supprime l'affichage par défaut de la commande vers stdout/stderr du terminal, tandis que le résultat attendu porte toujours la sortie capturée",
      "Il empêche la commande de tourner du tout et ne fait que l'analyser",
      "Il retire le stderr de la commande de l'objet résultat, gardant seulement stdout",
      "Il fait tourner la commande en arrière-plan sans l'attendre"
    ],
    "correctIndex": 0,
    "explanation": "Une commande $ attendue affiche sa sortie par défaut ; .quiet() désactive cet écho. Le stdout/stderr capturés restent disponibles sur le résultat (et .text(), .json() et .lines() impliquent quiet), donc quiet concerne le bruit du terminal, pas la perte de données.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Bun.$ exécute-t-il votre commande via /bin/sh (ou cmd.exe sous Windows) ?",
    "options": [
      "Oui, il lance le shell de la plateforme et lui remet une chaîne de commande quotée",
      "Seulement pour les commandes simples ; les pipes retombent sur un interpréteur intégré",
      "Non — Bun Shell est un interpréteur intégré façon bash tournant dans le même processus, avec des builtins comme cd, ls, rm et echo, c'est pourquoi il est multiplateforme",
      "Il exécute la commande via PowerShell sur chaque plateforme"
    ],
    "correctIndex": 2,
    "explanation": "Bun Shell n'invoque pas de shell système : il analyse et exécute le template avec son propre interpréteur Rust en processus, échappe les valeurs interpolées comme arguments littéraux uniques (prévenant l'injection de commande), et implémente nativement les commandes courantes pour que les scripts se comportent de même sous Windows, macOS et Linux.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Un Bun Worker lève une exception non attrapée dans son handler onmessage. Que voit le thread principal, par défaut ?",
    "options": [
      "Le thread principal plante avec la même stack trace",
      "Rien : les erreurs worker sont avalées silencieusement sauf si vous sondez errorCount",
      "Le thread principal reçoit un événement 'error' sur l'objet Worker (avec l'erreur/message), et continue de tourner — le worker lui-même est dans un état d'erreur",
      "Bun relance l'erreur dans la prochaine microtâche du thread principal"
    ],
    "correctIndex": 2,
    "explanation": "Les workers suivent le modèle web : une erreur non attrapée dans le code worker remonte comme événement error sur le handle Worker du thread principal plutôt que de faire tomber le processus hôte. Un code qui n'écoute jamais cet événement ignore effectivement les échecs worker, c'est pourquoi les workers longue durée devraient enregistrer un handler d'erreur.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Vous postMessagez une valeur fonction vers un Bun Worker. Que se passe-t-il ?",
    "options": [
      "La fonction est clonée dans le worker et peut y être appelée",
      "La fonction est sérialisée avec toString() et réévaluée dans le worker",
      "Le message est mis en file jusqu'à ce que le worker définisse une fonction globale correspondante",
      "Cela lève une DataCloneError : les fonctions (comme les nœuds DOM) ne sont pas clonables structurellement, donc seules les données peuvent traverser postMessage"
    ],
    "correctIndex": 3,
    "explanation": "postMessage utilise le clonage structuré, qui copie des données simples (objets, tableaux, tableaux typés, Maps, Dates, etc.) mais ne peut pas cloner le comportement : fonctions, symboles et instances de classes avec méthodes ne survivent pas au voyage, et tenter d'envoyer une fonction lève une DataCloneError. Le code worker doit donc être défini dans le propre fichier du worker.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Dans un monorepo workspaces Bun, une dépendance entre vos propres paquets (root dépend de packages/a par nom) — comment packages/a est-il installé dans node_modules ?",
    "options": [
      "Comme un lien symbolique dans node_modules pointant vers packages/a, pour que les éditions de a soient actives sans réinstallation",
      "Comme un tarball téléchargé depuis le registre npm avec la version publiée de a",
      "Comme une copie complète des fichiers de packages/a, rafraîchie seulement à chaque bun install",
      "Il n'est pas installé ; vous devez ajouter manuellement une dépendance file:"
    ],
    "correctIndex": 0,
    "explanation": "Bun lie les paquets workspace locaux dans node_modules comme liens symboliques vers leurs répertoires sources, donc le projet root importe la copie de travail de packages/a plutôt qu'un instantané périmé. Les copies du registre ne servent qu'aux paquets hors workspace.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Que fait un champ \"overrides\" dans le package.json racine pendant bun install ?",
    "options": [
      "Il surcharge les versions de vos devDependencies avec les versions listées là",
      "Il force une version spécifique d'une dépendance (généralement transitive) partout dans l'arborescence, même si la plage d'un paquet parent en demande une autre",
      "Il remplace le lockfile pour ce seul paquet avec la version épinglée",
      "Il fait sauter aux paquets listés sous overrides par bun install"
    ],
    "correctIndex": 1,
    "explanation": "overrides permet au projet racine de dicter la version d'une dépendance — typiquement transitive, que vous ne pouvez pas éditer directement — et l'installateur de Bun résout cette version forcée pour chaque consommateur de l'arborescence. C'est la porte de sortie prise en charge pour, par ex., épingler un paquet transitif vulnérable sur une version corrigée.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Que contrôle l'option root de Bun.build ?",
    "options": [
      "Le répertoire traité comme racine du projet pour calculer les chemins/nommage de sortie, au lieu de l'ancêtre commun des points d'entrée",
      "Le préfixe d'URL prépendu aux imports absolus dans le bundle",
      "Le package.json que Bun.build lit pour son entrée 'main'",
      "Un répertoire sandbox hors duquel Bun.build refuse de lire des fichiers"
    ],
    "correctIndex": 0,
    "explanation": "Par défaut, Bun.build dérive les chemins relatifs de sortie depuis l'ancêtre commun des points d'entrée ; root permet de définir cette base explicitement, ce qui décide comment les points d'entrée imbriqués se mappent dans outdir (pour que src/deep/index.ts puisse émettre deep/index.js plutôt que src/deep/index.js). Il ne change ni la résolution de modules ni les imports.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "En quoi l'option loader de Bun.build diffère-t-elle d'écrire un plugin avec onLoad ?",
    "options": [
      "loader renomme seulement les fichiers de sortie ; les plugins sont requis pour transformer tout contenu de fichier",
      "loader jette le contenu des fichiers et le remplace par des stubs",
      "loader mappe une extension de fichier vers un loader intégré (par ex. { '.md': 'text' }) pour que les imports correspondants utilisent ce loader, tandis que le onLoad d'un plugin reçoit le chemin du fichier et renvoie un contenu/loader arbitraire par fichier",
      "loader doit être combiné avec un plugin : onLoad seul ne peut pas renvoyer un nom de loader"
    ],
    "correctIndex": 2,
    "explanation": "L'option loader est déclarative et basée sur les extensions : elle assigne les loaders intégrés de Bun (text, file, json, toml, etc.) aux extensions. Un plugin est la porte de sortie programmable — son handler onLoad voit chaque chemin correspondant et peut synthétiser un contenu depuis n'importe quoi, ce qu'une carte statique d'extensions ne peut pas faire.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une macro Bun, importée comme import { getHash } from './build-info.ts' avec { type: 'macro' } ?",
    "options": [
      "getHash tourne au moment du bundle sur un thread séparé et sa valeur de retour (attendue) est intégrée dans le bundle à la place de l'appel — la fonction elle-même ne part jamais",
      "getHash est une macro de minifieur que seule la passe minify de Bun.build étend, et seulement dans les builds production",
      "getHash est exécutée à chaque appel au runtime, mais mise en cache par Bun après le premier appel",
      "getHash doit être une fonction pure de ses arguments ; les macros qui font des E/S sont rejetées"
    ],
    "correctIndex": 0,
    "explanation": "Un import macro marque une fonction comme code au moment du bundle : le transpiler de Bun l'appelle pendant le build (les macros peuvent être async et lire des fichiers, lancer git ou fetch), sérialise le résultat compatible JSON, et l'épisse dans l'AST là où l'appel apparaissait. Le code dans node_modules ne peut pas invoquer de macros, mais votre propre code peut les importer depuis des paquets.",
    "docUrl": "https://bun.sh/docs/bundler/macros",
    "topics": [
      "transpiler",
      "bundler"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Vous cross-compilez sur macOS avec bun build --compile --target=bun-linux-x64 ./main.ts. Qu'avez-vous produit ?",
    "options": [
      "Un binaire macOS qui tourne aussi sur Linux via une couche de compatibilité",
      "Un exécutable Linux x86-64 autonome qui tourne sur des machines Linux sans Bun installé — et ne tourne pas sur votre Mac",
      "Un script shell qui télécharge Bun au premier lancement sur tout OS",
      "Un binaire fat contenant à la fois les builds macOS et Linux, sélectionnant au lancement"
    ],
    "correctIndex": 1,
    "explanation": "--target avec --compile sélectionne l'OS/architecture pour lesquels le mono-fichier exécutable est construit : bun-linux-x64 donne un binaire Linux embarquant le runtime Bun, exécutable sur des hôtes Linux sans installation Bun. La cross-compilation sert précisément à produire un artefact que votre machine de build peut être incapable d'exécuter.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Un handler fetch Bun.serve tombe à la fin et renvoie undefined (ne renvoie jamais de Response). Que reçoit le client ?",
    "options": [
      "Une réponse 200 vide sans corps",
      "La requête pend jusqu'à ce que idleTimeout ferme la connexion",
      "Une réponse d'erreur 500 — Bun.serve attend une Response (ou une promesse d'une) depuis fetch, et ne rien renvoyer est une erreur de handler",
      "Bun sert index.html depuis le répertoire de travail en fallback"
    ],
    "correctIndex": 2,
    "explanation": "Le contrat fetch de Bun.serve est Request-en, Response-dehors : renvoyer undefined le viole et Bun répond par une erreur 500 plutôt que de laisser le socket pendre. Le comportement fallthrough appartient à l'objet routes (où fetch est le fallback), pas à un fetch qui ne renvoie rien.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Bun.serve a routes: { '/search': ... }. Une requête arrive pour /search?q=bun. La route correspond-elle ?",
    "options": [
      "Non — l'URL entière y compris la chaîne de requête doit égaler la clé de route",
      "Seulement si fetch renvoie aussi undefined pour cette requête",
      "Seulement avec une route wildcard final '/search*'",
      "Oui — la correspondance de route utilise le pathname, donc la chaîne de requête est ignorée pour la correspondance (lisez-la via new URL(req.url).searchParams)"
    ],
    "correctIndex": 3,
    "explanation": "Les routes correspondent sur le seul composant chemin de la requête ; la chaîne de requête ne participe jamais à la correspondance, c'est pourquoi '/search' correspond à '/search?q=bun' et le handler lit q depuis l'objet URL. Les segments de motif comme :params sont de même extraits du pathname.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing",
      "http-server"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Que fait l'option websocket idleTimeout de Bun.serve (websocket: { idleTimeout: ... }) ?",
    "options": [
      "Ferme les connexions WebSocket qui restent inactives (aucune trame) plus longtemps que le temps configuré, en secondes (0 désactive le timeout)",
      "Retarde le handshake WebSocket jusqu'à l'arrivée du premier message",
      "Met en pause les heartbeats ping/pong entre serveur et client",
      "Limite la durée pendant laquelle un appel ws.send() peut bloquer avant d'abandonner le message"
    ],
    "correctIndex": 0,
    "explanation": "idleTimeout borne la durée pendant laquelle un WebSocket upgradé peut rester silencieux avant que Bun ne le récolte, à l'image de l'idleTimeout HTTP pour les requêtes simples. Les connexions longue durée mais actives ne sont pas affectées ; celles qui se taisent au-delà de la limite sont fermées avec l'événement close habituel.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Vous avez besoin de l'application des clés étrangères SQLite dans bun:sqlite. Qu'est-ce qui est vrai de PRAGMA foreign_keys ?",
    "options": [
      "Il est activé par défaut dès qu'une table déclare une clause REFERENCES",
      "C'est un réglage par connexion désactivé par défaut, donc vous l'activez une fois par Database avec db.exec('PRAGMA foreign_keys = ON')",
      "Il doit être écrit dans l'en-tête du fichier de base par la CLI sqlite3 avant que Bun puisse l'utiliser",
      "Bun l'active automatiquement pour les bases ouvertes avec { strict: true }"
    ],
    "correctIndex": 1,
    "explanation": "SQLite garde l'application des clés étrangères désactivée par défaut pour compatibilité historique, et le pragma est un état par connexion, pas une propriété stockée dans le fichier. Une app bun:sqlite qui compte sur REFERENCES pour l'intégrité doit exécuter PRAGMA foreign_keys = ON sur sa connexion (une transaction/appel db.exec), ou appliquer les vérifications dans le code.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Dans bun:sqlite, quelles valeurs JavaScript reviennent pour les colonnes INTEGER, REAL et NULL ?",
    "options": [
      "INTEGER en chaîne, REAL en chaîne, NULL en undefined",
      "INTEGER et REAL en chaînes, NULL en null, donc les appelants doivent analyser les nombres eux-mêmes",
      "INTEGER et REAL en numbers JavaScript, et SQL NULL en null (pas undefined) — les BLOB sont l'exception, arrivant en Uint8Array",
      "INTEGER en number, REAL en number seulement jusqu'à dépasser 2^53, puis en chaîne"
    ],
    "correctIndex": 2,
    "explanation": "bun:sqlite mappe les classes de stockage SQLite vers des types JS naturels : entiers et réels deviennent des numbers, le texte devient des chaînes, NULL devient null, et les BLOB deviennent Uint8Array. Parce que null est distinct d'undefined ici, 'v === null' est le test fiable du SQL NULL sur les lignes renvoyées.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Vous déclarez un argument FFI comme 'cstring' et passez une chaîne JavaScript. Que fait bun:ffi d'elle ?",
    "options": [
      "Il passe un pointeur vers le stockage UTF-16 interne de la chaîne JS, que la fonction C peut conserver après retour",
      "Il rejette les chaînes et exige un Uint8Array d'octets ASCII",
      "Il interne la chaîne comme un littéral de chaîne C, remettant un pointeur partagé permanent",
      "Il encode la chaîne en UTF-8 dans un tampon temporaire terminé par NUL qui vit pendant l'appel et est libéré ensuite — le côté C ne doit pas conserver le pointeur"
    ],
    "correctIndex": 3,
    "explanation": "Passer une chaîne JS à un paramètre cstring fait marshaler par Bun une copie temporaire UTF-8 terminée par NUL pour l'appel et la libérer au retour de l'appel. Le code C qui met le char* de côté pour plus tard lit donc une mémoire libérée ; les chaînes persistantes doivent être allouées et gérées explicitement (par exemple avec un ArrayBuffer inscriptible que vous contrôlez).",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "dlopen('./missing.so', { f: {...} }) depuis bun:ffi, où missing.so n'existe pas. Quand l'échec se manifeste-t-il ?",
    "options": [
      "Immédiatement : dlopen lève une erreur au chargement car la bibliothèque ne peut pas être ouverte — l'accès aux symboles n'est jamais atteint",
      "Paresseusement, au premier appel via lib.symbols.f",
      "Seulement quand lib.close() est appelé",
      "Jamais : Bun substitue des fonctions stubs vides pour les bibliothèques manquantes"
    ],
    "correctIndex": 0,
    "explanation": "dlopen ouvre réellement la bibliothèque partagée, donc un chemin manquant ou non chargeable échoue là avec une erreur levée. Ce comportement fail-fast explique pourquoi la résolution de chemin (relative au répertoire de travail, ou absolue) compte au démarrage plutôt qu'au premier appel natif.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Sous Bun, import { readFileSync } from 'fs' (sans préfixe node:) fonctionne-t-il ?",
    "options": [
      "Non — Bun n'honore que le préfixe node: et traite le 'fs' nu comme un paquet npm nommé fs",
      "Oui — les noms builtins nus comme 'fs', 'path' et 'events' se résolvent vers les mêmes builtins que leurs formes préfixées node: (le préfixe rend juste l'intention explicite et contourne l'ombre de node_modules)",
      "Seulement dans les fichiers CommonJS utilisant require('fs')",
      "Seulement dans la sortie bundleée ; bun run rejette les builtins non préfixés"
    ],
    "correctIndex": 1,
    "explanation": "Bun résout les builtins Node avec ou sans le préfixe node:, à l'image du comportement propre de Node pour les noms de modules core. Le préfixe reste une bonne pratique car il sélectionne sans ambiguïté le builtin face à tout paquet userland portant par hasard le même nom.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Que vous donne l'attente de once(emitter, 'event') depuis node:events sous Bun ?",
    "options": [
      "Une promesse qui se résout avec les infos d'enregistrement 'newListener' de l'émetteur la prochaine fois qu'un listener est ajouté",
      "Un tableau de toutes les valeurs avec lesquelles l'événement a jamais été émis, mises en file depuis le démarrage du processus",
      "Une promesse se résolvant en un tableau des arguments de la prochaine émission de 'event' — l'équivalent basé sur les promesses d'emitter.once, rejetant si l'émetteur erreur d'abord",
      "L'émetteur lui-même, renvoyé de façon synchrone pour chaînage"
    ],
    "correctIndex": 2,
    "explanation": "once() de node:events enveloppe l'API callback d'EventEmitter dans une promesse : elle se résout avec le tableau des arguments de la prochaine émission et se rejette sur une émission 'error', pour que le code async puisse await les événements sans constructeurs Promise faits main. Bun implémente la même sémantique Node.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Migration d'une app Node ESM qui utilisait __dirname via fileURLToPath(import.meta.url) : que change Bun ?",
    "options": [
      "__dirname reste undefined en ESM ; le contournement fileURLToPath doit être gardé tel quel",
      "Bun supprime entièrement __dirname et seul import.meta.dir existe",
      "__dirname fonctionne seulement dans les fichiers CommonJS ; les fichiers ESM doivent utiliser import.meta.dirname (orthographe Node 21+)",
      "Bun fournit __dirname (et __filename) comme globaux dans les modules y compris ESM, donc le code migré peut les utiliser directement — bien que import.meta.dir reste l'orthographe portable"
    ],
    "correctIndex": 3,
    "explanation": "Contrairement à l'ESM de Node, Bun injecte les familiers globaux __dirname/__filename dans les modules, c'est pourquoi beaucoup de code de l'ère CJS tourne sans modification. import.meta.dir est l'équivalent standardisé et la meilleure habitude à long terme, mais la migration n'exige pas de réécrire chaque usage de __dirname.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "migration-from-node",
      "node-compatibility"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Que vous donne l'exécution de `bun` simple sans arguments (et sans script TTY), comme cible de migration pour `node` ?",
    "options": [
      "Un REPL interactif évaluant JavaScript/TypeScript avec les globaux Bun disponibles — l'analogue direct de l'ouverture du REPL de node",
      "Une erreur d'usage listant les sous-commandes, car bun exige un argument de fichier",
      "Un processus blanc qui sort immédiatement avec le code 0",
      "L'UI watch du bundler Bun"
    ],
    "correctIndex": 0,
    "explanation": "`bun` nu ouvre le REPL de Bun, à l'image de `node` nu : vous pouvez évaluer des expressions, essayer Bun.file/Bun.$ en interactif, et importer des modules. C'est le contrôle de santé le plus rapide lors d'une migration, avant de toucher aux fichiers du projet.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Les options de scan Bun.Glob incluent onlyFiles. Quelle est sa valeur par défaut, et que change onlyFiles: false ?",
    "options": [
      "Par défaut false ; les répertoires sont inclus sauf si vous optez pour des résultats fichiers seuls",
      "Par défaut true ; scan() ne renvoie que des fichiers, et onlyFiles: false renvoie en plus les répertoires correspondants comme entrées",
      "Par défaut true, mais onlyFiles: false fait renvoyer à scan() des chemins absolus à la place",
      "onlyFiles contrôle si les dotfiles cachés sont scannés, indépendamment des répertoires"
    ],
    "correctIndex": 1,
    "explanation": "onlyFiles vaut true par défaut, donc un scan ne produit que des fichiers — les noms de répertoires correspondants sont traversés mais pas émis. Le passer à false inclut les répertoires eux-mêmes dans les résultats, ce que vous voulez quand le motif vise à énumérer un arbre plutôt que ses seules feuilles. Les dotfiles sont gouvernés séparément par l'option dot.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Dans les motifs étendus de Bun.Glob, que signifient les préfixes de '@(a|b)', '+(a|b)', '?(a|b)' et '!(a|b)' ?",
    "options": [
      "Ils sont littéraux : les parenthèses dans un motif sont toujours des caractères littéraux",
      "Ils ne fonctionnent que dans scan(), jamais dans match()",
      "@(a|b) correspond à exactement l'un de a/b, +(a|b) à un ou plusieurs, ?(a|b) à zéro ou un, et !(a|b) correspond à tout dans le segment sauf a/b",
      "Ce sont des groupes de capture regex, et match() renvoie le texte capturé"
    ],
    "correctIndex": 2,
    "explanation": "Bun.Glob prend en charge les quantificateurs façon extglob : un ?, *, +, @ ou ! juste avant une alternance parenthésée dit combien d'alternatives peuvent apparaître — @ est exactement un, + est un-ou-plus, ? est zéro-ou-un, et ! nie. Les parenthèses nues sans tel préfixe sont littérales, et match() renvoie toujours un booléen, jamais de captures.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "package.json contient \"imports\": { \"#util\": \"./src/util.ts\" }. Que fait import x from '#util' sous Bun ?",
    "options": [
      "Échoue : les spécificateurs préfixés # ne sont que pour les paths TypeScript, pas les imports package.json",
      "Importe util.ts depuis node_modules sous le nom scopé #util",
      "Résout le mapping de sous-chemin privé relativement au package.json contenant le champ imports, chargeant ./src/util.ts",
      "Traite '#util' comme un fragment d'URL et renvoie un module vide"
    ],
    "correctIndex": 2,
    "explanation": "Le champ imports définit des mappings de sous-chemins privés (spécificateurs commençant par #) scopés au paquet qui les déclare. Bun résout '#util' via cette carte vers ./src/util.ts, donnant un alias interne au paquet qu'aucun consommateur aval ne peut importer — la réponse standardisée aux paths tsconfig nus pour les imports intra-paquet.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Contrairement à Node ESM (qui le rejette), que fait import { x } from './util.ts' sous Bun ?",
    "options": [
      "Charge ./util.ts directement : Bun accepte les extensions explicites .ts/.tsx, transpile le fichier, et n'a pas besoin de sondage d'extensions pour ce spécificateur",
      "Erreur avec ERR_UNKNOWN_FILE_EXTENSION, car Bun exige des imports sans extension",
      "Charge util.ts seulement quand le fichier importateur est aussi en TypeScript",
      "Redirige vers util.js si util.ts et util.js existent tous deux"
    ],
    "correctIndex": 0,
    "explanation": "Bun permet (et sa doc utilise habituellement) des extensions TypeScript explicites dans les spécificateurs d'import lors de l'exécution directe de sources — ni sondage, ni passe compilateur. Un ESM Node pur refuserait d'emblée l'extension .ts, donc du code écrit pour `bun run` n'est pas toujours exécutable sous node simple sans loader.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution",
      "typescript"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Qu'est-ce qu'import.meta.main dans Bun, et où vaut-il true ?",
    "options": [
      "true quand le module est le point d'entrée exécuté (bun run entry.ts), et false dans les modules que ce point d'entrée importe",
      "true dans tout module dont le nom de fichier contient 'main'",
      "Un objet décrivant la boucle d'événements du thread principal",
      "true seulement quand NODE_ENV n'est pas production"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.main est le test de point d'entrée de Bun : il vaut true seulement dans le module de plus haut niveau depuis lequel le processus bun a démarré, et false dans tout ce que ce module importe. Cela rend idiomatique le garde 'exécuter comme script vs importer comme bibliothèque' — if (import.meta.main) { /* code CLI */ } — sans comparer import.meta.path à Bun.main à la main.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Un namespace TypeScript contenant des valeurs, namespace NS { export const x = 1; }, est exécuté par Bun. Qu'existe-t-il au runtime ?",
    "options": [
      "Rien : les namespaces sont entièrement effacés, comme les interfaces",
      "Seulement une déclaration ambiante, accessible seulement via les types NS.x",
      "Un véritable objet JavaScript NS avec x === 1 : les namespaces contenant des valeurs émettent du code runtime, l'analogue namespace des enums",
      "Une classe nommée NS qui doit être instanciée avant de pouvoir lire x"
    ],
    "correctIndex": 2,
    "explanation": "Les namespaces contenant des valeurs ne sont pas de la syntaxe type-only, donc le transpiler émet un objet (fusionné via une IIFE dans la sortie classique) contenant les valeurs exportées — exactement comme les enums, et contrairement aux interfaces ou alias qui disparaissent. Les namespaces type-only, en revanche, ne laissent rien derrière.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Un hook beforeEach est déclaré dans describe('A', ...) dans bun:test. Quels tests enveloppe-t-il ?",
    "options": [
      "Chaque test du fichier, quel que soit le describe",
      "Seulement le premier test déclaré après lui dans ce describe",
      "Les tests ensuite marqués concurrent dans le même fichier",
      "Seulement les tests dans describe('A') (y compris les describes imbriqués) — les tests dans des describes frères sont inchangés"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks enregistrés dans un bloc describe sont scopés au sous-arbre de ce bloc : ils tournent autour de chaque test de 'A' et de ses describes imbriqués, mais pas autour des tests des autres describes du même fichier. Déclarer le hook au niveau fichier est ce qui le rend applicable à tout le fichier.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Dans Bun.$, que fait $.env({ FOO: 'bar' }) (appelé sur la fonction $ elle-même, pas une seule commande) ?",
    "options": [
      "Change l'environnement par défaut pour toutes les commandes $ suivantes (un .env({...}) par commande le surcharge toujours pour cette commande), sans muter process.env",
      "Définit FOO dans process.env pour tout le processus Bun, définitivement",
      "N'affecte que la commande suivante, puis revient à process.env",
      "Passe FOO comme argument de ligne de commande au prochain builtin du shell"
    ],
    "correctIndex": 0,
    "explanation": "$.env() définit l'environnement ambiant de Bun Shell : les commandes en héritent par défaut (au lieu d'une copie de process.env), un .env() chaîné sur une commande le surcharge localement, et $.env() sans arguments le réinitialise. Il n'écrit pas dans process.env lui-même.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Bun.file('data.json', { type: 'application/json' }) — que change le deuxième argument ?",
    "options": [
      "Il force Bun.file à analyser le fichier comme JSON immédiatement",
      "Il ne fait rien sauf si le fichier existe aussi ; type est ignoré pour les fichiers manquants",
      "Il surcharge le type MIME deviné depuis l'extension, pour que f.type rapporte application/json (avec charset ajouté selon pertinence) quel que soit le nom réel du fichier",
      "Il définit le Content-Type que Bun utilisera quand le fichier sera réécrit avec Bun.write"
    ],
    "correctIndex": 2,
    "explanation": "file.type est normalement deviné depuis l'extension du chemin (avec repli sur text/plain;charset=utf-8), et l'option { type } surcharge cette devinette — l'astuce standard pour les fichiers temporaires sans extension ou les payloads dont vous connaissez le vrai type. Il affecte le type rapporté du BunFile (et donc les en-têtes Response construits depuis lui), pas la façon dont les octets sont lus.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Dans un template Bun.$ vous voulez une substitution de commande : la sortie d'une commande insérée dans une autre. Quelle syntaxe fonctionne ?",
    "options": [
      "La substitution par backticks comme en bash : $`echo `echo hi`` (backticks imbriqués)",
      "La syntaxe $(...), par ex. $`echo $(printf hi)` — Bun utilise les chaînes brutes du template, donc les backticks imbriqués sont du texte littéral, pas une substitution",
      "${$`echo hi`.text()} est le seul mécanisme de substitution",
      "Les deux fonctionnent à l'identique ; Bun analyse les backticks imbriqués comme substitution"
    ],
    "correctIndex": 1,
    "explanation": "Bun Shell suit la substitution de commande $(...) de bash, insérant la sortie de la commande interne comme texte (donc REV=$(git rev-parse HEAD) fonctionne dans un script $ multiligne). Les backticks imbriqués ne peuvent pas fonctionner car $ reçoit les chaînes brutes du template — les délimiteurs qu'il faudrait pour la substitution terminent le template externe.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Un Bun Worker et le thread principal déclarent tous deux let counter = 0. Si le thread principal incrémente sa copie, que voit le counter du worker ?",
    "options": [
      "La valeur mise à jour : les workers partagent le heap du thread principal par défaut",
      "La valeur mise à jour, mais seulement après que le prochain aller-retour postMessage synchronise la mémoire",
      "0, inchangé : chaque Worker tourne dans son propre realm/heap, et les valeurs ne traversent que par des messages (clonés structurellement) — il n'y a pas d'état mutable partagé",
      "Quelle que soit la valeur que le worker a déclarée en dernier dans son propre fichier, partagée via process.env"
    ],
    "correctIndex": 2,
    "explanation": "Les workers sont des contextes isolés avec leurs propres globaux et heap ; le seul pont est le clonage structuré de postMessage, qui copie les données (ou transfère les buffers). Incrémenter une variable de même nom sur le thread principal n'a donc aucun effet dans le worker — l'état doit être envoyé explicitement avec chaque message.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Le package.json racine déclare \"workspaces\": [\"packages/*\"]. Que dit cela à l'installateur de Bun ?",
    "options": [
      "Chaque répertoire correspondant à packages/* est un paquet workspace : ses dépendances sont installées depuis la racine, et les paquets sont liés dans node_modules par nom",
      "Seul packages/a est un workspace ; le glob est invalide et l'installation traite le reste comme des dépendances prod",
      "Bun publiera chaque paquet correspondant au registre lors de l'installation",
      "Le glob est ignoré par Bun ; les workspaces doivent être listés un par un"
    ],
    "correctIndex": 0,
    "explanation": "Le tableau workspaces (globs autorisés) enregistre chaque répertoire correspondant comme paquet membre : un bun install racine installe l'union des dépendances de tous les membres dans le node_modules racine hoisté et lie les membres par nom. Les membres partagent aussi un seul lockfile à la racine.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Bun.build reçoit format: 'iife' (avec un globalName). Quelle forme prend le bundle de sortie ?",
    "options": [
      "Un bundle CommonJS qui assigne module.exports",
      "Un bundle ESM avec des instructions import/export, découpé par point d'entrée",
      "Un seul fichier enveloppé dans une expression de fonction immédiatement invoquée, exposant ses exports comme propriétés du global nommé (par ex. window continuity pour les balises <script> classiques), avec les noms de plus haut niveau gardés privés",
      "Un bundle qui ne peut pas tourner sans loader, comme les modules .wasm"
    ],
    "correctIndex": 2,
    "explanation": "Le format IIFE est pour les environnements sans système de modules : Bun enveloppe tout le bundle dans (function(){ ... })() pour que les déclarations internes ne puissent pas entrer en collision avec la page, et globalName nomme l'objet auquel les exports du point d'entrée sont attachés. C'est le pendant script navigateur legacy des formats esm et cjs.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Avec le runtime JSX classique (jsx: { runtime: 'classic' }), qu'émet le transpiler de Bun pour <div>hi</div> ?",
    "options": [
      "Un appel DOM natif comme document.createElement('div')",
      "Des appels à la factory/fragment configurés, par défaut React.createElement('div', null, 'hi'), exigeant que React (ou votre factory) soit en portée",
      "Des chaînes HTML statiques concaténées au moment du build",
      "Un appel au helper jsx() du runtime automatic importé depuis react/jsx-runtime"
    ],
    "correctIndex": 1,
    "explanation": "Runtime classique signifie sémantique classique : JSX compile en appels factory — React.createElement et React.Fragment par défaut, ou ce que configurent jsx.factory/jsx.fragment — et cet identifiant doit exister au runtime. Le runtime automatic émet à la place des appels jsx() importés depuis un module jsx-runtime, ce que décrivent les options sœurs de 446.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "bun build --compile transforme server.ts en un seul exécutable. Que devez-vous faire d'autre pour un fichier data.txt que l'app lit au runtime via Bun.file('./data.txt') ?",
    "options": [
      "Rien : --compile embarque tout le répertoire du projet, y compris data.txt, dans le binaire",
      "Rien, si data.txt est importé quelque part dans le bundle ; sinon placez/importez-le pour qu'il soit bundleé — les fichiers seulement lus depuis le disque par chemin ne sont pas embarqués automatiquement",
      "Rien : les exécutables compilés lisent les fichiers voisins depuis le chemin d'origine de la machine de build",
      "--compile échoue sauf si chaque fichier lu au runtime est listé dans files de package.json"
    ],
    "correctIndex": 1,
    "explanation": "Un exécutable compilé embarque le JavaScript bundleé (et les actifs tirés via le graphe de modules, comme les fichiers/textes importés), mais un fichier ouvert par chemin au runtime doit exister à côté du binaire sur la machine cible. Déployer seulement le binaire ne fonctionne donc que si de tels fichiers sont importés dans le bundle ou livrés à côté.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "filesystem"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Un handler fetch Bun.serve renvoie new Response(readableStream) où le stream met en file des morceaux au fil du temps. Que vit le client ?",
    "options": [
      "Les morceaux diffusés progressivement dès leur mise en file (transfert chunked), sans que Bun mette tout le corps en tampon d'abord",
      "Bun rejette les corps de Response non-chaîne/non-BunFile avec un 500",
      "Bun collecte tout le stream avant d'envoyer quoi que ce soit, annulant le streaming",
      "Seul le premier morceau est envoyé ; les autres sont abandonnés quand le handler renvoie"
    ],
    "correctIndex": 0,
    "explanation": "Un ReadableStream est un corps de Response valide dans Bun.serve : le runtime pompe tout ce que le stream met en file directement vers le socket, donc les corps longue durée ou produits par générateur atteignent le client par incréments. C'est — plutôt que renvoyer une chaîne pré-construite — le chemin de réponse en streaming sur les API web-standard de Bun.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server",
      "workers-and-streams"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "routes: { '/greet/:name': ... } reçoit GET /greet/Jane%20Doe. Que vaut req.params.name ?",
    "options": [
      "'Jane%20Doe' — les params sont des tranches brutes du pathname",
      "'Jane Doe' — les params de route extraits par Bun sont décodés en URL avant que vous les lisiez",
      "'Jane+Doe' — %20 est converti en signe plus",
      "undefined : les caractères encodés font échouer la correspondance de la route, retombant sur fetch"
    ],
    "correctIndex": 1,
    "explanation": "Bun décode les paramètres de chemin quand il remplit req.params, donc %20 arrive comme un vrai espace et %2F arriverait comme un slash dans la valeur du segment unique. Les applications qui ont besoin de la forme brute peuvent la relire depuis new URL(req.url).pathname, mais la valeur de param documentée est la décodée.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Dans un handler fetch HTTP simple (non-WebSocket) de Bun.serve, comment diffusez-vous à chaque socket abonné au topic 'news' ?",
    "options": [
      "ws.publish('news', msg) — appelable depuis tout handler, y compris fetch",
      "server.publish('news', msg) sur l'objet serveur Bun.serve ; ws.publish est l'équivalent disponible dans un handler websocket pour le contexte d'un socket",
      "Bun.publish('news', msg) sur le global Bun",
      "Il n'y a pas de diffusion côté serveur ; chaque socket doit être suivi et alimenté individuellement"
    ],
    "correctIndex": 2,
    "explanation": "server.publish(topic, data) envoie à tous les abonnés du topic depuis l'extérieur d'un handler de socket — le pendant handler HTTP (ou code simple) de ws.publish dans les callbacks websocket. Les deux diffusent sur les abonnements pub/sub de Bun sans que vous suiviez les objets socket individuels.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets",
      "http-server"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "bun run app.ts alpha beta, et app.ts contient console.log(JSON.stringify(Bun.argv.slice(2))). Qu'est-ce qui s'affiche ?",
    "options": [
      "\"bun run app.ts alpha beta\" — slice(2) garde la ligne de commande complète",
      "\"alpha\" — slice(2) garde seulement le premier argument utilisateur",
      "\"app.ts alpha beta\" — slice(2) ne retire que node/bun et run",
      "[\"alpha\",\"beta\"] — Bun.argv vaut [bunPath, scriptPath, ...userArgs], donc slice(2) est exactement les arguments fournis par l'utilisateur"
    ],
    "correctIndex": 3,
    "explanation": "Bun.argv[0] est l'exécutable bun, Bun.argv[1] est le chemin du script d'entrée, et les arguments propres de l'utilisateur suivent — c'est pourquoi argv.slice(2) est l'idiome standard pour les flags CLI et les positionnels. JSON.stringify de cette tranche affiche [\"alpha\",\"beta\"] et rien d'autre.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "app.ts : import './lib.ts'; console.log('app', import.meta.main);  lib.ts : console.log('lib', import.meta.main); — exécuter bun run app.ts affiche :",
    "options": [
      "lib false, puis app true — les imports s'évaluent avant le corps propre du module d'entrée, et import.meta.main vaut true seulement dans le module point d'entrée",
      "app true, puis lib false",
      "lib true, puis app true — main se propage aux imports",
      "app false, puis lib false — import.meta.main vaut toujours false sous bun run"
    ],
    "correctIndex": 0,
    "explanation": "L'évaluation de module exécute lib.ts d'abord, où import.meta.main vaut false car lib.ts a été importé, pas lancé ; le module d'entrée app.ts exécute ensuite son corps avec import.meta.main === true. Cette asymétrie est exactement ce sur quoi repose le motif 'if (import.meta.main) run CLI'.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "class P { constructor(private x: number) {} } const p = new P(5); console.log(p.x); — sous bun run cela affiche :",
    "options": [
      "undefined, car les propriétés de paramètres privées sont effacées comme les autres syntaxes de type",
      "5 — la propriété de paramètre génère this.x = x au runtime, et le private de TypeScript est une restriction uniquement à la compilation que Bun n'applique pas",
      "Une TypeError : x n'est pas accessible hors de la classe",
      "5 seulement après ajout d'un getter, car Bun émet des champs privés #x"
    ],
    "correctIndex": 1,
    "explanation": "Les propriétés de paramètres sont l'exception à l'effacement : Bun émet une vraie affectation this.x = x, donc la propriété existe et contient 5. Le mot-clé private, en revanche, est purement une règle d'accès au niveau tsc, donc lire p.x dans une exécution façon JavaScript simple fonctionne — aucun #field n'est créé.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "const arr = [1, 2] as const; arr.push(3); console.log(arr.join(',')); — sous bun run cela affiche :",
    "options": [
      "1,2 — as const fige le tableau, donc push ne fait silencieusement rien",
      "Une erreur au démarrage : Bun vérifie les types as const et rejette push sur un tuple readonly",
      "1,2,3 — as const est effacé au runtime (le tableau est un tableau mutable simple), et Bun ne vérifie pas les types du push",
      "1,2,3,undefined — push ajoute mais join expose un trou"
    ],
    "correctIndex": 2,
    "explanation": "as const restreint seulement le type à un tuple readonly ; au runtime il n'émet rien, laissant un tableau ordinaire que push peut muter. tsc signalerait le push, mais Bun ne fait que transpiler, donc le programme tourne et affiche 1,2,3. Rien n'est figé — il faudrait Object.freeze pour cela.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "let ran = false; test.skip('later', () => { ran = true; }); — après bun test, ran vaut et le test est rapporté comme :",
    "options": [
      "true, et échoué car les tests ignorés exécutent quand même leurs corps",
      "true, et réussi — skip cache seulement le test du résumé",
      "undefined au point de l'assertion car le fichier est ignoré en entier",
      "false, et rapporté comme ignoré — le callback n'est jamais invoqué"
    ],
    "correctIndex": 3,
    "explanation": "test.skip enregistre le cas sans le lancer : bun test le compte comme ignoré et le corps — y compris l'affectation ran = true — ne s'exécute jamais. C'est la différence avec un test qui tourne puis est ignoré, et avec les cas test.todo jamais écrits.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "bun test --test-name-pattern='add' sur un fichier avec test('add works', ...) (réussi) et test('delete works', () => { throw ... }) — que se passe-t-il ?",
    "options": [
      "Seul 'add works' tourne et réussit ; 'delete works' est ignoré par le filtre de nom, donc l'exécution sort avec 0",
      "Les deux tournent ; le filtre ne renomme que la sortie, donc le test qui lève fait échouer l'exécution",
      "Aucun ne tourne, car --test-name-pattern exige aussi un argument de fichier",
      "'delete works' tourne d'abord alphabétiquement quel que soit le motif"
    ],
    "correctIndex": 0,
    "explanation": "Le motif de nom sélectionne les tests avant l'exécution : 'add works' correspond et réussit, 'delete works' ne correspond pas et est rapporté ignoré, donc son throw n'a jamais lieu et le code de sortie ne reflète que les tests sélectionnés. La sélection par chemin de fichier et par motif de nom se composent : le chemin choisit les fichiers, le motif choisit les tests dedans.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": ".env contient la ligne : export GREETING=\"hi there\" — et app.ts journalise process.env.GREETING sous bun run. Cela affiche :",
    "options": [
      "export GREETING=\"hi there\" — la ligne est prise littéralement",
      "hi there — export est accepté, les guillemets sont retirés, et l'espace interne est préservé",
      "\"hi there\" y compris les caractères guillemets",
      "undefined — les lignes commençant par export sont sautées par l'analyseur de Bun"
    ],
    "correctIndex": 1,
    "explanation": "L'analyseur dotenv de Bun accepte le préfixe export conventionnel et retire une couche de guillemets correspondants autour de la valeur, donc l'espace intérieur survit et les guillemets non. Le résultat est la chaîne nue hi there, exactement comme si la ligne disait GREETING=hi there.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "const out = await $`echo $FOO`.env({ ...process.env, FOO: 'bar' }).text(); console.log(out); — avec FOO non défini dans le shell, cela affiche :",
    "options": [
      "bar — .env({...}) sur cette seule commande fournit FOO=bar à son environnement, surchargeant le process.env hérité pour cette commande",
      "(ligne vide) — les variables shell dans les templates $ viennent toujours du texte littéral du template, pas de .env()",
      "Une erreur : .env() ne peut être appelé que sur la fonction $ elle-même, pas par commande",
      "$FOO — le shell échoue le nom de variable non étendu"
    ],
    "correctIndex": 0,
    "explanation": "Un .env({...}) par commande remplace l'environnement avec lequel cette seule commande démarre, donc echo voit FOO=bar même si le processus parent n'a pas de FOO. Étaler process.env d'abord est le motif habituel quand on veut héritage plus surcharges ; le process.env parent lui-même est intact.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "hi.txt contient exactement hi (2 octets). const n = await Bun.write(Bun.stdout, Bun.file('hi.txt')); console.log('bytes:', n); — sortie :",
    "options": [
      "Rien sur stdout sauf 'bytes: 2' comme valeur de retour affichée par le runtime",
      "Une erreur levée de façon synchrone car Bun.stdout est en lecture seule comme destination",
      "hi.txt affiché sur stdout, et bytes: 2 journalisé",
      "hi écrit sur stdout par Bun.write, exécutant la ligne de log bytes: 2 — n se résout aux 2 octets écrits"
    ],
    "correctIndex": 3,
    "explanation": "Bun.write accepte Bun.stdout comme destination et y diffuse le BunFile (le chemin cat soutenu par sendfile), se résolvant avec le nombre d'octets écrits. Le terminal montre donc hi issu de l'écriture elle-même, suivi de la ligne console.log rapportant 2.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "const w = Bun.file('out.txt').writer(); w.write('a'); w.write('b'); w.end(); — ensuite out.txt contient :",
    "options": [
      "ab — le FileSink tamponne les deux écritures et end() vide puis ferme le fichier avec les deux morceaux dans l'ordre",
      "seulement b — chaque write() remplace le contenu en tampon",
      "a — seul le premier morceau est vidé ; end() jette le reste",
      "Un fichier vide — write() exige await avant que quoi que ce soit soit tamponné"
    ],
    "correctIndex": 0,
    "explanation": "FileSink.write() ajoute des morceaux à son tampon interne (vidage automatique au high-water mark), et end() vide ce qui reste et ferme le fichier. Deux écritures suivies de end() produisent donc la concaténation ab, sans rouvrir le fichier entre les morceaux.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "console.log(Bun.file('blob', { type: 'application/json' }).type); — affiche :",
    "options": [
      "text/plain;charset=utf-8 — l'option { type } est ignorée pour les chemins sans extension",
      "application/json;charset=utf-8 — l'option de type explicite surcharge la devinette basée sur l'extension (dont le repli serait text/plain)",
      "application/json — exactement, sans jamais de charset ajouté",
      "undefined — type n'est disponible qu'après lecture du fichier"
    ],
    "correctIndex": 1,
    "explanation": "Le deuxième argument de Bun.file surcharge le type MIME deviné depuis l'extension ; Bun rapporte le type fourni avec son suffixe charset, comme dans l'exemple de sa propre documentation (\"application/json;charset=utf-8\"). Sans l'option, un chemin sans extension retombe sur text/plain;charset=utf-8.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "const r = await $`echo hi`.quiet(); console.log(JSON.stringify(r.stdout.toString())); — le terminal montre :",
    "options": [
      "hi affiché par la commande shell, puis la ligne JSON — quiet() est un no-op quand on l'attend",
      "Rien du tout : quiet() jette aussi le stdout capturé sur le résultat",
      "Juste \"hi\\n\" journalisé — l'écho propre de la commande est supprimé par quiet(), mais r.stdout contient toujours hi plus le saut de ligne",
      "Une erreur : quiet() ne peut pas être combiné avec la déstructuration de stdout"
    ],
    "correctIndex": 2,
    "explanation": "quiet() empêche seulement Bun Shell d'échoer la sortie de la commande à votre terminal ; le résultat attendu porte toujours stdout comme Buffer. La seule sortie est donc la ligne JSON.stringify, montrant \"hi\\n\" — notez que le saut de ligne final est présent dans le buffer brut (seul .text() le trime).",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "const data = await $`echo '{\"n\": 5}'`.json(); console.log(data.n); — affiche :",
    "options": [
      "{\"n\": 5} — .json() renvoie la chaîne stdout brute à analyser vous-même",
      "undefined — .json() lit le dernier package.json au lieu de stdout",
      "Une erreur : la sortie shell avec guillemets ne peut pas être analysée en JSON par Bun",
      "5 — .json() analyse stdout comme JSON et le trimming façon .text() ne s'applique pas"
    ],
    "correctIndex": 3,
    "explanation": "Le .json() de Bun Shell lit le stdout de la commande et l'analyse comme JSON, renvoyant l'objet résultant, donc data.n vaut le nombre 5. C'est le pendant shell de .text() (chaîne) et .blob() (Blob), et comme eux il implique une sortie quiet.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "w1.ts et w2.ts contiennent chacun : let n = 0; self.onmessage = () => { n++; self.postMessage(n); }; Le principal poste aux deux workers, puis reposte au premier. Les réponses sont :",
    "options": [
      "1 depuis w1, 1 depuis w2, puis 2 depuis w1 — chaque worker a son propre n partant de 0",
      "1, 2, 3 — les workers partagent un compteur via le heap du thread principal",
      "1, 1, 1 — postMessage copie n par valeur donc les incréments ne s'accumulent jamais",
      "w2 ne répond jamais : seul le worker créé en premier reçoit des messages"
    ],
    "correctIndex": 0,
    "explanation": "Chaque Worker est un realm isolé avec sa propre copie de n. Le premier post monte le compteur privé de chaque worker à 1 ; le second post vers w1 monte seulement le compteur de w1 à 2, tandis que w2 reste à 1. Partager un tel compteur exigerait d'envoyer la valeur aller-retour dans les messages.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Monorepo : packages/a/package.json vaut { \"name\": \"a\", \"version\": \"1.0.0\", \"main\": \"index.js\" }, root dépend de \"a\": \"*\", et vous lancez bun install puis import x from 'a'. Qu'est-ce qui se charge ?",
    "options": [
      "Le tarball publié a@1.0.0 téléchargé depuis le registre",
      "packages/a/index.js via le lien symbolique node_modules/a que Bun crée pour le paquet workspace local",
      "Une erreur jusqu'à publication de a, car les workspaces ne peuvent pas satisfaire des plages du registre",
      "node_modules/a/index.js comme copie dure rafraîchie à l'installation"
    ],
    "correctIndex": 1,
    "explanation": "Parce que a est membre du workspace (matché par la déclaration workspaces de root/la disposition de plus haut niveau), Bun l'installe comme lien symbolique de node_modules/a vers packages/a plutôt que de récupérer une copie du registre. Les éditions dans packages/a sont donc actives dans le projet root sans réinstallation.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Le package.json racine a \"overrides\": { \"lodash\": \"4.17.21\" } et une dépendance exige lodash ^3.0.0. Après bun install, le lodash dans node_modules est :",
    "options": [
      "3.x — overrides ne fait qu'avertir du mismatch, la plage parente gagne toujours",
      "Pas installé du tout — overrides retire les dépendances transitives en conflit",
      "4.17.21 — l'override racine force cette version exacte pour chaque consommateur de l'arborescence, supplantant la plage ^3.0.0 du parent",
      "Deux copies côte à côte : 3.x imbriqué et 4.17.21 hoisté"
    ],
    "correctIndex": 2,
    "explanation": "overrides est une instruction au résolveur : partout où lodash apparaît dans le graphe de dépendances, la version 4.17.21 est utilisée, même si le paquet parent a déclaré ^3.0.0. C'est son but — patcher une dépendance transitive que vous ne contrôlez pas, avec le compromis que le parent tourne alors contre une version majeure qu'il n'a pas demandée.",
    "docUrl": "https://bun.sh/docs/pm/cli/install",
    "topics": [
      "package-manager"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./main.ts'], outdir: './out', format: 'iife', globalName: 'MyApp' }) où main.ts a export const answer = 42. Le bundle émis :",
    "options": [
      "Est un fichier ESM dont les importateurs doivent utiliser des instructions import",
      "Contient un export const answer de plus haut niveau qu'une balise <script> classique peut lire directement",
      "Échoue, car le format iife ne peut pas du tout exposer d'exports",
      "Enveloppe tout dans une IIFE et assigne les exports sur le global MyApp, donc window.MyApp.answer vaut 42 sans aucun export de plus haut niveau dans le fichier"
    ],
    "correctIndex": 3,
    "explanation": "La sortie IIFE est un script unique autonome : Bun enveloppe le bundle dans une fonction immédiatement invoquée (gardant les internes privés) et attache les exports du point d'entrée au global nommé par globalName. Un simple include <script src> reçoit donc MyApp.answer sans aucune syntaxe de module.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./i.ts'], outdir: './out', loader: { '.md': 'text' } }) où i.ts fait import md from './note.md' et note.md contient '# Title'. Le code bundleé voit md comme :",
    "options": [
      "La chaîne '# Title' — l'option loader mappe l'extension .md vers le loader text de Bun, donc l'import intègre le contenu du fichier comme chaîne",
      "Un objet { default: '# Title', loader: 'text' } à déstructurer",
      "La sortie analysée d'une conversion markdown-vers-HTML",
      "Un Bun.file('note.md') runtime qui lit le disque quand le bundle tourne"
    ],
    "correctIndex": 0,
    "explanation": "loader: { '.md': 'text' } assigne le loader text intégré aux fichiers .md pour ce build, donc importer note.md donne son contenu brut comme constante chaîne dans le bundle. Aucun plugin n'est nécessaire car un loader existant fait déjà le travail ; les plugins servent quand le contenu doit être synthétisé ou transformé.",
    "docUrl": "https://bun.sh/docs/bundler/loaders",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "new Bun.Transpiler({ loader: 'jsx', jsx: { runtime: 'classic' } }).transformSync('const el = <div>hi</div>;').code contient :",
    "options": [
      "Un appel document.createElement('div') généré par le runtime classic",
      "React.createElement(\"div\", null, \"hi\") (la factory/fragment classic par défaut) — l'identifiant React doit être en portée au runtime",
      "Un appel à jsx() importé depuis react/jsx-runtime",
      "La chaîne littérale '<div>hi</div>' passée inchangée"
    ],
    "correctIndex": 1,
    "explanation": "Le runtime classic compile JSX en appels factory avec React.createElement/React.Fragment par défaut sauf indication contraire de jsx.factory/jsx.fragment. Le runtime automatic émettrait à la place des appels jsx() soutenus par un module runtime importé — confondre les deux explique pourquoi du code transpilé en classic échoue avec 'React is not defined' dans des modules sans portée.",
    "docUrl": "https://bun.sh/docs/runtime/transpiler",
    "topics": [
      "transpiler"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "build-info.ts : export function answer() { return 42; }  main.ts : import { answer } from './build-info.ts' with { type: 'macro' }; console.log(answer()); — après bun build ./main.ts, le bundle contient :",
    "options": [
      "import { answer } préservé, résolu au runtime",
      "Le corps de la fonction macro copié à côté de l'appel",
      "console.log(42) avec la macro remplacée par sa valeur de retour 42 intégrée — la fonction elle-même n'apparaît pas dans le bundle",
      "Un appel runtime à answer() que le runtime de Bun ne peut jamais satisfaire, échouant au démarrage"
    ],
    "correctIndex": 2,
    "explanation": "Les macros tournent pendant le bundling : Bun appelle answer() sur son thread macro, sérialise le 42 renvoyé, et l'épisse dans l'AST à la place de l'appel. La sortie bundleée contient donc déjà le littéral 42 — effectuer le travail de la fonction (lectures de fichiers, git, fetch) au moment du build est précisément l'intérêt.",
    "docUrl": "https://bun.sh/docs/bundler/macros",
    "topics": [
      "transpiler",
      "bundler"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Sur un Mac vous lancez : bun build --compile --target=bun-linux-x64 ./main.ts --outfile app — puis ./app sur le Mac et ./app sur une boîte Linux. Résultats :",
    "options": [
      "./app tourne sur les deux ; --target n'affecte que les flags d'optimisation",
      "./app tourne sur le Mac ; sur Linux il échoue car il faut Bun installé",
      "Les deux échouent : les binaires cross-compilés sont des placeholders estropiés",
      "./app ne peut pas s'exécuter sur le Mac (c'est un ELF Linux x86-64), mais tourne sur la machine Linux sans Bun installé"
    ],
    "correctIndex": 3,
    "explanation": "--target=bun-linux-x64 avec --compile produit un exécutable Linux autonome embarquant le runtime Bun pour cette plateforme. Votre Mac ne peut pas exécuter un ELF Linux, tandis qu'un hôte Linux le lance directement — la cross-compilation échange la capacité d'exécution locale contre la livraison d'artefacts vers l'OS de déploiement.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "bundler"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Handler : fetch() { const s = new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode('a')); c.enqueue(new TextEncoder().encode('b')); c.close(); } }); return new Response(s); } — le corps client est :",
    "options": [
      "ab — les deux morceaux mis en file sont diffusés au client et concaténés par le client HTTP",
      "a — seul le premier morceau avant le retour du handler est envoyé",
      "Un corps vide, car une Response depuis un stream exige l'option streaming:false de Bun.serve",
      "Le texte littéral [object ReadableStream]"
    ],
    "correctIndex": 0,
    "explanation": "new Response(stream) est un corps en streaming : Bun pompe chaque morceau mis en file vers le socket dès son arrivée et termine le corps à close(), donc le client réassemble 'a' + 'b' en ab. Renvoyer le stream n'attend pas sa fin avant de répondre — c'est l'intérêt des réponses en streaming.",
    "docUrl": "https://bun.sh/docs/runtime/http/server",
    "topics": [
      "http-server",
      "workers-and-streams"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "routes: { '/greet/:name': req => new Response(req.params.name) } — GET /greet/Jane%20Doe renvoie le corps :",
    "options": [
      "Jane%20Doe — les params portent le segment encodé brut",
      "Jane Doe — le param extrait est décodé en URL avant d'atteindre req.params.name",
      "Jane+Doe — %20 est décodé comme un plus",
      "Un 404 du handler fallback, car %20 ne correspond pas à :name"
    ],
    "correctIndex": 1,
    "explanation": "L'extraction des params de route décode en URL la valeur du segment, donc %20 devient un vrai espace dans req.params.name et le corps de réponse est 'Jane Doe'. La forme encodée brute reste disponible dans l'URL de requête si un handler en a jamais besoin.",
    "docUrl": "https://bun.sh/docs/runtime/http/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Deux clients WebSocket sont abonnés à 'news'. Un handler fetch HTTP lance server.publish('news', 'hello'). Que voient les clients ?",
    "options": [
      "Rien : server.publish ne fonctionne que dans un handler de message websocket",
      "Seul le client dont la requête d'upgrade a le plus récemment appelé server.publish",
      "Les deux clients reçoivent un message avec les données 'hello', même si publish a été appelé depuis un handler HTTP sans ws en portée",
      "Une erreur : publish exige au moins un argument ws"
    ],
    "correctIndex": 2,
    "explanation": "server.publish(topic, data) sur l'objet serveur Bun.serve diffuse à chaque socket abonné à ce topic, depuis tout code détenant la référence au serveur — handlers HTTP inclus. Dans un handler websocket, la même diffusion est disponible via ws.publish(topic, data).",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets",
      "http-server"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "db.exec('PRAGMA foreign_keys = ON'); CREATE TABLE child(parent_id INTEGER REFERENCES parent(id)); puis INSERT INTO child VALUES (999) sans parent 999 — l'insertion :",
    "options": [
      "Réussit silencieusement, car bun:sqlite n'applique les références que pour les tables créées avec { strict: true }",
      "Réussit, mais journalise un avertissement — bun:sqlite ne lève jamais d'erreurs de contrainte",
      "Stocke NULL dans parent_id au lieu de 999",
      "Lève une erreur de contrainte (FOREIGN KEY constraint failed) et n'insère rien, maintenant que l'application est activée sur cette connexion"
    ],
    "correctIndex": 3,
    "explanation": "Avec PRAGMA foreign_keys = ON exécuté sur la connexion, SQLite vérifie les clauses REFERENCES à chaque écriture, donc insérer une ligne enfant pointant vers un parent inexistant lève au lieu de persister une référence pendante. Sans le pragma, la même insertion réussirait joyeusement — le piège SQLite classique que cette ligne vise à éviter.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "db.query('SELECT NULL AS v').get() dans bun:sqlite renvoie :",
    "options": [
      "{ v: null } — SQL NULL se mappe en null JavaScript sur les lignes renvoyées",
      "{ v: undefined } — bun:sqlite utilise undefined pour les colonnes NULL",
      "{ v: '' } — NULL devient la chaîne vide",
      "{} — les colonnes NULL sont entièrement omises des objets ligne"
    ],
    "correctIndex": 0,
    "explanation": "bun:sqlite matérialise NULL en null (numbers pour INTEGER/REAL, chaînes pour TEXT, Uint8Array pour BLOB, null pour NULL), donc la ligne vaut { v: null } et 'v' in row vaut true. Le code distinguant colonnes manquantes de présentes-mais-NULL devrait tester contre null, pas undefined.",
    "docUrl": "https://bun.sh/docs/runtime/sqlite",
    "topics": [
      "sqlite"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "dlopen('./libx.so', { len: { args: ['cstring'], returns: 'i32' } }) pour un len C façon size_t len(const char*), puis lib.symbols.len('hello') — résultat :",
    "options": [
      "Lève une erreur : les arguments cstring doivent être des Uint8Array, les chaînes JS sont rejetées",
      "5 — Bun marshal 'hello' dans un tampon temporaire UTF-8 terminé par NUL pour l'appel, et la fonction C renvoie sa longueur",
      "La valeur de pointeur du tampon temporaire, comme nombre",
      "9 — les unités de code UTF-16 de la chaîne JS sont passées y compris un NUL"
    ],
    "correctIndex": 1,
    "explanation": "Un paramètre 'cstring' marshal une chaîne JavaScript dans un tampon temporaire UTF-8 terminé par NUL valide pendant l'appel ; la fonction C len voit donc hello et renvoie 5. Le tampon est libéré au retour, donc le code C doit copier tout ce qu'il veut garder.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "const lib = dlopen('./does-not-exist.so', { f: { args: [], returns: 'void' } }); console.log('loaded'); — que se passe-t-il ?",
    "options": [
      "'loaded' s'affiche, et l'erreur n'apparaît que lors du premier appel à lib.symbols.f",
      "'loaded' s'affiche et les symboles manquants deviennent des stubs no-op",
      "dlopen lève immédiatement (impossible d'ouvrir la bibliothèque), donc 'loaded' ne s'affiche jamais",
      "Le processus sort silencieusement avec le code 0 avant la ligne de log"
    ],
    "correctIndex": 2,
    "explanation": "dlopen ouvre la bibliothèque partagée de façon eager : un chemin inexistant lève à l'appel dlopen, avant tout accès aux symboles. Le code qui veut tolérer une bibliothèque native optionnelle doit envelopper dlopen lui-même dans try/catch et retomber sur une implémentation JS pure.",
    "docUrl": "https://bun.sh/docs/runtime/ffi",
    "topics": [
      "ffi"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "import { readFileSync } from 'fs'; console.log(readFileSync('./cfg.json', 'utf8')); sous bun run (cfg.json existe) — résultat :",
    "options": [
      "Erreur : module introuvable 'fs' — le préfixe node: est obligatoire sous Bun",
      "Lit node_modules/fs à la place et échoue si aucun tel paquet n'est installé",
      "undefined — 'fs' nu se résout mais est un stub vide",
      "Le contenu du fichier comme chaîne — les noms builtins nus se résolvent vers les mêmes implémentations que node:fs"
    ],
    "correctIndex": 3,
    "explanation": "Bun résout les builtins core à la fois nus ('fs', 'path') et préfixés node:, avec des implémentations identiques, donc readFileSync renvoie le texte du fichier exactement comme l'orthographe node:fs. Le préfixe est un garde de clarté/anti-ombre, pas une exigence pour que l'import fonctionne.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "const e = new EventEmitter(); const p = once(e, 'x'); e.emit('x', 9); console.log(JSON.stringify(await p)); — affiche :",
    "options": [
      "[9] — once() se résout avec un tableau des arguments de la prochaine émission",
      "9 — once() se résout avec l'argument unique déballé",
      "undefined — once() ne se résout que si un listener a été attaché via e.once d'abord",
      "[\"x\",9] — once() inclut le nom de l'événement dans le payload"
    ],
    "correctIndex": 0,
    "explanation": "once() de node:events renvoie une promesse pour la prochaine émission, se résolvant avec le tableau des arguments ([9] ici) plutôt qu'une valeur nue. Cette forme de tableau reflète les paramètres rest, donc `const [value] = await once(emitter, 'x')` est la déstructuration idiomatique.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "node-compatibility"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Dans un fichier .ts ESM exécuté par Bun : console.log(typeof __dirname); — affiche :",
    "options": [
      "'undefined' — comme Node ESM, Bun laisse __dirname non défini dans les modules",
      "'string' — Bun fournit __dirname (__filename) comme globaux même en modules ESM, la chaîne étant le répertoire contenant",
      "'object' — __dirname est un objet URL sous Bun",
      "Cela lève ReferenceError : __dirname n'est pas défini dans la portée ESM"
    ],
    "correctIndex": 1,
    "explanation": "Bun injecte les globaux de l'ère CommonJS __dirname/__filename dans chaque module, ESM inclus, donc typeof __dirname vaut 'string' et la valeur est le répertoire du fichier source. Node ESM vaudrait undefined ici et forcerait la danse fileURLToPath(import.meta.url) que le code Bun peut sauter.",
    "docUrl": "https://bun.sh/docs/runtime/node-api",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "server.ts journalise 'started v1'. Vous lancez bun --watch run server.ts, puis éditez la ligne de log en 'started v2' et sauvegardez. Que se passe-t-il ?",
    "options": [
      "Rien : --watch ne surveille que les fichiers de test, pas les cibles run",
      "Une erreur s'affiche et le processus sort au premier changement de fichier",
      "Bun détecte le changement, termine l'ancien processus et relance server.ts, journalisant 'started v2' — le remplaçant intégré de nodemon",
      "L'édition est chargée dans le processus en cours sans redémarrage, donc l'ancien handler continue de servir le code v1"
    ],
    "correctIndex": 2,
    "explanation": "bun --watch run <entry> surveille le graphe de modules de l'entrée, redémarre le processus sur changements, et le relance depuis le début — donc l'édition sauvegardée produit une exécution fraîche 'started v2'. C'est le remplaçant direct de l'enveloppement du serveur dans nodemon/ts-node pendant le développement.",
    "docUrl": "https://bun.sh/docs/installation",
    "topics": [
      "migration-from-node",
      "runtime-apis"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Le dossier contient a.txt et le répertoire sub/. [...new Bun.Glob('*').scanSync({ cwd: '.', onlyFiles: false })] inclut :",
    "options": [
      "Seulement a.txt — scanSync filtre toujours les répertoires quel que soit onlyFiles",
      "Seulement sub — '*' correspond préférentiellement au nom de répertoire",
      "Rien : '*' avec onlyFiles:false est une combinaison invalide",
      "À la fois 'a.txt' et 'sub' — avec onlyFiles désactivé, les répertoires correspondants sont renvoyés comme entrées à côté des fichiers"
    ],
    "correctIndex": 3,
    "explanation": "onlyFiles vaut true par défaut et cacherait sub ; le passer à false fait émettre à scanSync aussi les répertoires correspondants, donc le scan '*' sur le dossier donne à la fois le fichier a.txt et le répertoire sub. Motifs et options se composent : '*' sélectionne les noms, onlyFiles décide quels types d'entrées survivent.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "const g = new Bun.Glob('@(a|b).ts'); console.log(g.match('b.ts'), g.match('c.ts')); — affiche :",
    "options": [
      "true false — @(a|b) est l'extglob 'exactement l'un de', donc b.ts correspond et c.ts non",
      "true true — @(...) est un groupe de capture qui correspond à tout caractère unique",
      "false false — les parenthèses sont littérales dans les motifs glob de Bun",
      "true false, mais match() renvoie le 'b' capturé et undefined au lieu de booléens"
    ],
    "correctIndex": 0,
    "explanation": "Le préfixe @ quantifie l'alternance en exactement-un : 'b.ts' satisfait @(a|b) suivi de .ts, 'c.ts' non. match() renvoie des booléens (true/false), jamais le texte capturé — la syntaxe des motifs (y compris extglob) n'affecte que les chaînes qui correspondent.",
    "docUrl": "https://bun.sh/docs/runtime/glob",
    "topics": [
      "glob-and-hashing"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "package.json : \"imports\": { \"#util\": \"./src/util.ts\" }. src/util.ts exporte const x = 1. import { x } from '#util' dans un module frère sous bun run — x vaut :",
    "options": [
      "Une erreur : les spécificateurs # exigent un plugin bundler sous Bun",
      "1 — le mapping privé imports résout '#util' vers ./src/util.ts relativement à ce package.json",
      "undefined — les champs imports ne sont honorés que par TypeScript, pas au runtime",
      "Le contenu de node_modules/#util s'il est présent, sinon 1"
    ],
    "correctIndex": 1,
    "explanation": "Bun implémente le mapping de sous-chemin standard du champ imports : '#util' est cherché dans la carte imports du package.json le plus proche et résolu vers ./src/util.ts, donc x === 1. Le mapping est privé à ce paquet — les consommateurs aval ne peuvent pas importer '#util' depuis l'extérieur.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "util.ts contient export const x = 7. entry.ts : import { x } from './util.ts'; console.log(x); — sous bun run cela affiche :",
    "options": [
      "Une erreur : les extensions .ts explicites sont rejetées, les imports doivent être sans extension",
      "undefined — le spécificateur .ts se résout vers un stub type-only",
      "7 — Bun charge directement le fichier .ts explicitement nommé, en le transpilant, sans sondage d'extensions nécessaire",
      "7 seulement si un util.js existe aussi comme vrai fichier runtime"
    ],
    "correctIndex": 2,
    "explanation": "Bun accepte les extensions explicites .ts (et .tsx/.js/.jsx) dans les imports relatifs et charge ce fichier exact, transpilé à la volée. Le style sans extension fonctionne aussi via le sondage, mais la forme explicite est sans ambiguïté — et c'est du code Bun valide alors qu'un ESM Node simple rejetterait l'extension .ts.",
    "docUrl": "https://bun.sh/docs/runtime/module-resolution",
    "topics": [
      "module-resolution",
      "typescript"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "const h = new Bun.CryptoHasher('sha256'); h.update('hello'); console.log(h.digest('hex').slice(0, 8)); — affiche :",
    "options": [
      "b94d27b9 — c'est le SHA-256 de 'hello world', donc update() a ajouté un suffixe caché",
      "Un dump d'objet comme Uint8Array(32) [...] — digest('hex') est ignoré",
      "La chaîne vide — digest() doit être attendu d'abord",
      "2cf24dba — les 8 premiers caractères hex du SHA-256('hello'), renvoyés car digest('hex') finalise le hasheur comme chaîne hex"
    ],
    "correctIndex": 3,
    "explanation": "CryptoHasher.update() alimente 'hello' dans SHA-256 et digest('hex') renvoie le digest hex minuscule complet, dont le début est le bien connu 2cf24dba pour 'hello'. Le préfixe b94d27b9 appartient à 'hello world' — une différence de frontière de mot que update() hasherait fidèlement si elle était présente.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "glob-and-hashing",
      "runtime-apis"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "const hash = await Bun.password.hash('pw'); console.log(await Bun.password.verify('pw', hash)); — affiche :",
    "options": [
      "true — hash() vaut par défaut argon2id avec un sel frais encodé dans la chaîne du hash, et verify() détecte l'algorithme depuis le hash et confirme la correspondance",
      "false — verify a besoin que l'objet de paramètres original soit passé une deuxième fois",
      "La chaîne du hash elle-même — verify renvoie le hash stocké en cas de succès",
      "Une erreur : Bun.password est synchrone seulement"
    ],
    "correctIndex": 0,
    "explanation": "Bun.password.hash génère un hash argon2id salé (algorithme et paramètres de coût embarqués dans la chaîne PHC), et verify() analyse ces métadonnées, recalcule, et se résout à true pour le mot de passe correct. Aucun argument d'algorithme n'est nécessaire au moment de verify car le hash le porte.",
    "docUrl": "https://bun.sh/docs/runtime/hashing",
    "topics": [
      "runtime-apis",
      "glob-and-hashing"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "namespace NS { export const x = 1; } console.log(NS.x); — sous bun run cela affiche :",
    "options": [
      "undefined — les namespaces sont effacés, donc NS n'existe pas au runtime",
      "1 — un namespace contenant des valeurs émet un véritable objet runtime NS contenant ses valeurs exportées",
      "Une TypeError : NS n'est pas exporté vers la portée globale",
      "Une erreur au démarrage : Bun ne prend pas en charge les namespaces"
    ],
    "correctIndex": 1,
    "explanation": "Parce que le namespace déclare une valeur, le transpiler émet un véritable objet NS (le motif classique de fusion IIFE) avec x = 1, donc NS.x lit 1 au runtime. Seuls les namespaces purement au niveau des types disparaissent pendant la transpilation ; les namespaces de valeurs se comportent comme les enums à cet égard.",
    "docUrl": "https://bun.sh/docs/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "let n = 0; describe('A', () => { beforeEach(() => { n++; }); test('a1', () => console.log('a1', n)); test('a2', () => console.log('a2', n)); }); describe('B', () => { test('b1', () => console.log('b1', n)); }); — bun test journalise, dans l'ordre :",
    "options": [
      "a1 1, a2 1, b1 1 — le hook scopé tourne une fois pour tout le fichier",
      "a1 0, a2 0, b1 0 — les hooks enregistrés dans un describe ne tournent jamais",
      "a1 1, a2 2, b1 2 — le beforeEach scopé au describe incrémente n avant chaque test de A seulement ; le test de B ne lance aucun hook (n reste à 2, il n'est pas réinitialisé)",
      "a1 1, a2 2, b1 3 — le hook est global au fichier et enveloppe aussi le test de B"
    ],
    "correctIndex": 2,
    "explanation": "Le beforeEach vit dans describe('A'), donc il tourne avant a1 (n devient 1) et encore avant a2 (n devient 2). Le b1 de B est hors de cette portée : aucun hook ne tourne pour lui, mais n est une variable externe partagée que rien ne réinitialise, elle lit donc toujours 2. Le scopage des hooks contrôle quels tests déclenchent le hook, pas une copie de l'état externe par describe.",
    "docUrl": "https://bun.sh/docs/test/writing-tests",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "const fn = mock(() => 7); fn(); fn.mockClear(); expect(fn).toHaveBeenCalledTimes(0); console.log(fn()); — que se passe-t-il ?",
    "options": [
      "L'expect échoue : mockClear() retire aussi l'implémentation, donc l'assertion du compteur d'appels est vérifiée contre un stub qui lève",
      "fn() renvoie undefined et le compteur d'appels vaut 2 — mockClear() est un no-op dans bun:test",
      "Une erreur : mockClear n'est pas une API bun:test et la ligne lève TypeError",
      "L'expect réussit (historique d'appels réinitialisé à zéro) et fn() renvoie ensuite 7 (implémentation gardée), affichant 7"
    ],
    "correctIndex": 3,
    "explanation": "mockClear() vide les appels/résultats enregistrés du mock tout en laissant l'implémentation en place : l'attente zéro-appel réussit, et appeler fn() ensuite renvoie toujours 7 (en enregistrant un appel frais). Retirer aussi l'implémentation relève de mockReset dans l'API compatible Jest.",
    "docUrl": "https://bun.sh/docs/test/mocks",
    "topics": [
      "bun-test"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "$.env({ FOO: 'global' }); const out = await $`echo $FOO`.text(); console.log(out); const out2 = await $`echo $FOO`.env({ FOO: 'local' }).text(); console.log(out2); — affiche :",
    "options": [
      "global, puis local — $.env() définit le défaut ambiant du shell, et un .env() par commande le surcharge pour cette commande seulement",
      "(vide), puis local — le $.env ambiant ne s'applique qu'aux commandes sans leur propre .env()",
      "global, puis global — le .env() par commande est ignoré une fois $.env() appelé",
      "Une erreur : $.env ne peut être appelé qu'une fois par processus"
    ],
    "correctIndex": 0,
    "explanation": "Appeler .env() sur la fonction $ elle-même établit l'environnement par défaut de Bun Shell ('global' ici) ; chaîner .env() sur une seule commande superpose 'local' sur ce défaut pour cette commande seule. Aucun des deux appels n'écrit dans process.env, et $.env() sans arguments réinitialise le défaut du shell.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "environment",
      "process-and-shell"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "await Bun.write('tmp.txt', 'x'); await Bun.file('tmp.txt').delete(); console.log(await Bun.file('tmp.txt').exists()); — affiche :",
    "options": [
      "true — delete() ne retire que la référence BunFile, pas le fichier",
      "false — delete() délie le fichier, et exists() se résout ensuite à false pour le même chemin",
      "Cela lève : delete() sur un fichier existant est une erreur dans Bun",
      "0 — exists() renvoie la taille du fichier après suppression"
    ],
    "correctIndex": 1,
    "explanation": "BunFile.delete() retire le fichier sous-jacent du disque ; un nouveau Bun.file('tmp.txt') ensuite rapporte exists() === false (et size 0), car chaque BunFile n'est qu'une référence paresseuse par chemin. La suppression est la seule opération mutante du BunFile par ailleurs orienté lecture.",
    "docUrl": "https://bun.sh/docs/runtime/file-io",
    "topics": [
      "filesystem"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "const out = await $`echo $(printf hi)`.text(); console.log(out); — affiche :",
    "options": [
      "`echo hi` — les backticks et $(...) sont tous deux littéraux dans les templates Bun Shell",
      "$(printf hi) — la substitution de commande n'est pas prise en charge dans Bun.$",
      "hi — $(...) exécute printf, insère sa sortie hi dans la commande echo externe, dont .text() renvoie le stdout trimé",
      "Une erreur : les commandes imbriquées ne sont pas autorisées dans les templates $"
    ],
    "correctIndex": 2,
    "explanation": "Bun Shell implémente la substitution $(...) façon bash : le printf hi interne tourne, son stdout ('hi') est épissé dans la ligne de commande externe, echo l'affiche, et .text() renvoie le résultat trimé 'hi'. Les backticks imbriqués ne fonctionneraient pas — le template brut se termine au backtick interne — c'est pourquoi $(...) est la forme de substitution.",
    "docUrl": "https://bun.sh/docs/runtime/shell",
    "topics": [
      "process-and-shell"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "const w = new Worker('./w.ts'); w.onmessage = (e) => console.log('got', e.data); w.terminate(); w.postMessage('go'); — la console montre :",
    "options": [
      "got go — terminate() met seulement le worker en pause jusqu'au prochain message",
      "got go, puis le processus pend car un worker terminé ne peut pas sortir",
      "Une erreur levée de façon synchrone par la ligne postMessage elle-même",
      "Rien depuis onmessage — terminate() arrête immédiatement le thread du worker, donc le postMessage ultérieur n'est jamais répondu"
    ],
    "correctIndex": 3,
    "explanation": "worker.terminate() tue le thread du worker net : plus aucun message n'est traité et sa paire onmessage/postMessage devient silencieuse, donc la ligne 'got' ne s'affiche jamais. Un arrêt gracieux exigerait que le worker réponde à un message d'arrêt avant la terminaison.",
    "docUrl": "https://bun.sh/docs/runtime/workers",
    "topics": [
      "workers-and-streams"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "console.log(Bun.semver.satisfies('1.2.3', '^1.0.0'), Bun.semver.satisfies('2.0.0', '^1.0.0')); — affiche :",
    "options": [
      "true false — 1.2.3 est dans ^1.0.0 (>=1.0.0 <2.0.0), tandis que 2.0.0 franchit la frontière majeure que la plage caret interdit",
      "true true — ^1.0.0 signifie '1.x ou plus récent' sans borne supérieure",
      "false false — satisfies() attend l'ordre d'arguments (range, version)",
      "1.2.3 2.0.0 — satisfies renvoie la chaîne de version matchée"
    ],
    "correctIndex": 0,
    "explanation": "Une plage caret ^1.0.0 admet toute version de 1.0.0 jusqu'à (sans inclure) 2.0.0, donc 1.2.3 la satisfait et 2.0.0 non, et Bun.semver.satisfies renvoie des booléens simples dans l'ordre (version, range). C'est la même logique de plages que les gestionnaires de paquets utilisent pour la résolution de dépendances.",
    "docUrl": "https://bun.sh/docs/runtime/globals",
    "topics": [
      "runtime-apis"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Bun.build({ entrypoints: ['./src/deep/index.ts'], root: './src', outdir: './out' }) émet le bundle à :",
    "options": [
      "./out/index.js — root fait aplatir les points d'entrée par Bun.build à leurs noms de fichiers",
      "./out/deep/index.js — les chemins de sortie sont calculés relativement à root ('./src'), donc src/ est retiré et deep/ survit",
      "./out/src/deep/index.js — root est prépendu au chemin de sortie",
      "./src/deep/index.js — root remplace outdir comme destination"
    ],
    "correctIndex": 1,
    "explanation": "root définit le répertoire de base contre lequel les chemins de sortie sont relativisés : avec root './src', le point d'entrée ./src/deep/index.ts atterrit à out/deep/index.js. Sans lui, Bun utiliserait l'ancêtre commun des points d'entrée — ici le même './src', mais pour plusieurs points d'entrée répartis dans des répertoires root vous donne un contrôle explicite sur ce mapping.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "bundler"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "NODE_ENV=production dans le shell (MODE non défini là). .env a MODE=base, .env.production a MODE=prod et .env.production.local a MODE=prod-local. Sous bun run, process.env.MODE vaut :",
    "options": [
      "base — .env se charge toujours en dernier et gagne sur les fichiers spécifiques à l'environnement",
      "prod — .env.<NODE_ENV> dépasse .env.<NODE_ENV>.local",
      "prod-local — .env.production.local est le fichier le plus spécifique et se charge avec la plus haute priorité parmi les fichiers .env",
      "undefined — MODE doit être exporté dans le shell pour être lu du tout"
    ],
    "correctIndex": 2,
    "explanation": "Les fichiers se chargent du moins au plus spécifique et les valeurs ultérieures remplacent les antérieures, donc .env.production.local gagne avec 'prod-local' quand NODE_ENV=production et le shell ne fournit aucun MODE. Tout MODE déjà dans le vrai environnement battrait les quatre fichiers, mais ici le shell le laisse non défini.",
    "docUrl": "https://bun.sh/docs/runtime/environment-variables",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "main.ts fait await Bun.file('./data.txt').text() au démarrage. Vous bun build --compile ./main.ts --outfile app, copiez seulement app sur une machine fraîche, et le lancez. Démarrage :",
    "options": [
      "Affiche le contenu de data.txt — --compile embarque automatiquement chaque fichier du répertoire du projet",
      "Affiche une chaîne vide et continue normalement, car text() sur un BunFile manquant se résout à '' plutôt que de lever",
      "Échoue au moment du build : --compile refuse les points d'entrée qui lisent des fichiers depuis des chemins disque",
      "Le .text() attendu se rejette (ENOENT depuis le chemin manquant) au démarrage — le fichier n'a jamais été embarqué, seul le code bundleé l'a été"
    ],
    "correctIndex": 3,
    "explanation": "Un exécutable compilé embarque le bundle JS (plus les actifs importés via le graphe de modules), pas les fichiers arbitraires que le programme ouvre par chemin au runtime. Copier seulement le binaire sur une machine sans data.txt laisse ce BunFile pointer vers un chemin inexistant, et parce que la création de BunFile est paresseuse, l'échec remonte quand la lecture .text() attendue heurte ENOENT. Le correctif prévu est d'importer l'actif dans le bundle ou de livrer le fichier à côté du binaire.",
    "docUrl": "https://bun.sh/docs/bundler",
    "topics": [
      "deployment",
      "filesystem"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Le handler websocket serveur appelle ws.close(1000, 'bye'). L'événement close du client navigateur observe :",
    "options": [
      "code 1000 avec motif 'bye' — close(code, reason) livre exactement ces valeurs à l'événement close du pair",
      "code 1006 (closure anormale) avec motif vide — les codes personnalisés sont retirés par Bun",
      "Aucun événement close : le socket client reste ouvert jusqu'à son propre timeout d'inactivité",
      "code 1000 avec motif 'bye', mais seulement si le client envoie d'abord un ping"
    ],
    "correctIndex": 0,
    "explanation": "ws.close(code, reason) initie le handshake de fermeture WebSocket portant le code et le motif donnés ; l'événement close du pair navigateur fait remonter le code 1000 et le motif 'bye'. Appeler close() sans arguments fait valoir ce code à 1000 avec un motif vide.",
    "docUrl": "https://bun.sh/docs/runtime/http/websockets",
    "topics": [
      "websockets"
    ]
  }
];
