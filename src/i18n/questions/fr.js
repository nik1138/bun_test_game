// Bun questions (fr), from the standalone question bank.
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
      "Bun.serve effectue la montée en version automatiquement pour chaque requête"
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
      "Les données par connexion fournies au moment de la montée en version, attachées à chaque socket"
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
      "Large : la plupart des modules intégrés de Node (fs, path, http, events, streams, crypto...) et l'écosystème npm fonctionnent, avec quelques API marginales incomplètes",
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
      "'Ada' — les données attachées au moment de la montée en version pour ce socket",
      "'Ada' uniquement sur le tout premier message"
    ],
    "correctIndex": 2,
    "explanation": "Les données de montée en version voyagent avec la connexion et sont exposées aux callbacks websocket sous ws.data.",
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
      "Il renvoie false et la connexion n'est pas montée en version ; votre handler doit retomber sur une Response normale",
      "Il effectue la montée en version quand même avec un socket vide",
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
    "explanation": "Bun.write est l'écriveur ergonomique natif de Bun ; node:fs reste disponible pour le code de compatibilité.",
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
  }
];
