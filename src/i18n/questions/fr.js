// Solid questions (fr), from the standalone question bank.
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
    "question": "class User {\n  saveToDatabase(user) {}\n  sendWelcomeEmail(user) {}\n}\n\nQuel principe est violé, et quelle refactorisation le corrige ?",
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
    "question": "class DiscountCalculator {\n  discount(order) {\n    if (order.type === \"VIP\") return 0.2;\n    if (order.type === \"NEW\") return 0.1;\n    return 0;\n  }\n}\n\nQuel principe est violé lorsque chaque nouveau type exige la modification de cette méthode ?",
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
    "question": "class Rectangle {\n  setWidth(w) { this.width = w; }\n}\nclass Square extends Rectangle {\n  setWidth(w) { throw new Error(\"unsupported\"); }\n}\n\nQuel principe est violé ?",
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
    "question": "interface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n\nQuel principe est violé ?",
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
    "question": "class OrderService {\n  constructor() {\n    this.repo = new SqlOrderRepository();\n  }\n}\n\nQuel principe est violé, et quelle refactorisation aide ?",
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
    "question": "class PaymentProcessor {\n  charge(amount) {}\n  formatCurrency(amount) {}\n  logAudit(message) {}\n  sendReceipt(email) {}\n}\n\nQuel concept fondateur est le plus faible dans cette classe ?",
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
    "question": "class EmailService {\n  constructor() {\n    this.client = new SmtpClient();\n    this.logger = new FileLogger();\n  }\n  send(message) {}\n}\n\nQuel problème de conception est montré ?",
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
    "question": "interface PaymentProcessor {\n  pay(amount: number): void;\n}\nclass Checkout {\n  constructor(processor: PaymentProcessor) {}\n}\n\nQue montre principalement l'interface ?",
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
    "question": "class BankAccount {\n  balance = 0;\n  withdraw(amount) { this.balance -= amount; }\n}\n\nQuel est le principal problème d'encapsulation ?",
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
    "question": "class Animal {\n  speak() {}\n}\nclass Dog extends Animal {\n  speak() { return \"woof\"; }\n}\n\nQue montre ce code ?",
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
    "question": "class Engine {\n  start() {}\n}\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n\nQue montre Car ?",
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
    "question": "interface Shape { area(): number; }\nclass Circle implements Shape { area() { return 1; } }\nclass Square implements Shape { area() { return 2; } }\nfunction total(shapes) { return shapes.reduce((sum, s) => sum + s.area(), 0); }\n\nQu'est-ce qui est montré ?",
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
    "question": "interface Readable { read(): string; }\ninterface Writable { write(text: string): void; }\nclass ReadOnlyStore implements Readable {\n  read() { return \"data\"; }\n}\n\nQuel principe reflète le fait de garder Readable séparé de Writable ?",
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
    "question": "class InvoiceService {\n  constructor(taxCalculator) { this.tax = taxCalculator; }\n}\n\nQuelle technique est utilisée ici ?",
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
    "question": "abstract class Dialog {\n  createButton() { return new Button(); }\n  render() { this.createButton(); }\n}\nclass MacDialog extends Dialog {\n  createButton() { return new MacButton(); }\n}\n\nQuel pattern est illustré ?",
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
    "question": "interface ShippingCost { calculate(order): number; }\nclass StandardShipping implements ShippingCost { calculate(order) { return 5; } }\nclass Checkout {\n  constructor(cost) { this.cost = cost; }\n}\n\nQuel pattern est montré ?",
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
    "question": "class EventBus {\n  constructor() { this.listeners = []; }\n  subscribe(fn) { this.listeners.push(fn); }\n  publish(event) { this.listeners.forEach(fn => fn(event)); }\n}\n\nQuel pattern est montré ?",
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
    "question": "interface Logger { log(message): void; }\nclass LegacyWriter { writeLine(text) {} }\nclass LoggerAdapter implements Logger {\n  constructor(legacy) { this.legacy = legacy; }\n  log(message) { this.legacy.writeLine(message); }\n}\n\nQuel pattern est montré ?",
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
    "question": "class Notifier { send(message) { console.log(message); } }\nclass SlackNotifier {\n  constructor(inner) { this.inner = inner; }\n  send(message) { this.inner.send(\"SLACK \" + message); }\n}\n\nQuel pattern est montré ?",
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
    "question": "abstract class Report {\n  build() {\n    this.load();\n    this.format();\n    this.save();\n  }\n}\nclass PdfReport extends Report { load() {} format() {} save() {} }\n\nQuel pattern est montré ?",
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
    "question": "class CheckoutFacade {\n  constructor(inventory, payment) { this.inventory = inventory; this.payment = payment; }\n  placeOrder(order) { this.inventory.reserve(order); this.payment.charge(order); }\n}\n\nQuel pattern est montré ?",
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
    "question": "const handlers = {\n  pdf: pdfHandler,\n  csv: csvHandler\n};\nfunction exportReport(kind) { return handlers[kind].render(); }\n\nQuelle refactorisation supprime le mieux un ancien switch comme celui-ci ?",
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
    "question": "class UtilityUser {\n  validateEmail() {}\n  calculateTax() {}\n  renderChart() {}\n  sendSms() {}\n}\n\nQuel code smell est le plus marqué ?",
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
    "question": "class InvoiceService {\n  constructor(clock) { this.clock = clock; }\n  isOverdue(invoice) { return this.clock.now() > invoice.due; }\n}\n\nPourquoi est-ce favorable aux tests unitaires ?",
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
    "question": "interface PaymentGateway {\n  authorize(amount: number): Promise<string>;\n  capture(id: string): Promise<void>;\n}\ndeclare const gateway: PaymentGateway;\n\nQu'est-ce que cela montre à propos de SOLID en TypeScript ?",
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
    "question": "function UserCard({ user }) {\n  const formatted = fetchCurrency(user.balance);\n  return renderTable(formatted);\n}\n\nQuel problème SOLID apparaît dans ce composant React ?",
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
    "question": "interface OrderRepository {\n  find(id: string): Promise<Order>;\n}\nclass PlaceOrder {\n  constructor(repo: OrderRepository) { this.repo = repo; }\n}\n\nQuelle idée de l'architecture propre est montrée ?",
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
    "question": "class Order {\n  #total = 0;\n  addItem(item) { this.#total += item.price; }\n  markPaid() { this.paid = true; }\n}\n\nQuelle pratique DDD est montrée ici ?",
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
    "question": "class FakeOrderRepository implements OrderRepository {\n  find(id) { return Promise.resolve(fixtures[id]); }\n}\n\nPourquoi cela soutient-il les tests et SOLID ?",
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
    "question": "class ReportService {\n  generate() {\n    const logger = new DatabaseLogger();\n    logger.write(\"report\");\n  }\n}\n\nQuel anti-pattern est présent ?",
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
    "question": "class Report {\n  loadData() {}\n  calculateTotals() {}\n  renderPdf() {}\n  uploadToS3() {}\n}\n\nQuel principe est violé ?",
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
    "question": "class Parser {\n  parse(input, kind) {\n    if (kind === \"json\") return JSON.parse(input);\n    if (kind === \"yaml\") return parseYaml(input);\n  }\n}\n\nAjouter XML exige la modification de cette classe. Quel principe est violé ?",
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
    "question": "class Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n\nQuel principe est violé ?",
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
    "question": "interface Printer { print(): void; fax(): void; scan(): void; }\nclass BasicPrinter implements Printer {\n  print() {}\n  fax() { throw new Error(\"no fax\"); }\n  scan() { throw new Error(\"no scan\"); }\n}\n\nQuel principe est violé ?",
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
    "question": "class NotificationService {\n  send(message) {\n    const sender = new EmailSender();\n    sender.deliver(message);\n  }\n}\n\nQuel principe est violé ?",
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
    "question": "class PaymentProcessor {\n  pay(amount) {}\n  formatDate(date) {}\n  writeLog(text) {}\n  sendEmail(address) {}\n}\n\nQuel concept fondateur est le plus faible ?",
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
    "question": "class OrderTotal {\n  value(order) {\n    return PaymentGateway.round(order.subtotal * order.taxRate);\n  }\n}\n\nQuel problème de couplage apparaît ?",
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
    "question": "interface Notifier {\n  send(message: string): void;\n}\nclass Checkout {\n  constructor(notifier: Notifier) {}\n}\n\nQuel est le principal bénéfice de Notifier ici ?",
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
    "question": "class Counter {\n  count = 0;\n  increment() { this.count++; }\n}\n\nQuelle refactorisation d'encapsulation est la plus appropriée ?",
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
    "question": "class Person {\n  describe() { return \"person\"; }\n}\nclass Student extends Person {\n  describe() { return \"student \" + super.describe(); }\n}\n\nQu'est-ce que cela montre ?",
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
    "question": "class Car {\n  constructor(engine) { this.engine = engine; }\n  drive() { this.engine.start(); }\n}\nconst car = new Car(new ElectricEngine());\n\nQuelles sont les deux idées montrées ?",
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
    "question": "interface Discount {\n  apply(total: number): number;\n}\nclass VipDiscount implements Discount { apply(total) { return total * 0.8; } }\nclass Checkout {\n  constructor(discount) { this.discount = discount; }\n}\n\nQu'est-ce qui est montré ?",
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
    "question": "interface ReadRepository { get(id: string): Promise<Item>; }\ninterface ListRepository { list(): Promise<Item[]>; }\nclass ItemService {\n  constructor(repo: ReadRepository & ListRepository) {}\n}\n\nQuel principe a guidé la division des interfaces ?",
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
    "question": "class ReportController {\n  constructor(renderer) { this.renderer = renderer; }\n}\nconst controller = new ReportController(new HtmlRenderer());\n\nQuelle technique est montrée ?",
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
    "question": "class Dialog {\n  createButton() { return new Button(); }\n}\nclass LinuxDialog extends Dialog {\n  createButton() { return new LinuxButton(); }\n}\n\nQuel pattern est montré ?",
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
    "question": "class Sorter {\n  constructor(strategy) { this.strategy = strategy; }\n  sort(items) { return this.strategy.sort(items); }\n}\n\nQuel pattern est montré ?",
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
    "question": "class Topic {\n  constructor() { this.subscribers = []; }\n  subscribe(fn) { this.subscribers.push(fn); }\n  publish(value) { this.subscribers.forEach(fn => fn(value)); }\n}\n\nQuel pattern est montré ?",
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
    "question": "interface Thermometer { readCelsius(): number; }\nclass FahrenheitSensor {\n  readFahrenheit() { return 72; }\n}\nclass CelsiusAdapter implements Thermometer {\n  readCelsius() { return (new FahrenheitSensor().readFahrenheit() - 32) * 5 / 9; }\n}\n\nQuel pattern est montré ?",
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
    "question": "class Service { run() { return \"base\"; } }\nclass LoggingService {\n  constructor(inner) { this.inner = inner; }\n  run() { console.log(\"run\"); return this.inner.run(); }\n}\n\nQuel pattern est montré ?",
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
    "question": "abstract class Game {\n  run() { this.setup(); this.play(); this.teardown(); }\n}\nclass Chess extends Game {\n  setup() {}\n  play() {}\n  teardown() {}\n}\n\nQuel pattern est montré ?",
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
    "question": "Comment définit-on l'injection de dépendances ?",
    "options": [
      "Transmettre des collaborateurs à un objet depuis l'extérieur",
      "Générer des classes au moment du build",
      "Stocker toutes les dépendances dans des variables globales",
      "Convertir des interfaces en classes"
    ],
    "correctIndex": 0,
    "explanation": "L'injection de dépendances fournit à un objet ses collaborateurs via des constructeurs, des setters ou des paramètres. L'objet ne construit plus lui-même ses dépendances, ce qui améliore la testabilité et la flexibilité.",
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
    "question": "class Invoice {\n  calculateTotal(items) {}\n  saveToDb() {}\n  printPdf() {}\n}\n\nQuel principe est violé, et quel refactorage le corrige ?",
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
    "question": "class Notifier {\n  send(user, channel) {\n    if (channel === \"email\") return this.email(user);\n    if (channel === \"sms\") return this.sms(user);\n  }\n}\n\nQuel principe est violé lorsqu'un canal push est ajouté ?",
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
    "question": "class ReadOnlyFile {\n  read() { return \"data\"; }\n  write(text) { throw new Error(\"read only\"); }\n}\nclass Config extends ReadOnlyFile {\n  read() { return super.read(); }\n}\n\nQue démontre cet exemple ?",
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
    "question": "interface Store {\n  read(key): string;\n  write(key, value): void;\n}\nclass Report implements Store {\n  read(k) { return k; }\n  write() { throw new Error(\"no\"); }\n}\n\nQuel principe est violé ?",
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
    "question": "class Checkout {\n  constructor() {\n    this.gateway = new StripeGateway();\n  }\n}\n\nQuel refactorage applique le mieux le DIP ?",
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
    "question": "class Utils {\n  formatDate(d) {}\n  hashPassword(p) {}\n  calculateTax(n) {}\n  connectToDb() {}\n}\n\nQuel concept est le plus faible ici ?",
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
    "question": "class OrderService {\n  place(order) {\n    const db = new SqlDatabase();\n    db.open();\n    return db.save(order);\n  }\n}\n\nQuel changement réduit le couplage ?",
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
    "question": "interface PaymentGateway {\n  charge(amount: number): Receipt;\n}\nclass Checkout {\n  pay(g: PaymentGateway) { return g.charge(10); }\n}\n\nQue démontre ce code ?",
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
    "question": "class BankAccount {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\n\nQuel refactorage améliore l'encapsulation ?",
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
    "question": "class Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n\nQuelle affirmation est exacte ?",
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
    "question": "class Car {\n  constructor(engine) { this.engine = engine; }\n  start() { return this.engine.start(); }\n}\n\nQue démontre cet exemple ?",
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
    "question": "interface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3; } }\nclass Square implements Shape { area() { return 4; } }\nconst total = shapes.reduce((s, x) => s + x.area(), 0);\n\nQu'est-ce qui est démontré ?",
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
    "question": "interface Repository<T> {\n  find(id: string): T;\n  save(item: T): void;\n}\n\nQue décrit cette interface ?",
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
    "question": "class Report {\n  constructor(formatter) {\n    this.formatter = formatter;\n  }\n}\nconst report = new Report(new CsvFormatter());\n\nQuel patron est illustré ?",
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
    "question": "abstract class Dialog {\n  abstract createButton(): Button;\n  render() { return this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n\nQuel patron est illustré ?",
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
    "question": "class Cart {\n  constructor(strategy) { this.strategy = strategy; }\n  total() { return this.strategy.compute(this.items); }\n}\ncart.strategy = new HolidayDiscount();\n\nQuel patron est illustré ?",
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
    "question": "class Store {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  change(v) { this.listeners.forEach(fn => fn(v)); }\n}\n\nQuel patron est illustré ?",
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
    "question": "interface Target { request(): string; }\nclass Legacy {\n  specificRequest() { return \"old\"; }\n}\nclass Bridge implements Target {\n  constructor(l) { this.l = l; }\n  request() { return this.l.specificRequest(); }\n}\n\nQuel patron est illustré ?",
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
    "question": "class Service {\n  run() { return \"base\"; }\n}\nclass LoggingService extends Service {\n  constructor(inner) { super(); this.inner = inner; }\n  run() { log(this.inner.run()); return this.inner.run(); }\n}\n\nQuel patron est illustré ?",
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
    "question": "abstract class Report {\n  build() { this.load(); return this.format(); }\n  abstract load(): void;\n  abstract format(): string;\n}\nclass PdfReport extends Report {\n  load() {}\n  format() { return \"pdf\"; }\n}\n\nQuel patron est illustré ?",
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
    "question": "class CheckoutFacade {\n  buy(cart) {\n    const inv = new Inventory();\n    const pay = new Payment();\n    return pay.charge(inv.reserve(cart));\n  }\n}\n\nQuel patron est illustré ?",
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
    "question": "class Price {\n  total(items) {\n    let sum = 0;\n    for (const i of items) sum += i.price;\n    return sum;\n  }\n}\n\nSi un auxiliaire est extrait et que le comportement reste identique, comment appelle-t-on cela ?",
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
    "question": "class Order {\n  a() { return this.x * this.y; }\n  b() { return this.x + this.y; }\n  c() { return this.z; }\n}\n\nQuel code smell est le plus manifeste ?",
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
    "question": "class Tax {\n  constructor(rate) { this.rate = rate; }\n  apply(n) { return n * this.rate; }\n}\ntest(\"tax\", () => expect(new Tax(0.2).apply(50)).toBe(10));\n\nPourquoi est-ce facile à tester unitairement ?",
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
    "question": "interface Logger { log(m: string): void; }\nclass Service {\n  constructor(private logger: Logger) {}\n  run() { this.logger.log(\"ok\"); }\n}\n\nQuelle pratique SOLID est visible ?",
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
    "question": "class UserCard extends Component {\n  render() {\n    return <Card><Avatar src={this.props.avatar} /><Name value={this.props.name} /></Card>;\n  }\n}\n\nQuel principe cela illustre-t-il ?",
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
    "question": "class CreateUser {\n  constructor(private repo: UserRepository) {}\n  execute(name) { return this.repo.save({ name }); }\n}\n\nPourquoi ce cas d'utilisation suit-il l'architecture propre ?",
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
    "question": "class Order {\n  private items: Item[] = [];\n  add(item) {\n    if (item.price <= 0) throw new Error(\"invalid\");\n    this.items.push(item);\n  }\n}\n\nQue montre cet exemple ?",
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
    "question": "class Notifier {\n  constructor(private sender: Sender) {}\n  notify(m) { this.sender.send(m); }\n}\ntest(\"notifies\", () => new Notifier({ send: spy }).notify(\"hi\"));\n\nQuel choix de conception permet ce test ?",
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
    "question": "class App {\n  user, cart, db, mail, tax, log, ui, cache, config;\n  run() { /* everything */ }\n}\n\nQuel anti-patron convient le mieux ?",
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
    "question": "class InvoiceService {\n  constructor() {\n    this.db = new Db();\n    this.mail = new Mailer();\n  }\n  finalize(i) { this.db.save(i); this.mail.send(i); }\n}\n\nQuelles sont les deux améliorations applicables ?",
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
    "question": "class Shipper {\n  cost(o) {\n    if (o.mode === \"air\") return 10;\n    if (o.mode === \"sea\") return 2;\n  }\n}\n\nQuel refactorage ajoute de nouveaux modes sans modifier Shipper ?",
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
    "question": "class Base {\n  run() { return 1; }\n}\nclass Child extends Base {\n  run() { throw new Error(\"nope\"); }\n}\nfunction use(b: Base) { return b.run(); }\n\nQuel est le refactorage le plus propre ?",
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
    "question": "interface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n\nQuel est le meilleur refactorage ?",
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
    "question": "class Service {\n  run() { return new MySqlRepo().all(); }\n}\n\nQuels deux patrons aident à inverser cette dépendance ?",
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
    "question": "interface Stream { write(s: string): void; }\nclass Buffered implements Stream {\n  constructor(private inner: Stream) {}\n  write(s) { this.inner.write(s.toUpperCase()); }\n}\n\nQuels deux concepts sont combinés ?",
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
    "question": "interface Renderer { draw(): string; }\nclass Legacy { paint() { return \"svg\"; } }\nclass LegacyRenderer implements Renderer {\n  draw() { return new Legacy().paint(); }\n}\nfunction show(r: Renderer) { return r.draw(); }\n\nQu'est-ce qui est démontré ?",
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
    "question": "interface Listener { changed(v: number): void; }\nclass Source {\n  private ls: Listener[] = [];\n  add(l: Listener) { this.ls.push(l); }\n  emit(v: number) { this.ls.forEach(l => l.changed(v)); }\n}\n\nQue fournit l'interface ?",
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
    "question": "abstract class Parser {\n  parse(text) {\n    const clean = this.clean(text);\n    return this.convert(clean);\n  }\n  abstract clean(t): string;\n  abstract convert(t): string;\n}\n\nQuel patron est illustré ?",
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
    "question": "interface Sort { run(a: number[]): number[]; }\nclass Sorter {\n  constructor(private s: Sort) {}\n  sort(a) { return this.s.run(a); }\n}\nconst s = new Sorter(makeSort(\"quick\"));\n\nQuels deux concepts apparaissent ?",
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
    "question": "class Cache {\n  #store = new Map();\n  get(k, inner) {\n    if (!this.#store.has(k)) this.#store.set(k, inner.get(k));\n    return this.#store.get(k);\n  }\n}\n\nQuels deux concepts apparaissent ?",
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
    "question": "class Profile {\n  updateName(n) {}\n  renderAvatar() {}\n  syncToCrm() {}\n  sendPush() {}\n}\n\nQuel refactorage améliore la cohésion ?",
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
    "question": "class Button {\n  onClick: (() => void)[] = [];\n  on(fn) { this.onClick.push(fn); }\n  click() { this.onClick.forEach(fn => fn()); }\n}\n\nPourquoi cela réduit-il le couplage ?",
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
    "question": "class Api {\n  get(path) { return this.client.request(\"GET\", path); }\n  post(path, body) { return this.client.request(\"POST\", path, body); }\n}\n\nEn quoi Api agit-il ?",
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
    "question": "class Calc {\n  getDiscount(c) {\n    if (c.count > 10) return 0.1;\n    if (c.vip) return 0.2;\n    return 0;\n  }\n  sendEmail(c) {}\n}\n\nQuel code smell et quel refactorage conviennent ?",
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
    "question": "class Settings {\n  parseConfig() {}\n  connectDb() {}\n  renderMenu() {}\n  sendAnalytics() {}\n}\n\nQuel anti-patron s'en rapproche le plus ?",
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
    "question": "class Auth {\n  login(u) {\n    const api = new RemoteApi();\n    return api.verify(u);\n  }\n}\n\nPourquoi est-ce difficile à tester unitairement ?",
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
    "question": "interface Payment {\n  capturing(): boolean;\n  amount(): number;\n}\nclass Order {\n  pay(p: Payment) { if (!p.capturing()) throw new Error(\"unpaid\"); }\n}\n\nQue modélise cet exemple ?",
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
    "question": "class SendWelcome {\n  constructor(private mailer: Mailer) {}\n  execute(email) { this.mailer.send(email); }\n}\n\nQuelle responsabilité de couche cela illustre-t-il ?",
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
    "question": "class List extends Component {\n  render() {\n    return <ul>{this.props.items.map((x, i) =>\n      <li key={i}>{this.props.renderItem(x)}</li>)}</ul>;\n  }\n}\n\nQuelle idée SOLID renderItem illustre-t-il ?",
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
    "question": "Qu'est-ce qu'un code smell ?",
    "options": [
      "Une erreur de compilation qui bloque la construction",
      "Un symptôme de surface qui peut indiquer un problème de conception plus profond",
      "Une convention de nommage obligatoire",
      "Un type de test unitaire"
    ],
    "correctIndex": 1,
    "explanation": "Un code smell est une structure récurrente qui suggère un problème, comme une longue méthode ou une chirurgie au fusil. Il signale un endroit à refactorer, pas un bogue certain.",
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
    "question": "class Report {\n  build(data) { /* format rows */ }\n  email(address) { /* send SMTP */ }\n  archive() { /* write to storage */ }\n}\n\nQuel principe est violé, et quel refactorage le corrige ?",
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
    "question": "class Shipping {\n  cost(order) {\n    if (order.type === \"air\") return 10;\n    if (order.type === \"sea\") return 4;\n  }\n}\n\nQu'est-ce qui se brise lorsqu'un troisième type d'expédition est introduit ?",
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
    "question": "class Collection {\n  add(x) { this.items.push(x); }\n}\nclass FixedCollection extends Collection {\n  add(x) { throw new Error(\"frozen\"); }\n}\n\nQue démontre cet exemple ?",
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
    "question": "interface Worker {\n  work(): void;\n  eat(): void;\n  sleep(): void;\n}\nclass Robot implements Worker { work() {} eat() {} sleep() {} }\n\nQuel principe est violé ?",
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
    "question": "class Orders {\n  constructor() {\n    this.db = new PostgresDb();\n  }\n}\n\nQuel refactorage applique le mieux le DIP ?",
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
    "question": "class Helper {\n  parseCsv(text) {}\n  rotateImage(img) {}\n  hashPassword(pwd) {}\n  connectToDb() {}\n}\n\nQuel problème de conception est le plus manifeste ?",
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
    "question": "class Cart {\n  total() { return this.db.query(\"SELECT price FROM items\") * 1.2; }\n}\n\nQuel refactorage réduit le mieux le couplage ?",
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
    "question": "interface Notifier {\n  send(message: string): void;\n}\nclass EmailNotifier implements Notifier { send(m) {} }\n\nQue fournit l'interface ?",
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
    "question": "class Wallet {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\nlet w = new Wallet();\nw.balance = -100;\n\nQuel principe est rompu ?",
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
    "question": "class Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n\nQuel problème cela illustre-t-il ?",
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
    "question": "class Engine { start() {} }\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n\nQue démontre cet exemple ?",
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
    "question": "interface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3.14; } }\nclass Square implements Shape { area() { return 4; } }\nconst s: Shape = new Circle();\ns.area();\n\nQu'est-ce qui est démontré ?",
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
    "question": "interface Cache {\n  get(k: string): string;\n  set(k: string, v: string): void;\n  clear(): void;\n}\n\nQue définit cette interface ?",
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
    "question": "class Service {\n  constructor(clock) { this.clock = clock; }\n  isExpired(t) { return this.clock.now() > t; }\n}\nconst s = new Service(new Clock());\n\nÀ quoi sert l'horloge injectée ?",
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
    "question": "abstract class Dialog {\n  abstract createButton(): Button;\n  render() { this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n\nQuel patron est illustré ?",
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
    "question": "interface Sort { run(items) {} }\nclass QuickSort implements Sort { run(items) {} }\nclass MergeSort implements Sort { run(items) {} }\nclass Table {\n  constructor(sort) { this.sort = sort; }\n}\n\nQuel est ce patron ?",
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
    "question": "class Subject {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  emit(v) { this.listeners.forEach(fn => fn(v)); }\n}\n\nQuel patron est illustré ?",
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
    "question": "interface Reader { read(): string; }\nclass LegacyApi { fetchXml() { return \"<xml/>\"; } }\nclass LegacyAdapter implements Reader {\n  read() { return this.api.fetchXml(); }\n}\n\nQuel patron est utilisé ?",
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
    "question": "interface Stream { write(s): void; }\nclass FileStream implements Stream { write(s) {} }\nclass LoggingStream implements Stream {\n  constructor(inner) { this.inner = inner; }\n  write(s) { console.log(s); this.inner.write(s); }\n}\n\nQuel patron est illustré ?",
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
    "question": "abstract class Report {\n  build() { this.header(); this.body(); this.footer(); }\n  header() {}\n  footer() {}\n  abstract body(): void;\n}\n\nQuel patron est illustré ?",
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
    "question": "class Translator {\n  constructor(db, cache, logger) {}\n  translate(text) {\n    const hit = this.cache.get(text);\n    const result = hit || this.db.lookup(text);\n    this.logger.log(text);\n    return result;\n  }\n}\n\nQuel rôle Translator joue-t-il ?",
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
    "question": "class Price {\n  value(item) {\n    let total = item.base;\n    if (item.tax) total += item.base * item.tax;\n    if (item.fee) total += item.fee;\n    return total;\n  }\n}\n\nQuel changement est un refactorage préservant le comportement ?",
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
    "question": "class Processor {\n  run(o) {\n    a.update(o.x);\n    b.update(o.y);\n    c.update(o.z);\n    d.update(o.w);\n  }\n}\n\nQuel smell est le plus probable si ce schéma de changement se répète dans de nombreuses classes ?",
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
    "question": "class Invoice {\n  total(items, tax) { return items.reduce((a, i) => a + i, 0) * (1 + tax); }\n}\n\nQu'est-ce qui rend cela facile à tester unitairement ?",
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
    "question": "type Result =\n  { ok: true; value: number } |\n  { ok: false; error: string };\nfunction show(r: Result) {\n  if (r.ok) return r.value;\n  return r.error;\n}\n\nQue démontre cet exemple ?",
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
    "question": "class UserCard extends React.Component {\n  state = { data: null };\n  componentDidMount() { fetchUser(this.props.id).then(d => this.setState({ data: d })); }\n  render() { return this.props.renderCard(this.state.data); }\n}\n\nQuel refactorage suit le mieux le SRP ?",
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
    "question": "class PlaceOrder {\n  constructor(db) { this.db = db; }\n  run(cmd) { this.db.query(\"INSERT INTO orders ...\"); }\n}\n\nQuel changement suit le mieux l'architecture propre ?",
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
    "question": "class Money {\n  constructor(amount, currency) { this.amount = amount; this.currency = currency; }\n  add(other) { return new Money(this.amount + other.amount, this.currency); }\n}\n\nQuel concept DDD cela illustre-t-il ?",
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
    "question": "class Invoice {\n  constructor() { this.gateway = new StripeGateway(); }\n  charge(amount) { return this.gateway.charge(amount); }\n}\n\nPourquoi est-ce difficile à tester unitairement, et qu'est-ce qui corrige cela ?",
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
    "question": "class Application {\n  parseCsv() {}\n  sendEmail() {}\n  renderChart() {}\n  runSql() {}\n  handleHttp() {}\n}\n\nDe quel anti-patron s'agit-il ?",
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
    "question": "class User {\n  constructor(name) { this.name = name; }\n  save() { db.save(this); }\n  toCsv() { return this.name + \",\"; }\n}\n\nQuel principe est violé ?",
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
    "question": "class Notifier {\n  send(user, channel) {\n    if (channel === \"sms\") return this.sms(user);\n    return this.email(user);\n  }\n}\n\nQuel est le refactorage favorable à l'OCP ?",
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
    "question": "class Counter {\n  inc() { this.value = this.value + 1; }\n}\nclass DownCounter extends Counter {\n  inc() { this.value = this.value - 1; }\n}\n\nQuel est le problème LSP ?",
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
    "question": "class SimplePrinter {\n  print() {}\n  scan() { throw new Error(\"no scanner\"); }\n  fax() { throw new Error(\"no fax\"); }\n}\n\nSi une interface Device exige les trois méthodes, quel principe est violé ?",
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
    "question": "class UseCase {\n  constructor() { this.repo = new SqlUserRepo(); }\n}\n\nQuelle classe doit détenir l'abstraction UserRepo ?",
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
    "question": "class Checkout {\n  pay(method, amount) {\n    if (method === \"card\") return card(amount);\n    if (method === \"cash\") return cash(amount);\n  }\n}\n\nQue démontre ce code ?",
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
    "question": "class Store {\n  constructor() { this.subscribers = []; }\n  on(fn) { this.subscribers.push(fn); }\n  set(v) { this.value = v; this.subscribers.forEach(fn => fn(v)); }\n}\n\nQuelle est la caractéristique de couplage ici ?",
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
    "question": "class Logger {\n  write(msg) { console.log(msg); }\n}\nclass TimestampLogger {\n  constructor(inner) { this.inner = inner; }\n  write(msg) { this.inner.write(Date.now() + \" \" + msg); }\n}\n\nQuel refactorage améliore la conception ?",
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
    "question": "class CheckoutFacade {\n  constructor(cart, payments, shipping, mailer) {}\n  place(order) {\n    this.cart.clear();\n    const id = this.payments.charge(order);\n    this.shipping.schedule(id);\n    this.mailer.confirm(id);\n  }\n}\n\nQuel est le principal avantage de cette classe ?",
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
    "question": "class EmailNormalizer {\n  normalize(email) {\n    return email.trim().toLowerCase();\n  }\n}\n\nQuel test convient le mieux à une approche de test unitaire ?",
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
    "question": "interface Repository {\n  get(id: string): Promise<Entity>;\n}\nclass Service {\n  constructor(private repo: Repository) {}\n  load(id: string) { return this.repo.get(id); }\n}\n\nQue démontre cet exemple ?",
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
    "question": "class UserCard extends React.Component {\n  state = { data: null };\n  componentDidMount() { fetchUser(this.props.id).then(d => this.setState({ data: d })); }\n  render() { return this.props.renderCard(this.state.data); }\n}\n\nQuel refactorage respecterait le mieux le SRP ?",
    "options": [
      "Déplacer la récupération dans le rappel renderCard",
      "Ajouter davantage de champs d'état à UserCard",
      "Supprimer componentDidMount",
      "Extraire la récupération de données dans un hook personnalisé et ne laisser à la classe que la présentation"
    ],
    "correctIndex": 3,
    "explanation": "La récupération des données et la présentation relèvent de raisons de changement distinctes. En sortant la récupération, le composant ne reste responsable que du rendu.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "class TransferMoney {\n  constructor(db) { this.db = db; }\n  run(cmd) {\n    this.db.query(\"UPDATE accounts SET ...\");\n  }\n}\n\nQuel est le principal problème architectural ?",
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
    "question": "class Order {\n  id: string;\n  status = \"new\";\n  ship() { this.status = \"shipped\"; }\n}\n\nQuel concept DDD Order représente-t-il le mieux ?",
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
    "question": "class PriceService {\n  total(cart) {\n    const tax = new TaxCalculator().for(cart);\n    const fee = new Gateway().fee();\n    return cart.sum() + tax + fee;\n  }\n}\n\nPourquoi est-ce difficile à isoler dans les tests ?",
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
    "question": "class Utils {\n  static format() {}\n  static validate() {}\n  static connect() {}\n  static render() {}\n  static send() {}\n}\n\nQuel anti-patron est le plus manifeste ?",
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
    "question": "class Cart {\n  total(items) {\n    let sum = 0;\n    for (const i of items) {\n      if (i.active) sum += i.price;\n    }\n    return sum;\n  }\n}\n\nQuel changement est un refactorage préservant le comportement ?",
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
    "question": "class Order {\n  calculateTotal() { /* tax, shipping, and discount logic in one method */ }\n}\n\nQuel smell et quel refactorage conviennent le mieux ?",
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
    "question": "class Notifier {\n  constructor() { this.client = new MailClient(); }\n}\n\nQuel changement démontre l'injection de dépendances ?",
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
    "question": "class Formatter {\n  constructor(strategy) { this.strategy = strategy; }\n  format(value) { return this.strategy(value); }\n}\nconst csv = new Formatter(v => v.join(\",\"));\n\nQue démontre cet exemple ?",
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
  }
];
