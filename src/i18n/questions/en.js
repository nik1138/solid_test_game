// Solid questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Which SOLID principle states that a class should have only one reason to change?",
    "options": [
      "Single Responsibility Principle",
      "Open/Closed Principle",
      "Interface Segregation Principle",
      "Dependency Inversion Principle"
    ],
    "correctIndex": 0,
    "explanation": "SRP focuses a class on one responsibility, so changes for different reasons are separated. It reduces the chance that one requirement change affects unrelated behavior.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Which principle says software entities should be open for extension but closed for modification?",
    "options": [
      "Liskov Substitution Principle",
      "Open/Closed Principle",
      "Interface Segregation Principle",
      "Single Responsibility Principle"
    ],
    "correctIndex": 1,
    "explanation": "OCP encourages adding new behavior through new code rather than editing stable existing code. Abstractions and polymorphism are common ways to achieve it.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "What does the Liskov Substitution Principle require of subtypes?",
    "options": [
      "They must honor the behavioral contract of their base type",
      "They must override every base method",
      "They must expose many small interfaces",
      "They must avoid all constructors"
    ],
    "correctIndex": 2,
    "explanation": "LSP says an instance of a subtype should be usable wherever its base type is expected. A subclass that weakens preconditions or violates postconditions breaks that guarantee.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Which principle warns against forcing clients to depend on interfaces they do not use?",
    "options": [
      "Dependency Inversion Principle",
      "Single Responsibility Principle",
      "Open/Closed Principle",
      "Interface Segregation Principle"
    ],
    "correctIndex": 3,
    "explanation": "ISP recommends small, role-specific interfaces instead of one fat interface. Clients then depend only on the operations that are meaningful to them.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "What is the core idea of the Dependency Inversion Principle?",
    "options": [
      "High-level and low-level modules should depend on abstractions",
      "Low-level modules should define all high-level policy",
      "Every class should inherit from a common base",
      "Interfaces should contain every possible method"
    ],
    "correctIndex": 0,
    "explanation": "DIP reverses the common direction where policy code directly imports implementation details. Both layers depend on abstractions that express the needed contract.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What does high cohesion mean in module design?",
    "options": [
      "A module depends on many other modules",
      "Elements of a module belong together around one focused purpose",
      "Methods in a module share no data",
      "Interfaces in a module are intentionally large"
    ],
    "correctIndex": 1,
    "explanation": "Cohesion measures how strongly the parts of a module belong together. High cohesion usually makes code easier to understand, test, and change.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "What does coupling measure?",
    "options": [
      "The number of unit tests in a project",
      "How much internal detail is hidden",
      "The degree of interdependence between modules",
      "The depth of an inheritance tree"
    ],
    "correctIndex": 2,
    "explanation": "Coupling describes how much modules know about or rely on each other. Lower coupling generally limits ripple effects when one module changes.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Which statement best describes abstraction?",
    "options": [
      "Storing every field as a private property",
      "Using inheritance in every domain model",
      "Adding more conditional branches to clients",
      "Hiding irrelevant details while exposing essential features"
    ],
    "correctIndex": 3,
    "explanation": "Abstraction reduces complexity by presenting a simplified view of something. It lets clients work with meaningful capabilities instead of implementation details.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "What is the main goal of encapsulation?",
    "options": [
      "Bundling state with controlled access to internal details",
      "Making all fields public for easy testing",
      "Using inheritance wherever composition is possible",
      "Splitting every class into interfaces"
    ],
    "correctIndex": 0,
    "explanation": "Encapsulation keeps implementation details behind a controlled boundary. It helps a class protect invariants and change internals without breaking clients.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Which relationship does inheritance primarily model?",
    "options": [
      "has-a",
      "is-a",
      "uses-a",
      "part-of"
    ],
    "correctIndex": 1,
    "explanation": "Inheritance models an is-a relationship where a subtype specializes a base type. Composition is usually a better fit for has-a relationships.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "A Report class loads data, calculates totals, writes PDF files, and sends email. Which principle is most directly violated?",
    "options": [
      "Open/Closed Principle",
      "Liskov Substitution Principle",
      "Single Responsibility Principle",
      "Dependency Inversion Principle"
    ],
    "correctIndex": 2,
    "explanation": "The class has several unrelated reasons to change, including persistence, formatting, and messaging. SRP would separate those responsibilities into focused collaborators.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "According to OCP, how should a new payment type usually be added?",
    "options": [
      "By editing every client that calls payment code",
      "By adding another branch to an existing switch",
      "By changing the base class constructor",
      "By adding a new implementation behind an abstraction"
    ],
    "correctIndex": 3,
    "explanation": "OCP favors extending behavior with new implementations instead of modifying stable code. Existing clients remain unchanged when they depend on an abstraction.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "abstraction"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Which rule is most closely associated with safe subtype replacement?",
    "options": [
      "Subtypes must preserve the contracts of their base types",
      "Subclasses must override every method",
      "Interfaces must contain at least five methods",
      "Modules must share global state"
    ],
    "correctIndex": 0,
    "explanation": "LSP requires that replacing a base object with a subtype object does not break correct client code. Behavioral expectations must remain intact across the hierarchy.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "A fat interface forces some clients to implement methods they never call. Which principle is violated?",
    "options": [
      "Single Responsibility Principle",
      "Interface Segregation Principle",
      "Dependency Inversion Principle",
      "Cohesion"
    ],
    "correctIndex": 1,
    "explanation": "ISP says clients should not be forced to depend on irrelevant operations. Splitting the interface into smaller roles removes unnecessary obligations.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Which dependency direction best reflects DIP?",
    "options": [
      "High-level modules import concrete low-level modules",
      "Low-level modules define all application policy",
      "Both high-level and low-level modules depend on abstractions",
      "All classes inherit from a single framework class"
    ],
    "correctIndex": 2,
    "explanation": "DIP places abstractions between policy and implementation details. This keeps high-level behavior independent of specific databases, networks, or frameworks.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "What is a common benefit of high cohesion?",
    "options": [
      "More global state",
      "Larger public APIs",
      "Stronger coupling to frameworks",
      "Easier understanding and maintenance"
    ],
    "correctIndex": 3,
    "explanation": "A cohesive module has a clear purpose and related internals. That focus usually makes behavior easier to reason about and safer to modify.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "What is a likely consequence of tight coupling?",
    "options": [
      "Changes ripple through dependent modules",
      "Tests become easier to isolate",
      "Reuse becomes simpler",
      "Contracts become unnecessary"
    ],
    "correctIndex": 0,
    "explanation": "When modules rely heavily on each other details, a change in one can require many unrelated changes. Loose coupling through contracts limits that ripple effect.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "How does a TypeScript interface support abstraction?",
    "options": [
      "It exposes every private field of a class",
      "It describes behavior clients can rely on",
      "It must compile to a runtime class",
      "It prevents polymorphism between implementations"
    ],
    "correctIndex": 1,
    "explanation": "An interface presents the observable contract without exposing implementation details. Clients can code against that contract and replace implementations safely.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "What does encapsulation most directly help protect?",
    "options": [
      "Unlimited public mutation",
      "Duplicated business rules",
      "Class invariants and valid state",
      "Mandatory inheritance depth"
    ],
    "correctIndex": 2,
    "explanation": "By restricting direct access to internals, a class can validate changes and preserve its invariants. Callers interact through intentional operations instead.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Which relationship best fits Dog and Animal in a typical domain model?",
    "options": [
      "Composition",
      "Aggregation",
      "Dependency only",
      "Inheritance"
    ],
    "correctIndex": 3,
    "explanation": "A dog is an animal, so inheritance can model the specialization. This only works when Dog honors the behavioral contract of Animal.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "What does preferring composition over inheritance mean?",
    "options": [
      "Build objects from collaborating parts",
      "Avoid all interfaces",
      "Use deeper class hierarchies",
      "Make every field static"
    ],
    "correctIndex": 0,
    "explanation": "Composition assembles behavior from smaller objects instead of deriving every variation. It often reduces rigid hierarchies and improves reuse.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "What does polymorphism allow in object-oriented code?",
    "options": [
      "One class to have many fields",
      "Different implementations to be used through a shared contract",
      "Methods to be renamed automatically at runtime",
      "Fields to become public without refactoring"
    ],
    "correctIndex": 1,
    "explanation": "Polymorphism lets client code call the same operation while different implementations provide their own behavior. This is a common foundation for OCP.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Which statement best describes an interface?",
    "options": [
      "A concrete implementation with fields",
      "A global variable container",
      "A contract of operations clients can call",
      "A factory that always returns singletons"
    ],
    "correctIndex": 2,
    "explanation": "An interface defines required operations without prescribing how they are implemented. It lets clients depend on a stable contract.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "What is dependency injection?",
    "options": [
      "Supplying dependencies from outside instead of creating them internally",
      "A special form of inheritance",
      "A technique for hiding all methods",
      "A fat interface with optional methods"
    ],
    "correctIndex": 0,
    "explanation": "Dependency injection passes collaborators into an object, often through a constructor. It supports DIP and makes substitution in tests straightforward.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "What is the primary purpose of the Factory Method pattern?",
    "options": [
      "Let creation logic be decided by a dedicated method or subtype",
      "Guarantee that no value is null",
      "Replace all inheritance with static fields",
      "Store global configuration for an application"
    ],
    "correctIndex": 0,
    "explanation": "Factory Method moves object creation behind a method so callers do not bind to concrete classes directly. Subclasses or dedicated factories can vary the created product.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "ocp"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "What does the Strategy pattern provide?",
    "options": [
      "Automatic logging for every method",
      "Interchangeable algorithms selected by a context",
      "Forced UI methods in every subclass",
      "A single global database connection"
    ],
    "correctIndex": 1,
    "explanation": "Strategy encapsulates algorithms behind a common interface. A context can switch behavior by composing a different strategy.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "polymorphism"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "What does the Observer pattern enable?",
    "options": [
      "Creating one global object for all events",
      "Converting interfaces into concrete classes",
      "Letting a subject notify registered observers",
      "Generating SQL queries automatically"
    ],
    "correctIndex": 2,
    "explanation": "Observer defines a subscription relationship where a subject broadcasts changes to observers. It helps decouple event sources from event consumers.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "What is the main goal of the Adapter pattern?",
    "options": [
      "Adding new fields to a class",
      "Creating a simplified front door",
      "Implementing a template algorithm",
      "Converting one interface into another expected by clients"
    ],
    "correctIndex": 3,
    "explanation": "Adapter translates between incompatible interfaces so existing code can collaborate. It preserves the client contract while wrapping legacy or third-party code.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "How does the Decorator pattern add behavior?",
    "options": [
      "By wrapping an object without changing its class",
      "By deleting existing behavior",
      "By turning composition into inheritance",
      "By flattening all modules into one"
    ],
    "correctIndex": 0,
    "explanation": "Decorator uses composition to wrap an object and add behavior while preserving its interface. This supports OCP because new decorators can be introduced without editing the original.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "What does the Template Method pattern define?",
    "options": [
      "A polymorphic field with no behavior",
      "The skeleton of an algorithm with steps overridden by subclasses",
      "Only interfaces and no classes",
      "An event bus with subscribers"
    ],
    "correctIndex": 1,
    "explanation": "Template Method fixes the algorithm structure in a base class and delegates variable steps to subclasses. The overall sequence stays stable while details vary.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What does the Facade pattern provide?",
    "options": [
      "It exposes every subsystem detail",
      "It requires multiple inheritance",
      "It provides a simplified interface to a complex subsystem",
      "It removes all abstractions from a module"
    ],
    "correctIndex": 2,
    "explanation": "Facade offers a narrow, easy-to-use entry point over a larger set of components. This reduces coupling between clients and subsystem internals.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "What does refactoring mean?",
    "options": [
      "Adding features without tests",
      "Rewriting code only for style",
      "Deleting tests that slow builds",
      "Improving internal structure without changing observable behavior"
    ],
    "correctIndex": 3,
    "explanation": "Refactoring changes structure while preserving behavior. SOLID principles often guide which structural improvements are worth making.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Rigid code where adding a variant requires editing many switch statements is a code smell often addressed by which idea?",
    "options": [
      "OCP and polymorphism",
      "Tighter coupling",
      "Larger concrete classes",
      "More global constants"
    ],
    "correctIndex": 0,
    "explanation": "Repeated switch statements around a type often indicate missing polymorphism. Replacing them with implementations behind a contract supports OCP.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "ocp"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Why does injecting a Clock into a service improve unit testing?",
    "options": [
      "It makes methods longer",
      "It lets tests supply deterministic time",
      "It removes the need for interfaces",
      "It increases coupling to the system clock"
    ],
    "correctIndex": 1,
    "explanation": "An injected clock is a substitutable dependency, so tests can control time precisely. Avoiding direct global time access makes behavior repeatable.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "In TypeScript, how does structural typing relate to LSP?",
    "options": [
      "Runtime types are always ignored",
      "Classes cannot implement interfaces",
      "Compatibility is based on observable structure and behavior contracts",
      "Subclasses cannot override methods"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript checks whether types expose compatible members, not whether they share a nominal base class. LSP still requires compatible runtime behavior.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "lsp"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "In React, a component that fetches data, formats currency, and renders a large table most clearly violates which principle?",
    "options": [
      "Interface Segregation Principle",
      "Adapter pattern",
      "Observer pattern",
      "Single Responsibility Principle"
    ],
    "correctIndex": 3,
    "explanation": "Data fetching, formatting, and presentation are separate reasons to change. Extracting hooks or child components can restore SRP.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "What does the clean architecture dependency rule say?",
    "options": [
      "Source code dependencies point inward toward abstractions",
      "The UI should import database implementations directly",
      "Databases should define use cases",
      "Frameworks should own business rules"
    ],
    "correctIndex": 0,
    "explanation": "Inner layers express policy and domain behavior, while outer layers contain frameworks and details. Dependencies should point toward the stable inner abstractions.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "In domain-driven design, what does a bounded context primarily provide?",
    "options": [
      "One identical model shared everywhere",
      "An explicit boundary where a particular model applies",
      "Anemic entities with no behavior",
      "Removal of domain language"
    ],
    "correctIndex": 1,
    "explanation": "A bounded context defines where a model and its ubiquitous language are valid. It prevents unrelated parts of a system from forcing one confused model.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "cohesion"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "When can tests written against an interface be reused for several implementations?",
    "options": [
      "When tests inspect private fields",
      "When implementations share a base class",
      "When substitutions satisfy the same behavioral contract",
      "When tests construct concrete classes directly"
    ],
    "correctIndex": 2,
    "explanation": "Contract-focused tests apply to any implementation that honors the same behavior. This combines unit testing with LSP-style substitutability.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "lsp"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "What characterizes the God object anti-pattern?",
    "options": [
      "Too few methods",
      "Strict interface segregation",
      "Deep inheritance with no dependencies",
      "One class holding too many responsibilities"
    ],
    "correctIndex": 3,
    "explanation": "A God object centralizes unrelated responsibilities and knowledge. It tends to have low cohesion and becomes a frequent source of coupling.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Which choice most reduces ripple effects when one business rule changes?",
    "options": [
      "Placing the rule in one cohesive class",
      "Duplicating it across controllers",
      "Adding global flags for each caller",
      "Making all classes inherit from that class"
    ],
    "correctIndex": 0,
    "explanation": "A single cohesive home for a rule limits how many modules must change. Duplication and broad inheritance usually increase coupling.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "To add a new file format without editing existing client code, which principle is most relevant?",
    "options": [
      "Interface Segregation Principle",
      "Open/Closed Principle",
      "Liskov Substitution Principle",
      "Encapsulation"
    ],
    "correctIndex": 1,
    "explanation": "OCP asks for extension points so clients keep working when formats are added. A common strategy is a shared parser interface with new implementations.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "A subclass throws an error for a base method that the base class supports. Which principle is violated?",
    "options": [
      "Single Responsibility Principle",
      "Dependency Inversion Principle",
      "Liskov Substitution Principle",
      "Interface Segregation Principle"
    ],
    "correctIndex": 2,
    "explanation": "Clients cannot safely treat the subclass as the base type when expected behavior disappears. LSP requires subtypes to preserve usable contracts.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "What is the best ISP refactor for a fat interface?",
    "options": [
      "Make every method optional",
      "Add more concrete subclasses",
      "Force all clients to implement it",
      "Split it into role-specific interfaces"
    ],
    "correctIndex": 3,
    "explanation": "Role-specific interfaces let each client depend only on what it needs. Optional methods or forced implementations hide the real design problem.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Under DIP, which dependency direction is preferred?",
    "options": [
      "Both policy and detail point toward abstractions",
      "Abstractions point toward concrete details",
      "Details point toward policy only",
      "Policies point toward frameworks"
    ],
    "correctIndex": 0,
    "explanation": "Abstractions sit between high-level policy and low-level implementation. Both sides depend on the contract rather than on each other directly.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Which symptom most clearly suggests tight coupling?",
    "options": [
      "Clear contracts between modules",
      "Easy isolated tests",
      "Many unrelated modules must change together",
      "Small public APIs"
    ],
    "correctIndex": 2,
    "explanation": "When one edit forces widespread coordinated changes, modules are probably depending on each other details. Contracts and injection can loosen those dependencies.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "How does encapsulation protect a class?",
    "options": [
      "By making all methods static",
      "By increasing inheritance depth",
      "By restricting direct access to internal state",
      "By removing all constructors"
    ],
    "correctIndex": 2,
    "explanation": "Restricted access lets the class validate transitions and keep its state consistent. Clients rely on public behavior instead of internal representation.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "What is the main difference between composition and inheritance?",
    "options": [
      "Composition cannot use interfaces",
      "Composition always uses private fields",
      "Composition removes polymorphism",
      "Composition assembles behavior from object collaborations"
    ],
    "correctIndex": 3,
    "explanation": "Composition builds a new object from other objects rather than deriving behavior through a hierarchy. It often keeps variations smaller and easier to recombine.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Constructor injection is a common form of which idea?",
    "options": [
      "Dependency injection",
      "Template Method",
      "Composition-only inheritance",
      "Observer notification"
    ],
    "correctIndex": 0,
    "explanation": "Constructor injection supplies collaborators when an object is created. It makes dependencies explicit and supports DIP by accepting abstractions.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Which statement best summarizes SOLID?",
    "options": [
      "It is a JavaScript build tool",
      "It is a set of design principles for maintainable object-oriented software",
      "It requires always using inheritance",
      "It applies only to one programming language"
    ],
    "correctIndex": 1,
    "explanation": "SOLID groups five principles that guide responsibility, extension, substitution, interfaces, and dependencies. They apply across many object-oriented languages including TypeScript.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "solid-in-react"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "class User {\n  saveToDatabase(user) {}\n  sendWelcomeEmail(user) {}\n}\n\nWhich principle is violated, and what refactor fixes it?",
    "options": [
      "OCP; split the two methods into separate subclasses",
      "LSP; make sendWelcomeEmail protected",
      "SRP; move persistence and emailing into separate collaborators",
      "ISP; add an interface containing both methods"
    ],
    "correctIndex": 2,
    "explanation": "The class has both persistence and messaging responsibilities, giving it more than one reason to change. Separating a repository from an email service keeps each responsibility cohesive.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "class DiscountCalculator {\n  discount(order) {\n    if (order.type === \"VIP\") return 0.2;\n    if (order.type === \"NEW\") return 0.1;\n    return 0;\n  }\n}\n\nWhich principle is violated when every new type requires editing this method?",
    "options": [
      "ISP; split the order type into interfaces",
      "LSP; override discount in subclasses",
      "DIP; inject a logger",
      "OCP; replace conditionals with interchangeable discount strategies"
    ],
    "correctIndex": 3,
    "explanation": "Adding a discount currently requires modifying existing logic, which breaks OCP. A shared strategy interface lets new discounts be added as new implementations.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "class Rectangle {\n  setWidth(w) { this.width = w; }\n}\nclass Square extends Rectangle {\n  setWidth(w) { throw new Error(\"unsupported\"); }\n}\n\nWhich principle is violated?",
    "options": [
      "LSP; Square is not substitutable for Rectangle",
      "SRP; geometry and errors are mixed",
      "ISP; the class needs more interfaces",
      "DIP; the subclass depends on a concrete error"
    ],
    "correctIndex": 0,
    "explanation": "Client code that accepts a Rectangle can break when given a Square because setWidth no longer works. LSP requires subtypes to preserve the base behavior.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "interface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n\nWhich principle is violated?",
    "options": [
      "SRP; work and eat are both actions",
      "ISP; Robot is forced to depend on eat",
      "DIP; Robot depends on an interface",
      "OCP; Robot cannot be extended"
    ],
    "correctIndex": 1,
    "explanation": "Robot clients should not be required to implement eating behavior. Splitting Worker into smaller role interfaces resolves the ISP violation.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "class OrderService {\n  constructor() {\n    this.repo = new SqlOrderRepository();\n  }\n}\n\nWhich principle is violated, and what refactor helps?",
    "options": [
      "OCP; add a switch for repositories",
      "LSP; subclass SqlOrderRepository",
      "DIP; inject an OrderRepository abstraction",
      "ISP; split OrderService into interfaces"
    ],
    "correctIndex": 2,
    "explanation": "OrderService directly creates a concrete low-level repository. Injecting an abstraction reverses the dependency and allows other storage implementations.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "class PaymentProcessor {\n  charge(amount) {}\n  formatCurrency(amount) {}\n  logAudit(message) {}\n  sendReceipt(email) {}\n}\n\nWhich foundation concept is weakest in this class?",
    "options": [
      "Encapsulation",
      "Inheritance",
      "Abstraction",
      "Cohesion"
    ],
    "correctIndex": 3,
    "explanation": "Charging, formatting, auditing, and messaging are weakly related responsibilities. The class has low cohesion and should be split around focused roles.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "class EmailService {\n  constructor() {\n    this.client = new SmtpClient();\n    this.logger = new FileLogger();\n  }\n  send(message) {}\n}\n\nWhat design issue is shown?",
    "options": [
      "Tight coupling to concrete infrastructure",
      "High cohesion through focused responsibilities",
      "LSP through substitution",
      "ISP through small interfaces"
    ],
    "correctIndex": 0,
    "explanation": "The service creates and owns concrete SMTP and file logging implementations. Injecting client and logger abstractions would reduce coupling.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "dip"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "interface PaymentProcessor {\n  pay(amount: number): void;\n}\nclass Checkout {\n  constructor(processor: PaymentProcessor) {}\n}\n\nWhat does the interface mainly demonstrate?",
    "options": [
      "Encapsulation of private fields",
      "Abstraction of payment behavior",
      "Inheritance from a base class",
      "A code smell called feature envy"
    ],
    "correctIndex": 1,
    "explanation": "PaymentProcessor describes the behavior Checkout needs without exposing a concrete implementation. That is abstraction expressed through an interface.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "class BankAccount {\n  balance = 0;\n  withdraw(amount) { this.balance -= amount; }\n}\n\nWhat is the main encapsulation problem?",
    "options": [
      "The withdraw method is too abstract",
      "The class should inherit from Account",
      "Public balance allows invalid external state changes",
      "The class violates OCP by having methods"
    ],
    "correctIndex": 2,
    "explanation": "Any caller can set balance directly and skip withdrawal rules. Making the field private and exposing controlled operations protects the invariant.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "class Animal {\n  speak() {}\n}\nclass Dog extends Animal {\n  speak() { return \"woof\"; }\n}\n\nWhat does this code demonstrate?",
    "options": [
      "Composition instead of inheritance",
      "A violation of ISP",
      "Dependency injection into a constructor",
      "Inheritance with an is-a relationship and overriding"
    ],
    "correctIndex": 3,
    "explanation": "Dog is a specialized Animal and redefines speak with its own behavior. The example demonstrates inheritance and method overriding.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "polymorphism"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "class Engine {\n  start() {}\n}\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n\nWhat does Car demonstrate?",
    "options": [
      "Composition by delegating to an Engine object",
      "A violation of LSP",
      "Static factory method creation",
      "A fat interface"
    ],
    "correctIndex": 0,
    "explanation": "Car is built from an Engine collaborator rather than inheriting from Engine. This is composition and delegation of behavior.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "coupling"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "interface Shape { area(): number; }\nclass Circle implements Shape { area() { return 1; } }\nclass Square implements Shape { area() { return 2; } }\nfunction total(shapes) { return shapes.reduce((sum, s) => sum + s.area(), 0); }\n\nWhat is demonstrated?",
    "options": [
      "Encapsulation through private fields",
      "Polymorphism through a shared Shape contract",
      "A Template Method algorithm",
      "Tight coupling to concrete classes"
    ],
    "correctIndex": 1,
    "explanation": "The total function does not care whether each item is a Circle or Square. It relies on the shared Shape operation, which demonstrates polymorphism.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "interface Readable { read(): string; }\ninterface Writable { write(text: string): void; }\nclass ReadOnlyStore implements Readable {\n  read() { return \"data\"; }\n}\n\nWhich principle is reflected by keeping Readable separate from Writable?",
    "options": [
      "ISP",
      "LSP",
      "SRP",
      "DIP"
    ],
    "correctIndex": 0,
    "explanation": "Clients that only read should not depend on write behavior. Separate role interfaces reflect ISP and reduce unnecessary coupling.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "class InvoiceService {\n  constructor(taxCalculator) { this.tax = taxCalculator; }\n}\n\nWhich technique is used here?",
    "options": [
      "Template Method",
      "Dependency injection",
      "Adapter conversion",
      "Inheritance reuse"
    ],
    "correctIndex": 1,
    "explanation": "taxCalculator is supplied from outside the constructor instead of being created inside the class. That is dependency injection and supports DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "abstract class Dialog {\n  createButton() { return new Button(); }\n  render() { this.createButton(); }\n}\nclass MacDialog extends Dialog {\n  createButton() { return new MacButton(); }\n}\n\nWhich pattern is illustrated?",
    "options": [
      "Factory Method",
      "Observer",
      "Decorator",
      "Facade"
    ],
    "correctIndex": 0,
    "explanation": "The base class defines a creation method that subclasses can override. That is the Factory Method pattern applied to button creation.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "inheritance"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "interface ShippingCost { calculate(order): number; }\nclass StandardShipping implements ShippingCost { calculate(order) { return 5; } }\nclass Checkout {\n  constructor(cost) { this.cost = cost; }\n}\n\nWhich pattern is demonstrated?",
    "options": [
      "Adapter",
      "Strategy",
      "Observer",
      "Template Method"
    ],
    "correctIndex": 1,
    "explanation": "ShippingCost encapsulates an algorithm behind a common contract that Checkout can accept. That is Strategy and it supports OCP.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "class EventBus {\n  constructor() { this.listeners = []; }\n  subscribe(fn) { this.listeners.push(fn); }\n  publish(event) { this.listeners.forEach(fn => fn(event)); }\n}\n\nWhich pattern is demonstrated?",
    "options": [
      "Facade",
      "Adapter",
      "Observer",
      "Factory Method"
    ],
    "correctIndex": 2,
    "explanation": "EventBus maintains subscribers and notifies them when an event is published. This is the Observer pattern with a subject and observers.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "abstraction"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "interface Logger { log(message): void; }\nclass LegacyWriter { writeLine(text) {} }\nclass LoggerAdapter implements Logger {\n  constructor(legacy) { this.legacy = legacy; }\n  log(message) { this.legacy.writeLine(message); }\n}\n\nWhich pattern is shown?",
    "options": [
      "Decorator",
      "Strategy",
      "Facade",
      "Adapter"
    ],
    "correctIndex": 3,
    "explanation": "LoggerAdapter translates the Logger interface into the LegacyWriter interface. Clients can use legacy code without depending on its incompatible method name.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "class Notifier { send(message) { console.log(message); } }\nclass SlackNotifier {\n  constructor(inner) { this.inner = inner; }\n  send(message) { this.inner.send(\"SLACK \" + message); }\n}\n\nWhich pattern is demonstrated?",
    "options": [
      "Decorator",
      "Adapter",
      "Observer",
      "Factory Method"
    ],
    "correctIndex": 0,
    "explanation": "SlackNotifier wraps another Notifier, preserves its interface, and adds behavior. This is Decorator implemented with composition.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "abstract class Report {\n  build() {\n    this.load();\n    this.format();\n    this.save();\n  }\n}\nclass PdfReport extends Report { load() {} format() {} save() {} }\n\nWhich pattern is shown?",
    "options": [
      "Observer",
      "Template Method",
      "Adapter",
      "Strategy"
    ],
    "correctIndex": 1,
    "explanation": "Report.build fixes the algorithm sequence while subclasses supply the steps. That is the Template Method pattern.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "class CheckoutFacade {\n  constructor(inventory, payment) { this.inventory = inventory; this.payment = payment; }\n  placeOrder(order) { this.inventory.reserve(order); this.payment.charge(order); }\n}\n\nWhat pattern is demonstrated?",
    "options": [
      "Decorator",
      "Adapter",
      "Facade",
      "Observer"
    ],
    "correctIndex": 2,
    "explanation": "CheckoutFacade gives clients one simple operation over several subsystem calls. That simplified entry point is the Facade pattern.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "const handlers = {\n  pdf: pdfHandler,\n  csv: csvHandler\n};\nfunction exportReport(kind) { return handlers[kind].render(); }\n\nWhich refactoring best removes an old switch statement like this?",
    "options": [
      "Move the switch into the UI",
      "Duplicate handlers per caller",
      "Add more conditions for new formats",
      "Replace the conditional with a lookup of collaborators"
    ],
    "correctIndex": 3,
    "explanation": "A handler lookup separates selection from execution and makes new formats additive. This refactoring supports OCP and polymorphism.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "ocp"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "class UtilityUser {\n  validateEmail() {}\n  calculateTax() {}\n  renderChart() {}\n  sendSms() {}\n}\n\nWhich code smell is strongest?",
    "options": [
      "God object with low cohesion",
      "Excessive use of small interfaces",
      "Correct application of SRP",
      "Pure dependency inversion"
    ],
    "correctIndex": 0,
    "explanation": "The class combines unrelated validation, tax, rendering, and messaging concerns. That God object smell is closely tied to low cohesion.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "class InvoiceService {\n  constructor(clock) { this.clock = clock; }\n  isOverdue(invoice) { return this.clock.now() > invoice.due; }\n}\n\nWhy is this unit-test friendly?",
    "options": [
      "It makes the method longer",
      "It lets tests supply deterministic time",
      "It removes all dependencies",
      "It increases coupling to the global clock"
    ],
    "correctIndex": 1,
    "explanation": "The injected clock can be replaced with a fake in tests. Deterministic dependencies make unit tests repeatable and focused.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "interface PaymentGateway {\n  authorize(amount: number): Promise<string>;\n  capture(id: string): Promise<void>;\n}\ndeclare const gateway: PaymentGateway;\n\nWhat does this show about SOLID in TypeScript?",
    "options": [
      "Classes must inherit from PaymentGateway",
      "TypeScript interfaces cannot describe async methods",
      "Interfaces express contracts that implementations satisfy structurally",
      "Promise types prevent dependency injection"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript interfaces describe required members including async methods. Implementations satisfy the contract structurally, which supports abstraction and DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "function UserCard({ user }) {\n  const formatted = fetchCurrency(user.balance);\n  return renderTable(formatted);\n}\n\nWhich SOLID issue appears in this React component?",
    "options": [
      "ISP violation from too many props",
      "LSP violation from a bad subclass",
      "Decorator misuse",
      "SRP violation from fetching, formatting, and rendering"
    ],
    "correctIndex": 3,
    "explanation": "The component combines data retrieval, formatting, and presentation. Extracting hooks, helpers, or child components separates those reasons to change.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "interface OrderRepository {\n  find(id: string): Promise<Order>;\n}\nclass PlaceOrder {\n  constructor(repo: OrderRepository) { this.repo = repo; }\n}\n\nWhich clean architecture idea is shown?",
    "options": [
      "A use case depends on an abstraction, not a database",
      "The UI owns the domain model",
      "A framework defines the business rule",
      "Low-level modules define high-level policy"
    ],
    "correctIndex": 0,
    "explanation": "PlaceOrder represents application policy and relies on an interface instead of a concrete database. The dependency points inward toward an abstraction.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "class Order {\n  #total = 0;\n  addItem(item) { this.#total += item.price; }\n  markPaid() { this.paid = true; }\n}\n\nWhich DDD practice does this show?",
    "options": [
      "Anemic domain model with public setters",
      "Domain behavior placed on the entity",
      "Repository logic inside the UI",
      "Adapter conversion of an external API"
    ],
    "correctIndex": 1,
    "explanation": "Order exposes meaningful operations that change its state instead of relying only on setters. That keeps domain behavior near the entity and helps protect invariants.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "class FakeOrderRepository implements OrderRepository {\n  find(id) { return Promise.resolve(fixtures[id]); }\n}\n\nWhy does this support tests and SOLID?",
    "options": [
      "It removes the need for assertions",
      "It depends on a concrete database",
      "A test double can substitute because it honors the same contract",
      "It makes interfaces unnecessary"
    ],
    "correctIndex": 2,
    "explanation": "The fake implements the same interface as the real repository, so clients can use it unchanged. This reflects LSP-style substitution and DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "lsp"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "class ReportService {\n  generate() {\n    const logger = new DatabaseLogger();\n    logger.write(\"report\");\n  }\n}\n\nWhich anti-pattern is present?",
    "options": [
      "Feature envy in the logger",
      "A hard-coded dependency created inside a method",
      "Correct use of Factory Method",
      "Excessive interface segregation"
    ],
    "correctIndex": 3,
    "explanation": "The service creates its own concrete logger, making the dependency hidden and hard to substitute. Injecting a Logger abstraction avoids this DIP anti-pattern.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "dip"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "class Report {\n  loadData() {}\n  calculateTotals() {}\n  renderPdf() {}\n  uploadToS3() {}\n}\n\nWhich principle is violated?",
    "options": [
      "SRP",
      "LSP",
      "ISP",
      "DIP"
    ],
    "correctIndex": 0,
    "explanation": "Loading, calculating, rendering, and uploading are separate responsibilities. Splitting them into focused collaborators gives the design one reason to change per role.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "class Parser {\n  parse(input, kind) {\n    if (kind === \"json\") return JSON.parse(input);\n    if (kind === \"yaml\") return parseYaml(input);\n  }\n}\n\nAdding XML requires editing this class. Which principle is violated?",
    "options": [
      "ISP",
      "OCP",
      "LSP",
      "Encapsulation"
    ],
    "correctIndex": 1,
    "explanation": "New parser types require modifying existing conditional logic, so the class is not closed for modification. Separate parser implementations behind a contract support OCP.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "class Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n\nWhich principle is violated?",
    "options": [
      "DIP",
      "ISP",
      "LSP",
      "SRP"
    ],
    "correctIndex": 2,
    "explanation": "Penguin cannot be used wherever Bird is expected because fly fails. LSP requires subtypes to keep the base contract usable.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "interface Printer { print(): void; fax(): void; scan(): void; }\nclass BasicPrinter implements Printer {\n  print() {}\n  fax() { throw new Error(\"no fax\"); }\n  scan() { throw new Error(\"no scan\"); }\n}\n\nWhich principle is violated?",
    "options": [
      "OCP",
      "DIP",
      "SRP",
      "ISP"
    ],
    "correctIndex": 3,
    "explanation": "BasicPrinter is forced to implement operations it cannot support. Splitting Printer into smaller capabilities resolves the ISP violation.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "class NotificationService {\n  send(message) {\n    const sender = new EmailSender();\n    sender.deliver(message);\n  }\n}\n\nWhich principle is violated?",
    "options": [
      "DIP",
      "LSP",
      "ISP",
      "OCP"
    ],
    "correctIndex": 0,
    "explanation": "NotificationService depends directly on the concrete EmailSender. Injecting a sender abstraction lets other notification channels be substituted.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "class PaymentProcessor {\n  pay(amount) {}\n  formatDate(date) {}\n  writeLog(text) {}\n  sendEmail(address) {}\n}\n\nWhich foundation concept is weakest?",
    "options": [
      "Abstraction",
      "Cohesion",
      "Inheritance",
      "Polymorphism"
    ],
    "correctIndex": 1,
    "explanation": "Payment processing, date formatting, logging, and email sending do not form one focused module. The class has low cohesion and several reasons to change.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "class OrderTotal {\n  value(order) {\n    return PaymentGateway.round(order.subtotal * order.taxRate);\n  }\n}\n\nWhat coupling problem appears?",
    "options": [
      "Too many interfaces",
      "Excessive inheritance depth",
      "A static dependency on PaymentGateway makes isolation hard",
      "Low cohesion from calculation logic only"
    ],
    "correctIndex": 2,
    "explanation": "OrderTotal depends on a concrete static gateway for rounding. That hidden dependency couples it to infrastructure and complicates isolated tests.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "unit-testing"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "interface Notifier {\n  send(message: string): void;\n}\nclass Checkout {\n  constructor(notifier: Notifier) {}\n}\n\nWhat is the main benefit of Notifier here?",
    "options": [
      "It makes Checkout inherit from Notifier",
      "It hides all Checkout fields",
      "It forces every notifier to be a class",
      "It lets Checkout depend on a behavior contract"
    ],
    "correctIndex": 3,
    "explanation": "Notifier expresses what Checkout needs without naming a concrete delivery mechanism. This abstraction supports DIP and substitution.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "dip"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "class Counter {\n  count = 0;\n  increment() { this.count++; }\n}\n\nWhat encapsulation refactor is most appropriate?",
    "options": [
      "Make count private and expose a read-only getter",
      "Make increment static",
      "Remove the class and use globals",
      "Add a second public count field"
    ],
    "correctIndex": 0,
    "explanation": "A private field prevents callers from setting arbitrary values. A getter can still expose the count without allowing uncontrolled mutation.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "refactoring"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "class Person {\n  describe() { return \"person\"; }\n}\nclass Student extends Person {\n  describe() { return \"student \" + super.describe(); }\n}\n\nWhat does this demonstrate?",
    "options": [
      "Composition with delegation",
      "Inheritance with overriding and reuse",
      "A violation of DIP",
      "An Adapter for Person"
    ],
    "correctIndex": 1,
    "explanation": "Student derives from Person and reuses the base describe result through super. The example shows inheritance and method overriding.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "polymorphism"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "class Car {\n  constructor(engine) { this.engine = engine; }\n  drive() { this.engine.start(); }\n}\nconst car = new Car(new ElectricEngine());\n\nWhich two ideas are shown?",
    "options": [
      "Inheritance and Adapter",
      "ISP and Template Method",
      "Composition and dependency injection",
      "Observer and Factory Method"
    ],
    "correctIndex": 2,
    "explanation": "Car contains an Engine collaborator rather than inheriting from it, and the engine is passed in from outside. That shows composition together with dependency injection.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "dependency-injection"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "interface Discount {\n  apply(total: number): number;\n}\nclass VipDiscount implements Discount { apply(total) { return total * 0.8; } }\nclass Checkout {\n  constructor(discount) { this.discount = discount; }\n}\n\nWhat is demonstrated?",
    "options": [
      "Adapter conversion",
      "Template Method inheritance",
      "Observer notification",
      "Polymorphism through an interchangeable strategy"
    ],
    "correctIndex": 3,
    "explanation": "Checkout depends on the Discount contract and can accept any implementation. This is polymorphism used as a Strategy.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "strategy"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "interface ReadRepository { get(id: string): Promise<Item>; }\ninterface ListRepository { list(): Promise<Item[]>; }\nclass ItemService {\n  constructor(repo: ReadRepository & ListRepository) {}\n}\n\nWhich principle guided the interface split?",
    "options": [
      "ISP",
      "LSP",
      "OCP",
      "DIP"
    ],
    "correctIndex": 0,
    "explanation": "Reading one item and listing items are separate client roles. Keeping them as separate interfaces follows ISP and makes dependencies more precise.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "class ReportController {\n  constructor(renderer) { this.renderer = renderer; }\n}\nconst controller = new ReportController(new HtmlRenderer());\n\nWhich technique is shown?",
    "options": [
      "Factory Method",
      "Constructor injection",
      "Template Method",
      "Adapter wrapping"
    ],
    "correctIndex": 1,
    "explanation": "The renderer dependency is passed into the constructor when the controller is created. That is constructor injection and supports DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "class Dialog {\n  createButton() { return new Button(); }\n}\nclass LinuxDialog extends Dialog {\n  createButton() { return new LinuxButton(); }\n}\n\nWhich pattern is shown?",
    "options": [
      "Observer",
      "Decorator",
      "Factory Method",
      "Strategy"
    ],
    "correctIndex": 2,
    "explanation": "A base class defines a creation method and a subclass changes the product. That is the Factory Method pattern.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "inheritance"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "class Sorter {\n  constructor(strategy) { this.strategy = strategy; }\n  sort(items) { return this.strategy.sort(items); }\n}\n\nWhich pattern is demonstrated?",
    "options": [
      "Adapter",
      "Observer",
      "Facade",
      "Strategy"
    ],
    "correctIndex": 3,
    "explanation": "Sorter delegates sorting to an injected strategy object. New algorithms can be introduced without changing Sorter, which also supports OCP.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "class Topic {\n  constructor() { this.subscribers = []; }\n  subscribe(fn) { this.subscribers.push(fn); }\n  publish(value) { this.subscribers.forEach(fn => fn(value)); }\n}\n\nWhich pattern is demonstrated?",
    "options": [
      "Observer",
      "Adapter",
      "Factory Method",
      "Template Method"
    ],
    "correctIndex": 0,
    "explanation": "Topic keeps a list of subscribers and broadcasts published values to them. This is the Observer pattern.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "abstraction"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "interface Thermometer { readCelsius(): number; }\nclass FahrenheitSensor {\n  readFahrenheit() { return 72; }\n}\nclass CelsiusAdapter implements Thermometer {\n  readCelsius() { return (new FahrenheitSensor().readFahrenheit() - 32) * 5 / 9; }\n}\n\nWhich pattern is shown?",
    "options": [
      "Decorator",
      "Adapter",
      "Facade",
      "Observer"
    ],
    "correctIndex": 1,
    "explanation": "CelsiusAdapter translates Fahrenheit readings into the Celsius interface clients expect. That compatibility translation is the Adapter pattern.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "abstraction"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "class Service { run() { return \"base\"; } }\nclass LoggingService {\n  constructor(inner) { this.inner = inner; }\n  run() { console.log(\"run\"); return this.inner.run(); }\n}\n\nWhich pattern is demonstrated?",
    "options": [
      "Observer",
      "Factory Method",
      "Decorator",
      "Template Method"
    ],
    "correctIndex": 2,
    "explanation": "LoggingService wraps another Service, adds logging, and preserves the run operation. This is Decorator implemented through composition.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "abstract class Game {\n  run() { this.setup(); this.play(); this.teardown(); }\n}\nclass Chess extends Game {\n  setup() {}\n  play() {}\n  teardown() {}\n}\n\nWhich pattern is demonstrated?",
    "options": [
      "Strategy",
      "Adapter",
      "Observer",
      "Template Method"
    ],
    "correctIndex": 3,
    "explanation": "Game defines the fixed run sequence and Chess supplies the concrete steps. That is the Template Method pattern.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "What is the primary criterion SRP uses to decide whether a class should be split?",
    "options": [
      "The number of public methods it exposes",
      "Whether it has more than one reason to change",
      "The count of its unit tests",
      "Whether it implements an interface"
    ],
    "correctIndex": 1,
    "explanation": "SRP says a class should have only one reason to change, meaning one actor or concern drives its modifications. Multiple unrelated reasons to change signal that responsibilities should be separated.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Which change pattern best demonstrates the Open/Closed Principle?",
    "options": [
      "Adding a new if branch to an existing dispatcher",
      "Renaming a method used by all callers",
      "Adding a new subclass without editing existing client code",
      "Moving all logic into a single factory"
    ],
    "correctIndex": 2,
    "explanation": "OCP asks that software entities be open for extension but closed for modification. New behavior should arrive as new code, leaving tested existing code untouched.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "polymorphism"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Under LSP, what must a subclass preserve when replacing its base type?",
    "options": [
      "Exactly the same private field names",
      "The ability to throw new exceptions freely",
      "A larger public surface area",
      "The base behavioral contract including postconditions"
    ],
    "correctIndex": 3,
    "explanation": "LSP requires objects of a subtype to be usable wherever the base type is expected. That means honoring preconditions, postconditions, and invariants of the base contract.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "What problem does ISP address with a large general-purpose interface?",
    "options": [
      "Clients must implement methods they never use",
      "Subclasses cannot override any method",
      "Dependencies become too abstract to test",
      "Compilation becomes faster"
    ],
    "correctIndex": 0,
    "explanation": "ISP recommends many small, client-specific interfaces over one fat interface. Splitting by role prevents clients from depending on operations that are irrelevant to them.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "In Dependency Inversion, what should high-level policy modules depend on?",
    "options": [
      "Concrete database drivers",
      "Low-level utility classes",
      "Abstractions owned by the policy layer",
      "The concrete classes they instantiate"
    ],
    "correctIndex": 2,
    "explanation": "DIP says high-level modules should not depend on low-level modules; both should depend on abstractions. Keeping the abstraction near the policy layer makes business rules independent of infrastructure.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Which design change most directly increases cohesion in a module?",
    "options": [
      "Grouping only functions that serve one purpose",
      "Adding more dependencies to it",
      "Moving unrelated helpers into it",
      "Making every field public"
    ],
    "correctIndex": 0,
    "explanation": "Cohesion measures how strongly the elements of a module belong together. A module focused on one purpose is easier to understand and less likely to need frequent changes.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Why is tight coupling between modules considered harmful?",
    "options": [
      "It makes unit tests slower to compile",
      "It forces all classes to implement interfaces",
      "It guarantees low cohesion",
      "It propagates changes and makes isolated testing hard"
    ],
    "correctIndex": 3,
    "explanation": "High coupling means modules rely on internal details of one another. A change in one module then ripples through others, and isolated tests become difficult.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "abstraction"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "What is the main benefit of abstraction in object-oriented design?",
    "options": [
      "It removes the need for documentation",
      "It hides irrelevant details behind a meaningful contract",
      "It makes classes larger",
      "It eliminates all bugs"
    ],
    "correctIndex": 1,
    "explanation": "Abstraction presents a simplified view of a concept while concealing implementation details. Clients can reason about capabilities instead of mechanics.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Which practice best expresses encapsulation?",
    "options": [
      "Making all fields public",
      "Inheriting from every base class",
      "Duplicating state in each method",
      "Keeping state private and exposing controlled methods"
    ],
    "correctIndex": 3,
    "explanation": "Encapsulation bundles state with behavior and restricts direct access to internals. Controlled accessors can enforce invariants and reduce invalid states.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "abstraction"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "What is a key drawback of deep inheritance hierarchies?",
    "options": [
      "They remove all code reuse",
      "They make behavior depend on a long chain of parent implementations",
      "They prevent method overriding",
      "They automatically violate SRP"
    ],
    "correctIndex": 1,
    "explanation": "Inheritance reuses code but couples a subclass to its ancestors' details. Deep chains make behavior hard to trace and fragile when a parent changes.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "coupling"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "How does composition typically compare with inheritance for reuse?",
    "options": [
      "It copies parent fields into each subclass",
      "It requires every object to share a base class",
      "It assembles objects that delegate to each other",
      "It forbids interfaces"
    ],
    "correctIndex": 2,
    "explanation": "Composition builds complex behavior by combining simpler objects and delegating work to them. It keeps collaborators replaceable and avoids binding a class to a fixed parent.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "coupling"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "What enables polymorphic dispatch at a call site?",
    "options": [
      "A variable typed as an abstraction whose runtime object supplies the implementation",
      "A switch statement over every possible type",
      "A public field holding the class name",
      "A constructor that creates all variants"
    ],
    "correctIndex": 0,
    "explanation": "Polymorphism lets the same call behave differently depending on the runtime type behind an abstraction. Dispatch removes the need for type-checking branches at the call site.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "What does an interface primarily define in TypeScript?",
    "options": [
      "Concrete field values for every implementer",
      "A structural contract of members a value must provide",
      "The order of method execution",
      "A fixed allocation of memory"
    ],
    "correctIndex": 1,
    "explanation": "A TypeScript interface describes the shape a value must have without supplying implementation. TypeScript uses structural typing, so any matching shape satisfies it.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "What is dependency injection?",
    "options": [
      "Passing collaborators into an object from outside",
      "Generating classes at build time",
      "Storing all dependencies in global variables",
      "Converting interfaces into classes"
    ],
    "correctIndex": 0,
    "explanation": "Dependency injection supplies an object with its collaborators through constructors, setters, or parameters. The object no longer constructs its own dependencies, which improves testability and flexibility.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "What does the Factory Method pattern delegate to subclasses?",
    "options": [
      "The storage of all product state",
      "The validation of every method argument",
      "The logging of every call",
      "The decision of which concrete product to create"
    ],
    "correctIndex": 3,
    "explanation": "Factory Method defines an interface for creating an object but lets subclasses decide which class to instantiate. Creation policy can vary without changing the client that calls the factory.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Which pattern encapsulates a family of interchangeable algorithms behind a common interface?",
    "options": [
      "Adapter",
      "Strategy",
      "Observer",
      "Facade"
    ],
    "correctIndex": 1,
    "explanation": "Strategy defines a family of algorithms and makes them interchangeable through a shared interface. The context delegates work to the selected strategy instead of branching on type.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "In the Observer pattern, how does a subject notify dependents?",
    "options": [
      "By calling a shared notification method on registered observers",
      "By subclassing every observer",
      "By storing all state inside each observer",
      "By throwing an exception"
    ],
    "correctIndex": 0,
    "explanation": "A subject maintains a list of observers and invokes a common update operation when its state changes. This keeps the subject decoupled from concrete observer classes.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "What is the main purpose of the Adapter pattern?",
    "options": [
      "To add new behavior dynamically to an object",
      "To create objects without specifying concrete classes",
      "To translate one interface into another that clients expect",
      "To define a skeleton algorithm in a base class"
    ],
    "correctIndex": 2,
    "explanation": "Adapter wraps an object and exposes the interface clients need, translating calls as necessary. It lets incompatible classes collaborate without changing either one.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "How does the Decorator pattern add responsibilities to an object?",
    "options": [
      "By editing the class source for each feature",
      "By inheriting from every possible combination",
      "By making all methods static",
      "By wrapping it with objects that implement the same interface"
    ],
    "correctIndex": 3,
    "explanation": "Decorators wrap a component and forward calls while adding behavior before or after. Because they share the component interface, decorators can be stacked in arbitrary combinations.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "What defines the skeleton of an algorithm in the Template Method pattern?",
    "options": [
      "A factory that returns a product",
      "A base-class method calling overridable hook steps",
      "An interface with only one method",
      "A client-side switch statement"
    ],
    "correctIndex": 1,
    "explanation": "Template Method puts the invariant algorithm structure in a base method and delegates variable steps to subclasses. The overall sequence stays fixed while individual steps vary.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "What does a Facade provide in a complex subsystem?",
    "options": [
      "A simplified unified entry point",
      "A full replacement for every subsystem class",
      "A guarantee of zero coupling",
      "A mechanism for dynamic method addition"
    ],
    "correctIndex": 0,
    "explanation": "A Facade offers a higher-level interface that makes a subsystem easier to use. Clients avoid depending on the internal classes of that subsystem.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Which definition of refactoring is most accurate?",
    "options": [
      "Adding features while restructuring at the same time",
      "Rewriting a program in a new language",
      "Restructuring code without changing its observable behavior",
      "Deleting all comments and tests"
    ],
    "correctIndex": 2,
    "explanation": "Refactoring improves internal structure while preserving external behavior. Small behavior-preserving steps keep the code working throughout the change.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "What is a code smell?",
    "options": [
      "A runtime exception thrown by a library",
      "A mandatory naming convention",
      "A compiler warning about syntax",
      "A surface indication of a possible deeper design problem"
    ],
    "correctIndex": 3,
    "explanation": "A code smell is a symptom in source code that may indicate a deeper design issue. It signals a place to investigate rather than a definite bug.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "anti-patterns"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Which property is most characteristic of a good unit test?",
    "options": [
      "It exercises the whole system at once",
      "It depends on a live production database",
      "It tests a small unit in isolation with fast feedback",
      "It avoids all assertions"
    ],
    "correctIndex": 2,
    "explanation": "A unit test focuses on a small piece of code and runs independently of slow external resources. Fast, isolated tests make failures easy to localize.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Why is TypeScript well suited to applying SOLID principles?",
    "options": [
      "Its static types and interfaces make contracts explicit",
      "It forbids interfaces entirely",
      "It has no concept of modules",
      "It requires every class to be abstract"
    ],
    "correctIndex": 0,
    "explanation": "TypeScript interfaces and type aliases let teams express abstractions directly in code. Structural typing and access modifiers help enforce design boundaries.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "How does SRP apply to a React component with data fetching, formatting, and rendering?",
    "options": [
      "React components are exempt from SRP",
      "Move everything into a single custom hook",
      "Use class components exclusively",
      "Split concerns into hooks or child components with focused roles"
    ],
    "correctIndex": 3,
    "explanation": "A component that fetches, transforms, and renders has several reasons to change. Extracting hooks for data concerns and presentational children keeps each piece focused.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "What is the central dependency rule of Clean Architecture?",
    "options": [
      "All layers import the framework layer",
      "Dependencies point from inner business rules toward outer frameworks",
      "Outer frameworks define use cases",
      "The UI layer owns domain entities"
    ],
    "correctIndex": 1,
    "explanation": "Clean Architecture requires source code dependencies to point inward. Business rules know nothing about frameworks, databases, or UI details.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "In domain-driven design, what is an aggregate?",
    "options": [
      "A database view over all tables",
      "A UI component library",
      "A cluster of entities treated as one unit for consistency",
      "A build pipeline stage"
    ],
    "correctIndex": 2,
    "explanation": "An aggregate groups related entities and value objects with a root that enforces invariants. It defines the boundary within which consistency rules apply.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "How does DIP typically make unit testing easier?",
    "options": [
      "It lets tests substitute lightweight fakes for real collaborators",
      "It removes the need for assertions",
      "It forces tests to use production databases",
      "It makes every method static"
    ],
    "correctIndex": 0,
    "explanation": "Depending on abstractions allows tests to inject stubs or mocks instead of slow external systems. This keeps tests fast and deterministic.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dip"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "What is the \"God object\" anti-pattern?",
    "options": [
      "An object with a single tiny method",
      "A class that centralizes most of a system's responsibilities",
      "An object created only once",
      "A well-factored value object"
    ],
    "correctIndex": 1,
    "explanation": "A God object hoards too much state and behavior, violating SRP and cohesion. It becomes a bottleneck for changes and hard to test in isolation.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "A class parses CSV, validates rows, and writes to a database. Which pair of concepts best describes the problem?",
    "options": [
      "High coupling and an LSP violation",
      "ISP and a Factory Method violation",
      "Low cohesion and an SRP violation",
      "Encapsulation and a Decorator violation"
    ],
    "correctIndex": 2,
    "explanation": "Parsing, validating, and persisting are separate concerns, so the class has low cohesion. SRP asks that these reasons to change be handled by separate components.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Which mechanism most directly supports OCP when adding a new notification channel?",
    "options": [
      "Adding another case to a channel switch",
      "Editing the notifier base class",
      "Hard-coding the channel name in the client",
      "Registering a new implementation of a notifier interface"
    ],
    "correctIndex": 3,
    "explanation": "Registering a new implementation extends behavior without modifying existing dispatch code. Polymorphism lets the client treat all channels uniformly.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "polymorphism"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "An interface promises that find returns null when nothing matches. Which implementation breaks LSP?",
    "options": [
      "One that throws for no match",
      "One that returns null for no match",
      "One that returns a found object",
      "One that caches results"
    ],
    "correctIndex": 0,
    "explanation": "Throwing instead of returning null violates the documented postcondition of find. Callers written against the interface may not handle the exception.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "interfaces"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "What is the most direct fix for a fat ReaderWriter interface used by read-only clients?",
    "options": [
      "Add more methods to it",
      "Make all methods optional",
      "Inherit it from a larger interface",
      "Split it into Reader and Writer interfaces"
    ],
    "correctIndex": 3,
    "explanation": "Splitting the interface by role lets read-only clients depend only on reading. Optional methods would hide the real capability requirements instead of clarifying them.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Which constructor best follows DIP for an OrderService that needs storage?",
    "options": [
      "constructor() { this.repo = new SqlRepo(); }",
      "constructor(repo: OrderRepository) { this.repo = repo; }",
      "constructor() { this.repo = globalRepo; }",
      "constructor() { this.sql = createSql(); }"
    ],
    "correctIndex": 1,
    "explanation": "Accepting an OrderRepository abstraction lets callers supply any storage implementation. The other options bind the service to a concrete or global dependency.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "A Car needs an Engine that can be swapped at runtime. Which approach fits best?",
    "options": [
      "Inherit from Engine",
      "Copy Engine methods into Car",
      "Hold an Engine instance and delegate to it",
      "Make Car a subclass of every engine type"
    ],
    "correctIndex": 2,
    "explanation": "Composition allows the engine to be replaced without changing the Car class. Inheritance would fix the relationship at compile time and expose engine internals.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Which pattern lets a pricing service add new rules without editing its core class?",
    "options": [
      "Strategy",
      "Template Method",
      "Adapter",
      "Facade"
    ],
    "correctIndex": 0,
    "explanation": "Strategy moves each pricing rule into an interchangeable implementation behind a shared interface. New rules are added as new classes, keeping the core closed for modification.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "What coupling benefit does Observer provide?",
    "options": [
      "It removes all state from the subject",
      "Observers must inherit from the subject",
      "The subject depends only on an observer abstraction, not concrete observers",
      "It merges subject and observer into one class"
    ],
    "correctIndex": 2,
    "explanation": "The subject knows only a minimal observer contract and maintains a registration list. New observers can be added without changing the subject.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "A legacy API returns getPrice() while clients expect price(). Which pattern bridges the gap?",
    "options": [
      "Decorator",
      "Adapter",
      "Observer",
      "Strategy"
    ],
    "correctIndex": 1,
    "explanation": "An Adapter exposes price() and internally calls getPrice(). The legacy API remains unchanged while clients see the interface they expect.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Which pattern builds features like caching and logging by stacking wrappers?",
    "options": [
      "Adapter",
      "Factory Method",
      "Facade",
      "Decorator"
    ],
    "correctIndex": 3,
    "explanation": "Decorators implement the same interface as the wrapped component and delegate calls while adding behavior. Stacking wrappers is a form of composition.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Which pattern fixes the order of steps in a base class and lets subclasses override individual steps?",
    "options": [
      "Template Method",
      "Strategy",
      "Adapter",
      "Observer"
    ],
    "correctIndex": 0,
    "explanation": "Template Method defines the algorithm skeleton in a base class and calls overridable step methods. The invariant sequence stays in one place.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "What does Factory Method encapsulate?",
    "options": [
      "The sequence of UI events",
      "All logging output",
      "The choice of concrete product to instantiate",
      "The entire domain model"
    ],
    "correctIndex": 2,
    "explanation": "Factory Method hides which concrete class is created behind a creation method. Clients depend on the product abstraction rather than a specific constructor.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "encapsulation"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Which pattern reduces client knowledge of many subsystem classes?",
    "options": [
      "Decorator",
      "Facade",
      "Observer",
      "Factory Method"
    ],
    "correctIndex": 1,
    "explanation": "A Facade presents one simplified interface in front of a subsystem. Clients interact with that abstraction instead of learning every internal class.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Why are code smells useful during refactoring?",
    "options": [
      "They prove a bug exists",
      "They replace the need for tests",
      "They are generated by compilers",
      "They flag areas worth inspecting for design problems"
    ],
    "correctIndex": 3,
    "explanation": "Code smells are indicators, not certainties, that a design may need attention. Refactoring uses them as candidates for improvement while tests protect behavior.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Why does high coupling make unit tests harder to write?",
    "options": [
      "Tests must set up many collaborators or real infrastructure",
      "Tests cannot use assertions",
      "Classes stop compiling",
      "Interfaces become illegal"
    ],
    "correctIndex": 0,
    "explanation": "Tightly coupled code drags dependencies into every test fixture. Reducing coupling or injecting fakes lets tests focus on a single unit.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "coupling"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "How does Clean Architecture keep business rules independent of frameworks?",
    "options": [
      "By importing the framework in every use case",
      "By storing all logic in controllers",
      "By placing abstractions so dependencies point inward",
      "By removing all interfaces"
    ],
    "correctIndex": 2,
    "explanation": "The dependency rule makes inner layers unaware of outer details. DIP supplies interfaces that let use cases declare what they need without importing infrastructure.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Why does an aggregate support cohesive domain modeling?",
    "options": [
      "It spreads invariants across the whole application",
      "It groups related invariants under one consistency boundary",
      "It removes entities entirely",
      "It maps one class to every database table"
    ],
    "correctIndex": 1,
    "explanation": "An aggregate keeps related entities and rules together under a root. That boundary makes invariants easier to enforce and the model more cohesive.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "cohesion"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Which statement correctly relates anti-patterns to code smells?",
    "options": [
      "An anti-pattern is a documented bad solution; a smell is a warning sign",
      "They are identical terms",
      "Smells always cause runtime failures",
      "Anti-patterns are always intentional"
    ],
    "correctIndex": 0,
    "explanation": "A code smell is a surface symptom that may hint at a deeper problem. An anti-pattern is a repeated, ineffective solution to a recurring problem.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Which TypeScript feature best expresses DIP at a compile-time boundary?",
    "options": [
      "The any type",
      "A global variable",
      "A numeric enum",
      "An interface describing the dependency contract"
    ],
    "correctIndex": 3,
    "explanation": "An interface captures the contract that both high-level code and implementations agree on. TypeScript checks that injected objects satisfy it.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Which React approach best favors composition over inheritance?",
    "options": [
      "Creating deep subclasses of a base component",
      "Building screens from small components that accept children and props",
      "Putting all state in one global module",
      "Duplicating components for each variation"
    ],
    "correctIndex": 1,
    "explanation": "React component model encourages assembling behavior from small pieces that communicate through props and children. This avoids fragile inheritance chains.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "class Invoice {\n  calculateTotal(items) {}\n  saveToDb() {}\n  printPdf() {}\n}\n\nWhich principle is violated, and what refactor fixes it?",
    "options": [
      "LSP; override each method in a subclass",
      "SRP; extract persistence and PDF rendering into separate services",
      "OCP; add a switch for output formats",
      "ISP; add an interface with all three methods"
    ],
    "correctIndex": 1,
    "explanation": "The class changes for pricing, storage, and rendering reasons. Splitting those concerns into collaborators leaves Invoice focused on pricing.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "class Notifier {\n  send(user, channel) {\n    if (channel === \"email\") return this.email(user);\n    if (channel === \"sms\") return this.sms(user);\n  }\n}\n\nWhich principle is violated when a push channel is added?",
    "options": [
      "ISP; split the user model",
      "LSP; make Notifier abstract",
      "OCP; replace branches with interchangeable notifier strategies",
      "DIP; inject a logger"
    ],
    "correctIndex": 2,
    "explanation": "Every new channel requires editing send, so the class is not closed for modification. Strategies with a common interface let new channels be added as new classes.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "class ReadOnlyFile {\n  read() { return \"data\"; }\n  write(text) { throw new Error(\"read only\"); }\n}\nclass Config extends ReadOnlyFile {\n  read() { return super.read(); }\n}\n\nWhat does this demonstrate?",
    "options": [
      "LSP violation; the base promises write but Config cannot support it",
      "ISP; Config should implement a smaller interface",
      "OCP; Config extends without editing",
      "SRP; reading and writing are separate"
    ],
    "correctIndex": 0,
    "explanation": "A Config instance is not safely substitutable where ReadOnlyFile is expected because write throws. A narrower read-only abstraction fixes the contract mismatch.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "interface Store {\n  read(key): string;\n  write(key, value): void;\n}\nclass Report implements Store {\n  read(k) { return k; }\n  write() { throw new Error(\"no\"); }\n}\n\nWhich principle is violated?",
    "options": [
      "SRP; Report has too many fields",
      "DIP; Report depends on an interface",
      "OCP; Report cannot be extended",
      "ISP; split Store into Reader and Writer roles"
    ],
    "correctIndex": 3,
    "explanation": "Report is forced to implement operations it cannot support. Splitting the interface by role removes those irrelevant requirements.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "class Checkout {\n  constructor() {\n    this.gateway = new StripeGateway();\n  }\n}\n\nWhich refactor best applies DIP?",
    "options": [
      "Subclass StripeGateway in Checkout",
      "Add a switch over gateway names",
      "Inject a PaymentGateway interface into the constructor",
      "Move the constructor logic into a static method"
    ],
    "correctIndex": 2,
    "explanation": "Checkout currently depends on a concrete payment provider. Injecting an abstraction makes the high-level service independent of that low-level detail.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "class Utils {\n  formatDate(d) {}\n  hashPassword(p) {}\n  calculateTax(n) {}\n  connectToDb() {}\n}\n\nWhich concept is weakest here?",
    "options": [
      "Encapsulation",
      "Cohesion",
      "Polymorphism",
      "Inheritance"
    ],
    "correctIndex": 1,
    "explanation": "The methods address unrelated concerns, so the class has low cohesion. Focused helper classes would be easier to locate and maintain.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "class OrderService {\n  place(order) {\n    const db = new SqlDatabase();\n    db.open();\n    return db.save(order);\n  }\n}\n\nWhich change reduces coupling?",
    "options": [
      "Inject a preconfigured repository instead of creating SqlDatabase inside place",
      "Add more calls to db.open",
      "Make place static",
      "Copy the database code into Order"
    ],
    "correctIndex": 0,
    "explanation": "Constructing SqlDatabase inside place binds the service to one implementation. Injecting a repository removes that direct dependency and simplifies tests.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "dependency-injection"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "interface PaymentGateway {\n  charge(amount: number): Receipt;\n}\nclass Checkout {\n  pay(g: PaymentGateway) { return g.charge(10); }\n}\n\nWhat does this code demonstrate?",
    "options": [
      "Encapsulation of private fields",
      "Inheritance from a base gateway",
      "A code smell with no benefit",
      "Abstraction: Checkout depends on a contract, not a provider"
    ],
    "correctIndex": 3,
    "explanation": "The interface hides provider-specific details behind a small contract. Checkout expresses what it needs without knowing how charging works.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "class BankAccount {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\n\nWhich refactor improves encapsulation?",
    "options": [
      "Make balance public and readonly",
      "Make balance private and validate withdrawals",
      "Remove the withdraw method",
      "Store balance in a global variable"
    ],
    "correctIndex": 1,
    "explanation": "A public balance can be changed without any checks and may become invalid. A private field with a controlled method enforces the account invariants.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "anti-patterns"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "class Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n\nWhich statement is accurate?",
    "options": [
      "Inheritance guarantees correct substitution here",
      "ISP requires splitting Bird into classes",
      "LSP is broken because Penguin cannot honor fly",
      "OCP is violated by the override"
    ],
    "correctIndex": 2,
    "explanation": "Callers expecting a Bird may call fly and hit an exception. The shared base makes an invalid assumption that all birds fly.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "class Car {\n  constructor(engine) { this.engine = engine; }\n  start() { return this.engine.start(); }\n}\n\nWhat does this demonstrate?",
    "options": [
      "Composition with delegation",
      "Deep inheritance reuse",
      "A God object",
      "The Template Method pattern"
    ],
    "correctIndex": 0,
    "explanation": "Car contains an engine object and delegates start to it. This is composition, and the engine can be replaced without changing Car.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "polymorphism"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "interface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3; } }\nclass Square implements Shape { area() { return 4; } }\nconst total = shapes.reduce((s, x) => s + x.area(), 0);\n\nWhat is demonstrated?",
    "options": [
      "ISP violation in Circle",
      "An Observer notification loop",
      "A Factory Method implementation",
      "Polymorphic dispatch through a shared interface"
    ],
    "correctIndex": 3,
    "explanation": "The reduce call treats every shape uniformly and relies on runtime dispatch to the correct area method. No type checks are needed at the call site.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "interface Repository<T> {\n  find(id: string): T;\n  save(item: T): void;\n}\n\nWhat does this interface express?",
    "options": [
      "A concrete in-memory implementation",
      "A structural contract for typed persistence",
      "A rule that all repositories inherit",
      "The order of database queries"
    ],
    "correctIndex": 1,
    "explanation": "It declares the operations any repository must provide, parameterized by entity type. TypeScript does not supply implementation or require inheritance.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "class Report {\n  constructor(formatter) {\n    this.formatter = formatter;\n  }\n}\nconst report = new Report(new CsvFormatter());\n\nWhich pattern is shown?",
    "options": [
      "Factory Method",
      "Observer registration",
      "Dependency injection through a constructor",
      "Template Method hooks"
    ],
    "correctIndex": 2,
    "explanation": "The formatter is created outside Report and passed in, so Report does not choose the implementation. Constructor injection keeps the class testable with fakes.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "abstract class Dialog {\n  abstract createButton(): Button;\n  render() { return this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n\nWhich pattern is shown?",
    "options": [
      "Factory Method: a subclass decides which product to create",
      "Adapter: an interface is translated",
      "Observer: listeners are notified",
      "Decorator: behavior is wrapped"
    ],
    "correctIndex": 0,
    "explanation": "Dialog defines the creation contract while WebDialog chooses the concrete button. Rendering stays unchanged when new dialog variants are added.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "class Cart {\n  constructor(strategy) { this.strategy = strategy; }\n  total() { return this.strategy.compute(this.items); }\n}\ncart.strategy = new HolidayDiscount();\n\nWhich pattern is shown?",
    "options": [
      "Decorator",
      "Facade",
      "Template Method",
      "Strategy: an algorithm is swapped behind an interface"
    ],
    "correctIndex": 3,
    "explanation": "Cart delegates the pricing algorithm to a replaceable strategy object. New discount rules can be introduced without editing Cart.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "class Store {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  change(v) { this.listeners.forEach(fn => fn(v)); }\n}\n\nWhich pattern is shown?",
    "options": [
      "Adapter wrapping a legacy API",
      "Observer with a list of notified dependents",
      "Factory Method creating products",
      "Template Method calling hooks"
    ],
    "correctIndex": 1,
    "explanation": "The store keeps callbacks and invokes them on change without knowing their concrete types. New subscribers can register without modifying Store.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "interface Target { request(): string; }\nclass Legacy {\n  specificRequest() { return \"old\"; }\n}\nclass Bridge implements Target {\n  constructor(l) { this.l = l; }\n  request() { return this.l.specificRequest(); }\n}\n\nWhich pattern is shown?",
    "options": [
      "Decorator adding logging",
      "Strategy selecting an algorithm",
      "Adapter translating an incompatible interface",
      "Observer notifying subscribers"
    ],
    "correctIndex": 2,
    "explanation": "Bridge exposes request and forwards to specificRequest, making Legacy usable where Target is expected. Neither class needs to be rewritten.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "class Service {\n  run() { return \"base\"; }\n}\nclass LoggingService extends Service {\n  constructor(inner) { super(); this.inner = inner; }\n  run() { log(this.inner.run()); return this.inner.run(); }\n}\n\nWhich pattern is shown?",
    "options": [
      "Decorator wrapping a component with added behavior",
      "Adapter converting an interface",
      "Factory Method",
      "Observer"
    ],
    "correctIndex": 0,
    "explanation": "LoggingService accepts another Service and delegates to it while adding logging. Wrappers sharing the same interface can be stacked freely.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "abstract class Report {\n  build() { this.load(); return this.format(); }\n  abstract load(): void;\n  abstract format(): string;\n}\nclass PdfReport extends Report {\n  load() {}\n  format() { return \"pdf\"; }\n}\n\nWhich pattern is shown?",
    "options": [
      "Strategy with interchangeable algorithms",
      "Observer with callbacks",
      "Adapter translating calls",
      "Template Method: a base method fixes the step order"
    ],
    "correctIndex": 3,
    "explanation": "build fixes the load-then-format sequence while subclasses supply the variable steps. The algorithm skeleton stays in one place.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "class CheckoutFacade {\n  buy(cart) {\n    const inv = new Inventory();\n    const pay = new Payment();\n    return pay.charge(inv.reserve(cart));\n  }\n}\n\nWhich pattern is shown?",
    "options": [
      "Decorator wrapping one component",
      "Facade simplifying a multi-step subsystem",
      "Observer listening to events",
      "Factory Method returning a product"
    ],
    "correctIndex": 1,
    "explanation": "The facade hides inventory and payment coordination behind one method. Clients do not need to know the internal subsystem classes.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "class Price {\n  total(items) {\n    let sum = 0;\n    for (const i of items) sum += i.price;\n    return sum;\n  }\n}\n\nIf a helper is extracted and behavior stays identical, what is this called?",
    "options": [
      "A new feature",
      "An anti-pattern",
      "Refactoring",
      "A strategy swap"
    ],
    "correctIndex": 2,
    "explanation": "Extracting a helper without changing observable behavior is a behavior-preserving refactor. Tests help confirm the external behavior is unchanged.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "class Order {\n  a() { return this.x * this.y; }\n  b() { return this.x + this.y; }\n  c() { return this.z; }\n}\n\nWhich smell is most evident?",
    "options": [
      "Meaningless names",
      "God object",
      "Speculative generality",
      "Shotgun surgery"
    ],
    "correctIndex": 0,
    "explanation": "Methods named a, b, and c communicate almost nothing about their purpose. Descriptive names are a cheap way to improve readability.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "class Tax {\n  constructor(rate) { this.rate = rate; }\n  apply(n) { return n * this.rate; }\n}\ntest(\"tax\", () => expect(new Tax(0.2).apply(50)).toBe(10));\n\nWhy is this easy to unit test?",
    "options": [
      "It needs a real database",
      "It uses global state",
      "It contains no assertions",
      "It has an injectable value and no external I/O"
    ],
    "correctIndex": 3,
    "explanation": "Tax depends only on a simple value and has no external side effects. That makes the test fast, deterministic, and isolated.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "interface Logger { log(m: string): void; }\nclass Service {\n  constructor(private logger: Logger) {}\n  run() { this.logger.log(\"ok\"); }\n}\n\nWhich SOLID practice is visible?",
    "options": [
      "ISP via a fat interface",
      "DIP via an interface-typed collaborator",
      "LSP via a throwing override",
      "OCP via a switch statement"
    ],
    "correctIndex": 1,
    "explanation": "Service depends on the Logger contract rather than a concrete logger. TypeScript makes that abstraction explicit and checkable at compile time.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "class UserCard extends Component {\n  render() {\n    return <Card><Avatar src={this.props.avatar} /><Name value={this.props.name} /></Card>;\n  }\n}\n\nWhich principle does this illustrate?",
    "options": [
      "Inheritance from a base component",
      "A God component",
      "Composition from focused presentational pieces",
      "A Template Method"
    ],
    "correctIndex": 2,
    "explanation": "UserCard assembles smaller components instead of implementing everything itself. Each child has a narrow rendering responsibility.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "class CreateUser {\n  constructor(private repo: UserRepository) {}\n  execute(name) { return this.repo.save({ name }); }\n}\n\nWhy does this use case follow Clean Architecture?",
    "options": [
      "It imports the web framework directly",
      "It depends on an abstraction, not a database implementation",
      "It renders the response",
      "It defines the SQL schema"
    ],
    "correctIndex": 1,
    "explanation": "The use case declares a UserRepository contract and leaves infrastructure to the outer layer. Dependencies point inward toward business rules.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "class Order {\n  private items: Item[] = [];\n  add(item) {\n    if (item.price <= 0) throw new Error(\"invalid\");\n    this.items.push(item);\n  }\n}\n\nWhat does this show?",
    "options": [
      "A Data Transfer Object with no behavior",
      "An adapter translating APIs",
      "A decorator adding a feature",
      "An aggregate root enforcing an invariant"
    ],
    "correctIndex": 3,
    "explanation": "Order guards its private items collection and rejects invalid entries. That is the role of an aggregate root: protecting domain invariants.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "class Notifier {\n  constructor(private sender: Sender) {}\n  notify(m) { this.sender.send(m); }\n}\ntest(\"notifies\", () => new Notifier({ send: spy }).notify(\"hi\"));\n\nWhich design choice enables this test?",
    "options": [
      "A global sender singleton",
      "Constructor injection of a small interface",
      "A static notify method",
      "A concrete EmailSender created inside notify"
    ],
    "correctIndex": 1,
    "explanation": "The injected Sender can be replaced by a tiny test double with a spy. Without that seam the test would need real email infrastructure.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "class App {\n  user, cart, db, mail, tax, log, ui, cache, config;\n  run() { /* everything */ }\n}\n\nWhich anti-pattern best fits?",
    "options": [
      "Observer",
      "Strategy",
      "God object",
      "Facade"
    ],
    "correctIndex": 2,
    "explanation": "A single class accumulating unrelated state and control is a God object. Splitting responsibilities reduces coupling and improves cohesion.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "class InvoiceService {\n  constructor() {\n    this.db = new Db();\n    this.mail = new Mailer();\n  }\n  finalize(i) { this.db.save(i); this.mail.send(i); }\n}\n\nWhich two improvements apply?",
    "options": [
      "SRP split plus constructor injection of collaborators",
      "LSP override plus more interfaces",
      "ISP split plus static fields",
      "OCP switch plus global state"
    ],
    "correctIndex": 0,
    "explanation": "The service both persists and notifies, and it constructs both dependencies itself. Separate collaborators injected through the constructor address SRP and DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "dependency-injection"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "class Shipper {\n  cost(o) {\n    if (o.mode === \"air\") return 10;\n    if (o.mode === \"sea\") return 2;\n  }\n}\n\nWhat refactor adds new modes without editing Shipper?",
    "options": [
      "Add another if branch",
      "Subclass Shipper per order",
      "Make cost private",
      "Inject a cost strategy chosen by mode"
    ],
    "correctIndex": 3,
    "explanation": "A strategy interface with one implementation per mode keeps Shipper unchanged when modes grow. Selection can happen in a small registry or factory.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "class Base {\n  run() { return 1; }\n}\nclass Child extends Base {\n  run() { throw new Error(\"nope\"); }\n}\nfunction use(b: Base) { return b.run(); }\n\nWhat is the cleanest refactor?",
    "options": [
      "Keep the throw to signal unsupported behavior",
      "Use composition with an optional capability instead of a throwing override",
      "Return a bad default from Child",
      "Make use accept only Child"
    ],
    "correctIndex": 1,
    "explanation": "Throwing breaks substitutability for any Base consumer. Modeling the optional capability explicitly avoids pretending Child supports run.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "composition"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "interface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n\nWhat is the best refactor?",
    "options": [
      "Add a third method to Worker",
      "Make eat optional in Robot",
      "Split into Workable and Eatable interfaces",
      "Remove the work method"
    ],
    "correctIndex": 2,
    "explanation": "Robot only needs a work contract, so a separate Workable interface fits. Splitting by role is the standard ISP correction.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "class Service {\n  run() { return new MySqlRepo().all(); }\n}\n\nWhich two patterns help invert this dependency?",
    "options": [
      "Factory Method and a repository abstraction passed in",
      "Decorator and Observer",
      "Adapter and Template Method",
      "Facade and global state"
    ],
    "correctIndex": 0,
    "explanation": "A repository interface removes the concrete dependency, and a factory or injection decides which implementation to use. Service then depends only on the contract.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "factory-method"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "interface Stream { write(s: string): void; }\nclass Buffered implements Stream {\n  constructor(private inner: Stream) {}\n  write(s) { this.inner.write(s.toUpperCase()); }\n}\n\nWhich two concepts are combined?",
    "options": [
      "Inheritance and LSP",
      "ISP and Adapter",
      "Observer and Factory Method",
      "Composition and Decorator"
    ],
    "correctIndex": 3,
    "explanation": "Buffered holds another Stream and implements the same interface, which is both composition and decoration. Wrappers can be combined in any order.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "interface Renderer { draw(): string; }\nclass Legacy { paint() { return \"svg\"; } }\nclass LegacyRenderer implements Renderer {\n  draw() { return new Legacy().paint(); }\n}\nfunction show(r: Renderer) { return r.draw(); }\n\nWhat is demonstrated?",
    "options": [
      "An LSP violation in show",
      "An adapter enabling polymorphic use of a legacy class",
      "A factory creating Renderers",
      "An observer list"
    ],
    "correctIndex": 1,
    "explanation": "LegacyRenderer adapts paint to draw so show can treat it like any other Renderer. Adaptation here enables polymorphic dispatch.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "polymorphism"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "interface Listener { changed(v: number): void; }\nclass Source {\n  private ls: Listener[] = [];\n  add(l: Listener) { this.ls.push(l); }\n  emit(v: number) { this.ls.forEach(l => l.changed(v)); }\n}\n\nWhat does the interface provide?",
    "options": [
      "A concrete listener implementation",
      "A factory for events",
      "A contract that keeps Source decoupled from listener classes",
      "A template algorithm skeleton"
    ],
    "correctIndex": 2,
    "explanation": "Source depends only on the Listener contract, not on concrete subscribers. That is the decoupling mechanism at the heart of Observer.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "interfaces"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "abstract class Parser {\n  parse(text) {\n    const clean = this.clean(text);\n    return this.convert(clean);\n  }\n  abstract clean(t): string;\n  abstract convert(t): string;\n}\n\nWhich pattern is shown?",
    "options": [
      "Template Method with subclass-supplied steps",
      "Strategy with a replaceable context",
      "Adapter converting two APIs",
      "Observer emitting updates"
    ],
    "correctIndex": 0,
    "explanation": "parse fixes the clean-then-convert order while subclasses implement each step. This is the classic Template Method structure.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "interface Sort { run(a: number[]): number[]; }\nclass Sorter {\n  constructor(private s: Sort) {}\n  sort(a) { return this.s.run(a); }\n}\nconst s = new Sorter(makeSort(\"quick\"));\n\nWhich two concepts appear?",
    "options": [
      "Observer plus a subject",
      "Decorator plus inheritance",
      "Facade plus a global variable",
      "Strategy plus a factory choosing the implementation"
    ],
    "correctIndex": 3,
    "explanation": "Sorter delegates to a replaceable Sort strategy, while makeSort selects the concrete algorithm. Together they keep sorting behavior easy to extend.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "factory-method"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "class Cache {\n  #store = new Map();\n  get(k, inner) {\n    if (!this.#store.has(k)) this.#store.set(k, inner.get(k));\n    return this.#store.get(k);\n  }\n}\n\nWhich two concepts appear?",
    "options": [
      "Inheritance and LSP",
      "Encapsulation of cache state and Decorator wrapping a fetcher",
      "ISP and Adapter",
      "Observer and Facade"
    ],
    "correctIndex": 1,
    "explanation": "The private field hides cache internals, and the class wraps a Fetcher while keeping its interface. Both encapsulation and decoration are visible.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "decorator"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "class Profile {\n  updateName(n) {}\n  renderAvatar() {}\n  syncToCrm() {}\n  sendPush() {}\n}\n\nWhich refactor improves cohesion?",
    "options": [
      "Add more methods to Profile",
      "Make every method static",
      "Group rendering, CRM sync, and messaging into focused collaborators",
      "Inherit from a base Profile class"
    ],
    "correctIndex": 2,
    "explanation": "The class mixes identity, UI, integration, and messaging concerns. Separating these roles gives each module a single coherent purpose.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "class Button {\n  onClick: (() => void)[] = [];\n  on(fn) { this.onClick.push(fn); }\n  click() { this.onClick.forEach(fn => fn()); }\n}\n\nWhy does this lower coupling?",
    "options": [
      "Button knows only a callback contract, not concrete handlers",
      "Button imports every listener class",
      "Listeners inherit from Button",
      "All state is global"
    ],
    "correctIndex": 0,
    "explanation": "Button publishes events without knowing who handles them. New handlers register themselves, so the subject does not change.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "class Api {\n  get(path) { return this.client.request(\"GET\", path); }\n  post(path, body) { return this.client.request(\"POST\", path, body); }\n}\n\nWhat does Api act as?",
    "options": [
      "A decorator adding caching",
      "An observer list",
      "A factory building clients",
      "A facade hiding the low-level request mechanics"
    ],
    "correctIndex": 3,
    "explanation": "Api presents a small, purpose-built surface over a generic client. That is a facade: a simplified abstraction for common operations.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "class Calc {\n  getDiscount(c) {\n    if (c.count > 10) return 0.1;\n    if (c.vip) return 0.2;\n    return 0;\n  }\n  sendEmail(c) {}\n}\n\nWhich smell and refactor fit?",
    "options": [
      "Long method; inline the conditionals",
      "Divergent change; split discount and emailing responsibilities",
      "Primitive obsession; add more parameters",
      "Speculative generality; add a factory"
    ],
    "correctIndex": 1,
    "explanation": "Discount rules and email delivery change for different reasons. Splitting them into focused classes is a refactoring that improves cohesion.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "class Settings {\n  parseConfig() {}\n  connectDb() {}\n  renderMenu() {}\n  sendAnalytics() {}\n}\n\nWhich anti-pattern is closest?",
    "options": [
      "Observer",
      "Factory Method",
      "God object",
      "Strategy"
    ],
    "correctIndex": 2,
    "explanation": "Settings collects unrelated responsibilities under one name, resembling a God object. Splitting them follows SRP and raises cohesion.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "class Auth {\n  login(u) {\n    const api = new RemoteApi();\n    return api.verify(u);\n  }\n}\n\nWhy is this hard to unit test?",
    "options": [
      "It constructs RemoteApi internally, leaving no seam for a fake",
      "It has no return value",
      "It uses an interface",
      "It is too short"
    ],
    "correctIndex": 0,
    "explanation": "The direct construction forces tests to hit the real remote service. Injecting an abstraction provides a seam for a deterministic fake.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "interface Payment {\n  capturing(): boolean;\n  amount(): number;\n}\nclass Order {\n  pay(p: Payment) { if (!p.capturing()) throw new Error(\"unpaid\"); }\n}\n\nWhat does this model?",
    "options": [
      "A database schema migration",
      "An observer notification",
      "A UI rendering concern",
      "A domain rule expressed through a small interface"
    ],
    "correctIndex": 3,
    "explanation": "Order enforces a domain rule using a narrow Payment contract. The interface keeps the domain model independent of a payment provider.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "interfaces"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "class SendWelcome {\n  constructor(private mailer: Mailer) {}\n  execute(email) { this.mailer.send(email); }\n}\n\nWhich layer responsibility does this illustrate?",
    "options": [
      "The UI rendering the response",
      "A use case depending on an abstraction, not an email library",
      "A database driver formatting SQL",
      "A framework bootstrapping the app"
    ],
    "correctIndex": 1,
    "explanation": "The use case declares a Mailer contract supplied by an outer layer. Dependency inversion keeps business rules free of framework details.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "class List extends Component {\n  render() {\n    return <ul>{this.props.items.map((x, i) =>\n      <li key={i}>{this.props.renderItem(x)}</li>)}</ul>;\n  }\n}\n\nWhich SOLID idea does renderItem demonstrate?",
    "options": [
      "LSP via subclassing",
      "ISP via a fat props type",
      "OCP via injected variation instead of editing List",
      "SRP violation in List"
    ],
    "correctIndex": 2,
    "explanation": "Passing renderItem lets callers change item presentation without modifying List. That injected variation is an OCP-style extension point in React.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "ocp"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What is the single reason to change identified by the Single Responsibility Principle?",
    "options": [
      "A class must have exactly one method",
      "One actor or stakeholder drives changes to the class",
      "A class can only be used by one client",
      "A class must never be inherited"
    ],
    "correctIndex": 1,
    "explanation": "SRP states that a class should have only one reason to change, which in practice means one actor or concern. Groups of methods serving different actors should be separated.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Which extension strategy keeps a module closed for modification?",
    "options": [
      "Adding another case to a switch statement",
      "Editing a central factory for each new type",
      "Registering a new implementation of an existing interface",
      "Changing a base class constructor"
    ],
    "correctIndex": 2,
    "explanation": "OCP expects new behavior to be added as new code that implements an existing abstraction. Existing clients and modules remain unchanged, preserving tested behavior.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "polymorphism"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "A subclass narrows the accepted input range of an overridden method. Which principle is at risk?",
    "options": [
      "DIP, because a concrete class was injected",
      "ISP, because the interface is too large",
      "OCP, because the class cannot be extended",
      "LSP, because callers expecting the base contract may fail"
    ],
    "correctIndex": 3,
    "explanation": "LSP requires subtypes to honor the base preconditions. Strengthening preconditions means valid base-type arguments can break when a subtype is substituted.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "What is the remedy for clients being forced to depend on methods they do not call?",
    "options": [
      "Split the large interface into role-specific interfaces",
      "Add a default implementation for every method",
      "Make all methods static",
      "Merge the interface into a base class"
    ],
    "correctIndex": 0,
    "explanation": "ISP favors many small interfaces tailored to client roles. Clients then depend only on the operations they actually use.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "In a layered design, what should the high-level business service depend on?",
    "options": [
      "The SQL repository implementation",
      "The HTTP controller that calls it",
      "An abstraction defined near the business layer",
      "The framework configuration file"
    ],
    "correctIndex": 2,
    "explanation": "DIP inverts the usual dependency direction so both high-level and low-level modules depend on abstractions. Owning the abstraction in the inner layer keeps policy independent of infrastructure.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "clean-architecture"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Which observation indicates high cohesion in a module?",
    "options": [
      "Its members all contribute to one well-defined task",
      "It imports many external packages",
      "It contains more than ten methods",
      "It is used by several unrelated features"
    ],
    "correctIndex": 0,
    "explanation": "Cohesion describes how closely related the members of a module are. Focused modules are easier to name, understand, and change.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Which change most reduces coupling between two modules?",
    "options": [
      "Sharing a mutable global object",
      "Making one module call internal methods of the other",
      "Having both modules read the same concrete config class",
      "Passing a narrow interface between them"
    ],
    "correctIndex": 3,
    "explanation": "Coupling measures how much modules depend on the internals of one another. A narrow interface limits the surface that a change in one module can affect in the other.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "interfaces"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "What does a good abstraction primarily provide?",
    "options": [
      "A complete copy of every implementation detail",
      "A simplified model that hides irrelevant details",
      "A guarantee that no subclass will ever change",
      "Automatic elimination of coupling"
    ],
    "correctIndex": 1,
    "explanation": "Abstraction reduces complexity by exposing essential characteristics while hiding incidental implementation. It lets clients reason at a stable, meaningful level.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "encapsulation"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What is the main purpose of encapsulation?",
    "options": [
      "To maximize the number of public fields",
      "To ensure a class can be subclassed",
      "To protect internal state and expose controlled access",
      "To remove the need for interfaces"
    ],
    "correctIndex": 2,
    "explanation": "Encapsulation bundles data with the behavior that manipulates it and restricts direct outside access. Invariants can then be enforced in one place.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "abstraction"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Which statement about inheritance is accurate?",
    "options": [
      "It lets a subclass reuse and specialize behavior of a base class",
      "It guarantees substitutability without any design care",
      "It always reduces coupling compared with composition",
      "It is only usable with abstract classes"
    ],
    "correctIndex": 0,
    "explanation": "Inheritance enables code reuse through a parent-child relationship and dynamic dispatch. Substitutability still requires respecting LSP, and inheritance can increase coupling.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Why is composition often preferred over deep inheritance hierarchies?",
    "options": [
      "It removes all need for interfaces",
      "It builds behavior from collaborating objects and keeps hierarchies shallow",
      "It makes classes larger but faster",
      "It forbids polymorphism"
    ],
    "correctIndex": 1,
    "explanation": "Composition assembles small, focused objects to obtain behavior at runtime. It avoids the rigidity and coupling of deep inheritance chains.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "coupling"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "What enables the same call site to trigger different behavior depending on the receiver?",
    "options": [
      "Encapsulation of fields",
      "Compile-time constant folding",
      "Interface segregation alone",
      "Dynamic dispatch through an overriding method"
    ],
    "correctIndex": 3,
    "explanation": "Polymorphism lets objects of different types respond to the same message in type-appropriate ways. Dynamic dispatch selects the overriding implementation at runtime.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "inheritance"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "What does an interface define in a statically typed language?",
    "options": [
      "The private field layout of a class",
      "The concrete algorithm used by each method",
      "A contract of operations that implementors must provide",
      "The order in which methods execute"
    ],
    "correctIndex": 2,
    "explanation": "An interface declares capabilities without implementation details. It supports polymorphism and decouples callers from concrete classes.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What is constructor injection?",
    "options": [
      "Passing collaborators into an object when it is created",
      "Creating collaborators inside each method call",
      "Storing dependencies in a global singleton",
      "Inheriting dependencies from a base class"
    ],
    "correctIndex": 0,
    "explanation": "Constructor injection supplies collaborators to an object at construction time and makes dependencies explicit. It supports DIP and simplifies testing with fakes.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "What problem does the Factory Method pattern primarily solve?",
    "options": [
      "It removes all conditionals from a program",
      "It lets a subclass decide which concrete product to create",
      "It guarantees thread safety",
      "It replaces all interfaces with abstract classes"
    ],
    "correctIndex": 1,
    "explanation": "Factory Method moves object creation into an overridable method so subclasses choose the concrete type. Clients depend on the product abstraction rather than a concrete constructor.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "In the Strategy pattern, where does the varying algorithm live?",
    "options": [
      "In a long conditional inside the context",
      "In a global constant table",
      "In the base class constructor only",
      "In an interchangeable class behind a common interface"
    ],
    "correctIndex": 3,
    "explanation": "Strategy encapsulates a family of algorithms behind a common interface and lets the context delegate to one of them. New algorithms can be added without modifying the context.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Which relationship does the Observer pattern establish?",
    "options": [
      "A one-to-one inheritance link",
      "A strict layering dependency",
      "One subject notifying many dependent observers of state changes",
      "A compile-time-only type alias"
    ],
    "correctIndex": 2,
    "explanation": "The Observer pattern defines a one-to-many dependency so that observers are notified automatically when a subject changes. It supports loose coupling between the subject and its dependents.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "When is the Adapter pattern most appropriate?",
    "options": [
      "When an existing class has the needed behavior but an incompatible interface",
      "When adding a new method to every subclass",
      "When merging two classes into one",
      "When removing all polymorphism"
    ],
    "correctIndex": 0,
    "explanation": "Adapter wraps a class so its interface matches what a client expects. The adapted class does not need to be modified.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "How does the Decorator pattern add behavior to an object?",
    "options": [
      "By editing the object class for each new feature",
      "By wrapping the object with another object that forwards and augments calls",
      "By copying its source file",
      "By making all its methods static"
    ],
    "correctIndex": 1,
    "explanation": "Decorators implement the same interface as the wrapped object and add behavior before or after delegating. They allow flexible combinations without subclass explosion.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "What is the defining trait of the Template Method pattern?",
    "options": [
      "It requires every step to be overridden",
      "It only works with generic interfaces",
      "It removes all inheritance from a design",
      "A base method defines an algorithm skeleton and hooks call subclass steps"
    ],
    "correctIndex": 3,
    "explanation": "Template Method fixes the algorithm structure in a base class while subclasses provide specific steps. The overall sequence stays stable and controlled.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "What is the main benefit of a Facade over a complex subsystem?",
    "options": [
      "It removes the need for any tests",
      "It lets clients access every internal class directly",
      "It offers a simple unified entry point that hides subsystem complexity",
      "It always replaces the subsystem entirely"
    ],
    "correctIndex": 2,
    "explanation": "A Facade provides a higher-level interface that makes a subsystem easier to use. Clients depend on the facade instead of many interacting components.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Which definition best captures refactoring?",
    "options": [
      "Changing internal structure without changing observable behavior",
      "Adding a new user-facing feature",
      "Fixing a production bug",
      "Rewriting a project in another language"
    ],
    "correctIndex": 0,
    "explanation": "Refactoring improves the internal design of code while preserving external behavior. Tests help confirm that behavior stayed the same.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "unit-testing"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "What is a code smell?",
    "options": [
      "A compiler error that blocks the build",
      "A surface symptom that may indicate a deeper design problem",
      "A mandatory naming convention",
      "A type of unit test"
    ],
    "correctIndex": 1,
    "explanation": "A code smell is a recurring structure that suggests a problem, such as a long method or shotgun surgery. It signals a place worth refactoring, not a definite bug.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Which property characterizes a good unit test?",
    "options": [
      "It always uses a real database",
      "It exercises the whole application at once",
      "It depends on the current date and time",
      "It tests a small unit in isolation and runs quickly and deterministically"
    ],
    "correctIndex": 3,
    "explanation": "Unit tests target a single unit with its collaborators controlled through fakes. Fast, deterministic tests give precise feedback when a change breaks behavior.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Which TypeScript feature helps make invalid states unrepresentable?",
    "options": [
      "Using any for flexible payloads",
      "Marking every property optional",
      "Discriminated unions with literal type tags",
      "Disabling strict null checks"
    ],
    "correctIndex": 2,
    "explanation": "Discriminated unions let the compiler narrow a value to one variant using a literal tag. This models domain states more precisely than loose optional fields.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "In React, which practice best reflects SRP for a component?",
    "options": [
      "Giving a component one clear rendering responsibility and extracting side effects into hooks",
      "Fetching data, formatting, and rendering in one large component",
      "Sharing one giant props object everywhere",
      "Adding all state to a single context"
    ],
    "correctIndex": 0,
    "explanation": "A focused component has one reason to change, usually how a piece of UI is presented. Moving data access into hooks or services keeps rendering concerns separate.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Which dependency rule is central to Clean Architecture?",
    "options": [
      "Outer layers define interfaces that inner layers must implement",
      "Dependencies point inward, so inner layers know nothing about outer layers",
      "Every layer imports the framework directly",
      "The database layer decides the domain model"
    ],
    "correctIndex": 1,
    "explanation": "Clean Architecture requires source code dependencies to point inward toward policies. Inner layers stay independent of frameworks, UI, and storage details.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "In Domain-Driven Design, what is a value object?",
    "options": [
      "An object with a unique identity and a long lifecycle",
      "A database table that stores domain events",
      "A service that handles HTTP requests",
      "An immutable concept identified only by its attribute values"
    ],
    "correctIndex": 3,
    "explanation": "A value object has no conceptual identity; two instances with equal attributes are interchangeable. Immutability helps preserve its invariants.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Why does adherence to SOLID usually improve testability?",
    "options": [
      "It guarantees that classes have no dependencies at all",
      "It removes the need for assertions",
      "Small cohesive units with injected abstractions can be isolated and replaced with fakes",
      "It makes tests run only in production"
    ],
    "correctIndex": 2,
    "explanation": "SOLID designs keep responsibilities small and dependencies explicit behind interfaces. That lets tests substitute lightweight fakes instead of real infrastructure.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "unit-testing"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Which is an example of an anti-pattern rather than a design pattern?",
    "options": [
      "A god class that centralizes all application logic",
      "A Strategy family behind a common interface",
      "A Facade simplifying a subsystem",
      "An Adapter translating an interface"
    ],
    "correctIndex": 0,
    "explanation": "An anti-pattern is a commonly used but ineffective response to a recurring problem. A god class concentrates unrelated responsibilities and becomes hard to maintain.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "A class parses configuration, logs errors, and sends email alerts. Which change best applies SRP?",
    "options": [
      "Add more methods to the same class",
      "Extract logging and alerting into separate collaborators",
      "Make all three methods public and static",
      "Inherit from a Logger base class"
    ],
    "correctIndex": 1,
    "explanation": "Configuration parsing, logging, and alerting represent distinct reasons to change. Separating them leaves each class with a single focus.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Which design allows adding a new discount rule without touching the pricing service?",
    "options": [
      "A switch on discount codes inside the service",
      "A long if-else chain of special cases",
      "Hard-coded constants for each promotion",
      "A collection of discount strategies implementing one interface"
    ],
    "correctIndex": 3,
    "explanation": "With a strategy collection, adding a rule means adding a new class rather than editing existing code. The pricing service stays closed for modification.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "A Square subclass of Rectangle overrides setWidth to also change height. What is the concern?",
    "options": [
      "LSP violation because inherited behavioral expectations no longer hold",
      "ISP violation because the interface is too big",
      "DIP violation because a concrete type was used",
      "OCP violation because Square cannot be extended"
    ],
    "correctIndex": 0,
    "explanation": "Clients that set width on a Rectangle expect height to stay unchanged. Changing that postcondition breaks substitutability even though the method signature matches.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "A Printer interface includes print, scan, and fax. A simple printer client only prints. What is the correct ISP fix?",
    "options": [
      "Require all clients to implement fax",
      "Add null implementations of scan and fax",
      "Split the interface so print-only clients depend on a small interface",
      "Make the interface a class"
    ],
    "correctIndex": 2,
    "explanation": "ISP recommends role-specific interfaces so clients do not depend on unrelated operations. A printable role is enough for that client.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "What is the dependency inversion in DIP?",
    "options": [
      "Low-level modules stop using interfaces",
      "Both high-level and low-level modules depend on abstractions",
      "High-level modules import concrete low-level classes directly",
      "All dependencies are removed from a system"
    ],
    "correctIndex": 1,
    "explanation": "DIP inverts the natural direction where high-level policy depends on low-level detail. Both layers instead depend on an abstraction, often owned by the high-level layer.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Which combination generally indicates a healthy module design?",
    "options": [
      "High coupling and low cohesion",
      "High coupling and high cohesion",
      "Low coupling and low cohesion",
      "Low coupling and high cohesion"
    ],
    "correctIndex": 3,
    "explanation": "Modules should group closely related behavior while minimizing what they know about other modules. Low coupling with high cohesion localizes change.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Which distinction between Factory Method and Strategy is correct?",
    "options": [
      "Factory Method is concerned with which object is created; Strategy with which algorithm runs",
      "Factory Method is only about algorithms; Strategy is only about constructors",
      "Both patterns require inheritance and cannot use interfaces",
      "They are identical patterns with different names"
    ],
    "correctIndex": 0,
    "explanation": "Factory Method addresses object creation by delegating product choice to subclasses. Strategy addresses behavior selection by delegating an algorithm to an interchangeable object.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "strategy"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "What is a common drawback of the Observer pattern?",
    "options": [
      "It always prevents memory leaks",
      "It makes subjects impossible to test",
      "Observers must be managed carefully to avoid leaks and unexpected update order",
      "It requires all observers to inherit from the subject"
    ],
    "correctIndex": 2,
    "explanation": "Observers that are not unsubscribed can keep objects alive and receive stale notifications. Notification order is often implicit and should not be relied on.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Which statement distinguishes Adapter from Decorator?",
    "options": [
      "Adapter changes behavior; Decorator changes interface",
      "Adapter changes an interface; Decorator adds behavior while keeping the interface",
      "Both always create new subclasses of the wrapped class",
      "Neither can be combined with other patterns"
    ],
    "correctIndex": 1,
    "explanation": "Adapter translates an incompatible interface into one the client expects. Decorator preserves the interface and layers extra responsibility on calls.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "decorator"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "What role do hook methods play in Template Method?",
    "options": [
      "They replace the entire algorithm in every subclass",
      "They prevent subclasses from overriding anything",
      "They store the algorithm state in a database",
      "They let subclasses optionally extend steps without changing the algorithm skeleton"
    ],
    "correctIndex": 3,
    "explanation": "Hooks provide default no-op behavior that subclasses may override. The template method keeps control of the overall sequence.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "polymorphism"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Which scenario most justifies introducing a Facade?",
    "options": [
      "Clients must coordinate many subsystem objects for a common task",
      "A single class has one public method",
      "There are no dependencies between modules",
      "The subsystem already has one simple entry point"
    ],
    "correctIndex": 0,
    "explanation": "A Facade is useful when callers repeatedly orchestrate the same complex sequence of subsystem calls. It gives that sequence a simple, stable API.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Which practice best protects behavior during refactoring?",
    "options": [
      "Refactoring without any automated checks",
      "Changing structure and behavior in the same commit",
      "Running a reliable test suite before and after each small step",
      "Deleting tests that fail unexpectedly"
    ],
    "correctIndex": 2,
    "explanation": "Refactoring should be incremental and verified by tests. Tests distinguish behavior changes from intended structural improvements.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "unit-testing"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Which code smell is described: a method accesses more data from another object than from its own?",
    "options": [
      "Shotgun surgery",
      "Feature envy",
      "Duplicate code",
      "Dead code"
    ],
    "correctIndex": 1,
    "explanation": "Feature envy indicates that a method belongs closer to the data it uses. Moving the method to that class often improves cohesion.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "What is the purpose of a test double such as a stub?",
    "options": [
      "To replace the unit under test",
      "To make the test depend on a real network service",
      "To increase the number of assertions required",
      "To replace a collaborator with controlled behavior for isolation"
    ],
    "correctIndex": 3,
    "explanation": "A stub supplies predictable responses from a dependency so the unit can be tested alone. Test doubles help keep unit tests fast and deterministic.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "What is a bounded context in DDD?",
    "options": [
      "An explicit boundary within which a domain model applies",
      "A fixed database schema shared by all teams",
      "A limit on the number of aggregates",
      "A network boundary between servers only"
    ],
    "correctIndex": 0,
    "explanation": "A bounded context defines where a particular ubiquitous language and model are valid. Different contexts can use different models for similar terms.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "clean-architecture"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Which layer of Clean Architecture typically contains enterprise business rules?",
    "options": [
      "The web framework layer",
      "The database driver layer",
      "The innermost entities layer",
      "The user interface layer"
    ],
    "correctIndex": 2,
    "explanation": "Enterprise rules live in entities at the center of the architecture. Outer layers such as use cases, interfaces, and frameworks depend inward on them.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "ddd"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "In React, which approach best supports OCP for a list of notification types?",
    "options": [
      "Adding a new if branch to the renderer for every type",
      "Registering a new renderer component keyed by notification type",
      "Putting all rendering logic in a parent useEffect",
      "Changing the notification data shape on every addition"
    ],
    "correctIndex": 1,
    "explanation": "A registry of renderer components lets new notification types be added without editing existing rendering code. The dispatcher remains closed for modification.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "ocp"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Which TypeScript practice best supports DIP?",
    "options": [
      "Importing concrete classes directly into domain services",
      "Declaring all collaborators as any",
      "Constructing dependencies inside every method",
      "Defining interfaces in the domain layer and injecting implementations from the composition root"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript interfaces describe the contract that domain code depends on. Concrete implementations are chosen at the composition root, keeping the domain independent of infrastructure.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "What is a typical testability problem caused by the God object anti-pattern?",
    "options": [
      "One test must set up many unrelated behaviors for a single unit",
      "Tests are too small to compile",
      "There are no public methods to call",
      "The code has no dependencies at all"
    ],
    "correctIndex": 0,
    "explanation": "A God object mixes many concerns, so even a narrow test drags in irrelevant setup. Splitting responsibilities produces smaller units with simpler fixtures.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "anti-patterns"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Which refactor addresses the shotgun surgery anti-pattern?",
    "options": [
      "Adding more global variables",
      "Duplicating the change across more files",
      "Cohesively grouping related behavior so one change touches one module",
      "Removing all abstractions"
    ],
    "correctIndex": 2,
    "explanation": "Shotgun surgery means one conceptual change requires edits across many classes. Better cohesion and encapsulation localize the change in one place.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "refactoring"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "class Report {\n  build(data) { /* format rows */ }\n  email(address) { /* send SMTP */ }\n  archive() { /* write to storage */ }\n}\n\nWhich principle is violated, and what refactor fixes it?",
    "options": [
      "LSP; make the methods abstract",
      "SRP; extract emailing and archiving into separate services",
      "OCP; add a switch for output modes",
      "ISP; add an interface with all three methods"
    ],
    "correctIndex": 1,
    "explanation": "Report changes for formatting, delivery, and storage reasons. Extracting the latter two into collaborators leaves Report focused on building the report.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "class Shipping {\n  cost(order) {\n    if (order.type === \"air\") return 10;\n    if (order.type === \"sea\") return 4;\n  }\n}\n\nWhat breaks when a third shipping type is introduced?",
    "options": [
      "ISP, because Shipping is too large",
      "LSP, because subclasses cannot override cost",
      "DIP, because a concrete order is used",
      "OCP, because every new type requires editing cost"
    ],
    "correctIndex": 3,
    "explanation": "The method must be opened for each new shipping type. Replacing the branches with interchangeable rate strategies keeps Shipping closed for modification.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "code-smells"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "class Collection {\n  add(x) { this.items.push(x); }\n}\nclass FixedCollection extends Collection {\n  add(x) { throw new Error(\"frozen\"); }\n}\n\nWhat does this demonstrate?",
    "options": [
      "LSP violation; clients of Collection cannot safely use FixedCollection",
      "ISP; FixedCollection needs a smaller interface",
      "OCP; FixedCollection extends without editing",
      "SRP; add has two responsibilities"
    ],
    "correctIndex": 0,
    "explanation": "The subclass changes the expected postcondition of add, so it is not substitutable. A read-only abstraction would express the limitation honestly.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "interface Worker {\n  work(): void;\n  eat(): void;\n  sleep(): void;\n}\nclass Robot implements Worker { work() {} eat() {} sleep() {} }\n\nWhich principle is violated?",
    "options": [
      "SRP; Robot has too much state",
      "DIP; Robot depends on an interface",
      "ISP; split Worker into Workable and Living roles",
      "OCP; Robot cannot be extended"
    ],
    "correctIndex": 2,
    "explanation": "Robot is forced to implement biological operations that it cannot meaningfully support. Separate role interfaces remove the irrelevant requirements.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "class Orders {\n  constructor() {\n    this.db = new PostgresDb();\n  }\n}\n\nWhich refactor best applies DIP?",
    "options": [
      "Subclass PostgresDb inside Orders",
      "Inject an OrderRepository interface through the constructor",
      "Replace the field with a global singleton",
      "Add a switch over database names"
    ],
    "correctIndex": 1,
    "explanation": "Orders currently creates a concrete low-level dependency. Injecting an abstraction lets the high-level service stay independent of the database choice.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "class Helper {\n  parseCsv(text) {}\n  rotateImage(img) {}\n  hashPassword(pwd) {}\n  connectToDb() {}\n}\n\nWhich design issue is most evident?",
    "options": [
      "Low polymorphism",
      "High coupling",
      "Deep inheritance",
      "Low cohesion"
    ],
    "correctIndex": 3,
    "explanation": "The methods serve unrelated domains, so the class has no single coherent purpose. Dividing them by concern would make each class easier to name and maintain.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "code-smells"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "class Cart {\n  total() { return this.db.query(\"SELECT price FROM items\") * 1.2; }\n}\n\nWhich refactor best reduces coupling?",
    "options": [
      "Move pricing behind a PriceProvider interface and inject it",
      "Add more SQL statements to total",
      "Make db a public static field",
      "Duplicate the query in every method"
    ],
    "correctIndex": 0,
    "explanation": "Cart is tied to database schema and tax rules at once. Hiding both behind injected abstractions leaves Cart independent of storage details.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "dip"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "interface Notifier {\n  send(message: string): void;\n}\nclass EmailNotifier implements Notifier { send(m) {} }\n\nWhat does the interface provide?",
    "options": [
      "A concrete SMTP implementation",
      "A guarantee that messages arrive",
      "A simplified contract hiding delivery details",
      "A shared mutable message buffer"
    ],
    "correctIndex": 2,
    "explanation": "The interface exposes only the capability that callers need. Implementations can change without affecting code written against the contract.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "class Wallet {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\nlet w = new Wallet();\nw.balance = -100;\n\nWhich principle is broken?",
    "options": [
      "LSP, because Wallet cannot be substituted",
      "Encapsulation; public state lets callers violate the invariant",
      "OCP, because withdraw cannot be extended",
      "ISP, because the interface is too small"
    ],
    "correctIndex": 1,
    "explanation": "Direct access to balance allows an invalid negative value. Making the field private and routing all changes through methods protects the invariant.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "code-smells"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "class Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n\nWhich issue does this illustrate?",
    "options": [
      "ISP; Penguin needs a smaller interface",
      "OCP; Bird cannot be extended",
      "DIP; no abstraction is injected",
      "Inheritance used where flying is not a common base behavior"
    ],
    "correctIndex": 3,
    "explanation": "Not every bird can fly, so putting fly in the base class creates a bad contract. Composition or a separate Flying interface models the capability better.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "class Engine { start() {} }\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n\nWhat does this demonstrate?",
    "options": [
      "Composition; Car delegates start behavior to an injected Engine",
      "A God object with too many responsibilities",
      "An LSP violation in Car",
      "A Factory Method implementation"
    ],
    "correctIndex": 0,
    "explanation": "Car gains engine behavior by holding a collaborator rather than inheriting from Engine. This keeps the relationship flexible and explicit.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "dependency-injection"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "interface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3.14; } }\nclass Square implements Shape { area() { return 4; } }\nconst s: Shape = new Circle();\ns.area();\n\nWhat is demonstrated?",
    "options": [
      "Inheritance of fields between Shape and Circle",
      "Encapsulation of private state only",
      "Polymorphism; the call is dispatched to the Circle implementation",
      "A Facade hiding the Shape subsystem"
    ],
    "correctIndex": 2,
    "explanation": "A variable of type Shape can hold any implementation, and the runtime receiver decides which area method runs. That is polymorphic dispatch.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "interface Cache {\n  get(k: string): string;\n  set(k: string, v: string): void;\n  clear(): void;\n}\n\nWhat does this interface define?",
    "options": [
      "The exact internal data structure of a cache",
      "A contract of cache operations without implementation details",
      "A concrete eviction algorithm",
      "The order in which cache methods must execute"
    ],
    "correctIndex": 1,
    "explanation": "The interface states capabilities and types only. Any class can implement it with different storage or eviction strategies.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "class Service {\n  constructor(clock) { this.clock = clock; }\n  isExpired(t) { return this.clock.now() > t; }\n}\nconst s = new Service(new Clock());\n\nWhat is the injected clock for?",
    "options": [
      "To make Service inherit time behavior",
      "To force Service to use a real system clock only",
      "To remove the need for method parameters",
      "To allow controlled time in tests and decouple from a concrete clock"
    ],
    "correctIndex": 3,
    "explanation": "Passing a clock collaborator makes the time source explicit and replaceable. Tests can inject a fixed clock for deterministic results.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "unit-testing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "abstract class Dialog {\n  abstract createButton(): Button;\n  render() { this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n\nWhich pattern is shown?",
    "options": [
      "Factory Method; a subclass chooses the product to create",
      "Strategy; an algorithm is injected at runtime",
      "Adapter; an interface is translated",
      "Facade; many objects are hidden"
    ],
    "correctIndex": 0,
    "explanation": "Dialog defines the creation hook and WebDialog supplies the concrete button. That lets render work with any button product without knowing its class.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "template-method"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "interface Sort { run(items) {} }\nclass QuickSort implements Sort { run(items) {} }\nclass MergeSort implements Sort { run(items) {} }\nclass Table {\n  constructor(sort) { this.sort = sort; }\n}\n\nWhich pattern is this?",
    "options": [
      "Observer, because Table watches changes",
      "Decorator, because sorting wraps items",
      "Strategy; interchangeable algorithms behind one interface",
      "Adapter, because Sort translates types"
    ],
    "correctIndex": 2,
    "explanation": "The sort algorithm is selected by injecting an implementation of Sort. Table can switch algorithms without changing its own code.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "class Subject {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  emit(v) { this.listeners.forEach(fn => fn(v)); }\n}\n\nWhich pattern is shown?",
    "options": [
      "Strategy, because functions are interchangeable",
      "Observer; a subject notifies subscribed listeners",
      "Factory Method, because listeners are created",
      "Facade, because listeners are hidden"
    ],
    "correctIndex": 1,
    "explanation": "Subscribers register callbacks and receive notifications when the subject emits. The subject does not need to know the concrete listeners.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "interface Reader { read(): string; }\nclass LegacyApi { fetchXml() { return \"<xml/>\"; } }\nclass LegacyAdapter implements Reader {\n  read() { return this.api.fetchXml(); }\n}\n\nWhich pattern is used?",
    "options": [
      "Adapter; it translates fetchXml into the read interface",
      "Decorator; it adds behavior to read",
      "Strategy; it selects an algorithm",
      "Observer; it listens for changes"
    ],
    "correctIndex": 0,
    "explanation": "The adapter exposes the Reader interface while delegating to the incompatible LegacyApi method. Clients can use legacy code through the expected contract.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "interface Stream { write(s): void; }\nclass FileStream implements Stream { write(s) {} }\nclass LoggingStream implements Stream {\n  constructor(inner) { this.inner = inner; }\n  write(s) { console.log(s); this.inner.write(s); }\n}\n\nWhich pattern is shown?",
    "options": [
      "Adapter, because logging changes the interface",
      "Factory Method, because a stream is created",
      "Observer, because logging watches writes",
      "Decorator; it preserves Stream and augments write behavior"
    ],
    "correctIndex": 3,
    "explanation": "LoggingStream implements the same interface and delegates to the wrapped stream after adding logging. Decorators can be stacked without subclassing each combination.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "abstract class Report {\n  build() { this.header(); this.body(); this.footer(); }\n  header() {}\n  footer() {}\n  abstract body(): void;\n}\n\nWhich pattern is shown?",
    "options": [
      "Strategy; body is injected at runtime",
      "Observer; steps subscribe to build",
      "Template Method; build fixes the algorithm skeleton",
      "Adapter; body translates formats"
    ],
    "correctIndex": 2,
    "explanation": "The base class controls the sequence while subclasses fill in the abstract step. Hooks such as header can be overridden without changing the skeleton.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "class Translator {\n  constructor(db, cache, logger) {}\n  translate(text) {\n    const hit = this.cache.get(text);\n    const result = hit || this.db.lookup(text);\n    this.logger.log(text);\n    return result;\n  }\n}\n\nWhat role does Translator play?",
    "options": [
      "An Observer notifying cache and logger",
      "A Facade simplifying a multi-step subsystem task",
      "A Strategy chosen by the caller",
      "A Decorator of the database"
    ],
    "correctIndex": 1,
    "explanation": "Translator hides coordination of cache, database, and logging behind one method. Clients no longer need to know the subsystem details.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "class Price {\n  value(item) {\n    let total = item.base;\n    if (item.tax) total += item.base * item.tax;\n    if (item.fee) total += item.fee;\n    return total;\n  }\n}\n\nWhich change is a behavior-preserving refactor?",
    "options": [
      "Extract calculateTax and addFee helpers with no behavior change",
      "Remove the tax branch to shorten the method",
      "Change the return type to string",
      "Add a database call inside value"
    ],
    "correctIndex": 0,
    "explanation": "Extracting named helpers improves readability while keeping the same arithmetic. Refactoring must not change observable behavior, so tests should confirm the result.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "class Processor {\n  run(o) {\n    a.update(o.x);\n    b.update(o.y);\n    c.update(o.z);\n    d.update(o.w);\n  }\n}\n\nWhich smell is most likely if this change pattern repeats in many classes?",
    "options": [
      "Dead code",
      "Refused bequest",
      "Speculative generality",
      "Shotgun surgery; one concept is scattered across many classes"
    ],
    "correctIndex": 3,
    "explanation": "When a single change requires edits in many places, the design lacks cohesion. Grouping related behavior together is the usual corrective refactor.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "class Invoice {\n  total(items, tax) { return items.reduce((a, i) => a + i, 0) * (1 + tax); }\n}\n\nWhat makes this easy to unit test?",
    "options": [
      "It writes to a real database",
      "It depends on the system clock",
      "It is a pure computation with explicit inputs and no hidden dependencies",
      "It reads environment variables"
    ],
    "correctIndex": 2,
    "explanation": "Deterministic outputs from explicit inputs need no external setup. Tests can call total with known arrays and assert exact values.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "refactoring"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "type Result =\n  { ok: true; value: number } |\n  { ok: false; error: string };\nfunction show(r: Result) {\n  if (r.ok) return r.value;\n  return r.error;\n}\n\nWhat does this demonstrate?",
    "options": [
      "Using any to avoid compiler checks",
      "A discriminated union that narrows invalid states away",
      "Inheritance with abstract methods",
      "A Decorator around Result"
    ],
    "correctIndex": 1,
    "explanation": "The ok literal tag lets TypeScript narrow the union to one variant in each branch. This models success and failure explicitly instead of relying on optional fields.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "class UserCard extends React.Component {\n  state = { data: null };\n  componentDidMount() { fetchUser(this.props.id).then(d => this.setState({ data: d })); }\n  render() { return this.props.renderCard(this.state.data); }\n}\n\nWhich refactor best follows SRP?",
    "options": [
      "Move fetching into the renderCard callback",
      "Add more state fields to UserCard",
      "Delete componentDidMount",
      "Move data fetching into a hook or service and keep the class about presentation"
    ],
    "correctIndex": 3,
    "explanation": "Data acquisition and presentation are separate reasons to change. Moving fetching out leaves the component responsible for rendering only.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "class PlaceOrder {\n  constructor(db) { this.db = db; }\n  run(cmd) { this.db.query(\"INSERT INTO orders ...\"); }\n}\n\nWhich change best follows Clean Architecture?",
    "options": [
      "Depend on an OrderRepository interface implemented in the infrastructure layer",
      "Import the ORM directly into the use case",
      "Put SQL inside the entity class",
      "Move business rules into the database schema"
    ],
    "correctIndex": 0,
    "explanation": "A use case should depend on an abstraction that the infrastructure layer implements. The dependency then points inward and SQL stays outside the core.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "class Money {\n  constructor(amount, currency) { this.amount = amount; this.currency = currency; }\n  add(other) { return new Money(this.amount + other.amount, this.currency); }\n}\n\nWhich DDD concept does this illustrate?",
    "options": [
      "An aggregate root with identity",
      "A domain service calling a repository",
      "A value object; equality is by attributes and instances are immutable in spirit",
      "An anti-corruption layer for external APIs"
    ],
    "correctIndex": 2,
    "explanation": "Money has no identity and derives its meaning from amount and currency. Returning a new instance instead of mutating reflects value object semantics.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "class Invoice {\n  constructor() { this.gateway = new StripeGateway(); }\n  charge(amount) { return this.gateway.charge(amount); }\n}\n\nWhy is this hard to unit test, and what fixes it?",
    "options": [
      "It has too few methods; add more assertions",
      "DIP violation; inject a PaymentGateway interface so a fake can be used",
      "ISP violation; split Invoice into two classes",
      "OCP violation; add a switch for gateways"
    ],
    "correctIndex": 1,
    "explanation": "The concrete gateway is created inside the class, so tests would hit a real payment provider. Injecting an abstraction allows a controlled fake.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dip"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "class Application {\n  parseCsv() {}\n  sendEmail() {}\n  renderChart() {}\n  runSql() {}\n  handleHttp() {}\n}\n\nWhich anti-pattern is this?",
    "options": [
      "Strategy",
      "Observer",
      "Adapter",
      "God object; unrelated responsibilities are concentrated in one class"
    ],
    "correctIndex": 3,
    "explanation": "A God object accumulates many unrelated duties and becomes a bottleneck for change. Splitting it into focused collaborators is the standard remedy.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "class User {\n  constructor(name) { this.name = name; }\n  save() { db.save(this); }\n  toCsv() { return this.name + \",\"; }\n}\n\nWhich principle is violated?",
    "options": [
      "SRP; persistence and formatting are not domain entity concerns",
      "LSP; User cannot be subclassed",
      "OCP; name cannot be changed",
      "ISP; the interface is too small"
    ],
    "correctIndex": 0,
    "explanation": "The entity now changes for storage and export reasons as well as domain rules. Moving those duties to a repository and a formatter restores focus.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "ddd"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "class Notifier {\n  send(user, channel) {\n    if (channel === \"sms\") return this.sms(user);\n    return this.email(user);\n  }\n}\n\nWhat is the OCP-friendly refactor?",
    "options": [
      "Add another if for push notifications",
      "Make sms and email private",
      "Inject a map of channel names to Notifier strategy objects",
      "Add a default case that logs"
    ],
    "correctIndex": 2,
    "explanation": "A strategy map lets new channels be registered as new objects. The send method no longer changes when the set of channels grows.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "class Counter {\n  inc() { this.value = this.value + 1; }\n}\nclass DownCounter extends Counter {\n  inc() { this.value = this.value - 1; }\n}\n\nWhat is the LSP issue?",
    "options": [
      "The subclass has too few methods",
      "The override reverses the promised behavior of inc",
      "The base class is concrete",
      "There is no dependency injected"
    ],
    "correctIndex": 1,
    "explanation": "Callers expecting inc to increase the value get the opposite behavior from DownCounter. A separate method name or abstraction would express the difference.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "class SimplePrinter {\n  print() {}\n  scan() { throw new Error(\"no scanner\"); }\n  fax() { throw new Error(\"no fax\"); }\n}\n\nIf a Device interface requires all three methods, which principle is violated?",
    "options": [
      "DIP; the interface is injected",
      "OCP; new devices require editing",
      "SRP; print does too much",
      "ISP; the interface should be split into Printable, Scannable, and Faxable"
    ],
    "correctIndex": 3,
    "explanation": "SimplePrinter is forced to implement operations it cannot support. Splitting the interface by capability avoids meaningless throwing methods.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "class UseCase {\n  constructor() { this.repo = new SqlUserRepo(); }\n}\n\nWhich class should own the UserRepo abstraction?",
    "options": [
      "The use case or domain layer, with SQL implementation supplied from outside",
      "The SQL driver package",
      "The database server",
      "The UI component that calls the use case"
    ],
    "correctIndex": 0,
    "explanation": "DIP favors abstractions owned by the high-level policy. The infrastructure layer implements that interface and is injected at the composition root.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "clean-architecture"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "class Checkout {\n  pay(method, amount) {\n    if (method === \"card\") return card(amount);\n    if (method === \"cash\") return cash(amount);\n  }\n}\n\nWhat does this code demonstrate?",
    "options": [
      "A Facade hiding payment details",
      "An Observer of payment methods",
      "An OCP violation that a Strategy family can fix",
      "An LSP violation in Checkout"
    ],
    "correctIndex": 2,
    "explanation": "Each new payment method requires editing pay, which violates OCP. Strategies behind a common interface move that change into new classes.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "class Store {\n  constructor() { this.subscribers = []; }\n  on(fn) { this.subscribers.push(fn); }\n  set(v) { this.value = v; this.subscribers.forEach(fn => fn(v)); }\n}\n\nWhat is the coupling characteristic here?",
    "options": [
      "Store depends on concrete subscriber classes",
      "Store is loosely coupled to subscribers through callbacks",
      "Subscribers inherit from Store",
      "There is no notification mechanism"
    ],
    "correctIndex": 1,
    "explanation": "The store only knows the callback contract, not the concrete subscriber types. Proper unsubscribe support is still needed to avoid leaks.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "class Logger {\n  write(msg) { console.log(msg); }\n}\nclass TimestampLogger {\n  constructor(inner) { this.inner = inner; }\n  write(msg) { this.inner.write(Date.now() + \" \" + msg); }\n}\n\nWhich refactor improves the design?",
    "options": [
      "Make Logger inherit from TimestampLogger",
      "Add timestamps inside Logger and delete the second class",
      "Remove the inner field",
      "Extract a LogWriter interface so both classes share a contract"
    ],
    "correctIndex": 3,
    "explanation": "A shared interface makes the decorator substitutable for the wrapped logger. It also lets decorators be composed in any order.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "interfaces"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "class CheckoutFacade {\n  constructor(cart, payments, shipping, mailer) {}\n  place(order) {\n    this.cart.clear();\n    const id = this.payments.charge(order);\n    this.shipping.schedule(id);\n    this.mailer.confirm(id);\n  }\n}\n\nWhat is the main benefit of this class?",
    "options": [
      "It gives clients one simple entry point for a multi-step workflow",
      "It replaces all four collaborators with one database",
      "It guarantees the payment never fails",
      "It removes the need for tests"
    ],
    "correctIndex": 0,
    "explanation": "Clients call place instead of orchestrating four services in the right order. The subsystem remains available for advanced use cases.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "refactoring"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "class EmailNormalizer {\n  normalize(email) {\n    return email.trim().toLowerCase();\n  }\n}\n\nWhich test best fits a unit testing approach?",
    "options": [
      "Call normalize against a live mail server",
      "Start the whole application and submit a real form",
      "Assert that new EmailNormalizer().normalize(\"  A@B.COM \") === \"a@b.com\"",
      "Read the expected value from a configuration file"
    ],
    "correctIndex": 2,
    "explanation": "A pure function can be verified directly with a small input and exact expected output. No external infrastructure is needed.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "interface Repository {\n  get(id: string): Promise<Entity>;\n}\nclass Service {\n  constructor(private repo: Repository) {}\n  load(id: string) { return this.repo.get(id); }\n}\n\nWhat does this demonstrate?",
    "options": [
      "A concrete database connection hidden in Service",
      "Dependency inversion via a typed interface injected into the constructor",
      "An LSP violation in Repository",
      "A Factory Method creating Service"
    ],
    "correctIndex": 1,
    "explanation": "TypeScript expresses the collaborator contract with an interface and the constructor parameters declare the dependency. Concrete repositories can be swapped without changing Service.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "class UserCard extends React.Component {\n  state = { data: null };\n  componentDidMount() { fetchUser(this.props.id).then(d => this.setState({ data: d })); }\n  render() { return this.props.renderCard(this.state.data); }\n}\n\nWhich refactor best follows SRP?",
    "options": [
      "Move fetching into the renderCard callback",
      "Add more state fields to UserCard",
      "Delete componentDidMount",
      "Extract data retrieval into a custom hook and leave the class with presentation only"
    ],
    "correctIndex": 3,
    "explanation": "Data acquisition and presentation are separate reasons to change. Moving fetching out leaves the component responsible for rendering only.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "class TransferMoney {\n  constructor(db) { this.db = db; }\n  run(cmd) {\n    this.db.query(\"UPDATE accounts SET ...\");\n  }\n}\n\nWhat is the main architectural problem?",
    "options": [
      "The use case depends directly on SQL infrastructure instead of an abstraction",
      "Entities have too few fields",
      "The database is located outside the application",
      "The class is too small to test"
    ],
    "correctIndex": 0,
    "explanation": "Business rules are entangled with a concrete storage mechanism. Introducing a repository interface at the boundary keeps the use case independent of SQL.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "class Order {\n  id: string;\n  status = \"new\";\n  ship() { this.status = \"shipped\"; }\n}\n\nWhich DDD concept does Order best represent?",
    "options": [
      "A value object with no identity",
      "A repository implementation",
      "An entity with identity and a lifecycle",
      "A data transfer object for the UI"
    ],
    "correctIndex": 2,
    "explanation": "Order has a distinct identity and changes state over time, which are entity characteristics. Invariants around transitions belong inside the entity.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "class PriceService {\n  total(cart) {\n    const tax = new TaxCalculator().for(cart);\n    const fee = new Gateway().fee();\n    return cart.sum() + tax + fee;\n  }\n}\n\nWhy is this hard to isolate in tests?",
    "options": [
      "It has no return value",
      "It constructs collaborators internally, so dependencies cannot be replaced",
      "It uses an interface for tax",
      "It is a pure function with no state"
    ],
    "correctIndex": 1,
    "explanation": "Hidden construction ties the service to concrete tax and gateway implementations. Injecting those collaborators lets tests supply deterministic fakes.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "class Utils {\n  static format() {}\n  static validate() {}\n  static connect() {}\n  static render() {}\n  static send() {}\n}\n\nWhich anti-pattern is most evident?",
    "options": [
      "Strategy",
      "Decorator",
      "Observer",
      "God object / miscellaneous utility class with unrelated responsibilities"
    ],
    "correctIndex": 3,
    "explanation": "A grab-bag utility class has low cohesion and no clear single purpose. Splitting it into focused services improves discoverability and testability.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "class Cart {\n  total(items) {\n    let sum = 0;\n    for (const i of items) {\n      if (i.active) sum += i.price;\n    }\n    return sum;\n  }\n}\n\nWhich change is a behavior-preserving refactor?",
    "options": [
      "Replace the loop with items.filter(i => i.active).reduce((s, i) => s + i.price, 0)",
      "Include inactive items in the sum",
      "Round the result up",
      "Return a string instead of a number"
    ],
    "correctIndex": 0,
    "explanation": "The filter and reduce version computes the same value for every input while expressing intent more directly. Refactoring must leave observable behavior unchanged.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "class Order {\n  calculateTotal() { /* tax, shipping, and discount logic in one method */ }\n}\n\nWhich smell and refactor fit best?",
    "options": [
      "Dead code; delete the method",
      "Feature envy; move all logic into the database",
      "Long method; extract tax, shipping, and discount calculations into focused methods or objects",
      "LSP violation; create a subclass"
    ],
    "correctIndex": 2,
    "explanation": "A method that spans several concerns is hard to read and test. Extracting each concern into named pieces makes behavior clearer without changing results.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "class Notifier {\n  constructor() { this.client = new MailClient(); }\n}\n\nWhich change demonstrates dependency injection?",
    "options": [
      "Add a new MailClient inside send",
      "Accept a MailClient parameter in the constructor",
      "Make client a global variable",
      "Hard-code a different client for tests"
    ],
    "correctIndex": 1,
    "explanation": "Accepting the collaborator as a parameter makes the dependency explicit and replaceable. The class no longer decides which concrete client to use.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "tests-and-solid"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "class Formatter {\n  constructor(strategy) { this.strategy = strategy; }\n  format(value) { return this.strategy(value); }\n}\nconst csv = new Formatter(v => v.join(\",\"));\n\nWhat does this demonstrate?",
    "options": [
      "Inheritance of Formatter by the strategy",
      "A violation of LSP",
      "A Factory Method that creates Formatters",
      "Composition; behavior is supplied by a collaborating function"
    ],
    "correctIndex": 3,
    "explanation": "Formatter delegates the varying step to an injected function instead of subclassing. The relationship is assembled at construction time, which is composition.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "strategy"
    ]
  }
];
