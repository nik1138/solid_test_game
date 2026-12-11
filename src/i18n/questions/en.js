// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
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
    "question": "```\nclass User {\n  saveToDatabase(user) {}\n  sendWelcomeEmail(user) {}\n}\n```\n\nWhich principle is violated, and what refactor fixes it?",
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
    "question": "```\nclass DiscountCalculator {\n  discount(order) {\n    if (order.type === \"VIP\") return 0.2;\n    if (order.type === \"NEW\") return 0.1;\n    return 0;\n  }\n}\n```\n\nWhich principle is violated when every new type requires editing this method?",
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
    "question": "```\nclass Rectangle {\n  setWidth(w) { this.width = w; }\n}\nclass Square extends Rectangle {\n  setWidth(w) { throw new Error(\"unsupported\"); }\n}\n```\n\nWhich principle is violated?",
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
    "question": "```\ninterface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n```\n\nWhich principle is violated?",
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
    "question": "```\nclass OrderService {\n  constructor() {\n    this.repo = new SqlOrderRepository();\n  }\n}\n```\n\nWhich principle is violated, and what refactor helps?",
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
    "question": "```\nclass PaymentProcessor {\n  charge(amount) {}\n  formatCurrency(amount) {}\n  logAudit(message) {}\n  sendReceipt(email) {}\n}\n```\n\nWhich foundation concept is weakest in this class?",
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
    "question": "```\nclass EmailService {\n  constructor() {\n    this.client = new SmtpClient();\n    this.logger = new FileLogger();\n  }\n  send(message) {}\n}\n```\n\nWhat design issue is shown?",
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
    "question": "```\ninterface PaymentProcessor {\n  pay(amount: number): void;\n}\nclass Checkout {\n  constructor(processor: PaymentProcessor) {}\n}\n```\n\nWhat does the interface mainly demonstrate?",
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
    "question": "```\nclass BankAccount {\n  balance = 0;\n  withdraw(amount) { this.balance -= amount; }\n}\n```\n\nWhat is the main encapsulation problem?",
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
    "question": "```\nclass Animal {\n  speak() {}\n}\nclass Dog extends Animal {\n  speak() { return \"woof\"; }\n}\n```\n\nWhat does this code demonstrate?",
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
    "question": "```\nclass Engine {\n  start() {}\n}\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n```\n\nWhat does Car demonstrate?",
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
    "question": "```\ninterface Shape { area(): number; }\nclass Circle implements Shape { area() { return 1; } }\nclass Square implements Shape { area() { return 2; } }\nfunction total(shapes) { return shapes.reduce((sum, s) => sum + s.area(), 0); }\n```\n\nWhat is demonstrated?",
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
    "question": "```\ninterface Readable { read(): string; }\ninterface Writable { write(text: string): void; }\nclass ReadOnlyStore implements Readable {\n  read() { return \"data\"; }\n}\n```\n\nWhich principle is reflected by keeping Readable separate from Writable?",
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
    "question": "```\nclass InvoiceService {\n  constructor(taxCalculator) { this.tax = taxCalculator; }\n}\n```\n\nWhich technique is used here?",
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
    "question": "```\nabstract class Dialog {\n  createButton() { return new Button(); }\n  render() { this.createButton(); }\n}\nclass MacDialog extends Dialog {\n  createButton() { return new MacButton(); }\n}\n```\n\nWhich pattern is illustrated?",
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
    "question": "```\ninterface ShippingCost { calculate(order): number; }\nclass StandardShipping implements ShippingCost { calculate(order) { return 5; } }\nclass Checkout {\n  constructor(cost) { this.cost = cost; }\n}\n```\n\nWhich pattern is demonstrated?",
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
    "question": "```\nclass EventBus {\n  constructor() { this.listeners = []; }\n  subscribe(fn) { this.listeners.push(fn); }\n  publish(event) { this.listeners.forEach(fn => fn(event)); }\n}\n```\n\nWhich pattern is demonstrated?",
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
    "question": "```\ninterface Logger { log(message): void; }\nclass LegacyWriter { writeLine(text) {} }\nclass LoggerAdapter implements Logger {\n  constructor(legacy) { this.legacy = legacy; }\n  log(message) { this.legacy.writeLine(message); }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\nclass Notifier { send(message) { console.log(message); } }\nclass SlackNotifier {\n  constructor(inner) { this.inner = inner; }\n  send(message) { this.inner.send(\"SLACK \" + message); }\n}\n```\n\nWhich pattern is demonstrated?",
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
    "question": "```\nabstract class Report {\n  build() {\n    this.load();\n    this.format();\n    this.save();\n  }\n}\nclass PdfReport extends Report { load() {} format() {} save() {} }\n```\n\nWhich pattern is shown?",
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
    "question": "```\nclass CheckoutFacade {\n  constructor(inventory, payment) { this.inventory = inventory; this.payment = payment; }\n  placeOrder(order) { this.inventory.reserve(order); this.payment.charge(order); }\n}\n```\n\nWhat pattern is demonstrated?",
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
    "question": "```\nconst handlers = {\n  pdf: pdfHandler,\n  csv: csvHandler\n};\nfunction exportReport(kind) { return handlers[kind].render(); }\n```\n\nWhich refactoring best removes an old switch statement like this?",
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
    "question": "```\nclass UtilityUser {\n  validateEmail() {}\n  calculateTax() {}\n  renderChart() {}\n  sendSms() {}\n}\n```\n\nWhich code smell is strongest?",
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
    "question": "```\nclass InvoiceService {\n  constructor(clock) { this.clock = clock; }\n  isOverdue(invoice) { return this.clock.now() > invoice.due; }\n}\n```\n\nWhy is this unit-test friendly?",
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
    "question": "```\ninterface PaymentGateway {\n  authorize(amount: number): Promise<string>;\n  capture(id: string): Promise<void>;\n}\ndeclare const gateway: PaymentGateway;\n```\n\nWhat does this show about SOLID in TypeScript?",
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
    "question": "```\nfunction UserCard({ user }) {\n  const formatted = fetchCurrency(user.balance);\n  return renderTable(formatted);\n}\n```\n\nWhich SOLID issue appears in this React component?",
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
    "question": "```\ninterface OrderRepository {\n  find(id: string): Promise<Order>;\n}\nclass PlaceOrder {\n  constructor(repo: OrderRepository) { this.repo = repo; }\n}\n```\n\nWhich clean architecture idea is shown?",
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
    "question": "```\nclass Order {\n  #total = 0;\n  addItem(item) { this.#total += item.price; }\n  markPaid() { this.paid = true; }\n}\n```\n\nWhich DDD practice does this show?",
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
    "question": "```\nclass FakeOrderRepository implements OrderRepository {\n  find(id) { return Promise.resolve(fixtures[id]); }\n}\n```\n\nWhy does this support tests and SOLID?",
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
    "question": "```\nclass ReportService {\n  generate() {\n    const logger = new DatabaseLogger();\n    logger.write(\"report\");\n  }\n}\n```\n\nWhich anti-pattern is present?",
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
    "question": "```\nclass Report {\n  loadData() {}\n  calculateTotals() {}\n  renderPdf() {}\n  uploadToS3() {}\n}\n```\n\nWhich principle is violated?",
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
    "question": "```\nclass Parser {\n  parse(input, kind) {\n    if (kind === \"json\") return JSON.parse(input);\n    if (kind === \"yaml\") return parseYaml(input);\n  }\n}\n```\n\nAdding XML requires editing this class. Which principle is violated?",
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
    "question": "```\nclass Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n```\n\nWhich principle is violated?",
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
    "question": "```\ninterface Printer { print(): void; fax(): void; scan(): void; }\nclass BasicPrinter implements Printer {\n  print() {}\n  fax() { throw new Error(\"no fax\"); }\n  scan() { throw new Error(\"no scan\"); }\n}\n```\n\nWhich principle is violated?",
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
    "question": "```\nclass NotificationService {\n  send(message) {\n    const sender = new EmailSender();\n    sender.deliver(message);\n  }\n}\n```\n\nWhich principle is violated?",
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
    "question": "```\nclass PaymentProcessor {\n  pay(amount) {}\n  formatDate(date) {}\n  writeLog(text) {}\n  sendEmail(address) {}\n}\n```\n\nWhich foundation concept is weakest?",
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
    "question": "```\nclass OrderTotal {\n  value(order) {\n    return PaymentGateway.round(order.subtotal * order.taxRate);\n  }\n}\n```\n\nWhat coupling problem appears?",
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
    "question": "```\ninterface Notifier {\n  send(message: string): void;\n}\nclass Checkout {\n  constructor(notifier: Notifier) {}\n}\n```\n\nWhat is the main benefit of Notifier here?",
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
    "question": "```\nclass Counter {\n  count = 0;\n  increment() { this.count++; }\n}\n```\n\nWhat encapsulation refactor is most appropriate?",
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
    "question": "```\nclass Person {\n  describe() { return \"person\"; }\n}\nclass Student extends Person {\n  describe() { return \"student \" + super.describe(); }\n}\n```\n\nWhat does this demonstrate?",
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
    "question": "```\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  drive() { this.engine.start(); }\n}\nconst car = new Car(new ElectricEngine());\n```\n\nWhich two ideas are shown?",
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
    "question": "```\ninterface Discount {\n  apply(total: number): number;\n}\nclass VipDiscount implements Discount { apply(total) { return total * 0.8; } }\nclass Checkout {\n  constructor(discount) { this.discount = discount; }\n}\n```\n\nWhat is demonstrated?",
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
    "question": "```\ninterface ReadRepository { get(id: string): Promise<Item>; }\ninterface ListRepository { list(): Promise<Item[]>; }\nclass ItemService {\n  constructor(repo: ReadRepository & ListRepository) {}\n}\n```\n\nWhich principle guided the interface split?",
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
    "question": "```\nclass ReportController {\n  constructor(renderer) { this.renderer = renderer; }\n}\nconst controller = new ReportController(new HtmlRenderer());\n```\n\nWhich technique is shown?",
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
    "question": "```\nclass Dialog {\n  createButton() { return new Button(); }\n}\nclass LinuxDialog extends Dialog {\n  createButton() { return new LinuxButton(); }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\nclass Sorter {\n  constructor(strategy) { this.strategy = strategy; }\n  sort(items) { return this.strategy.sort(items); }\n}\n```\n\nWhich pattern is demonstrated?",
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
    "question": "```\nclass Topic {\n  constructor() { this.subscribers = []; }\n  subscribe(fn) { this.subscribers.push(fn); }\n  publish(value) { this.subscribers.forEach(fn => fn(value)); }\n}\n```\n\nWhich pattern is demonstrated?",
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
    "question": "```\ninterface Thermometer { readCelsius(): number; }\nclass FahrenheitSensor {\n  readFahrenheit() { return 72; }\n}\nclass CelsiusAdapter implements Thermometer {\n  readCelsius() { return (new FahrenheitSensor().readFahrenheit() - 32) * 5 / 9; }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\nclass Service { run() { return \"base\"; } }\nclass LoggingService {\n  constructor(inner) { this.inner = inner; }\n  run() { console.log(\"run\"); return this.inner.run(); }\n}\n```\n\nWhich pattern is demonstrated?",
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
    "question": "```\nabstract class Game {\n  run() { this.setup(); this.play(); this.teardown(); }\n}\nclass Chess extends Game {\n  setup() {}\n  play() {}\n  teardown() {}\n}\n```\n\nWhich pattern is demonstrated?",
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
    "question": "Which forms can dependency injection take when collaborators are supplied to an object?",
    "options": [
      "Constructor, setter, and method injection",
      "Only constructor injection",
      "Only assignment to global variables",
      "Inheritance from a base class"
    ],
    "correctIndex": 0,
    "explanation": "Dependencies can be injected through the constructor, through setter methods after construction, or as parameters to individual methods. Constructor injection is usually preferred because required dependencies are guaranteed to be present.",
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
    "question": "```\nclass Invoice {\n  calculateTotal(items) {}\n  saveToDb() {}\n  printPdf() {}\n}\n```\n\nWhich principle is violated, and what refactor fixes it?",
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
    "question": "```\nclass Notifier {\n  send(user, channel) {\n    if (channel === \"email\") return this.email(user);\n    if (channel === \"sms\") return this.sms(user);\n  }\n}\n```\n\nWhich principle is violated when a push channel is added?",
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
    "question": "```\nclass ReadOnlyFile {\n  read() { return \"data\"; }\n  write(text) { throw new Error(\"read only\"); }\n}\nclass Config extends ReadOnlyFile {\n  read() { return super.read(); }\n}\n```\n\nWhat does this demonstrate?",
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
    "question": "```\ninterface Store {\n  read(key): string;\n  write(key, value): void;\n}\nclass Report implements Store {\n  read(k) { return k; }\n  write() { throw new Error(\"no\"); }\n}\n```\n\nWhich principle is violated?",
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
    "question": "```\nclass Checkout {\n  constructor() {\n    this.gateway = new StripeGateway();\n  }\n}\n```\n\nWhich refactor best applies DIP?",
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
    "question": "```\nclass Utils {\n  formatDate(d) {}\n  hashPassword(p) {}\n  calculateTax(n) {}\n  connectToDb() {}\n}\n```\n\nWhich concept is weakest here?",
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
    "question": "```\nclass OrderService {\n  place(order) {\n    const db = new SqlDatabase();\n    db.open();\n    return db.save(order);\n  }\n}\n```\n\nWhich change reduces coupling?",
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
    "question": "```\ninterface PaymentGateway {\n  charge(amount: number): Receipt;\n}\nclass Checkout {\n  pay(g: PaymentGateway) { return g.charge(10); }\n}\n```\n\nWhat does this code demonstrate?",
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
    "question": "```\nclass BankAccount {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\n```\n\nWhich refactor improves encapsulation?",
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
    "question": "```\nclass Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n```\n\nWhich statement is accurate?",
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
    "question": "```\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { return this.engine.start(); }\n}\n```\n\nWhat does this demonstrate?",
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
    "question": "```\ninterface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3; } }\nclass Square implements Shape { area() { return 4; } }\nconst total = shapes.reduce((s, x) => s + x.area(), 0);\n```\n\nWhat is demonstrated?",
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
    "question": "```\ninterface Repository<T> {\n  find(id: string): T;\n  save(item: T): void;\n}\n```\n\nWhat does this interface express?",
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
    "question": "```\nclass Report {\n  constructor(formatter) {\n    this.formatter = formatter;\n  }\n}\nconst report = new Report(new CsvFormatter());\n```\n\nWhich pattern is shown?",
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
    "question": "```\nabstract class Dialog {\n  abstract createButton(): Button;\n  render() { return this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\nclass Cart {\n  constructor(strategy) { this.strategy = strategy; }\n  total() { return this.strategy.compute(this.items); }\n}\ncart.strategy = new HolidayDiscount();\n```\n\nWhich pattern is shown?",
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
    "question": "```\nclass Store {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  change(v) { this.listeners.forEach(fn => fn(v)); }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\ninterface Target { request(): string; }\nclass Legacy {\n  specificRequest() { return \"old\"; }\n}\nclass Bridge implements Target {\n  constructor(l) { this.l = l; }\n  request() { return this.l.specificRequest(); }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\nclass Service {\n  run() { return \"base\"; }\n}\nclass LoggingService extends Service {\n  constructor(inner) { super(); this.inner = inner; }\n  run() { log(this.inner.run()); return this.inner.run(); }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\nabstract class Report {\n  build() { this.load(); return this.format(); }\n  abstract load(): void;\n  abstract format(): string;\n}\nclass PdfReport extends Report {\n  load() {}\n  format() { return \"pdf\"; }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\nclass CheckoutFacade {\n  buy(cart) {\n    const inv = new Inventory();\n    const pay = new Payment();\n    return pay.charge(inv.reserve(cart));\n  }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\nclass Price {\n  total(items) {\n    let sum = 0;\n    for (const i of items) sum += i.price;\n    return sum;\n  }\n}\n```\n\nIf a helper is extracted and behavior stays identical, what is this called?",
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
    "question": "```\nclass Order {\n  a() { return this.x * this.y; }\n  b() { return this.x + this.y; }\n  c() { return this.z; }\n}\n```\n\nWhich smell is most evident?",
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
    "question": "```\nclass Tax {\n  constructor(rate) { this.rate = rate; }\n  apply(n) { return n * this.rate; }\n}\ntest(\"tax\", () => expect(new Tax(0.2).apply(50)).toBe(10));\n```\n\nWhy is this easy to unit test?",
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
    "question": "```\ninterface Logger { log(m: string): void; }\nclass Service {\n  constructor(private logger: Logger) {}\n  run() { this.logger.log(\"ok\"); }\n}\n```\n\nWhich SOLID practice is visible?",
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
    "question": "```\nclass UserCard extends Component {\n  render() {\n    return <Card><Avatar src={this.props.avatar} /><Name value={this.props.name} /></Card>;\n  }\n}\n```\n\nWhich principle does this illustrate?",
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
    "question": "```\nclass CreateUser {\n  constructor(private repo: UserRepository) {}\n  execute(name) { return this.repo.save({ name }); }\n}\n```\n\nWhy does this use case follow Clean Architecture?",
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
    "question": "```\nclass Order {\n  private items: Item[] = [];\n  add(item) {\n    if (item.price <= 0) throw new Error(\"invalid\");\n    this.items.push(item);\n  }\n}\n```\n\nWhat does this show?",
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
    "question": "```\nclass Notifier {\n  constructor(private sender: Sender) {}\n  notify(m) { this.sender.send(m); }\n}\ntest(\"notifies\", () => new Notifier({ send: spy }).notify(\"hi\"));\n```\n\nWhich design choice enables this test?",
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
    "question": "```\nclass App {\n  user, cart, db, mail, tax, log, ui, cache, config;\n  run() { /* everything */ }\n}\n```\n\nWhich anti-pattern best fits?",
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
    "question": "```\nclass InvoiceService {\n  constructor() {\n    this.db = new Db();\n    this.mail = new Mailer();\n  }\n  finalize(i) { this.db.save(i); this.mail.send(i); }\n}\n```\n\nWhich two improvements apply?",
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
    "question": "```\nclass Shipper {\n  cost(o) {\n    if (o.mode === \"air\") return 10;\n    if (o.mode === \"sea\") return 2;\n  }\n}\n```\n\nWhat refactor adds new modes without editing Shipper?",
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
    "question": "```\nclass Base {\n  run() { return 1; }\n}\nclass Child extends Base {\n  run() { throw new Error(\"nope\"); }\n}\nfunction use(b: Base) { return b.run(); }\n```\n\nWhat is the cleanest refactor?",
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
    "question": "```\ninterface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n```\n\nWhat is the best refactor?",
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
    "question": "```\nclass Service {\n  run() { return new MySqlRepo().all(); }\n}\n```\n\nWhich two patterns help invert this dependency?",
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
    "question": "```\ninterface Stream { write(s: string): void; }\nclass Buffered implements Stream {\n  constructor(private inner: Stream) {}\n  write(s) { this.inner.write(s.toUpperCase()); }\n}\n```\n\nWhich two concepts are combined?",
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
    "question": "```\ninterface Renderer { draw(): string; }\nclass Legacy { paint() { return \"svg\"; } }\nclass LegacyRenderer implements Renderer {\n  draw() { return new Legacy().paint(); }\n}\nfunction show(r: Renderer) { return r.draw(); }\n```\n\nWhat is demonstrated?",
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
    "question": "```\ninterface Listener { changed(v: number): void; }\nclass Source {\n  private ls: Listener[] = [];\n  add(l: Listener) { this.ls.push(l); }\n  emit(v: number) { this.ls.forEach(l => l.changed(v)); }\n}\n```\n\nWhat does the interface provide?",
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
    "question": "```\nabstract class Parser {\n  parse(text) {\n    const clean = this.clean(text);\n    return this.convert(clean);\n  }\n  abstract clean(t): string;\n  abstract convert(t): string;\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\ninterface Sort { run(a: number[]): number[]; }\nclass Sorter {\n  constructor(private s: Sort) {}\n  sort(a) { return this.s.run(a); }\n}\nconst s = new Sorter(makeSort(\"quick\"));\n```\n\nWhich two concepts appear?",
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
    "question": "```\nclass Cache {\n  #store = new Map();\n  get(k, inner) {\n    if (!this.#store.has(k)) this.#store.set(k, inner.get(k));\n    return this.#store.get(k);\n  }\n}\n```\n\nWhich two concepts appear?",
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
    "question": "```\nclass Profile {\n  updateName(n) {}\n  renderAvatar() {}\n  syncToCrm() {}\n  sendPush() {}\n}\n```\n\nWhich refactor improves cohesion?",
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
    "question": "```\nclass Button {\n  onClick: (() => void)[] = [];\n  on(fn) { this.onClick.push(fn); }\n  click() { this.onClick.forEach(fn => fn()); }\n}\n```\n\nWhy does this lower coupling?",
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
    "question": "```\nclass Api {\n  get(path) { return this.client.request(\"GET\", path); }\n  post(path, body) { return this.client.request(\"POST\", path, body); }\n}\n```\n\nWhat does Api act as?",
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
    "question": "```\nclass Calc {\n  getDiscount(c) {\n    if (c.count > 10) return 0.1;\n    if (c.vip) return 0.2;\n    return 0;\n  }\n  sendEmail(c) {}\n}\n```\n\nWhich smell and refactor fit?",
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
    "question": "```\nclass Settings {\n  parseConfig() {}\n  connectDb() {}\n  renderMenu() {}\n  sendAnalytics() {}\n}\n```\n\nWhich anti-pattern is closest?",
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
    "question": "```\nclass Auth {\n  login(u) {\n    const api = new RemoteApi();\n    return api.verify(u);\n  }\n}\n```\n\nWhy is this hard to unit test?",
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
    "question": "```\ninterface Payment {\n  capturing(): boolean;\n  amount(): number;\n}\nclass Order {\n  pay(p: Payment) { if (!p.capturing()) throw new Error(\"unpaid\"); }\n}\n```\n\nWhat does this model?",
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
    "question": "```\nclass SendWelcome {\n  constructor(private mailer: Mailer) {}\n  execute(email) { this.mailer.send(email); }\n}\n```\n\nWhich layer responsibility does this illustrate?",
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
    "question": "```\nclass List extends Component {\n  render() {\n    return <ul>{this.props.items.map((x, i) =>\n      <li key={i}>{this.props.renderItem(x)}</li>)}</ul>;\n  }\n}\n```\n\nWhich SOLID idea does renderItem demonstrate?",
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
    "question": "Which of the following is a classic example of a code smell?",
    "options": [
      "A long method that does many unrelated things",
      "A passing unit test",
      "A documented public API",
      "An immutable value object"
    ],
    "correctIndex": 0,
    "explanation": "A long method is a classic code smell: a surface symptom that may point to hidden responsibilities and a deeper design problem. Smells such as long methods or shotgun surgery signal somewhere worth investigating and refactoring, not a definite bug.",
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
    "question": "```\nclass Report {\n  build(data) { /* format rows */ }\n  email(address) { /* send SMTP */ }\n  archive() { /* write to storage */ }\n}\n```\n\nWhich principle is violated, and what refactor fixes it?",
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
    "question": "```\nclass Shipping {\n  cost(order) {\n    if (order.type === \"air\") return 10;\n    if (order.type === \"sea\") return 4;\n  }\n}\n```\n\nWhat breaks when a third shipping type is introduced?",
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
    "question": "```\nclass Collection {\n  add(x) { this.items.push(x); }\n}\nclass FixedCollection extends Collection {\n  add(x) { throw new Error(\"frozen\"); }\n}\n```\n\nWhat does this demonstrate?",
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
    "question": "```\ninterface Worker {\n  work(): void;\n  eat(): void;\n  sleep(): void;\n}\nclass Robot implements Worker { work() {} eat() {} sleep() {} }\n```\n\nWhich principle is violated?",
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
    "question": "```\nclass Orders {\n  constructor() {\n    this.db = new PostgresDb();\n  }\n}\n```\n\nWhich refactor best applies DIP?",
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
    "question": "```\nclass Helper {\n  parseCsv(text) {}\n  rotateImage(img) {}\n  hashPassword(pwd) {}\n  connectToDb() {}\n}\n```\n\nWhich design issue is most evident?",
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
    "question": "```\nclass Cart {\n  total() { return this.db.query(\"SELECT price FROM items\") * 1.2; }\n}\n```\n\nWhich refactor best reduces coupling?",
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
    "question": "```\ninterface Notifier {\n  send(message: string): void;\n}\nclass EmailNotifier implements Notifier { send(m) {} }\n```\n\nWhat does the interface provide?",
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
    "question": "```\nclass Wallet {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\nlet w = new Wallet();\nw.balance = -100;\n```\n\nWhich principle is broken?",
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
    "question": "```\nclass Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n```\n\nWhich issue does this illustrate?",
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
    "question": "```\nclass Engine { start() {} }\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n```\n\nWhat does this demonstrate?",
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
    "question": "```\ninterface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3.14; } }\nclass Square implements Shape { area() { return 4; } }\nconst s: Shape = new Circle();\ns.area();\n```\n\nWhat is demonstrated?",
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
    "question": "```\ninterface Cache {\n  get(k: string): string;\n  set(k: string, v: string): void;\n  clear(): void;\n}\n```\n\nWhat does this interface define?",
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
    "question": "```\nclass Service {\n  constructor(clock) { this.clock = clock; }\n  isExpired(t) { return this.clock.now() > t; }\n}\nconst s = new Service(new Clock());\n```\n\nWhat is the injected clock for?",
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
    "question": "```\nabstract class Dialog {\n  abstract createButton(): Button;\n  render() { this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\ninterface Sort { run(items) {} }\nclass QuickSort implements Sort { run(items) {} }\nclass MergeSort implements Sort { run(items) {} }\nclass Table {\n  constructor(sort) { this.sort = sort; }\n}\n```\n\nWhich pattern is this?",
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
    "question": "```\nclass Subject {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  emit(v) { this.listeners.forEach(fn => fn(v)); }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\ninterface Reader { read(): string; }\nclass LegacyApi { fetchXml() { return \"<xml/>\"; } }\nclass LegacyAdapter implements Reader {\n  read() { return this.api.fetchXml(); }\n}\n```\n\nWhich pattern is used?",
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
    "question": "```\ninterface Stream { write(s): void; }\nclass FileStream implements Stream { write(s) {} }\nclass LoggingStream implements Stream {\n  constructor(inner) { this.inner = inner; }\n  write(s) { console.log(s); this.inner.write(s); }\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\nabstract class Report {\n  build() { this.header(); this.body(); this.footer(); }\n  header() {}\n  footer() {}\n  abstract body(): void;\n}\n```\n\nWhich pattern is shown?",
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
    "question": "```\nclass Translator {\n  constructor(db, cache, logger) {}\n  translate(text) {\n    const hit = this.cache.get(text);\n    const result = hit || this.db.lookup(text);\n    this.logger.log(text);\n    return result;\n  }\n}\n```\n\nWhat role does Translator play?",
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
    "question": "```\nclass Price {\n  value(item) {\n    let total = item.base;\n    if (item.tax) total += item.base * item.tax;\n    if (item.fee) total += item.fee;\n    return total;\n  }\n}\n```\n\nWhich change is a behavior-preserving refactor?",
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
    "question": "```\nclass Processor {\n  run(o) {\n    a.update(o.x);\n    b.update(o.y);\n    c.update(o.z);\n    d.update(o.w);\n  }\n}\n```\n\nWhich smell is most likely if this change pattern repeats in many classes?",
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
    "question": "```\nclass Invoice {\n  total(items, tax) { return items.reduce((a, i) => a + i, 0) * (1 + tax); }\n}\n```\n\nWhat makes this easy to unit test?",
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
    "question": "```\ntype Result =\n  { ok: true; value: number } |\n  { ok: false; error: string };\nfunction show(r: Result) {\n  if (r.ok) return r.value;\n  return r.error;\n}\n```\n\nWhat does this demonstrate?",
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
    "question": "```\nclass UserCard extends React.Component {\n  state = { data: null };\n  componentDidMount() { fetchUser(this.props.id).then(d => this.setState({ data: d })); }\n  render() { return this.props.renderCard(this.state.data); }\n}\n```\n\nWhich refactor best follows SRP?",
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
    "question": "```\nclass PlaceOrder {\n  constructor(db) { this.db = db; }\n  run(cmd) { this.db.query(\"INSERT INTO orders ...\"); }\n}\n```\n\nWhich change best follows Clean Architecture?",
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
    "question": "```\nclass Money {\n  constructor(amount, currency) { this.amount = amount; this.currency = currency; }\n  add(other) { return new Money(this.amount + other.amount, this.currency); }\n}\n```\n\nWhich DDD concept does this illustrate?",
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
    "question": "```\nclass Invoice {\n  constructor() { this.gateway = new StripeGateway(); }\n  charge(amount) { return this.gateway.charge(amount); }\n}\n```\n\nWhy is this hard to unit test, and what fixes it?",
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
    "question": "```\nclass Application {\n  parseCsv() {}\n  sendEmail() {}\n  renderChart() {}\n  runSql() {}\n  handleHttp() {}\n}\n```\n\nWhich anti-pattern is this?",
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
    "question": "```\nclass User {\n  constructor(name) { this.name = name; }\n  save() { db.save(this); }\n  toCsv() { return this.name + \",\"; }\n}\n```\n\nWhich principle is violated?",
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
    "question": "```\nclass Notifier {\n  send(user, channel) {\n    if (channel === \"sms\") return this.sms(user);\n    return this.email(user);\n  }\n}\n```\n\nWhat is the OCP-friendly refactor?",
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
    "question": "```\nclass Counter {\n  inc() { this.value = this.value + 1; }\n}\nclass DownCounter extends Counter {\n  inc() { this.value = this.value - 1; }\n}\n```\n\nWhat is the LSP issue?",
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
    "question": "```\nclass SimplePrinter {\n  print() {}\n  scan() { throw new Error(\"no scanner\"); }\n  fax() { throw new Error(\"no fax\"); }\n}\n```\n\nIf a Device interface requires all three methods, which principle is violated?",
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
    "question": "```\nclass UseCase {\n  constructor() { this.repo = new SqlUserRepo(); }\n}\n```\n\nWhich class should own the UserRepo abstraction?",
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
    "question": "```\nclass Checkout {\n  pay(method, amount) {\n    if (method === \"card\") return card(amount);\n    if (method === \"cash\") return cash(amount);\n  }\n}\n```\n\nWhat does this code demonstrate?",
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
    "question": "```\nclass Store {\n  constructor() { this.subscribers = []; }\n  on(fn) { this.subscribers.push(fn); }\n  set(v) { this.value = v; this.subscribers.forEach(fn => fn(v)); }\n}\n```\n\nWhat is the coupling characteristic here?",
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
    "question": "```\nclass Logger {\n  write(msg) { console.log(msg); }\n}\nclass TimestampLogger {\n  constructor(inner) { this.inner = inner; }\n  write(msg) { this.inner.write(Date.now() + \" \" + msg); }\n}\n```\n\nWhich refactor improves the design?",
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
    "question": "```\nclass CheckoutFacade {\n  constructor(cart, payments, shipping, mailer) {}\n  place(order) {\n    this.cart.clear();\n    const id = this.payments.charge(order);\n    this.shipping.schedule(id);\n    this.mailer.confirm(id);\n  }\n}\n```\n\nWhat is the main benefit of this class?",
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
    "question": "```\nclass EmailNormalizer {\n  normalize(email) {\n    return email.trim().toLowerCase();\n  }\n}\n```\n\nWhich test best fits a unit testing approach?",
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
    "question": "```\ninterface Repository {\n  get(id: string): Promise<Entity>;\n}\nclass Service {\n  constructor(private repo: Repository) {}\n  load(id: string) { return this.repo.get(id); }\n}\n```\n\nWhat does this demonstrate?",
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
    "question": "```\nclass OrderReport {\n  calculateTax(order) { /* tax rules */ }\n  saveToDatabase(order) { /* persistence */ }\n  emailReport(order) { /* mailing */ }\n  render(order) { return this.calculateTax(order); }\n}\n```\n\nWhich refactor best follows the Single Responsibility Principle?",
    "options": [
      "Add more calculations to render()",
      "Split tax calculation, persistence, mailing, and rendering into separate classes",
      "Make every method static",
      "Store the order in a global variable"
    ],
    "correctIndex": 1,
    "explanation": "OrderReport changes for tax-rule changes, storage changes, mailing changes, and presentation changes — four reasons to change. Splitting each responsibility into its own class leaves every class with a single reason to change.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "```\nclass TransferMoney {\n  constructor(db) { this.db = db; }\n  run(cmd) {\n    this.db.query(\"UPDATE accounts SET ...\");\n  }\n}\n```\n\nWhat is the main architectural problem?",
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
    "question": "```\nclass Order {\n  id: string;\n  status = \"new\";\n  ship() { this.status = \"shipped\"; }\n}\n```\n\nWhich DDD concept does Order best represent?",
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
    "question": "```\nclass PriceService {\n  total(cart) {\n    const tax = new TaxCalculator().for(cart);\n    const fee = new Gateway().fee();\n    return cart.sum() + tax + fee;\n  }\n}\n```\n\nWhy is this hard to isolate in tests?",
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
    "question": "```\nclass Utils {\n  static format() {}\n  static validate() {}\n  static connect() {}\n  static render() {}\n  static send() {}\n}\n```\n\nWhich anti-pattern is most evident?",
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
    "question": "```\nclass Cart {\n  total(items) {\n    let sum = 0;\n    for (const i of items) {\n      if (i.active) sum += i.price;\n    }\n    return sum;\n  }\n}\n```\n\nWhich change is a behavior-preserving refactor?",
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
    "question": "```\nclass Order {\n  calculateTotal() { /* tax, shipping, and discount logic in one method */ }\n}\n```\n\nWhich smell and refactor fit best?",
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
    "question": "```\nclass Notifier {\n  constructor() { this.client = new MailClient(); }\n}\n```\n\nWhich change demonstrates dependency injection?",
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
    "question": "```\nclass Formatter {\n  constructor(strategy) { this.strategy = strategy; }\n  format(value) { return this.strategy(value); }\n}\nconst csv = new Formatter(v => v.join(\",\"));\n```\n\nWhat does this demonstrate?",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "In Robert Martin's actor-based formulation of SRP, what counts as a 'reason to change'?",
    "options": [
      "A change requested by one actor (a stakeholder group) who wants the module to behave differently",
      "Any single line of code that needs editing",
      "Any change to a public method signature",
      "Each distinct database table the module touches"
    ],
    "correctIndex": 0,
    "explanation": "SRP is actor-oriented: if two different groups request changes for different concerns, those concerns belong in separate modules. Line-count or table-count are proxies, not the criterion.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "A module is changed by the billing team, the support team and the compliance team, each for unrelated policies. Which SRP problem is most likely?",
    "options": [
      "It is too short to maintain",
      "It has multiple actors, hence multiple reasons to change",
      "It lacks a base class",
      "It must be using too many interfaces"
    ],
    "correctIndex": 1,
    "explanation": "Different actors pulling the module in different directions is the actor-based SRP symptom. Size and interface count do not by themselves prove an SRP violation.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "What is the practical price of pursuing OCP aggressively with abstractions for every conceivable variation?",
    "options": [
      "Abstractions guarantee the program runs faster",
      "New variants can never be added later",
      "Indirection and speculative design can make the code harder to follow than the changes it was meant to absorb",
      "Testing becomes impossible without inheritance"
    ],
    "correctIndex": 2,
    "explanation": "OCP trades modification risk for abstraction complexity, so it should be applied where variation is real (for example behind a test-covered seam), not speculatively everywhere. It does not by itself change runtime speed or forbid later change.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Which mechanism most directly lets OCP be applied in TypeScript without class hierarchies?",
    "options": [
      "Editing the central switch each time a tag is added",
      "Making every handler a global singleton",
      "Forbidding callers from passing new variants",
      "A discriminated union plus a handler registry keyed by the tag, extended by adding entries"
    ],
    "correctIndex": 3,
    "explanation": "New behavior is added as a new registry entry or handler object rather than by editing stable dispatch code. A central switch that must be edited for each tag is the modification OCP tries to avoid.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "abstraction"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Under design-by-contract rules for LSP, what may a subtype do to a base method's precondition?",
    "options": [
      "It must not strengthen it: it must accept at least every input the base accepted",
      "It may require narrower inputs if it documents them",
      "It must reject its own subclass package inputs",
      "It may add a mandatory second argument"
    ],
    "correctIndex": 0,
    "explanation": "Strengthening preconditions breaks substitutability because callers relying on the base contract may pass now-rejected inputs. Subtypes may widen accepted inputs, not narrow them.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "What invariant must a subtype keep to satisfy LSP's history constraint?",
    "options": [
      "It must allow extra history the base forbade in a way callers can detect",
      "Sequences of calls legal on the base must remain legal and keep its invariants, in the same observable way",
      "It must reorder method calls differently",
      "It must expose new public mutable fields"
    ],
    "correctIndex": 1,
    "explanation": "The history constraint says a subtype cannot do something through call sequences that the base would not allow. Extra capabilities are fine only if base-legal histories still behave as promised.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "A base `Storage.save` promises to store any valid record or throw `StorageError`. A subclass throws `NetworkDown` instead. Which LSP contract is broken?",
    "options": [
      "It used inheritance instead of composition",
      "It returned a promise",
      "It replaced the promised exception type with an undocumented one, so base-contract callers cannot handle it",
      "It documented the error in a comment"
    ],
    "correctIndex": 2,
    "explanation": "Callers coded against the base can only anticipate the documented failure modes. Substituting undocumented exceptions breaks the postcondition/failure contract even if the happy path works.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "interfaces"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Why does ISP matter again at compile time, beyond runtime behaviour?",
    "options": [
      "Interfaces slow down method dispatch",
      "Small interfaces cannot be implemented polymorphically",
      "TypeScript erases interfaces at runtime",
      "Clients must recompile (or re-depend) when a fat interface changes, even for methods they never call"
    ],
    "correctIndex": 3,
    "explanation": "A fat interface creates artificial compile-time dependencies: any change forces every implementor and client to rebuild. Role interfaces shrink that dependency surface.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "What is the 'interface per client role' idea (the interface builder pattern)?",
    "options": [
      "Each consumer context declares the narrow interface it actually needs, and implementors satisfy several of them",
      "One shared interface is built by merging all client needs",
      "Clients build interfaces at runtime by reflection",
      "Every class gets exactly one interface per method"
    ],
    "correctIndex": 0,
    "explanation": "Consumers define the operations they use; a single implementor can structurally satisfy many small role interfaces. That is ISP applied from the client's side, common with structural typing.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "In DIP terms, what is a 'detail' as opposed to a 'policy'?",
    "options": [
      "A detail is a private field; a policy is a public method",
      "A policy is the business rule (what to do); a detail is a replaceable mechanism (database, clock, network) used to carry it out",
      "A detail is any legacy code; a policy is new code",
      "A policy is an interface; a detail is a class"
    ],
    "correctIndex": 1,
    "explanation": "DIP says policy modules should depend on abstractions of the details they need, inverting the usual arrow from policy to concrete mechanism. Interfaces alone do not decide which side is policy.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Why does DIP depend on LSP being honoured by implementations of its abstractions?",
    "options": [
      "Abstractions cannot exist without inheritance",
      "Implementations must all share one constructor",
      "Any implementation plugged in behind the abstraction must be safely substitutable for the others",
      "DIP forbids runtime substitution"
    ],
    "correctIndex": 2,
    "explanation": "Inversion only helps if interchangeable implementations behave as the abstraction promises; an LSP-violating implementation breaks clients regardless of where the dependency arrow points.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "lsp"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Which cohesion type ranks lowest, where elements are related only by being in the same arbitrary grouping (e.g. executed in the same week)?",
    "options": [
      "Functional cohesion",
      "Communicational cohesion",
      "Sequential cohesion",
      "Coincidental cohesion"
    ],
    "correctIndex": 3,
    "explanation": "Coincidental cohesion is the weakest because the elements share no real purpose, data flow or timing. Functional cohesion, where every element contributes to one task, ranks highest.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Two methods in a module share one data structure and are usually called together in a fixed order. What describes the module?",
    "options": [
      "At least communicational/sequential cohesion: the shared data and ordering tie the elements together",
      "Textual cohesion, based on being in the same file",
      "Coincidental cohesion with no relationship",
      "Negative cohesion that must be removed"
    ],
    "correctIndex": 0,
    "explanation": "Sharing the same input data (communicational) or feeding output into the next step (sequential) both indicate real cohesion above the coincidental level. Mere file co-location proves nothing.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "What do afferent and efferent coupling measure about a package?",
    "options": [
      "Afferent: lines of code; efferent: number of tests",
      "Afferent: how many outside packages depend on it; efferent: how many it depends on",
      "Afferent: inheritance depth; efferent: cohesion",
      "Afferent: runtime latency; efferent: compile time"
    ],
    "correctIndex": 1,
    "explanation": "Afferent coupling is incoming dependency (fan-in), efferent is outgoing (fan-out). A package with high afferent coupling is depended on widely, so changing it ripples widely.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Content coupling is considered the severest form. What happens in content coupling?",
    "options": [
      "Two modules share a published interface",
      "Two modules exchange only immutable values",
      "One module directly modifies or reaches into another module's internal data or code",
      "Two modules are only linked at runtime"
    ],
    "correctIndex": 2,
    "explanation": "Reaching into another module's internals (its private representation) is worse than stamp or data coupling because any internal change breaks the intruder. Sharing an interface is loose by comparison.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "anti-patterns"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "What is an 'abstraction level' problem when a low-level detail leaks into a high-level API?",
    "options": [
      "The API becomes too short",
      "The code compiles too quickly",
      "Callers must write more unit tests",
      "Clients are forced to reason about and depend on the detail, defeating the abstraction's purpose"
    ],
    "correctIndex": 3,
    "explanation": "A leaky abstraction makes clients depend on implementation mechanics (SQL strings, wire formats), so the detail can no longer change freely. Hiding the detail behind a capability is the fix.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Parnas's information hiding, the idea behind encapsulation, says each module should hide which choice?",
    "options": [
      "The design decision most likely to change, exposing only a stable interface to the rest",
      "Every method body, exposing raw fields instead",
      "Only its imports, exposing internals for testing",
      "Its class name, exposing everything else"
    ],
    "correctIndex": 0,
    "explanation": "Hide the volatile decision (representation, algorithm) behind a stable boundary so it can change without rippling. Hiding arbitrary things while exposing state defeats the purpose.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "What is the fragile base class problem?",
    "options": [
      "Base classes are always slower than composition",
      "A change to a base class silently breaks subclasses that overrode or implicitly depended on its behaviour",
      "Subclasses cannot have their own constructors",
      "Inheritance requires all methods to be public"
    ],
    "correctIndex": 1,
    "explanation": "Subclasses often depend on unspecified base behaviour (which methods call which), so base changes break them invisibly. Composition avoids this white-box coupling.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "refactoring"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Why is making Ellipse a subclass of Circle a classic LSP trap?",
    "options": [
      "Circles have no area formula",
      "Ellipse needs its own color property",
      "Circle's contract lets width and height change independently; Ellipse cannot honour that while keeping a single radius",
      "Subclasses may not add methods"
    ],
    "correctIndex": 2,
    "explanation": "Independent setWidth/setHeight on Circle cannot be honoured by an ellipse with one radius, so substitution breaks caller expectations. The geometry 'is-a' intuition does not match the behavioural contract.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Why is inheritance called white-box reuse while composition is black-box reuse?",
    "options": [
      "Inheritance compiles faster than composition",
      "Black-box reuse forbids interfaces",
      "White-box reuse uses only private fields",
      "Inheritance requires knowing the base's internals to override safely; composition only uses the collaborator's public interface"
    ],
    "correctIndex": 3,
    "explanation": "Subclassing couples you to implementation details (self-calls, invariants), whereas a composed collaborator is used through its public contract alone. That is why composition is preferred for reuse.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What distinguishes subtype polymorphism from parametric polymorphism?",
    "options": [
      "Subtype: an object of one type is used where another is expected and dispatch picks its behaviour; parametric: one generic definition works for many types",
      "Subtype polymorphism uses generics; parametric uses inheritance",
      "They are identical concepts",
      "Parametric polymorphism requires virtual methods"
    ],
    "correctIndex": 0,
    "explanation": "Subtype (inclusion) polymorphism relies on a type hierarchy and dynamic dispatch; parametric polymorphism (generics) lets a single definition be instantiated at many types without a hierarchy.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "How does polymorphism support OCP at a call site?",
    "options": [
      "Polymorphism automatically writes new subtypes",
      "The call site depends on an abstraction, so new subtypes add behaviour without the call site being modified",
      "New subtypes must edit the call site",
      "Polymorphism removes the need for abstractions"
    ],
    "correctIndex": 1,
    "explanation": "Depending on the abstraction lets new implementations slot in behind existing client code. If clients branch on concrete types, polymorphism cannot deliver that openness.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "ocp"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "'Program to an interface, not an implementation' mainly buys which property?",
    "options": [
      "Every method becomes static",
      "Inheritance is no longer needed anywhere",
      "Clients keep working when the implementation is replaced with another honouring the same contract",
      "Compile times always improve"
    ],
    "correctIndex": 2,
    "explanation": "Depending on the contract rather than the concrete class is what allows substitution, testing doubles and OCP. It does not by itself remove inheritance or change compilation speed.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "What is the main trade-off of setter injection versus constructor injection?",
    "options": [
      "Setter injection is always faster",
      "Constructor injection cannot be used with interfaces",
      "Setter injection enforces immutability",
      "Setter injection allows optional/late dependencies but permits objects in a partially-initialised state; constructor injection guarantees required dependencies exist"
    ],
    "correctIndex": 3,
    "explanation": "Constructor injection makes required collaborators mandatory and explicit at creation. Setter injection is flexible for optional dependencies but can leave an object unusable if a setter is forgotten.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "How does the service locator anti-pattern differ from dependency injection?",
    "options": [
      "The component pulls its own dependencies from a global registry, so its real requirements are hidden until runtime",
      "The locator injects through the constructor",
      "Service location is simply another name for constructor injection",
      "The locator is compile-time checked like DI"
    ],
    "correctIndex": 0,
    "explanation": "With a locator the class does not declare what it needs; missing registrations fail at runtime. DI makes dependencies explicit in the component's own signature.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "anti-patterns"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "How does Factory Method differ from a simple static factory function that switches on a type name?",
    "options": [
      "They are completely identical patterns",
      "Factory Method defers the choice of concrete product to a subclass overriding a creation method; the static version centralises the switch in one place",
      "A static factory always uses inheritance",
      "Factory Method forbids returning interfaces"
    ],
    "correctIndex": 1,
    "explanation": "In Factory Method the creator delegates instantiation to subclasses, so new products arrive as new subclasses (OCP-friendly). A central switch must be edited for each new type.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "ocp"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "What does the parameterized Factory Method variant add?",
    "options": [
      "A second base class for every product",
      "Global variables for products",
      "The creation method takes a parameter identifying which product variant to build, while the creator class still does not know the concrete class",
      "Mandatory singleton products"
    ],
    "correctIndex": 2,
    "explanation": "Parameterization lets one factory method select among related products (e.g. by a class or key) without callers naming concrete classes. It is a variation on who/what decides the concrete type.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Beyond OCP, what testing benefit does Strategy give for algorithms?",
    "options": [
      "Algorithms can no longer be tested",
      "Tests must instantiate every strategy at once",
      "Strategy replaces the need for assertions",
      "Each algorithm can be unit-tested in isolation with simple inputs, without constructing the context that uses it"
    ],
    "correctIndex": 3,
    "explanation": "Isolating the varying algorithm behind an interface makes it independently testable and swappable in context tests. That is a pure Strategy object with one method often also serves as a test double slot.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "unit-testing"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "What mainly distinguishes Strategy from State, though both delegate to interchangeable objects?",
    "options": [
      "Strategy usually emphasises choosing an algorithm the client/context selects; State emphasises behaviour that changes with the object's internal state",
      "State never uses interfaces",
      "Strategy always uses inheritance",
      "There is no structural difference at all"
    ],
    "correctIndex": 0,
    "explanation": "Structurally they look alike; the intent differs: State objects typically know and transition the context, strategies are usually stateless algorithms chosen from outside.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "polymorphism"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "What is the push vs pull distinction in Observer implementations?",
    "options": [
      "Push uses inheritance; pull uses composition",
      "Push: the subject sends the new data with the notification; pull: observers query the subject for what changed",
      "Push notifies one observer; pull notifies all",
      "Pull polling runs on a timer thread"
    ],
    "correctIndex": 1,
    "explanation": "Push can waste bandwidth sending unneeded data but observers need no back-reference; pull lets observers fetch selectively but couples them to the subject's query API.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "What lifecycle bug does Observer commonly cause if unsubscribe is forgotten?",
    "options": [
      "The subject can never notify again",
      "All notifications become synchronous",
      "Observers stay registered after they are done (or dead), leaking memory and receiving stale notifications",
      "Interfaces must be regenerated"
    ],
    "correctIndex": 2,
    "explanation": "Holding strong references to observers keeps them alive and firing. Explicit unsubscribe (or weak references) is part of correct Observer usage, not an optional extra.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "anti-patterns"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "What is the difference between a class adapter and an object adapter?",
    "options": [
      "Class adapter uses composition; object adapter uses inheritance",
      "Object adapters cannot implement new interfaces",
      "Class adapters work in languages without multiple inheritance only",
      "Class adapter inherits the adaptee to reuse its implementation; object adapter composes/wraps it and delegates"
    ],
    "correctIndex": 3,
    "explanation": "Object (composition) adapters are usually preferred because they work with one inherit-or-interface slot and can adapt any implementation. Class adapters additionally expose the adaptee's internals to subclasses.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Why can Decorator features be combined in arbitrary order, unlike a subclass per feature?",
    "options": [
      "Each wrapper implements the same interface, so wrappers can be stacked around the core object in any combination",
      "Decorators merge into one combined subclass automatically",
      "Order never matters, so any stacking is equivalent",
      "Decorators copy the wrapped object's source"
    ],
    "correctIndex": 0,
    "explanation": "Composition of same-interface wrappers gives exponential combinations from a few reusable wrappers. Order can matter semantically (cache outside logging differs from logging outside cache), so stacking is a deliberate choice.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "What intent distinguishes Adapter from Decorator, despite both wrapping an object?",
    "options": [
      "Adapter adds behaviour; Decorator converts interfaces",
      "Adapter converts an incompatible interface to the expected one; Decorator keeps the same interface and adds responsibilities",
      "Decorator requires inheritance, Adapter forbids it",
      "There is no difference in intent"
    ],
    "correctIndex": 1,
    "explanation": "Adapter answers 'this does not fit', Decorator answers 'this needs extra behaviour'. Both delegate, but the wrapped interface's compatibility is the discriminator.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "decorator"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "In Template Method, what is a hook method?",
    "options": [
      "A method that every subclass must override",
      "The public entry point that clients call",
      "An optional step with a default (often empty) implementation that subclasses may override to customise the algorithm",
      "A static method on the base class"
    ],
    "correctIndex": 2,
    "explanation": "Hooks let subclasses vary parts of the skeleton without being forced to implement every step, unlike primitive operations which are abstract. The template method itself orchestrates their order.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Structurally, how does Template Method differ from Strategy?",
    "options": [
      "Template Method uses composition; Strategy uses inheritance",
      "Strategy fixes the algorithm order in a base class",
      "Template Method requires an interface per step",
      "Template Method varies steps inside one fixed algorithm via inheritance hooks; Strategy swaps a whole algorithm object at runtime via composition"
    ],
    "correctIndex": 3,
    "explanation": "Template Method is white-box and hierarchy-based; Strategy is black-box composition where the context delegates the varying algorithm wholesale to a collaborator chosen at runtime.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "strategy"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "A Facade is often mistaken for a replacement of the subsystem. What is it really?",
    "options": [
      "A higher-level entry point in front of the subsystem; the subsystem remains and may still be used directly by those who need it",
      "A complete rewrite that deletes the subsystem",
      "A single-method interface forced on all clients",
      "An inheritance wrapper around every subsystem class"
    ],
    "correctIndex": 0,
    "explanation": "Facade simplifies the common path without forbidding direct subsystem use. Replacing the subsystem is a migration, not what the pattern does.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "How does Facade differ in intent from Adapter?",
    "options": [
      "Facade converts interfaces; Adapter hides many classes",
      "Facade creates a new simpler interface over many collaborating parts; Adapter converts one existing interface to the expected one",
      "Facade requires a base class",
      "Adapter always simplifies many subsystems into one"
    ],
    "correctIndex": 1,
    "explanation": "A facade is usually a new abstraction of your own subsystem (design for simplicity), while an adapter translates a foreign/incompatible interface (design for compatibility).",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "adapter"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Why is 'make the change easy, then make the easy change' (Kent Beck) a refactoring discipline?",
    "options": [
      "Refactoring must be done by a separate team",
      "Features should be added before any refactoring",
      "First refactor structurally (no behaviour change) so the feature change becomes a small local edit, instead of mixing both",
      "Behaviour changes are the definition of refactoring"
    ],
    "correctIndex": 2,
    "explanation": "Separating structural from behavioural change keeps each step verifiable by tests. Doing both at once makes failures hard to attribute.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "What is the 'rule of three' guideline in refactoring culture?",
    "options": [
      "Refactor only classes with three methods",
      "Every idea must be reviewed by three people",
      "A function must have at least three callers before testing",
      "Duplication is tolerated through the second occurrence; on the third, extract a shared abstraction"
    ],
    "correctIndex": 3,
    "explanation": "Waiting for the third similar occurrence avoids premature abstraction from accidental similarities (the wrong abstraction problem). It is a heuristic, not a hard rule.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Primitive obsession describes code that abuses raw primitives instead of small domain types. Which example fits best?",
    "options": [
      "A Money value passed everywhere as separate amount:number and currency:string parameters that are easily swapped",
      "A class with many methods",
      "A long inheritance chain",
      "A method with no tests"
    ],
    "correctIndex": 0,
    "explanation": "Using naked primitives for a concept loses invariants (currency mismatch, swapped order) that a small Money type would enforce. The smell is about missing domain modelling, not size.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Shotgun surgery (one change forces edits in many places) is the mirror image of which smell?",
    "options": [
      "Long parameter list",
      "Divergent change: one module changes for many different reasons",
      "Dead code",
      "Lazy class"
    ],
    "correctIndex": 1,
    "explanation": "Divergent change concentrates many reasons in one place; shotgun surgery scatters one reason across many places. Both trace back to misplaced responsibilities.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Which smell is 'a class with many unrelated responsibilities, so it changes for many reasons' at module level?",
    "options": [
      "Feature envy",
      "Message chains",
      "Divergent change (low cohesion at class level)",
      "Speculative generality"
    ],
    "correctIndex": 2,
    "explanation": "A class pulled by many actors/reasons is divergent change, the class-level face of low cohesion/SRP violation. Feature envy is about using another object's data too much.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Why is a long chain like a.getB().getC().getD() a smell (message chains / train wreck)?",
    "options": [
      "Chains are always slower at runtime",
      "Chains break encapsulation of the final object only",
      "Chains cannot be tested",
      "The caller depends on the internal navigation of several objects, coupling it to their structure"
    ],
    "correctIndex": 3,
    "explanation": "Each link makes the caller depend on the previous object's internals, so restructuring any hop breaks the client. Tell-don't-ask or a method on the first object removes the chain.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "What do the letters of FIRST require of a good unit test suite?",
    "options": [
      "Fast, Independent (isolated/order-independent), Repeatable, Self-validating, Timely (written as you go)",
      "Formal, Integrated, Regressive, Static, Thorough",
      "Frequent, Instrumented, Randomized,shared-state, Temporary",
      "Flat, Immediate, Remote, Slow, Trivial"
    ],
    "correctIndex": 0,
    "explanation": "FIRST captures the practical properties that keep unit tests useful: quick feedback, no inter-test coupling, deterministic results, clear pass/fail, and tests written alongside the code.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Why are tests that mock every internal collaborator often a smell themselves?",
    "options": [
      "Mocks always run slower than real objects",
      "They pin down implementation interactions, so harmless refactoring breaks tests even though behaviour is unchanged",
      "Mocks cannot be used with DIP",
      "Mocking removes the need for assertions"
    ],
    "correctIndex": 1,
    "explanation": "Over-mocking tests the wiring rather than observable behaviour; it creates brittle tests that resist refactoring. Prefer testing behaviour at boundaries and mocking only true externalities.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "anti-patterns"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Which TypeScript device best expresses 'make invalid states unrepresentable' for a payment result?",
    "options": [
      "Two optional fields that may both be set",
      "A class with a boolean flag and both fields always present",
      "A discriminated union where the success branch carries a receipt and the failure branch carries an error, never both",
      "Casting unknown input with `as any`"
    ],
    "correctIndex": 2,
    "explanation": "Discriminated unions let the type system rule out impossible combinations (receipt plus error with no failure). A flag-plus-both-fields class permits invalid states the compiler cannot reject.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "In React, which split best applies SRP to a page that loads a user and renders a profile?",
    "options": [
      "One component that fetches, formats dates, and renders all markup",
      "A component that renders only, with fetching in global CSS",
      "Splitting the profile into dozens of files by letter",
      "A data hook/component that fetches the user and a presentational component that only renders the given user"
    ],
    "correctIndex": 3,
    "explanation": "Separating data acquisition from rendering gives each piece one reason to change (API shape vs layout). The single mega-component changes for either reason, violating SRP.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "In Clean Architecture, what is a 'port' and an 'adapter' on a boundary?",
    "options": [
      "The port is the interface defined by the inner layer (driven/driving); the adapter implements it in an outer technology (database, web, queue)",
      "A port is a TCP socket; an adapter is a power plug",
      "Ports are only for networking code",
      "Adapters must inherit from entities"
    ],
    "correctIndex": 0,
    "explanation": "Ports are boundary interfaces owned by the inner side; adapters are outer implementations. The dependency arrow points inward because inner code defines ports, outer code implements them (DIP at architecture scale).",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "In Clean Architecture, where do enterprise business rules (entities) sit relative to application use cases?",
    "options": [
      "Use cases are inside entities as methods",
      "Entities hold domain rules independent of any use case; use cases (application business rules) orchestrate entities and depend inward on them",
      "Entities depend on the database schema",
      "Both layers depend on the web framework"
    ],
    "correctIndex": 1,
    "explanation": "Entities are the innermost, most stable rules; use cases depend on entities but entities know nothing of use cases, persistence or frameworks. That inward-only dependency is the architecture's core rule.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "ddd"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "```\nclass LibraryBook {\n  borrow(member) {}\n  fineFor(daysLate) {}\n  sendOverdueEmail(member) {}\n  printCatalogueCard() {}\n}\n```\n\nWhich SRP/cohesion refactor fits best?",
    "options": [
      "Add a LibraryBookInterface with all four methods",
      "Make LibraryBook extend Member",
      "Extract lending, fine calculation, notification and card printing into separate focused collaborators",
      "Move all four methods into static helpers"
    ],
    "correctIndex": 2,
    "explanation": "The class changes for lending rules, fine policy, messaging and printing reasons, so split it by actor/concern. An interface listing everything or static helpers keep the same mixed responsibilities.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "```\nclass TicketPricer {\n  price(kind, base) {\n    if (kind === 'child') return base * 0.5;\n    if (kind === 'senior') return base * 0.7;\n    return base;\n  }\n}\n```\n\nHow is a 'student' fare added without editing TicketPricer?",
    "options": [
      "Add a third if-branch inside price",
      "Subclass TicketPricer per ticket",
      "Change price to a static method",
      "Inject a pricing strategy selected by kind; add a StudentPricing implementation"
    ],
    "correctIndex": 3,
    "explanation": "Editing price for each fare is exactly the modification OCP warns against. A strategy per fare kind (selected by a registry) adds student fares as new code. Subclassing the pricer still edits callers' construction.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "```\nclass Account {\n  deposit(amount) { this.balance += amount; }\n}\nclass LockedAccount extends Account {\n  deposit(amount) { throw new Error('deposits disabled'); }\n}\nfunction fund(a: Account) { a.deposit(10); }\n```\n\nWhat breaks?",
    "options": [
      "LSP: fund relies on Account's contract, which LockedAccount refuses to honour",
      "SRP: Account has two responsibilities",
      "ISP: Account's interface is too large",
      "DIP: fund depends on an abstraction"
    ],
    "correctIndex": 0,
    "explanation": "fund accepts any Account and deposits, but LockedAccount throws for a base-legal call. That is a substitution failure regardless of interface size or dependency direction.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "```\ninterface Vehicle {\n  drive(): void;\n  sail(): void;\n  fly(): void;\n}\nclass Truck implements Vehicle {\n  drive() {}\n  sail() { throw new Error('no'); }\n  fly() { throw new Error('no'); }\n}\n```\n\nWhat is the ISP fix?",
    "options": [
      "Make Truck abstract",
      "Split into Drivable, Sailable and Flyable role interfaces; Truck implements only Drivable",
      "Add fly and sail methods to Truck",
      "Rename Vehicle to Transport"
    ],
    "correctIndex": 1,
    "explanation": "Truck is forced to stub capabilities it does not have, the fat-interface symptom. Role interfaces let Truck promise only driving. Making it abstract does not help concrete clients.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "```\nclass ReportMailer {\n  send(text) {\n    const smtp = new SmtpClient('mail.example.com');\n    smtp.post(text);\n  }\n}\n```\n\nWhich change applies DIP?",
    "options": [
      "Create a new SmtpClient in each test",
      "Make ReportMailer extend SmtpClient",
      "Inject a MailTransport abstraction; the caller supplies the SMTP implementation",
      "Store the host in a global config only"
    ],
    "correctIndex": 2,
    "explanation": "ReportMailer currently decides its concrete transport, so policy depends on a detail. Injecting a transport abstraction inverts that dependency and lets tests use a fake. Extending the client ties policy to the detail even tighter.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "```\nclass Kit {\n  resizeImage(img) {}\n  encryptPassword(p) {}\n  pingServer() {}\n  formatPhone(n) {}\n}\n```\n\nWhich concept is weakest here?",
    "options": [
      "Coupling: Kit depends on too many interfaces",
      "Polymorphism: methods cannot be overridden",
      "Encapsulation: fields are private",
      "Cohesion: the methods share no purpose, data or theme, so this is a grab-bag (divergent/low-cohesion) class"
    ],
    "correctIndex": 3,
    "explanation": "Unrelated utilities in one class is coincidental cohesion. There are no interfaces or fields involved, so coupling/polymorphism/encapsulation diagnoses do not fit the snippet.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "code-smells"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "```\nclass CheckoutTotal {\n  total(cart) {\n    return cart.items.reduce((s,i)=>s+i.price,0) * TaxRates.current().vat;\n  }\n}\n```\n\nWhat makes this hard to unit test in isolation?",
    "options": [
      "It is coupled to a global TaxRates singleton, so the rate cannot be controlled per test",
      "It uses reduce instead of a loop",
      "It has no interface at all",
      "It returns a number"
    ],
    "correctIndex": 0,
    "explanation": "The global singleton means every test secretly shares the same rate source and cannot substitute a known rate. Injecting the rate provider (DIP) decouples the calculation for testing.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "unit-testing"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "```\ninterface Clock {\n  now(): Date;\n}\nclass Stamp {\n  constructor(private clock: Clock) {}\n  stamp() { return this.clock.now().toISOString(); }\n}\n```\n\nWhat does depending on Clock give Stamp?",
    "options": [
      "It guarantees the system clock is used",
      "It depends on an abstraction of 'current time', so tests can supply a fixed clock",
      "It removes the need for Date objects",
      "It makes Stamp a singleton"
    ],
    "correctIndex": 1,
    "explanation": "Stamp never names a concrete time source, so behaviour is deterministic in tests and changeable in production. Depending on the abstraction is the DIP benefit; singleton/global clocks would defeat it.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "```\nclass Thermostat {\n  target = 18;\n  setTarget(t) { if (t < 5 || t > 30) throw new Error('range'); this.target = t; }\n}\nconst th = new Thermostat();\nth.target = 99;\n```\n\nWhich encapsulation problem appears, and what fixes it?",
    "options": [
      "setTarget is too short",
      "Thermostat needs a subclass",
      "Public target bypasses the range check; make it private and expose only setTarget (plus a getter if needed)",
      "The error message should be longer"
    ],
    "correctIndex": 2,
    "explanation": "Direct field access defeats the invariant enforced by setTarget. Privatising the field and keeping controlled accessors restores encapsulation; the other options leave the bypass open.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "refactoring"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "```\nclass Instrument {\n  play() { return '...'; }\n}\nclass Drum extends Instrument {\n  play() { return 'bang'; }\n}\nfunction concert(i: Instrument) { return i.play(); }\nconcert(new Drum());\n```\n\nWhat does concert(new Drum()) return, and what concept is that?",
    "options": [
      "'...' — the static type always wins",
      "An error: Drum is not an Instrument",
      "Nothing: play is private",
      "'bang' — dynamic dispatch selects Drum.play through the Instrument reference (polymorphism)"
    ],
    "correctIndex": 3,
    "explanation": "The receiver's runtime class decides which override runs, which is subtype polymorphism via dynamic dispatch. The static type governs what may be called, not which implementation executes.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "polymorphism"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "```\nclass Brake {\n  stop() { return 'stopped'; }\n}\nclass Bike {\n  constructor(brake) { this.brake = brake; }\n  stop() { return this.brake.stop(); }\n}\nconst bike = new Bike(new Brake());\n```\n\nWhat relationship does Bike have to Brake?",
    "options": [
      "Composition (has-a): Bike delegates to a supplied Brake collaborator",
      "Inheritance (is-a): Bike is a Brake",
      "Aggregation of unrelated singletons",
      "A Factory Method product"
    ],
    "correctIndex": 0,
    "explanation": "Bike does not extend Brake; it holds one and delegates. That has-a assembly at construction is composition, and the brake could be swapped for another implementation.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "dependency-injection"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "```\ninterface Greeter { greet(name: string): string; }\nclass FormalGreeter implements Greeter { greet(n) { return `Good day, ${n}`; } }\nclass CasualGreeter implements Greeter { greet(n) { return `Hey ${n}`; } }\nfunction hello(g: Greeter, n: string) { return g.greet(n); }\nhello(new CasualGreeter(), 'Ada');\n```\n\nWhat is returned?",
    "options": [
      "'Good day, Ada' — the first implementation wins",
      "'Hey Ada' — the Greeter abstraction dispatches to CasualGreeter's implementation",
      "A compile error: two implementations exist",
      "undefined: greet is not called"
    ],
    "correctIndex": 1,
    "explanation": "hello depends only on Greeter, so the supplied CasualGreeter's behaviour is used polymorphically. Concrete-type branching would be needed for the other outcomes, and none exists here.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "```\ninterface Hasher {\n  hash(input: string): string;\n}\nclass SessionService {\n  constructor(private hasher: Hasher) {}\n  token(raw: string) { return this.hasher.hash(raw); }\n}\n```\n\nWhat does the Hasher interface primarily provide SessionService?",
    "options": [
      "The concrete hashing algorithm",
      "A guarantee the hash is cryptographically strong",
      "A contract for hashing that any conforming implementation can satisfy, without SessionService knowing the algorithm",
      "Inheritance from a base class"
    ],
    "correctIndex": 2,
    "explanation": "The interface fixes the shape 'string in, string out' and hides the algorithm, enabling test doubles and replacement. Strength and inheritance are not promised by the interface itself.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "solid-in-typescript"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "```\nclass Scheduler {\n  constructor(jobStore, notifier) {\n    this.store = jobStore;\n    this.notifier = notifier;\n  }\n}\nconst s = new Scheduler(new MemoryStore(), new ConsoleNotifier());\n```\n\nWhich technique is shown?",
    "options": [
      "Service location from a global registry",
      "Factory Method creation of Scheduler",
      "Inheritance of Scheduler from its collaborators",
      "Constructor injection of two collaborators"
    ],
    "correctIndex": 3,
    "explanation": "Collaborators are supplied by the caller at construction, the textbook constructor-injection/DIP shape. No registry lookup, factory override or base class is involved.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "```\nabstract class DocumentFactory {\n  abstract createDocument(): Document;\n  open() { const d = this.createDocument(); return d.render(); }\n}\nclass PdfFactory extends DocumentFactory {\n  createDocument() { return new PdfDocument(); }\n}\n```\n\nWhich pattern is this?",
    "options": [
      "Factory Method: open() is defined in terms of the abstract creation step that PdfFactory decides",
      "Strategy: the algorithm is swapped at runtime",
      "Adapter: PdfDocument's interface is converted",
      "Facade: Document is hidden"
    ],
    "correctIndex": 0,
    "explanation": "The creator's template (open) delegates the choice of concrete product to the subclass's createDocument override — Factory Method. No runtime algorithm swap or interface conversion is present.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "inheritance"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "```\ninterface RouteCost { minutes(from: string, to: string): number; }\nclass BusRoute implements RouteCost { minutes() { return 40; } }\nclass MetroRoute implements RouteCost { minutes() { return 12; } }\nclass TripPlanner {\n  constructor(private route: RouteCost) {}\n  eta(a: string, b: string) { return this.route.minutes(a,b); }\n}\n```\n\nWhat pattern and benefit?",
    "options": [
      "Template Method with hooks",
      "Strategy: TripPlanner delegates to a swappable RouteCost, so a tram implementation can be added without editing it",
      "Observer notification",
      "A God object"
    ],
    "correctIndex": 1,
    "explanation": "The varying computation lives behind RouteCost and is injected, so new modes are new classes (OCP). It is not inheritance-based (no hooks/skeleton) and no one is notified or bloated.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "```\nclass ScoreBoard {\n  private fans: Array<(s:number)=>void> = [];\n  subscribe(fn) { this.fans.push(fn); }\n  goal() { this.fans.forEach(fn => fn(1)); }\n}\n```\n\nWhich pattern decouples ScoreBoard from its fans?",
    "options": [
      "Inheritance: ScoreBoard is subclassed per fan",
      "Factory Method for each fan",
      "Observer: fans register callbacks and are notified without ScoreBoard knowing their concrete types",
      "A static global fan list"
    ],
    "correctIndex": 2,
    "explanation": "ScoreBoard only holds callbacks and notifies them; it neither imports fan classes nor needs subclasses per fan. That publish/subscribe decoupling is Observer.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "```\ninterface WeatherView { celsius(): number; }\nclass OldSensor { readFahrenheit() { return 77; } }\nclass SensorAdapter implements WeatherView {\n  constructor(private s: OldSensor) {}\n  celsius() { return (this.s.readFahrenheit() - 32) * 5 / 9; }\n}\n```\n\nWhat does SensorAdapter do?",
    "options": [
      "Decorates OldSensor with extra fahrenheit features",
      "Replaces OldSensor permanently",
      "Creates OldSensor instances via a factory",
      "Adapts OldSensor's incompatible fahrenheit API to the celsius WeatherView contract"
    ],
    "correctIndex": 3,
    "explanation": "The adapter translates units and method names so the client sees celsius() while OldSensor keeps its old API. It adds no new weather features (not Decorator) and constructs nothing (not Factory).",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "```\nclass Text { render() { return 'base'; } }\nclass ShoutDecorator {\n  constructor(private inner: Text) {}\n  render() { return this.inner.render().toUpperCase(); }\n}\nnew ShoutDecorator(new Text()).render();\n```\n\nWhat is returned, and which pattern adds the behaviour?",
    "options": [
      "'BASE' — Decorator: a same-interface wrapper around Text upper-cases the delegated result",
      "'base' — inheritance from Text",
      "An error: Text is not wrapped",
      "'BASEBASE' — the wrapper calls render twice"
    ],
    "correctIndex": 0,
    "explanation": "ShoutDecorator holds a Text, forwards render(), and augments the result, the Decorator composition shape. It does not extend Text, so inheritance explanations do not apply.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "```\nabstract class Soup {\n  cook() { this.boil(); this.season(); return this.serve(); }\n  boil() {}\n  abstract season(): void;\n  serve() { return 'served'; }\n}\nclass MisoSoup extends Soup { season() {} }\n```\n\nWhich pattern fixes cook()'s order of boil-season-serve while letting MisoSoup supply season()?",
    "options": [
      "Strategy: cook is swapped at runtime",
      "Template Method: the base defines the skeleton (cook) and subclasses fill primitive steps",
      "Factory Method: Soup creates MisoSoup",
      "Observer for the steps"
    ],
    "correctIndex": 1,
    "explanation": "cook() is the invariant skeleton; boil/season/serve are steps, with season abstract. That inheritance-driven skeleton is Template Method, not a runtime-swappable strategy.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "```\nclass OrderFacade {\n  constructor(private stock, private payments, private courier) {}\n  buy(item) {\n    const ok = this.stock.reserve(item);\n    if (!ok) return 'sold out';\n    const id = this.payments.charge(item.price);\n    this.courier.dispatch(id);\n    return id;\n  }\n}\n```\n\nWhat does OrderFacade give clients?",
    "options": [
      "Direct access to every subsystem class",
      "A subclass of Stock",
      "One simple buy() entry point hiding stock/payment/courier coordination",
      "Conversion of Stock's interface to Payments'"
    ],
    "correctIndex": 2,
    "explanation": "Clients call buy() instead of orchestrating three subsystems themselves. That unified, simpler surface over a complex collaboration is Facade, not interface conversion or inheritance.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "```\nconst printers = {\n  laser: () => 'laser',\n  inkjet: () => 'inkjet'\n};\nfunction print(kind: string) { return printers[kind](); }\n```\n\nA badge printer type is added. What is the OCP-friendly change?",
    "options": [
      "Add a third branch selecting printers[kind]",
      "Make print a subclass",
      "Hard-code badge inside print",
      "Add a badge entry to the printers registry; print stays unchanged"
    ],
    "correctIndex": 3,
    "explanation": "The registry already separates selection from dispatch; adding an entry extends behaviour without modifying print. Adding branches inside print reintroduces the modification OCP avoids.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "ocp"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "```\nclass ReportTools {\n  totalSales(rows) {}\n  drawPie(data) {}\n  mailBoss(text) {}\n  backupDb() {}\n}\n```\n\nWhich smell relates these methods?",
    "options": [
      "Low cohesion / divergent change: unrelated sales, charting, mail and backup jobs share one class",
      "Feature envy of the database",
      "Dead code",
      "Long parameter list"
    ],
    "correctIndex": 0,
    "explanation": "Four unrelated jobs in one class is the grab-bag/divergent-change smell. No single foreign object is envied and no parameters are involved, so the other smells do not fit.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "```\nclass Greeter {\n  constructor(private clock: { now(): number }) {}\n  greeting() { return this.clock.now() < 12 ? 'morning' : 'afternoon'; }\n}\nconst g = new Greeter({ now: () => 9 });\ng.greeting();\n```\n\nWhat does this setup show, and what is returned?",
    "options": [
      "'afternoon' — the real clock is always used",
      "'morning' — the injected fixed clock makes the time-dependent branch deterministically testable",
      "An error: Greeter needs a real Clock class",
      "greeting depends on the system timezone"
    ],
    "correctIndex": 1,
    "explanation": "The fake clock (now() => 9) is injected, so the morning branch is exercised without waiting or mocking internals. That deterministic substitution is what DI buys for unit tests.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "```\ninterface DiscountPolicy { rate(): number; }\nclass Checkout {\n  constructor(private policy: DiscountPolicy) {}\n  total(n: number) { return n * (1 - this.policy.rate()); }\n}\n```\n\nWhich SOLID-in-TypeScript practice is exemplified?",
    "options": [
      "Using `any` to bypass types",
      "Extending Checkout from DiscountPolicy",
      "Depending on a structural interface (DiscountPolicy) rather than a concrete discount class — DIP at the type level",
      "Making rate() private"
    ],
    "correctIndex": 2,
    "explanation": "Checkout names only the DiscountPolicy shape; any object with rate() fits (structural typing), so implementations can be swapped or faked. Inheritance or `any` would not express that boundary.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "```\nfunction Avatar({ src }) { return <img src={src} alt=\"\" />; }\nfunction ProfileCard(props) { return <section><Avatar src={props.avatar} />{props.children}</section>; }\n```\n\nWhat React practice does ProfileCard show?",
    "options": [
      "Class inheritance from Avatar",
      "Fetching data inside Avatar",
      "Spaghetti conditional rendering",
      "Composition: ProfileCard composes Avatar and caller-supplied children instead of inheriting a base component"
    ],
    "correctIndex": 3,
    "explanation": "ProfileCard assembles a smaller presentational piece and arbitrary children, React's composition idiom. No lifecycle/fetching or component inheritance is used.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "```\ninterface UserStore { save(u): void; }\nclass RegisterUser {\n  constructor(private store: UserStore) {}\n  execute(u) { this.store.save(u); }\n}\nclass PgUserStore implements UserStore { save(u) {} }\n```\n\nWhich Clean Architecture dependency direction is shown?",
    "options": [
      "The use case depends on the UserStore port it defines; PgUserStore (outer adapter) implements it — arrows point inward",
      "The use case depends on PostgreSQL directly",
      "The entity implements PgUserStore",
      "RegisterUser inherits from UserStore"
    ],
    "correctIndex": 0,
    "explanation": "RegisterUser only knows the port; the concrete store is an outer adapter that implements it. That is DIP/Clean Architecture pointing dependencies toward the inner use case.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "```\nclass Money {\n  constructor(private cents: number, private currency: string) {}\n  add(other: Money) {\n    if (other.currency !== this.currency) throw new Error('currency');\n    return new Money(this.cents + other.cents, this.currency);\n  }\n}\n```\n\nWhich DDD/SOLID ideas appear?",
    "options": [
      "Money is an entity with a mutable identity",
      "Money is a value object: immutable, equality by value, and it enforces its own invariant (same-currency addition)",
      "Money violates encapsulation by being immutable",
      "Money needs a database repository to add"
    ],
    "correctIndex": 1,
    "explanation": "Value objects are defined by their attributes, immutable, and here self-protecting via the currency check. There is no identity, mutation or persistence in the snippet.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "```\nclass FakeMailer { sent = []; send(m) { this.sent.push(m); } }\nclass Welcome {\n  constructor(private mailer: { send(m): void }) {}\n  run(email) { this.mailer.send(email); }\n}\nconst fake = new FakeMailer();\nnew Welcome(fake).run('a@b.c');\nfake.sent.length;\n```\n\nWhat is fake.sent.length, and why does it work?",
    "options": [
      "0 — fakes cannot be injected",
      "An error: FakeMailer is not a subclass",
      "1 — Welcome depends on a send() abstraction, so a fake can stand in for the real mailer in tests",
      "Depends on a real SMTP server"
    ],
    "correctIndex": 2,
    "explanation": "Welcome's constructor asks only for a send-shaped object, so FakeMailer satisfies it structurally and records the call. Subclassing is unnecessary in TypeScript's structural system.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dip"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "```\nclass MegaApp {\n  router() {}\n  orm() {}\n  renderer() {}\n  scheduler() {}\n  mailer() {}\n  auth() {}\n  run() { /* calls everything */ }\n}\n```\n\nWhich anti-pattern is closest?",
    "options": [
      "Facade: a simple entry point over a subsystem",
      "Strategy: interchangeable algorithms",
      "Template Method skeleton",
      "God object: one bloated class knows and does nearly everything, resisting change and testing"
    ],
    "correctIndex": 3,
    "explanation": "MegaApp centralises unrelated subsystems in one class — the God object. A facade is deliberately thin, strategies are interchangeable, and there is no fixed step skeleton here.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "```\nclass InvoiceFinalizer {\n  constructor() { this.db = new InvoiceDb(); this.pdf = new PdfWriter(); }\n  finish(inv) { this.db.save(inv); this.pdf.write(inv); }\n}\n```\n\nWhich two improvements apply?",
    "options": [
      "Split persistence from PDF rendering (SRP) and inject both collaborators (DIP)",
      "Add a switch on invoice type",
      "Make finish() static",
      "Merge db and pdf into one class"
    ],
    "correctIndex": 0,
    "explanation": "Finalizer both persists and renders (two reasons to change) and constructs both details itself. Extracting collaborators and injecting them addresses SRP and DIP together.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "dependency-injection"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "```\nclass Fare {\n  fare(zone) {\n    if (zone === 1) return 2;\n    if (zone === 2) return 3;\n    return 5;\n  }\n}\n```\n\nA zone 3 fare must be added. What OCP refactor avoids editing Fare next time?",
    "options": [
      "Add an else-if for zone 3",
      "Replace the branches with injected zone-pricing strategies keyed by zone",
      "Subclass Fare for each journey",
      "Make fare() read a global table"
    ],
    "correctIndex": 1,
    "explanation": "A new zone today means editing fare(); strategies/registry entries add zones as new code. A global table still edits Fare's owner, and subclassing pushes edits to construction sites.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "```\nclass Stack {\n  push(x) { this.items.push(x); }\n  pop() { return this.items.pop(); }\n}\nclass CappedStack extends Stack {\n  push(x) { if (this.items.length >= 3) throw new Error('full'); super.push(x); }\n}\n```\n\nA client pushes four items through a Stack reference. What is the LSP verdict?",
    "options": [
      "No issue: subclasses may always add limits",
      "Only an SRP issue",
      "Violation risk: CappedStack strengthens push's precondition (now it can reject), breaking Stack's contract",
      "Only if pop is overridden"
    ],
    "correctIndex": 2,
    "explanation": "Base Stack.push promises to accept; CappedStack can throw for a formerly legal call, so clients substituting it fail. That precondition strengthening is the classic LSP breach; composition would avoid pretending it is a Stack.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "composition"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "```\ninterface Editor {\n  open(): void;\n  rename(): void;\n  publish(): void;\n}\nclass DraftViewer implements Editor {\n  open() {}\n  rename() { throw new Error('read only'); }\n  publish() { throw new Error('pending'); }\n}\n```\n\nWhat ISP refactor fits DraftViewer?",
    "options": [
      "Make Editor abstract",
      "Add rename/publish stubs to DraftViewer",
      "Merge Editor into one class",
      "Give viewers a narrow Viewer interface with only open(); editors get their own"
    ],
    "correctIndex": 3,
    "explanation": "DraftViewer is forced to fake rename/publish — fat-interface evidence. A viewer-role interface containing only open() removes the forced stubs.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "```\ninterface Page { render(): string; }\nclass TextPage implements Page { render() { return 'text'; } }\nfunction makePage(kind: string): Page {\n  if (kind === 'text') return new TextPage();\n  throw new Error('unknown');\n}\n```\n\nHow does makePage differ from Factory Method cards earlier?",
    "options": [
      "This is a simple factory function centralising the choice in one switch; clients still avoid naming TextPage, but adding kinds edits makePage",
      "It is the GoF Factory Method with subclass creation",
      "It is a Strategy because Page is an interface",
      "It is an Adapter"
    ],
    "correctIndex": 0,
    "explanation": "makePage hides the concrete class from callers but the switch is the single place that must change per kind. GoF Factory Method defers that choice to subclasses; strategy is about swappable algorithms at runtime.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "strategy"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "```\nclass Thermostat {\n  private listeners: Array<(t:number)=>void> = [];\n  onChange(fn) { this.listeners.push(fn); }\n  setTemp(t: number) { this.listeners.forEach(fn => fn(t)); }\n}\n```\n\nWhat decouples Thermostat from its displays?",
    "options": [
      "Inheritance per display type",
      "Observer-style callbacks: displays register functions; Thermostat knows only the callback shape",
      "A global display registry",
      "Direct imports of display classes"
    ],
    "correctIndex": 1,
    "explanation": "Thermostat depends only on a function type, not on any display class, so new displays subscribe without editing it. That one-to-many notification decoupling is Observer.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "abstraction"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "```\ninterface Speaker { speak(): string; }\nclass LegacyBox { utter() { return 'beep'; } }\nclass BoxSpeaker implements Speaker {\n  constructor(private box: LegacyBox) {}\n  speak() { return this.box.utter(); }\n}\nfunction announce(s: Speaker) { return s.speak(); }\nannounce(new BoxSpeaker(new LegacyBox()));\n```\n\nWhat is returned?",
    "options": [
      "An error: LegacyBox does not implement Speaker",
      "'speak' — the method name is returned",
      "'beep' — the adapter translates utter() to speak() so the Speaker client works polymorphically",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "BoxSpeaker adapts LegacyBox to Speaker; announce only sees Speaker. Without the adapter the client could not treat LegacyBox polymorphically, which is precisely the pattern's job.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "polymorphism"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "```\ninterface Sink { write(text: string): void; }\nclass LogSink implements Sink { write(t) {} }\nclass PrefixSink implements Sink {\n  constructor(private inner: Sink, private prefix: string) {}\n  write(t) { this.inner.write(this.prefix + t); }\n}\n```\n\nWhy is PrefixSink a Decorator rather than an Adapter?",
    "options": [
      "It converts Sink to a new interface",
      "It inherits from LogSink",
      "It creates Sink instances",
      "It implements the same Sink interface it wraps and adds prefixing behaviour; no incompatible interface is being converted"
    ],
    "correctIndex": 3,
    "explanation": "PrefixSink is transparent to Sink clients while augmenting the message — Decorator intent. An adapter would instead translate a different, incompatible API into Sink.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "interfaces"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "```\nabstract class DataSync {\n  sync() { const rows = this.fetch(); this.store(rows); }\n  abstract fetch(): string[];\n  store(rows: string[]) {}\n}\nclass ApiSync extends DataSync { fetch() { return ['x']; } }\nnew ApiSync().sync();\n```\n\nWhich pattern ensures fetch() runs before store() in every subclass?",
    "options": [
      "Template Method: sync() is the fixed skeleton calling the subclass-supplied fetch step",
      "Factory Method: sync creates ApiSync",
      "Strategy: fetch is injected",
      "Facade: DataSync hides ApiSync"
    ],
    "correctIndex": 0,
    "explanation": "sync() fixes the sequence and delegates the varying step to the subclass override — Template Method. There is no injected algorithm object or creation method deciding a product.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "polymorphism"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "```\nclass Shop {\n  constructor(private cart, private payments, private mailer) {}\n  checkout() {\n    const total = this.cart.total();\n    const id = this.payments.charge(total);\n    this.mailer.sendReceipt(id);\n    return id;\n  }\n}\n```\n\nWhat does Shop provide, in refactoring terms?",
    "options": [
      "A god object that should absorb the subsystems",
      "A facade/intention-revealing entry point so callers need not orchestrate cart, payments and mailer themselves",
      "An adapter converting cart to payments",
      "A static utility"
    ],
    "correctIndex": 1,
    "explanation": "Shop is a thin coordinating facade: it hides a three-step collaboration behind checkout(). It does not swallow the subsystems (god object) or translate interfaces (adapter).",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "refactoring"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "```\nfunction totalWithTax(items, taxRate) {\n  let s = 0;\n  for (const i of items) s += i.price;\n  return s * (1 + taxRate);\n}\n```\n\nExtracting the summation into sumPrices(items) is a refactoring. Why is that safe?",
    "options": [
      "It adds a new tax feature",
      "It changes the return type",
      "External behaviour stays identical (same inputs, same outputs) while structure improves — tests can confirm no behaviour changed",
      "It removes the need for tests"
    ],
    "correctIndex": 2,
    "explanation": "Refactoring by definition preserves observable behaviour; extracting a helper with identical semantics is safe precisely because results do not change, which the existing tests verify.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "```\nclass OrderProcessor {\n  run(o) {\n    validate(o);\n    discountFor(o);\n    save(o);\n    email(o);\n    audit(o);\n  }\n}\n```\n\nWhich smell is most likely if run() keeps growing steps for every new requirement?",
    "options": [
      "Dead code",
      "Primitive obsession",
      "Lazy class",
      "Long method / divergent change: one method accumulates unrelated steps and reasons to change"
    ],
    "correctIndex": 3,
    "explanation": "A run() that gains validation, discounting, persistence, mail and audit steps is the growing-method/divergent-change smell. Extracting named steps/policies is the usual refactor.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "```\nclass Slugger {\n  slug(text: string) { return text.trim().toLowerCase().replace(/\\s+/g, '-'); }\n}\n```\n\nWhich unit test best fits?",
    "options": [
      "Assert slugger.slug('  Hello World ') === 'hello-world' — a pure function verified in isolation with known input/output",
      "Start the web server and request /slug",
      "Mock every collaborator of Slugger",
      "Measure coverage only"
    ],
    "correctIndex": 0,
    "explanation": "Slugger is pure and dependency-free, so a direct input/output assertion is the ideal fast, isolated unit test. Server tests are integration tests and there are no collaborators to mock.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "```\ntype Handler = { kind: 'email'; to: string } | { kind: 'sms'; to: string };\nfunction send(h: Handler) {\n  if (h.kind === 'email') return h.to;\n  return h.to;\n}\n```\n\nWhat does the discriminated union give send()?",
    "options": [
      "Inheritance-based polymorphism",
      "Exhaustive, type-safe handling per kind (OCP-friendly dispatch) without casts or flags that can disagree",
      "Runtime interface enforcement",
      "Automatic validation of `to`"
    ],
    "correctIndex": 1,
    "explanation": "The kind tag narrows h in each branch, so adding a kind surfaces as a compile-time exhaustiveness problem rather than a silent runtime fall-through. No class hierarchy is needed.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\nclass ProductTile extends React.Component {\n  componentDidMount() { fetch('/price').then(r => r.json()).then(p => this.setState({p})); }\n  render() { return <div>{this.state.p}</div>; }\n}\n```\n\nWhich SRP split improves ProductTile?",
    "options": [
      "Add more state fields to ProductTile",
      "Make ProductTile extend a BaseTile component",
      "Move fetching into a data hook/container and leave ProductTile rendering a price prop",
      "Inline the fetch in render()"
    ],
    "correctIndex": 2,
    "explanation": "Fetching (API shape reasons) and rendering (layout reasons) are two responsibilities in one component. Extracting the fetch to a hook/container lets the tile be a pure presentational component.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "```\nclass Order {\n  private lines: Line[] = [];\n  addLine(line: Line) { this.lines.push(line); }\n  total() { return this.lines.reduce((s,l)=>s+l.amount,0); }\n}\n```\n\nWhich DDD concept does Order with private lines best represent?",
    "options": [
      "A repository that loads orders",
      "A DTO with public mutable fields",
      "A facade over the database",
      "An aggregate/entity protecting its invariants: lines change only through addLine, and total derives from encapsulated state"
    ],
    "correctIndex": 3,
    "explanation": "Order guards its internal collection behind behaviour methods, the aggregate-root pattern. It persists nothing and exposes no raw fields, unlike a repository or DTO.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "ddd"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "```\nclass Service {\n  run() { return new MySqlRepo().all(); }\n}\n```\n\nWhich combination inverts the concrete dependency while keeping creation out of Service?",
    "options": [
      "Depend on a Repo abstraction injected into Service; let a factory/composition root construct MySqlRepo outside",
      "Service extends MySqlRepo",
      "Service calls a static MySqlRepo.create()",
      "Add a global repo variable"
    ],
    "correctIndex": 0,
    "explanation": "Injecting the abstraction satisfies DIP; a composition root/factory outside Service chooses the concrete repository. Extending or statically creating the concrete class keeps the policy tied to the detail.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "factory-method"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "```\nclass Cache {\n  #map = new Map();\n  get(k: string) { return this.#map.get(k); }\n  set(k: string, v: string) { this.#map.set(k, v); }\n}\n```\n\nWhy is #map preferable to a public map field?",
    "options": [
      "Private fields are faster",
      "Private state forces access through get/set, so the representation can change without breaking clients (encapsulation)",
      "Public fields cannot hold strings",
      "# fields make Cache a Decorator"
    ],
    "correctIndex": 1,
    "explanation": "The #private field hides representation; clients depend on behaviour, not on Map internals. That is encapsulation, unrelated to decoration or field types.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "decorator"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "```\nclass AccountTools {\n  openAccount() {}\n  closeAccount() {}\n  freezeAccount() {}\n}\n```\n\nCompared with a grab-bag Utils class, what improved here?",
    "options": [
      "Coupling to the database increased",
      "Polymorphism was removed",
      "Cohesion/SRP focus: every method serves the single account-lifecycle purpose, giving one reason to change",
      "Encapsulation was broken"
    ],
    "correctIndex": 2,
    "explanation": "All three methods belong to account lifecycle management, so the class has one coherent actor and reason to change. That is the cohesion SRP aims for, even though the class is small.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "```\nclass TextFormatter {\n  constructor(private style: (s: string) => string) {}\n  format(s: string) { return this.style(s); }\n}\nconst upper = new TextFormatter(s => s.toUpperCase());\nupper.format('abc');\n```\n\nWhat is returned, and what does it demonstrate?",
    "options": [
      "'abc' — the injected style is ignored",
      "An error: functions cannot be collaborators",
      "'ABCABC' — style runs twice",
      "'ABC' — behaviour is composed from an injected function (strategy-like composition), not inherited"
    ],
    "correctIndex": 3,
    "explanation": "format delegates to the supplied style function, so the composition (and the injected strategy) decides the output. No inheritance or double application is involved.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "strategy"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "SRP can be applied at package/module scale as well as class scale. What is the module-scale symptom of its violation?",
    "options": [
      "The module changes for unrelated actors' reasons, so releases and reuse couple unrelated consumers together",
      "The module has more than ten files",
      "The module uses an interface",
      "The module is written in TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "At module scale SRP violation means unrelated consumers are forced to release and rebuild together when any actor's policy changes, even if each class looks focused.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Assessing OCP closure for a module means asking what, in Bertrand Meyer's terms?",
    "options": [
      "Whether the module has no conditionals at all",
      "Whether existing clients and tests pass unchanged when a new variant is added behind the abstraction",
      "Whether every method is virtual",
      "Whether the module forbids all editing forever"
    ],
    "correctIndex": 1,
    "explanation": "Meyer's test is operational: add a variant behind the abstraction and check existing clients/tests pass unmodified. Closure is about change impact, not about having zero conditionals.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "refactoring"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Behavioural subtyping (Meyer's design by contract) makes LSP precise by constraining which contract parts a subtype may change. Which set is correct?",
    "options": [
      "It may strengthen preconditions and weaken postconditions",
      "It may change both freely if documented",
      "It may weaken preconditions and strengthen postconditions, never the reverse",
      "It must keep the exact same code"
    ],
    "correctIndex": 2,
    "explanation": "Design by contract: subtypes may accept more (weaken preconditions) and promise at least as much (strengthen postconditions). The reverse breaks callers who relied on the base contract.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Implementors who must write empty stub methods or throw 'not implemented' for parts of an interface signal what?",
    "options": [
      "A healthy interface being fully implemented",
      "That interfaces should be removed",
      "That the class needs a subclass",
      "A fat interface: ISP is violated because some implementors are forced to promise operations they cannot perform"
    ],
    "correctIndex": 3,
    "explanation": "Empty/throwing stubs are the visible symptom that an interface promises more than some implementors can deliver, which is precisely ISP's fat-interface problem.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "How do DIP and dependency injection differ in scope?",
    "options": [
      "DIP is the principle (depend on abstractions, invert towards policy); DI is one technique for supplying those abstractions at runtime",
      "They are exact synonyms with no difference",
      "DI is the principle; DIP is a container product",
      "DIP only concerns constructors"
    ],
    "correctIndex": 0,
    "explanation": "DIP is the guiding principle (policy depends on abstractions); DI is a mechanism for handing implementations to a component so that principle holds at runtime.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Ranking cohesion types from strongest to weakest, which ordering is standard (Yourdon/Constantine)?",
    "options": [
      "Coincidental > logical > temporal > functional",
      "Functional > sequential > communicational > procedural > temporal > logical > coincidental",
      "All types rank equally",
      "Temporal > functional > coincidental"
    ],
    "correctIndex": 1,
    "explanation": "The Yourdon/Constantine ranking runs from functional (all elements serve one task) down to coincidental (no relationship). Temporal/logical groupings sit in the middle-low range.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "A package with high efferent and low afferent coupling is described as unstable. Why is that useful information?",
    "options": [
      "It will always compile faster",
      "It must be deleted",
      "It depends on many others but few depend on it, so it can change relatively freely; the reverse (stable) should change rarely",
      "It has too many tests"
    ],
    "correctIndex": 2,
    "explanation": "High efferent/low afferent means unstable: expected to change often and safe to change because few depend on it. Stable packages (high afferent) should be changed reluctantly.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "clean-architecture"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "What is a 'leaky abstraction' in practice, beyond an API exposing a SQL string?",
    "options": [
      "An abstraction with a small interface",
      "An abstraction implemented by a subclass",
      "An abstraction that is documented",
      "An abstraction whose hidden detail still forces itself on users (e.g. ORM lazy-loading surprises breaking outside a session)"
    ],
    "correctIndex": 3,
    "explanation": "A leaky abstraction exposes its hidden mechanism to users (ORM sessions, SQL dialect), so clients depend on the detail and it becomes hard to change.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Returning a direct reference to an internal mutable collection from a getter undermines encapsulation how?",
    "options": [
      "Callers can mutate the object's state bypassing its invariants, so the object no longer controls its own consistency",
      "Getters are always a smell",
      "Collections should always be public",
      "It breaks polymorphism"
    ],
    "correctIndex": 0,
    "explanation": "Handing out the internal collection lets callers mutate state past the object's methods, breaking invariants the class exists to protect.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "TypeScript uses structural typing rather than nominal class hierarchies. What does that imply for inheritance-based designs ported from Java?",
    "options": [
      "Every class must have a base class",
      "Unrelated types with the same shape are already compatible, so behaviour/contract (LSP) must be designed in, not assumed from a shared ancestor",
      "Structural typing makes interfaces unnecessary",
      "Inheritance is enforced at runtime"
    ],
    "correctIndex": 1,
    "explanation": "With structural typing there is no nominal ancestor guaranteeing behaviour; two shapes-matching types are compatible, so LSP-style contract discipline must be designed explicitly.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "solid-in-typescript"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "'Black-box reuse' via composition has a specific advantage over white-box inheritance reuse. What is it?",
    "options": [
      "Reused code runs faster",
      "The reuser must know private fields",
      "The reused component's internals can change without breaking the reuser, who depends only on its public interface",
      "No interfaces are needed"
    ],
    "correctIndex": 2,
    "explanation": "Black-box (composition) reuse depends only on the public interface, so internal changes to the collaborator do not break the reuser — unlike white-box inheritance, which exposes base internals.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Static (compile-time) polymorphism differs from dynamic polymorphism how?",
    "options": [
      "Static polymorphism uses inheritance; dynamic uses generics",
      "They are the same mechanism",
      "Static polymorphism is only for primitives",
      "Static: generics/overloading resolve the implementation at compile time; dynamic: the runtime receiver type selects the override"
    ],
    "correctIndex": 3,
    "explanation": "Generics/overloading are resolved by the compiler (static), while virtual dispatch selects the override from the runtime receiver type (dynamic).",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "'Programming to an interface' is sometimes misread as 'create an interface for every class'. What is the correct reading?",
    "options": [
      "Depend on the contract you need (often defined by the consumer), not on a concrete implementation class",
      "Every class must declare an interface immediately",
      "Interfaces should mirror each class one-to-one",
      "Concrete classes should be hidden from tests"
    ],
    "correctIndex": 0,
    "explanation": "The GoF advice means depend on needed capabilities/contracts, ideally consumer-defined, not that every class needs a mirror interface.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "dip"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Inversion of control is broader than dependency injection. What extra does IoC cover?",
    "options": [
      "Only constructor parameters",
      "Who decides the flow of execution (framework calling your code, callbacks, templates), not only who constructs dependencies",
      "Only setter injection",
      "Only singleton scopes"
    ],
    "correctIndex": 1,
    "explanation": "IoC covers control-flow inversion generally (frameworks calling your hooks, callbacks driving execution); DI is the specific practice of supplying constructed dependencies.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Factory Method and Template Method often collaborate in one design. How?",
    "options": [
      "They are interchangeable names",
      "Factory Method replaces the template skeleton",
      "The template method in a creator defines an algorithm skeleton that calls the factory method, whose subclass override decides the product",
      "Template Method creates products"
    ],
    "correctIndex": 2,
    "explanation": "A creator's template method fixes the algorithm skeleton and invokes the factory method; the subclass override of that method chooses the concrete product.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "template-method"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "A pricing strategy that depends on today's date is hard to test deterministically. Which SOLID remedy fits?",
    "options": [
      "Test only on the correct date",
      "Make the strategy a singleton",
      "Read the date from a global",
      "Inject a clock abstraction into the strategy (DIP), so tests supply a fixed date"
    ],
    "correctIndex": 3,
    "explanation": "Injecting the clock removes the hidden environmental dependency, a DIP/DI application inside the strategy, so the date-dependent branch becomes deterministic in tests.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "unit-testing"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "An event aggregator differs from a plain subject-observer list mainly by what?",
    "options": [
      "A central mediator decouples publishers from subscribers who know neither each other nor a specific subject",
      "It is the same as inheritance",
      "Publishers call subscribers directly",
      "Subscribers poll on a timer"
    ],
    "correctIndex": 0,
    "explanation": "A mediator (event aggregator) means publishers/subscribers need not know each other or a concrete subject, loosening coupling beyond a simple subject list.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Adapting a vendor SDK is the textbook Adapter use. Why not just rewrite the SDK's calls throughout the codebase?",
    "options": [
      "Adapters make vendor calls faster",
      "An anti-corruption adapter isolates vendor quirks (units, errors, naming) at one boundary, protecting domain code from them",
      "Rewriting is forbidden by the type system",
      "Adapters remove the need for interfaces"
    ],
    "correctIndex": 1,
    "explanation": "Wrapping the vendor SDK behind one adapter keeps its units, error shapes and naming out of domain code, so vendor changes stay localised at the boundary.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Which cross-cutting concerns map naturally onto Decorator for SRP reasons?",
    "options": [
      "Storing the core algorithm",
      "Choosing the concrete class",
      "Logging, caching, retrying and metrics, each as its own wrapper around the core service",
      "Defining the service interface"
    ],
    "correctIndex": 2,
    "explanation": "Logging/caching/retry/metrics are independent cross-cutting behaviours; each wrapper adds one, satisfying SRP and composing freely via Decorator.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "srp"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "The 'Hollywood principle' ('don't call us, we'll call you') describes which pattern's control flow?",
    "options": [
      "Observer notification",
      "Factory Method creation",
      "Strategy selection",
      "Template Method: the base template calls the subclass's step methods, inverting who initiates the steps"
    ],
    "correctIndex": 3,
    "explanation": "Template Method inverts control: the base skeleton calls subclass steps ('don't call us, we'll call you'), rather than subclasses driving the sequence.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Placing a facade at a subsystem boundary helps coupling how?",
    "options": [
      "Outside code depends on the facade's small interface, so internal restructuring of the subsystem does not ripple to clients",
      "It merges all subsystem classes into one",
      "It removes internal coupling",
      "It forces clients to use internals"
    ],
    "correctIndex": 0,
    "explanation": "Clients depend on the facade's stable small interface, so subsystem internals can be restructured without recompiling/rewriting every client.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "'Branch by abstraction' is a refactoring technique for what situation?",
    "options": [
      "Adding a new branch to a switch",
      "Replacing a widely-used component gradually: introduce an abstraction, migrate callers in steps, then swap the implementation",
      "Branching the repository",
      "Abstracting a single method"
    ],
    "correctIndex": 1,
    "explanation": "Branch by abstraction introduces a seam first, migrates callers incrementally behind it, then swaps the implementation — avoiding a big-bang replacement.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Speculative generality describes code that...",
    "options": [
      "Is too specific to one case",
      "Has no tests",
      "Builds hooks, parameters and abstractions for imagined future needs that never arrive, complicating the present design",
      "Duplicates code"
    ],
    "correctIndex": 2,
    "explanation": "Speculative generality builds extension machinery for hypothetical futures, adding indirection and cost without a present reason to change.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "A very long parameter list (six related values passed everywhere) most often signals which refactor?",
    "options": [
      "Add more parameters",
      "Make parameters global",
      "Split the method into six methods",
      "Extract a parameter object / introduce a domain type bundling the related values (primitive obsession remedy)"
    ],
    "correctIndex": 3,
    "explanation": "Many travelling-together parameters cry out for a parameter object/domain type that names the concept and prevents swapped-argument bugs.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Arrange-Act-Assert structures a test into what phases?",
    "options": [
      "Arrange inputs/setup, Act on the unit under test, Assert the observable outcome",
      "Import, Compile, Run, Deploy",
      "Mock, Mock, Assert, Teardown",
      "Read, Write, Execute, Refactor"
    ],
    "correctIndex": 0,
    "explanation": "AAA separates given/when/then so intention is clear and failures localise to setup, action or expectation.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Characterization (golden-master) tests are used mainly when refactoring legacy code because...",
    "options": [
      "They are faster than unit tests",
      "Behaviour is not yet specified, so tests first pin down current observable behaviour as a safety net before restructuring",
      "They replace the need to understand the code forever",
      "They only test the user interface"
    ],
    "correctIndex": 1,
    "explanation": "With no spec, golden-master tests record what the legacy code actually does today, giving a regression net that makes subsequent refactoring safe.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "refactoring"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "A branded (nominal) type in TypeScript, such as `type UserId = string & { readonly __brand: 'UserId' }`, mainly buys...",
    "options": [
      "Runtime validation of strings",
      "Faster string operations",
      "Compile-time distinction between two string-like concepts, preventing an OrderId being passed where a UserId is expected",
      "Automatic database ids"
    ],
    "correctIndex": 2,
    "explanation": "Branding adds a phantom discriminant the compiler checks structurally, reducing primitive-obsession swaps between look-alike ids.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "encapsulation"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "React's 'state colocation' guideline supports SRP/SOLID by...",
    "options": [
      "Lifting all state to the root component",
      "Storing state in globals",
      "Duplicating state in every component",
      "Keeping state in the component (or hook) that actually needs it, so unrelated components do not change/re-render for each other's state concerns"
    ],
    "correctIndex": 3,
    "explanation": "Colocating state with its sole consumer gives that state one owner and one reason to change, avoiding a god component at the root.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Clean Architecture's four rings, from centre outward, are...",
    "options": [
      "Entities, use cases, interface adapters, frameworks & drivers — dependencies point only inward",
      "Drivers, entities, use cases, adapters",
      "Adapters, entities, drivers, use cases",
      "All rings may depend on all others"
    ],
    "correctIndex": 0,
    "explanation": "Entities (enterprise rules) sit at the centre, then use cases, then interface adapters (presenters/repositories), then frameworks/drivers outside; every arrow points inward, so inner rings never name outer technologies.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "The ubiquitous language in DDD requires that...",
    "options": [
      "Every class uses Latin names",
      "Developers and domain experts use the same terms with the same meanings in conversation, code and models",
      "Only documentation uses domain terms",
      "The UI language is ignored"
    ],
    "correctIndex": 1,
    "explanation": "Ubiquitous language means one shared vocabulary: the words experts use are the words in class/method names and conversations, eliminating translation drift between business and code.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "cohesion"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "A domain event in DDD is...",
    "options": [
      "Any UI click handler",
      "A database trigger only",
      "A record of something significant that happened in the domain, named in past tense (OrderPlaced), used to integrate contexts/react",
      "A method that mutates an aggregate directly"
    ],
    "correctIndex": 2,
    "explanation": "A domain event captures a domain-significant fact in past tense (OrderPlaced, PaymentCaptured); other aggregates/contexts react to it rather than being mutated directly.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "observer"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Contract tests verify SOLID/LSP how?",
    "options": [
      "They test only one favourite implementation",
      "They replace unit tests with load tests",
      "They check interface file formatting",
      "They run the same tests against every implementation of an interface, proving each honours the shared contract substitutably"
    ],
    "correctIndex": 3,
    "explanation": "Contract tests run one shared suite against each implementation; passing for all proves substitutability (LSP) in practice, beyond what types promise.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "interfaces"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "The 'golden hammer' anti-pattern is...",
    "options": [
      "Applying one familiar solution (one framework, one pattern) to every problem regardless of fit",
      "Using a hammer in UI design",
      "Testing with a single golden file",
      "Refactoring with one tool"
    ],
    "correctIndex": 0,
    "explanation": "Golden hammer: reaching for the one tool you know for every problem, even where a simpler or different design fits.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Not-invented-here (NIH) syndrome harms design by...",
    "options": [
      "Preferring standard libraries",
      "Refusing proven libraries/components and rebuilding them, adding delay and defects for no domain benefit",
      "Writing reusable utilities",
      "Using vendor SDKs behind adapters"
    ],
    "correctIndex": 1,
    "explanation": "NIH wastes effort rebuilding commodity capabilities, imports their defects, and delays delivery; adopting/proven components behind an adapter is usually wiser.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "refactoring"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "'One level of abstraction per function' (clean-code guidance tied to SRP) means...",
    "options": [
      "Functions must be one line long",
      "Each function needs its own class",
      "A function should operate at a single conceptual level — not mix business policy, SQL and string formatting in one body",
      "Abstraction levels are a typing concept"
    ],
    "correctIndex": 2,
    "explanation": "Mixing policy, persistence and formatting in one function gives it several reasons to change; keeping one level per function makes each unit cohesive and refactorable.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "abstraction"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "A plugin architecture supports OCP mainly by...",
    "options": [
      "Forbidding plugins",
      "Requiring plugins to edit the core",
      "Making the core a singleton",
      "Discovering new implementations through a factory/registry so the core loads variants without editing its dispatch code"
    ],
    "correctIndex": 3,
    "explanation": "Plugins are discovered/constructed outside the core through a registry or factory seam, so new variants load without editing core dispatch (OCP).",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "factory-method"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "TypeScript method parameters are bivariant for method-style declarations (unsoundly). Why does that matter for LSP?",
    "options": [
      "A subtype can accept a narrower parameter type without a compile error, so substitutability must be guarded by tests/contracts, not the compiler alone",
      "TypeScript enforces LSP automatically",
      "Bivariance removes the need for interfaces",
      "Methods and properties behave identically"
    ],
    "correctIndex": 0,
    "explanation": "Bivariant method parameters let unsound narrower signatures compile; therefore LSP substitutability in TS needs contract tests and discipline, not compiler trust alone.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "solid-in-typescript"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "In microservice contracts, ISP suggests each service exposes...",
    "options": [
      "One contract containing every operation",
      "Only the operations its consumers actually need, in small role-specific contracts rather than one shared mega-schema",
      "No contracts at all",
      "Contracts generated from internal tables"
    ],
    "correctIndex": 1,
    "explanation": "Small consumer-driven contracts limit compile/runtime coupling: a consumer depends only on operations it calls, and providers can evolve other operations freely.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Who should own a repository interface in a DIP/Clean design?",
    "options": [
      "The database driver, always",
      "The HTTP layer",
      "The inner/domain side that needs persistence; outer infrastructure implements it (dependency points inward)",
      "No one: repositories need no interface"
    ],
    "correctIndex": 2,
    "explanation": "The domain/use-case side defines the repository port it needs; infrastructure implements it inwardly — the interface is owned by the dependent, per DIP.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "clean-architecture"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Package cohesion considerions (release-reuse, common-closure) complement class SRP by...",
    "options": [
      "Forbidding reuse of packages",
      "Measuring lines per package",
      "Replacing class cohesion entirely",
      "Grouping classes that change/release together so consumers are not forced to take unrelated modules"
    ],
    "correctIndex": 3,
    "explanation": "Common-closure/release-reuse package principles group classes that change and release together, extending SRP/cohesion from classes to modules.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Ranking coupling severity from worst to mildest, which order is standard?",
    "options": [
      "Content > common > external > control > stamp > data",
      "Data > stamp > control > content",
      "All coupling is equal",
      "External > content > data"
    ],
    "correctIndex": 0,
    "explanation": "Content coupling (reaching into internals) is worst, then common (shared globals), external, control (flags), stamp (whole structures), and finally data (simple values) mildest.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "'Depend upon abstractions, do not depend upon concretions' is quoted from which SOLID-adjacent source idea?",
    "options": [
      "SRP's actor definition",
      "The Dependency Inversion Principle: high-level policy should name capabilities (abstractions), leaving concretions to be plugged in",
      "The Observer pattern",
      "Refactoring's behaviour preservation"
    ],
    "correctIndex": 1,
    "explanation": "This is DIP's own slogan (Abstraction Principle in GoF terms): policy depends on abstractions/capabilities, concretions plug in behind them.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "dip"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Tell-don't-ask expresses encapsulation by...",
    "options": [
      "Never asking objects for data",
      "Forbidding getters entirely",
      "Asking an object to perform an action using its own data (order.total()) instead of extracting its fields and deciding outside",
      "Exposing fields for speed"
    ],
    "correctIndex": 2,
    "explanation": "Tell-don't-ask keeps decisions with the data owner: call order.total() rather than pulling lines out and computing outside, preserving encapsulation.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Interface inheritance and implementation inheritance differ in that...",
    "options": [
      "They are identical",
      "Implementation inheritance allows multiple bases in Java",
      "Interface inheritance reuses method bodies",
      "Interface inheritance guarantees only a contract (multiple allowed); implementation inheritance also reuses code/state from one base"
    ],
    "correctIndex": 3,
    "explanation": "Interface inheritance conveys only a type contract and can be multiplied; implementation inheritance additionally reuses one base's code and is therefore single and white-box.",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "interfaces"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Runtime binding is composition's signature advantage:...",
    "options": [
      "Collaborators can be swapped/injected at runtime (different strategy, engine or notifier) without changing the composed class's type",
      "Subclasses are created at runtime",
      "Classes merge at runtime",
      "Interfaces are generated at runtime"
    ],
    "correctIndex": 0,
    "explanation": "Because collaborators are objects held at runtime, a different engine/strategy/notifier can be injected without changing class hierarchy — runtime binding composition enables.",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "strategy"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Ad-hoc polymorphism differs from subtype and parametric polymorphism because...",
    "options": [
      "It requires generics",
      "The same operation name has unrelated implementations per type resolved by argument types (e.g. overloading), with no common abstraction required",
      "It requires a base class",
      "It is resolved only at runtime by receiver"
    ],
    "correctIndex": 1,
    "explanation": "Overloading/ad-hoc polymorphism picks unrelated implementations by argument types at compile time; there is no shared subtype or generic definition behind them.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "In TypeScript, defining a consumer-side interface for a callback parameter gives...",
    "options": [
      "Runtime enforcement",
      "Automatic mocking",
      "Structural checking that the supplied object provides the needed operations, without importing the producer's concrete class",
      "Inheritance"
    ],
    "correctIndex": 2,
    "explanation": "A consumer-defined interface checks structurally that a callback offers the needed operations, decoupling consumer from producer's concrete class (DIP-flavoured typing).",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "A composition root centralises DI by...",
    "options": [
      "Making every class a singleton",
      "Hiding dependencies in globals",
      "Removing constructors",
      "Concentrating object-graph construction in one place (main/bootstrap), leaving components unaware of concrete wiring"
    ],
    "correctIndex": 3,
    "explanation": "The composition root is the single place that knows concrete wiring; components just receive collaborators, keeping the graph explicit and changeable in one spot.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "refactoring"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "'Replace conditional with polymorphism' is the classic refactoring when...",
    "options": [
      "Repeated type-code switches on the same concept scatter a change across many places (shotgun surgery)",
      "A method is too short",
      "Tests are missing",
      "A class has one method"
    ],
    "correctIndex": 0,
    "explanation": "When the same type-code conditional recurs everywhere a concept changes, polymorphism into per-type classes/strategies ends the shotgun surgery (OCP).",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "ocp"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Spaghetti code as an anti-pattern is characterised by...",
    "options": [
      "Well-structured layered code",
      "Tangential control flow (goto-like jumps, flag-driven tangles) with no clear structure, making behaviour hard to trace or change",
      "Too many interfaces",
      "Excessive testing"
    ],
    "correctIndex": 1,
    "explanation": "Spaghetti tangles control flow with flag-driven jumps and no discernible structure, so tracing and safely changing behaviour becomes disproportionately hard.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "```\nclass Shipment {\n  assignCourier(s) {}\n  printLabel(s) {}\n  emailTracking(s) {}\n  chargeCard(s) {}\n}\n```\n\nWhich refactor best applies SRP?",
    "options": [
      "Add all four operations to a ShipmentInterface",
      "Make Shipment extend Courier",
      "Split dispatch, labelling, notification and charging into separate collaborators; Shipment keeps shipment data/behaviour",
      "Turn all four methods static"
    ],
    "correctIndex": 2,
    "explanation": "Shipment changes for courier assignment, printing, messaging and payment reasons. Separate collaborators each get one actor/reason, which is the SRP fix.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "```\nclass TaxEngine {\n  tax(country, amount) {\n    if (country === 'FR') return amount * 0.2;\n    if (country === 'DE') return amount * 0.19;\n    return amount * 0.1;\n  }\n}\n```\n\nA new country rule arrives monthly. What breaks, and what OCP refactor helps?",
    "options": [
      "TaxEngine needs a subclass per call",
      "The if statements are too short",
      "amount should be a global",
      "Editing tax() monthly breaks closure; inject per-country tax strategies keyed by country"
    ],
    "correctIndex": 3,
    "explanation": "Each new country forces editing stable code — the switch smell. Strategy objects per country (selected by a registry) add rules as new code.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "code-smells"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "```\nclass IntList {\n  addAll(items) { for (const i of items) this.items.push(i); }\n}\nclass UniqueIntList extends IntList {\n  addAll(items) { throw new Error('bulk unsupported'); }\n}\n```\n\nWhat is the LSP problem?",
    "options": [
      "UniqueIntList refuses a base-legal call (addAll), so code typed as IntList breaks when substituted",
      "IntList has too many responsibilities",
      "addAll should be private",
      "UniqueIntList needs an interface"
    ],
    "correctIndex": 0,
    "explanation": "UniqueIntList throws for addAll, a call legal on IntList, so an IntList-typed client breaks under substitution — an LSP precondition/postcondition violation.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "```\ninterface Appliance {\n  wash(): void;\n  dry(): void;\n  fold(): void;\n}\nclass WasherOnly implements Appliance {\n  wash() {}\n  dry() { throw new Error('no dryer'); }\n  fold() { throw new Error('no'); }\n}\n```\n\nWhat is the ISP diagnosis and fix?",
    "options": [
      "Make Appliance abstract",
      "Fat interface: split into Washable/Dryable/Foldable role interfaces; WasherOnly implements only Washable",
      "Add real dryer hardware",
      "Rename Appliance to Machine"
    ],
    "correctIndex": 1,
    "explanation": "WasherOnly must fake dry()/fold() because Appliance forces capabilities it lacks. Role interfaces (Washable only) remove the forced promises.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "```\nclass PasswordReset {\n  request(email) {\n    const mail = new SendGridMailer();\n    mail.send(email);\n  }\n}\n```\n\nWhich refactor applies DIP?",
    "options": [
      "Instantiate SendGridMailer only in tests",
      "Make PasswordReset extend SendGridMailer",
      "Inject a Mailer abstraction into PasswordReset; keep SendGridMailer as an outer implementation",
      "Read the API key from a global"
    ],
    "correctIndex": 2,
    "explanation": "PasswordReset creating SendGridMailer directly ties policy to a detail and prevents test substitution. Injecting a Mailer abstraction inverts the dependency (DIP).",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "```\nclass Pricing {\n  standardDiscount(qty) { return qty > 10 ? 0.1 : 0; }\n  seasonalMultiplier(month) { return month === 12 ? 1.2 : 1; }\n  finalPrice(qty, month, base) { return base * (1 - this.standardDiscount(qty)) * this.seasonalMultiplier(month); }\n}\n```\n\nWhy is this cohesive?",
    "options": [
      "It has no methods at all",
      "It depends on a database",
      "Its fields are public",
      "All methods serve one purpose — computing a price from shared pricing concepts"
    ],
    "correctIndex": 3,
    "explanation": "standardDiscount, seasonalMultiplier and finalPrice all contribute to the single job of pricing, sharing pricing concepts — functional cohesion.",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "```\nclass ReportRunner {\n  run() { return DbConnection.single.query('SELECT ...'); }\n}\n```\n\nWhich change most reduces coupling?",
    "options": [
      "Inject a ReportRepository/data-source abstraction so ReportRunner depends on data access contract, not a global DB handle",
      "Make query() static",
      "Add more SQL strings",
      "Move run() to a base class"
    ],
    "correctIndex": 0,
    "explanation": "Depending on DbConnection.single global couples ReportRunner to a concrete singleton. Injecting a repository abstraction replaces that with a data-access contract.",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "refactoring"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "```\ninterface Notifier {\n  notify(message: string): void;\n}\nclass SmsNotifier implements Notifier { notify(m) {} }\nclass Dispatcher {\n  constructor(private notifier: Notifier) {}\n  dispatch(m: string) { this.notifier.notify(m); }\n}\n```\n\nWhat does the Notifier interface hide from Dispatcher?",
    "options": [
      "The message text",
      "The channel mechanism (SMS, email, push) — Dispatcher depends only on notify behaviour",
      "The need for tests",
      "SmsNotifier's constructor"
    ],
    "correctIndex": 1,
    "explanation": "Dispatcher depends only on notify(message); the concrete channel (SMS/email/push) is hidden behind Notifier, so channels can be swapped or faked.",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "```\nclass Cart {\n  items = [];\n  total() { return this.items.reduce((s,i)=>s+i.price,0); }\n}\nconst c = new Cart();\nc.items.push({price: -50});\nc.total();\n```\n\nWhich problem, and what encapsulation refactor?",
    "options": [
      "total() is too clever",
      "Cart needs a subclass",
      "Public items lets callers insert invalid lines; expose addItem() validating price and keep items private",
      "items should be a global"
    ],
    "correctIndex": 2,
    "explanation": "Direct push into public items inserts a negative price that total() happily sums. Privatising items and validating in addItem() restores the invariant.",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "anti-patterns"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "```\nclass Renderer {\n  draw() { return 'draw'; }\n}\nclass CanvasRenderer extends Renderer {}\nclass Widget {\n  constructor(renderer) { this.renderer = renderer; }\n  paint() { return this.renderer.draw(); }\n}\n```\n\nWidget 'has-a' Renderer rather than 'is-a'. Which relationship is used?",
    "options": [
      "Inheritance: Widget extends Renderer",
      "Factory Method creation",
      "Observer subscription",
      "Composition: Widget holds and delegates to a supplied Renderer collaborator"
    ],
    "correctIndex": 3,
    "explanation": "Widget holds a Renderer and delegates paint() to it: a has-a composition assembled by injection, not an is-a inheritance (Widget does not extend Renderer).",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "composition"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "```\ninterface Compressor { zip(data: string): string; }\nclass GzipCompressor implements Compressor { zip(d) { return 'gz:' + d; } }\nclass SnappyCompressor implements Compressor { zip(d) { return 'sn:' + d; } }\nfunction pack(c: Compressor, d: string) { return c.zip(d); }\npack(new SnappyCompressor(), 'hi');\n```\n\nWhat is returned?",
    "options": [
      "'sn:hi' — pack dispatches polymorphically to SnappyCompressor",
      "'gz:hi' — first implementation wins",
      "An error: two compressors exist",
      "'hi' — zip is ignored"
    ],
    "correctIndex": 0,
    "explanation": "pack calls c.zip; with a SnappyCompressor argument dynamic dispatch returns 'sn:hi'. The static Compressor type only limits which methods may be called.",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "strategy"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "```\ninterface Repository<T> {\n  find(id: number): T | null;\n  save(item: T): void;\n}\nclass UserService {\n  constructor(private repo: Repository<User>) {}\n}\n```\n\nWhat does Repository<T> express?",
    "options": [
      "A concrete user table",
      "A generic contract: find by numeric id returns a T or null, save accepts a T — satisfied by any conforming object",
      "Inheritance from User",
      "Runtime null checking"
    ],
    "correctIndex": 1,
    "explanation": "Repository<T> is a generic structural contract (find/save over T) that UserService depends on; any conforming implementation — not a specific table — satisfies it.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "solid-in-typescript"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "```\nclass Expiry {\n  constructor(private clock: { today(): string }) {}\n  isPast(date: string) { return date < this.clock.today(); }\n}\nconst e = new Expiry({ today: () => '2026-01-15' });\ne.isPast('2026-01-01');\n```\n\nWhat is returned and why is the fake useful?",
    "options": [
      "false — real today is always used",
      "An error: clock must be a class",
      "true — the injected fixed today makes the comparison deterministic in tests",
      "Depends on timezone only"
    ],
    "correctIndex": 2,
    "explanation": "isPast compares against the injected today's fixed '2026-01-15', so '2026-01-01' is past (true) deterministically in tests.",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "unit-testing"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "```\nabstract class Transport {\n  abstract deliver(): string;\n}\nclass Truck extends Transport { deliver() { return 'road'; } }\nclass Ship extends Transport { deliver() { return 'sea'; } }\nabstract class Logistics {\n  abstract createTransport(): Transport;\n  plan() { return this.createTransport().deliver(); }\n}\nclass RoadLogistics extends Logistics { createTransport() { return new Truck(); } }\nnew RoadLogistics().plan();\n```\n\nWhat is returned?",
    "options": [
      "'sea' — Ship is created by default",
      "An error: createTransport is abstract",
      "undefined",
      "'road' — plan() uses the subclass-created Truck"
    ],
    "correctIndex": 3,
    "explanation": "RoadLogistics.createTransport() supplies a Truck, and plan() delivers via it, returning 'road' — Factory Method deferring product choice to the subclass.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "```\nclass Sorter {\n  constructor(private sorter: { run(a: number[]): number[] }) {}\n  sort(a: number[]) { return this.sorter.run(a); }\n}\nconst s = new Sorter({ run: a => [...a].sort((x,y)=>x-y) });\ns.sort([3,1,2]).join(',');\n```\n\nWhat is returned?",
    "options": [
      "'1,2,3' — the injected sorting strategy is delegated to",
      "'3,1,2' — strategies are ignored",
      "An error: object literals cannot be strategies",
      "'321'"
    ],
    "correctIndex": 0,
    "explanation": "sort delegates to the injected run function, which sorts ascending, so join(',') yields '1,2,3' — a function-valued strategy composed in.",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "```\nclass NewsRoom {\n  private subs: Array<(h: string)=>void> = [];\n  subscribe(fn) { this.subs.push(fn); }\n  publish(h: string) { this.subs.forEach(fn => fn(h)); }\n}\n```\n\nHow are subscribers decoupled from NewsRoom?",
    "options": [
      "NewsRoom imports each subscriber class",
      "They register callbacks; NewsRoom knows only the callback shape, not subscriber types",
      "Each subscriber subclasses NewsRoom",
      "Subscribers poll a global"
    ],
    "correctIndex": 1,
    "explanation": "Subscribers register plain callbacks; NewsRoom depends only on (h:string)=>void, never on concrete subscriber classes (Observer decoupling).",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "```\ninterface Payment {\n  charge(cents: number): boolean;\n}\nclass StripeLike {\n  pay(amountDollars: number) { return amountDollars > 0; }\n}\nclass PaymentAdapter implements Payment {\n  constructor(private s: StripeLike) {}\n  charge(cents: number) { return this.s.pay(cents / 100); }\n}\n```\n\nWhat does PaymentAdapter bridge?",
    "options": [
      "Nothing: interfaces are identical",
      "A new payment algorithm",
      "Units and naming: cents/charge() expected by Payment vs dollars/pay() offered by StripeLike",
      "Database persistence"
    ],
    "correctIndex": 2,
    "explanation": "PaymentAdapter translates cents->dollars and charge()->pay(), bridging Payment's expected interface to StripeLike's incompatible one.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "```\ninterface Writer { write(s: string): string; }\nclass PlainWriter implements Writer { write(s) { return s; } }\nclass UpperWriter implements Writer {\n  constructor(private inner: Writer) {}\n  write(s: string) { return this.inner.write(s).toUpperCase(); }\n}\nnew UpperWriter(new PlainWriter()).write('ok');\n```\n\nWhat is returned?",
    "options": [
      "'ok' — decoration is ignored",
      "An error: UpperWriter must extend PlainWriter",
      "'OKOK'",
      "'OK' — the decorator forwards to PlainWriter then upper-cases the result"
    ],
    "correctIndex": 3,
    "explanation": "UpperWriter forwards write('ok') to PlainWriter ('ok') and upper-cases the delegated result to 'OK' — Decorator behaviour added by wrapping.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "```\nabstract class Exporter {\n  export() { const rows = this.load(); return this.render(rows); }\n  load(): string[] { return []; }\n  abstract render(rows: string[]): string;\n}\nclass CsvExporter extends Exporter { render(rows) { return rows.join(','); } }\n```\n\nWhich pattern fixes export()'s load-then-render order?",
    "options": [
      "Template Method: export() is the skeleton; CsvExporter supplies render()",
      "Strategy: render is injected",
      "Factory Method: CsvExporter creates Exporter",
      "Facade"
    ],
    "correctIndex": 0,
    "explanation": "export() fixes load-then-render; CsvExporter overrides the primitive render step. That invariant skeleton with subclass steps is Template Method.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "```\nclass BookingFacade {\n  constructor(private flights, private hotels, private payments) {}\n  bookTrip(req) {\n    const f = this.flights.reserve(req);\n    const id = this.payments.charge(req.budget);\n    this.hotels.hold(f, id);\n    return id;\n  }\n}\n```\n\nWhat does BookingFacade spare clients from doing?",
    "options": [
      "Learning the facade interface",
      "Coordinating flights, payments and hotels in the right order themselves",
      "Testing the subsystems",
      "Any use of subsystems ever"
    ],
    "correctIndex": 1,
    "explanation": "Clients call bookTrip() instead of sequencing flight reservation, payment and hotel hold themselves — the facade hides that coordination.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "```\nfunction discountFor(user) {\n  if (user.tier === 'gold') return 0.2;\n  if (user.tier === 'silver') return 0.1;\n  return 0;\n}\nfunction shippingFor(user) {\n  if (user.tier === 'gold') return 0;\n  if (user.tier === 'silver') return 5;\n  return 9;\n}\n```\n\nWhich smell/refactor fits adding a 'platinum' tier?",
    "options": [
      "Long method: shorten both functions",
      "Dead code: delete one function",
      "Repeated tier switches = shotgun surgery risk; replace conditionals with per-tier policy objects",
      "Feature envy: move tier to discountFor"
    ],
    "correctIndex": 2,
    "explanation": "Tier logic is duplicated in two switches, so a platinum tier means hunting both (shotgun surgery). Per-tier policy objects localise each tier's rules.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "```\nclass StringTools {\n  reverse(s) {}\n  countWords(s) {}\n  isPalindrome(s) {}\n  toTitleCase(s) {}\n}\n```\n\nCompared with a mixed Utils class, StringTools is better because...",
    "options": [
      "It has more methods",
      "It uses inheritance",
      "It has no encapsulation",
      "It is cohesive: every method operates on strings for one clear purpose"
    ],
    "correctIndex": 3,
    "explanation": "All four methods are string operations serving one theme, unlike a grab-bag Utils; that shared purpose is cohesion.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "```\nclass FakeClock { now() { return 1000; } }\nclass Session {\n  constructor(private clock: { now(): number }) {}\n  expired(now: number) { return now - this.clock.now() > 600; }\n}\nnew Session(new FakeClock()).expired(2000);\n```\n\nWhat is returned?",
    "options": [
      "true — 2000-1000 exceeds 600, deterministically, thanks to the fake clock",
      "false — real time is used",
      "An error: FakeClock is not a subclass",
      "Depends on system load"
    ],
    "correctIndex": 0,
    "explanation": "expired computes 2000 - 1000 = 1000 > 600 using FakeClock's fixed now, returning true without touching real time.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "```\ntype Result<T> = { ok: true; value: T } | { ok: false; error: string };\nfunction unwrap(r: Result<number>) {\n  if (r.ok) return r.value;\n  throw new Error(r.error);\n}\nunwrap({ ok: true, value: 7 });\n```\n\nWhat is returned, and what does the union guarantee?",
    "options": [
      "An error cannot be thrown",
      "7 — the ok branch narrows to the value-carrying variant; error/value cannot both be present",
      "true",
      "undefined because Result is erased with no effect"
    ],
    "correctIndex": 1,
    "explanation": "unwrap narrows on r.ok and returns value 7; the discriminated union guarantees the ok branch has value and the failure branch has error, never a mix.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "```\nfunction Layout({ header, children }) {\n  return <div><header>{header}</header><main>{children}</main></div>;\n}\n```\n\nWhich React SOLID practice does Layout show?",
    "options": [
      "Inheritance from a BaseLayout class",
      "Data fetching in Layout",
      "Composition via props/slots: callers supply header and body instead of Layout inheriting variants",
      "Global state"
    ],
    "correctIndex": 2,
    "explanation": "Header and children are supplied by callers as props, composing Layout from pieces rather than subclassing layout variants.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "```\ninterface OrderRepo { find(id: string): Promise<Order>; }\nclass PlaceOrder {\n  constructor(private repo: OrderRepo) {}\n  run(id: string) { return this.repo.find(id); }\n}\nclass SqlOrderRepo implements OrderRepo { async find(id: string) { return null; } }\n```\n\nWhich dependency direction is shown?",
    "options": [
      "PlaceOrder depends on SQL directly",
      "SqlOrderRepo depends on PlaceOrder",
      "OrderRepo inherits from PlaceOrder",
      "PlaceOrder depends on the OrderRepo port; SqlOrderRepo is an outer adapter implementing it — dependencies point inward"
    ],
    "correctIndex": 3,
    "explanation": "The use case names only the port and the SQL class implements it in an outer ring; arrows point toward the inner use case, the Clean Architecture/DIP rule.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "```\nclass BankAccount {\n  private cents = 0;\n  deposit(c: number) { if (c <= 0) throw new Error('amount'); this.cents += c; }\n  balance() { return this.cents; }\n}\n```\n\nWhich DDD practice is shown?",
    "options": [
      "An aggregate root protecting its invariant: deposits validate before mutating private state",
      "A repository loading accounts",
      "A public DTO with mutable fields",
      "A facade over the ledger"
    ],
    "correctIndex": 0,
    "explanation": "BankAccount changes state only through deposit(), which enforces amount > 0, keeping private state consistent — aggregate encapsulation.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "```\nclass FakeRepo { data = new Map(); async find(id) { return this.data.get(id) ?? null; } }\nclass GetUser {\n  constructor(private repo: { find(id): Promise<any> }) {}\n  async run(id: number) { return this.repo.find(id); }\n}\n```\n\nWhy does FakeRepo work in a GetUser test without subclassing?",
    "options": [
      "FakeRepo extends a real repository",
      "GetUser depends on a find-shaped abstraction (structural typing), so the fake satisfies it directly",
      "GetUser uses a global registry",
      "TypeScript checks instanceof at runtime"
    ],
    "correctIndex": 1,
    "explanation": "The constructor type asks only for find(id); FakeRepo provides it, so no inheritance is needed for the double to substitute.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "```\nclass KitchenSink {\n  parse() {}\n  render() {}\n  queryDb() {}\n  sendEmail() {}\n  compress() {}\n  auth() {}\n  run() { /* everything */ }\n}\n```\n\nWhich anti-pattern best fits KitchenSink?",
    "options": [
      "Facade over a subsystem",
      "Strategy selection",
      "God object: one class centralises unrelated subsystems",
      "Template Method skeleton"
    ],
    "correctIndex": 2,
    "explanation": "KitchenSink knows and does parsing, rendering, DB, mail, compression and auth — the bloated God object, unlike a thin facade.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "```\nclass CheckoutService {\n  constructor() { this.inventory = new Inventory(); this.mailer = new Mailer(); }\n  buy(cart) { this.inventory.reserve(cart); this.mailer.send('bought'); }\n}\n```\n\nWhich two improvements apply?",
    "options": [
      "Add a switch on payment method",
      "Make buy() static",
      "Merge Inventory into Mailer",
      "Split reserving from notifying (SRP) and inject both collaborators (DIP)"
    ],
    "correctIndex": 3,
    "explanation": "CheckoutService both reserves stock and sends mail (SRP) and constructs both details itself (DIP); extracting and injecting collaborators fixes both.",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "dependency-injection"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "```\nclass Notifier {\n  send(user, channel) {\n    if (channel === 'push') return this.push(user);\n    return this.email(user);\n  }\n}\n```\n\nAdding a 'webhook' channel by editing send() violates which principle, and what is the OCP fix?",
    "options": [
      "OCP; inject a notifier strategy per channel selected by the caller",
      "SRP; split user model",
      "LSP; abstract Notifier",
      "ISP; split the interface"
    ],
    "correctIndex": 0,
    "explanation": "Every channel edits send(), so it is open for modification. Per-channel strategies behind a common interface add webhook as new code.",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "```\nclass Greeter {\n  greet() { return 'hello'; }\n}\nclass MuteGreeter extends Greeter {\n  greet() { throw new Error('...'); }\n}\nfunction welcome(g: Greeter) { return g.greet(); }\n```\n\nWhat does welcome(new MuteGreeter()) do, and which principle is broken?",
    "options": [
      "Returns 'hello' — base always wins",
      "Throws — MuteGreeter refuses the base greet() contract, breaking LSP substitutability",
      "Returns undefined silently",
      "Only ISP is broken"
    ],
    "correctIndex": 1,
    "explanation": "welcome relies on Greeter.greet() always producing a greeting; MuteGreeter throws for that base-legal call, a textbook LSP violation.",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "composition"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "```\ninterface SmartDevice {\n  toggle(): void;\n  dim(): void;\n  playAudio(): void;\n}\nclass Plug implements SmartDevice {\n  toggle() {}\n  dim() { throw new Error('no dimmer'); }\n  playAudio() { throw new Error('no speaker'); }\n}\n```\n\nWhat is the ISP fix for Plug?",
    "options": [
      "Make SmartDevice abstract",
      "Give Plug a dimmer stub",
      "Narrow role interfaces (Switchable for toggle); Plug implements only Switchable",
      "Rename SmartDevice to Device"
    ],
    "correctIndex": 2,
    "explanation": "Plug is forced to fake dim/playAudio. A Switchable role interface containing only toggle() matches what a plug actually offers.",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "```\nfunction makeFormatter(kind: string) {\n  if (kind === 'csv') return (v: string[]) => v.join(',');\n  if (kind === 'tsv') return (v: string[]) => v.join('\\t');\n  throw new Error('kind');\n}\n```\n\nAdding a 'pipe' kind requires editing makeFormatter. Which SOLID-aligned refinement helps?",
    "options": [
      "Add a third if-branch forever",
      "Make makeFormatter a class hierarchy root",
      "Return a global formatter",
      "Move creation behind per-kind factory objects/registry so new kinds register without editing the selector"
    ],
    "correctIndex": 3,
    "explanation": "Centralising the switch still edits the selector per kind. A registry of factory entries (or Factory Method subclasses) extends by addition, restoring OCP.",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "strategy"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "```\ninterface Listener { onEvent(text: string): void; }\nclass Broadcaster {\n  private ls: Listener[] = [];\n  add(l: Listener) { this.ls.push(l); }\n  emit(t: string) { this.ls.forEach(l => l.onEvent(t)); }\n}\n```\n\nWhich pattern decouples Broadcaster from listener types?",
    "options": [
      "Observer via the Listener interface: Broadcaster knows only onEvent",
      "Inheritance per listener",
      "A global listener list",
      "Direct imports of listener classes"
    ],
    "correctIndex": 0,
    "explanation": "Broadcaster depends solely on the Listener contract and notifies registrants polymorphically — Observer decoupling without concrete imports.",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "interfaces"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "```\ninterface Reader { read(): string; }\nclass XmlApi { fetchXml() { return '<x/>'; } }\nclass XmlReaderAdapter implements Reader {\n  constructor(private api: XmlApi) {}\n  read() { return this.api.fetchXml(); }\n}\nnew XmlReaderAdapter(new XmlApi()).read();\n```\n\nWhat is returned?",
    "options": [
      "An error: XmlApi does not implement Reader",
      "'<x/>' — the object adapter delegates fetchXml() through read()",
      "'read'",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The adapter composes/wraps XmlApi and exposes read() as Reader requires, converting the incompatible interface for clients.",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "```\ninterface Logger { log(msg: string): void; }\nclass ConsoleLogger implements Logger { log(m) {} }\nclass StampLogger implements Logger {\n  constructor(private inner: Logger) {}\n  log(m: string) { this.inner.log('[stamp] ' + m); }\n}\nnew StampLogger(new ConsoleLogger()).log('hi');\n```\n\nWhy is StampLogger a Decorator?",
    "options": [
      "It converts Logger to a new interface",
      "It inherits ConsoleLogger's methods",
      "It wraps another Logger (same interface) and augments the message before delegating",
      "It creates Logger instances"
    ],
    "correctIndex": 2,
    "explanation": "StampLogger is transparent to Logger clients while adding stamping behaviour by delegation — Decorator intent, not interface conversion.",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "interfaces"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "```\nabstract class Builder {\n  build() { this.partA(); this.partB(); }\n  partA() {}\n  abstract partB(): void;\n}\nclass HouseBuilder extends Builder { partB() {} }\n```\n\nWhich pattern ensures partA() always runs before partB()?",
    "options": [
      "Factory Method: Builder creates HouseBuilder",
      "Strategy: partB is injected",
      "Observer: partA notifies partB",
      "Template Method: build() is the fixed skeleton calling subclass-supplied partB"
    ],
    "correctIndex": 3,
    "explanation": "build() hard-codes the sequence and delegates the varying step to the subclass override — Template Method's invariant skeleton.",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "```\nclass Checkout {\n  constructor(private cart, private payments, private shipping) {}\n  place() {\n    const total = this.cart.total();\n    const id = this.payments.charge(total);\n    this.shipping.schedule(id);\n    return id;\n  }\n}\n```\n\nWhat refactoring role does Checkout play for callers?",
    "options": [
      "A facade: one place() entry point hides cart/payment/shipping orchestration",
      "A god object absorbing all three",
      "An adapter converting cart to payments",
      "A static utility belt"
    ],
    "correctIndex": 0,
    "explanation": "Checkout thinly coordinates three collaborators behind one operation; callers need not sequence them, which is Facade rather than absorption or conversion.",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "refactoring"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "```\nclass Pricer {\n  total(items: {price:number}[]) {\n    let t = 0;\n    for (const i of items) t += i.price;\n    return t;\n  }\n}\n```\n\nExtracting the loop into sumPrices(items) and calling it from total() is safe refactoring because...",
    "options": [
      "A new discount feature is added",
      "Observable behaviour (same inputs -> same total) is unchanged; existing tests over total() still pass",
      "total()'s signature changes",
      "Tests become unnecessary"
    ],
    "correctIndex": 1,
    "explanation": "Extraction preserves behaviour exactly — the defining safety property of refactoring — so the pre-existing tests arbitrate correctness.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "```\nclass Processor {\n  run(o) {\n    a.update(o.x);\n    b.update(o.y);\n    c.update(o.z);\n    d.update(o.w);\n  }\n}\n```\n\nWhich smell is most likely signalled by reaching through o and four collaborators?",
    "options": [
      "Dead code",
      "Primitive obsession",
      "Long/feature-envy tendency: Processor orchestrates others' internals instead of delegating coherent behaviour",
      "Large class only"
    ],
    "correctIndex": 2,
    "explanation": "Processor reaches through o into four collaborators' update methods, orchestrating their internals — feature-envy/long-method territory; delegating coherent behaviour to each collaborator is the remedy.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "```\nclass EmailNormalizer {\n  normalize(email: string) { return email.trim().toLowerCase(); }\n}\n```\n\nWhich test best fits a unit test for normalize?",
    "options": [
      "Boot the mail server and send mail",
      "Mock trim() and toLowerCase()",
      "Check that the class file exists",
      "expect(new EmailNormalizer().normalize('  A@B.C ')).toBe('a@b.c') — isolated input/output assertion"
    ],
    "correctIndex": 3,
    "explanation": "normalize is pure and dependency-free, so a direct assertion on '  A@B.C ' trimming/lower-casing to 'a@b.c' is the ideal fast isolated unit test.",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "refactoring"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "```\ninterface Clock { now(): number; }\nclass TokenService {\n  constructor(private clock: Clock) {}\n  issue() { return this.clock.now(); }\n}\n```\n\nWhich DIP-in-TypeScript practice is shown?",
    "options": [
      "TokenService depends on the Clock abstraction; any now()-shaped object (real or fake) can be supplied",
      "TokenService extends Clock",
      "issue() reads Date.now() directly",
      "Clock is a singleton"
    ],
    "correctIndex": 0,
    "explanation": "TokenService names only the Clock shape it needs and receives it via constructor — DIP expressed with structural typing, so fakes can stand in for real time.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "```\nfunction UserBadge({ user }) {\n  const label = fetchLabel(user.id);\n  return <span>{label}</span>;\n}\n```\n\nWhich SRP split fits UserBadge?",
    "options": [
      "Add fetching branches to UserBadge",
      "Extract fetching into a hook/container; UserBadge renders the supplied label",
      "Make UserBadge extend a base component",
      "Inline fetch in the JSX"
    ],
    "correctIndex": 1,
    "explanation": "Fetching (data reasons) and rendering a label (presentation reasons) are separate responsibilities; extracting the fetch lets UserBadge be purely presentational.",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "```\nclass TransferMoney {\n  constructor(private accounts: AccountPort) {}\n  run(cmd) { return this.accounts.move(cmd.from, cmd.to, cmd.amount); }\n}\ninterface AccountPort { move(from: string, to: string, amount: number): void; }\n```\n\nWhat is the main architecture point?",
    "options": [
      "TransferMoney depends on SQL",
      "AccountPort inherits TransferMoney",
      "The use case depends on an inward port (AccountPort); a database adapter implements it outside",
      "The entity implements the port"
    ],
    "correctIndex": 2,
    "explanation": "TransferMoney depends on the inward AccountPort abstraction; the account store is an outer adapter implementing it, keeping arrows pointing inward.",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "```\nclass Order {\n  private status: string = 'new';\n  pay() { if (this.status !== 'new') throw new Error('state'); this.status = 'paid'; }\n  isPaid() { return this.status === 'paid'; }\n}\n```\n\nWhich DDD/SOLID idea does Order show?",
    "options": [
      "A DTO exposing status for direct writes",
      "A repository",
      "A factory",
      "Aggregate/entity behaviour guarding a state invariant (pay only from 'new') behind private state"
    ],
    "correctIndex": 3,
    "explanation": "pay() guards the new->paid transition and status stays private, so Order as aggregate root protects its lifecycle invariant from external writes.",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "```\nclass PriceService {\n  total(cart) {\n    const tax = new TaxCalculator().for(cart);\n    const fee = new Gateway().fee();\n    return cart.sum() + tax + fee;\n  }\n}\n```\n\nWhy is PriceService hard to unit test as written?",
    "options": [
      "It constructs TaxCalculator and Gateway concretely inside total(), so tests cannot substitute controlled values",
      "It has too many parameters",
      "It returns a number",
      "It lacks a base class"
    ],
    "correctIndex": 0,
    "explanation": "Constructing TaxCalculator and Gateway inside total() hard-wires concrete collaborators, preventing tests from supplying known tax/fee values.",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "```\nclass Utils {\n  static formatDate() {}\n  static validate() {}\n  static connectDb() {}\n  static renderMenu() {}\n  static sendMail() {}\n}\n```\n\nWhich anti-pattern/smell is closest?",
    "options": [
      "Facade",
      "Grab-bag utility class (low cohesion / shotgun medication): unrelated statics with no theme",
      "Strategy collection",
      "Template hooks"
    ],
    "correctIndex": 1,
    "explanation": "Unrelated static helpers (dates, validation, DB, menus, mail) in one class is the grab-bag/low-cohesion smell; split by theme.",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "```\nclass Cart {\n  total(items) {\n    let sum = 0;\n    for (const i of items) { if (i.active) sum += i.price; }\n    return sum;\n  }\n}\n```\n\nExtracting sumActive(items) for the loop is an example of...",
    "options": [
      "Adding a feature",
      "Changing behaviour to exclude inactive items as a new rule",
      "Extract Method refactoring: behaviour preserved, intention named",
      "Perfective maintenance changing totals"
    ],
    "correctIndex": 2,
    "explanation": "Extracting the active-items summation into a named helper preserves total()'s behaviour while improving readability — textbook Extract Method refactoring.",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "```\nclass Order {\n  calculateTotal() { /* tax, shipping and discount logic in one long method */ }\n}\n```\n\nWhich smell and refactor fit best?",
    "options": [
      "Dead code; delete calculateTotal",
      "Feature envy; move logic to the database",
      "LSP violation; subclass Order",
      "Long method; extract tax, shipping and discount into named methods/objects"
    ],
    "correctIndex": 3,
    "explanation": "One method mixing tax, shipping and discount is a long method; extracting each named calculation keeps behaviour identical while making it readable and testable.",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  }
];
