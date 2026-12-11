// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Quel principe SOLID énonce qu'une classe ne doit avoir qu'une seule raison de changer ?",
    "options": [
      "Principe de responsabilité unique",
      "Principe ouvert/fermé",
      "Principe de ségrégation des interfaces",
      "Principe d'inversion des dépendances"
    ],
    "correctIndex": 0,
    "explanation": "Le SRP concentre une classe sur une seule responsabilité, de sorte que les changements motivés par des raisons différentes sont séparés. Il réduit le risque qu'un changement d'exigence affecte un comportement sans rapport.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Quel principe énonce que les entités logicielles doivent être ouvertes à l'extension mais fermées à la modification ?",
    "options": [
      "Principe de substitution de Liskov",
      "Principe ouvert/fermé",
      "Principe de ségrégation des interfaces",
      "Principe de responsabilité unique"
    ],
    "correctIndex": 1,
    "explanation": "L'OCP encourage l'ajout de nouveaux comportements par du nouveau code plutôt que par la modification de code existant et stable. Les abstractions et le polymorphisme sont des moyens courants d'y parvenir.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Qu'exige le principe de substitution de Liskov des sous-types ?",
    "options": [
      "Ils doivent respecter le contrat comportemental de leur type de base",
      "Ils doivent redéfinir chaque méthode de la classe de base",
      "Ils doivent exposer de nombreuses petites interfaces",
      "Ils doivent éviter tous les constructeurs"
    ],
    "correctIndex": 2,
    "explanation": "Selon le LSP, une instance d'un sous-type doit pouvoir être utilisée partout où son type de base est attendu. Une sous-classe qui affaiblit les préconditions ou viole les postconditions rompt cette garantie.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Quel principe met en garde contre le fait de forcer les clients à dépendre d'interfaces qu'ils n'utilisent pas ?",
    "options": [
      "Principe d'inversion des dépendances",
      "Principe de responsabilité unique",
      "Principe ouvert/fermé",
      "Principe de ségrégation des interfaces"
    ],
    "correctIndex": 3,
    "explanation": "L'ISP recommande de petites interfaces spécifiques à un rôle plutôt qu'une interface volumineuse. Les clients ne dépendent alors que des opérations qui ont du sens pour eux.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Quelle est l'idée centrale du principe d'inversion des dépendances ?",
    "options": [
      "Les modules de haut niveau et de bas niveau doivent dépendre d'abstractions",
      "Les modules de bas niveau doivent définir toute la politique de haut niveau",
      "Chaque classe doit hériter d'une base commune",
      "Les interfaces doivent contenir toutes les méthodes possibles"
    ],
    "correctIndex": 0,
    "explanation": "Le DIP inverse la direction courante où le code de politique importe directement des détails d'implémentation. Les deux couches dépendent d'abstractions qui expriment le contrat nécessaire.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Que signifie une forte cohésion dans la conception d'un module ?",
    "options": [
      "Un module dépend de nombreux autres modules",
      "Les éléments d'un module appartiennent ensemble à un objectif bien délimité",
      "Les méthodes d'un module ne partagent aucune donnée",
      "Les interfaces d'un module sont volontairement volumineuses"
    ],
    "correctIndex": 1,
    "explanation": "La cohésion mesure à quel point les parties d'un module appartiennent ensemble. Une forte cohésion rend généralement le code plus facile à comprendre, à tester et à modifier.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Que mesure le couplage ?",
    "options": [
      "Le nombre de tests unitaires dans un projet",
      "Le degré de masquage des détails internes",
      "Le degré d'interdépendance entre les modules",
      "La profondeur d'un arbre d'héritage"
    ],
    "correctIndex": 2,
    "explanation": "Le couplage décrit dans quelle mesure les modules se connaissent et dépendent les uns des autres. Un couplage plus faible limite généralement les effets en cascade lorsqu'un module change.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Quelle affirmation décrit le mieux l'abstraction ?",
    "options": [
      "Stocker chaque champ comme une propriété privée",
      "Utiliser l'héritage dans chaque modèle de domaine",
      "Ajouter davantage de branchements conditionnels aux clients",
      "Masquer les détails non pertinents tout en exposant les fonctionnalités essentielles"
    ],
    "correctIndex": 3,
    "explanation": "L'abstraction réduit la complexité en présentant une vue simplifiée de quelque chose. Elle permet aux clients de travailler avec des capacités significatives plutôt qu'avec des détails d'implémentation.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Quel est l'objectif principal de l'encapsulation ?",
    "options": [
      "Regrouper l'état avec un accès contrôlé aux détails internes",
      "Rendre tous les champs publics pour faciliter les tests",
      "Utiliser l'héritage partout où la composition est possible",
      "Diviser chaque classe en interfaces"
    ],
    "correctIndex": 0,
    "explanation": "L'encapsulation maintient les détails d'implémentation derrière une frontière contrôlée. Elle aide une classe à protéger ses invariants et à modifier ses internes sans casser les clients.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Quelle relation l'héritage modélise-t-il principalement ?",
    "options": [
      "has-a",
      "is-a",
      "uses-a",
      "part-of"
    ],
    "correctIndex": 1,
    "explanation": "L'héritage modélise une relation is-a où un sous-type spécialise un type de base. La composition convient généralement mieux aux relations has-a.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Une classe Report charge des données, calcule des totaux, écrit des fichiers PDF et envoie des e-mails. Quel principe est le plus directement violé ?",
    "options": [
      "Principe ouvert/fermé",
      "Principe de substitution de Liskov",
      "Principe de responsabilité unique",
      "Principe d'inversion des dépendances"
    ],
    "correctIndex": 2,
    "explanation": "La classe a plusieurs raisons sans rapport de changer, notamment la persistance, le formatage et la messagerie. Le SRP séparerait ces responsabilités entre des collaborateurs bien délimités.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Selon l'OCP, comment un nouveau type de paiement doit-il généralement être ajouté ?",
    "options": [
      "En modifiant chaque client qui appelle le code de paiement",
      "En ajoutant une branche supplémentaire à un switch existant",
      "En modifiant le constructeur de la classe de base",
      "En ajoutant une nouvelle implémentation derrière une abstraction"
    ],
    "correctIndex": 3,
    "explanation": "L'OCP privilégie l'extension du comportement par de nouvelles implémentations plutôt que la modification de code stable. Les clients existants restent inchangés lorsqu'ils dépendent d'une abstraction.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "abstraction"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Quelle règle est la plus étroitement associée au remplacement sûr d'un sous-type ?",
    "options": [
      "Les sous-types doivent préserver les contrats de leurs types de base",
      "Les sous-classes doivent redéfinir chaque méthode",
      "Les interfaces doivent contenir au moins cinq méthodes",
      "Les modules doivent partager un état global"
    ],
    "correctIndex": 0,
    "explanation": "Le LSP exige que remplacer un objet de base par un objet de sous-type ne casse pas un code client correct. Les attentes comportementales doivent rester intactes dans toute la hiérarchie.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Une interface volumineuse force certains clients à implémenter des méthodes qu'ils n'appellent jamais. Quel principe est violé ?",
    "options": [
      "Principe de responsabilité unique",
      "Principe de ségrégation des interfaces",
      "Principe d'inversion des dépendances",
      "La cohésion"
    ],
    "correctIndex": 1,
    "explanation": "L'ISP énonce que les clients ne doivent pas être forcés de dépendre d'opérations non pertinentes. Diviser l'interface en rôles plus petits supprime ces obligations inutiles.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Quelle direction de dépendance reflète le mieux le DIP ?",
    "options": [
      "Les modules de haut niveau importent des modules concrets de bas niveau",
      "Les modules de bas niveau définissent toute la politique applicative",
      "Les modules de haut niveau comme de bas niveau dépendent d'abstractions",
      "Toutes les classes héritent d'une seule classe du framework"
    ],
    "correctIndex": 2,
    "explanation": "Le DIP place des abstractions entre la politique et les détails d'implémentation. Cela maintient le comportement de haut niveau indépendant de bases de données, de réseaux ou de frameworks spécifiques.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Quel est un bénéfice courant d'une forte cohésion ?",
    "options": [
      "Un état global plus important",
      "Des API publiques plus volumineuses",
      "Un couplage plus fort aux frameworks",
      "Une compréhension et une maintenance plus aisées"
    ],
    "correctIndex": 3,
    "explanation": "Un module cohésif a un objectif clair et des internes liés entre eux. Cette concentration rend généralement le comportement plus facile à raisonner et plus sûr à modifier.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Quelle est une conséquence probable d'un couplage fort ?",
    "options": [
      "Les changements se propagent en cascade aux modules dépendants",
      "Les tests deviennent plus faciles à isoler",
      "La réutilisation devient plus simple",
      "Les contrats deviennent inutiles"
    ],
    "correctIndex": 0,
    "explanation": "Lorsque les modules dépendent fortement des détails les uns des autres, un changement dans l'un peut exiger de nombreux changements sans rapport. Un couplage faible via des contrats limite cet effet en cascade.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Comment une interface TypeScript soutient-elle l'abstraction ?",
    "options": [
      "Elle expose chaque champ privé d'une classe",
      "Elle décrit un comportement sur lequel les clients peuvent compter",
      "Elle doit être compilée en classe d'exécution",
      "Elle empêche le polymorphisme entre les implémentations"
    ],
    "correctIndex": 1,
    "explanation": "Une interface présente le contrat observable sans exposer les détails d'implémentation. Les clients peuvent coder contre ce contrat et remplacer les implémentations en toute sécurité.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Qu'est-ce que l'encapsulation aide le plus directement à protéger ?",
    "options": [
      "Une mutation publique illimitée",
      "Des règles métier dupliquées",
      "Les invariants de la classe et un état valide",
      "Une profondeur d'héritage obligatoire"
    ],
    "correctIndex": 2,
    "explanation": "En restreignant l'accès direct aux internes, une classe peut valider les changements et préserver ses invariants. Les appelants interagissent à la place via des opérations intentionnelles.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Quelle relation convient le mieux à Dog et Animal dans un modèle de domaine typique ?",
    "options": [
      "La composition",
      "L'agrégation",
      "Une simple dépendance",
      "L'héritage"
    ],
    "correctIndex": 3,
    "explanation": "Un chien est un animal, donc l'héritage peut modéliser cette spécialisation. Cela ne fonctionne que si Dog respecte le contrat comportemental d'Animal.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Que signifie privilégier la composition à l'héritage ?",
    "options": [
      "Construire des objets à partir de parties qui collaborent",
      "Éviter toutes les interfaces",
      "Utiliser des hiérarchies de classes plus profondes",
      "Rendre chaque champ static"
    ],
    "correctIndex": 0,
    "explanation": "La composition assemble le comportement à partir d'objets plus petits au lieu de dériver chaque variation. Elle réduit souvent les hiérarchies rigides et améliore la réutilisation.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Que permet le polymorphisme dans le code orienté objet ?",
    "options": [
      "Qu'une classe ait de nombreux champs",
      "Que différentes implémentations soient utilisées via un contrat partagé",
      "Que les méthodes soient renommées automatiquement à l'exécution",
      "Que les champs deviennent publics sans refactorisation"
    ],
    "correctIndex": 1,
    "explanation": "Le polymorphisme permet au code client d'appeler la même opération tandis que différentes implémentations fournissent leur propre comportement. C'est un fondement courant de l'OCP.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Quelle affirmation décrit le mieux une interface ?",
    "options": [
      "Une implémentation concrète avec des champs",
      "Un conteneur de variable globale",
      "Un contrat d'opérations que les clients peuvent appeler",
      "Une factory qui retourne toujours des singletons"
    ],
    "correctIndex": 2,
    "explanation": "Une interface définit les opérations requises sans prescrire leur implémentation. Elle permet aux clients de dépendre d'un contrat stable.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Qu'est-ce que l'injection de dépendances ?",
    "options": [
      "Fournir des dépendances depuis l'extérieur au lieu de les créer en interne",
      "Une forme spéciale d'héritage",
      "Une technique pour masquer toutes les méthodes",
      "Une interface volumineuse avec des méthodes optionnelles"
    ],
    "correctIndex": 0,
    "explanation": "L'injection de dépendances transmet des collaborateurs à un objet, souvent via un constructeur. Elle soutient le DIP et rend la substitution dans les tests directe.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Quel est l'objectif principal du pattern Factory Method ?",
    "options": [
      "Laisser une méthode dédiée ou un sous-type décider de la logique de création",
      "Garantir qu'aucune valeur n'est null",
      "Remplacer tout héritage par des champs static",
      "Stocker la configuration globale d'une application"
    ],
    "correctIndex": 0,
    "explanation": "Factory Method place la création d'objets derrière une méthode afin que les appelants ne se lient pas directement à des classes concrètes. Les sous-classes ou des factories dédiées peuvent faire varier le produit créé.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "ocp"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Que fournit le pattern Strategy ?",
    "options": [
      "Une journalisation automatique pour chaque méthode",
      "Des algorithmes interchangeables sélectionnés par un contexte",
      "Des méthodes d'interface utilisateur imposées dans chaque sous-classe",
      "Une seule connexion globale à une base de données"
    ],
    "correctIndex": 1,
    "explanation": "Strategy encapsule des algorithmes derrière une interface commune. Un contexte peut changer de comportement en composant une stratégie différente.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "polymorphism"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Que permet le pattern Observer ?",
    "options": [
      "Créer un seul objet global pour tous les événements",
      "Convertir des interfaces en classes concrètes",
      "Permettre à un sujet de notifier les observateurs enregistrés",
      "Générer automatiquement des requêtes SQL"
    ],
    "correctIndex": 2,
    "explanation": "Observer définit une relation d'abonnement où un sujet diffuse des changements aux observateurs. Il aide à découpler les sources d'événements des consommateurs d'événements.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Quel est l'objectif principal du pattern Adapter ?",
    "options": [
      "Ajouter de nouveaux champs à une classe",
      "Créer une porte d'entrée simplifiée",
      "Implémenter un algorithme squelette",
      "Convertir une interface en une autre attendue par les clients"
    ],
    "correctIndex": 3,
    "explanation": "Adapter traduit entre des interfaces incompatibles pour que le code existant puisse collaborer. Il préserve le contrat du client tout en enveloppant du code hérité ou tiers.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Comment le pattern Decorator ajoute-t-il du comportement ?",
    "options": [
      "En enveloppant un objet sans changer sa classe",
      "En supprimant le comportement existant",
      "En transformant la composition en héritage",
      "En fusionnant tous les modules en un seul"
    ],
    "correctIndex": 0,
    "explanation": "Decorator utilise la composition pour envelopper un objet et ajouter du comportement tout en préservant son interface. Cela soutient l'OCP parce que de nouveaux décorateurs peuvent être introduits sans modifier l'original.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Que définit le pattern Template Method ?",
    "options": [
      "Un champ polymorphe sans comportement",
      "Le squelette d'un algorithme dont les étapes sont redéfinies par les sous-classes",
      "Uniquement des interfaces et aucune classe",
      "Un bus d'événements avec des abonnés"
    ],
    "correctIndex": 1,
    "explanation": "Template Method fige la structure de l'algorithme dans une classe de base et délègue les étapes variables aux sous-classes. La séquence globale reste stable tandis que les détails varient.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Que fournit le pattern Facade ?",
    "options": [
      "Il expose chaque détail du sous-système",
      "Il exige un héritage multiple",
      "Il fournit une interface simplifiée vers un sous-système complexe",
      "Il supprime toutes les abstractions d'un module"
    ],
    "correctIndex": 2,
    "explanation": "Facade offre un point d'entrée étroit et facile à utiliser au-dessus d'un ensemble plus vaste de composants. Cela réduit le couplage entre les clients et les internes du sous-système.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Que signifie refactoriser ?",
    "options": [
      "Ajouter des fonctionnalités sans tests",
      "Réécrire du code uniquement pour le style",
      "Supprimer des tests qui ralentissent les builds",
      "Améliorer la structure interne sans changer le comportement observable"
    ],
    "correctIndex": 3,
    "explanation": "La refactorisation modifie la structure tout en préservant le comportement. Les principes SOLID guident souvent les améliorations structurelles qui valent la peine d'être faites.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Un code rigide où l'ajout d'une variante exige la modification de nombreux switch est un code smell souvent traité par quelle idée ?",
    "options": [
      "L'OCP et le polymorphisme",
      "Un couplage plus fort",
      "Des classes concrètes plus volumineuses",
      "Davantage de constantes globales"
    ],
    "correctIndex": 0,
    "explanation": "Des switch répétés autour d'un type indiquent souvent un polymorphisme manquant. Les remplacer par des implémentations derrière un contrat soutient l'OCP.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "ocp"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Pourquoi l'injection d'une Clock dans un service améliore-t-elle les tests unitaires ?",
    "options": [
      "Elle rend les méthodes plus longues",
      "Elle permet aux tests de fournir un temps déterministe",
      "Elle supprime le besoin d'interfaces",
      "Elle augmente le couplage à l'horloge système"
    ],
    "correctIndex": 1,
    "explanation": "Une horloge injectée est une dépendance substituable, de sorte que les tests peuvent contrôler le temps précisément. Éviter l'accès direct au temps global rend le comportement reproductible.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "En TypeScript, comment le typage structurel est-il lié au LSP ?",
    "options": [
      "Les types à l'exécution sont toujours ignorés",
      "Les classes ne peuvent pas implémenter d'interfaces",
      "La compatibilité repose sur la structure observable et les contrats comportementaux",
      "Les sous-classes ne peuvent pas redéfinir de méthodes"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript vérifie si les types exposent des membres compatibles, et non s'ils partagent une classe de base nominale. Le LSP exige toujours un comportement à l'exécution compatible.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "lsp"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "En React, un composant qui récupère des données, formate une devise et affiche un grand tableau viole le plus clairement quel principe ?",
    "options": [
      "Principe de ségrégation des interfaces",
      "Le pattern Adapter",
      "Le pattern Observer",
      "Principe de responsabilité unique"
    ],
    "correctIndex": 3,
    "explanation": "La récupération de données, le formatage et la présentation sont des raisons distinctes de changer. Extraire des hooks ou des composants enfants peut restaurer le SRP.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Que dit la règle des dépendances de l'architecture propre (clean architecture) ?",
    "options": [
      "Les dépendances du code source pointent vers l'intérieur, vers les abstractions",
      "L'interface utilisateur doit importer directement les implémentations de base de données",
      "Les bases de données doivent définir les cas d'utilisation",
      "Les frameworks doivent posséder les règles métier"
    ],
    "correctIndex": 0,
    "explanation": "Les couches internes expriment la politique et le comportement du domaine, tandis que les couches externes contiennent les frameworks et les détails. Les dépendances doivent pointer vers les abstractions internes stables.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "En conception pilotée par le domaine (domain-driven design), que fournit principalement un contexte borné ?",
    "options": [
      "Un seul modèle identique partagé partout",
      "Une frontière explicite où un modèle particulier s'applique",
      "Des entités anémiques sans comportement",
      "La suppression du langage du domaine"
    ],
    "correctIndex": 1,
    "explanation": "Un contexte borné définit où un modèle et son langage omniprésent sont valides. Il empêche des parties sans rapport d'un système de forcer un modèle unique et confus.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "cohesion"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Quand des tests écrits contre une interface peuvent-ils être réutilisés pour plusieurs implémentations ?",
    "options": [
      "Lorsque les tests inspectent des champs privés",
      "Lorsque les implémentations partagent une classe de base",
      "Lorsque les substitutions satisfont le même contrat comportemental",
      "Lorsque les tests construisent directement des classes concrètes"
    ],
    "correctIndex": 2,
    "explanation": "Les tests axés sur le contrat s'appliquent à toute implémentation qui respecte le même comportement. Cela combine les tests unitaires et la substituabilité de type LSP.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "lsp"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Qu'est-ce qui caractérise l'anti-pattern God object ?",
    "options": [
      "Trop peu de méthodes",
      "Une ségrégation stricte des interfaces",
      "Un héritage profond sans dépendances",
      "Une seule classe détenant trop de responsabilités"
    ],
    "correctIndex": 3,
    "explanation": "Un God object centralise des responsabilités et des connaissances sans rapport. Il a tendance à avoir une faible cohésion et devient une source fréquente de couplage.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Quel choix réduit le plus les effets en cascade lorsqu'une règle métier change ?",
    "options": [
      "Placer la règle dans une seule classe cohésive",
      "La dupliquer dans les contrôleurs",
      "Ajouter des drapeaux globaux pour chaque appelant",
      "Faire hériter toutes les classes de cette classe"
    ],
    "correctIndex": 0,
    "explanation": "Un seul domicile cohésif pour une règle limite le nombre de modules à modifier. La duplication et un héritage étendu augmentent généralement le couplage.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Pour ajouter un nouveau format de fichier sans modifier le code client existant, quel principe est le plus pertinent ?",
    "options": [
      "Principe de ségrégation des interfaces",
      "Principe ouvert/fermé",
      "Principe de substitution de Liskov",
      "L'encapsulation"
    ],
    "correctIndex": 1,
    "explanation": "L'OCP demande des points d'extension afin que les clients continuent de fonctionner lorsque des formats sont ajoutés. Une stratégie courante est une interface de parseur partagée avec de nouvelles implémentations.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Une sous-classe lève une erreur pour une méthode de base que la classe de base prend en charge. Quel principe est violé ?",
    "options": [
      "Principe de responsabilité unique",
      "Principe d'inversion des dépendances",
      "Principe de substitution de Liskov",
      "Principe de ségrégation des interfaces"
    ],
    "correctIndex": 2,
    "explanation": "Les clients ne peuvent pas traiter la sous-classe en toute sécurité comme le type de base lorsque le comportement attendu disparaît. Le LSP exige que les sous-types préservent des contrats utilisables.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Quelle est la meilleure refactorisation ISP pour une interface volumineuse ?",
    "options": [
      "Rendre chaque méthode optionnelle",
      "Ajouter davantage de sous-classes concrètes",
      "Forcer tous les clients à l'implémenter",
      "La diviser en interfaces spécifiques à un rôle"
    ],
    "correctIndex": 3,
    "explanation": "Des interfaces spécifiques à un rôle permettent à chaque client de ne dépendre que de ce dont il a besoin. Les méthodes optionnelles ou les implémentations forcées masquent le vrai problème de conception.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Selon le DIP, quelle direction de dépendance est préférée ?",
    "options": [
      "La politique comme le détail pointent vers les abstractions",
      "Les abstractions pointent vers les détails concrets",
      "Les détails pointent uniquement vers la politique",
      "Les politiques pointent vers les frameworks"
    ],
    "correctIndex": 0,
    "explanation": "Les abstractions se situent entre la politique de haut niveau et l'implémentation de bas niveau. Les deux côtés dépendent du contrat plutôt que l'un de l'autre directement.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Quel symptôme suggère le plus clairement un couplage fort ?",
    "options": [
      "Des contrats clairs entre les modules",
      "Des tests isolés faciles",
      "De nombreux modules sans rapport doivent changer ensemble",
      "De petites API publiques"
    ],
    "correctIndex": 2,
    "explanation": "Lorsqu'une modification force des changements coordonnés étendus, les modules dépendent probablement des détails les uns des autres. Les contrats et l'injection peuvent relâcher ces dépendances.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Comment l'encapsulation protège-t-elle une classe ?",
    "options": [
      "En rendant toutes les méthodes static",
      "En augmentant la profondeur d'héritage",
      "En restreignant l'accès direct à l'état interne",
      "En supprimant tous les constructeurs"
    ],
    "correctIndex": 2,
    "explanation": "Un accès restreint permet à la classe de valider les transitions et de garder son état cohérent. Les clients s'appuient sur le comportement public plutôt que sur la représentation interne.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Quelle est la principale différence entre la composition et l'héritage ?",
    "options": [
      "La composition ne peut pas utiliser d'interfaces",
      "La composition utilise toujours des champs privés",
      "La composition supprime le polymorphisme",
      "La composition assemble le comportement à partir de collaborations d'objets"
    ],
    "correctIndex": 3,
    "explanation": "La composition construit un nouvel objet à partir d'autres objets plutôt que de dériver le comportement via une hiérarchie. Elle maintient souvent des variations plus petites et plus faciles à recombiner.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "L'injection par constructeur est une forme courante de quelle idée ?",
    "options": [
      "L'injection de dépendances",
      "Le Template Method",
      "L'héritage reposant uniquement sur la composition",
      "La notification Observer"
    ],
    "correctIndex": 0,
    "explanation": "L'injection par constructeur fournit des collaborateurs lorsqu'un objet est créé. Elle rend les dépendances explicites et soutient le DIP en acceptant des abstractions.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Quelle affirmation résume le mieux SOLID ?",
    "options": [
      "C'est un outil de build JavaScript",
      "C'est un ensemble de principes de conception pour un logiciel orienté objet maintenable",
      "Cela exige d'utiliser toujours l'héritage",
      "Cela ne s'applique qu'à un seul langage de programmation"
    ],
    "correctIndex": 1,
    "explanation": "SOLID regroupe cinq principes qui guident les responsabilités, l'extension, la substitution, les interfaces et les dépendances. Ils s'appliquent à de nombreux langages orientés objet, dont TypeScript.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "solid-in-react"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "```\nclass User {\n  saveToDatabase(user) {}\n  sendWelcomeEmail(user) {}\n}\n```\n\nQuel principe est violé, et quelle refactorisation le corrige ?",
    "options": [
      "OCP ; répartir les deux méthodes dans des sous-classes distinctes",
      "LSP ; rendre sendWelcomeEmail protected",
      "SRP ; déplacer la persistance et l'envoi d'e-mails dans des collaborateurs distincts",
      "ISP ; ajouter une interface contenant les deux méthodes"
    ],
    "correctIndex": 2,
    "explanation": "La classe a à la fois des responsabilités de persistance et de messagerie, ce qui lui donne plus d'une raison de changer. Séparer un repository d'un service d'e-mail garde chaque responsabilité cohésive.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "```\nclass DiscountCalculator {\n  discount(order) {\n    if (order.type === \"VIP\") return 0.2;\n    if (order.type === \"NEW\") return 0.1;\n    return 0;\n  }\n}\n```\n\nQuel principe est violé lorsque chaque nouveau type exige la modification de cette méthode ?",
    "options": [
      "ISP ; diviser le type d'order en interfaces",
      "LSP ; redéfinir discount dans des sous-classes",
      "DIP ; injecter un logger",
      "OCP ; remplacer les conditions par des stratégies de remise interchangeables"
    ],
    "correctIndex": 3,
    "explanation": "Ajouter une remise exige actuellement la modification d'une logique existante, ce qui rompt l'OCP. Une interface de stratégie partagée permet d'ajouter de nouvelles remises comme de nouvelles implémentations.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "```\nclass Rectangle {\n  setWidth(w) { this.width = w; }\n}\nclass Square extends Rectangle {\n  setWidth(w) { throw new Error(\"unsupported\"); }\n}\n```\n\nQuel principe est violé ?",
    "options": [
      "LSP ; Square n'est pas substituable à Rectangle",
      "SRP ; la géométrie et les erreurs sont mélangées",
      "ISP ; la classe a besoin de plus d'interfaces",
      "DIP ; la sous-classe dépend d'une erreur concrète"
    ],
    "correctIndex": 0,
    "explanation": "Du code client qui accepte un Rectangle peut casser lorsqu'on lui donne un Square parce que setWidth ne fonctionne plus. Le LSP exige que les sous-types préservent le comportement de base.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "```\ninterface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n```\n\nQuel principe est violé ?",
    "options": [
      "SRP ; work et eat sont tous deux des actions",
      "ISP ; Robot est forcé de dépendre de eat",
      "DIP ; Robot dépend d'une interface",
      "OCP ; Robot ne peut pas être étendu"
    ],
    "correctIndex": 1,
    "explanation": "Les clients de Robot ne devraient pas avoir à implémenter un comportement de manger. Diviser Worker en interfaces de rôles plus petites résout la violation ISP.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "```\nclass OrderService {\n  constructor() {\n    this.repo = new SqlOrderRepository();\n  }\n}\n```\n\nQuel principe est violé, et quelle refactorisation aide ?",
    "options": [
      "OCP ; ajouter un switch pour les repositories",
      "LSP ; créer une sous-classe de SqlOrderRepository",
      "DIP ; injecter une abstraction OrderRepository",
      "ISP ; diviser OrderService en interfaces"
    ],
    "correctIndex": 2,
    "explanation": "OrderService crée directement un repository concret de bas niveau. Injecter une abstraction inverse la dépendance et permet d'autres implémentations de stockage.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "```\nclass PaymentProcessor {\n  charge(amount) {}\n  formatCurrency(amount) {}\n  logAudit(message) {}\n  sendReceipt(email) {}\n}\n```\n\nQuel concept fondateur est le plus faible dans cette classe ?",
    "options": [
      "L'encapsulation",
      "L'héritage",
      "L'abstraction",
      "La cohésion"
    ],
    "correctIndex": 3,
    "explanation": "Le paiement, le formatage, l'audit et la messagerie sont des responsabilités faiblement liées. La classe a une faible cohésion et devrait être répartie selon des rôles délimités.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "```\nclass EmailService {\n  constructor() {\n    this.client = new SmtpClient();\n    this.logger = new FileLogger();\n  }\n  send(message) {}\n}\n```\n\nQuel problème de conception est montré ?",
    "options": [
      "Un couplage fort à une infrastructure concrète",
      "Une forte cohésion par des responsabilités délimitées",
      "Le LSP par la substitution",
      "L'ISP par de petites interfaces"
    ],
    "correctIndex": 0,
    "explanation": "Le service crée et possède des implémentations concrètes SMTP et de journalisation sur fichier. Injecter des abstractions pour le client et le logger réduirait le couplage.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "dip"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "```\ninterface PaymentProcessor {\n  pay(amount: number): void;\n}\nclass Checkout {\n  constructor(processor: PaymentProcessor) {}\n}\n```\n\nQue montre principalement l'interface ?",
    "options": [
      "L'encapsulation de champs privés",
      "L'abstraction du comportement de paiement",
      "L'héritage depuis une classe de base",
      "Un code smell appelé feature envy"
    ],
    "correctIndex": 1,
    "explanation": "PaymentProcessor décrit le comportement dont Checkout a besoin sans exposer d'implémentation concrète. C'est l'abstraction exprimée par une interface.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "```\nclass BankAccount {\n  balance = 0;\n  withdraw(amount) { this.balance -= amount; }\n}\n```\n\nQuel est le principal problème d'encapsulation ?",
    "options": [
      "La méthode withdraw est trop abstraite",
      "La classe devrait hériter de Account",
      "Un balance public permet des modifications externes d'état invalides",
      "La classe viole l'OCP parce qu'elle a des méthodes"
    ],
    "correctIndex": 2,
    "explanation": "Tout appelant peut définir balance directement et contourner les règles de retrait. Rendre le champ privé et exposer des opérations contrôlées protège l'invariant.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "```\nclass Animal {\n  speak() {}\n}\nclass Dog extends Animal {\n  speak() { return \"woof\"; }\n}\n```\n\nQue montre ce code ?",
    "options": [
      "La composition au lieu de l'héritage",
      "Une violation de l'ISP",
      "Une injection de dépendances dans un constructeur",
      "L'héritage avec une relation is-a et la redéfinition"
    ],
    "correctIndex": 3,
    "explanation": "Dog est un Animal spécialisé et redéfinit speak avec son propre comportement. L'exemple montre l'héritage et la redéfinition de méthode.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "polymorphism"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "```\nclass Engine {\n  start() {}\n}\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n```\n\nQue montre Car ?",
    "options": [
      "La composition par délégation à un objet Engine",
      "Une violation du LSP",
      "La création par factory method statique",
      "Une interface volumineuse"
    ],
    "correctIndex": 0,
    "explanation": "Car est construit à partir d'un collaborateur Engine plutôt que d'en hériter. C'est la composition et la délégation du comportement.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "coupling"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "```\ninterface Shape { area(): number; }\nclass Circle implements Shape { area() { return 1; } }\nclass Square implements Shape { area() { return 2; } }\nfunction total(shapes) { return shapes.reduce((sum, s) => sum + s.area(), 0); }\n```\n\nQu'est-ce qui est montré ?",
    "options": [
      "L'encapsulation par des champs privés",
      "Le polymorphisme par un contrat Shape partagé",
      "Un algorithme Template Method",
      "Un couplage fort à des classes concrètes"
    ],
    "correctIndex": 1,
    "explanation": "La fonction total ne se soucie pas que chaque élément soit un Circle ou un Square. Elle s'appuie sur l'opération Shape partagée, ce qui montre le polymorphisme.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "```\ninterface Readable { read(): string; }\ninterface Writable { write(text: string): void; }\nclass ReadOnlyStore implements Readable {\n  read() { return \"data\"; }\n}\n```\n\nQuel principe reflète le fait de garder Readable séparé de Writable ?",
    "options": [
      "ISP",
      "LSP",
      "SRP",
      "DIP"
    ],
    "correctIndex": 0,
    "explanation": "Les clients qui ne font que lire ne devraient pas dépendre du comportement d'écriture. Des interfaces de rôles distinctes reflètent l'ISP et réduisent le couplage inutile.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "```\nclass InvoiceService {\n  constructor(taxCalculator) { this.tax = taxCalculator; }\n}\n```\n\nQuelle technique est utilisée ici ?",
    "options": [
      "Le Template Method",
      "L'injection de dépendances",
      "La conversion Adapter",
      "La réutilisation par héritage"
    ],
    "correctIndex": 1,
    "explanation": "taxCalculator est fourni depuis l'extérieur du constructeur au lieu d'être créé dans la classe. C'est l'injection de dépendances, qui soutient le DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "```\nabstract class Dialog {\n  createButton() { return new Button(); }\n  render() { this.createButton(); }\n}\nclass MacDialog extends Dialog {\n  createButton() { return new MacButton(); }\n}\n```\n\nQuel pattern est illustré ?",
    "options": [
      "Factory Method",
      "Observer",
      "Decorator",
      "Facade"
    ],
    "correctIndex": 0,
    "explanation": "La classe de base définit une méthode de création que les sous-classes peuvent redéfinir. C'est le pattern Factory Method appliqué à la création de boutons.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "inheritance"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "```\ninterface ShippingCost { calculate(order): number; }\nclass StandardShipping implements ShippingCost { calculate(order) { return 5; } }\nclass Checkout {\n  constructor(cost) { this.cost = cost; }\n}\n```\n\nQuel pattern est montré ?",
    "options": [
      "Adapter",
      "Strategy",
      "Observer",
      "Template Method"
    ],
    "correctIndex": 1,
    "explanation": "ShippingCost encapsule un algorithme derrière un contrat commun que Checkout peut accepter. C'est Strategy, et cela soutient l'OCP.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "```\nclass EventBus {\n  constructor() { this.listeners = []; }\n  subscribe(fn) { this.listeners.push(fn); }\n  publish(event) { this.listeners.forEach(fn => fn(event)); }\n}\n```\n\nQuel pattern est montré ?",
    "options": [
      "Facade",
      "Adapter",
      "Observer",
      "Factory Method"
    ],
    "correctIndex": 2,
    "explanation": "EventBus maintient des abonnés et les notifie lorsqu'un événement est publié. C'est le pattern Observer avec un sujet et des observateurs.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "abstraction"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "```\ninterface Logger { log(message): void; }\nclass LegacyWriter { writeLine(text) {} }\nclass LoggerAdapter implements Logger {\n  constructor(legacy) { this.legacy = legacy; }\n  log(message) { this.legacy.writeLine(message); }\n}\n```\n\nQuel pattern est montré ?",
    "options": [
      "Decorator",
      "Strategy",
      "Facade",
      "Adapter"
    ],
    "correctIndex": 3,
    "explanation": "LoggerAdapter traduit l'interface Logger vers l'interface LegacyWriter. Les clients peuvent utiliser du code hérité sans dépendre de son nom de méthode incompatible.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "```\nclass Notifier { send(message) { console.log(message); } }\nclass SlackNotifier {\n  constructor(inner) { this.inner = inner; }\n  send(message) { this.inner.send(\"SLACK \" + message); }\n}\n```\n\nQuel pattern est montré ?",
    "options": [
      "Decorator",
      "Adapter",
      "Observer",
      "Factory Method"
    ],
    "correctIndex": 0,
    "explanation": "SlackNotifier enveloppe un autre Notifier, préserve son interface et ajoute du comportement. C'est Decorator implémenté avec la composition.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "```\nabstract class Report {\n  build() {\n    this.load();\n    this.format();\n    this.save();\n  }\n}\nclass PdfReport extends Report { load() {} format() {} save() {} }\n```\n\nQuel pattern est montré ?",
    "options": [
      "Observer",
      "Template Method",
      "Adapter",
      "Strategy"
    ],
    "correctIndex": 1,
    "explanation": "Report.build fige la séquence de l'algorithme tandis que les sous-classes fournissent les étapes. C'est le pattern Template Method.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "```\nclass CheckoutFacade {\n  constructor(inventory, payment) { this.inventory = inventory; this.payment = payment; }\n  placeOrder(order) { this.inventory.reserve(order); this.payment.charge(order); }\n}\n```\n\nQuel pattern est montré ?",
    "options": [
      "Decorator",
      "Adapter",
      "Facade",
      "Observer"
    ],
    "correctIndex": 2,
    "explanation": "CheckoutFacade donne aux clients une seule opération simple au-dessus de plusieurs appels au sous-système. Ce point d'entrée simplifié est le pattern Facade.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "```\nconst handlers = {\n  pdf: pdfHandler,\n  csv: csvHandler\n};\nfunction exportReport(kind) { return handlers[kind].render(); }\n```\n\nQuelle refactorisation supprime le mieux un ancien switch comme celui-ci ?",
    "options": [
      "Déplacer le switch dans l'interface utilisateur",
      "Dupliquer les handlers pour chaque appelant",
      "Ajouter davantage de conditions pour les nouveaux formats",
      "Remplacer la condition par une recherche de collaborateurs"
    ],
    "correctIndex": 3,
    "explanation": "Une recherche de handlers sépare la sélection de l'exécution et rend les nouveaux formats additifs. Cette refactorisation soutient l'OCP et le polymorphisme.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "ocp"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "```\nclass UtilityUser {\n  validateEmail() {}\n  calculateTax() {}\n  renderChart() {}\n  sendSms() {}\n}\n```\n\nQuel code smell est le plus marqué ?",
    "options": [
      "Un God object avec une faible cohésion",
      "Un usage excessif de petites interfaces",
      "Une application correcte du SRP",
      "Une pure inversion des dépendances"
    ],
    "correctIndex": 0,
    "explanation": "La classe combine des préoccupations sans rapport : validation, fiscalité, affichage et messagerie. Ce smell de God object est étroitement lié à une faible cohésion.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "```\nclass InvoiceService {\n  constructor(clock) { this.clock = clock; }\n  isOverdue(invoice) { return this.clock.now() > invoice.due; }\n}\n```\n\nPourquoi est-ce favorable aux tests unitaires ?",
    "options": [
      "Cela rend la méthode plus longue",
      "Cela permet aux tests de fournir un temps déterministe",
      "Cela supprime toutes les dépendances",
      "Cela augmente le couplage à l'horloge globale"
    ],
    "correctIndex": 1,
    "explanation": "L'horloge injectée peut être remplacée par un faux dans les tests. Des dépendances déterministes rendent les tests unitaires reproductibles et ciblés.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "```\ninterface PaymentGateway {\n  authorize(amount: number): Promise<string>;\n  capture(id: string): Promise<void>;\n}\ndeclare const gateway: PaymentGateway;\n```\n\nQu'est-ce que cela montre à propos de SOLID en TypeScript ?",
    "options": [
      "Les classes doivent hériter de PaymentGateway",
      "Les interfaces TypeScript ne peuvent pas décrire de méthodes asynchrones",
      "Les interfaces expriment des contrats que les implémentations satisfont structurellement",
      "Les types Promise empêchent l'injection de dépendances"
    ],
    "correctIndex": 2,
    "explanation": "Les interfaces TypeScript décrivent les membres requis, y compris les méthodes asynchrones. Les implémentations satisfont le contrat structurellement, ce qui soutient l'abstraction et le DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "```\nfunction UserCard({ user }) {\n  const formatted = fetchCurrency(user.balance);\n  return renderTable(formatted);\n}\n```\n\nQuel problème SOLID apparaît dans ce composant React ?",
    "options": [
      "Une violation ISP due à trop de props",
      "Une violation LSP due à une mauvaise sous-classe",
      "Un mauvais usage de Decorator",
      "Une violation SRP due à la récupération, au formatage et à l'affichage"
    ],
    "correctIndex": 3,
    "explanation": "Le composant combine la récupération de données, le formatage et la présentation. Extraire des hooks, des helpers ou des composants enfants sépare ces raisons de changer.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "```\ninterface OrderRepository {\n  find(id: string): Promise<Order>;\n}\nclass PlaceOrder {\n  constructor(repo: OrderRepository) { this.repo = repo; }\n}\n```\n\nQuelle idée de l'architecture propre est montrée ?",
    "options": [
      "Un cas d'utilisation dépend d'une abstraction, pas d'une base de données",
      "L'interface utilisateur possède le modèle de domaine",
      "Un framework définit la règle métier",
      "Les modules de bas niveau définissent la politique de haut niveau"
    ],
    "correctIndex": 0,
    "explanation": "PlaceOrder représente la politique applicative et s'appuie sur une interface plutôt que sur une base de données concrète. La dépendance pointe vers l'intérieur, vers une abstraction.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "```\nclass Order {\n  #total = 0;\n  addItem(item) { this.#total += item.price; }\n  markPaid() { this.paid = true; }\n}\n```\n\nQuelle pratique DDD est montrée ici ?",
    "options": [
      "Un modèle de domaine anémique avec des setters publics",
      "Un comportement du domaine placé sur l'entité",
      "Une logique de repository dans l'interface utilisateur",
      "La conversion Adapter d'une API externe"
    ],
    "correctIndex": 1,
    "explanation": "Order expose des opérations significatives qui modifient son état au lieu de ne s'appuyer que sur des setters. Cela garde le comportement du domaine près de l'entité et aide à protéger les invariants.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "```\nclass FakeOrderRepository implements OrderRepository {\n  find(id) { return Promise.resolve(fixtures[id]); }\n}\n```\n\nPourquoi cela soutient-il les tests et SOLID ?",
    "options": [
      "Cela supprime le besoin d'assertions",
      "Cela dépend d'une base de données concrète",
      "Un double de test peut se substituer parce qu'il respecte le même contrat",
      "Cela rend les interfaces inutiles"
    ],
    "correctIndex": 2,
    "explanation": "Le faux implémente la même interface que le vrai repository, de sorte que les clients peuvent l'utiliser tel quel. Cela reflète la substitution de type LSP et le DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "lsp"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "```\nclass ReportService {\n  generate() {\n    const logger = new DatabaseLogger();\n    logger.write(\"report\");\n  }\n}\n```\n\nQuel anti-pattern est présent ?",
    "options": [
      "Le feature envy dans le logger",
      "Une dépendance codée en dur créée dans une méthode",
      "Un usage correct du Factory Method",
      "Une ségrégation excessive des interfaces"
    ],
    "correctIndex": 3,
    "explanation": "Le service crée son propre logger concret, ce qui rend la dépendance cachée et difficile à substituer. Injecter une abstraction Logger évite cet anti-pattern du DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "dip"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "```\nclass Report {\n  loadData() {}\n  calculateTotals() {}\n  renderPdf() {}\n  uploadToS3() {}\n}\n```\n\nQuel principe est violé ?",
    "options": [
      "SRP",
      "LSP",
      "ISP",
      "DIP"
    ],
    "correctIndex": 0,
    "explanation": "Le chargement, le calcul, l'affichage et le téléversement sont des responsabilités distinctes. Les répartir entre des collaborateurs délimités donne à la conception une raison de changer par rôle.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "```\nclass Parser {\n  parse(input, kind) {\n    if (kind === \"json\") return JSON.parse(input);\n    if (kind === \"yaml\") return parseYaml(input);\n  }\n}\n```\n\nAjouter XML exige la modification de cette classe. Quel principe est violé ?",
    "options": [
      "ISP",
      "OCP",
      "LSP",
      "L'encapsulation"
    ],
    "correctIndex": 1,
    "explanation": "De nouveaux types de parseurs exigent la modification d'une logique conditionnelle existante, donc la classe n'est pas fermée à la modification. Des implémentations de parseurs distinctes derrière un contrat soutiennent l'OCP.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "```\nclass Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n```\n\nQuel principe est violé ?",
    "options": [
      "DIP",
      "ISP",
      "LSP",
      "SRP"
    ],
    "correctIndex": 2,
    "explanation": "Penguin ne peut pas être utilisé partout où Bird est attendu parce que fly échoue. Le LSP exige que les sous-types gardent le contrat de base utilisable.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "```\ninterface Printer { print(): void; fax(): void; scan(): void; }\nclass BasicPrinter implements Printer {\n  print() {}\n  fax() { throw new Error(\"no fax\"); }\n  scan() { throw new Error(\"no scan\"); }\n}\n```\n\nQuel principe est violé ?",
    "options": [
      "OCP",
      "DIP",
      "SRP",
      "ISP"
    ],
    "correctIndex": 3,
    "explanation": "BasicPrinter est forcé d'implémenter des opérations qu'il ne peut pas prendre en charge. Diviser Printer en capacités plus petites résout la violation ISP.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "```\nclass NotificationService {\n  send(message) {\n    const sender = new EmailSender();\n    sender.deliver(message);\n  }\n}\n```\n\nQuel principe est violé ?",
    "options": [
      "DIP",
      "LSP",
      "ISP",
      "OCP"
    ],
    "correctIndex": 0,
    "explanation": "NotificationService dépend directement de l'EmailSender concret. Injecter une abstraction d'expéditeur permet de substituer d'autres canaux de notification.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "```\nclass PaymentProcessor {\n  pay(amount) {}\n  formatDate(date) {}\n  writeLog(text) {}\n  sendEmail(address) {}\n}\n```\n\nQuel concept fondateur est le plus faible ?",
    "options": [
      "L'abstraction",
      "La cohésion",
      "L'héritage",
      "Le polymorphisme"
    ],
    "correctIndex": 1,
    "explanation": "Le traitement des paiements, le formatage de dates, la journalisation et l'envoi d'e-mails ne forment pas un module délimité unique. La classe a une faible cohésion et plusieurs raisons de changer.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "```\nclass OrderTotal {\n  value(order) {\n    return PaymentGateway.round(order.subtotal * order.taxRate);\n  }\n}\n```\n\nQuel problème de couplage apparaît ?",
    "options": [
      "Trop d'interfaces",
      "Une profondeur d'héritage excessive",
      "Une dépendance statique à PaymentGateway rend l'isolement difficile",
      "Une faible cohésion due uniquement à la logique de calcul"
    ],
    "correctIndex": 2,
    "explanation": "OrderTotal dépend d'une passerelle statique concrète pour l'arrondi. Cette dépendance cachée le couple à l'infrastructure et complique les tests isolés.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "unit-testing"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "```\ninterface Notifier {\n  send(message: string): void;\n}\nclass Checkout {\n  constructor(notifier: Notifier) {}\n}\n```\n\nQuel est le principal bénéfice de Notifier ici ?",
    "options": [
      "Il fait hériter Checkout de Notifier",
      "Il masque tous les champs de Checkout",
      "Il force chaque notifier à être une classe",
      "Il permet à Checkout de dépendre d'un contrat de comportement"
    ],
    "correctIndex": 3,
    "explanation": "Notifier exprime ce dont Checkout a besoin sans nommer de mécanisme de livraison concret. Cette abstraction soutient le DIP et la substitution.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "dip"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "```\nclass Counter {\n  count = 0;\n  increment() { this.count++; }\n}\n```\n\nQuelle refactorisation d'encapsulation est la plus appropriée ?",
    "options": [
      "Rendre count privé et exposer un getter en lecture seule",
      "Rendre increment static",
      "Supprimer la classe et utiliser des globales",
      "Ajouter un second champ count public"
    ],
    "correctIndex": 0,
    "explanation": "Un champ privé empêche les appelants de définir des valeurs arbitraires. Un getter peut toujours exposer le compte sans permettre de mutation incontrôlée.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "refactoring"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "```\nclass Person {\n  describe() { return \"person\"; }\n}\nclass Student extends Person {\n  describe() { return \"student \" + super.describe(); }\n}\n```\n\nQu'est-ce que cela montre ?",
    "options": [
      "La composition avec délégation",
      "L'héritage avec redéfinition et réutilisation",
      "Une violation du DIP",
      "Un Adapter pour Person"
    ],
    "correctIndex": 1,
    "explanation": "Student dérive de Person et réutilise le résultat de describe de la base via super. L'exemple montre l'héritage et la redéfinition de méthode.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "polymorphism"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "```\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  drive() { this.engine.start(); }\n}\nconst car = new Car(new ElectricEngine());\n```\n\nQuelles sont les deux idées montrées ?",
    "options": [
      "L'héritage et Adapter",
      "L'ISP et le Template Method",
      "La composition et l'injection de dépendances",
      "Observer et Factory Method"
    ],
    "correctIndex": 2,
    "explanation": "Car contient un collaborateur Engine plutôt que d'en hériter, et le moteur est fourni depuis l'extérieur. Cela montre la composition associée à l'injection de dépendances.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "dependency-injection"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "```\ninterface Discount {\n  apply(total: number): number;\n}\nclass VipDiscount implements Discount { apply(total) { return total * 0.8; } }\nclass Checkout {\n  constructor(discount) { this.discount = discount; }\n}\n```\n\nQu'est-ce qui est montré ?",
    "options": [
      "La conversion Adapter",
      "L'héritage Template Method",
      "La notification Observer",
      "Le polymorphisme via une stratégie interchangeable"
    ],
    "correctIndex": 3,
    "explanation": "Checkout dépend du contrat Discount et peut accepter toute implémentation. C'est le polymorphisme utilisé comme Strategy.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "strategy"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "```\ninterface ReadRepository { get(id: string): Promise<Item>; }\ninterface ListRepository { list(): Promise<Item[]>; }\nclass ItemService {\n  constructor(repo: ReadRepository & ListRepository) {}\n}\n```\n\nQuel principe a guidé la division des interfaces ?",
    "options": [
      "ISP",
      "LSP",
      "OCP",
      "DIP"
    ],
    "correctIndex": 0,
    "explanation": "Lire un élément et lister des éléments sont des rôles clients distincts. Les garder comme interfaces distinctes suit l'ISP et rend les dépendances plus précises.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "```\nclass ReportController {\n  constructor(renderer) { this.renderer = renderer; }\n}\nconst controller = new ReportController(new HtmlRenderer());\n```\n\nQuelle technique est montrée ?",
    "options": [
      "Factory Method",
      "L'injection par constructeur",
      "Le Template Method",
      "L'enveloppe Adapter"
    ],
    "correctIndex": 1,
    "explanation": "La dépendance renderer est transmise au constructeur lors de la création du contrôleur. C'est l'injection par constructeur, qui soutient le DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "```\nclass Dialog {\n  createButton() { return new Button(); }\n}\nclass LinuxDialog extends Dialog {\n  createButton() { return new LinuxButton(); }\n}\n```\n\nQuel pattern est montré ?",
    "options": [
      "Observer",
      "Decorator",
      "Factory Method",
      "Strategy"
    ],
    "correctIndex": 2,
    "explanation": "Une classe de base définit une méthode de création et une sous-classe modifie le produit. C'est le pattern Factory Method.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "inheritance"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "```\nclass Sorter {\n  constructor(strategy) { this.strategy = strategy; }\n  sort(items) { return this.strategy.sort(items); }\n}\n```\n\nQuel pattern est montré ?",
    "options": [
      "Adapter",
      "Observer",
      "Facade",
      "Strategy"
    ],
    "correctIndex": 3,
    "explanation": "Sorter délègue le tri à un objet stratégie injecté. De nouveaux algorithmes peuvent être introduits sans modifier Sorter, ce qui soutient aussi l'OCP.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "```\nclass Topic {\n  constructor() { this.subscribers = []; }\n  subscribe(fn) { this.subscribers.push(fn); }\n  publish(value) { this.subscribers.forEach(fn => fn(value)); }\n}\n```\n\nQuel pattern est montré ?",
    "options": [
      "Observer",
      "Adapter",
      "Factory Method",
      "Template Method"
    ],
    "correctIndex": 0,
    "explanation": "Topic garde une liste d'abonnés et leur diffuse les valeurs publiées. C'est le pattern Observer.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "abstraction"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "```\ninterface Thermometer { readCelsius(): number; }\nclass FahrenheitSensor {\n  readFahrenheit() { return 72; }\n}\nclass CelsiusAdapter implements Thermometer {\n  readCelsius() { return (new FahrenheitSensor().readFahrenheit() - 32) * 5 / 9; }\n}\n```\n\nQuel pattern est montré ?",
    "options": [
      "Decorator",
      "Adapter",
      "Facade",
      "Observer"
    ],
    "correctIndex": 1,
    "explanation": "CelsiusAdapter traduit les lectures en degrés Fahrenheit vers l'interface en Celsius attendue par les clients. Cette traduction de compatibilité est le pattern Adapter.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "abstraction"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "```\nclass Service { run() { return \"base\"; } }\nclass LoggingService {\n  constructor(inner) { this.inner = inner; }\n  run() { console.log(\"run\"); return this.inner.run(); }\n}\n```\n\nQuel pattern est montré ?",
    "options": [
      "Observer",
      "Factory Method",
      "Decorator",
      "Template Method"
    ],
    "correctIndex": 2,
    "explanation": "LoggingService enveloppe un autre Service, ajoute la journalisation et préserve l'opération run. C'est Decorator implémenté par composition.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "```\nabstract class Game {\n  run() { this.setup(); this.play(); this.teardown(); }\n}\nclass Chess extends Game {\n  setup() {}\n  play() {}\n  teardown() {}\n}\n```\n\nQuel pattern est montré ?",
    "options": [
      "Strategy",
      "Adapter",
      "Observer",
      "Template Method"
    ],
    "correctIndex": 3,
    "explanation": "Game définit la séquence run fixe et Chess fournit les étapes concrètes. C'est le pattern Template Method.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Quel est le critère principal utilisé par le SRP pour décider si une classe doit être divisée ?",
    "options": [
      "Le nombre de méthodes publiques qu'elle expose",
      "Le fait qu'elle ait plus d'une raison de changer",
      "Le nombre de ses tests unitaires",
      "Le fait qu'elle implémente une interface"
    ],
    "correctIndex": 1,
    "explanation": "Le SRP énonce qu'une classe ne doit avoir qu'une seule raison de changer, c'est-à-dire qu'un seul acteur ou une seule préoccupation motive ses modifications. Plusieurs raisons sans rapport de changer signalent que les responsabilités doivent être séparées.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Quel schéma de changement illustre le mieux le principe ouvert/fermé ?",
    "options": [
      "Ajouter une nouvelle branche if à un répartiteur existant",
      "Renommer une méthode utilisée par tous les appelants",
      "Ajouter une nouvelle sous-classe sans modifier le code client existant",
      "Déplacer toute la logique dans une seule factory"
    ],
    "correctIndex": 2,
    "explanation": "L'OCP demande que les entités logicielles soient ouvertes à l'extension mais fermées à la modification. Un nouveau comportement doit arriver sous forme de nouveau code, en laissant intact le code existant testé.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "polymorphism"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Selon le LSP, qu'une sous-classe doit-elle préserver lorsqu'elle remplace son type de base ?",
    "options": [
      "Exactement les mêmes noms de champs privés",
      "La liberté de lever de nouvelles exceptions",
      "Une surface publique plus large",
      "Le contrat comportemental de base, y compris les postconditions"
    ],
    "correctIndex": 3,
    "explanation": "Le LSP exige que les objets d'un sous-type soient utilisables partout où le type de base est attendu. Cela signifie respecter les préconditions, les postconditions et les invariants du contrat de base.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "À quel problème l'ISP répond-elle avec une grande interface généraliste ?",
    "options": [
      "Les clients doivent implémenter des méthodes qu'ils n'utilisent jamais",
      "Les sous-classes ne peuvent redéfinir aucune méthode",
      "Les dépendances deviennent trop abstraites pour être testées",
      "La compilation devient plus rapide"
    ],
    "correctIndex": 0,
    "explanation": "L'ISP recommande de nombreuses petites interfaces spécifiques aux clients plutôt qu'une interface volumineuse. Diviser par rôle empêche les clients de dépendre d'opérations qui ne les concernent pas.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Dans l'inversion des dépendances, de quoi les modules de politique de haut niveau doivent-ils dépendre ?",
    "options": [
      "De pilotes de base de données concrets",
      "De classes utilitaires de bas niveau",
      "D'abstractions appartenant à la couche de politique",
      "Des classes concrètes qu'ils instancient"
    ],
    "correctIndex": 2,
    "explanation": "Le DIP énonce que les modules de haut niveau ne doivent pas dépendre de modules de bas niveau ; les deux doivent dépendre d'abstractions. Garder l'abstraction près de la couche de politique rend les règles métier indépendantes de l'infrastructure.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Quel changement de conception augmente le plus directement la cohésion d'un module ?",
    "options": [
      "Regrouper uniquement les fonctions servant un seul objectif",
      "Lui ajouter davantage de dépendances",
      "Y déplacer des helpers sans rapport",
      "Rendre chaque champ public"
    ],
    "correctIndex": 0,
    "explanation": "La cohésion mesure à quel point les éléments d'un module appartiennent ensemble. Un module centré sur un seul objectif est plus facile à comprendre et a moins besoin de changements fréquents.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Pourquoi un couplage fort entre modules est-il considéré comme nuisible ?",
    "options": [
      "Il rend la compilation des tests unitaires plus lente",
      "Il force toutes les classes à implémenter des interfaces",
      "Il garantit une faible cohésion",
      "Il propage les changements et rend les tests isolés difficiles"
    ],
    "correctIndex": 3,
    "explanation": "Un couplage élevé signifie que les modules s'appuient sur les détails internes les uns des autres. Un changement dans un module se propage alors aux autres, et les tests isolés deviennent difficiles.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "abstraction"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Quel est le principal bénéfice de l'abstraction en conception orientée objet ?",
    "options": [
      "Elle supprime le besoin de documentation",
      "Elle masque les détails non pertinents derrière un contrat significatif",
      "Elle rend les classes plus volumineuses",
      "Elle élimine tous les bugs"
    ],
    "correctIndex": 1,
    "explanation": "L'abstraction présente une vue simplifiée d'un concept tout en masquant les détails d'implémentation. Les clients peuvent raisonner sur des capacités plutôt que sur des mécanismes.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Quelle pratique exprime le mieux l'encapsulation ?",
    "options": [
      "Rendre tous les champs publics",
      "Hériter de chaque classe de base",
      "Dupliquer l'état dans chaque méthode",
      "Garder l'état privé et exposer des méthodes contrôlées"
    ],
    "correctIndex": 3,
    "explanation": "L'encapsulation regroupe l'état avec le comportement et restreint l'accès direct aux internes. Des accesseurs contrôlés peuvent faire respecter les invariants et réduire les états invalides.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "abstraction"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Quel est un inconvénient clé des hiérarchies d'héritage profondes ?",
    "options": [
      "Elles suppriment toute réutilisation de code",
      "Elles font dépendre le comportement d'une longue chaîne d'implémentations parentes",
      "Elles empêchent la redéfinition de méthodes",
      "Elles violent automatiquement le SRP"
    ],
    "correctIndex": 1,
    "explanation": "L'héritage réutilise le code mais couple une sous-classe aux détails de ses ancêtres. Les chaînes profondes rendent le comportement difficile à suivre et fragile lorsqu'un parent change.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "coupling"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Comment la composition se compare-t-elle généralement à l'héritage pour la réutilisation ?",
    "options": [
      "Elle copie les champs parents dans chaque sous-classe",
      "Elle exige que chaque objet partage une classe de base",
      "Elle assemble des objets qui se délèguent les uns aux autres",
      "Elle interdit les interfaces"
    ],
    "correctIndex": 2,
    "explanation": "La composition construit un comportement complexe en combinant des objets plus simples et en leur déléguant le travail. Elle garde les collaborateurs remplaçables et évite de lier une classe à un parent fixe.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "coupling"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Qu'est-ce qui permet la répartition polymorphe à un site d'appel ?",
    "options": [
      "Une variable typée comme une abstraction dont l'objet d'exécution fournit l'implémentation",
      "Un switch sur chaque type possible",
      "Un champ public contenant le nom de la classe",
      "Un constructeur qui crée toutes les variantes"
    ],
    "correctIndex": 0,
    "explanation": "Le polymorphisme permet au même appel de se comporter différemment selon le type d'exécution derrière une abstraction. La répartition supprime le besoin de branchements de vérification de type au site d'appel.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une interface définit principalement en TypeScript ?",
    "options": [
      "Des valeurs de champs concrètes pour chaque implémenteur",
      "Un contrat structurel de membres qu'une valeur doit fournir",
      "L'ordre d'exécution des méthodes",
      "Une allocation fixe de mémoire"
    ],
    "correctIndex": 1,
    "explanation": "Une interface TypeScript décrit la forme qu'une valeur doit avoir sans fournir d'implémentation. TypeScript utilise le typage structurel, donc toute forme correspondante la satisfait.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Quelles formes l'injection de dépendances peut-elle prendre lorsque des collaborateurs sont fournis à un objet ?",
    "options": [
      "L'injection par constructeur, par setter et par méthode",
      "L'injection par constructeur uniquement",
      "L'affectation à des variables globales uniquement",
      "L'héritage d'une classe de base"
    ],
    "correctIndex": 0,
    "explanation": "Les dépendances peuvent être injectées par le constructeur, par des méthodes setter après la construction, ou en paramètres de méthodes individuelles. L'injection par constructeur est généralement préférée, car les dépendances requises sont garanties d'être présentes.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Que le pattern Factory Method délègue-t-il aux sous-classes ?",
    "options": [
      "Le stockage de tout l'état du produit",
      "La validation de chaque argument de méthode",
      "La journalisation de chaque appel",
      "La décision de quel produit concret créer"
    ],
    "correctIndex": 3,
    "explanation": "Factory Method définit une interface pour créer un objet mais laisse les sous-classes décider quelle classe instancier. La politique de création peut varier sans changer le client qui appelle la factory.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Quel pattern encapsule une famille d'algorithmes interchangeables derrière une interface commune ?",
    "options": [
      "Adapter",
      "Strategy",
      "Observer",
      "Facade"
    ],
    "correctIndex": 1,
    "explanation": "Strategy définit une famille d'algorithmes et les rend interchangeables via une interface partagée. Le contexte délègue le travail à la stratégie sélectionnée au lieu de brancher sur le type.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Dans le pattern Observer, comment un sujet notifie-t-il ses dépendants ?",
    "options": [
      "En appelant une méthode de notification partagée sur les observateurs enregistrés",
      "En créant une sous-classe de chaque observateur",
      "En stockant tout l'état dans chaque observateur",
      "En levant une exception"
    ],
    "correctIndex": 0,
    "explanation": "Un sujet maintient une liste d'observateurs et invoque une opération de mise à jour commune lorsque son état change. Cela garde le sujet découplé des classes concrètes d'observateurs.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Quel est le but principal du pattern Adapter ?",
    "options": [
      "Ajouter dynamiquement un nouveau comportement à un objet",
      "Créer des objets sans spécifier de classes concrètes",
      "Traduire une interface vers celle attendue par les clients",
      "Définir un algorithme squelette dans une classe de base"
    ],
    "correctIndex": 2,
    "explanation": "Adapter enveloppe un objet et expose l'interface dont les clients ont besoin, en traduisant les appels au besoin. Il permet à des classes incompatibles de collaborer sans modifier aucune des deux.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Comment le pattern Decorator ajoute-t-il des responsabilités à un objet ?",
    "options": [
      "En modifiant le code source de la classe pour chaque fonctionnalité",
      "En héritant de chaque combinaison possible",
      "En rendant toutes les méthodes static",
      "En l'enveloppant avec des objets qui implémentent la même interface"
    ],
    "correctIndex": 3,
    "explanation": "Les décorateurs enveloppent un composant et transmettent les appels tout en ajoutant du comportement avant ou après. Comme ils partagent l'interface du composant, les décorateurs peuvent être empilés dans des combinaisons arbitraires.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Qu'est-ce qui définit le squelette d'un algorithme dans le pattern Template Method ?",
    "options": [
      "Une factory qui retourne un produit",
      "Une méthode de classe de base appelant des étapes hooks redéfinissables",
      "Une interface avec une seule méthode",
      "Un switch côté client"
    ],
    "correctIndex": 1,
    "explanation": "Template Method place la structure invariante de l'algorithme dans une méthode de base et délègue les étapes variables aux sous-classes. La séquence globale reste fixe tandis que les étapes individuelles varient.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Que fournit une Facade dans un sous-système complexe ?",
    "options": [
      "Un point d'entrée unifié simplifié",
      "Un remplacement complet de chaque classe du sous-système",
      "Une garantie de couplage nul",
      "Un mécanisme d'ajout dynamique de méthodes"
    ],
    "correctIndex": 0,
    "explanation": "Une Facade offre une interface de niveau supérieur qui rend un sous-système plus facile à utiliser. Les clients évitent de dépendre des classes internes de ce sous-système.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Quelle définition de la refactorisation est la plus exacte ?",
    "options": [
      "Ajouter des fonctionnalités tout en restructurant en même temps",
      "Réécrire un programme dans un nouveau langage",
      "Restructurer du code sans changer son comportement observable",
      "Supprimer tous les commentaires et les tests"
    ],
    "correctIndex": 2,
    "explanation": "La refactorisation améliore la structure interne tout en préservant le comportement externe. De petites étapes préservant le comportement gardent le code fonctionnel tout au long du changement.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un code smell ?",
    "options": [
      "Une exception d'exécution levée par une bibliothèque",
      "Une convention de nommage obligatoire",
      "Un avertissement du compilateur sur la syntaxe",
      "Un signe superficiel d'un possible problème de conception plus profond"
    ],
    "correctIndex": 3,
    "explanation": "Un code smell est un symptôme dans le code source qui peut indiquer un problème de conception plus profond. Il signale un endroit à examiner plutôt qu'un bug certain.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "anti-patterns"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Quelle propriété caractérise le mieux un bon test unitaire ?",
    "options": [
      "Il exerce tout le système à la fois",
      "Il dépend d'une base de données de production active",
      "Il teste une petite unité isolée avec un retour rapide",
      "Il évite toutes les assertions"
    ],
    "correctIndex": 2,
    "explanation": "Un test unitaire se concentre sur un petit morceau de code et s'exécute indépendamment de ressources externes lentes. Des tests rapides et isolés rendent les échecs faciles à localiser.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Pourquoi TypeScript est-il bien adapté à l'application des principes SOLID ?",
    "options": [
      "Ses types statiques et ses interfaces rendent les contrats explicites",
      "Il interdit entièrement les interfaces",
      "Il n'a aucun concept de modules",
      "Il exige que chaque classe soit abstraite"
    ],
    "correctIndex": 0,
    "explanation": "Les interfaces et les alias de types de TypeScript permettent aux équipes d'exprimer directement les abstractions dans le code. Le typage structurel et les modificateurs d'accès aident à faire respecter les frontières de conception.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Comment le SRP s'applique-t-il à un composant React avec récupération de données, formatage et affichage ?",
    "options": [
      "Les composants React sont exemptés du SRP",
      "Tout déplacer dans un seul hook personnalisé",
      "Utiliser exclusivement des composants classes",
      "Répartir les préoccupations entre hooks ou composants enfants aux rôles délimités"
    ],
    "correctIndex": 3,
    "explanation": "Un composant qui récupère, transforme et affiche a plusieurs raisons de changer. Extraire des hooks pour les données et des enfants de présentation garde chaque pièce délimitée.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Quelle est la règle centrale des dépendances de l'architecture propre (Clean Architecture) ?",
    "options": [
      "Toutes les couches importent la couche framework",
      "Les dépendances pointent des règles métier internes vers les frameworks externes",
      "Les frameworks externes définissent les cas d'utilisation",
      "La couche d'interface utilisateur possède les entités du domaine"
    ],
    "correctIndex": 1,
    "explanation": "L'architecture propre exige que les dépendances du code source pointent vers l'intérieur. Les règles métier ne connaissent rien des frameworks, des bases de données ou des détails d'interface.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "En conception pilotée par le domaine, qu'est-ce qu'un agrégat ?",
    "options": [
      "Une vue de base de données sur toutes les tables",
      "Une bibliothèque de composants d'interface utilisateur",
      "Un regroupement d'entités traité comme une unité pour la cohérence",
      "Une étape du pipeline de build"
    ],
    "correctIndex": 2,
    "explanation": "Un agrégat regroupe des entités liées et des objets-valeurs avec une racine qui fait respecter les invariants. Il définit la frontière au sein de laquelle les règles de cohérence s'appliquent.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Comment le DIP facilite-t-il généralement les tests unitaires ?",
    "options": [
      "Il permet aux tests de substituer des collaborateurs réels par des fakes légers",
      "Il supprime le besoin d'assertions",
      "Il force les tests à utiliser des bases de données de production",
      "Il rend chaque méthode static"
    ],
    "correctIndex": 0,
    "explanation": "Dépendre d'abstractions permet aux tests d'injecter des stubs ou des mocks au lieu de systèmes externes lents. Cela garde les tests rapides et déterministes.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dip"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Qu'est-ce que l'anti-pattern \"God object\" ?",
    "options": [
      "Un objet avec une seule petite méthode",
      "Une classe qui centralise la plupart des responsabilités d'un système",
      "Un objet créé une seule fois",
      "Un objet-valeur bien factorisé"
    ],
    "correctIndex": 1,
    "explanation": "Un God object accumule trop d'état et de comportement, violant le SRP et la cohésion. Il devient un goulot d'étranglement pour les changements et est difficile à tester isolément.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Une classe analyse du CSV, valide des lignes et écrit dans une base de données. Quel couple de concepts décrit le mieux le problème ?",
    "options": [
      "Un couplage élevé et une violation du LSP",
      "L'ISP et une violation du Factory Method",
      "Une faible cohésion et une violation du SRP",
      "L'encapsulation et une violation du Decorator"
    ],
    "correctIndex": 2,
    "explanation": "L'analyse, la validation et la persistance sont des préoccupations distinctes, donc la classe a une faible cohésion. Le SRP demande que ces raisons de changer soient prises en charge par des composants distincts.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Quel mécanisme soutient le plus directement l'OCP lorsqu'on ajoute un nouveau canal de notification ?",
    "options": [
      "Ajouter un cas supplémentaire à un switch de canaux",
      "Modifier la classe de base du notifier",
      "Coder en dur le nom du canal dans le client",
      "Enregistrer une nouvelle implémentation d'une interface de notifier"
    ],
    "correctIndex": 3,
    "explanation": "Enregistrer une nouvelle implémentation étend le comportement sans modifier le code de répartition existant. Le polymorphisme permet au client de traiter tous les canaux uniformément.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "polymorphism"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Une interface promet que find retourne null lorsqu'il ne trouve rien. Quelle implémentation rompt le LSP ?",
    "options": [
      "Celle qui lève une erreur en l'absence de correspondance",
      "Celle qui retourne null en l'absence de correspondance",
      "Celle qui retourne un objet trouvé",
      "Celle qui met les résultats en cache"
    ],
    "correctIndex": 0,
    "explanation": "Lever une erreur au lieu de retourner null viole la postcondition documentée de find. Les appelants écrits contre l'interface peuvent ne pas gérer l'exception.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "interfaces"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Quelle est la correction la plus directe pour une interface volumineuse ReaderWriter utilisée par des clients en lecture seule ?",
    "options": [
      "Lui ajouter davantage de méthodes",
      "Rendre toutes les méthodes optionnelles",
      "La faire hériter d'une interface plus grande",
      "La diviser en interfaces Reader et Writer"
    ],
    "correctIndex": 3,
    "explanation": "Diviser l'interface par rôle permet aux clients en lecture seule de ne dépendre que de la lecture. Des méthodes optionnelles masqueraient les véritables exigences de capacité au lieu de les clarifier.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Quel constructeur suit le mieux le DIP pour un OrderService qui a besoin de stockage ?",
    "options": [
      "constructor() { this.repo = new SqlRepo(); }",
      "constructor(repo: OrderRepository) { this.repo = repo; }",
      "constructor() { this.repo = globalRepo; }",
      "constructor() { this.sql = createSql(); }"
    ],
    "correctIndex": 1,
    "explanation": "Accepter une abstraction OrderRepository permet aux appelants de fournir toute implémentation de stockage. Les autres options lient le service à une dépendance concrète ou globale.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Une Car a besoin d'un Engine qui peut être échangé à l'exécution. Quelle approche convient le mieux ?",
    "options": [
      "Hériter de Engine",
      "Copier les méthodes de Engine dans Car",
      "Détenir une instance de Engine et lui déléguer",
      "Faire de Car une sous-classe de chaque type de moteur"
    ],
    "correctIndex": 2,
    "explanation": "La composition permet de remplacer le moteur sans changer la classe Car. L'héritage figerait la relation à la compilation et exposerait les internes du moteur.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Quel pattern permet à un service de tarification d'ajouter de nouvelles règles sans modifier sa classe principale ?",
    "options": [
      "Strategy",
      "Template Method",
      "Adapter",
      "Facade"
    ],
    "correctIndex": 0,
    "explanation": "Strategy déplace chaque règle de tarification dans une implémentation interchangeable derrière une interface partagée. Les nouvelles règles sont ajoutées comme de nouvelles classes, gardant le cœur fermé à la modification.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Quel bénéfice de couplage Observer fournit-il ?",
    "options": [
      "Il supprime tout état du sujet",
      "Les observateurs doivent hériter du sujet",
      "Le sujet ne dépend que d'une abstraction d'observateur, pas d'observateurs concrets",
      "Il fusionne sujet et observateur en une seule classe"
    ],
    "correctIndex": 2,
    "explanation": "Le sujet ne connaît qu'un contrat minimal d'observateur et maintient une liste d'enregistrements. De nouveaux observateurs peuvent être ajoutés sans changer le sujet.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Une API héritée retourne getPrice() alors que les clients attendent price(). Quel pattern fait le lien ?",
    "options": [
      "Decorator",
      "Adapter",
      "Observer",
      "Strategy"
    ],
    "correctIndex": 1,
    "explanation": "Un Adapter expose price() et appelle en interne getPrice(). L'API héritée reste inchangée tandis que les clients voient l'interface qu'ils attendent.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Quel pattern construit des fonctionnalités comme le cache et la journalisation en empilant des enveloppes ?",
    "options": [
      "Adapter",
      "Factory Method",
      "Facade",
      "Decorator"
    ],
    "correctIndex": 3,
    "explanation": "Les décorateurs implémentent la même interface que le composant enveloppé et délèguent les appels tout en ajoutant du comportement. Empiler des enveloppes est une forme de composition.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Quel pattern fige l'ordre des étapes dans une classe de base et laisse les sous-classes redéfinir les étapes individuelles ?",
    "options": [
      "Template Method",
      "Strategy",
      "Adapter",
      "Observer"
    ],
    "correctIndex": 0,
    "explanation": "Template Method définit le squelette de l'algorithme dans une classe de base et appelle des méthodes d'étapes redéfinissables. La séquence invariante reste à un seul endroit.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Qu'est-ce que Factory Method encapsule ?",
    "options": [
      "La séquence des événements d'interface utilisateur",
      "Toute la sortie de journalisation",
      "Le choix du produit concret à instancier",
      "L'ensemble du modèle de domaine"
    ],
    "correctIndex": 2,
    "explanation": "Factory Method masque quelle classe concrète est créée derrière une méthode de création. Les clients dépendent de l'abstraction du produit plutôt que d'un constructeur précis.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "encapsulation"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Quel pattern réduit la connaissance par le client de nombreuses classes du sous-système ?",
    "options": [
      "Decorator",
      "Facade",
      "Observer",
      "Factory Method"
    ],
    "correctIndex": 1,
    "explanation": "Une Facade présente une interface simplifiée unique devant un sous-système. Les clients interagissent avec cette abstraction au lieu d'apprendre chaque classe interne.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Pourquoi les code smells sont-ils utiles pendant la refactorisation ?",
    "options": [
      "Ils prouvent qu'un bug existe",
      "Ils remplacent le besoin de tests",
      "Ils sont générés par les compilateurs",
      "Ils signalent des zones qui méritent une inspection pour des problèmes de conception"
    ],
    "correctIndex": 3,
    "explanation": "Les code smells sont des indicateurs, et non des certitudes, qu'une conception peut nécessiter une attention. La refactorisation les utilise comme candidats à l'amélioration tandis que les tests protègent le comportement.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Pourquoi un couplage élevé rend-il les tests unitaires plus difficiles à écrire ?",
    "options": [
      "Les tests doivent configurer de nombreux collaborateurs ou une infrastructure réelle",
      "Les tests ne peuvent pas utiliser d'assertions",
      "Les classes cessent de se compiler",
      "Les interfaces deviennent illégales"
    ],
    "correctIndex": 0,
    "explanation": "Un code fortement couplé traîne des dépendances dans chaque fixture de test. Réduire le couplage ou injecter des fakes permet aux tests de se concentrer sur une seule unité.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "coupling"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Comment l'architecture propre garde-t-elle les règles métier indépendantes des frameworks ?",
    "options": [
      "En important le framework dans chaque cas d'utilisation",
      "En stockant toute la logique dans les contrôleurs",
      "En plaçant les abstractions de sorte que les dépendances pointent vers l'intérieur",
      "En supprimant toutes les interfaces"
    ],
    "correctIndex": 2,
    "explanation": "La règle des dépendances rend les couches internes ignorantes des détails externes. Le DIP fournit des interfaces qui permettent aux cas d'utilisation de déclarer ce dont ils ont besoin sans importer d'infrastructure.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Pourquoi un agrégat soutient-il une modélisation de domaine cohésive ?",
    "options": [
      "Il dissémine les invariants dans toute l'application",
      "Il regroupe les invariants liés sous une seule frontière de cohérence",
      "Il supprime entièrement les entités",
      "Il associe une classe à chaque table de base de données"
    ],
    "correctIndex": 1,
    "explanation": "Un agrégat garde les entités et règles liées ensemble sous une racine. Cette frontière rend les invariants plus faciles à faire respecter et le modèle plus cohésif.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "cohesion"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Quelle affirmation relie correctement les anti-patterns aux code smells ?",
    "options": [
      "Un anti-pattern est une mauvaise solution documentée ; un smell est un signe d'alerte",
      "Ce sont des termes identiques",
      "Les smells provoquent toujours des échecs à l'exécution",
      "Les anti-patterns sont toujours intentionnels"
    ],
    "correctIndex": 0,
    "explanation": "Un code smell est un symptôme superficiel qui peut pointer vers un problème plus profond. Un anti-pattern est une solution répétée et inefficace à un problème récurrent.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Quelle fonctionnalité TypeScript exprime le mieux le DIP à une frontière à la compilation ?",
    "options": [
      "Le type any",
      "Une variable globale",
      "Un enum numérique",
      "Une interface décrivant le contrat de dépendance"
    ],
    "correctIndex": 3,
    "explanation": "Une interface capture le contrat sur lequel le code de haut niveau et les implémentations s'accordent. TypeScript vérifie que les objets injectés le satisfont.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Quelle approche React privilégie le mieux la composition à l'héritage ?",
    "options": [
      "Créer de profondes sous-classes d'un composant de base",
      "Construire des écrans à partir de petits composants qui acceptent des children et des props",
      "Placer tout l'état dans un seul module global",
      "Dupliquer les composants pour chaque variation"
    ],
    "correctIndex": 1,
    "explanation": "Le modèle de composants React encourage l'assemblage du comportement à partir de petites pièces qui communiquent via les props et les children. Cela évite des chaînes d'héritage fragiles.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "```\nclass Invoice {\n  calculateTotal(items) {}\n  saveToDb() {}\n  printPdf() {}\n}\n```\n\nQuel principe est violé, et quel refactorage le corrige ?",
    "options": [
      "LSP ; redéfinir chaque méthode dans une sous-classe",
      "SRP ; extraire la persistance et le rendu PDF dans des services distincts",
      "OCP ; ajouter un switch sur les formats de sortie",
      "ISP ; ajouter une interface contenant les trois méthodes"
    ],
    "correctIndex": 1,
    "explanation": "La classe change pour des raisons de tarification, de stockage et de rendu. Séparer ces préoccupations en collaborateurs laisse Invoice concentrée sur la tarification.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "```\nclass Notifier {\n  send(user, channel) {\n    if (channel === \"email\") return this.email(user);\n    if (channel === \"sms\") return this.sms(user);\n  }\n}\n```\n\nQuel principe est violé lorsqu'un canal push est ajouté ?",
    "options": [
      "ISP ; scinder le modèle utilisateur",
      "LSP ; rendre Notifier abstrait",
      "OCP ; remplacer les branches par des stratégies de notification interchangeables",
      "DIP ; injecter un logger"
    ],
    "correctIndex": 2,
    "explanation": "Chaque nouveau canal oblige à modifier send, donc la classe n'est pas fermée à la modification. Des stratégies partageant une interface commune permettent d'ajouter de nouveaux canaux sous forme de nouvelles classes.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "```\nclass ReadOnlyFile {\n  read() { return \"data\"; }\n  write(text) { throw new Error(\"read only\"); }\n}\nclass Config extends ReadOnlyFile {\n  read() { return super.read(); }\n}\n```\n\nQue démontre cet exemple ?",
    "options": [
      "Violation du LSP ; la classe de base promet write mais Config ne peut pas le prendre en charge",
      "ISP ; Config devrait implémenter une interface plus petite",
      "OCP ; Config étend sans modification",
      "SRP ; lire et écrire sont distincts"
    ],
    "correctIndex": 0,
    "explanation": "Une instance de Config n'est pas substituable en toute sécurité là où ReadOnlyFile est attendu, car write lève une erreur. Une abstraction lecture seule plus étroite corrige ce décalage du contrat.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "```\ninterface Store {\n  read(key): string;\n  write(key, value): void;\n}\nclass Report implements Store {\n  read(k) { return k; }\n  write() { throw new Error(\"no\"); }\n}\n```\n\nQuel principe est violé ?",
    "options": [
      "SRP ; Report a trop de champs",
      "DIP ; Report dépend d'une interface",
      "OCP ; Report ne peut pas être étendu",
      "ISP ; scinder Store en rôles Reader et Writer"
    ],
    "correctIndex": 3,
    "explanation": "Report est contraint d'implémenter des opérations qu'il ne peut pas prendre en charge. Scinder l'interface par rôle supprime ces exigences sans rapport.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "```\nclass Checkout {\n  constructor() {\n    this.gateway = new StripeGateway();\n  }\n}\n```\n\nQuel refactorage applique le mieux le DIP ?",
    "options": [
      "Faire hériter Checkout de StripeGateway",
      "Ajouter un switch sur les noms de passerelle",
      "Injecter une interface PaymentGateway dans le constructeur",
      "Déplacer la logique du constructeur dans une méthode statique"
    ],
    "correctIndex": 2,
    "explanation": "Checkout dépend actuellement d'un fournisseur de paiement concret. Injecter une abstraction rend le service de haut niveau indépendant de ce détail de bas niveau.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "```\nclass Utils {\n  formatDate(d) {}\n  hashPassword(p) {}\n  calculateTax(n) {}\n  connectToDb() {}\n}\n```\n\nQuel concept est le plus faible ici ?",
    "options": [
      "Encapsulation",
      "Cohésion",
      "Polymorphisme",
      "Héritage"
    ],
    "correctIndex": 1,
    "explanation": "Les méthodes traitent des préoccupations sans rapport, la classe a donc une faible cohésion. Des classes utilitaires ciblées seraient plus faciles à localiser et à maintenir.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "```\nclass OrderService {\n  place(order) {\n    const db = new SqlDatabase();\n    db.open();\n    return db.save(order);\n  }\n}\n```\n\nQuel changement réduit le couplage ?",
    "options": [
      "Injecter un dépôt préconfiguré au lieu de créer SqlDatabase dans place",
      "Ajouter davantage d'appels à db.open",
      "Rendre place statique",
      "Copier le code de la base de données dans Order"
    ],
    "correctIndex": 0,
    "explanation": "Construire SqlDatabase dans place lie le service à une seule implémentation. Injecter un dépôt supprime cette dépendance directe et simplifie les tests.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "dependency-injection"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "```\ninterface PaymentGateway {\n  charge(amount: number): Receipt;\n}\nclass Checkout {\n  pay(g: PaymentGateway) { return g.charge(10); }\n}\n```\n\nQue démontre ce code ?",
    "options": [
      "Encapsulation de champs privés",
      "Héritage d'une passerelle de base",
      "Un code smell sans bénéfice",
      "Abstraction : Checkout dépend d'un contrat, pas d'un fournisseur"
    ],
    "correctIndex": 3,
    "explanation": "L'interface masque les détails propres au fournisseur derrière un petit contrat. Checkout exprime ce dont il a besoin sans savoir comment le paiement fonctionne.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "```\nclass BankAccount {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\n```\n\nQuel refactorage améliore l'encapsulation ?",
    "options": [
      "Rendre balance public et readonly",
      "Rendre balance privé et valider les retraits",
      "Supprimer la méthode withdraw",
      "Stocker balance dans une variable globale"
    ],
    "correctIndex": 1,
    "explanation": "Un solde public peut être modifié sans aucun contrôle et peut devenir invalide. Un champ privé assorti d'une méthode contrôlée fait respecter les invariants du compte.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "anti-patterns"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "```\nclass Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n```\n\nQuelle affirmation est exacte ?",
    "options": [
      "L'héritage garantit ici une substitution correcte",
      "L'ISP exige de scinder Bird en classes",
      "Le LSP est rompu car Penguin ne peut pas honorer fly",
      "L'OCP est violé par la redéfinition"
    ],
    "correctIndex": 2,
    "explanation": "Les appelants qui attendent un Bird peuvent appeler fly et rencontrer une exception. La classe de base partagée fait l'hypothèse invalide que tous les oiseaux volent.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "```\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { return this.engine.start(); }\n}\n```\n\nQue démontre cet exemple ?",
    "options": [
      "Composition avec délégation",
      "Réutilisation par héritage profond",
      "Un God object",
      "Le patron Template Method"
    ],
    "correctIndex": 0,
    "explanation": "Car contient un objet moteur et lui délègue start. C'est de la composition, et le moteur peut être remplacé sans modifier Car.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "polymorphism"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "```\ninterface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3; } }\nclass Square implements Shape { area() { return 4; } }\nconst total = shapes.reduce((s, x) => s + x.area(), 0);\n```\n\nQu'est-ce qui est démontré ?",
    "options": [
      "Violation de l'ISP dans Circle",
      "Une boucle de notification Observer",
      "Une implémentation de Factory Method",
      "Envoi polymorphique via une interface partagée"
    ],
    "correctIndex": 3,
    "explanation": "L'appel à reduce traite chaque forme uniformément et s'appuie sur l'envoi à l'exécution vers la bonne méthode area. Aucun contrôle de type n'est nécessaire au point d'appel.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "```\ninterface Repository<T> {\n  find(id: string): T;\n  save(item: T): void;\n}\n```\n\nQue décrit cette interface ?",
    "options": [
      "Une implémentation concrète en mémoire",
      "Un contrat structurel pour une persistance typée",
      "Une règle selon laquelle tous les dépôts héritent",
      "L'ordre des requêtes de base de données"
    ],
    "correctIndex": 1,
    "explanation": "Elle déclare les opérations que tout dépôt doit fournir, paramétrées par le type d'entité. TypeScript ne fournit pas l'implémentation et n'exige pas l'héritage.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "```\nclass Report {\n  constructor(formatter) {\n    this.formatter = formatter;\n  }\n}\nconst report = new Report(new CsvFormatter());\n```\n\nQuel patron est illustré ?",
    "options": [
      "Factory Method",
      "Enregistrement d'observeurs",
      "Injection de dépendances via le constructeur",
      "Crochets de Template Method"
    ],
    "correctIndex": 2,
    "explanation": "Le formatter est créé hors de Report et lui est passé, donc Report ne choisit pas l'implémentation. L'injection par constructeur garde la classe testable avec des doublures.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "```\nabstract class Dialog {\n  abstract createButton(): Button;\n  render() { return this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n```\n\nQuel patron est illustré ?",
    "options": [
      "Factory Method : une sous-classe décide quel produit créer",
      "Adapter : une interface est traduite",
      "Observer : des auditeurs sont notifiés",
      "Decorator : le comportement est enveloppé"
    ],
    "correctIndex": 0,
    "explanation": "Dialog définit le contrat de création tandis que WebDialog choisit le bouton concret. Le rendu reste inchangé lorsque de nouvelles variantes de dialogue sont ajoutées.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "```\nclass Cart {\n  constructor(strategy) { this.strategy = strategy; }\n  total() { return this.strategy.compute(this.items); }\n}\ncart.strategy = new HolidayDiscount();\n```\n\nQuel patron est illustré ?",
    "options": [
      "Decorator",
      "Facade",
      "Template Method",
      "Strategy : un algorithme est échangé derrière une interface"
    ],
    "correctIndex": 3,
    "explanation": "Cart délègue l'algorithme de tarification à un objet stratégie remplaçable. De nouvelles règles de remise peuvent être introduites sans modifier Cart.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "```\nclass Store {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  change(v) { this.listeners.forEach(fn => fn(v)); }\n}\n```\n\nQuel patron est illustré ?",
    "options": [
      "Adapter enveloppant une API héritée",
      "Observer avec une liste de dépendants notifiés",
      "Factory Method créant des produits",
      "Template Method appelant des crochets"
    ],
    "correctIndex": 1,
    "explanation": "Le magasin conserve des rappels et les invoque lors d'un changement sans connaître leurs types concrets. De nouveaux abonnés peuvent s'inscrire sans modifier Store.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "```\ninterface Target { request(): string; }\nclass Legacy {\n  specificRequest() { return \"old\"; }\n}\nclass Bridge implements Target {\n  constructor(l) { this.l = l; }\n  request() { return this.l.specificRequest(); }\n}\n```\n\nQuel patron est illustré ?",
    "options": [
      "Decorator ajoutant une journalisation",
      "Strategy sélectionnant un algorithme",
      "Adapter traduisant une interface incompatible",
      "Observer notifiant des abonnés"
    ],
    "correctIndex": 2,
    "explanation": "Bridge expose request et le transmet à specificRequest, ce qui rend Legacy utilisable là où Target est attendu. Aucune des deux classes n'a besoin d'être réécrite.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "```\nclass Service {\n  run() { return \"base\"; }\n}\nclass LoggingService extends Service {\n  constructor(inner) { super(); this.inner = inner; }\n  run() { log(this.inner.run()); return this.inner.run(); }\n}\n```\n\nQuel patron est illustré ?",
    "options": [
      "Decorator enveloppant un composant avec un comportement ajouté",
      "Adapter convertissant une interface",
      "Factory Method",
      "Observer"
    ],
    "correctIndex": 0,
    "explanation": "LoggingService accepte un autre Service, lui délègue l'exécution et ajoute une journalisation. Des enveloppes partageant la même interface peuvent être empilées librement.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "```\nabstract class Report {\n  build() { this.load(); return this.format(); }\n  abstract load(): void;\n  abstract format(): string;\n}\nclass PdfReport extends Report {\n  load() {}\n  format() { return \"pdf\"; }\n}\n```\n\nQuel patron est illustré ?",
    "options": [
      "Strategy avec des algorithmes interchangeables",
      "Observer avec des rappels",
      "Adapter traduisant des appels",
      "Template Method : une méthode de base fixe l'ordre des étapes"
    ],
    "correctIndex": 3,
    "explanation": "build fixe la séquence load puis format tandis que les sous-classes fournissent les étapes variables. Le squelette de l'algorithme reste à un seul endroit.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "```\nclass CheckoutFacade {\n  buy(cart) {\n    const inv = new Inventory();\n    const pay = new Payment();\n    return pay.charge(inv.reserve(cart));\n  }\n}\n```\n\nQuel patron est illustré ?",
    "options": [
      "Decorator enveloppant un composant",
      "Facade simplifiant un sous-système en plusieurs étapes",
      "Observer écoutant des événements",
      "Factory Method renvoyant un produit"
    ],
    "correctIndex": 1,
    "explanation": "La façade masque la coordination entre inventaire et paiement derrière une seule méthode. Les clients n'ont pas besoin de connaître les classes internes du sous-système.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "```\nclass Price {\n  total(items) {\n    let sum = 0;\n    for (const i of items) sum += i.price;\n    return sum;\n  }\n}\n```\n\nSi un auxiliaire est extrait et que le comportement reste identique, comment appelle-t-on cela ?",
    "options": [
      "Une nouvelle fonctionnalité",
      "Un anti-patron",
      "Un refactorage",
      "Un échange de stratégie"
    ],
    "correctIndex": 2,
    "explanation": "Extraire un auxiliaire sans changer le comportement observable est un refactorage préservant le comportement. Les tests aident à confirmer que le comportement externe est inchangé.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "```\nclass Order {\n  a() { return this.x * this.y; }\n  b() { return this.x + this.y; }\n  c() { return this.z; }\n}\n```\n\nQuel code smell est le plus manifeste ?",
    "options": [
      "Noms dénués de sens",
      "God object",
      "Généralité spéculative",
      "Chirurgie au fusil"
    ],
    "correctIndex": 0,
    "explanation": "Les méthodes nommées a, b et c ne communiquent presque rien sur leur rôle. Des noms descriptifs sont un moyen peu coûteux d'améliorer la lisibilité.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "```\nclass Tax {\n  constructor(rate) { this.rate = rate; }\n  apply(n) { return n * this.rate; }\n}\ntest(\"tax\", () => expect(new Tax(0.2).apply(50)).toBe(10));\n```\n\nPourquoi est-ce facile à tester unitairement ?",
    "options": [
      "Il faut une vraie base de données",
      "Cela utilise un état global",
      "Cela ne contient aucune assertion",
      "Cela a une valeur injectable et aucune entrée/sortie externe"
    ],
    "correctIndex": 3,
    "explanation": "Tax ne dépend que d'une valeur simple et n'a aucun effet de bord externe. Le test est ainsi rapide, déterministe et isolé.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "```\ninterface Logger { log(m: string): void; }\nclass Service {\n  constructor(private logger: Logger) {}\n  run() { this.logger.log(\"ok\"); }\n}\n```\n\nQuelle pratique SOLID est visible ?",
    "options": [
      "ISP via une interface grasse",
      "DIP via un collaborateur typé par une interface",
      "LSP via une redéfinition qui lève une erreur",
      "OCP via une instruction switch"
    ],
    "correctIndex": 1,
    "explanation": "Service dépend du contrat Logger plutôt que d'un logger concret. TypeScript rend cette abstraction explicite et vérifiable à la compilation.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "```\nclass UserCard extends Component {\n  render() {\n    return <Card><Avatar src={this.props.avatar} /><Name value={this.props.name} /></Card>;\n  }\n}\n```\n\nQuel principe cela illustre-t-il ?",
    "options": [
      "Héritage d'un composant de base",
      "Un composant Dieu",
      "Composition de pièces de présentation ciblées",
      "Un Template Method"
    ],
    "correctIndex": 2,
    "explanation": "UserCard assemble des composants plus petits au lieu de tout implémenter lui-même. Chaque enfant a une responsabilité de rendu étroite.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "```\nclass CreateUser {\n  constructor(private repo: UserRepository) {}\n  execute(name) { return this.repo.save({ name }); }\n}\n```\n\nPourquoi ce cas d'utilisation suit-il l'architecture propre ?",
    "options": [
      "Il importe directement le framework web",
      "Il dépend d'une abstraction, pas d'une implémentation de base de données",
      "Il rend la réponse",
      "Il définit le schéma SQL"
    ],
    "correctIndex": 1,
    "explanation": "Le cas d'utilisation déclare un contrat UserRepository et laisse l'infrastructure à la couche externe. Les dépendances pointent vers l'intérieur, vers les règles métier.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "```\nclass Order {\n  private items: Item[] = [];\n  add(item) {\n    if (item.price <= 0) throw new Error(\"invalid\");\n    this.items.push(item);\n  }\n}\n```\n\nQue montre cet exemple ?",
    "options": [
      "Un objet de transfert de données sans comportement",
      "Un adaptateur traduisant des API",
      "Un décorateur ajoutant une fonctionnalité",
      "Une racine d'agrégat faisant respecter un invariant"
    ],
    "correctIndex": 3,
    "explanation": "Order protège sa collection privée items et rejette les entrées invalides. C'est le rôle d'une racine d'agrégat : protéger les invariants du domaine.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "```\nclass Notifier {\n  constructor(private sender: Sender) {}\n  notify(m) { this.sender.send(m); }\n}\ntest(\"notifies\", () => new Notifier({ send: spy }).notify(\"hi\"));\n```\n\nQuel choix de conception permet ce test ?",
    "options": [
      "Un singleton global d'expéditeur",
      "Injection par constructeur d'une petite interface",
      "Une méthode notify statique",
      "Un EmailSender concret créé dans notify"
    ],
    "correctIndex": 1,
    "explanation": "Le Sender injecté peut être remplacé par une petite doublure de test avec un espion. Sans ce point de couture, le test exigerait une vraie infrastructure d'e-mail.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "```\nclass App {\n  user, cart, db, mail, tax, log, ui, cache, config;\n  run() { /* everything */ }\n}\n```\n\nQuel anti-patron convient le mieux ?",
    "options": [
      "Observer",
      "Strategy",
      "God object",
      "Facade"
    ],
    "correctIndex": 2,
    "explanation": "Une seule classe accumulant un état et un contrôle sans rapport est un God object. Scinder les responsabilités réduit le couplage et améliore la cohésion.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "```\nclass InvoiceService {\n  constructor() {\n    this.db = new Db();\n    this.mail = new Mailer();\n  }\n  finalize(i) { this.db.save(i); this.mail.send(i); }\n}\n```\n\nQuelles sont les deux améliorations applicables ?",
    "options": [
      "Scission SRP plus injection par constructeur des collaborateurs",
      "Redéfinition LSP plus davantage d'interfaces",
      "Scission ISP plus champs statiques",
      "Switch OCP plus état global"
    ],
    "correctIndex": 0,
    "explanation": "Le service à la fois persiste et notifie, et il construit lui-même ses deux dépendances. Des collaborateurs distincts injectés par le constructeur traitent le SRP et le DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "dependency-injection"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "```\nclass Shipper {\n  cost(o) {\n    if (o.mode === \"air\") return 10;\n    if (o.mode === \"sea\") return 2;\n  }\n}\n```\n\nQuel refactorage ajoute de nouveaux modes sans modifier Shipper ?",
    "options": [
      "Ajouter une branche if supplémentaire",
      "Faire hériter Shipper par commande",
      "Rendre cost privé",
      "Injecter une stratégie de coût choisie selon le mode"
    ],
    "correctIndex": 3,
    "explanation": "Une interface de stratégie avec une implémentation par mode garde Shipper inchangé quand les modes se multiplient. La sélection peut se faire dans un petit registre ou une fabrique.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "```\nclass Base {\n  run() { return 1; }\n}\nclass Child extends Base {\n  run() { throw new Error(\"nope\"); }\n}\nfunction use(b: Base) { return b.run(); }\n```\n\nQuel est le refactorage le plus propre ?",
    "options": [
      "Conserver le throw pour signaler un comportement non pris en charge",
      "Utiliser la composition avec une capacité optionnelle plutôt qu'une redéfinition qui lève une erreur",
      "Renvoyer une valeur par défaut médiocre depuis Child",
      "Faire accepter uniquement Child à use"
    ],
    "correctIndex": 1,
    "explanation": "Le throw rompt la substituabilité pour tout consommateur de Base. Modéliser explicitement la capacité optionnelle évite de prétendre que Child prend en charge run.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "composition"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "```\ninterface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n```\n\nQuel est le meilleur refactorage ?",
    "options": [
      "Ajouter une troisième méthode à Worker",
      "Rendre eat optionnelle dans Robot",
      "Scinder en interfaces Workable et Eatable",
      "Supprimer la méthode work"
    ],
    "correctIndex": 2,
    "explanation": "Robot n'a besoin que d'un contrat work, une interface Workable distincte convient donc. Scinder par rôle est la correction ISP classique.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "```\nclass Service {\n  run() { return new MySqlRepo().all(); }\n}\n```\n\nQuels deux patrons aident à inverser cette dépendance ?",
    "options": [
      "Factory Method et une abstraction de dépôt fournie",
      "Decorator et Observer",
      "Adapter et Template Method",
      "Facade et état global"
    ],
    "correctIndex": 0,
    "explanation": "Une interface de dépôt supprime la dépendance concrète, et une fabrique ou une injection décide quelle implémentation utiliser. Service ne dépend alors que du contrat.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "factory-method"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "```\ninterface Stream { write(s: string): void; }\nclass Buffered implements Stream {\n  constructor(private inner: Stream) {}\n  write(s) { this.inner.write(s.toUpperCase()); }\n}\n```\n\nQuels deux concepts sont combinés ?",
    "options": [
      "Héritage et LSP",
      "ISP et Adapter",
      "Observer et Factory Method",
      "Composition et Decorator"
    ],
    "correctIndex": 3,
    "explanation": "Buffered détient un autre Stream et implémente la même interface, ce qui relève à la fois de la composition et de la décoration. Les enveloppes peuvent se combiner dans n'importe quel ordre.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "```\ninterface Renderer { draw(): string; }\nclass Legacy { paint() { return \"svg\"; } }\nclass LegacyRenderer implements Renderer {\n  draw() { return new Legacy().paint(); }\n}\nfunction show(r: Renderer) { return r.draw(); }\n```\n\nQu'est-ce qui est démontré ?",
    "options": [
      "Une violation du LSP dans show",
      "Un adaptateur permettant l'utilisation polymorphique d'une classe héritée",
      "Une fabrique créant des Renderer",
      "Une liste d'observeurs"
    ],
    "correctIndex": 1,
    "explanation": "LegacyRenderer adapte paint à draw pour que show puisse le traiter comme n'importe quel autre Renderer. Cette adaptation permet ici l'envoi polymorphique.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "polymorphism"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "```\ninterface Listener { changed(v: number): void; }\nclass Source {\n  private ls: Listener[] = [];\n  add(l: Listener) { this.ls.push(l); }\n  emit(v: number) { this.ls.forEach(l => l.changed(v)); }\n}\n```\n\nQue fournit l'interface ?",
    "options": [
      "Une implémentation concrète d'auditeur",
      "Une fabrique d'événements",
      "Un contrat qui garde Source découplé des classes d'auditeurs",
      "Un squelette d'algorithme modèle"
    ],
    "correctIndex": 2,
    "explanation": "Source ne dépend que du contrat Listener, pas des abonnés concrets. C'est le mécanisme de découplage au cœur d'Observer.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "interfaces"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "```\nabstract class Parser {\n  parse(text) {\n    const clean = this.clean(text);\n    return this.convert(clean);\n  }\n  abstract clean(t): string;\n  abstract convert(t): string;\n}\n```\n\nQuel patron est illustré ?",
    "options": [
      "Template Method avec des étapes fournies par les sous-classes",
      "Strategy avec un contexte remplaçable",
      "Adapter convertissant deux API",
      "Observer émettant des mises à jour"
    ],
    "correctIndex": 0,
    "explanation": "parse fixe l'ordre nettoyage puis conversion tandis que les sous-classes implémentent chaque étape. C'est la structure classique du Template Method.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "```\ninterface Sort { run(a: number[]): number[]; }\nclass Sorter {\n  constructor(private s: Sort) {}\n  sort(a) { return this.s.run(a); }\n}\nconst s = new Sorter(makeSort(\"quick\"));\n```\n\nQuels deux concepts apparaissent ?",
    "options": [
      "Observer plus un sujet",
      "Decorator plus héritage",
      "Facade plus une variable globale",
      "Strategy plus une fabrique choisissant l'implémentation"
    ],
    "correctIndex": 3,
    "explanation": "Sorter délègue à une stratégie Sort remplaçable, tandis que makeSort sélectionne l'algorithme concret. Ensemble, ils rendent le comportement de tri facile à étendre.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "factory-method"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "```\nclass Cache {\n  #store = new Map();\n  get(k, inner) {\n    if (!this.#store.has(k)) this.#store.set(k, inner.get(k));\n    return this.#store.get(k);\n  }\n}\n```\n\nQuels deux concepts apparaissent ?",
    "options": [
      "Héritage et LSP",
      "Encapsulation de l'état du cache et Decorator enveloppant un récupérateur",
      "ISP et Adapter",
      "Observer et Facade"
    ],
    "correctIndex": 1,
    "explanation": "Le champ privé masque les internes du cache, et la classe enveloppe un Fetcher tout en gardant son interface. Encapsulation et décoration sont toutes deux visibles.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "decorator"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "```\nclass Profile {\n  updateName(n) {}\n  renderAvatar() {}\n  syncToCrm() {}\n  sendPush() {}\n}\n```\n\nQuel refactorage améliore la cohésion ?",
    "options": [
      "Ajouter davantage de méthodes à Profile",
      "Rendre chaque méthode statique",
      "Regrouper le rendu, la synchronisation CRM et la messagerie en collaborateurs ciblés",
      "Hériter d'une classe Profile de base"
    ],
    "correctIndex": 2,
    "explanation": "La classe mêle identité, interface utilisateur, intégration et messagerie. Séparer ces rôles donne à chaque module un objectif unique et cohérent.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "```\nclass Button {\n  onClick: (() => void)[] = [];\n  on(fn) { this.onClick.push(fn); }\n  click() { this.onClick.forEach(fn => fn()); }\n}\n```\n\nPourquoi cela réduit-il le couplage ?",
    "options": [
      "Button ne connaît qu'un contrat de rappel, pas les gestionnaires concrets",
      "Button importe chaque classe d'auditeur",
      "Les auditeurs héritent de Button",
      "Tout l'état est global"
    ],
    "correctIndex": 0,
    "explanation": "Button publie des événements sans savoir qui les traite. De nouveaux gestionnaires s'inscrivent eux-mêmes, le sujet ne change donc pas.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "```\nclass Api {\n  get(path) { return this.client.request(\"GET\", path); }\n  post(path, body) { return this.client.request(\"POST\", path, body); }\n}\n```\n\nEn quoi Api agit-il ?",
    "options": [
      "Un décorateur ajoutant la mise en cache",
      "Une liste d'observeurs",
      "Une fabrique construisant des clients",
      "Une façade masquant la mécanique de requête de bas niveau"
    ],
    "correctIndex": 3,
    "explanation": "Api présente une surface petite et adaptée aux besoins sur un client générique. C'est une façade : une abstraction simplifiée pour les opérations courantes.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "```\nclass Calc {\n  getDiscount(c) {\n    if (c.count > 10) return 0.1;\n    if (c.vip) return 0.2;\n    return 0;\n  }\n  sendEmail(c) {}\n}\n```\n\nQuel code smell et quel refactorage conviennent ?",
    "options": [
      "Longue méthode ; intégrer les conditions",
      "Changement divergent ; scinder remise et envoi d'e-mail",
      "Obsession pour les primitives ; ajouter davantage de paramètres",
      "Généralité spéculative ; ajouter une fabrique"
    ],
    "correctIndex": 1,
    "explanation": "Les règles de remise et l'envoi d'e-mail changent pour des raisons différentes. Les scinder en classes ciblées est un refactorage qui améliore la cohésion.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "```\nclass Settings {\n  parseConfig() {}\n  connectDb() {}\n  renderMenu() {}\n  sendAnalytics() {}\n}\n```\n\nQuel anti-patron s'en rapproche le plus ?",
    "options": [
      "Observer",
      "Factory Method",
      "God object",
      "Strategy"
    ],
    "correctIndex": 2,
    "explanation": "Settings rassemble des responsabilités sans rapport sous un seul nom, à la manière d'un God object. Les scinder suit le SRP et relève la cohésion.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "```\nclass Auth {\n  login(u) {\n    const api = new RemoteApi();\n    return api.verify(u);\n  }\n}\n```\n\nPourquoi est-ce difficile à tester unitairement ?",
    "options": [
      "Il construit RemoteApi en interne, sans point de couture pour une doublure",
      "Il n'a aucune valeur de retour",
      "Il utilise une interface",
      "Il est trop court"
    ],
    "correctIndex": 0,
    "explanation": "La construction directe force les tests à atteindre le service distant réel. Injecter une abstraction offre un point de couture pour une doublure déterministe.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "```\ninterface Payment {\n  capturing(): boolean;\n  amount(): number;\n}\nclass Order {\n  pay(p: Payment) { if (!p.capturing()) throw new Error(\"unpaid\"); }\n}\n```\n\nQue modélise cet exemple ?",
    "options": [
      "Une migration de schéma de base de données",
      "Une notification d'observateur",
      "Une préoccupation de rendu d'interface utilisateur",
      "Une règle du domaine exprimée via une petite interface"
    ],
    "correctIndex": 3,
    "explanation": "Order fait respecter une règle du domaine à l'aide d'un contrat Payment étroit. L'interface garde le modèle du domaine indépendant d'un fournisseur de paiement.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "interfaces"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "```\nclass SendWelcome {\n  constructor(private mailer: Mailer) {}\n  execute(email) { this.mailer.send(email); }\n}\n```\n\nQuelle responsabilité de couche cela illustre-t-il ?",
    "options": [
      "L'interface utilisateur rendant la réponse",
      "Un cas d'utilisation dépendant d'une abstraction, pas d'une bibliothèque d'e-mail",
      "Un pilote de base de données formatant le SQL",
      "Un framework amorçant l'application"
    ],
    "correctIndex": 1,
    "explanation": "Le cas d'utilisation déclare un contrat Mailer fourni par une couche externe. L'inversion de dépendances garde les règles métier libres de détails de framework.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "```\nclass List extends Component {\n  render() {\n    return <ul>{this.props.items.map((x, i) =>\n      <li key={i}>{this.props.renderItem(x)}</li>)}</ul>;\n  }\n}\n```\n\nQuelle idée SOLID renderItem illustre-t-il ?",
    "options": [
      "LSP par sous-classement",
      "ISP par un type de props gras",
      "OCP par variation injectée au lieu de modifier List",
      "Violation du SRP dans List"
    ],
    "correctIndex": 2,
    "explanation": "Passer renderItem permet aux appelants de changer la présentation des éléments sans modifier List. Cette variation injectée est un point d'extension de style OCP dans React.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "ocp"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Quelle est l'unique raison de changer identifiée par le principe de responsabilité unique ?",
    "options": [
      "Une classe doit avoir exactement une méthode",
      "Un acteur ou une partie prenante conduit les changements de la classe",
      "Une classe ne peut être utilisée que par un seul client",
      "Une classe ne doit jamais être héritée"
    ],
    "correctIndex": 1,
    "explanation": "Le SRP affirme qu'une classe ne doit avoir qu'une seule raison de changer, ce qui en pratique signifie un seul acteur ou une seule préoccupation. Les groupes de méthodes servant des acteurs différents doivent être séparés.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Quelle stratégie d'extension garde un module fermé à la modification ?",
    "options": [
      "Ajouter un cas supplémentaire à une instruction switch",
      "Modifier une fabrique centrale pour chaque nouveau type",
      "Enregistrer une nouvelle implémentation d'une interface existante",
      "Changer le constructeur d'une classe de base"
    ],
    "correctIndex": 2,
    "explanation": "L'OCP attend que le nouveau comportement soit ajouté sous forme de nouveau code implémentant une abstraction existante. Les clients et modules existants restent inchangés, préservant le comportement testé.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "polymorphism"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Une sous-classe restreint la plage d'entrée acceptée d'une méthode redéfinie. Quel principe est en péril ?",
    "options": [
      "Le DIP, car une classe concrète a été injectée",
      "L'ISP, car l'interface est trop grande",
      "L'OCP, car la classe ne peut pas être étendue",
      "Le LSP, car les appelants qui attendent le contrat de base peuvent échouer"
    ],
    "correctIndex": 3,
    "explanation": "Le LSP exige que les sous-types honorent les préconditions de la base. Renforcer les préconditions signifie que des arguments valides du type de base peuvent échouer lorsqu'un sous-type est substitué.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Quel est le remède lorsqu'on force des clients à dépendre de méthodes qu'ils n'appellent pas ?",
    "options": [
      "Scinder la grande interface en interfaces propres à chaque rôle",
      "Ajouter une implémentation par défaut pour chaque méthode",
      "Rendre toutes les méthodes statiques",
      "Fusionner l'interface dans une classe de base"
    ],
    "correctIndex": 0,
    "explanation": "L'ISP privilégie de nombreuses petites interfaces adaptées aux rôles des clients. Les clients ne dépendent alors que des opérations qu'ils utilisent réellement.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Dans une conception en couches, de quoi le service métier de haut niveau doit-il dépendre ?",
    "options": [
      "De l'implémentation du dépôt SQL",
      "Du contrôleur HTTP qui l'appelle",
      "D'une abstraction définie près de la couche métier",
      "Du fichier de configuration du framework"
    ],
    "correctIndex": 2,
    "explanation": "Le DIP inverse la direction habituelle des dépendances pour que modules de haut et de bas niveau dépendent d'abstractions. Détenir l'abstraction dans la couche interne garde la politique indépendante de l'infrastructure.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "clean-architecture"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Quelle observation indique une forte cohésion dans un module ?",
    "options": [
      "Ses membres contribuent tous à une tâche bien définie",
      "Il importe de nombreux paquets externes",
      "Il contient plus de dix méthodes",
      "Il est utilisé par plusieurs fonctionnalités sans rapport"
    ],
    "correctIndex": 0,
    "explanation": "La cohésion décrit le degré de parenté entre les membres d'un module. Des modules ciblés sont plus faciles à nommer, à comprendre et à modifier.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Quel changement réduit le plus le couplage entre deux modules ?",
    "options": [
      "Partager un objet global mutable",
      "Faire appeler à un module les méthodes internes de l'autre",
      "Faire lire aux deux modules la même classe de configuration concrète",
      "Faire passer une interface étroite entre eux"
    ],
    "correctIndex": 3,
    "explanation": "Le couplage mesure dans quelle mesure les modules dépendent des internes les uns des autres. Une interface étroite limite la surface qu'un changement dans un module peut affecter dans l'autre.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "interfaces"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Que fournit principalement une bonne abstraction ?",
    "options": [
      "Une copie complète de chaque détail d'implémentation",
      "Un modèle simplifié qui masque les détails sans rapport",
      "Une garantie qu'aucune sous-classe ne changera jamais",
      "L'élimination automatique du couplage"
    ],
    "correctIndex": 1,
    "explanation": "L'abstraction réduit la complexité en exposant les caractéristiques essentielles tout en masquant l'implémentation accessoire. Elle permet aux clients de raisonner à un niveau stable et porteur de sens.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "encapsulation"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Quel est le but principal de l'encapsulation ?",
    "options": [
      "Maximiser le nombre de champs publics",
      "Garantir qu'une classe peut être sous-classée",
      "Protéger l'état interne et exposer un accès contrôlé",
      "Supprimer le besoin d'interfaces"
    ],
    "correctIndex": 2,
    "explanation": "L'encapsulation regroupe les données avec le comportement qui les manipule et restreint l'accès direct de l'extérieur. Les invariants peuvent alors être appliqués à un seul endroit.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "abstraction"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Quelle affirmation sur l'héritage est exacte ?",
    "options": [
      "Il permet à une sous-classe de réutiliser et de spécialiser le comportement d'une classe de base",
      "Il garantit la substituabilité sans aucun soin de conception",
      "Il réduit toujours le couplage par rapport à la composition",
      "Il n'est utilisable qu'avec des classes abstraites"
    ],
    "correctIndex": 0,
    "explanation": "L'héritage permet la réutilisation de code via une relation parent-enfant et l'envoi dynamique. La substituabilité exige toujours le respect du LSP, et l'héritage peut accroître le couplage.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Pourquoi préfère-t-on souvent la composition aux hiérarchies d'héritage profondes ?",
    "options": [
      "Elle supprime tout besoin d'interfaces",
      "Elle construit le comportement à partir d'objets collaborants et garde les hiérarchies peu profondes",
      "Elle rend les classes plus grandes mais plus rapides",
      "Elle interdit le polymorphisme"
    ],
    "correctIndex": 1,
    "explanation": "La composition assemble de petits objets ciblés pour obtenir un comportement à l'exécution. Elle évite la rigidité et le couplage des chaînes d'héritage profondes.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "coupling"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Qu'est-ce qui permet au même point d'appel de déclencher un comportement différent selon le récepteur ?",
    "options": [
      "L'encapsulation des champs",
      "Le pliage de constantes à la compilation",
      "La seule ségrégation d'interface",
      "L'envoi dynamique via une méthode redéfinie"
    ],
    "correctIndex": 3,
    "explanation": "Le polymorphisme permet à des objets de types différents de répondre au même message de manière adaptée au type. L'envoi dynamique sélectionne l'implémentation redéfinie à l'exécution.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "inheritance"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Que définit une interface dans un langage à typage statique ?",
    "options": [
      "L'organisation des champs privés d'une classe",
      "L'algorithme concret utilisé par chaque méthode",
      "Un contrat d'opérations que les implémenteurs doivent fournir",
      "L'ordre d'exécution des méthodes"
    ],
    "correctIndex": 2,
    "explanation": "Une interface déclare des capacités sans détails d'implémentation. Elle prend en charge le polymorphisme et découple les appelants des classes concrètes.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Qu'est-ce que l'injection par constructeur ?",
    "options": [
      "Passer des collaborateurs à un objet lorsqu'il est créé",
      "Créer les collaborateurs dans chaque appel de méthode",
      "Stocker les dépendances dans un singleton global",
      "Hériter des dépendances d'une classe de base"
    ],
    "correctIndex": 0,
    "explanation": "L'injection par constructeur fournit des collaborateurs à un objet au moment de la construction et rend les dépendances explicites. Elle prend en charge le DIP et simplifie les tests avec des doublures.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Quel problème le patron Factory Method résout-il principalement ?",
    "options": [
      "Il supprime toutes les conditionnelles d'un programme",
      "Il permet à une sous-classe de décider quel produit concret créer",
      "Il garantit la sécurité d'accès concurrent",
      "Il remplace toutes les interfaces par des classes abstraites"
    ],
    "correctIndex": 1,
    "explanation": "Factory Method déplace la création d'objets dans une méthode redéfinissable pour que les sous-classes choisissent le type concret. Les clients dépendent de l'abstraction du produit plutôt que d'un constructeur concret.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Dans le patron Strategy, où réside l'algorithme variable ?",
    "options": [
      "Dans une longue conditionnelle au sein du contexte",
      "Dans une table de constantes globale",
      "Uniquement dans le constructeur de la classe de base",
      "Dans une classe interchangeable derrière une interface commune"
    ],
    "correctIndex": 3,
    "explanation": "Strategy encapsule une famille d'algorithmes derrière une interface commune et laisse le contexte déléguer à l'un d'eux. De nouveaux algorithmes peuvent être ajoutés sans modifier le contexte.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Quelle relation le patron Observer établit-il ?",
    "options": [
      "Un lien d'héritage un-à-un",
      "Une dépendance de couches stricte",
      "Un sujet notifiant de nombreux observateurs dépendants des changements d'état",
      "Un alias de type uniquement à la compilation"
    ],
    "correctIndex": 2,
    "explanation": "Le patron Observer définit une dépendance un-à-plusieurs pour que les observateurs soient notifiés automatiquement lorsqu'un sujet change. Il favorise un couplage lâche entre le sujet et ses dépendants.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Quand le patron Adapter est-il le plus approprié ?",
    "options": [
      "Lorsqu'une classe existante a le comportement requis mais une interface incompatible",
      "Lorsqu'on ajoute une nouvelle méthode à chaque sous-classe",
      "Lorsqu'on fusionne deux classes en une seule",
      "Lorsqu'on supprime tout polymorphisme"
    ],
    "correctIndex": 0,
    "explanation": "Adapter enveloppe une classe pour que son interface corresponde à ce qu'un client attend. La classe adaptée n'a pas besoin d'être modifiée.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Comment le patron Decorator ajoute-t-il un comportement à un objet ?",
    "options": [
      "En modifiant la classe de l'objet pour chaque nouvelle fonctionnalité",
      "En enveloppant l'objet dans un autre objet qui transmet et augmente les appels",
      "En copiant son fichier source",
      "En rendant toutes ses méthodes statiques"
    ],
    "correctIndex": 1,
    "explanation": "Les décorateurs implémentent la même interface que l'objet enveloppé et ajoutent un comportement avant ou après la délégation. Ils permettent des combinaisons flexibles sans explosion de sous-classes.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Quel est le trait définitoire du patron Template Method ?",
    "options": [
      "Il exige que chaque étape soit redéfinie",
      "Il ne fonctionne qu'avec des interfaces génériques",
      "Il supprime tout héritage d'une conception",
      "Une méthode de base définit un squelette d'algorithme et des crochets appellent les étapes des sous-classes"
    ],
    "correctIndex": 3,
    "explanation": "Template Method fixe la structure de l'algorithme dans une classe de base tandis que les sous-classes fournissent des étapes spécifiques. La séquence globale reste stable et contrôlée.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Quel est le principal avantage d'une façade sur un sous-système complexe ?",
    "options": [
      "Elle supprime le besoin de tout test",
      "Elle permet aux clients d'accéder directement à chaque classe interne",
      "Elle offre un point d'entrée unifié simple qui masque la complexité du sous-système",
      "Elle remplace toujours entièrement le sous-système"
    ],
    "correctIndex": 2,
    "explanation": "Une façade fournit une interface de plus haut niveau qui rend un sous-système plus facile à utiliser. Les clients dépendent de la façade plutôt que de nombreux composants en interaction.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Quelle définition décrit le mieux le refactorage ?",
    "options": [
      "Changer la structure interne sans changer le comportement observable",
      "Ajouter une nouvelle fonctionnalité visible par l'utilisateur",
      "Corriger un bogue en production",
      "Réécrire un projet dans un autre langage"
    ],
    "correctIndex": 0,
    "explanation": "Le refactorage améliore la conception interne du code tout en préservant le comportement externe. Les tests aident à confirmer que le comportement est resté le même.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "unit-testing"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Lequel des exemples suivants est un cas classique de code smell ?",
    "options": [
      "Une longue méthode qui fait beaucoup de choses sans rapport",
      "Un test unitaire qui passe",
      "Une API publique documentée",
      "Un objet-valeur immuable"
    ],
    "correctIndex": 0,
    "explanation": "Une longue méthode est un code smell classique : un symptôme de surface qui peut révéler des responsabilités cachées et un problème de conception plus profond. Les smells comme les longues méthodes ou la chirurgie au fusil signalent un endroit à étudier et à refactorer, pas un bug certain.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Quelle propriété caractérise un bon test unitaire ?",
    "options": [
      "Il utilise toujours une vraie base de données",
      "Il exerce toute l'application à la fois",
      "Il dépend de la date et de l'heure actuelles",
      "Il teste une petite unité en isolation et s'exécute rapidement et de façon déterministe"
    ],
    "correctIndex": 3,
    "explanation": "Les tests unitaires ciblent une seule unité avec ses collaborateurs contrôlés par des doublures. Des tests rapides et déterministes donnent un retour précis lorsqu'un changement rompt le comportement.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Quelle fonctionnalité TypeScript aide à rendre les états invalides irreprésentables ?",
    "options": [
      "Utiliser any pour des charges utiles flexibles",
      "Marquer chaque propriété comme optionnelle",
      "Des unions discriminées avec des étiquettes de type littérales",
      "Désactiver les vérifications strictes de null"
    ],
    "correctIndex": 2,
    "explanation": "Les unions discriminées permettent au compilateur de resserrer une valeur sur une seule variante à l'aide d'une étiquette littérale. Cela modélise les états du domaine plus précisément que de lâches champs optionnels.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Dans React, quelle pratique reflète le mieux le SRP pour un composant ?",
    "options": [
      "Donner à un composant une responsabilité de rendu claire et extraire les effets de bord dans des hooks",
      "Récupérer les données, formater et rendre dans un seul grand composant",
      "Partager un même gros objet de props partout",
      "Ajouter tout l'état à un seul contexte"
    ],
    "correctIndex": 0,
    "explanation": "Un composant ciblé a une seule raison de changer, généralement la présentation d'un morceau d'interface. Déplacer l'accès aux données dans des hooks ou des services garde les préoccupations de rendu distinctes.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Quelle règle de dépendance est centrale dans l'architecture propre ?",
    "options": [
      "Les couches externes définissent des interfaces que les couches internes doivent implémenter",
      "Les dépendances pointent vers l'intérieur, les couches internes ne savent rien des couches externes",
      "Chaque couche importe directement le framework",
      "La couche de base de données décide du modèle du domaine"
    ],
    "correctIndex": 1,
    "explanation": "L'architecture propre exige que les dépendances du code source pointent vers l'intérieur, vers les politiques. Les couches internes restent indépendantes des frameworks, de l'interface et des détails de stockage.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Dans la conception pilotée par le domaine, qu'est-ce qu'un objet-valeur ?",
    "options": [
      "Un objet doté d'une identité unique et d'un long cycle de vie",
      "Une table de base de données stockant des événements du domaine",
      "Un service qui traite les requêtes HTTP",
      "Un concept immuable identifié uniquement par ses valeurs d'attributs"
    ],
    "correctIndex": 3,
    "explanation": "Un objet-valeur n'a pas d'identité conceptuelle ; deux instances aux attributs égaux sont interchangeables. L'immutabilité aide à préserver ses invariants.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Pourquoi le respect de SOLID améliore-t-il généralement la testabilité ?",
    "options": [
      "Il garantit que les classes n'ont aucune dépendance",
      "Il supprime le besoin d'assertions",
      "De petites unités cohésives avec des abstractions injectées peuvent être isolées et remplacées par des doublures",
      "Il fait exécuter les tests uniquement en production"
    ],
    "correctIndex": 2,
    "explanation": "Les conceptions SOLID gardent des responsabilités petites et des dépendances explicites derrière des interfaces. Les tests peuvent ainsi substituer des doublures légères plutôt que de vraies infrastructures.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "unit-testing"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Lequel est un exemple d'anti-patron plutôt que de patron de conception ?",
    "options": [
      "Une classe dieu centralisant toute la logique applicative",
      "Une famille Strategy derrière une interface commune",
      "Une façade simplifiant un sous-système",
      "Un adaptateur traduisant une interface"
    ],
    "correctIndex": 0,
    "explanation": "Un anti-patron est une réponse courante mais inefficace à un problème récurrent. Une classe dieu concentre des responsabilités sans rapport et devient difficile à maintenir.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Une classe analyse la configuration, journalise les erreurs et envoie des alertes par e-mail. Quel changement applique le mieux le SRP ?",
    "options": [
      "Ajouter davantage de méthodes à la même classe",
      "Extraire la journalisation et l'alerte dans des collaborateurs distincts",
      "Rendre les trois méthodes publiques et statiques",
      "Hériter d'une classe de base Logger"
    ],
    "correctIndex": 1,
    "explanation": "L'analyse de configuration, la journalisation et l'alerte représentent des raisons distinctes de changer. Les séparer laisse à chaque classe un objectif unique.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Quelle conception permet d'ajouter une nouvelle règle de remise sans toucher le service de tarification ?",
    "options": [
      "Un switch sur les codes de remise dans le service",
      "Une longue chaîne if-else de cas particuliers",
      "Des constantes codées en dur pour chaque promotion",
      "Une collection de stratégies de remise implémentant une seule interface"
    ],
    "correctIndex": 3,
    "explanation": "Avec une collection de stratégies, ajouter une règle signifie ajouter une nouvelle classe plutôt que modifier le code existant. Le service de tarification reste fermé à la modification.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Une sous-classe Square de Rectangle redéfinit setWidth pour changer aussi la hauteur. Quel est le problème ?",
    "options": [
      "Violation du LSP car les attentes comportementales héritées ne tiennent plus",
      "Violation de l'ISP car l'interface est trop grande",
      "Violation du DIP car un type concret a été utilisé",
      "Violation de l'OCP car Square ne peut pas être étendu"
    ],
    "correctIndex": 0,
    "explanation": "Les clients qui définissent la largeur sur un Rectangle attendent que la hauteur reste inchangée. Changer cette postcondition rompt la substituabilité même si la signature de la méthode correspond.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Une interface Printer inclut print, scan et fax. Un client d'imprimante simple se contente d'imprimer. Quelle est la correction ISP correcte ?",
    "options": [
      "Exiger que tous les clients implémentent fax",
      "Ajouter des implémentations nulles de scan et fax",
      "Scinder l'interface pour que les clients qui n'impriment que dépendent d'une petite interface",
      "Transformer l'interface en classe"
    ],
    "correctIndex": 2,
    "explanation": "L'ISP recommande des interfaces propres à chaque rôle pour que les clients ne dépendent pas d'opérations sans rapport. Un rôle imprimable suffit pour ce client.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Quelle est l'inversion de dépendance dans le DIP ?",
    "options": [
      "Les modules de bas niveau cessent d'utiliser des interfaces",
      "Les modules de haut et de bas niveau dépendent d'abstractions",
      "Les modules de haut niveau importent directement des classes concrètes de bas niveau",
      "Toutes les dépendances sont supprimées d'un système"
    ],
    "correctIndex": 1,
    "explanation": "Le DIP inverse la direction naturelle où la politique de haut niveau dépend de détails de bas niveau. Les deux couches dépendent plutôt d'une abstraction, souvent détenue par la couche de haut niveau.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Quelle combinaison indique généralement une conception de module saine ?",
    "options": [
      "Couplage élevé et faible cohésion",
      "Couplage élevé et forte cohésion",
      "Faible couplage et faible cohésion",
      "Faible couplage et forte cohésion"
    ],
    "correctIndex": 3,
    "explanation": "Les modules doivent regrouper un comportement étroitement apparenté tout en minimisant ce qu'ils savent des autres modules. Un faible couplage avec une forte cohésion localise le changement.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Quelle distinction entre Factory Method et Strategy est correcte ?",
    "options": [
      "Factory Method concerne quel objet est créé ; Strategy, quel algorithme s'exécute",
      "Factory Method ne concerne que les algorithmes ; Strategy, uniquement les constructeurs",
      "Les deux patrons exigent l'héritage et ne peuvent utiliser d'interfaces",
      "Ce sont des patrons identiques portant des noms différents"
    ],
    "correctIndex": 0,
    "explanation": "Factory Method traite de la création d'objets en déléguant le choix du produit aux sous-classes. Strategy traite de la sélection du comportement en déléguant un algorithme à un objet interchangeable.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "strategy"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Quel est un inconvénient courant du patron Observer ?",
    "options": [
      "Il empêche toujours les fuites de mémoire",
      "Il rend les sujets impossibles à tester",
      "Les observateurs doivent être gérés avec soin pour éviter fuites et ordre de mise à jour imprévu",
      "Il exige que tous les observateurs héritent du sujet"
    ],
    "correctIndex": 2,
    "explanation": "Les observateurs non désinscrits peuvent garder des objets en vie et recevoir des notifications périmées. L'ordre de notification est souvent implicite et ne doit pas être présumé.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Quelle affirmation distingue Adapter de Decorator ?",
    "options": [
      "Adapter change le comportement ; Decorator change l'interface",
      "Adapter change une interface ; Decorator ajoute un comportement en gardant l'interface",
      "Les deux créent toujours de nouvelles sous-classes de la classe enveloppée",
      "Aucun ne peut se combiner avec d'autres patrons"
    ],
    "correctIndex": 1,
    "explanation": "Adapter traduit une interface incompatible en une interface attendue par le client. Decorator préserve l'interface et ajoute une responsabilité aux appels.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "decorator"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Quel rôle jouent les méthodes crochets dans Template Method ?",
    "options": [
      "Elles remplacent tout l'algorithme dans chaque sous-classe",
      "Elles empêchent les sous-classes de tout redéfinir",
      "Elles stockent l'état de l'algorithme dans une base de données",
      "Elles permettent aux sous-classes d'étendre optionnellement les étapes sans changer le squelette de l'algorithme"
    ],
    "correctIndex": 3,
    "explanation": "Les crochets fournissent un comportement par défaut sans opération que les sous-classes peuvent redéfinir. La méthode modèle garde le contrôle de la séquence globale.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "polymorphism"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Quel scénario justifie le plus l'introduction d'une façade ?",
    "options": [
      "Les clients doivent coordonner de nombreux objets de sous-système pour une tâche courante",
      "Une seule classe a une méthode publique",
      "Il n'y a aucune dépendance entre modules",
      "Le sous-système a déjà un seul point d'entrée simple"
    ],
    "correctIndex": 0,
    "explanation": "Une façade est utile lorsque les appelants orchestrent à répétition la même séquence complexe d'appels au sous-système. Elle donne à cette séquence une API simple et stable.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Quelle pratique protège le mieux le comportement pendant un refactorage ?",
    "options": [
      "Refactorer sans aucun contrôle automatisé",
      "Changer la structure et le comportement dans le même commit",
      "Exécuter une suite de tests fiable avant et après chaque petite étape",
      "Supprimer les tests qui échouent de façon inattendue"
    ],
    "correctIndex": 2,
    "explanation": "Le refactorage doit être incrémental et vérifié par des tests. Les tests distinguent les changements de comportement des améliorations structurelles voulues.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "unit-testing"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Quel code smell est décrit : une méthode accède à plus de données d'un autre objet que du sien ?",
    "options": [
      "Chirurgie au fusil",
      "Envie de fonctionnalité",
      "Code en double",
      "Code mort"
    ],
    "correctIndex": 1,
    "explanation": "L'envie de fonctionnalité indique qu'une méthode appartient plus près des données qu'elle utilise. Déplacer la méthode dans cette classe améliore souvent la cohésion.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Quel est le but d'une doublure de test telle qu'un stub ?",
    "options": [
      "Remplacer l'unité testée",
      "Faire dépendre le test d'un vrai service réseau",
      "Augmenter le nombre d'assertions requises",
      "Remplacer un collaborateur par un comportement contrôlé pour l'isolation"
    ],
    "correctIndex": 3,
    "explanation": "Un stub fournit des réponses prédictibles d'une dépendance pour que l'unité puisse être testée seule. Les doublures de test aident à garder des tests unitaires rapides et déterministes.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un contexte borné dans le DDD ?",
    "options": [
      "Une frontière explicite au sein de laquelle un modèle du domaine s'applique",
      "Un schéma de base de données fixe partagé par toutes les équipes",
      "Une limite du nombre d'agrégats",
      "Une frontière réseau uniquement entre serveurs"
    ],
    "correctIndex": 0,
    "explanation": "Un contexte borné définit où un langage omniprésent et un modèle particuliers sont valides. Des contextes différents peuvent utiliser des modèles différents pour des termes similaires.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "clean-architecture"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Quelle couche de l'architecture propre contient généralement les règles métier d'entreprise ?",
    "options": [
      "La couche du framework web",
      "La couche du pilote de base de données",
      "La couche des entités les plus internes",
      "La couche d'interface utilisateur"
    ],
    "correctIndex": 2,
    "explanation": "Les règles d'entreprise vivent dans les entités au centre de l'architecture. Les couches externes comme les cas d'utilisation, les interfaces et les frameworks en dépendent vers l'intérieur.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "ddd"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Dans React, quelle approche prend le mieux en charge l'OCP pour une liste de types de notification ?",
    "options": [
      "Ajouter une nouvelle branche if au moteur de rendu pour chaque type",
      "Enregistrer un nouveau composant de rendu indexé par type de notification",
      "Mettre toute la logique de rendu dans un useEffect parent",
      "Changer la forme des données de notification à chaque ajout"
    ],
    "correctIndex": 1,
    "explanation": "Un registre de composants de rendu permet d'ajouter de nouveaux types de notification sans modifier le code de rendu existant. Le répartiteur reste fermé à la modification.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "ocp"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Quelle pratique TypeScript prend le mieux en charge le DIP ?",
    "options": [
      "Importer des classes concrètes directement dans les services du domaine",
      "Déclarer tous les collaborateurs comme any",
      "Construire les dépendances dans chaque méthode",
      "Définir les interfaces dans la couche du domaine et injecter les implémentations depuis la racine de composition"
    ],
    "correctIndex": 3,
    "explanation": "Les interfaces TypeScript décrivent le contrat dont dépend le code du domaine. Les implémentations concrètes sont choisies à la racine de composition, gardant le domaine indépendant de l'infrastructure.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Quel est un problème de testabilité typique causé par le God object ?",
    "options": [
      "Un seul test doit préparer de nombreux comportements sans rapport pour une seule unité",
      "Les tests sont trop petits pour compiler",
      "Il n'y a aucune méthode publique à appeler",
      "Le code n'a aucune dépendance"
    ],
    "correctIndex": 0,
    "explanation": "Un God object mêle de nombreuses préoccupations, si bien qu'un test étroit traîne une préparation sans rapport. Scinder les responsabilités produit des unités plus petites avec des fixtures plus simples.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "anti-patterns"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Quel refactorage traite l'anti-patron de chirurgie au fusil ?",
    "options": [
      "Ajouter davantage de variables globales",
      "Dupliquer le changement dans davantage de fichiers",
      "Regrouper de façon cohésive le comportement apparenté pour qu'un changement touche un seul module",
      "Supprimer toutes les abstractions"
    ],
    "correctIndex": 2,
    "explanation": "La chirurgie au fusil signifie qu'un changement conceptuel exige des modifications dans de nombreuses classes. Une meilleure cohésion et encapsulation localisent le changement à un seul endroit.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "refactoring"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "```\nclass Report {\n  build(data) { /* format rows */ }\n  email(address) { /* send SMTP */ }\n  archive() { /* write to storage */ }\n}\n```\n\nQuel principe est violé, et quel refactorage le corrige ?",
    "options": [
      "LSP ; rendre les méthodes abstraites",
      "SRP ; extraire l'envoi d'e-mail et l'archivage dans des services distincts",
      "OCP ; ajouter un switch sur les modes de sortie",
      "ISP ; ajouter une interface contenant les trois méthodes"
    ],
    "correctIndex": 1,
    "explanation": "Report change pour des raisons de formatage, de livraison et de stockage. Extraire les deux dernières en collaborateurs laisse Report concentrée sur la construction du rapport.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "```\nclass Shipping {\n  cost(order) {\n    if (order.type === \"air\") return 10;\n    if (order.type === \"sea\") return 4;\n  }\n}\n```\n\nQu'est-ce qui se brise lorsqu'un troisième type d'expédition est introduit ?",
    "options": [
      "L'ISP, car Shipping est trop volumineux",
      "Le LSP, car les sous-classes ne peuvent pas redéfinir cost",
      "Le DIP, car une commande concrète est utilisée",
      "L'OCP, car chaque nouveau type exige de modifier cost"
    ],
    "correctIndex": 3,
    "explanation": "La méthode doit être ouverte pour chaque nouveau type d'expédition. Remplacer les branches par des stratégies de tarif interchangeables garde Shipping fermée à la modification.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "code-smells"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "```\nclass Collection {\n  add(x) { this.items.push(x); }\n}\nclass FixedCollection extends Collection {\n  add(x) { throw new Error(\"frozen\"); }\n}\n```\n\nQue démontre cet exemple ?",
    "options": [
      "Violation du LSP ; les clients de Collection ne peuvent pas utiliser FixedCollection en toute sécurité",
      "ISP ; FixedCollection a besoin d'une plus petite interface",
      "OCP ; FixedCollection étend sans modification",
      "SRP ; add a deux responsabilités"
    ],
    "correctIndex": 0,
    "explanation": "La sous-classe change la postcondition attendue de add, elle n'est donc pas substituable. Une abstraction lecture seule exprimerait honnêtement la limitation.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "```\ninterface Worker {\n  work(): void;\n  eat(): void;\n  sleep(): void;\n}\nclass Robot implements Worker { work() {} eat() {} sleep() {} }\n```\n\nQuel principe est violé ?",
    "options": [
      "SRP ; Robot a trop d'état",
      "DIP ; Robot dépend d'une interface",
      "ISP ; scinder Worker en rôles Workable et Living",
      "OCP ; Robot ne peut pas être étendu"
    ],
    "correctIndex": 2,
    "explanation": "Robot est contraint d'implémenter des opérations biologiques qu'il ne peut pas prendre en charge de façon significative. Des interfaces de rôle distinctes suppriment les exigences sans rapport.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "```\nclass Orders {\n  constructor() {\n    this.db = new PostgresDb();\n  }\n}\n```\n\nQuel refactorage applique le mieux le DIP ?",
    "options": [
      "Faire hériter Orders de PostgresDb",
      "Injecter une interface OrderRepository par le constructeur",
      "Remplacer le champ par un singleton global",
      "Ajouter un switch sur les noms de base de données"
    ],
    "correctIndex": 1,
    "explanation": "Orders crée actuellement une dépendance concrète de bas niveau. Injecter une abstraction laisse le service de haut niveau indépendant du choix de base de données.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "```\nclass Helper {\n  parseCsv(text) {}\n  rotateImage(img) {}\n  hashPassword(pwd) {}\n  connectToDb() {}\n}\n```\n\nQuel problème de conception est le plus manifeste ?",
    "options": [
      "Faible polymorphisme",
      "Couplage élevé",
      "Héritage profond",
      "Faible cohésion"
    ],
    "correctIndex": 3,
    "explanation": "Les méthodes servent des domaines sans rapport, la classe n'a donc aucun objectif unique et cohérent. Les répartir par préoccupation rendrait chaque classe plus facile à nommer et à maintenir.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "code-smells"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "```\nclass Cart {\n  total() { return this.db.query(\"SELECT price FROM items\") * 1.2; }\n}\n```\n\nQuel refactorage réduit le mieux le couplage ?",
    "options": [
      "Déplacer la tarification derrière une interface PriceProvider et l'injecter",
      "Ajouter davantage d'instructions SQL à total",
      "Rendre db un champ statique public",
      "Dupliquer la requête dans chaque méthode"
    ],
    "correctIndex": 0,
    "explanation": "Cart est liée à la fois au schéma de base de données et aux règles fiscales. Masquer les deux derrière des abstractions injectées laisse Cart indépendant des détails de stockage.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "dip"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "```\ninterface Notifier {\n  send(message: string): void;\n}\nclass EmailNotifier implements Notifier { send(m) {} }\n```\n\nQue fournit l'interface ?",
    "options": [
      "Une implémentation SMTP concrète",
      "Une garantie que les messages arrivent",
      "Un contrat simplifié masquant les détails de livraison",
      "Un tampon de messages mutable partagé"
    ],
    "correctIndex": 2,
    "explanation": "L'interface n'expose que la capacité dont les appelants ont besoin. Les implémentations peuvent changer sans affecter le code écrit contre le contrat.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "```\nclass Wallet {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\nlet w = new Wallet();\nw.balance = -100;\n```\n\nQuel principe est rompu ?",
    "options": [
      "Le LSP, car Wallet ne peut pas être substitué",
      "L'encapsulation ; l'état public laisse les appelants violer l'invariant",
      "L'OCP, car withdraw ne peut pas être étendu",
      "L'ISP, car l'interface est trop petite"
    ],
    "correctIndex": 1,
    "explanation": "L'accès direct à balance permet une valeur négative invalide. Rendre le champ privé et faire passer tous les changements par des méthodes protège l'invariant.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "code-smells"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "```\nclass Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n```\n\nQuel problème cela illustre-t-il ?",
    "options": [
      "ISP ; Penguin a besoin d'une plus petite interface",
      "OCP ; Bird ne peut pas être étendu",
      "DIP ; aucune abstraction n'est injectée",
      "Héritage utilisé alors que voler n'est pas un comportement de base commun"
    ],
    "correctIndex": 3,
    "explanation": "Tous les oiseaux ne volent pas, placer fly dans la classe de base crée donc un mauvais contrat. La composition ou une interface Flying distincte modélise mieux la capacité.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "```\nclass Engine { start() {} }\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n```\n\nQue démontre cet exemple ?",
    "options": [
      "Composition ; Car délègue le comportement start à un Engine injecté",
      "Un God object avec trop de responsabilités",
      "Une violation du LSP dans Car",
      "Une implémentation de Factory Method"
    ],
    "correctIndex": 0,
    "explanation": "Car obtient le comportement moteur en détenant un collaborateur plutôt qu'en héritant d'Engine. Cela garde la relation flexible et explicite.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "dependency-injection"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "```\ninterface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3.14; } }\nclass Square implements Shape { area() { return 4; } }\nconst s: Shape = new Circle();\ns.area();\n```\n\nQu'est-ce qui est démontré ?",
    "options": [
      "Héritage de champs entre Shape et Circle",
      "Encapsulation du seul état privé",
      "Polymorphisme ; l'appel est envoyé à l'implémentation de Circle",
      "Une façade masquant le sous-système Shape"
    ],
    "correctIndex": 2,
    "explanation": "Une variable de type Shape peut détenir n'importe quelle implémentation, et le récepteur à l'exécution décide quelle méthode area s'exécute. C'est l'envoi polymorphique.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "```\ninterface Cache {\n  get(k: string): string;\n  set(k: string, v: string): void;\n  clear(): void;\n}\n```\n\nQue définit cette interface ?",
    "options": [
      "La structure de données interne exacte d'un cache",
      "Un contrat d'opérations de cache sans détails d'implémentation",
      "Un algorithme d'éviction concret",
      "L'ordre dans lequel les méthodes du cache doivent s'exécuter"
    ],
    "correctIndex": 1,
    "explanation": "L'interface n'énonce que des capacités et des types. Toute classe peut l'implémenter avec des stratégies de stockage ou d'éviction différentes.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "```\nclass Service {\n  constructor(clock) { this.clock = clock; }\n  isExpired(t) { return this.clock.now() > t; }\n}\nconst s = new Service(new Clock());\n```\n\nÀ quoi sert l'horloge injectée ?",
    "options": [
      "À faire hériter Service du comportement temporel",
      "À forcer Service à n'utiliser qu'une vraie horloge système",
      "À supprimer le besoin de paramètres de méthode",
      "À permettre un temps contrôlé dans les tests et à découpler d'une horloge concrète"
    ],
    "correctIndex": 3,
    "explanation": "Passer un collaborateur horloge rend la source de temps explicite et remplaçable. Les tests peuvent injecter une horloge fixe pour des résultats déterministes.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "unit-testing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "```\nabstract class Dialog {\n  abstract createButton(): Button;\n  render() { this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n```\n\nQuel patron est illustré ?",
    "options": [
      "Factory Method ; une sous-classe choisit le produit à créer",
      "Strategy ; un algorithme est injecté à l'exécution",
      "Adapter ; une interface est traduite",
      "Facade ; de nombreux objets sont masqués"
    ],
    "correctIndex": 0,
    "explanation": "Dialog définit le crochet de création et WebDialog fournit le bouton concret. Cela laisse render travailler avec n'importe quel produit bouton sans connaître sa classe.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "template-method"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "```\ninterface Sort { run(items) {} }\nclass QuickSort implements Sort { run(items) {} }\nclass MergeSort implements Sort { run(items) {} }\nclass Table {\n  constructor(sort) { this.sort = sort; }\n}\n```\n\nQuel est ce patron ?",
    "options": [
      "Observer, car Table surveille des changements",
      "Decorator, car le tri enveloppe des éléments",
      "Strategy ; des algorithmes interchangeables derrière une même interface",
      "Adapter, car Sort traduit des types"
    ],
    "correctIndex": 2,
    "explanation": "L'algorithme de tri est sélectionné en injectant une implémentation de Sort. Table peut changer d'algorithme sans modifier son propre code.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "```\nclass Subject {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  emit(v) { this.listeners.forEach(fn => fn(v)); }\n}\n```\n\nQuel patron est illustré ?",
    "options": [
      "Strategy, car les fonctions sont interchangeables",
      "Observer ; un sujet notifie des auditeurs inscrits",
      "Factory Method, car des auditeurs sont créés",
      "Facade, car des auditeurs sont masqués"
    ],
    "correctIndex": 1,
    "explanation": "Les abonnés enregistrent des rappels et reçoivent des notifications lorsque le sujet émet. Le sujet n'a pas besoin de connaître les auditeurs concrets.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "```\ninterface Reader { read(): string; }\nclass LegacyApi { fetchXml() { return \"<xml/>\"; } }\nclass LegacyAdapter implements Reader {\n  read() { return this.api.fetchXml(); }\n}\n```\n\nQuel patron est utilisé ?",
    "options": [
      "Adapter ; il traduit fetchXml dans l'interface read",
      "Decorator ; il ajoute un comportement à read",
      "Strategy ; il sélectionne un algorithme",
      "Observer ; il écoute des changements"
    ],
    "correctIndex": 0,
    "explanation": "L'adaptateur expose l'interface Reader tout en déléguant à la méthode incompatible de LegacyApi. Les clients peuvent utiliser le code hérité via le contrat attendu.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "```\ninterface Stream { write(s): void; }\nclass FileStream implements Stream { write(s) {} }\nclass LoggingStream implements Stream {\n  constructor(inner) { this.inner = inner; }\n  write(s) { console.log(s); this.inner.write(s); }\n}\n```\n\nQuel patron est illustré ?",
    "options": [
      "Adapter, car la journalisation change l'interface",
      "Factory Method, car un flux est créé",
      "Observer, car la journalisation surveille les écritures",
      "Decorator ; il préserve Stream et augmente le comportement write"
    ],
    "correctIndex": 3,
    "explanation": "LoggingStream implémente la même interface et délègue au flux enveloppé après avoir ajouté la journalisation. Les décorateurs peuvent s'empiler sans sous-classer chaque combinaison.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "```\nabstract class Report {\n  build() { this.header(); this.body(); this.footer(); }\n  header() {}\n  footer() {}\n  abstract body(): void;\n}\n```\n\nQuel patron est illustré ?",
    "options": [
      "Strategy ; body est injecté à l'exécution",
      "Observer ; les étapes s'abonnent à build",
      "Template Method ; build fixe le squelette de l'algorithme",
      "Adapter ; body traduit des formats"
    ],
    "correctIndex": 2,
    "explanation": "La classe de base contrôle la séquence tandis que les sous-classes remplissent l'étape abstraite. Des crochets comme header peuvent être redéfinis sans changer le squelette.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "```\nclass Translator {\n  constructor(db, cache, logger) {}\n  translate(text) {\n    const hit = this.cache.get(text);\n    const result = hit || this.db.lookup(text);\n    this.logger.log(text);\n    return result;\n  }\n}\n```\n\nQuel rôle Translator joue-t-il ?",
    "options": [
      "Un Observer notifiant le cache et le logger",
      "Une façade simplifiant une tâche de sous-système en plusieurs étapes",
      "Une stratégie choisie par l'appelant",
      "Un décorateur de la base de données"
    ],
    "correctIndex": 1,
    "explanation": "Translator masque la coordination du cache, de la base de données et de la journalisation derrière une seule méthode. Les clients n'ont plus besoin de connaître les détails du sous-système.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "```\nclass Price {\n  value(item) {\n    let total = item.base;\n    if (item.tax) total += item.base * item.tax;\n    if (item.fee) total += item.fee;\n    return total;\n  }\n}\n```\n\nQuel changement est un refactorage préservant le comportement ?",
    "options": [
      "Extraire des auxiliaires calculateTax et addFee sans changement de comportement",
      "Supprimer la branche fiscale pour raccourcir la méthode",
      "Changer le type de retour en string",
      "Ajouter un appel à une base de données dans value"
    ],
    "correctIndex": 0,
    "explanation": "Extraire des auxiliaires nommés améliore la lisibilité tout en gardant la même arithmétique. Le refactorage ne doit pas changer le comportement observable, les tests doivent donc confirmer le résultat.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "```\nclass Processor {\n  run(o) {\n    a.update(o.x);\n    b.update(o.y);\n    c.update(o.z);\n    d.update(o.w);\n  }\n}\n```\n\nQuel smell est le plus probable si ce schéma de changement se répète dans de nombreuses classes ?",
    "options": [
      "Code mort",
      "Héritage refusé",
      "Généralité spéculative",
      "Chirurgie au fusil ; un concept est dispersé dans de nombreuses classes"
    ],
    "correctIndex": 3,
    "explanation": "Lorsqu'un seul changement exige des modifications à de nombreux endroits, la conception manque de cohésion. Regrouper le comportement apparenté est le refactorage correctif habituel.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "```\nclass Invoice {\n  total(items, tax) { return items.reduce((a, i) => a + i, 0) * (1 + tax); }\n}\n```\n\nQu'est-ce qui rend cela facile à tester unitairement ?",
    "options": [
      "Cela écrit dans une vraie base de données",
      "Cela dépend de l'horloge système",
      "C'est un calcul pur avec des entrées explicites et aucune dépendance cachée",
      "Cela lit des variables d'environnement"
    ],
    "correctIndex": 2,
    "explanation": "Des sorties déterministes à partir d'entrées explicites n'exigent aucune préparation externe. Les tests peuvent appeler total avec des tableaux connus et affirmer des valeurs exactes.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "refactoring"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "```\ntype Result =\n  { ok: true; value: number } |\n  { ok: false; error: string };\nfunction show(r: Result) {\n  if (r.ok) return r.value;\n  return r.error;\n}\n```\n\nQue démontre cet exemple ?",
    "options": [
      "L'utilisation de any pour éviter les contrôles du compilateur",
      "Une union discriminée qui élimine les états invalides",
      "L'héritage avec des méthodes abstraites",
      "Un Decorator autour de Result"
    ],
    "correctIndex": 1,
    "explanation": "L'étiquette littérale ok permet à TypeScript de resserrer l'union sur une seule variante dans chaque branche. Cela modélise explicitement le succès et l'échec au lieu de s'appuyer sur des champs optionnels.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "```\nclass UserCard extends React.Component {\n  state = { data: null };\n  componentDidMount() { fetchUser(this.props.id).then(d => this.setState({ data: d })); }\n  render() { return this.props.renderCard(this.state.data); }\n}\n```\n\nQuel refactorage suit le mieux le SRP ?",
    "options": [
      "Déplacer la récupération dans le rappel renderCard",
      "Ajouter davantage de champs d'état à UserCard",
      "Supprimer componentDidMount",
      "Déplacer la récupération de données dans un hook ou un service et garder la classe consacrée à la présentation"
    ],
    "correctIndex": 3,
    "explanation": "L'acquisition de données et la présentation sont des raisons distinctes de changer. Déplacer la récupération laisse le composant responsable du seul rendu.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "```\nclass PlaceOrder {\n  constructor(db) { this.db = db; }\n  run(cmd) { this.db.query(\"INSERT INTO orders ...\"); }\n}\n```\n\nQuel changement suit le mieux l'architecture propre ?",
    "options": [
      "Dépendre d'une interface OrderRepository implémentée dans la couche d'infrastructure",
      "Importer l'ORM directement dans le cas d'utilisation",
      "Mettre le SQL dans la classe entité",
      "Déplacer les règles métier dans le schéma de base de données"
    ],
    "correctIndex": 0,
    "explanation": "Un cas d'utilisation doit dépendre d'une abstraction que la couche d'infrastructure implémente. La dépendance pointe alors vers l'intérieur et le SQL reste hors du noyau.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "```\nclass Money {\n  constructor(amount, currency) { this.amount = amount; this.currency = currency; }\n  add(other) { return new Money(this.amount + other.amount, this.currency); }\n}\n```\n\nQuel concept DDD cela illustre-t-il ?",
    "options": [
      "Une racine d'agrégat dotée d'une identité",
      "Un service du domaine appelant un dépôt",
      "Un objet-valeur ; l'égalité se fait par les attributs et les instances sont immuables dans l'esprit",
      "Une couche anticorruption pour des API externes"
    ],
    "correctIndex": 2,
    "explanation": "Money n'a pas d'identité et tire son sens de amount et currency. Renvoyer une nouvelle instance plutôt que muter reflète la sémantique d'objet-valeur.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "```\nclass Invoice {\n  constructor() { this.gateway = new StripeGateway(); }\n  charge(amount) { return this.gateway.charge(amount); }\n}\n```\n\nPourquoi est-ce difficile à tester unitairement, et qu'est-ce qui corrige cela ?",
    "options": [
      "Il y a trop peu de méthodes ; ajouter davantage d'assertions",
      "Violation du DIP ; injecter une interface PaymentGateway pour pouvoir utiliser une doublure",
      "Violation de l'ISP ; scinder Invoice en deux classes",
      "Violation de l'OCP ; ajouter un switch sur les passerelles"
    ],
    "correctIndex": 1,
    "explanation": "La passerelle concrète est créée dans la classe, les tests atteindraient donc un vrai fournisseur de paiement. Injecter une abstraction permet une doublure contrôlée.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dip"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "```\nclass Application {\n  parseCsv() {}\n  sendEmail() {}\n  renderChart() {}\n  runSql() {}\n  handleHttp() {}\n}\n```\n\nDe quel anti-patron s'agit-il ?",
    "options": [
      "Strategy",
      "Observer",
      "Adapter",
      "God object ; des responsabilités sans rapport sont concentrées dans une seule classe"
    ],
    "correctIndex": 3,
    "explanation": "Un God object accumule de nombreux devoirs sans rapport et devient un goulot pour le changement. Le scinder en collaborateurs ciblés est le remède classique.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "```\nclass User {\n  constructor(name) { this.name = name; }\n  save() { db.save(this); }\n  toCsv() { return this.name + \",\"; }\n}\n```\n\nQuel principe est violé ?",
    "options": [
      "SRP ; la persistance et le formatage ne sont pas des préoccupations d'une entité du domaine",
      "LSP ; User ne peut pas être sous-classé",
      "OCP ; name ne peut pas être changé",
      "ISP ; l'interface est trop petite"
    ],
    "correctIndex": 0,
    "explanation": "L'entité change maintenant pour des raisons de stockage et d'exportation en plus des règles du domaine. Déplacer ces devoirs vers un dépôt et un formateur rétablit le ciblage.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "ddd"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "```\nclass Notifier {\n  send(user, channel) {\n    if (channel === \"sms\") return this.sms(user);\n    return this.email(user);\n  }\n}\n```\n\nQuel est le refactorage favorable à l'OCP ?",
    "options": [
      "Ajouter un autre if pour les notifications push",
      "Rendre sms et email privés",
      "Injecter une correspondance de noms de canaux vers des objets stratégie Notifier",
      "Ajouter un cas par défaut qui journalise"
    ],
    "correctIndex": 2,
    "explanation": "Une carte de stratégies permet d'enregistrer de nouveaux canaux sous forme de nouveaux objets. La méthode send ne change plus lorsque l'ensemble des canaux s'accroît.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "```\nclass Counter {\n  inc() { this.value = this.value + 1; }\n}\nclass DownCounter extends Counter {\n  inc() { this.value = this.value - 1; }\n}\n```\n\nQuel est le problème LSP ?",
    "options": [
      "La sous-classe a trop peu de méthodes",
      "La redéfinition inverse le comportement promis de inc",
      "La classe de base est concrète",
      "Aucune dépendance n'est injectée"
    ],
    "correctIndex": 1,
    "explanation": "Les appelants qui attendent que inc augmente la valeur obtiennent le comportement inverse de DownCounter. Un nom de méthode ou une abstraction distincte exprimerait la différence.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "```\nclass SimplePrinter {\n  print() {}\n  scan() { throw new Error(\"no scanner\"); }\n  fax() { throw new Error(\"no fax\"); }\n}\n```\n\nSi une interface Device exige les trois méthodes, quel principe est violé ?",
    "options": [
      "DIP ; l'interface est injectée",
      "OCP ; de nouveaux appareils exigent des modifications",
      "SRP ; print en fait trop",
      "ISP ; l'interface doit être scindée en Printable, Scannable et Faxable"
    ],
    "correctIndex": 3,
    "explanation": "SimplePrinter est contraint d'implémenter des opérations qu'il ne peut pas prendre en charge. Scinder l'interface par capacité évite des méthodes qui lèvent des erreurs sans signification.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "```\nclass UseCase {\n  constructor() { this.repo = new SqlUserRepo(); }\n}\n```\n\nQuelle classe doit détenir l'abstraction UserRepo ?",
    "options": [
      "Le cas d'utilisation ou la couche du domaine, avec l'implémentation SQL fournie de l'extérieur",
      "Le paquet du pilote SQL",
      "Le serveur de base de données",
      "Le composant d'interface qui appelle le cas d'utilisation"
    ],
    "correctIndex": 0,
    "explanation": "Le DIP privilégie les abstractions détenues par la politique de haut niveau. La couche d'infrastructure implémente cette interface et elle est injectée à la racine de composition.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "clean-architecture"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "```\nclass Checkout {\n  pay(method, amount) {\n    if (method === \"card\") return card(amount);\n    if (method === \"cash\") return cash(amount);\n  }\n}\n```\n\nQue démontre ce code ?",
    "options": [
      "Une façade masquant les détails de paiement",
      "Un observateur des moyens de paiement",
      "Une violation de l'OCP qu'une famille Strategy peut corriger",
      "Une violation du LSP dans Checkout"
    ],
    "correctIndex": 2,
    "explanation": "Chaque nouveau moyen de paiement exige de modifier pay, ce qui viole l'OCP. Des stratégies derrière une interface commune déplacent ce changement dans de nouvelles classes.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "```\nclass Store {\n  constructor() { this.subscribers = []; }\n  on(fn) { this.subscribers.push(fn); }\n  set(v) { this.value = v; this.subscribers.forEach(fn => fn(v)); }\n}\n```\n\nQuelle est la caractéristique de couplage ici ?",
    "options": [
      "Store dépend de classes d'abonnés concrètes",
      "Store est faiblement couplé aux abonnés via des rappels",
      "Les abonnés héritent de Store",
      "Il n'y a aucun mécanisme de notification"
    ],
    "correctIndex": 1,
    "explanation": "Le magasin ne connaît que le contrat de rappel, pas les types concrets d'abonnés. Une prise en charge correcte de la désinscription reste nécessaire pour éviter les fuites.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "```\nclass Logger {\n  write(msg) { console.log(msg); }\n}\nclass TimestampLogger {\n  constructor(inner) { this.inner = inner; }\n  write(msg) { this.inner.write(Date.now() + \" \" + msg); }\n}\n```\n\nQuel refactorage améliore la conception ?",
    "options": [
      "Faire hériter Logger de TimestampLogger",
      "Ajouter les horodatages dans Logger et supprimer la seconde classe",
      "Supprimer le champ inner",
      "Extraire une interface LogWriter pour que les deux classes partagent un contrat"
    ],
    "correctIndex": 3,
    "explanation": "Une interface partagée rend le décorateur substituable au logger enveloppé. Elle permet aussi de composer les décorateurs dans n'importe quel ordre.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "interfaces"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "```\nclass CheckoutFacade {\n  constructor(cart, payments, shipping, mailer) {}\n  place(order) {\n    this.cart.clear();\n    const id = this.payments.charge(order);\n    this.shipping.schedule(id);\n    this.mailer.confirm(id);\n  }\n}\n```\n\nQuel est le principal avantage de cette classe ?",
    "options": [
      "Elle donne aux clients un seul point d'entrée simple pour un flux en plusieurs étapes",
      "Elle remplace les quatre collaborateurs par une seule base de données",
      "Elle garantit que le paiement n'échoue jamais",
      "Elle supprime le besoin de tests"
    ],
    "correctIndex": 0,
    "explanation": "Les clients appellent place au lieu d'orchestrer quatre services dans le bon ordre. Le sous-système reste disponible pour les cas d'utilisation avancés.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "refactoring"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "```\nclass EmailNormalizer {\n  normalize(email) {\n    return email.trim().toLowerCase();\n  }\n}\n```\n\nQuel test convient le mieux à une approche de test unitaire ?",
    "options": [
      "Appeler normalize contre un serveur de messagerie réel",
      "Démarrer toute l'application et soumettre un vrai formulaire",
      "Affirmer que new EmailNormalizer().normalize(\"  A@B.COM \") === \"a@b.com\"",
      "Lire la valeur attendue depuis un fichier de configuration"
    ],
    "correctIndex": 2,
    "explanation": "Une fonction pure peut être vérifiée directement avec une petite entrée et une sortie attendue exacte. Aucune infrastructure externe n'est nécessaire.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "```\ninterface Repository {\n  get(id: string): Promise<Entity>;\n}\nclass Service {\n  constructor(private repo: Repository) {}\n  load(id: string) { return this.repo.get(id); }\n}\n```\n\nQue démontre cet exemple ?",
    "options": [
      "Une connexion concrète à une base de données masquée dans Service",
      "Inversion de dépendances via une interface typée injectée dans le constructeur",
      "Une violation du LSP dans Repository",
      "Un Factory Method créant Service"
    ],
    "correctIndex": 1,
    "explanation": "TypeScript exprime le contrat du collaborateur avec une interface et les paramètres du constructeur déclarent la dépendance. Des dépôts concrets peuvent être échangés sans modifier Service.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "```\nclass OrderReport {\n  calculateTax(order) { /* tax rules */ }\n  saveToDatabase(order) { /* persistence */ }\n  emailReport(order) { /* mailing */ }\n  render(order) { return this.calculateTax(order); }\n}\n```\n\nQuel refactor respecte le mieux le principe de responsabilité unique ?",
    "options": [
      "Ajouter davantage de calculs dans render()",
      "Séparer le calcul des taxes, la persistance, l'envoi du rapport et le rendu dans des classes distinctes",
      "Rendre toutes les méthodes statiques",
      "Stocker la commande dans une variable globale"
    ],
    "correctIndex": 1,
    "explanation": "OrderReport change pour les règles fiscales, le stockage, l'envoi du rapport et la présentation : quatre raisons de changer. Séparer chaque responsabilité dans sa propre classe ne laisse à chaque classe qu'une seule raison de changer.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "```\nclass TransferMoney {\n  constructor(db) { this.db = db; }\n  run(cmd) {\n    this.db.query(\"UPDATE accounts SET ...\");\n  }\n}\n```\n\nQuel est le principal problème architectural ?",
    "options": [
      "Le cas d'utilisation dépend directement de l'infrastructure SQL plutôt que d'une abstraction",
      "Les entités ont trop peu de champs",
      "La base de données est située hors de l'application",
      "La classe est trop petite pour être testée"
    ],
    "correctIndex": 0,
    "explanation": "Les règles métier sont enchevêtrées avec un mécanisme de stockage concret. Introduire une interface de dépôt à la frontière garde le cas d'utilisation indépendant du SQL.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "```\nclass Order {\n  id: string;\n  status = \"new\";\n  ship() { this.status = \"shipped\"; }\n}\n```\n\nQuel concept DDD Order représente-t-il le mieux ?",
    "options": [
      "Un objet-valeur sans identité",
      "Une implémentation de dépôt",
      "Une entité dotée d'identité et d'un cycle de vie",
      "Un objet de transfert de données pour l'interface utilisateur"
    ],
    "correctIndex": 2,
    "explanation": "Order a une identité propre et change d'état dans le temps, caractéristiques d'une entité. Les invariants autour des transitions appartiennent à l'entité.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "```\nclass PriceService {\n  total(cart) {\n    const tax = new TaxCalculator().for(cart);\n    const fee = new Gateway().fee();\n    return cart.sum() + tax + fee;\n  }\n}\n```\n\nPourquoi est-ce difficile à isoler dans les tests ?",
    "options": [
      "Cela n'a aucune valeur de retour",
      "Cela construit ses collaborateurs en interne, les dépendances ne peuvent donc pas être remplacées",
      "Cela utilise une interface pour la taxe",
      "C'est une fonction pure sans état"
    ],
    "correctIndex": 1,
    "explanation": "La construction cachée lie le service à des implémentations concrètes de taxe et de passerelle. Injecter ces collaborateurs laisse les tests fournir des doublures déterministes.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "```\nclass Utils {\n  static format() {}\n  static validate() {}\n  static connect() {}\n  static render() {}\n  static send() {}\n}\n```\n\nQuel anti-patron est le plus manifeste ?",
    "options": [
      "Strategy",
      "Decorator",
      "Observer",
      "God object / classe utilitaire fourre-tout aux responsabilités sans rapport"
    ],
    "correctIndex": 3,
    "explanation": "Une classe utilitaire fourre-tout a une faible cohésion et aucun objectif unique clair. La scinder en services ciblés améliore la découvrabilité et la testabilité.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "```\nclass Cart {\n  total(items) {\n    let sum = 0;\n    for (const i of items) {\n      if (i.active) sum += i.price;\n    }\n    return sum;\n  }\n}\n```\n\nQuel changement est un refactorage préservant le comportement ?",
    "options": [
      "Remplacer la boucle par items.filter(i => i.active).reduce((s, i) => s + i.price, 0)",
      "Inclure les éléments inactifs dans la somme",
      "Arrondir le résultat vers le haut",
      "Renvoyer une chaîne au lieu d'un nombre"
    ],
    "correctIndex": 0,
    "explanation": "La version filter et reduce calcule la même valeur pour toute entrée tout en exprimant l'intention plus directement. Le refactorage doit laisser le comportement observable inchangé.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "```\nclass Order {\n  calculateTotal() { /* tax, shipping, and discount logic in one method */ }\n}\n```\n\nQuel smell et quel refactorage conviennent le mieux ?",
    "options": [
      "Code mort ; supprimer la méthode",
      "Envie de fonctionnalité ; déplacer toute la logique dans la base de données",
      "Longue méthode ; extraire les calculs de taxe, d'expédition et de remise dans des méthodes ou objets ciblés",
      "Violation du LSP ; créer une sous-classe"
    ],
    "correctIndex": 2,
    "explanation": "Une méthode qui couvre plusieurs préoccupations est difficile à lire et à tester. Extraire chaque préoccupation en morceaux nommés rend le comportement plus clair sans changer les résultats.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "```\nclass Notifier {\n  constructor() { this.client = new MailClient(); }\n}\n```\n\nQuel changement démontre l'injection de dépendances ?",
    "options": [
      "Ajouter un nouveau MailClient dans send",
      "Accepter un paramètre MailClient dans le constructeur",
      "Faire de client une variable globale",
      "Coder en dur un client différent pour les tests"
    ],
    "correctIndex": 1,
    "explanation": "Accepter le collaborateur comme paramètre rend la dépendance explicite et remplaçable. La classe ne décide plus quel client concret utiliser.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "tests-and-solid"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "```\nclass Formatter {\n  constructor(strategy) { this.strategy = strategy; }\n  format(value) { return this.strategy(value); }\n}\nconst csv = new Formatter(v => v.join(\",\"));\n```\n\nQue démontre cet exemple ?",
    "options": [
      "L'héritage de Formatter par la stratégie",
      "Une violation du LSP",
      "Un Factory Method créant des Formatter",
      "Composition ; le comportement est fourni par une fonction collaboratrice"
    ],
    "correctIndex": 3,
    "explanation": "Formatter délègue l'étape variable à une fonction injectée plutôt que par sous-classement. La relation est assemblée à la construction, ce qui relève de la composition.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "strategy"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Dans la formulation du SRP fondée sur les acteurs de Robert Martin, qu’est-ce qui compte comme une « raison de changer » ?",
    "options": [
      "Un changement demandé par un acteur (un groupe de parties prenantes) qui veut que le module se comporte différemment",
      "Toute ligne de code unique à modifier",
      "Tout changement de la signature d’une méthode publique",
      "Chaque table de base de données distincte touchée par le module"
    ],
    "correctIndex": 0,
    "explanation": "Le SRP est orienté acteurs : si deux groupes différents demandent des changements pour des préoccupations différentes, ces préoccupations relèvent de modules distincts. Le nombre de lignes ou de tables ne sont que des approximations, pas le critère.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Un module est modifié par l’équipe de facturation, l’équipe d’assistance et l’équipe de conformité, chacune pour des politiques sans rapport. Quel problème de SRP est le plus probable ?",
    "options": [
      "Il est trop court pour être maintenu",
      "Il a plusieurs acteurs, donc plusieurs raisons de changer",
      "Il manque une classe de base",
      "Il doit utiliser trop d’interfaces"
    ],
    "correctIndex": 1,
    "explanation": "Des acteurs différents qui tirent le module dans des directions différentes sont le symptôme du SRP fondé sur les acteurs. La taille et le nombre d’interfaces ne prouvent pas à eux seuls une violation du SRP.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Quel est le prix pratique d’une recherche agressive de l’OCP au moyen d’abstractions pour chaque variation concevable ?",
    "options": [
      "Les abstractions garantissent que le programme tourne plus vite",
      "De nouvelles variantes ne pourront jamais être ajoutées plus tard",
      "L’indirection et une conception spéculative peuvent rendre le code plus difficile à suivre que les changements qu’il était censé absorber",
      "Tester devient impossible sans héritage"
    ],
    "correctIndex": 2,
    "explanation": "L’OCP échange un risque de modification contre une complexité d’abstraction : il faut donc l’appliquer là où la variation est réelle (par exemple derrière une couture couverte par des tests), et non partout de façon spéculative. Il ne modifie pas en soi la vitesse d’exécution ni n’interdit de changer plus tard.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Quel mécanisme permet le plus directement d’appliquer l’OCP en TypeScript sans hiérarchies de classes ?",
    "options": [
      "Modifier le commutateur central à chaque ajout d’étiquette",
      "Faire de chaque gestionnaire un singleton global",
      "Interdire aux appelants de transmettre de nouvelles variantes",
      "Une union discriminée plus un registre de gestionnaires indexé par l’étiquette, étendu en ajoutant des entrées"
    ],
    "correctIndex": 3,
    "explanation": "Le nouveau comportement s’ajoute comme nouvelle entrée de registre ou nouvel objet gestionnaire plutôt que par la modification du code stable de répartition. Un commutateur central à modifier pour chaque étiquette est précisément la modification que l’OCP cherche à éviter.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "abstraction"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Selon les règles de conception par contrat du LSP, que peut un sous-type faire de la précondition d’une méthode de base ?",
    "options": [
      "Il ne doit pas la renforcer : il doit accepter au moins chaque entrée acceptée par la base",
      "Il peut exiger des entrées plus étroites s’il les documente",
      "Il doit rejeter les entrées de son propre paquet de sous-classes",
      "Il peut ajouter un second argument obligatoire"
    ],
    "correctIndex": 0,
    "explanation": "Renforcer les préconditions brise la substituabilité, car les appelants qui reposent sur le contrat de base peuvent transmettre des entrées désormais rejetées. Les sous-types peuvent élargir les entrées acceptées, pas les restreindre.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Quel invariant un sous-type doit-il conserver pour satisfaire la contrainte d’historique du LSP ?",
    "options": [
      "Il doit autoriser un historique supplémentaire que la base interdisait, d’une manière détectable par les appelants",
      "Les séquences d’appels légales sur la base doivent rester légales et conserver ses invariants, de manière observable identique",
      "Il doit réordonner différemment les appels de méthodes",
      "Il doit exposer de nouveaux champs publics modifiables"
    ],
    "correctIndex": 1,
    "explanation": "La contrainte d’historique dit qu’un sous-type ne peut pas faire, via des séquences d’appels, ce que la base n’autoriserait pas. Les capacités supplémentaires ne sont acceptables que si les historiques légaux pour la base se comportent toujours comme promis.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Une base `Storage.save` promet de stocker tout enregistrement valide ou de lancer `StorageError`. Une sous-classe lance à la place `NetworkDown`. Quel contrat du LSP est brisé ?",
    "options": [
      "Elle a utilisé l’héritage au lieu de la composition",
      "Elle a renvoyé une promesse",
      "Elle a remplacé le type d’exception promis par un type non documenté, que les appelants du contrat de base ne peuvent donc pas traiter",
      "Elle a documenté l’erreur dans un commentaire"
    ],
    "correctIndex": 2,
    "explanation": "Les appelants codés contre la base ne peuvent anticiper que les modes de défaillance documentés. Substituer des exceptions non documentées brise le contrat de postcondition/d’échec même si le chemin nominal fonctionne.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "interfaces"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Pourquoi l’ISP compte-t-il à nouveau au moment de la compilation, au-delà du comportement à l’exécution ?",
    "options": [
      "Les interfaces ralentissent la répartition des méthodes",
      "Les petites interfaces ne peuvent pas être implémentées de façon polymorphe",
      "TypeScript efface les interfaces à l’exécution",
      "Les clients doivent recompiler (ou redépendre) lorsqu’une interface volumineuse change, même pour des méthodes qu’ils n’appellent jamais"
    ],
    "correctIndex": 3,
    "explanation": "Une interface volumineuse crée des dépendances artificielles au moment de la compilation : tout changement force chaque implémenteur et chaque client à reconstruire. Les interfaces de rôle réduisent cette surface de dépendance.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Qu’est-ce que l’idée « une interface par rôle de client » (le patron de construction d’interface) ?",
    "options": [
      "Chaque contexte consommateur déclare l’interface étroite dont il a réellement besoin, et les implémenteurs peuvent en satisfaire plusieurs",
      "Une interface partagée unique est construite en fusionnant tous les besoins des clients",
      "Les clients construisent des interfaces à l’exécution par réflexion",
      "Chaque classe reçoit exactement une interface par méthode"
    ],
    "correctIndex": 0,
    "explanation": "Les consommateurs définissent les opérations qu’ils utilisent ; un implémenteur unique peut satisfaire structurellement de nombreuses petites interfaces de rôle. C’est l’ISP appliqué du côté du client, courant avec le typage structurel.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "En termes de DIP, qu’est-ce qu’un « détail » par opposition à une « politique » ?",
    "options": [
      "Un détail est un champ privé ; une politique est une méthode publique",
      "Une politique est la règle métier (quoi faire) ; un détail est un mécanisme remplaçable (base de données, horloge, réseau) utilisé pour la mettre en œuvre",
      "Un détail est tout code ancien ; une politique est du nouveau code",
      "Une politique est une interface ; un détail est une classe"
    ],
    "correctIndex": 1,
    "explanation": "Le DIP dit que les modules de politique doivent dépendre des abstractions des détails dont ils ont besoin, inversant la flèche habituelle de la politique vers le mécanisme concret. Les interfaces seules ne décident pas quel côté est la politique.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Pourquoi le DIP dépend-il du respect du LSP par les implémentations de ses abstractions ?",
    "options": [
      "Les abstractions ne peuvent exister sans héritage",
      "Les implémentations doivent toutes partager un constructeur unique",
      "Toute implémentation branchée derrière l’abstraction doit pouvoir être substituée sans risque aux autres",
      "Le DIP interdit la substitution à l’exécution"
    ],
    "correctIndex": 2,
    "explanation": "L’inversion n’aide que si des implémentations interchangeables se comportent comme le promet l’abstraction ; une implémentation qui viole le LSP brise les clients quelle que soit la direction de la flèche de dépendance.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "lsp"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Quel type de cohésion se classe le plus bas, lorsque les éléments ne sont liés que par leur présence dans le même regroupement arbitraire (par exemple exécutés la même semaine) ?",
    "options": [
      "Cohésion fonctionnelle",
      "Cohésion communicationnelle",
      "Cohésion séquentielle",
      "Cohésion fortuite"
    ],
    "correctIndex": 3,
    "explanation": "La cohésion fortuite est la plus faible parce que les éléments ne partagent ni objectif réel, ni flux de données, ni synchronisation. La cohésion fonctionnelle, où chaque élément contribue à une seule tâche, se classe le plus haut.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Deux méthodes d’un module partagent une même structure de données et sont généralement appelées ensemble dans un ordre fixe. Que décrit-on ?",
    "options": [
      "Au moins une cohésion communicationnelle/séquentielle : les données partagées et l’ordonnancement lient les éléments entre eux",
      "Une cohésion textuelle, fondée sur la présence dans le même fichier",
      "Une cohésion fortuite sans relation",
      "Une cohésion négative à supprimer"
    ],
    "correctIndex": 0,
    "explanation": "Partager les mêmes données d’entrée (communicationnelle) ou alimenter l’étape suivante par la sortie (séquentielle) indique une cohésion réelle au-dessus du niveau fortuit. La simple co-localisation dans un fichier ne prouve rien.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Que mesurent les couplages afférent et efférent à propos d’un paquet ?",
    "options": [
      "Afférent : lignes de code ; efférent : nombre de tests",
      "Afférent : combien de paquets extérieurs en dépendent ; efférent : de combien il dépend",
      "Afférent : profondeur d’héritage ; efférent : cohésion",
      "Afférent : latence à l’exécution ; efférent : temps de compilation"
    ],
    "correctIndex": 1,
    "explanation": "Le couplage afférent est la dépendance entrante (fan-in), l’efférent la dépendance sortante (fan-out). Un paquet à fort couplage afférent est largement utilisé comme dépendance : le modifier se propage largement.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Le couplage par contenu est considéré comme la forme la plus sévère. Que se passe-t-il dans le couplage par contenu ?",
    "options": [
      "Deux modules partagent une interface publiée",
      "Deux modules échangent uniquement des valeurs immuables",
      "Un module modifie directement ou atteint les données internes ou le code d’un autre module",
      "Deux modules ne sont liés qu’à l’exécution"
    ],
    "correctIndex": 2,
    "explanation": "Atteindre les internes d’un autre module (sa représentation privée) est pire que le couplage par tampon ou par données, parce que tout changement interne brise l’intrus. Partager une interface est lâche en comparaison.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "anti-patterns"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Qu’est-ce qu’un problème de « niveau d’abstraction » lorsqu’un détail de bas niveau fuit dans une API de haut niveau ?",
    "options": [
      "L’API devient trop courte",
      "Le code se compile trop vite",
      "Les appelants doivent écrire davantage de tests unitaires",
      "Les clients sont forcés de raisonner sur le détail et d’en dépendre, ce qui contredit l’objet de l’abstraction"
    ],
    "correctIndex": 3,
    "explanation": "Une abstraction qui fuit rend les clients dépendants de la mécanique d’implémentation (chaînes SQL, formats de réseau), de sorte que le détail ne peut plus changer librement. Cacher le détail derrière une capacité est la correction.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Le masquage d’information de Parnas, l’idée derrière l’encapsulation, dit que chaque module doit cacher quel choix ?",
    "options": [
      "La décision de conception la plus susceptible de changer, en exposant seulement une interface stable au reste",
      "Chaque corps de méthode, en exposant les champs bruts à la place",
      "Uniquement ses importations, en exposant les internes pour les tests",
      "Son nom de classe, en exposant tout le reste"
    ],
    "correctIndex": 0,
    "explanation": "Cacher la décision volatile (représentation, algorithme) derrière une frontière stable permet de la changer sans propagation. Cacher des choses arbitraires tout en exposant l’état contredit l’objectif.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Qu’est-ce que le problème de la classe de base fragile ?",
    "options": [
      "Les classes de base sont toujours plus lentes que la composition",
      "Un changement dans une classe de base brise silencieusement les sous-classes qui redéfinissaient ou dépendaient implicitement de son comportement",
      "Les sous-classes ne peuvent pas avoir leurs propres constructeurs",
      "L’héritage exige que toutes les méthodes soient publiques"
    ],
    "correctIndex": 1,
    "explanation": "Les sous-classes dépendent souvent d’un comportement de base non spécifié (quelles méthodes en appellent quelles autres), si bien que les changements de la base les brisent invisiblement. La composition évite ce couplage en boîte blanche.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "refactoring"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Pourquoi faire d’Ellipse une sous-classe de Circle est-il un piège classique du LSP ?",
    "options": [
      "Les cercles n’ont pas de formule d’aire",
      "Ellipse a besoin de sa propre propriété de couleur",
      "Le contrat de Circle permet de modifier largeur et hauteur indépendamment ; Ellipse ne peut pas l’honorer tout en conservant un rayon unique",
      "Les sous-classes ne peuvent pas ajouter de méthodes"
    ],
    "correctIndex": 2,
    "explanation": "Des setWidth/setHeight indépendants sur Circle ne peuvent pas être honorés par une ellipse à un seul rayon : la substitution brise donc les attentes des appelants. L’intuition géométrique « est-un » ne correspond pas au contrat comportemental.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Pourquoi l’héritage est-il appelé réutilisation en boîte blanche et la composition réutilisation en boîte noire ?",
    "options": [
      "L’héritage se compile plus vite que la composition",
      "La réutilisation en boîte noire interdit les interfaces",
      "La réutilisation en boîte blanche n’utilise que des champs privés",
      "L’héritage exige de connaître les internes de la base pour redéfinir sans risque ; la composition n’utilise que l’interface publique du collaborateur"
    ],
    "correctIndex": 3,
    "explanation": "La sous-classe couple aux détails d’implémentation (auto-appels, invariants), alors qu’un collaborateur composé s’utilise par son seul contrat public. C’est pourquoi la composition est préférée pour la réutilisation.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Qu’est-ce qui distingue le polymorphisme de sous-type du polymorphisme paramétrique ?",
    "options": [
      "Sous-type : un objet d’un type est utilisé là où un autre est attendu et la répartition choisit son comportement ; paramétrique : une définition générique unique fonctionne pour de nombreux types",
      "Le polymorphisme de sous-type utilise les génériques ; le paramétrique utilise l’héritage",
      "Ce sont des concepts identiques",
      "Le polymorphisme paramétrique exige des méthodes virtuelles"
    ],
    "correctIndex": 0,
    "explanation": "Le polymorphisme de sous-type (inclusion) repose sur une hiérarchie de types et la répartition dynamique ; le polymorphisme paramétrique (génériques) permet à une définition unique d’être instanciée à de nombreux types sans hiérarchie.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Comment le polymorphisme soutient-il l’OCP à un site d’appel ?",
    "options": [
      "Le polymorphisme écrit automatiquement de nouveaux sous-types",
      "Le site d’appel dépend d’une abstraction : de nouveaux sous-types ajoutent du comportement sans que le site d’appel soit modifié",
      "De nouveaux sous-types doivent modifier le site d’appel",
      "Le polymorphisme supprime le besoin d’abstractions"
    ],
    "correctIndex": 1,
    "explanation": "Dépendre de l’abstraction permet à de nouvelles implémentations de se brancher derrière du code client existant. Si les clients aiguillent sur les types concrets, le polymorphisme ne peut pas livrer cette ouverture.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "ocp"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "« Programmer vers une interface, pas vers une implémentation » achète principalement quelle propriété ?",
    "options": [
      "Chaque méthode devient statique",
      "L’héritage n’est plus nécessaire nulle part",
      "Les clients continuent de fonctionner lorsque l’implémentation est remplacée par une autre honorant le même contrat",
      "Les temps de compilation s’améliorent toujours"
    ],
    "correctIndex": 2,
    "explanation": "Dépendre du contrat plutôt que de la classe concrète est ce qui permet la substitution, les doubles de test et l’OCP. Cela ne supprime pas en soi l’héritage ni ne modifie la vitesse de compilation.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Quel est le principal compromis de l’injection par setter par rapport à l’injection par constructeur ?",
    "options": [
      "L’injection par setter est toujours plus rapide",
      "L’injection par constructeur ne peut pas s’utiliser avec des interfaces",
      "L’injection par setter impose l’immutabilité",
      "L’injection par setter autorise des dépendances optionnelles/tardives mais permet des objets partiellement initialisés ; l’injection par constructeur garantit l’existence des dépendances requises"
    ],
    "correctIndex": 3,
    "explanation": "L’injection par constructeur rend les collaborateurs requis obligatoires et explicites à la création. L’injection par setter est flexible pour les dépendances optionnelles mais peut laisser un objet inutilisable si un setter est oublié.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "En quoi l’anti-patron service locator diffère-t-il de l’injection de dépendances ?",
    "options": [
      "Le composant retire lui-même ses dépendances d’un registre global : ses besoins réels sont cachés jusqu’à l’exécution",
      "Le locator injecte par le constructeur",
      "La localisation de service est simplement un autre nom de l’injection par constructeur",
      "Le locator est vérifié à la compilation comme l’injection de dépendances"
    ],
    "correctIndex": 0,
    "explanation": "Avec un locator, la classe ne déclare pas ce dont elle a besoin ; les enregistrements manquants échouent à l’exécution. L’injection de dépendances rend les dépendances explicites dans la signature du composant lui-même.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "anti-patterns"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "En quoi la Factory Method diffère-t-elle d’une simple fonction factory statique qui aiguille sur un nom de type ?",
    "options": [
      "Ce sont des patrons complètement identiques",
      "La Factory Method diffère le choix du produit concret à une sous-classe qui redéfinit une méthode de création ; la version statique centralise l’aiguillage en un seul endroit",
      "Une factory statique utilise toujours l’héritage",
      "La Factory Method interdit de retourner des interfaces"
    ],
    "correctIndex": 1,
    "explanation": "Dans la Factory Method, le créateur délègue l’instanciation aux sous-classes : les nouveaux produits arrivent comme nouvelles sous-classes (compatible OCP). Un commutateur central doit être modifié pour chaque nouveau type.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "ocp"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Qu’ajoute la variante Factory Method paramétrée ?",
    "options": [
      "Une seconde classe de base pour chaque produit",
      "Des variables globales pour les produits",
      "La méthode de création prend un paramètre identifiant la variante de produit à construire, tandis que la classe créatrice ignore toujours la classe concrète",
      "Des produits singleton obligatoires"
    ],
    "correctIndex": 2,
    "explanation": "La paramétrisation permet à une méthode factory unique de choisir parmi des produits apparentés (par exemple par une classe ou une clé) sans que les appelants nomment des classes concrètes. C’est une variation sur qui/quoi décide du type concret.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Au-delà de l’OCP, quel bénéfice de test la Strategy apporte-t-elle aux algorithmes ?",
    "options": [
      "Les algorithmes ne peuvent plus être testés",
      "Les tests doivent instancier toutes les stratégies à la fois",
      "La Strategy remplace le besoin d’assertions",
      "Chaque algorithme peut être testé unitairement en isolation avec des entrées simples, sans construire le contexte qui l’utilise"
    ],
    "correctIndex": 3,
    "explanation": "Isoler l’algorithme variable derrière une interface le rend testable indépendamment et remplaçable dans les tests de contexte. Un objet Strategy pur à une méthode sert souvent aussi d’emplacement de double de test.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "unit-testing"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Qu’est-ce qui distingue principalement la Strategy de la State, bien que toutes deux délèguent à des objets interchangeables ?",
    "options": [
      "La Strategy met généralement l’accent sur le choix d’un algorithme sélectionné par le client/contexte ; la State met l’accent sur un comportement qui change avec l’état interne de l’objet",
      "La State n’utilise jamais d’interfaces",
      "La Strategy utilise toujours l’héritage",
      "Il n’y a aucune différence structurelle"
    ],
    "correctIndex": 0,
    "explanation": "Structurellement elles se ressemblent ; l’intention diffère : les objets State connaissent et font transiter le contexte, les stratégies sont généralement des algorithmes sans état choisis depuis l’extérieur.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "polymorphism"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Quelle est la distinction push vs pull dans les implémentations Observer ?",
    "options": [
      "Push utilise l’héritage ; pull utilise la composition",
      "Push : le sujet envoie les nouvelles données avec la notification ; pull : les observateurs interrogent le sujet sur ce qui a changé",
      "Push notifie un observateur ; pull notifie tous les observateurs",
      "L’interrogation pull tourne sur un thread minuté"
    ],
    "correctIndex": 1,
    "explanation": "Push peut gaspiller de la bande passante en envoyant des données inutiles mais les observateurs n’ont pas besoin de référence inverse ; pull permet aux observateurs de récupérer sélectivement mais les couple à l’API de requête du sujet.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Quel bug de cycle de vie l’Observer cause-t-il couramment lorsqu’on oublie de se désabonner ?",
    "options": [
      "Le sujet ne peut plus jamais notifier",
      "Toutes les notifications deviennent synchrones",
      "Les observateurs restent enregistrés après avoir fini (ou être morts), ce qui fuit de la mémoire et leur envoie des notifications périmées",
      "Les interfaces doivent être régénérées"
    ],
    "correctIndex": 2,
    "explanation": "Conserver des références fortes vers les observateurs les maintient en vie et actifs. Un désabonnement explicite (ou des références faibles) fait partie d’une utilisation correcte de l’Observer, ce n’est pas un extra optionnel.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "anti-patterns"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Quelle est la différence entre un adaptateur de classe et un adaptateur d’objet ?",
    "options": [
      "L’adaptateur de classe utilise la composition ; l’adaptateur d’objet utilise l’héritage",
      "Les adaptateurs d’objet ne peuvent pas implémenter de nouvelles interfaces",
      "Les adaptateurs de classe ne fonctionnent que dans les langages sans héritage multiple",
      "L’adaptateur de classe hérite de l’adapté pour réutiliser son implémentation ; l’adaptateur d’objet le compose/enveloppe et délègue"
    ],
    "correctIndex": 3,
    "explanation": "Les adaptateurs d’objet (composition) sont généralement préférés car ils fonctionnent avec un seul emplacement héritage-ou-interface et peuvent adapter toute implémentation. Les adaptateurs de classe exposent en outre les internes de l’adapté aux sous-classes.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Pourquoi les fonctions du Decorator peuvent-elles se combiner dans un ordre arbitraire, contrairement à une sous-classe par fonction ?",
    "options": [
      "Chaque enveloppe implémente la même interface : les enveloppes peuvent donc être empilées autour de l’objet central dans toute combinaison",
      "Les Decorators fusionnent automatiquement en une sous-classe combinée unique",
      "L’ordre n’a jamais d’importance : tout empilement est équivalent",
      "Les Decorators copient le code source de l’objet enveloppé"
    ],
    "correctIndex": 0,
    "explanation": "La composition d’enveloppes à interface identique donne des combinaisons exponentielles à partir de quelques enveloppes réutilisables. L’ordre peut compter sémantiquement (cache extérieur à la journalisation diffère de l’inverse), l’empilement est donc un choix délibéré.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Quelle intention distingue l’Adapter du Decorator, bien que tous deux enveloppent un objet ?",
    "options": [
      "L’Adapter ajoute du comportement ; le Decorator convertit des interfaces",
      "L’Adapter convertit une interface incompatible vers celle attendue ; le Decorator conserve la même interface et ajoute des responsabilités",
      "Le Decorator exige l’héritage, l’Adapter l’interdit",
      "Il n’y a aucune différence d’intention"
    ],
    "correctIndex": 1,
    "explanation": "L’Adapter répond à « ceci ne convient pas », le Decorator à « ceci a besoin d’un comportement supplémentaire ». Tous deux délèguent, mais la compatibilité de l’interface enveloppée est le discriminant.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "decorator"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Dans Template Method, qu’est-ce qu’une méthode crochet (hook) ?",
    "options": [
      "Une méthode que chaque sous-classe doit redéfinir",
      "Le point d’entrée public appelé par les clients",
      "Une étape optionnelle avec une implémentation par défaut (souvent vide) que les sous-classes peuvent redéfinir pour personnaliser l’algorithme",
      "Une méthode statique sur la classe de base"
    ],
    "correctIndex": 2,
    "explanation": "Les crochets permettent aux sous-classes de faire varier des parties du squelette sans être forcées d’implémenter chaque étape, contrairement aux opérations primitives qui sont abstraites. La méthode template orchestre elle-même leur ordre.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Structurellement, en quoi Template Method diffère-t-il de Strategy ?",
    "options": [
      "Template Method utilise la composition ; Strategy utilise l’héritage",
      "Strategy fixe l’ordre de l’algorithme dans une classe de base",
      "Template Method exige une interface par étape",
      "Template Method fait varier des étapes dans un algorithme fixe unique via des crochets d’héritage ; Strategy échange un objet algorithme entier à l’exécution via la composition"
    ],
    "correctIndex": 3,
    "explanation": "Template Method est en boîte blanche et fondé sur la hiérarchie ; Strategy est une composition en boîte noire où le contexte délègue l’algorithme variable en bloc à un collaborateur choisi à l’exécution.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "strategy"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Une Facade est souvent confondue avec un remplacement du sous-système. Qu’est-ce vraiment ?",
    "options": [
      "Un point d’entrée de plus haut niveau devant le sous-système ; le sous-système demeure et peut toujours être utilisé directement par ceux qui en ont besoin",
      "Une réécriture complète qui supprime le sous-système",
      "Une interface à méthode unique forcée sur tous les clients",
      "Une enveloppe d’héritage autour de chaque classe du sous-système"
    ],
    "correctIndex": 0,
    "explanation": "La Facade simplifie le chemin courant sans interdire l’usage direct du sous-système. Remplacer le sous-système est une migration, pas ce que fait le patron.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "En quoi la Facade diffère-t-elle d’intention de l’Adapter ?",
    "options": [
      "La Facade convertit des interfaces ; l’Adapter cache de nombreuses classes",
      "La Facade crée une nouvelle interface plus simple sur de nombreuses parties collaborantes ; l’Adapter convertit une interface existante unique vers celle attendue",
      "La Facade exige une classe de base",
      "L’Adapter simplifie toujours de nombreux sous-systèmes en un seul"
    ],
    "correctIndex": 1,
    "explanation": "Une facade est généralement une nouvelle abstraction de votre propre sous-système (conception pour la simplicité), tandis qu’un adaptateur traduit une interface étrangère/incompatible (conception pour la compatibilité).",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "adapter"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Pourquoi « rendre le changement facile, puis faire le changement facile » (Kent Beck) est-il une discipline de refactoring ?",
    "options": [
      "Le refactoring doit être fait par une équipe distincte",
      "Les fonctionnalités doivent être ajoutées avant tout refactoring",
      "D’abord refactorer structurellement (sans changement de comportement) pour que le changement fonctionnel devienne une petite modification locale, au lieu de mélanger les deux",
      "Les changements de comportement sont la définition du refactoring"
    ],
    "correctIndex": 2,
    "explanation": "Séparer le changement structurel du changement comportemental garde chaque étape vérifiable par les tests. Faire les deux à la fois rend les échecs difficiles à attribuer.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Qu’est-ce que la règle de trois dans la culture du refactoring ?",
    "options": [
      "Ne refactorer que les classes à trois méthodes",
      "Chaque idée doit être revue par trois personnes",
      "Une fonction doit avoir au moins trois appelants avant d’être testée",
      "La duplication est tolérée jusqu’à la deuxième occurrence ; à la troisième, extraire une abstraction partagée"
    ],
    "correctIndex": 3,
    "explanation": "Attendre la troisième occurrence similaire évite une abstraction prématurée à partir de similitudes accidentelles (le problème de la mauvaise abstraction). C’est une heuristique, pas une règle dure.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "L’obsession pour les primitives décrit un code qui abuse des primitives brutes au lieu de petits types du domaine. Quel exemple convient le mieux ?",
    "options": [
      "Une valeur Money transmise partout sous forme de paramètres séparés amount:number et currency:string facilement intervertibles",
      "Une classe avec de nombreuses méthodes",
      "Une longue chaîne d’héritage",
      "Une méthode sans tests"
    ],
    "correctIndex": 0,
    "explanation": "Utiliser des primitives nues pour un concept perd les invariants (devise incohérente, ordre interverti) qu’un petit type Money imposerait. L’odeur concerne l’absence de modélisation du domaine, pas la taille.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "La chirurgie au fusil de chasse (un changement force des modifications à de nombreux endroits) est l’image miroir de quelle odeur ?",
    "options": [
      "Longue liste de paramètres",
      "Changement divergent : un module change pour de nombreuses raisons différentes",
      "Code mort",
      "Classe paresseuse"
    ],
    "correctIndex": 1,
    "explanation": "Le changement divergent concentre de nombreuses raisons en un seul endroit ; la chirurgie au fusil de chasse disperse une raison à de nombreux endroits. Tous deux remontent à des responsabilités mal placées.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Quelle odeur est « une classe avec de nombreuses responsabilités sans rapport, qui change donc pour de nombreuses raisons » au niveau du module ?",
    "options": [
      "Envie de fonctionnalité (feature envy)",
      "Chaînes de messages",
      "Changement divergent (faible cohésion au niveau de la classe)",
      "Généralité spéculative"
    ],
    "correctIndex": 2,
    "explanation": "Une classe tirée par de nombreux acteurs/raisons est un changement divergent, la face au niveau de la classe d’une faible cohésion/violation du SRP. L’envie de fonctionnalité concerne l’usage excessif des données d’un autre objet.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Pourquoi une longue chaîne comme a.getB().getC().getD() est-elle une odeur (chaînes de messages / train wreck) ?",
    "options": [
      "Les chaînes sont toujours plus lentes à l’exécution",
      "Les chaînes ne brisent l’encapsulation que de l’objet final",
      "Les chaînes ne peuvent pas être testées",
      "L’appelant dépend de la navigation interne de plusieurs objets, ce qui le couple à leur structure"
    ],
    "correctIndex": 3,
    "explanation": "Chaque maillon rend l’appelant dépendant des internes de l’objet précédent : restructurer un saut quelconque brise le client. Dire-au-lieu-de-demander (tell-don’t-ask) ou une méthode sur le premier objet supprime la chaîne.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Qu’exigent les lettres de FIRST d’une bonne suite de tests unitaires ?",
    "options": [
      "Rapide, Indépendant (isolé/indépendant de l’ordre), Répétable, Auto-validant, Opportun (écrit au fil de l’eau)",
      "Formel, Intégré, Régressif, Statique, Approfondi",
      "Fréquent, Instrumenté, Aléatoire, état partagé, Temporaire",
      "Plat, Immédiat, Distant, Lent, Trivial"
    ],
    "correctIndex": 0,
    "explanation": "FIRST capture les propriétés pratiques qui gardent les tests unitaires utiles : retour rapide, absence de couplage entre tests, résultats déterministes, réussite/échec clair et tests écrits en parallèle du code.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Pourquoi les tests qui mockent chaque collaborateur interne sont-ils souvent eux-mêmes une odeur ?",
    "options": [
      "Les mocks tournent toujours plus lentement que les objets réels",
      "Ils figent les interactions d’implémentation : un refactoring sans danger brise les tests alors que le comportement est inchangé",
      "Les mocks ne peuvent pas s’utiliser avec le DIP",
      "Le mockage supprime le besoin d’assertions"
    ],
    "correctIndex": 1,
    "explanation": "Un sur-mockage teste le câblage plutôt que le comportement observable ; il crée des tests fragiles qui résistent au refactoring. Préférer tester le comportement aux frontières et ne mocker que les vraies externalités.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "anti-patterns"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Quel dispositif TypeScript exprime le mieux « rendre les états invalides non représentables » pour un résultat de paiement ?",
    "options": [
      "Deux champs optionnels pouvant être tous deux définis",
      "Une classe avec un indicateur booléen et les deux champs toujours présents",
      "Une union discriminée où la branche succès porte un reçu et la branche échec une erreur, jamais les deux",
      "Le cast d’une entrée unknown avec `as any`"
    ],
    "correctIndex": 2,
    "explanation": "Les unions discriminées permettent au système de types d’exclure les combinaisons impossibles (reçu plus erreur sans échec). Une classe indicateur-plus-deux-champs autorise des états invalides que le compilateur ne peut pas rejeter.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "En React, quelle répartition applique le mieux le SRP à une page qui charge un utilisateur et affiche un profil ?",
    "options": [
      "Un composant unique qui récupère, formate les dates et rend tout le balisage",
      "Un composant qui ne fait que rendre, avec la récupération dans du CSS global",
      "La division du profil en des dizaines de fichiers par lettre",
      "Un hook/composant de données qui récupère l’utilisateur et un composant de présentation qui ne fait que rendre l’utilisateur fourni"
    ],
    "correctIndex": 3,
    "explanation": "Séparer l’acquisition des données du rendu donne à chaque pièce une raison de changer (forme de l’API vs disposition). Le méga-composant unique change pour l’une ou l’autre raison, violant le SRP.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Dans Clean Architecture, qu’est-ce qu’un « port » et un « adaptateur » sur une frontière ?",
    "options": [
      "Le port est l’interface définie par la couche interne (pilotée/pilotante) ; l’adaptateur l’implémente dans une technologie externe (base de données, web, file)",
      "Un port est une prise TCP ; un adaptateur est une prise électrique",
      "Les ports ne servent qu’au code réseau",
      "Les adaptateurs doivent hériter des entités"
    ],
    "correctIndex": 0,
    "explanation": "Les ports sont des interfaces de frontière détenues par le côté interne ; les adaptateurs sont des implémentations externes. La flèche de dépendance pointe vers l’intérieur parce que le code interne définit les ports et le code externe les implémente (DIP à l’échelle de l’architecture).",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Dans Clean Architecture, où se situent les règles métier d’entreprise (entités) par rapport aux cas d’utilisation applicatifs ?",
    "options": [
      "Les cas d’utilisation sont dans les entités comme méthodes",
      "Les entités détiennent les règles du domaine indépendamment de tout cas d’utilisation ; les cas d’utilisation (règles métier applicatives) orchestrent les entités et en dépendent vers l’intérieur",
      "Les entités dépendent du schéma de base de données",
      "Les deux couches dépendent du framework web"
    ],
    "correctIndex": 1,
    "explanation": "Les entités sont les règles les plus internes et stables ; les cas d’utilisation dépendent des entités mais les entités ne connaissent ni les cas d’utilisation, ni la persistance, ni les frameworks. Cette dépendance strictement vers l’intérieur est la règle centrale de l’architecture.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "ddd"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "```\nclass LibraryBook {\n  borrow(member) {}\n  fineFor(daysLate) {}\n  sendOverdueEmail(member) {}\n  printCatalogueCard() {}\n}\n```\n\nQuel refactoring SRP/cohésion convient le mieux ?",
    "options": [
      "Ajouter une LibraryBookInterface avec les quatre méthodes",
      "Faire étendre LibraryBook par Member",
      "Extraire le prêt, le calcul d’amende, la notification et l’impression de carte dans des collaborateurs distincts et focalisés",
      "Déplacer les quatre méthodes dans des assistants statiques"
    ],
    "correctIndex": 2,
    "explanation": "La classe change pour des règles de prêt, une politique d’amendes, la messagerie et l’impression : la diviser par acteur/préoccupation. Une interface listant tout ou des assistants statiques conservent les mêmes responsabilités mélangées.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "```\nclass TicketPricer {\n  price(kind, base) {\n    if (kind === 'child') return base * 0.5;\n    if (kind === 'senior') return base * 0.7;\n    return base;\n  }\n}\n```\n\nComment ajoute-t-on un tarif « student » sans modifier TicketPricer ?",
    "options": [
      "Ajouter une troisième branche if dans price",
      "Sous-classer TicketPricer par ticket",
      "Changer price en méthode statique",
      "Injecter une stratégie de tarification sélectionnée par kind ; ajouter une implémentation StudentPricing"
    ],
    "correctIndex": 3,
    "explanation": "Modifier price pour chaque tarif est exactement la modification contre laquelle l’OCP met en garde. Une stratégie par type de tarif (sélectionnée par un registre) ajoute les tarifs étudiants comme du nouveau code. Sous-classer le tarifieur modifie encore la construction chez les appelants.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "```\nclass Account {\n  deposit(amount) { this.balance += amount; }\n}\nclass LockedAccount extends Account {\n  deposit(amount) { throw new Error('deposits disabled'); }\n}\nfunction fund(a: Account) { a.deposit(10); }\n```\n\nQue se brise-t-il ?",
    "options": [
      "LSP : fund repose sur le contrat de Account, que LockedAccount refuse d’honorer",
      "SRP : Account a deux responsabilités",
      "ISP : l’interface de Account est trop volumineuse",
      "DIP : fund dépend d’une abstraction"
    ],
    "correctIndex": 0,
    "explanation": "fund accepte tout Account et y dépose, mais LockedAccount lance une erreur pour un appel légal sur la base. C’est un échec de substitution quelle que soit la taille de l’interface ou la direction de la dépendance.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "```\ninterface Vehicle {\n  drive(): void;\n  sail(): void;\n  fly(): void;\n}\nclass Truck implements Vehicle {\n  drive() {}\n  sail() { throw new Error('no'); }\n  fly() { throw new Error('no'); }\n}\n```\n\nQuelle est la correction ISP ?",
    "options": [
      "Rendre Truck abstrait",
      "Diviser en interfaces de rôle Drivable, Sailable et Flyable ; Truck n’implémente que Drivable",
      "Ajouter les méthodes fly et sail à Truck",
      "Renommer Vehicle en Transport"
    ],
    "correctIndex": 1,
    "explanation": "Truck est forcé de simuler des capacités qu’il n’a pas, symptôme de l’interface volumineuse. Les interfaces de rôle permettent à Truck de ne promettre que la conduite. Le rendre abstrait n’aide pas les clients concrets.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "```\nclass ReportMailer {\n  send(text) {\n    const smtp = new SmtpClient('mail.example.com');\n    smtp.post(text);\n  }\n}\n```\n\nQuel changement applique le DIP ?",
    "options": [
      "Créer un nouveau SmtpClient dans chaque test",
      "Faire étendre SmtpClient par ReportMailer",
      "Injecter une abstraction MailTransport ; l’appelant fournit l’implémentation SMTP",
      "Stocker l’hôte uniquement dans une configuration globale"
    ],
    "correctIndex": 2,
    "explanation": "ReportMailer décide actuellement de son transport concret : la politique dépend donc d’un détail. Injecter une abstraction de transport inverse cette dépendance et permet aux tests d’utiliser un faux. Étendre le client lie la politique au détail encore plus étroitement.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "```\nclass Kit {\n  resizeImage(img) {}\n  encryptPassword(p) {}\n  pingServer() {}\n  formatPhone(n) {}\n}\n```\n\nQuel concept est le plus faible ici ?",
    "options": [
      "Couplage : Kit dépend de trop d’interfaces",
      "Polymorphisme : les méthodes ne peuvent pas être redéfinies",
      "Encapsulation : les champs sont privés",
      "Cohésion : les méthodes ne partagent ni objectif, ni données, ni thème — c’est une classe fourre-tout (divergente/faible cohésion)"
    ],
    "correctIndex": 3,
    "explanation": "Des utilitaires sans rapport dans une même classe relèvent de la cohésion fortuite. Aucune interface ni champ n’est en jeu : les diagnostics couplage/polymorphisme/encapsulation ne correspondent pas à l’extrait.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "code-smells"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "```\nclass CheckoutTotal {\n  total(cart) {\n    return cart.items.reduce((s,i)=>s+i.price,0) * TaxRates.current().vat;\n  }\n}\n```\n\nQu’est-ce qui rend ce code difficile à tester unitairement en isolation ?",
    "options": [
      "Il est couplé à un singleton global TaxRates : le taux ne peut donc pas être contrôlé par test",
      "Il utilise reduce au lieu d’une boucle",
      "Il n’a aucune interface",
      "Il renvoie un nombre"
    ],
    "correctIndex": 0,
    "explanation": "Le singleton global fait que chaque test partage secrètement la même source de taux et ne peut substituer un taux connu. Injecter le fournisseur de taux (DIP) découple le calcul pour les tests.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "unit-testing"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "```\ninterface Clock {\n  now(): Date;\n}\nclass Stamp {\n  constructor(private clock: Clock) {}\n  stamp() { return this.clock.now().toISOString(); }\n}\n```\n\nQue donne à Stamp la dépendance à Clock ?",
    "options": [
      "Elle garantit l’utilisation de l’horloge système",
      "Elle dépend d’une abstraction du « temps courant », de sorte que les tests peuvent fournir une horloge fixe",
      "Elle supprime le besoin d’objets Date",
      "Elle fait de Stamp un singleton"
    ],
    "correctIndex": 1,
    "explanation": "Stamp ne nomme jamais une source de temps concrète : le comportement est donc déterministe dans les tests et modifiable en production. Dépendre de l’abstraction est le bénéfice du DIP ; les horloges singleton/globales l’annuleraient.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "```\nclass Thermostat {\n  target = 18;\n  setTarget(t) { if (t < 5 || t > 30) throw new Error('range'); this.target = t; }\n}\nconst th = new Thermostat();\nth.target = 99;\n```\n\nQuel problème d’encapsulation apparaît, et qu’est-ce qui le corrige ?",
    "options": [
      "setTarget est trop court",
      "Thermostat a besoin d’une sous-classe",
      "Le champ public target contourne le contrôle de plage ; le rendre privé et n’exposer que setTarget (plus un getter si besoin)",
      "Le message d’erreur devrait être plus long"
    ],
    "correctIndex": 2,
    "explanation": "L’accès direct au champ contourne l’invariant imposé par setTarget. Privatiser le champ et conserver des accesseurs contrôlés restaure l’encapsulation ; les autres options laissent le contournement ouvert.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "refactoring"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "```\nclass Instrument {\n  play() { return '...'; }\n}\nclass Drum extends Instrument {\n  play() { return 'bang'; }\n}\nfunction concert(i: Instrument) { return i.play(); }\nconcert(new Drum());\n```\n\nQue renvoie concert(new Drum()), et quel concept est-ce ?",
    "options": [
      "'...' — le type statique l’emporte toujours",
      "Une erreur : Drum n’est pas un Instrument",
      "Rien : play est privé",
      "'bang' — la répartition dynamique sélectionne Drum.play via la référence Instrument (polymorphisme)"
    ],
    "correctIndex": 3,
    "explanation": "La classe d’exécution du receveur décide quelle redéfinition tourne : c’est le polymorphisme de sous-type via la répartition dynamique. Le type statique régit ce qui peut être appelé, pas quelle implémentation s’exécute.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "polymorphism"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "```\nclass Brake {\n  stop() { return 'stopped'; }\n}\nclass Bike {\n  constructor(brake) { this.brake = brake; }\n  stop() { return this.brake.stop(); }\n}\nconst bike = new Bike(new Brake());\n```\n\nQuelle relation Bike a-t-il avec Brake ?",
    "options": [
      "Composition (a-un) : Bike délègue à un collaborateur Brake fourni",
      "Héritage (est-un) : Bike est un Brake",
      "Agrégation de singletons sans rapport",
      "Un produit de Factory Method"
    ],
    "correctIndex": 0,
    "explanation": "Bike n’étend pas Brake ; il en détient un et délègue. Cet assemblage a-un à la construction est de la composition, et le frein peut être remplacé par une autre implémentation.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "dependency-injection"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "```\ninterface Greeter { greet(name: string): string; }\nclass FormalGreeter implements Greeter { greet(n) { return `Good day, ${n}`; } }\nclass CasualGreeter implements Greeter { greet(n) { return `Hey ${n}`; } }\nfunction hello(g: Greeter, n: string) { return g.greet(n); }\nhello(new CasualGreeter(), 'Ada');\n```\n\nQue renvoie-t-on ?",
    "options": [
      "'Good day, Ada' — la première implémentation l’emporte",
      "'Hey Ada' — l’abstraction Greeter répartit vers l’implémentation de CasualGreeter",
      "Une erreur de compilation : deux implémentations existent",
      "undefined : greet n’est pas appelé"
    ],
    "correctIndex": 1,
    "explanation": "hello ne dépend que de Greeter : le comportement du CasualGreeter fourni est donc utilisé de façon polymorphe. Il faudrait un aiguillage sur le type concret pour les autres résultats, et il n’y en a aucun ici.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "```\ninterface Hasher {\n  hash(input: string): string;\n}\nclass SessionService {\n  constructor(private hasher: Hasher) {}\n  token(raw: string) { return this.hasher.hash(raw); }\n}\n```\n\nQue fournit principalement l’interface Hasher à SessionService ?",
    "options": [
      "L’algorithme de hachage concret",
      "La garantie que le hachage est cryptographiquement fort",
      "Un contrat de hachage que toute implémentation conforme peut satisfaire, sans que SessionService connaisse l’algorithme",
      "L’héritage d’une classe de base"
    ],
    "correctIndex": 2,
    "explanation": "L’interface fixe la forme « chaîne en entrée, chaîne en sortie » et cache l’algorithme, permettant doubles de test et remplacement. La force et l’héritage ne sont pas promis par l’interface elle-même.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "solid-in-typescript"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "```\nclass Scheduler {\n  constructor(jobStore, notifier) {\n    this.store = jobStore;\n    this.notifier = notifier;\n  }\n}\nconst s = new Scheduler(new MemoryStore(), new ConsoleNotifier());\n```\n\nQuelle technique est montrée ?",
    "options": [
      "La localisation de service depuis un registre global",
      "La création par Factory Method de Scheduler",
      "L’héritage de Scheduler depuis ses collaborateurs",
      "L’injection par constructeur de deux collaborateurs"
    ],
    "correctIndex": 3,
    "explanation": "Les collaborateurs sont fournis par l’appelant à la construction : la forme classique d’injection par constructeur/DIP. Aucune recherche dans un registre, aucune redéfinition factory, aucune classe de base n’est en jeu.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "```\nabstract class DocumentFactory {\n  abstract createDocument(): Document;\n  open() { const d = this.createDocument(); return d.render(); }\n}\nclass PdfFactory extends DocumentFactory {\n  createDocument() { return new PdfDocument(); }\n}\n```\n\nQuel patron est-ce ?",
    "options": [
      "Factory Method : open() est défini en fonction de l’étape abstraite de création que PdfFactory décide",
      "Strategy : l’algorithme est échangé à l’exécution",
      "Adapter : l’interface de PdfDocument est convertie",
      "Facade : Document est caché"
    ],
    "correctIndex": 0,
    "explanation": "Le template du créateur (open) délègue le choix du produit concret à la redéfinition createDocument de la sous-classe — Factory Method. Aucun échange d’algorithme à l’exécution ni conversion d’interface n’est présent.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "inheritance"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "```\ninterface RouteCost { minutes(from: string, to: string): number; }\nclass BusRoute implements RouteCost { minutes() { return 40; } }\nclass MetroRoute implements RouteCost { minutes() { return 12; } }\nclass TripPlanner {\n  constructor(private route: RouteCost) {}\n  eta(a: string, b: string) { return this.route.minutes(a,b); }\n}\n```\n\nQuel patron et quel bénéfice ?",
    "options": [
      "Template Method avec crochets",
      "Strategy : TripPlanner délègue à un RouteCost remplaçable, donc une implémentation tramway peut s’ajouter sans le modifier",
      "Notification Observer",
      "Un objet Dieu (God object)"
    ],
    "correctIndex": 1,
    "explanation": "Le calcul variable vit derrière RouteCost et est injecté : les nouveaux modes sont de nouvelles classes (OCP). Ce n’est pas fondé sur l’héritage (ni crochets ni squelette), et personne n’est notifié ni gonflé.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "```\nclass ScoreBoard {\n  private fans: Array<(s:number)=>void> = [];\n  subscribe(fn) { this.fans.push(fn); }\n  goal() { this.fans.forEach(fn => fn(1)); }\n}\n```\n\nQuel patron découple ScoreBoard de ses fans ?",
    "options": [
      "Héritage : ScoreBoard est sous-classé par fan",
      "Factory Method pour chaque fan",
      "Observer : les fans enregistrent des rappels et sont notifiés sans que ScoreBoard connaisse leurs types concrets",
      "Une liste globale statique de fans"
    ],
    "correctIndex": 2,
    "explanation": "ScoreBoard ne détient que des rappels et les notifie ; il n’importe ni les classes de fans ni n’a besoin de sous-classes par fan. Ce découplage publication/abonnement est l’Observer.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "```\ninterface WeatherView { celsius(): number; }\nclass OldSensor { readFahrenheit() { return 77; } }\nclass SensorAdapter implements WeatherView {\n  constructor(private s: OldSensor) {}\n  celsius() { return (this.s.readFahrenheit() - 32) * 5 / 9; }\n}\n```\n\nQue fait SensorAdapter ?",
    "options": [
      "Décorer OldSensor avec des fonctions Fahrenheit supplémentaires",
      "Remplacer OldSensor définitivement",
      "Créer des instances d’OldSensor via une factory",
      "Adapter l’API incompatible en Fahrenheit d’OldSensor au contrat WeatherView en Celsius"
    ],
    "correctIndex": 3,
    "explanation": "L’adaptateur traduit les unités et les noms de méthodes pour que le client voie celsius() alors qu’OldSensor conserve son ancienne API. Il n’ajoute aucune fonction météo (pas un Decorator) et ne construit rien (pas une Factory).",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "```\nclass Text { render() { return 'base'; } }\nclass ShoutDecorator {\n  constructor(private inner: Text) {}\n  render() { return this.inner.render().toUpperCase(); }\n}\nnew ShoutDecorator(new Text()).render();\n```\n\nQue renvoie-t-on, et quel patron ajoute le comportement ?",
    "options": [
      "'BASE' — Decorator : une enveloppe à même interface autour de Text met en majuscules le résultat délégué",
      "'base' — héritage de Text",
      "Une erreur : Text n’est pas enveloppé",
      "'BASEBASE' — l’enveloppe appelle render deux fois"
    ],
    "correctIndex": 0,
    "explanation": "ShoutDecorator détient un Text, transmet render() et augmente le résultat : la forme de composition du Decorator. Il n’étend pas Text : les explications par héritage ne s’appliquent pas.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "```\nabstract class Soup {\n  cook() { this.boil(); this.season(); return this.serve(); }\n  boil() {}\n  abstract season(): void;\n  serve() { return 'served'; }\n}\nclass MisoSoup extends Soup { season() {} }\n```\n\nQuel patron fixe l’ordre boil-season-serve de cook() tout en laissant MisoSoup fournir season() ?",
    "options": [
      "Strategy : cook est échangé à l’exécution",
      "Template Method : la base définit le squelette (cook) et les sous-classes remplissent les étapes primitives",
      "Factory Method : Soup crée MisoSoup",
      "Observer pour les étapes"
    ],
    "correctIndex": 1,
    "explanation": "cook() est le squelette invariant ; boil/season/serve sont des étapes, season étant abstraite. Ce squelette piloté par l’héritage est Template Method, pas une stratégie remplaçable à l’exécution.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "```\nclass OrderFacade {\n  constructor(private stock, private payments, private courier) {}\n  buy(item) {\n    const ok = this.stock.reserve(item);\n    if (!ok) return 'sold out';\n    const id = this.payments.charge(item.price);\n    this.courier.dispatch(id);\n    return id;\n  }\n}\n```\n\nQue donne OrderFacade aux clients ?",
    "options": [
      "Un accès direct à chaque classe du sous-système",
      "Une sous-classe de Stock",
      "Un point d’entrée buy() simple cachant la coordination stock/paiement/livraison",
      "La conversion de l’interface de Stock vers celle de Payments"
    ],
    "correctIndex": 2,
    "explanation": "Les clients appellent buy() au lieu d’orchestrer eux-mêmes trois sous-systèmes. Cette surface unifiée et plus simple sur une collaboration complexe est la Facade, pas une conversion d’interface ni de l’héritage.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "```\nconst printers = {\n  laser: () => 'laser',\n  inkjet: () => 'inkjet'\n};\nfunction print(kind: string) { return printers[kind](); }\n```\n\nOn ajoute un type d’imprimante à badges. Quel changement est compatible OCP ?",
    "options": [
      "Ajouter une troisième branche sélectionnant printers[kind]",
      "Faire de print une sous-classe",
      "Coder badge en dur dans print",
      "Ajouter une entrée badge au registre printers ; print reste inchangée"
    ],
    "correctIndex": 3,
    "explanation": "Le registre sépare déjà la sélection de la répartition ; ajouter une entrée étend le comportement sans modifier print. Ajouter des branches dans print réintroduit la modification que l’OCP évite.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "ocp"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "```\nclass ReportTools {\n  totalSales(rows) {}\n  drawPie(data) {}\n  mailBoss(text) {}\n  backupDb() {}\n}\n```\n\nQuelle odeur relie ces méthodes ?",
    "options": [
      "Faible cohésion / changement divergent : des tâches vente, graphique, courrier et sauvegarde sans rapport partagent une classe",
      "Envie de fonctionnalité envers la base de données",
      "Code mort",
      "Longue liste de paramètres"
    ],
    "correctIndex": 0,
    "explanation": "Quatre tâches sans rapport dans une classe sont l’odeur fourre-tout/changement divergent. Aucun objet étranger unique n’est envié et aucun paramètre n’est en jeu : les autres odeurs ne conviennent pas.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "```\nclass Greeter {\n  constructor(private clock: { now(): number }) {}\n  greeting() { return this.clock.now() < 12 ? 'morning' : 'afternoon'; }\n}\nconst g = new Greeter({ now: () => 9 });\ng.greeting();\n```\n\nQue montre cette configuration, et que renvoie-t-on ?",
    "options": [
      "'afternoon' — l’horloge réelle est toujours utilisée",
      "'morning' — l’horloge fixe injectée rend la branche dépendante du temps testable de façon déterministe",
      "Une erreur : Greeter a besoin d’une vraie classe Clock",
      "greeting dépend du fuseau horaire système"
    ],
    "correctIndex": 1,
    "explanation": "L’horloge factice (now() => 9) est injectée : la branche du matin s’exerce sans attendre ni mocker les internes. Cette substitution déterministe est ce que l’injection de dépendances achète pour les tests unitaires.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "```\ninterface DiscountPolicy { rate(): number; }\nclass Checkout {\n  constructor(private policy: DiscountPolicy) {}\n  total(n: number) { return n * (1 - this.policy.rate()); }\n}\n```\n\nQuelle pratique SOLID-en-TypeScript est exemplifiée ?",
    "options": [
      "Utiliser `any` pour contourner les types",
      "Étendre Checkout depuis DiscountPolicy",
      "Dépendre d’une interface structurelle (DiscountPolicy) plutôt que d’une classe de remise concrète — DIP au niveau des types",
      "Rendre rate() privée"
    ],
    "correctIndex": 2,
    "explanation": "Checkout ne nomme que la forme DiscountPolicy ; tout objet avec rate() convient (typage structurel), les implémentations peuvent donc être échangées ou factices. L’héritage ou `any` n’exprimeraient pas cette frontière.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "```\nfunction Avatar({ src }) { return <img src={src} alt=\"\" />; }\nfunction ProfileCard(props) { return <section><Avatar src={props.avatar} />{props.children}</section>; }\n```\n\nQuelle pratique React ProfileCard montre-t-il ?",
    "options": [
      "L’héritage de classe depuis Avatar",
      "La récupération de données dans Avatar",
      "Un rendu conditionnel spaghetti",
      "La composition : ProfileCard compose Avatar et les children fournis par l’appelant au lieu d’hériter d’un composant de base"
    ],
    "correctIndex": 3,
    "explanation": "ProfileCard assemble une pièce de présentation plus petite et des children arbitraires, l’idiome de composition de React. Aucun cycle de vie/récupération ni héritage de composant n’est utilisé.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "```\ninterface UserStore { save(u): void; }\nclass RegisterUser {\n  constructor(private store: UserStore) {}\n  execute(u) { this.store.save(u); }\n}\nclass PgUserStore implements UserStore { save(u) {} }\n```\n\nQuelle direction de dépendance Clean Architecture est montrée ?",
    "options": [
      "Le cas d’utilisation dépend du port UserStore qu’il définit ; PgUserStore (adaptateur externe) l’implémente — les flèches pointent vers l’intérieur",
      "Le cas d’utilisation dépend directement de PostgreSQL",
      "L’entité implémente PgUserStore",
      "RegisterUser hérite de UserStore"
    ],
    "correctIndex": 0,
    "explanation": "RegisterUser ne connaît que le port ; le magasin concret est un adaptateur externe qui l’implémente. C’est le DIP/la Clean Architecture orientant les dépendances vers le cas d’utilisation interne.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "```\nclass Money {\n  constructor(private cents: number, private currency: string) {}\n  add(other: Money) {\n    if (other.currency !== this.currency) throw new Error('currency');\n    return new Money(this.cents + other.cents, this.currency);\n  }\n}\n```\n\nQuelles idées DDD/SOLID apparaissent ?",
    "options": [
      "Money est une entité à identité mutable",
      "Money est un objet-valeur : immuable, égalité par valeur, et il impose son propre invariant (addition à devise égale)",
      "Money viole l’encapsulation en étant immuable",
      "Money a besoin d’un dépôt de base de données pour additionner"
    ],
    "correctIndex": 1,
    "explanation": "Les objets-valeurs sont définis par leurs attributs, immuables, et ici auto-protecteurs via le contrôle de devise. Il n’y a ni identité, ni mutation, ni persistance dans l’extrait.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "```\nclass FakeMailer { sent = []; send(m) { this.sent.push(m); } }\nclass Welcome {\n  constructor(private mailer: { send(m): void }) {}\n  run(email) { this.mailer.send(email); }\n}\nconst fake = new FakeMailer();\nnew Welcome(fake).run('a@b.c');\nfake.sent.length;\n```\n\nQue vaut fake.sent.length, et pourquoi cela fonctionne-t-il ?",
    "options": [
      "0 — les faux ne peuvent pas être injectés",
      "Une erreur : FakeMailer n’est pas une sous-classe",
      "1 — Welcome dépend d’une abstraction send(), donc un faux peut tenir lieu du vrai mailer dans les tests",
      "Cela dépend d’un vrai serveur SMTP"
    ],
    "correctIndex": 2,
    "explanation": "Le constructeur de Welcome ne demande qu’un objet en forme de send : FakeMailer le satisfait donc structurellement et enregistre l’appel. La sous-classe est inutile dans le système structurel de TypeScript.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dip"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "```\nclass MegaApp {\n  router() {}\n  orm() {}\n  renderer() {}\n  scheduler() {}\n  mailer() {}\n  auth() {}\n  run() { /* calls everything */ }\n}\n```\n\nQuel anti-patron est le plus proche ?",
    "options": [
      "Facade : un point d’entrée simple sur un sous-système",
      "Strategy : des algorithmes interchangeables",
      "Un squelette Template Method",
      "Objet Dieu (God object) : une classe gonflée unique qui connaît et fait presque tout, résistant au changement et au test"
    ],
    "correctIndex": 3,
    "explanation": "MegaApp centralise des sous-systèmes sans rapport dans une classe — l’objet Dieu. Une facade est volontairement mince, les stratégies sont interchangeables, et il n’y a ici aucun squelette d’étapes fixe.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "```\nclass InvoiceFinalizer {\n  constructor() { this.db = new InvoiceDb(); this.pdf = new PdfWriter(); }\n  finish(inv) { this.db.save(inv); this.pdf.write(inv); }\n}\n```\n\nQuelles deux améliorations s’appliquent ?",
    "options": [
      "Séparer la persistance du rendu PDF (SRP) et injecter les deux collaborateurs (DIP)",
      "Ajouter un commutateur sur le type de facture",
      "Rendre finish() statique",
      "Fusionner db et pdf en une seule classe"
    ],
    "correctIndex": 0,
    "explanation": "Finalizer persiste et rend à la fois (deux raisons de changer) et construit lui-même les deux détails. Extraire les collaborateurs et les injecter traite SRP et DIP ensemble.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "dependency-injection"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "```\nclass Fare {\n  fare(zone) {\n    if (zone === 1) return 2;\n    if (zone === 2) return 3;\n    return 5;\n  }\n}\n```\n\nUn tarif de zone 3 doit être ajouté. Quel refactoring OCP évite de modifier Fare la prochaine fois ?",
    "options": [
      "Ajouter un else-if pour la zone 3",
      "Remplacer les branches par des stratégies de tarification par zone injectées et indexées par zone",
      "Sous-classer Fare pour chaque trajet",
      "Faire lire fare() une table globale"
    ],
    "correctIndex": 1,
    "explanation": "Une nouvelle zone aujourd’hui signifie modifier fare() ; des stratégies/entrées de registre ajoutent les zones comme du nouveau code. Une table globale modifie encore le propriétaire de Fare, et la sous-classe pousse les modifications aux sites de construction.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "```\nclass Stack {\n  push(x) { this.items.push(x); }\n  pop() { return this.items.pop(); }\n}\nclass CappedStack extends Stack {\n  push(x) { if (this.items.length >= 3) throw new Error('full'); super.push(x); }\n}\n```\n\nUn client pousse quatre éléments via une référence Stack. Quel est le verdict LSP ?",
    "options": [
      "Aucun problème : les sous-classes peuvent toujours ajouter des limites",
      "Uniquement un problème de SRP",
      "Risque de violation : CappedStack renforce la précondition de push (il peut désormais rejeter), brisant le contrat de Stack",
      "Problème seulement si pop est redéfini"
    ],
    "correctIndex": 2,
    "explanation": "Stack.push de base promet d’accepter ; CappedStack peut lancer une erreur pour un appel autrefois légal, donc les clients qui le substituent échouent. Ce renforcement de précondition est la brèche LSP classique ; la composition éviterait de prétendre qu’il est un Stack.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "composition"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "```\ninterface Editor {\n  open(): void;\n  rename(): void;\n  publish(): void;\n}\nclass DraftViewer implements Editor {\n  open() {}\n  rename() { throw new Error('read only'); }\n  publish() { throw new Error('pending'); }\n}\n```\n\nQuel refactoring ISP convient à DraftViewer ?",
    "options": [
      "Rendre Editor abstrait",
      "Ajouter des bouchons rename/publish à DraftViewer",
      "Fusionner Editor en une seule classe",
      "Donner aux spectateurs une interface Viewer étroite avec seulement open() ; les éditeurs ont la leur"
    ],
    "correctIndex": 3,
    "explanation": "DraftViewer est forcé de simuler rename/publish — preuve d’interface volumineuse. Une interface de rôle spectateur ne contenant que open() supprime les bouchons forcés.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "```\ninterface Page { render(): string; }\nclass TextPage implements Page { render() { return 'text'; } }\nfunction makePage(kind: string): Page {\n  if (kind === 'text') return new TextPage();\n  throw new Error('unknown');\n}\n```\n\nEn quoi makePage diffère-t-il des cartes Factory Method vues plus tôt ?",
    "options": [
      "C’est une simple fonction factory centralisant le choix dans un commutateur unique ; les clients évitent toujours de nommer TextPage, mais ajouter des types modifie makePage",
      "C’est la Factory Method GoF avec création par sous-classe",
      "C’est une Strategy parce que Page est une interface",
      "C’est un Adapter"
    ],
    "correctIndex": 0,
    "explanation": "makePage cache la classe concrète aux appelants mais le commutateur est le seul endroit à modifier par type. La Factory Method GoF diffère ce choix aux sous-classes ; la stratégie concerne des algorithmes remplaçables à l’exécution.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "strategy"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "```\nclass Thermostat {\n  private listeners: Array<(t:number)=>void> = [];\n  onChange(fn) { this.listeners.push(fn); }\n  setTemp(t: number) { this.listeners.forEach(fn => fn(t)); }\n}\n```\n\nQu’est-ce qui découple Thermostat de ses afficheurs ?",
    "options": [
      "L’héritage par type d’afficheur",
      "Des rappels de style Observer : les afficheurs enregistrent des fonctions ; Thermostat ne connaît que la forme du rappel",
      "Un registre global d’afficheurs",
      "Des importations directes des classes d’afficheurs"
    ],
    "correctIndex": 1,
    "explanation": "Thermostat ne dépend que d’un type de fonction, pas d’une classe d’afficheur : de nouveaux afficheurs s’abonnent sans le modifier. Ce découplage de notification un-à-plusieurs est l’Observer.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "abstraction"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "```\ninterface Speaker { speak(): string; }\nclass LegacyBox { utter() { return 'beep'; } }\nclass BoxSpeaker implements Speaker {\n  constructor(private box: LegacyBox) {}\n  speak() { return this.box.utter(); }\n}\nfunction announce(s: Speaker) { return s.speak(); }\nannounce(new BoxSpeaker(new LegacyBox()));\n```\n\nQue renvoie-t-on ?",
    "options": [
      "Une erreur : LegacyBox n’implémente pas Speaker",
      "'speak' — le nom de la méthode est renvoyé",
      "'beep' — l’adaptateur traduit utter() en speak() pour que le client Speaker fonctionne de façon polymorphe",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "BoxSpeaker adapte LegacyBox à Speaker ; announce ne voit que Speaker. Sans l’adaptateur, le client ne pourrait pas traiter LegacyBox de façon polymorphe, ce qui est précisément le rôle du patron.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "polymorphism"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "```\ninterface Sink { write(text: string): void; }\nclass LogSink implements Sink { write(t) {} }\nclass PrefixSink implements Sink {\n  constructor(private inner: Sink, private prefix: string) {}\n  write(t) { this.inner.write(this.prefix + t); }\n}\n```\n\nPourquoi PrefixSink est-il un Decorator plutôt qu’un Adapter ?",
    "options": [
      "Il convertit Sink vers une nouvelle interface",
      "Il hérite de LogSink",
      "Il crée des instances de Sink",
      "Il implémente la même interface Sink qu’il enveloppe et ajoute un comportement de préfixage ; aucune interface incompatible n’est convertie"
    ],
    "correctIndex": 3,
    "explanation": "PrefixSink est transparent pour les clients Sink tout en augmentant le message — intention Decorator. Un adaptateur traduirait plutôt une API différente et incompatible vers Sink.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "interfaces"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "```\nabstract class DataSync {\n  sync() { const rows = this.fetch(); this.store(rows); }\n  abstract fetch(): string[];\n  store(rows: string[]) {}\n}\nclass ApiSync extends DataSync { fetch() { return ['x']; } }\nnew ApiSync().sync();\n```\n\nQuel patron garantit que fetch() s’exécute avant store() dans chaque sous-classe ?",
    "options": [
      "Template Method : sync() est le squelette fixe appelant l’étape fetch fournie par la sous-classe",
      "Factory Method : sync crée ApiSync",
      "Strategy : fetch est injecté",
      "Facade : DataSync cache ApiSync"
    ],
    "correctIndex": 0,
    "explanation": "sync() fixe la séquence et délègue l’étape variable à la redéfinition de la sous-classe — Template Method. Il n’y a ni objet algorithme injecté ni méthode de création décidant d’un produit.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "polymorphism"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "```\nclass Shop {\n  constructor(private cart, private payments, private mailer) {}\n  checkout() {\n    const total = this.cart.total();\n    const id = this.payments.charge(total);\n    this.mailer.sendReceipt(id);\n    return id;\n  }\n}\n```\n\nQue fournit Shop, en termes de refactoring ?",
    "options": [
      "Un objet Dieu qui devrait absorber les sous-systèmes",
      "Un point d’entrée facade/révélateur d’intention pour que les appelants n’aient pas à orchestrer eux-mêmes panier, paiements et mailer",
      "Un adaptateur convertissant cart vers payments",
      "Un utilitaire statique"
    ],
    "correctIndex": 1,
    "explanation": "Shop est une facade de coordination mince : elle cache une collaboration en trois étapes derrière checkout(). Elle n’avale pas les sous-systèmes (objet Dieu) ni ne traduit des interfaces (adaptateur).",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "refactoring"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "```\nfunction totalWithTax(items, taxRate) {\n  let s = 0;\n  for (const i of items) s += i.price;\n  return s * (1 + taxRate);\n}\n```\n\nExtraire la sommation dans sumPrices(items) est un refactoring. Pourquoi est-ce sûr ?",
    "options": [
      "Cela ajoute une nouvelle fonctionnalité fiscale",
      "Cela change le type de retour",
      "Le comportement externe reste identique (mêmes entrées, mêmes sorties) tandis que la structure s’améliore — les tests peuvent confirmer qu’aucun comportement n’a changé",
      "Cela supprime le besoin de tests"
    ],
    "correctIndex": 2,
    "explanation": "Par définition, le refactoring préserve le comportement observable ; extraire un assistant à sémantique identique est sûr précisément parce que les résultats ne changent pas, ce que les tests existants vérifient.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "```\nclass OrderProcessor {\n  run(o) {\n    validate(o);\n    discountFor(o);\n    save(o);\n    email(o);\n    audit(o);\n  }\n}\n```\n\nQuelle odeur est la plus probable si run() continue de grossir en étapes pour chaque nouvelle exigence ?",
    "options": [
      "Code mort",
      "Obsessions pour les primitives",
      "Classe paresseuse",
      "Méthode longue / changement divergent : une méthode accumule des étapes et des raisons de changer sans rapport"
    ],
    "correctIndex": 3,
    "explanation": "Un run() qui gagne des étapes de validation, remise, persistance, courrier et audit est l’odeur méthode croissante/changement divergent. Extraire des étapes/politiques nommées est le refactoring habituel.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "```\nclass Slugger {\n  slug(text: string) { return text.trim().toLowerCase().replace(/\\s+/g, '-'); }\n}\n```\n\nQuel test unitaire convient le mieux ?",
    "options": [
      "Affirmer slugger.slug('  Hello World ') === 'hello-world' — une fonction pure vérifiée en isolation avec entrée/sortie connues",
      "Démarrer le serveur web et demander /slug",
      "Mocker chaque collaborateur de Slugger",
      "Ne mesurer que la couverture"
    ],
    "correctIndex": 0,
    "explanation": "Slugger est pur et sans dépendance : une assertion directe entrée/sortie est le test unitaire rapide et isolé idéal. Les tests serveur sont des tests d’intégration et il n’y a aucun collaborateur à mocker.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "```\ntype Handler = { kind: 'email'; to: string } | { kind: 'sms'; to: string };\nfunction send(h: Handler) {\n  if (h.kind === 'email') return h.to;\n  return h.to;\n}\n```\n\nQue donne l’union discriminée à send() ?",
    "options": [
      "Un polymorphisme fondé sur l’héritage",
      "Un traitement exhaustif et sûr en types par kind (répartition compatible OCP) sans casts ni indicateurs pouvant diverger",
      "L’application d’une interface à l’exécution",
      "La validation automatique de `to`"
    ],
    "correctIndex": 1,
    "explanation": "L’étiquette kind restreint h dans chaque branche : ajouter un kind apparaît donc comme un problème d’exhaustivité à la compilation plutôt qu’un passage silencieux à l’exécution. Aucune hiérarchie de classes n’est nécessaire.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\nclass ProductTile extends React.Component {\n  componentDidMount() { fetch('/price').then(r => r.json()).then(p => this.setState({p})); }\n  render() { return <div>{this.state.p}</div>; }\n}\n```\n\nQuelle division SRP améliore ProductTile ?",
    "options": [
      "Ajouter davantage de champs d’état à ProductTile",
      "Faire étendre un composant BaseTile par ProductTile",
      "Déplacer la récupération dans un hook/conteneur de données et laisser ProductTile rendre une prop prix",
      "Inliner la récupération dans render()"
    ],
    "correctIndex": 2,
    "explanation": "La récupération (raisons de forme d’API) et le rendu (raisons de disposition) sont deux responsabilités dans un composant. Extraire la récupération vers un hook/conteneur fait de la tuile un composant de présentation pur.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "```\nclass Order {\n  private lines: Line[] = [];\n  addLine(line: Line) { this.lines.push(line); }\n  total() { return this.lines.reduce((s,l)=>s+l.amount,0); }\n}\n```\n\nQuel concept DDD Order avec des lignes privées représente-t-il le mieux ?",
    "options": [
      "Un dépôt qui charge des commandes",
      "Un DTO à champs publics modifiables",
      "Une facade sur la base de données",
      "Un agrégat/entité protégeant ses invariants : les lignes ne changent que via addLine, et total dérive d’un état encapsulé"
    ],
    "correctIndex": 3,
    "explanation": "Order garde sa collection interne derrière des méthodes de comportement, le patron racine d’agrégat. Il ne persiste rien et n’expose aucun champ brut, contrairement à un dépôt ou un DTO.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "ddd"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "```\nclass Service {\n  run() { return new MySqlRepo().all(); }\n}\n```\n\nQuelle combinaison inverse la dépendance concrète tout en gardant la création hors de Service ?",
    "options": [
      "Dépendre d’une abstraction Repo injectée dans Service ; laisser une factory/racine de composition construire MySqlRepo à l’extérieur",
      "Service étend MySqlRepo",
      "Service appelle un MySqlRepo.create() statique",
      "Ajouter une variable repo globale"
    ],
    "correctIndex": 0,
    "explanation": "Injecter l’abstraction satisfait le DIP ; une racine de composition/factory hors Service choisit le dépôt concret. Étendre ou créer statiquement la classe concrète garde la politique liée au détail.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "factory-method"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "```\nclass Cache {\n  #map = new Map();\n  get(k: string) { return this.#map.get(k); }\n  set(k: string, v: string) { this.#map.set(k, v); }\n}\n```\n\nPourquoi #map est-il préférable à un champ map public ?",
    "options": [
      "Les champs privés sont plus rapides",
      "L’état privé force l’accès via get/set : la représentation peut donc changer sans briser les clients (encapsulation)",
      "Les champs publics ne peuvent pas contenir de chaînes",
      "Les champs # font de Cache un Decorator"
    ],
    "correctIndex": 1,
    "explanation": "Le champ #private cache la représentation ; les clients dépendent du comportement, pas des internes Map. C’est de l’encapsulation, sans rapport avec la décoration ni les types de champs.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "decorator"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "```\nclass AccountTools {\n  openAccount() {}\n  closeAccount() {}\n  freezeAccount() {}\n}\n```\n\nPar rapport à une classe Utils fourre-tout, qu’est-ce qui s’est amélioré ici ?",
    "options": [
      "Le couplage à la base de données a augmenté",
      "Le polymorphisme a été supprimé",
      "Le foyer cohésion/SRP : chaque méthode sert l’unique objectif du cycle de vie du compte, donnant une raison de changer",
      "L’encapsulation a été brisée"
    ],
    "correctIndex": 2,
    "explanation": "Les trois méthodes appartiennent à la gestion du cycle de vie du compte : la classe a donc un acteur et une raison de changer cohérents. C’est la cohésion visée par le SRP, même si la classe est petite.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "```\nclass TextFormatter {\n  constructor(private style: (s: string) => string) {}\n  format(s: string) { return this.style(s); }\n}\nconst upper = new TextFormatter(s => s.toUpperCase());\nupper.format('abc');\n```\n\nQue renvoie-t-on, et qu’est-ce que cela démontre ?",
    "options": [
      "'abc' — le style injecté est ignoré",
      "Une erreur : les fonctions ne peuvent pas être collaboratrices",
      "'ABCABC' — le style s’exécute deux fois",
      "'ABC' — le comportement est composé à partir d’une fonction injectée (composition de type stratégie), et non hérité"
    ],
    "correctIndex": 3,
    "explanation": "format délègue à la fonction de style fournie : la composition (et la stratégie injectée) décide donc du résultat. Aucun héritage ni double application n’est en jeu.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "strategy"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Le SRP peut s’appliquer à l’échelle d’un paquet/module comme à celle d’une classe. Quel est le symptôme à l’échelle du module de sa violation ?",
    "options": [
      "Le module change pour des raisons d’acteurs sans rapport : les publications et la réutilisation couplent donc ensemble des consommateurs sans rapport",
      "Le module a plus de dix fichiers",
      "Le module utilise une interface",
      "Le module est écrit en TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "À l’échelle du module, la violation du SRP signifie que des consommateurs sans rapport sont forcés de publier et reconstruire ensemble lorsqu’une politique d’un acteur change, même si chaque classe semble focalisée.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Évaluer la fermeture OCP d’un module revient à demander quoi, dans les termes de Bertrand Meyer ?",
    "options": [
      "Si le module n’a aucun conditionnel",
      "Si les clients et tests existants passent inchangés lorsqu’une nouvelle variante s’ajoute derrière l’abstraction",
      "Si chaque méthode est virtuelle",
      "Si le module interdit toute modification pour toujours"
    ],
    "correctIndex": 1,
    "explanation": "Le test de Meyer est opérationnel : ajouter une variante derrière l’abstraction et vérifier que les clients/tests existants passent sans modification. La fermeture concerne l’impact du changement, pas l’absence de conditionnels.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "refactoring"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Le sous-typage comportemental (conception par contrat de Meyer) rend le LSP précis en contraignant quelles parties du contrat un sous-type peut changer. Quel ensemble est correct ?",
    "options": [
      "Il peut renforcer les préconditions et affaiblir les postconditions",
      "Il peut changer les deux librement s’il les documente",
      "Il peut affaiblir les préconditions et renforcer les postconditions, jamais l’inverse",
      "Il doit conserver exactement le même code"
    ],
    "correctIndex": 2,
    "explanation": "Conception par contrat : les sous-types peuvent accepter davantage (affaiblir les préconditions) et promettre au moins autant (renforcer les postconditions). L’inverse brise les appelants qui reposaient sur le contrat de base.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Les implémenteurs forcés d’écrire des méthodes bouchons vides ou de lancer « non implémenté » pour des parties d’une interface signalent quoi ?",
    "options": [
      "Une interface saine pleinement implémentée",
      "Que les interfaces devraient être supprimées",
      "Que la classe a besoin d’une sous-classe",
      "Une interface volumineuse : l’ISP est violé car certains implémenteurs sont forcés de promettre des opérations qu’ils ne peuvent pas accomplir"
    ],
    "correctIndex": 3,
    "explanation": "Les bouchons vides/qui lancent sont le symptôme visible qu’une interface promet plus que ce que certains implémenteurs peuvent livrer, ce qui est précisément le problème d’interface volumineuse de l’ISP.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "En quoi le DIP et l’injection de dépendances diffèrent-ils en portée ?",
    "options": [
      "Le DIP est le principe (dépendre d’abstractions, inverser vers la politique) ; l’injection de dépendances est une technique pour fournir ces abstractions à l’exécution",
      "Ce sont des synonymes exacts sans différence",
      "L’injection de dépendances est le principe ; le DIP est un produit conteneur",
      "Le DIP ne concerne que les constructeurs"
    ],
    "correctIndex": 0,
    "explanation": "Le DIP est le principe directeur (la politique dépend d’abstractions) ; l’injection de dépendances est un mécanisme pour remettre les implémentations à un composant afin que ce principe tienne à l’exécution.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "En classant les types de cohésion du plus fort au plus faible, quel ordonnancement est standard (Yourdon/Constantine) ?",
    "options": [
      "Fortuite > logique > temporelle > fonctionnelle",
      "Fonctionnelle > séquentielle > communicationnelle > procédurale > temporelle > logique > fortuite",
      "Tous les types se classent à égalité",
      "Temporelle > fonctionnelle > fortuite"
    ],
    "correctIndex": 1,
    "explanation": "Le classement Yourdon/Constantine va de la fonctionnelle (tous les éléments servent une tâche) à la fortuite (aucune relation). Les regroupements temporel/logique se situent dans la tranche moyenne-basse.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Un paquet à fort couplage efférent et faible couplage afférent est décrit comme instable. Pourquoi est-ce une information utile ?",
    "options": [
      "Il se compilera toujours plus vite",
      "Il doit être supprimé",
      "Il dépend de nombreux autres mais peu dépendent de lui : il peut donc changer relativement librement ; l’inverse (stable) devrait changer rarement",
      "Il a trop de tests"
    ],
    "correctIndex": 2,
    "explanation": "Fort efférent/faible afférent signifie instable : attendu de changer souvent et sans risque de changer car peu en dépendent. Les paquets stables (fort afférent) devraient être modifiés avec réticence.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "clean-architecture"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Qu’est-ce qu’une « abstraction qui fuit » en pratique, au-delà d’une API exposant une chaîne SQL ?",
    "options": [
      "Une abstraction à petite interface",
      "Une abstraction implémentée par une sous-classe",
      "Une abstraction documentée",
      "Une abstraction dont le détail caché s’impose toujours aux utilisateurs (par exemple les surprises du chargement paresseux d’un ORM brisant hors session)"
    ],
    "correctIndex": 3,
    "explanation": "Une abstraction qui fuit expose son mécanisme caché aux utilisateurs (sessions ORM, dialecte SQL) : les clients dépendent donc du détail et il devient difficile de le changer.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Renvoyer une référence directe vers une collection interne modifiable depuis un getter mine l’encapsulation de quelle façon ?",
    "options": [
      "Les appelants peuvent muter l’état de l’objet en contournant ses invariants : l’objet ne contrôle donc plus sa propre cohérence",
      "Les getters sont toujours une odeur",
      "Les collections devraient toujours être publiques",
      "Cela brise le polymorphisme"
    ],
    "correctIndex": 0,
    "explanation": "Remettre la collection interne permet aux appelants de muter l’état au-delà des méthodes de l’objet, brisant les invariants que la classe existe pour protéger.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "TypeScript utilise un typage structurel plutôt que des hiérarchies nominales de classes. Qu’est-ce que cela implique pour les conceptions fondées sur l’héritage portées depuis Java ?",
    "options": [
      "Chaque classe doit avoir une classe de base",
      "Des types sans rapport à forme identique sont déjà compatibles : le comportement/le contrat (LSP) doit donc être conçu, et non présumé d’un ancêtre commun",
      "Le typage structurel rend les interfaces inutiles",
      "L’héritage est imposé à l’exécution"
    ],
    "correctIndex": 1,
    "explanation": "Avec le typage structurel, il n’y a aucun ancêtre nominal garantissant le comportement ; deux types à forme concordante sont compatibles : la discipline contractuelle de type LSP doit donc être conçue explicitement.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "solid-in-typescript"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "La « réutilisation en boîte noire » par composition a un avantage spécifique sur la réutilisation en boîte blanche par héritage. Lequel ?",
    "options": [
      "Le code réutilisé tourne plus vite",
      "Le réutilisateur doit connaître les champs privés",
      "Les internes du composant réutilisé peuvent changer sans briser le réutilisateur, qui ne dépend que de son interface publique",
      "Aucune interface n’est nécessaire"
    ],
    "correctIndex": 2,
    "explanation": "La réutilisation en boîte noire (composition) ne dépend que de l’interface publique : les changements internes du collaborateur ne brisent donc pas le réutilisateur — contrairement à l’héritage en boîte blanche, qui expose les internes de la base.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "En quoi le polymorphisme statique (à la compilation) diffère-t-il du polymorphisme dynamique ?",
    "options": [
      "Le polymorphisme statique utilise l’héritage ; le dynamique utilise les génériques",
      "C’est le même mécanisme",
      "Le polymorphisme statique ne sert qu’aux primitives",
      "Statique : génériques/surcharge résolvent l’implémentation à la compilation ; dynamique : le type du receveur à l’exécution sélectionne la redéfinition"
    ],
    "correctIndex": 3,
    "explanation": "Les génériques/la surcharge sont résolus par le compilateur (statique), tandis que la répartition virtuelle sélectionne la redéfinition depuis le type du receveur à l’exécution (dynamique).",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "« Programmer vers une interface » est parfois mal lu comme « créer une interface pour chaque classe ». Quelle est la bonne lecture ?",
    "options": [
      "Dépendre du contrat dont vous avez besoin (souvent défini par le consommateur), pas d’une classe d’implémentation concrète",
      "Chaque classe doit déclarer immédiatement une interface",
      "Les interfaces devraient refléter chaque classe une à une",
      "Les classes concrètes devraient être cachées aux tests"
    ],
    "correctIndex": 0,
    "explanation": "Le conseil GoF signifie : dépendre des capacités/contrats nécessaires, idéalement définis par le consommateur, et non que chaque classe a besoin d’une interface miroir.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "dip"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "L’inversion de contrôle est plus large que l’injection de dépendances. Que couvre encore l’IoC ?",
    "options": [
      "Uniquement les paramètres de constructeur",
      "Qui décide du flux d’exécution (le framework appelant votre code, les rappels, les gabarits), et pas seulement qui construit les dépendances",
      "Uniquement l’injection par setter",
      "Uniquement les portées singleton"
    ],
    "correctIndex": 1,
    "explanation": "L’IoC couvre généralement l’inversion du flux de contrôle (frameworks appelant vos crochets, rappels pilotant l’exécution) ; l’injection de dépendances est la pratique spécifique consistant à fournir des dépendances construites.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Factory Method et Template Method collaborent souvent dans une même conception. Comment ?",
    "options": [
      "Ce sont des noms interchangeables",
      "La Factory Method remplace le squelette template",
      "La méthode template d’un créateur définit un squelette d’algorithme qui appelle la méthode factory, dont la redéfinition de sous-classe décide du produit",
      "Template Method crée des produits"
    ],
    "correctIndex": 2,
    "explanation": "La méthode template d’un créateur fixe le squelette de l’algorithme et invoque la méthode factory ; la redéfinition de cette méthode par la sous-classe choisit le produit concret.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "template-method"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Une stratégie de tarification dépendant de la date du jour est difficile à tester de façon déterministe. Quel remède SOLID convient ?",
    "options": [
      "Tester seulement à la bonne date",
      "Faire de la stratégie un singleton",
      "Lire la date depuis un global",
      "Injecter une abstraction d’horloge dans la stratégie (DIP), pour que les tests fournissent une date fixe"
    ],
    "correctIndex": 3,
    "explanation": "Injecter l’horloge supprime la dépendance environnementale cachée, une application DIP/DI dans la stratégie : la branche dépendante de la date devient donc déterministe dans les tests.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "unit-testing"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "En quoi un agrégateur d’événements diffère-t-il principalement d’une simple liste sujet-observateur ?",
    "options": [
      "Un médiateur central découple éditeurs et abonnés qui ne se connaissent ni entre eux ni un sujet spécifique",
      "C’est identique à l’héritage",
      "Les éditeurs appellent directement les abonnés",
      "Les abonnés interrogent par minuterie"
    ],
    "correctIndex": 0,
    "explanation": "Un médiateur (agrégateur d’événements) signifie que éditeurs/abonnés n’ont pas besoin de se connaître ni de connaître un sujet concret, relâchant le couplage au-delà d’une simple liste de sujets.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Adapter un SDK fournisseur est l’usage classique de l’Adapter. Pourquoi ne pas simplement réécrire les appels au SDK dans tout le code ?",
    "options": [
      "Les adaptateurs rendent les appels fournisseur plus rapides",
      "Un adaptateur anti-corruption isole les particularités du fournisseur (unités, erreurs, nommage) à une frontière unique, protégeant le code du domaine",
      "La réécriture est interdite par le système de types",
      "Les adaptateurs suppriment le besoin d’interfaces"
    ],
    "correctIndex": 1,
    "explanation": "Envelopper le SDK fournisseur derrière un adaptateur unique garde ses unités, formes d’erreur et nommage hors du code du domaine : les changements du fournisseur restent donc localisés à la frontière.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Quelles préoccupations transversales correspondent naturellement au Decorator pour des raisons de SRP ?",
    "options": [
      "Stocker l’algorithme central",
      "Choisir la classe concrète",
      "Journalisation, mise en cache, réessais et métriques, chacun comme enveloppe propre autour du service central",
      "Définir l’interface du service"
    ],
    "correctIndex": 2,
    "explanation": "Journalisation/mise en cache/réessais/métriques sont des comportements transversaux indépendants ; chaque enveloppe en ajoute un, satisfaisant le SRP et se composant librement via Decorator.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "srp"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Le « principe hollywoodien » (« ne nous appelez pas, nous vous appellerons ») décrit le flux de contrôle de quel patron ?",
    "options": [
      "La notification Observer",
      "La création Factory Method",
      "La sélection Strategy",
      "Template Method : le template de base appelle les méthodes d’étape de la sous-classe, inversant qui initie les étapes"
    ],
    "correctIndex": 3,
    "explanation": "Template Method inverse le contrôle : le squelette de base appelle les étapes de la sous-classe (« ne nous appelez pas, nous vous appellerons »), plutôt que les sous-classes pilotant la séquence.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Placer une facade à une frontière de sous-système aide-t-elle le couplage, et comment ?",
    "options": [
      "Le code extérieur dépend de la petite interface de la facade : la restructuration interne du sous-système ne se propage donc pas aux clients",
      "Elle fusionne toutes les classes du sous-système en une seule",
      "Elle supprime le couplage interne",
      "Elle force les clients à utiliser les internes"
    ],
    "correctIndex": 0,
    "explanation": "Les clients dépendent de la petite interface stable de la facade : les internes du sous-système peuvent donc être restructurés sans recompiler/réécrire chaque client.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "« Branch by abstraction » est une technique de refactoring pour quelle situation ?",
    "options": [
      "Ajouter une nouvelle branche à un commutateur",
      "Remplacer graduellement un composant largement utilisé : introduire une abstraction, migrer les appelants par étapes, puis échanger l’implémentation",
      "Brancher le dépôt",
      "Abstraire une seule méthode"
    ],
    "correctIndex": 1,
    "explanation": "Branch by abstraction introduit d’abord une couture, migre les appelants incrémentalement derrière elle, puis échange l’implémentation — évitant un remplacement en big-bang.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "La généralité spéculative décrit un code qui...",
    "options": [
      "Est trop spécifique à un cas",
      "N’a aucun test",
      "Construit des crochets, paramètres et abstractions pour des besoins futurs imaginés qui n’arrivent jamais, compliquant la conception présente",
      "Duplique du code"
    ],
    "correctIndex": 2,
    "explanation": "La généralité spéculative construit une machinerie d’extension pour des futurs hypothétiques, ajoutant indirection et coût sans raison présente de changer.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Une très longue liste de paramètres (six valeurs liées transmises partout) signale le plus souvent quel refactoring ?",
    "options": [
      "Ajouter encore des paramètres",
      "Rendre les paramètres globaux",
      "Diviser la méthode en six méthodes",
      "Extraire un objet paramètre / introduire un type du domaine regroupant les valeurs liées (remède à l’obsession pour les primitives)"
    ],
    "correctIndex": 3,
    "explanation": "De nombreux paramètres voyageant ensemble appellent un objet paramètre/type du domaine qui nomme le concept et prévient les erreurs d’arguments intervertis.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Arrange-Act-Assert structure un test en quelles phases ?",
    "options": [
      "Arranger les entrées/la préparation, Agir sur l’unité testée, Affirmer le résultat observable",
      "Importer, Compiler, Exécuter, Déployer",
      "Mocker, Mocker, Affirmer, Nettoyer",
      "Lire, Écrire, Exécuter, Refactorer"
    ],
    "correctIndex": 0,
    "explanation": "AAA sépare given/when/then pour que l’intention soit claire et que les échecs se localisent à la préparation, à l’action ou à l’attente.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Les tests de caractérisation (golden-master) servent principalement lors du refactoring de code ancien parce que...",
    "options": [
      "Ils sont plus rapides que les tests unitaires",
      "Le comportement n’est pas encore spécifié : les tests figent donc d’abord le comportement observable actuel comme filet de sécurité avant restructuration",
      "Ils remplacent pour toujours le besoin de comprendre le code",
      "Ils ne testent que l’interface utilisateur"
    ],
    "correctIndex": 1,
    "explanation": "Sans spécification, les tests golden-master enregistrent ce que le code ancien fait réellement aujourd’hui, donnant un filet de régression qui rend le refactoring ultérieur sûr.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "refactoring"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Un type marqué (branded/nominal) en TypeScript, comme `type UserId = string & { readonly __brand: 'UserId' }`, achète principalement...",
    "options": [
      "La validation à l’exécution des chaînes",
      "Des opérations de chaîne plus rapides",
      "Une distinction à la compilation entre deux concepts de type chaîne, empêchant qu’un OrderId soit passé là où un UserId est attendu",
      "Des identifiants de base de données automatiques"
    ],
    "correctIndex": 2,
    "explanation": "Le marquage ajoute un discriminant fantôme que le compilateur vérifie structurellement, réduisant les interversions entre identifiants qui se ressemblent dues à l’obsession pour les primitives.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "encapsulation"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "La règle de colocalisation d’état de React soutient le SRP/SOLID en...",
    "options": [
      "Remontant tout l’état au composant racine",
      "Stockant l’état dans des globaux",
      "Duplant l’état dans chaque composant",
      "Conservant l’état dans le composant (ou hook) qui en a réellement besoin, pour que des composants sans rapport ne changent/ne se re-rendent pas pour les préoccupations d’état des autres"
    ],
    "correctIndex": 3,
    "explanation": "Colocaliser l’état avec son unique consommateur donne à cet état un propriétaire et une raison de changer, évitant un composant Dieu à la racine.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Les quatre anneaux de Clean Architecture, du centre vers l’extérieur, sont...",
    "options": [
      "Entités, cas d’utilisation, adaptateurs d’interface, frameworks & pilotes — les dépendances pointent uniquement vers l’intérieur",
      "Pilotes, entités, cas d’utilisation, adaptateurs",
      "Adaptateurs, entités, pilotes, cas d’utilisation",
      "Tous les anneaux peuvent dépendre de tous les autres"
    ],
    "correctIndex": 0,
    "explanation": "Les entités (règles d’entreprise) siègent au centre, puis les cas d’utilisation, puis les adaptateurs d’interface (présenteurs/dépôts), puis les frameworks/pilotes à l’extérieur ; chaque flèche pointe vers l’intérieur, de sorte que les anneaux internes ne nomment jamais de technologies externes.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Le langage ubiquitaire en DDD exige que...",
    "options": [
      "Chaque classe utilise des noms latins",
      "Développeurs et experts du domaine utilisent les mêmes termes avec les mêmes significations dans les conversations, le code et les modèles",
      "Seule la documentation utilise les termes du domaine",
      "La langue de l’interface utilisateur est ignorée"
    ],
    "correctIndex": 1,
    "explanation": "Le langage ubiquitaire signifie un vocabulaire partagé unique : les mots utilisés par les experts sont ceux des noms de classes/méthodes et des conversations, éliminant la dérive de traduction entre métier et code.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "cohesion"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Un événement de domaine en DDD est...",
    "options": [
      "Tout gestionnaire de clic d’interface",
      "Uniquement un déclencheur de base de données",
      "Un enregistrement de quelque chose de significatif arrivé dans le domaine, nommé au passé (OrderPlaced), utilisé pour intégrer contextes/réagir",
      "Une méthode qui mute directement un agrégat"
    ],
    "correctIndex": 2,
    "explanation": "Un événement de domaine capture un fait significatif pour le domaine au passé (OrderPlaced, PaymentCaptured) ; d’autres agrégats/contextes y réagissent plutôt que d’être mutés directement.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "observer"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Comment les tests de contrat vérifient-ils SOLID/LSP ?",
    "options": [
      "Ils ne testent qu’une implémentation favorite",
      "Ils remplacent les tests unitaires par des tests de charge",
      "Ils vérifient le formatage des fichiers d’interface",
      "Ils exécutent les mêmes tests contre chaque implémentation d’une interface, prouvant que chacune honore le contrat partagé de façon substituable"
    ],
    "correctIndex": 3,
    "explanation": "Les tests de contrat exécutent une suite partagée contre chaque implémentation ; passer pour toutes prouve la substituabilité (LSP) en pratique, au-delà de ce que les types promettent.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "interfaces"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "L’anti-patron « marteau d’or » (golden hammer) est...",
    "options": [
      "Appliquer une solution familière unique (un framework, un patron) à chaque problème sans égard à l’adéquation",
      "Utiliser un marteau dans la conception d’interface",
      "Tester avec un fichier doré unique",
      "Refactorer avec un outil unique"
    ],
    "correctIndex": 0,
    "explanation": "Marteau d’or : saisir l’unique outil que l’on connaît pour chaque problème, même là où une conception plus simple ou différente convient.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Le syndrome « pas inventé ici » (NIH) nuit à la conception en...",
    "options": [
      "Préférant les bibliothèques standard",
      "Refusant les bibliothèques/composants éprouvés et les reconstruisant, ajoutant délais et défauts sans bénéfice pour le domaine",
      "Écrivant des utilitaires réutilisables",
      "Utilisant les SDK fournisseurs derrière des adaptateurs"
    ],
    "correctIndex": 1,
    "explanation": "Le NIH gaspille l’effort à reconstruire des capacités banalisées, importe leurs défauts et retarde la livraison ; adopter des composants éprouvés derrière un adaptateur est généralement plus sage.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "refactoring"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "« Un niveau d’abstraction par fonction » (conseil clean-code lié au SRP) signifie...",
    "options": [
      "Les fonctions doivent tenir en une ligne",
      "Chaque fonction a besoin de sa propre classe",
      "Une fonction doit opérer à un niveau conceptuel unique — ne pas mélanger politique métier, SQL et formatage de chaînes dans un même corps",
      "Les niveaux d’abstraction sont un concept de typage"
    ],
    "correctIndex": 2,
    "explanation": "Mélanger politique, persistance et formatage dans une fonction lui donne plusieurs raisons de changer ; garder un niveau par fonction rend chaque unité cohésive et refactorable.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "abstraction"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Une architecture de plugins soutient l’OCP principalement en...",
    "options": [
      "Interdisant les plugins",
      "Exigeant que les plugins modifient le noyau",
      "Faisant du noyau un singleton",
      "Découvrant de nouvelles implémentations via une factory/un registre pour que le noyau charge les variantes sans modifier son code de répartition"
    ],
    "correctIndex": 3,
    "explanation": "Les plugins sont découverts/construits hors du noyau via une couture de registre ou factory : de nouvelles variantes se chargent donc sans modifier la répartition du noyau (OCP).",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "factory-method"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Les paramètres de méthodes TypeScript sont bivariants pour les déclarations de style méthode (de façon insatisfaisante). Pourquoi cela compte-t-il pour le LSP ?",
    "options": [
      "Un sous-type peut accepter un type de paramètre plus étroit sans erreur de compilation : la substituabilité doit donc être gardée par des tests/contrats, pas par le compilateur seul",
      "TypeScript impose automatiquement le LSP",
      "La bivariance supprime le besoin d’interfaces",
      "Méthodes et propriétés se comportent de façon identique"
    ],
    "correctIndex": 0,
    "explanation": "Des paramètres de méthode bivariants laissent compiler des signatures plus étroites insatisfaisantes ; la substituabilité LSP en TS a donc besoin de tests de contrat et de discipline, pas de la seule confiance dans le compilateur.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "solid-in-typescript"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Dans les contrats de microservices, l’ISP suggère que chaque service expose...",
    "options": [
      "Un contrat unique contenant chaque opération",
      "Uniquement les opérations dont ses consommateurs ont réellement besoin, dans de petits contrats spécifiques à un rôle plutôt qu’un méga-schéma partagé unique",
      "Aucun contrat du tout",
      "Des contrats générés depuis des tables internes"
    ],
    "correctIndex": 1,
    "explanation": "De petits contrats pilotés par le consommateur limitent le couplage compilation/exécution : un consommateur ne dépend que des opérations qu’il appelle, et les fournisseurs peuvent faire évoluer librement les autres opérations.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Qui devrait détenir une interface de dépôt dans une conception DIP/Clean ?",
    "options": [
      "Le pilote de base de données, toujours",
      "La couche HTTP",
      "Le côté interne/du domaine qui a besoin de persistance ; l’infrastructure externe l’implémente (la dépendance pointe vers l’intérieur)",
      "Personne : les dépôts n’ont pas besoin d’interface"
    ],
    "correctIndex": 2,
    "explanation": "Le côté domaine/cas d’utilisation définit le port de dépôt dont il a besoin ; l’infrastructure l’implémente vers l’intérieur — l’interface est détenue par le dépendant, selon le DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "clean-architecture"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Les considérations de cohésion de paquet (release-reuse, common-closure) complètent le SRP de classe en...",
    "options": [
      "Interdisant la réutilisation des paquets",
      "Mesurant les lignes par paquet",
      "Remplaçant entièrement la cohésion de classe",
      "Regroupant les classes qui changent/se publient ensemble pour que les consommateurs ne soient pas forcés de prendre des modules sans rapport"
    ],
    "correctIndex": 3,
    "explanation": "Les principes de paquet common-closure/release-reuse regroupent les classes qui changent et se publient ensemble, étendant SRP/cohésion des classes aux modules.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "En classant la gravité du couplage du pire au plus doux, quel ordre est standard ?",
    "options": [
      "Contenu > commun > externe > contrôle > tampon (stamp) > données",
      "Données > tampon > contrôle > contenu",
      "Tout couplage est égal",
      "Externe > contenu > données"
    ],
    "correctIndex": 0,
    "explanation": "Le couplage par contenu (atteinte aux internes) est le pire, puis commun (globaux partagés), externe, contrôle (indicateurs), tampon (structures entières) et enfin données (valeurs simples) le plus doux.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "« Depend upon abstractions, do not depend upon concretions » est tiré de quelle idée source adjacente à SOLID ?",
    "options": [
      "La définition par acteur du SRP",
      "Le principe d’inversion des dépendances : la politique de haut niveau doit nommer des capacités (abstractions), laissant les concrétions se brancher",
      "Le patron Observer",
      "La préservation du comportement du refactoring"
    ],
    "correctIndex": 1,
    "explanation": "C’est le slogan même du DIP (principe d’abstraction en termes GoF) : la politique dépend d’abstractions/capacités, les concrétions se branchent derrière elles.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "dip"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Tell-don’t-ask exprime l’encapsulation en...",
    "options": [
      "Ne jamais demander de données aux objets",
      "Interdisant entièrement les getters",
      "Demandant à un objet d’accomplir une action avec ses propres données (order.total()) au lieu d’extraire ses champs et décider à l’extérieur",
      "Exposant les champs pour la vitesse"
    ],
    "correctIndex": 2,
    "explanation": "Tell-don’t-ask garde les décisions chez le propriétaire des données : appeler order.total() plutôt que retirer les lignes et calculer à l’extérieur, préservant l’encapsulation.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "L’héritage d’interface et l’héritage d’implémentation diffèrent en ce que...",
    "options": [
      "Ils sont identiques",
      "L’héritage d’implémentation autorise plusieurs bases en Java",
      "L’héritage d’interface réutilise les corps de méthodes",
      "L’héritage d’interface ne garantit qu’un contrat (plusieurs autorisés) ; l’héritage d’implémentation réutilise aussi du code/état d’une base unique"
    ],
    "correctIndex": 3,
    "explanation": "L’héritage d’interface ne transmet qu’un contrat de type et peut se multiplier ; l’héritage d’implémentation réutilise en outre le code d’une base et est donc unique et en boîte blanche.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "interfaces"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "La liaison à l’exécution est l’avantage signature de la composition :...",
    "options": [
      "Les collaborateurs peuvent être échangés/injectés à l’exécution (stratégie, moteur ou notifieur différent) sans changer le type de la classe composée",
      "Les sous-classes sont créées à l’exécution",
      "Les classes fusionnent à l’exécution",
      "Les interfaces sont générées à l’exécution"
    ],
    "correctIndex": 0,
    "explanation": "Parce que les collaborateurs sont des objets détenus à l’exécution, un moteur/stratégie/notifieur différent peut être injecté sans changer la hiérarchie de classes — la liaison à l’exécution que permet la composition.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "strategy"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "En quoi le polymorphisme ad hoc diffère-t-il du polymorphisme de sous-type et du polymorphisme paramétrique ?",
    "options": [
      "Il exige les génériques",
      "Le même nom d’opération a des implémentations sans rapport par type, résolues par les types d’arguments (par exemple la surcharge), sans abstraction commune requise",
      "Il exige une classe de base",
      "Il est résolu uniquement à l’exécution par le receveur"
    ],
    "correctIndex": 1,
    "explanation": "La surcharge/le polymorphisme ad hoc choisit des implémentations sans rapport selon les types d’arguments à la compilation ; il n’y a derrière ni sous-type partagé ni définition générique.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "En TypeScript, définir une interface côté consommateur pour un paramètre de rappel donne...",
    "options": [
      "Une application à l’exécution",
      "Un mockage automatique",
      "Une vérification structurelle que l’objet fourni offre les opérations nécessaires, sans importer la classe concrète du producteur",
      "L’héritage"
    ],
    "correctIndex": 2,
    "explanation": "Une interface définie par le consommateur vérifie structurellement qu’un rappel offre les opérations nécessaires, découplant le consommateur de la classe concrète du producteur (typage d’inspiration DIP).",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Une racine de composition centralise l’injection de dépendances en...",
    "options": [
      "Faisant de chaque classe un singleton",
      "Cachant les dépendances dans des globaux",
      "Supprimant les constructeurs",
      "Concentrant la construction du graphe d’objets en un seul endroit (main/bootstrap), laissant les composants ignorer le câblage concret"
    ],
    "correctIndex": 3,
    "explanation": "La racine de composition est le seul endroit qui connaît le câblage concret ; les composants reçoivent simplement les collaborateurs, gardant le graphe explicite et modifiable en un point.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "refactoring"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "« Remplacer le conditionnel par du polymorphisme » est le refactoring classique lorsque...",
    "options": [
      "Des commutateurs par code de type répétés sur le même concept dispersent un changement à de nombreux endroits (chirurgie au fusil de chasse)",
      "Une méthode est trop courte",
      "Les tests manquent",
      "Une classe a une méthode"
    ],
    "correctIndex": 0,
    "explanation": "Lorsque le même conditionnel par code de type réapparaît partout où un concept change, le polymorphisme en classes/stratégies par type met fin à la chirurgie au fusil de chasse (OCP).",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "ocp"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Le code spaghetti comme anti-patron se caractérise par...",
    "options": [
      "Un code en couches bien structuré",
      "Un flux de contrôle tangentiel (sauts type goto, enchevêtrements à indicateurs) sans structure claire, rendant le comportement difficile à tracer ou à changer",
      "Trop d’interfaces",
      "Des tests excessifs"
    ],
    "correctIndex": 1,
    "explanation": "Le spaghetti enchevêtre le flux de contrôle avec des sauts à indicateurs et sans structure discernable : tracer et changer le comportement en sécurité devient disproportionnément difficile.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "```\nclass Shipment {\n  assignCourier(s) {}\n  printLabel(s) {}\n  emailTracking(s) {}\n  chargeCard(s) {}\n}\n```\n\nQuel refactoring applique le mieux le SRP ?",
    "options": [
      "Ajouter les quatre opérations à une ShipmentInterface",
      "Faire étendre Courier par Shipment",
      "Diviser assignation, étiquetage, notification et facturation en collaborateurs distincts ; Shipment conserve les données/comportement de l’envoi",
      "Rendre les quatre méthodes statiques"
    ],
    "correctIndex": 2,
    "explanation": "Shipment change pour des raisons d’assignation de livreur, d’impression, de messagerie et de paiement. Des collaborateurs distincts reçoivent chacun un acteur/une raison, ce qui est la correction SRP.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "```\nclass TaxEngine {\n  tax(country, amount) {\n    if (country === 'FR') return amount * 0.2;\n    if (country === 'DE') return amount * 0.19;\n    return amount * 0.1;\n  }\n}\n```\n\nUne nouvelle règle de pays arrive chaque mois. Que se brise-t-il, et quel refactoring OCP aide ?",
    "options": [
      "TaxEngine a besoin d’une sous-classe par appel",
      "Les instructions if sont trop courtes",
      "amount devrait être un global",
      "Modifier tax() chaque mois brise la fermeture ; injecter des stratégies fiscales par pays indexées par pays"
    ],
    "correctIndex": 3,
    "explanation": "Chaque nouveau pays force à modifier du code stable — l’odeur du commutateur. Des objets stratégie par pays (sélectionnés par un registre) ajoutent des règles comme du nouveau code.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "code-smells"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "```\nclass IntList {\n  addAll(items) { for (const i of items) this.items.push(i); }\n}\nclass UniqueIntList extends IntList {\n  addAll(items) { throw new Error('bulk unsupported'); }\n}\n```\n\nQuel est le problème LSP ?",
    "options": [
      "UniqueIntList refuse un appel légal sur la base (addAll) : un code typé IntList se brise donc lors de la substitution",
      "IntList a trop de responsabilités",
      "addAll devrait être privée",
      "UniqueIntList a besoin d’une interface"
    ],
    "correctIndex": 0,
    "explanation": "UniqueIntList lance une erreur pour addAll, un appel légal sur IntList : un client typé IntList se brise donc sous substitution — une violation de précondition/postcondition du LSP.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "```\ninterface Appliance {\n  wash(): void;\n  dry(): void;\n  fold(): void;\n}\nclass WasherOnly implements Appliance {\n  wash() {}\n  dry() { throw new Error('no dryer'); }\n  fold() { throw new Error('no'); }\n}\n```\n\nQuel est le diagnostic ISP et la correction ?",
    "options": [
      "Rendre Appliance abstraite",
      "Interface volumineuse : diviser en interfaces de rôle Washable/Dryable/Foldable ; WasherOnly n’implémente que Washable",
      "Ajouter un vrai matériel de séchage",
      "Renommer Appliance en Machine"
    ],
    "correctIndex": 1,
    "explanation": "WasherOnly doit simuler dry()/fold() parce qu’Appliance force des capacités qu’il n’a pas. Les interfaces de rôle (Washable uniquement) suppriment les promesses forcées.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "```\nclass PasswordReset {\n  request(email) {\n    const mail = new SendGridMailer();\n    mail.send(email);\n  }\n}\n```\n\nQuel refactoring applique le DIP ?",
    "options": [
      "N’instancier SendGridMailer que dans les tests",
      "Faire étendre SendGridMailer par PasswordReset",
      "Injecter une abstraction Mailer dans PasswordReset ; garder SendGridMailer comme implémentation externe",
      "Lire la clé API depuis un global"
    ],
    "correctIndex": 2,
    "explanation": "Créer SendGridMailer directement dans PasswordReset lie la politique à un détail et empêche la substitution dans les tests. Injecter une abstraction Mailer inverse la dépendance (DIP).",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "```\nclass Pricing {\n  standardDiscount(qty) { return qty > 10 ? 0.1 : 0; }\n  seasonalMultiplier(month) { return month === 12 ? 1.2 : 1; }\n  finalPrice(qty, month, base) { return base * (1 - this.standardDiscount(qty)) * this.seasonalMultiplier(month); }\n}\n```\n\nPourquoi est-ce cohésif ?",
    "options": [
      "Il n’a aucune méthode",
      "Il dépend d’une base de données",
      "Ses champs sont publics",
      "Toutes les méthodes servent un objectif unique — calculer un prix à partir de concepts de tarification partagés"
    ],
    "correctIndex": 3,
    "explanation": "standardDiscount, seasonalMultiplier et finalPrice contribuent tous à la tâche unique de tarification, partageant des concepts de prix — cohésion fonctionnelle.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "```\nclass ReportRunner {\n  run() { return DbConnection.single.query('SELECT ...'); }\n}\n```\n\nQuel changement réduit le plus le couplage ?",
    "options": [
      "Injecter une abstraction ReportRepository/source de données pour que ReportRunner dépende d’un contrat d’accès aux données, pas d’un descripteur DB global",
      "Rendre query() statique",
      "Ajouter davantage de chaînes SQL",
      "Déplacer run() vers une classe de base"
    ],
    "correctIndex": 0,
    "explanation": "Dépendre du global DbConnection.single couple ReportRunner à un singleton concret. Injecter une abstraction de dépôt remplace cela par un contrat d’accès aux données.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "refactoring"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "```\ninterface Notifier {\n  notify(message: string): void;\n}\nclass SmsNotifier implements Notifier { notify(m) {} }\nclass Dispatcher {\n  constructor(private notifier: Notifier) {}\n  dispatch(m: string) { this.notifier.notify(m); }\n}\n```\n\nQue cache l’interface Notifier à Dispatcher ?",
    "options": [
      "Le texte du message",
      "Le mécanisme de canal (SMS, e-mail, push) — Dispatcher ne dépend que du comportement notify",
      "Le besoin de tests",
      "Le constructeur de SmsNotifier"
    ],
    "correctIndex": 1,
    "explanation": "Dispatcher ne dépend que de notify(message) ; le canal concret (SMS/e-mail/push) est caché derrière Notifier, les canaux peuvent donc être échangés ou factices.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "```\nclass Cart {\n  items = [];\n  total() { return this.items.reduce((s,i)=>s+i.price,0); }\n}\nconst c = new Cart();\nc.items.push({price: -50});\nc.total();\n```\n\nQuel problème, et quel refactoring d’encapsulation ?",
    "options": [
      "total() est trop malin",
      "Cart a besoin d’une sous-classe",
      "items public laisse les appelants insérer des lignes invalides ; exposer addItem() validant le prix et garder items privé",
      "items devrait être un global"
    ],
    "correctIndex": 2,
    "explanation": "Un push direct dans items public insère un prix négatif que total() additionne joyeusement. Privatiser items et valider dans addItem() restaure l’invariant.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "anti-patterns"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "```\nclass Renderer {\n  draw() { return 'draw'; }\n}\nclass CanvasRenderer extends Renderer {}\nclass Widget {\n  constructor(renderer) { this.renderer = renderer; }\n  paint() { return this.renderer.draw(); }\n}\n```\n\nWidget « a-un » Renderer plutôt que « est-un ». Quelle relation est utilisée ?",
    "options": [
      "Héritage : Widget étend Renderer",
      "Création Factory Method",
      "Abonnement Observer",
      "Composition : Widget détient et délègue à un collaborateur Renderer fourni"
    ],
    "correctIndex": 3,
    "explanation": "Widget détient un Renderer et lui délègue paint() : une composition a-un assemblée par injection, pas un héritage est-un (Widget n’étend pas Renderer).",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "composition"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "```\ninterface Compressor { zip(data: string): string; }\nclass GzipCompressor implements Compressor { zip(d) { return 'gz:' + d; } }\nclass SnappyCompressor implements Compressor { zip(d) { return 'sn:' + d; } }\nfunction pack(c: Compressor, d: string) { return c.zip(d); }\npack(new SnappyCompressor(), 'hi');\n```\n\nQue renvoie-t-on ?",
    "options": [
      "'sn:hi' — pack répartit de façon polymorphe vers SnappyCompressor",
      "'gz:hi' — la première implémentation l’emporte",
      "Une erreur : deux compresseurs existent",
      "'hi' — zip est ignoré"
    ],
    "correctIndex": 0,
    "explanation": "pack appelle c.zip ; avec un argument SnappyCompressor, la répartition dynamique renvoie 'sn:hi'. Le type statique Compressor ne limite que les méthodes pouvant être appelées.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "strategy"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "```\ninterface Repository<T> {\n  find(id: number): T | null;\n  save(item: T): void;\n}\nclass UserService {\n  constructor(private repo: Repository<User>) {}\n}\n```\n\nQu’exprime Repository<T> ?",
    "options": [
      "Une table d’utilisateurs concrète",
      "Un contrat générique : find par id numérique renvoie un T ou null, save accepte un T — satisfait par tout objet conforme",
      "L’héritage depuis User",
      "Une vérification null à l’exécution"
    ],
    "correctIndex": 1,
    "explanation": "Repository<T> est un contrat structurel générique (find/save sur T) dont dépend UserService ; toute implémentation conforme — pas une table spécifique — le satisfait.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "solid-in-typescript"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "```\nclass Expiry {\n  constructor(private clock: { today(): string }) {}\n  isPast(date: string) { return date < this.clock.today(); }\n}\nconst e = new Expiry({ today: () => '2026-01-15' });\ne.isPast('2026-01-01');\n```\n\nQue renvoie-t-on et pourquoi le faux est-il utile ?",
    "options": [
      "false — le vrai aujourd’hui est toujours utilisé",
      "Une erreur : clock doit être une classe",
      "true — l’aujourd’hui fixe injecté rend la comparaison déterministe dans les tests",
      "Dépend uniquement du fuseau horaire"
    ],
    "correctIndex": 2,
    "explanation": "isPast compare à l’aujourd’hui fixe injecté '2026-01-15' : '2026-01-01' est donc passé (true) de façon déterministe dans les tests.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "unit-testing"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "```\nabstract class Transport {\n  abstract deliver(): string;\n}\nclass Truck extends Transport { deliver() { return 'road'; } }\nclass Ship extends Transport { deliver() { return 'sea'; } }\nabstract class Logistics {\n  abstract createTransport(): Transport;\n  plan() { return this.createTransport().deliver(); }\n}\nclass RoadLogistics extends Logistics { createTransport() { return new Truck(); } }\nnew RoadLogistics().plan();\n```\n\nQue renvoie-t-on ?",
    "options": [
      "'sea' — Ship est créé par défaut",
      "Une erreur : createTransport est abstraite",
      "undefined",
      "'road' — plan() utilise le Truck créé par la sous-classe"
    ],
    "correctIndex": 3,
    "explanation": "RoadLogistics.createTransport() fournit un Truck, et plan() livre via lui, renvoyant 'road' — Factory Method différant le choix du produit à la sous-classe.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "```\nclass Sorter {\n  constructor(private sorter: { run(a: number[]): number[] }) {}\n  sort(a: number[]) { return this.sorter.run(a); }\n}\nconst s = new Sorter({ run: a => [...a].sort((x,y)=>x-y) });\ns.sort([3,1,2]).join(',');\n```\n\nQue renvoie-t-on ?",
    "options": [
      "'1,2,3' — la stratégie de tri injectée reçoit la délégation",
      "'3,1,2' — les stratégies sont ignorées",
      "Une erreur : les littéraux d’objet ne peuvent pas être des stratégies",
      "'321'"
    ],
    "correctIndex": 0,
    "explanation": "sort délègue à la fonction run injectée, qui trie par ordre croissant : join(',') donne donc '1,2,3' — une stratégie à valeur fonction composée en entrée.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "```\nclass NewsRoom {\n  private subs: Array<(h: string)=>void> = [];\n  subscribe(fn) { this.subs.push(fn); }\n  publish(h: string) { this.subs.forEach(fn => fn(h)); }\n}\n```\n\nComment les abonnés sont-ils découplés de NewsRoom ?",
    "options": [
      "NewsRoom importe chaque classe d’abonné",
      "Ils enregistrent des rappels ; NewsRoom ne connaît que la forme du rappel, pas les types d’abonnés",
      "Chaque abonné sous-classe NewsRoom",
      "Les abonnés interrogent un global"
    ],
    "correctIndex": 1,
    "explanation": "Les abonnés enregistrent de simples rappels ; NewsRoom ne dépend que de (h:string)=>void, jamais des classes concrètes d’abonnés (découplage Observer).",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "```\ninterface Payment {\n  charge(cents: number): boolean;\n}\nclass StripeLike {\n  pay(amountDollars: number) { return amountDollars > 0; }\n}\nclass PaymentAdapter implements Payment {\n  constructor(private s: StripeLike) {}\n  charge(cents: number) { return this.s.pay(cents / 100); }\n}\n```\n\nQue fait PaymentAdapter comme pont ?",
    "options": [
      "Rien : les interfaces sont identiques",
      "Un nouvel algorithme de paiement",
      "Unités et nommage : cents/charge() attendu par Payment contre dollars/pay() offert par StripeLike",
      "La persistance en base de données"
    ],
    "correctIndex": 2,
    "explanation": "PaymentAdapter traduit cents->dollars et charge()->pay(), reliant l’interface attendue de Payment à celle, incompatible, de StripeLike.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "```\ninterface Writer { write(s: string): string; }\nclass PlainWriter implements Writer { write(s) { return s; } }\nclass UpperWriter implements Writer {\n  constructor(private inner: Writer) {}\n  write(s: string) { return this.inner.write(s).toUpperCase(); }\n}\nnew UpperWriter(new PlainWriter()).write('ok');\n```\n\nQue renvoie-t-on ?",
    "options": [
      "'ok' — la décoration est ignorée",
      "Une erreur : UpperWriter doit étendre PlainWriter",
      "'OKOK'",
      "'OK' — le décorateur transmet à PlainWriter puis met le résultat en majuscules"
    ],
    "correctIndex": 3,
    "explanation": "UpperWriter transmet write('ok') à PlainWriter ('ok') et met le résultat délégué en majuscules : 'OK' — comportement Decorator ajouté par enveloppage.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "```\nabstract class Exporter {\n  export() { const rows = this.load(); return this.render(rows); }\n  load(): string[] { return []; }\n  abstract render(rows: string[]): string;\n}\nclass CsvExporter extends Exporter { render(rows) { return rows.join(','); } }\n```\n\nQuel patron fixe l’ordre load-puis-render d’export() ?",
    "options": [
      "Template Method : export() est le squelette ; CsvExporter fournit render()",
      "Strategy : render est injecté",
      "Factory Method : CsvExporter crée Exporter",
      "Facade"
    ],
    "correctIndex": 0,
    "explanation": "export() fixe load-puis-render ; CsvExporter redéfinit l’étape primitive render. Ce squelette invariant avec étapes de sous-classe est Template Method.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "```\nclass BookingFacade {\n  constructor(private flights, private hotels, private payments) {}\n  bookTrip(req) {\n    const f = this.flights.reserve(req);\n    const id = this.payments.charge(req.budget);\n    this.hotels.hold(f, id);\n    return id;\n  }\n}\n```\n\nDe quoi BookingFacade épargne-t-il les clients ?",
    "options": [
      "Apprendre l’interface de facade",
      "Coordonner eux-mêmes vols, paiements et hôtels dans le bon ordre",
      "Tester les sous-systèmes",
      "Tout usage des sous-systèmes, à jamais"
    ],
    "correctIndex": 1,
    "explanation": "Les clients appellent bookTrip() au lieu de séquencer eux-mêmes réservation de vol, paiement et retenue d’hôtel — la facade cache cette coordination.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "```\nfunction discountFor(user) {\n  if (user.tier === 'gold') return 0.2;\n  if (user.tier === 'silver') return 0.1;\n  return 0;\n}\nfunction shippingFor(user) {\n  if (user.tier === 'gold') return 0;\n  if (user.tier === 'silver') return 5;\n  return 9;\n}\n```\n\nQuelle odeur/refactoring convient à l’ajout d’un niveau « platinum » ?",
    "options": [
      "Méthode longue : raccourcir les deux fonctions",
      "Code mort : supprimer une fonction",
      "Commutateurs de niveau répétés = risque de chirurgie au fusil de chasse ; remplacer les conditionnels par des objets politique par niveau",
      "Envie de fonctionnalité : déplacer tier vers discountFor"
    ],
    "correctIndex": 2,
    "explanation": "La logique de niveau est dupliquée dans deux commutateurs : un niveau platinum signifie traquer les deux (chirurgie au fusil de chasse). Des objets politique par niveau localisent les règles de chaque niveau.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "```\nclass StringTools {\n  reverse(s) {}\n  countWords(s) {}\n  isPalindrome(s) {}\n  toTitleCase(s) {}\n}\n```\n\nPar rapport à une classe Utils mélangée, StringTools est meilleure parce que...",
    "options": [
      "Elle a davantage de méthodes",
      "Elle utilise l’héritage",
      "Elle n’a pas d’encapsulation",
      "Elle est cohésive : chaque méthode opère sur des chaînes pour un objectif clair unique"
    ],
    "correctIndex": 3,
    "explanation": "Les quatre méthodes sont des opérations sur chaînes servant un thème unique, contrairement à un Utils fourre-tout ; cet objectif partagé est la cohésion.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "```\nclass FakeClock { now() { return 1000; } }\nclass Session {\n  constructor(private clock: { now(): number }) {}\n  expired(now: number) { return now - this.clock.now() > 600; }\n}\nnew Session(new FakeClock()).expired(2000);\n```\n\nQue renvoie-t-on ?",
    "options": [
      "true — 2000-1000 dépasse 600, de façon déterministe, grâce à l’horloge factice",
      "false — le temps réel est utilisé",
      "Une erreur : FakeClock n’est pas une sous-classe",
      "Cela dépend de la charge système"
    ],
    "correctIndex": 0,
    "explanation": "expired calcule 2000 - 1000 = 1000 > 600 en utilisant le now fixe de FakeClock, renvoyant true sans toucher le temps réel.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "```\ntype Result<T> = { ok: true; value: T } | { ok: false; error: string };\nfunction unwrap(r: Result<number>) {\n  if (r.ok) return r.value;\n  throw new Error(r.error);\n}\nunwrap({ ok: true, value: 7 });\n```\n\nQue renvoie-t-on, et que garantit l’union ?",
    "options": [
      "Une erreur ne peut pas être lancée",
      "7 — la branche ok se restreint à la variante porteuse de valeur ; erreur/valeur ne peuvent pas coexister",
      "true",
      "undefined parce que Result est effacé sans effet"
    ],
    "correctIndex": 1,
    "explanation": "unwrap se restreint sur r.ok et renvoie la valeur 7 ; l’union discriminée garantit que la branche ok a une valeur et la branche échec une erreur, jamais un mélange.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "```\nfunction Layout({ header, children }) {\n  return <div><header>{header}</header><main>{children}</main></div>;\n}\n```\n\nQuelle pratique SOLID React Layout montre-t-il ?",
    "options": [
      "L’héritage depuis une classe BaseLayout",
      "La récupération de données dans Layout",
      "La composition via props/emplacements : les appelants fournissent en-tête et corps au lieu que Layout hérite de variantes",
      "L’état global"
    ],
    "correctIndex": 2,
    "explanation": "En-tête et children sont fournis par les appelants comme props, composant Layout à partir de pièces plutôt que de sous-classer des variantes de mise en page.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "```\ninterface OrderRepo { find(id: string): Promise<Order>; }\nclass PlaceOrder {\n  constructor(private repo: OrderRepo) {}\n  run(id: string) { return this.repo.find(id); }\n}\nclass SqlOrderRepo implements OrderRepo { async find(id: string) { return null; } }\n```\n\nQuelle direction de dépendance est montrée ?",
    "options": [
      "PlaceOrder dépend directement du SQL",
      "SqlOrderRepo dépend de PlaceOrder",
      "OrderRepo hérite de PlaceOrder",
      "PlaceOrder dépend du port OrderRepo ; SqlOrderRepo est un adaptateur externe qui l’implémente — les dépendances pointent vers l’intérieur"
    ],
    "correctIndex": 3,
    "explanation": "Le cas d’utilisation ne nomme que le port et la classe SQL l’implémente dans un anneau externe ; les flèches pointent vers le cas d’utilisation interne, la règle Clean Architecture/DIP.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "```\nclass BankAccount {\n  private cents = 0;\n  deposit(c: number) { if (c <= 0) throw new Error('amount'); this.cents += c; }\n  balance() { return this.cents; }\n}\n```\n\nQuelle pratique DDD est montrée ?",
    "options": [
      "Une racine d’agrégat protégeant son invariant : les dépôts valident avant de muter l’état privé",
      "Un dépôt chargeant des comptes",
      "Un DTO public à champs modifiables",
      "Une facade sur le grand livre"
    ],
    "correctIndex": 0,
    "explanation": "BankAccount ne change d’état que via deposit(), qui impose montant > 0, gardant l’état privé cohérent — encapsulation d’agrégat.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "```\nclass FakeRepo { data = new Map(); async find(id) { return this.data.get(id) ?? null; } }\nclass GetUser {\n  constructor(private repo: { find(id): Promise<any> }) {}\n  async run(id: number) { return this.repo.find(id); }\n}\n```\n\nPourquoi FakeRepo fonctionne-t-il dans un test GetUser sans sous-classer ?",
    "options": [
      "FakeRepo étend un vrai dépôt",
      "GetUser dépend d’une abstraction en forme de find (typage structurel) : le faux la satisfait donc directement",
      "GetUser utilise un registre global",
      "TypeScript vérifie instanceof à l’exécution"
    ],
    "correctIndex": 1,
    "explanation": "Le type du constructeur ne demande que find(id) ; FakeRepo le fournit : aucun héritage n’est nécessaire pour que le double se substitue.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "```\nclass KitchenSink {\n  parse() {}\n  render() {}\n  queryDb() {}\n  sendEmail() {}\n  compress() {}\n  auth() {}\n  run() { /* everything */ }\n}\n```\n\nQuel anti-patron convient le mieux à KitchenSink ?",
    "options": [
      "Facade sur un sous-système",
      "Sélection Strategy",
      "Objet Dieu : une classe centralise des sous-systèmes sans rapport",
      "Squelette Template Method"
    ],
    "correctIndex": 2,
    "explanation": "KitchenSink connaît et fait analyse, rendu, base de données, courrier, compression et authentification — l’objet Dieu gonflé, contrairement à une facade mince.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "```\nclass CheckoutService {\n  constructor() { this.inventory = new Inventory(); this.mailer = new Mailer(); }\n  buy(cart) { this.inventory.reserve(cart); this.mailer.send('bought'); }\n}\n```\n\nQuelles deux améliorations s’appliquent ?",
    "options": [
      "Ajouter un commutateur sur le moyen de paiement",
      "Rendre buy() statique",
      "Fusionner Inventory dans Mailer",
      "Séparer réservation et notification (SRP) et injecter les deux collaborateurs (DIP)"
    ],
    "correctIndex": 3,
    "explanation": "CheckoutService réserve le stock et envoie le courrier à la fois (SRP) et construit lui-même les deux détails (DIP) ; extraire et injecter les collaborateurs corrige les deux.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "dependency-injection"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "```\nclass Notifier {\n  send(user, channel) {\n    if (channel === 'push') return this.push(user);\n    return this.email(user);\n  }\n}\n```\n\nAjouter un canal 'webhook' en modifiant send() viole quel principe, et quelle est la correction OCP ?",
    "options": [
      "OCP ; injecter une stratégie de notifieur par canal sélectionnée par l’appelant",
      "SRP ; diviser le modèle utilisateur",
      "LSP ; abstraire Notifier",
      "ISP ; diviser l’interface"
    ],
    "correctIndex": 0,
    "explanation": "Chaque canal modifie send() : il est donc ouvert à la modification. Des stratégies par canal derrière une interface commune ajoutent webhook comme du nouveau code.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "```\nclass Greeter {\n  greet() { return 'hello'; }\n}\nclass MuteGreeter extends Greeter {\n  greet() { throw new Error('...'); }\n}\nfunction welcome(g: Greeter) { return g.greet(); }\n```\n\nQue fait welcome(new MuteGreeter()), et quel principe est brisé ?",
    "options": [
      "Renvoie 'hello' — la base l’emporte toujours",
      "Lance — MuteGreeter refuse le contrat greet() de la base, brisant la substituabilité LSP",
      "Renvoie undefined silencieusement",
      "Seul l’ISP est brisé"
    ],
    "correctIndex": 1,
    "explanation": "welcome repose sur Greeter.greet() produisant toujours une salutation ; MuteGreeter lance une erreur pour cet appel légal sur la base, une violation LSP classique.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "composition"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "```\ninterface SmartDevice {\n  toggle(): void;\n  dim(): void;\n  playAudio(): void;\n}\nclass Plug implements SmartDevice {\n  toggle() {}\n  dim() { throw new Error('no dimmer'); }\n  playAudio() { throw new Error('no speaker'); }\n}\n```\n\nQuelle est la correction ISP pour Plug ?",
    "options": [
      "Rendre SmartDevice abstraite",
      "Donner à Plug un bouchon de variateur",
      "Des interfaces de rôle étroites (Switchable pour toggle) ; Plug n’implémente que Switchable",
      "Renommer SmartDevice en Device"
    ],
    "correctIndex": 2,
    "explanation": "Plug est forcé de simuler dim/playAudio. Une interface de rôle Switchable ne contenant que toggle() correspond à ce qu’offre réellement une prise.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "```\nfunction makeFormatter(kind: string) {\n  if (kind === 'csv') return (v: string[]) => v.join(',');\n  if (kind === 'tsv') return (v: string[]) => v.join('\\t');\n  throw new Error('kind');\n}\n```\n\nAjouter un type 'pipe' exige de modifier makeFormatter. Quel raffinement aligné SOLID aide ?",
    "options": [
      "Ajouter une troisième branche if pour toujours",
      "Faire de makeFormatter la racine d’une hiérarchie de classes",
      "Renvoyer un formateur global",
      "Déplacer la création derrière des objets factory/registre par type pour que les nouveaux types s’enregistrent sans modifier le sélecteur"
    ],
    "correctIndex": 3,
    "explanation": "Centraliser le commutateur modifie encore le sélecteur par type. Un registre d’entrées factory (ou des sous-classes Factory Method) étend par addition, restaurant l’OCP.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "strategy"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "```\ninterface Listener { onEvent(text: string): void; }\nclass Broadcaster {\n  private ls: Listener[] = [];\n  add(l: Listener) { this.ls.push(l); }\n  emit(t: string) { this.ls.forEach(l => l.onEvent(t)); }\n}\n```\n\nQuel patron découple Broadcaster des types d’écouteurs ?",
    "options": [
      "Observer via l’interface Listener : Broadcaster ne connaît que onEvent",
      "Héritage par écouteur",
      "Une liste globale d’écouteurs",
      "Des importations directes des classes d’écouteurs"
    ],
    "correctIndex": 0,
    "explanation": "Broadcaster ne dépend que du contrat Listener et notifie les inscrits de façon polymorphe — découplage Observer sans importations concrètes.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "interfaces"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "```\ninterface Reader { read(): string; }\nclass XmlApi { fetchXml() { return '<x/>'; } }\nclass XmlReaderAdapter implements Reader {\n  constructor(private api: XmlApi) {}\n  read() { return this.api.fetchXml(); }\n}\nnew XmlReaderAdapter(new XmlApi()).read();\n```\n\nQue renvoie-t-on ?",
    "options": [
      "Une erreur : XmlApi n’implémente pas Reader",
      "'<x/>' — l’adaptateur d’objet délègue fetchXml() via read()",
      "'read'",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "L’adaptateur compose/enveloppe XmlApi et expose read() comme l’exige Reader, convertissant l’interface incompatible pour les clients.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "```\ninterface Logger { log(msg: string): void; }\nclass ConsoleLogger implements Logger { log(m) {} }\nclass StampLogger implements Logger {\n  constructor(private inner: Logger) {}\n  log(m: string) { this.inner.log('[stamp] ' + m); }\n}\nnew StampLogger(new ConsoleLogger()).log('hi');\n```\n\nPourquoi StampLogger est-il un Decorator ?",
    "options": [
      "Il convertit Logger vers une nouvelle interface",
      "Il hérite des méthodes de ConsoleLogger",
      "Il enveloppe un autre Logger (même interface) et augmente le message avant délégation",
      "Il crée des instances de Logger"
    ],
    "correctIndex": 2,
    "explanation": "StampLogger est transparent pour les clients Logger tout en ajoutant un comportement d’estampillage par délégation — intention Decorator, pas conversion d’interface.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "interfaces"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "```\nabstract class Builder {\n  build() { this.partA(); this.partB(); }\n  partA() {}\n  abstract partB(): void;\n}\nclass HouseBuilder extends Builder { partB() {} }\n```\n\nQuel patron garantit que partA() s’exécute toujours avant partB() ?",
    "options": [
      "Factory Method : Builder crée HouseBuilder",
      "Strategy : partB est injecté",
      "Observer : partA notifie partB",
      "Template Method : build() est le squelette fixe appelant partB fourni par la sous-classe"
    ],
    "correctIndex": 3,
    "explanation": "build() code en dur la séquence et délègue l’étape variable à la redéfinition de la sous-classe — le squelette invariant de Template Method.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "```\nclass Checkout {\n  constructor(private cart, private payments, private shipping) {}\n  place() {\n    const total = this.cart.total();\n    const id = this.payments.charge(total);\n    this.shipping.schedule(id);\n    return id;\n  }\n}\n```\n\nQuel rôle de refactoring Checkout joue-t-il pour les appelants ?",
    "options": [
      "Une facade : un point d’entrée place() unique cache l’orchestration panier/paiement/livraison",
      "Un objet Dieu absorbant les trois",
      "Un adaptateur convertissant cart vers payments",
      "Une ceinture utilitaire statique"
    ],
    "correctIndex": 0,
    "explanation": "Checkout coordonne mincement trois collaborateurs derrière une opération unique ; les appelants n’ont pas à les séquencer, ce qui est Facade plutôt qu’absorption ou conversion.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "refactoring"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "```\nclass Pricer {\n  total(items: {price:number}[]) {\n    let t = 0;\n    for (const i of items) t += i.price;\n    return t;\n  }\n}\n```\n\nExtraire la boucle dans sumPrices(items) et l’appeler depuis total() est un refactoring sûr parce que...",
    "options": [
      "Une nouvelle fonctionnalité de remise est ajoutée",
      "Le comportement observable (mêmes entrées -> même total) est inchangé ; les tests existants sur total() passent toujours",
      "La signature de total() change",
      "Les tests deviennent inutiles"
    ],
    "correctIndex": 1,
    "explanation": "L’extraction préserve exactement le comportement — la propriété de sécurité définissant le refactoring — les tests préexistants arbitrent donc la correction.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "```\nclass Processor {\n  run(o) {\n    a.update(o.x);\n    b.update(o.y);\n    c.update(o.z);\n    d.update(o.w);\n  }\n}\n```\n\nQuelle odeur est le plus probablement signalée par l’accès via o et quatre collaborateurs ?",
    "options": [
      "Code mort",
      "Obsessions pour les primitives",
      "Tendance longue méthode/envie de fonctionnalité : Processor orchestre les internes des autres au lieu de déléguer un comportement cohérent",
      "Uniquement une grande classe"
    ],
    "correctIndex": 2,
    "explanation": "Processor atteint via o les méthodes update de quatre collaborateurs, orchestrant leurs internes — territoire envie de fonctionnalité/méthode longue ; déléguer un comportement cohérent à chaque collaborateur est le remède.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "```\nclass EmailNormalizer {\n  normalize(email: string) { return email.trim().toLowerCase(); }\n}\n```\n\nQuel test convient le mieux à un test unitaire de normalize ?",
    "options": [
      "Démarrer le serveur de courrier et envoyer un mail",
      "Mocker trim() et toLowerCase()",
      "Vérifier que le fichier de classe existe",
      "expect(new EmailNormalizer().normalize('  A@B.C ')).toBe('a@b.c') — assertion entrée/sortie isolée"
    ],
    "correctIndex": 3,
    "explanation": "normalize est pur et sans dépendance : une assertion directe sur '  A@B.C ' tronqué/en minuscules vers 'a@b.c' est le test unitaire rapide et isolé idéal.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "refactoring"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "```\ninterface Clock { now(): number; }\nclass TokenService {\n  constructor(private clock: Clock) {}\n  issue() { return this.clock.now(); }\n}\n```\n\nQuelle pratique DIP-en-TypeScript est montrée ?",
    "options": [
      "TokenService dépend de l’abstraction Clock ; tout objet en forme de now() (réel ou factice) peut être fourni",
      "TokenService étend Clock",
      "issue() lit Date.now() directement",
      "Clock est un singleton"
    ],
    "correctIndex": 0,
    "explanation": "TokenService ne nomme que la forme Clock dont il a besoin et la reçoit via le constructeur — DIP exprimé avec le typage structurel, les faux peuvent donc tenir lieu du temps réel.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "```\nfunction UserBadge({ user }) {\n  const label = fetchLabel(user.id);\n  return <span>{label}</span>;\n}\n```\n\nQuelle division SRP convient à UserBadge ?",
    "options": [
      "Ajouter des branches de récupération à UserBadge",
      "Extraire la récupération dans un hook/conteneur ; UserBadge rend le label fourni",
      "Faire étendre un composant de base par UserBadge",
      "Inliner fetch dans le JSX"
    ],
    "correctIndex": 1,
    "explanation": "La récupération (raisons de données) et le rendu d’un label (raisons de présentation) sont des responsabilités distinctes ; extraire la récupération fait de UserBadge un composant purement présentationnel.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "```\nclass TransferMoney {\n  constructor(private accounts: AccountPort) {}\n  run(cmd) { return this.accounts.move(cmd.from, cmd.to, cmd.amount); }\n}\ninterface AccountPort { move(from: string, to: string, amount: number): void; }\n```\n\nQuel est le point d’architecture principal ?",
    "options": [
      "TransferMoney dépend du SQL",
      "AccountPort hérite de TransferMoney",
      "Le cas d’utilisation dépend d’un port interne (AccountPort) ; un adaptateur de base de données l’implémente à l’extérieur",
      "L’entité implémente le port"
    ],
    "correctIndex": 2,
    "explanation": "TransferMoney dépend de l’abstraction interne AccountPort ; le magasin de comptes est un adaptateur externe qui l’implémente, gardant les flèches pointant vers l’intérieur.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "```\nclass Order {\n  private status: string = 'new';\n  pay() { if (this.status !== 'new') throw new Error('state'); this.status = 'paid'; }\n  isPaid() { return this.status === 'paid'; }\n}\n```\n\nQuelle idée DDD/SOLID Order montre-t-il ?",
    "options": [
      "Un DTO exposant status en écriture directe",
      "Un dépôt",
      "Une factory",
      "Un comportement d’agrégat/entité gardant un invariant d’état (pay seulement depuis 'new') derrière un état privé"
    ],
    "correctIndex": 3,
    "explanation": "pay() garde la transition new->paid et status reste privé : Order comme racine d’agrégat protège donc son invariant de cycle de vie des écritures externes.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "```\nclass PriceService {\n  total(cart) {\n    const tax = new TaxCalculator().for(cart);\n    const fee = new Gateway().fee();\n    return cart.sum() + tax + fee;\n  }\n}\n```\n\nPourquoi PriceService est-il difficile à tester unitairement tel quel ?",
    "options": [
      "Il construit TaxCalculator et Gateway concrètement dans total() : les tests ne peuvent donc pas substituer des valeurs contrôlées",
      "Il a trop de paramètres",
      "Il renvoie un nombre",
      "Il manque une classe de base"
    ],
    "correctIndex": 0,
    "explanation": "Construire TaxCalculator et Gateway dans total() câble en dur des collaborateurs concrets, empêchant les tests de fournir des valeurs de taxe/frais connues.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "```\nclass Utils {\n  static formatDate() {}\n  static validate() {}\n  static connectDb() {}\n  static renderMenu() {}\n  static sendMail() {}\n}\n```\n\nQuel anti-patron/odeur est le plus proche ?",
    "options": [
      "Facade",
      "Classe utilitaire fourre-tout (faible cohésion / médication au fusil de chasse) : des statiques sans rapport et sans thème",
      "Collection Strategy",
      "Crochets Template"
    ],
    "correctIndex": 1,
    "explanation": "Des assistants statiques sans rapport (dates, validation, base de données, menus, courrier) dans une classe sont l’odeur fourre-tout/faible cohésion ; diviser par thème.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "```\nclass Cart {\n  total(items) {\n    let sum = 0;\n    for (const i of items) { if (i.active) sum += i.price; }\n    return sum;\n  }\n}\n```\n\nExtraire sumActive(items) pour la boucle est un exemple de...",
    "options": [
      "Ajout d’une fonctionnalité",
      "Changement de comportement pour exclure les éléments inactifs comme nouvelle règle",
      "Refactoring Extract Method : comportement préservé, intention nommée",
      "Maintenance perfective modifiant les totaux"
    ],
    "correctIndex": 2,
    "explanation": "Extraire la sommation des éléments actifs dans un assistant nommé préserve le comportement de total() tout en améliorant la lisibilité — Extract Method classique.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "```\nclass Order {\n  calculateTotal() { /* tax, shipping and discount logic in one long method */ }\n}\n```\n\nQuelle odeur et quel refactoring conviennent le mieux ?",
    "options": [
      "Code mort ; supprimer calculateTotal",
      "Envie de fonctionnalité ; déplacer la logique vers la base de données",
      "Violation LSP ; sous-classer Order",
      "Méthode longue ; extraire taxe, livraison et remise dans des méthodes/objets nommés"
    ],
    "correctIndex": 3,
    "explanation": "Une méthode mélangeant taxe, livraison et remise est une méthode longue ; extraire chaque calcul nommé conserve un comportement identique tout en le rendant lisible et testable.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  }
];
