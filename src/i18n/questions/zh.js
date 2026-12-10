// Solid questions (zh), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "哪个 SOLID 原则规定，一个类应该只有一个变更的原因？",
    "options": [
      "单一职责原则",
      "开闭原则",
      "接口隔离原则",
      "依赖倒置原则"
    ],
    "correctIndex": 0,
    "explanation": "单一职责原则让一个类只负责一件事，使因不同原因引起的变更彼此分离。这降低了某一项需求变更影响无关行为的可能性。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "哪个原则说明，软件实体应对扩展开放、对修改关闭？",
    "options": [
      "里氏替换原则",
      "开闭原则",
      "接口隔离原则",
      "单一职责原则"
    ],
    "correctIndex": 1,
    "explanation": "开闭原则鼓励通过新增代码来添加新行为，而不是编辑稳定的现有代码。抽象和多态是实现这一目标的常用方式。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "里氏替换原则对子类型提出了什么要求？",
    "options": [
      "它们必须遵守其基类型的行为契约",
      "它们必须重写每一个基类方法",
      "它们必须暴露许多小接口",
      "它们必须避免所有构造函数"
    ],
    "correctIndex": 2,
    "explanation": "里氏替换原则要求，子类型的实例在任何期望基类型出现的地方都应可用。如果子类削弱了前置条件或违反了后置条件，就会破坏这一保证。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "哪个原则提醒人们，不要强迫客户依赖它们并不使用的接口？",
    "options": [
      "依赖倒置原则",
      "单一职责原则",
      "开闭原则",
      "接口隔离原则"
    ],
    "correctIndex": 3,
    "explanation": "接口隔离原则建议使用小而针对角色的接口，而不是一个臃肿的接口。这样客户仅依赖对自身有意义的操作。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "依赖倒置原则的核心思想是什么？",
    "options": [
      "高层模块和低层模块都应依赖于抽象",
      "低层模块应定义所有高层策略",
      "每个类都应继承自一个共同的基类",
      "接口应包含一切可能的方法"
    ],
    "correctIndex": 0,
    "explanation": "依赖倒置原则扭转了策略代码直接导入实现细节的常见方向。两层都依赖于表达所需契约的抽象。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "在模块设计中，什么是高内聚？",
    "options": [
      "一个模块依赖许多其他模块",
      "一个模块的元素围绕一个聚焦的目的而属于彼此",
      "一个模块中的方法不共享任何数据",
      "一个模块中的接口故意设计得很大"
    ],
    "correctIndex": 1,
    "explanation": "内聚衡量一个模块的各个部分彼此之间的关联程度。高内聚通常使代码更易理解、测试和修改。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "耦合衡量的是什么？",
    "options": [
      "一个项目中的单元测试数量",
      "隐藏了多少内部细节",
      "模块之间的相互依赖程度",
      "继承树的深度"
    ],
    "correctIndex": 2,
    "explanation": "耦合描述模块之间了解或依赖彼此的程度。耦合越低，当某个模块变更时，涟漪效应通常越小。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "下面哪项说法最准确地描述了抽象？",
    "options": [
      "将每个字段都存储为私有属性",
      "在每个领域模型中都使用继承",
      "给客户添加更多条件分支",
      "隐藏无关细节，同时暴露本质特征"
    ],
    "correctIndex": 3,
    "explanation": "抽象通过呈现简化视图来降低复杂性。它让客户使用有意义的能力工作，而不是面对实现细节。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "封装的主要目标是什么？",
    "options": [
      "将状态捆绑起来，并受控地访问内部细节",
      "为了方便测试而将所有字段设为公共",
      "只要可能就使用继承代替组合",
      "把每个类都拆分为接口"
    ],
    "correctIndex": 0,
    "explanation": "封装把实现细节置于受控的边界之后。它帮助类保护自身的不变式，并且在不破坏客户的情况下改变内部实现。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "继承主要建模的是哪种关系？",
    "options": [
      "has-a（拥有）",
      "is-a（是）",
      "uses-a（使用）",
      "part-of（组成部分）"
    ],
    "correctIndex": 1,
    "explanation": "继承建模 is-a 关系，即子类型特化基类型。组合通常更适合 has-a 关系。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "一个 Report 类负责加载数据、计算合计、写入 PDF 文件并发送邮件。最直接被违反的是哪个原则？",
    "options": [
      "开闭原则",
      "里氏替换原则",
      "单一职责原则",
      "依赖倒置原则"
    ],
    "correctIndex": 2,
    "explanation": "这个类有几个互不相关的变更原因，包括持久化、格式化和消息发送。单一职责原则会把这些职责拆分为职责聚焦的协作者。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "根据开闭原则，新增一种支付类型通常应该如何实现？",
    "options": [
      "编辑每一个调用支付代码的客户",
      "给现有 switch 再增加一个分支",
      "改变基类的构造函数",
      "在抽象背后新增一种实现"
    ],
    "correctIndex": 3,
    "explanation": "开闭原则主张通过新增实现来扩展行为，而不是修改稳定的代码。当客户依赖抽象时，现有客户保持不变。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "abstraction"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "哪条规则与子类型的安全替换关系最为密切？",
    "options": [
      "子类型必须保持其基类型的契约",
      "子类必须重写每一个方法",
      "接口必须至少包含五个方法",
      "模块必须共享全局状态"
    ],
    "correctIndex": 0,
    "explanation": "里氏替换原则要求，用子类型对象替换基类型对象不会破坏正确的客户代码。整个层次结构中的行为预期必须保持不变。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "一个臃肿的接口迫使某些客户实现它们从不调用的方法。违反了哪个原则？",
    "options": [
      "单一职责原则",
      "接口隔离原则",
      "依赖倒置原则",
      "内聚"
    ],
    "correctIndex": 1,
    "explanation": "接口隔离原则指出，客户不应被迫依赖无关的操作。把接口拆成更小的角色接口可以消除不必要的义务。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "哪种依赖方向最能体现依赖倒置原则？",
    "options": [
      "高层模块导入具体的低层模块",
      "低层模块定义所有应用层策略",
      "高层模块和低层模块都依赖于抽象",
      "所有类都继承自单个框架类"
    ],
    "correctIndex": 2,
    "explanation": "依赖倒置原则在策略与实现细节之间放置抽象。这使高层行为独立于具体的数据库、网络或框架。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "高内聚的一个常见好处是什么？",
    "options": [
      "更多的全局状态",
      "更大的公共 API",
      "与框架更强的耦合",
      "更易理解和维护"
    ],
    "correctIndex": 3,
    "explanation": "内聚的模块有明确的目的且内部彼此相关。这种聚焦通常使行为更易推理、修改也更安全。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "紧耦合可能带来什么后果？",
    "options": [
      "变更会波及依赖它的模块",
      "测试变得更容易隔离",
      "复用变得更简单",
      "契约变得没有必要"
    ],
    "correctIndex": 0,
    "explanation": "当模块严重依赖彼此的细节时，一个模块的变更可能需要许多无关的变更。通过契约实现松耦合可以限制这种涟漪效应。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "TypeScript 接口如何支持抽象？",
    "options": [
      "它暴露一个类的每一个私有字段",
      "它描述客户可以依赖的行为",
      "它必须编译成运行时类",
      "它阻止实现之间的多态"
    ],
    "correctIndex": 1,
    "explanation": "接口在不暴露实现细节的情况下呈现可观察的契约。客户可以针对该契约编码，并安全地替换实现。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "封装最直接有助于保护什么？",
    "options": [
      "无限的公共修改",
      "重复的业务规则",
      "类不变式和有效状态",
      "强制的继承深度"
    ],
    "correctIndex": 2,
    "explanation": "通过限制对内部的直接访问，类可以校验变更并保持其不变式。调用者改为通过有意设计的操作交互。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "在典型领域模型中，Dog 与 Animal 之间最适合的关系是哪一种？",
    "options": [
      "组合",
      "聚合",
      "仅依赖",
      "继承"
    ],
    "correctIndex": 3,
    "explanation": "Dog 是 Animal，因此继承可以建模这种特化。只有当 Dog 遵守 Animal 的行为契约时，这才成立。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "主张“优先组合而非继承”是什么意思？",
    "options": [
      "用彼此协作的部件来构建对象",
      "避免所有接口",
      "使用更深的类层次结构",
      "把每个字段都设为静态"
    ],
    "correctIndex": 0,
    "explanation": "组合通过更小的对象组装行为，而不是派生出每一种变化。它通常减少僵化的层次结构并改善复用。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "多态在面向对象代码中允许做什么？",
    "options": [
      "一个类有许多字段",
      "通过共同的契约使用不同的实现",
      "方法在运行时被自动重命名",
      "在不重构的情况下把字段变为公共"
    ],
    "correctIndex": 1,
    "explanation": "多态让客户代码调用同一操作，而不同实现提供各自的行为。这是开闭原则的常见基础。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "下面哪项说法最准确地描述了接口？",
    "options": [
      "带字段的具体实现",
      "全局变量容器",
      "客户可以调用的操作契约",
      "总是返回单例的工厂"
    ],
    "correctIndex": 2,
    "explanation": "接口定义了必需的操作，但不规定如何实现这些操作。它让客户依赖稳定的契约。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "什么是依赖注入？",
    "options": [
      "从外部提供依赖，而不是在内部创建它们",
      "继承的一种特殊形式",
      "隐藏所有方法的技术",
      "带可选方法的臃肿接口"
    ],
    "correctIndex": 0,
    "explanation": "依赖注入通常通过构造函数把协作者传入对象。它支持依赖倒置原则，并使测试中的替换变得直接。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "工厂方法模式的主要目的何在？",
    "options": [
      "让创建逻辑由专门的方法或子类型决定",
      "保证没有值为 null",
      "用静态字段取代全部继承",
      "存储应用的全局配置"
    ],
    "correctIndex": 0,
    "explanation": "工厂方法把对象创建置于方法之后，使调用者不直接绑定到具体类。子类或专门的工厂可以改变所创建的产品。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "ocp"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "策略模式提供什么能力？",
    "options": [
      "为每个方法自动记录日志",
      "由上下文选择可互换的算法",
      "强制每个子类都实现 UI 方法",
      "单个全局数据库连接"
    ],
    "correctIndex": 1,
    "explanation": "策略模式把算法封装在共同接口之后。上下文可以组合不同的策略来切换行为。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "polymorphism"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "观察者模式使什么成为可能？",
    "options": [
      "为所有事件创建一个全局对象",
      "把接口转换成具体类",
      "让主题通知已注册的观察者",
      "自动生成 SQL 查询"
    ],
    "correctIndex": 2,
    "explanation": "观察者模式定义了一种订阅关系，其中主题把变更广播给观察者。它有助于把事件源与事件消费者解耦。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "适配器模式的主要目标是什么？",
    "options": [
      "给类添加新字段",
      "创建简化的前门入口",
      "实现模板算法",
      "把一个接口转换为客户所期待的另一个接口"
    ],
    "correctIndex": 3,
    "explanation": "适配器在不兼容的接口之间进行转换，使现有代码能够协作。它在包装遗留代码或第三方代码的同时保留客户契约。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "装饰器模式如何添加行为？",
    "options": [
      "包装对象而不改变其类",
      "删除现有行为",
      "把组合变成继承",
      "把所有模块压平为一个"
    ],
    "correctIndex": 0,
    "explanation": "装饰器通过组合来包装对象并添加行为，同时保留其接口。这支持开闭原则，因为无需编辑原类即可引入新装饰器。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "模板方法模式定义了什么？",
    "options": [
      "没有行为的多态字段",
      "算法骨架，其步骤由子类重写",
      "只有接口没有类",
      "有订阅者的事件总线"
    ],
    "correctIndex": 1,
    "explanation": "模板方法在基类中固定算法结构，并把可变步骤委派给子类。整体顺序保持稳定，而细节各不相同。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "外观模式提供什么？",
    "options": [
      "它暴露每一个子系统细节",
      "它需要多重继承",
      "它为复杂子系统提供简化接口",
      "它从模块中移除所有抽象"
    ],
    "correctIndex": 2,
    "explanation": "外观模式为一组更大的组件提供狭窄、易用的入口点。这减少了客户与子系统内部之间的耦合。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "什么是重构？",
    "options": [
      "不带测试地添加功能",
      "仅为了风格而重写代码",
      "删除拖慢构建的测试",
      "在不改变可观察行为的前提下改善内部结构"
    ],
    "correctIndex": 3,
    "explanation": "重构在保持行为不变的同时改变结构。SOLID 原则常能指导哪些结构性改进值得去做。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "添加一个变体时需要编辑许多 switch 语句的僵硬代码是一种代码坏味道，通常通过哪种思想来解决？",
    "options": [
      "开闭原则与多态",
      "更紧的耦合",
      "更大的具体类",
      "更多的全局常量"
    ],
    "correctIndex": 0,
    "explanation": "围绕类型反复出现的 switch 语句往往表明缺少多态。用契约后的实现替换它们可以支持开闭原则。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "ocp"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "为什么给服务注入 Clock 能改善单元测试？",
    "options": [
      "它让方法变长",
      "它让测试能够提供确定性的时间",
      "它消除了对接口的需要",
      "它增加了与系统时钟的耦合"
    ],
    "correctIndex": 1,
    "explanation": "注入的时钟是可替换的依赖，因此测试可以精确控制时间。避免直接访问全局时间使行为可重复。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "在 TypeScript 中，结构类型与里氏替换原则有何关系？",
    "options": [
      "运行时类型总是被忽略",
      "类不能实现接口",
      "兼容性基于可观察的结构和行为契约",
      "子类不能重写方法"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript 检查类型是否暴露兼容的成员，而不是它们是否共享某个名义基类。里氏替换原则仍要求运行时行为兼容。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "lsp"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "在 React 中，一个组件同时获取数据、格式化货币并渲染大型表格，最明显违反了哪个原则？",
    "options": [
      "接口隔离原则",
      "适配器模式",
      "观察者模式",
      "单一职责原则"
    ],
    "correctIndex": 3,
    "explanation": "数据获取、格式化和呈现是不同的变更原因。抽取 hooks 或子组件可以恢复单一职责。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "整洁架构的依赖规则是怎样的？",
    "options": [
      "源代码依赖指向抽象方向并向内",
      "UI 应直接导入数据库实现",
      "数据库应定义用例",
      "框架应主导业务规则"
    ],
    "correctIndex": 0,
    "explanation": "内层表达策略和领域行为，外层包含框架与细节。依赖应指向稳定的内层抽象。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "在领域驱动设计中，限界上下文主要提供什么？",
    "options": [
      "到处共享的同一模型",
      "明确的边界，在此边界内某个模型适用",
      "没有行为的贫血实体",
      "去除领域语言"
    ],
    "correctIndex": 1,
    "explanation": "限界上下文定义了模型及其通用语言的有效范围。它防止系统互不相关部分强迫使用同一个混乱的模型。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "cohesion"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "什么时候针对接口编写的测试可以复用于多个实现？",
    "options": [
      "当测试检查私有字段时",
      "当实现共享同一个基类时",
      "当替换实现满足同一行为契约时",
      "当测试直接构造具体类时"
    ],
    "correctIndex": 2,
    "explanation": "聚焦于契约的测试适用于任何遵守相同行为的实现。这把单元测试与里氏式可替换性结合在一起。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "lsp"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "上帝对象反模式有什么特征？",
    "options": [
      "方法太少",
      "严格的接口隔离",
      "没有依赖的深层继承",
      "一个类承担过多职责"
    ],
    "correctIndex": 3,
    "explanation": "上帝对象把互不相关的职责和知识集中在一起。它往往内聚很低，并成为耦合的频繁来源。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "哪种选择最能减少某条业务规则变更时的涟漪效应？",
    "options": [
      "把规则放在一个内聚的类中",
      "在各控制器中复制它",
      "为每个调用者添加全局标志",
      "让所有类都继承自那个类"
    ],
    "correctIndex": 0,
    "explanation": "规则只有一个内聚的归属地，可以限制必须变更的模块数量。复制与广泛继承通常会增加耦合。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "要在不编辑现有客户代码的情况下添加新的文件格式，最相关的是哪个原则？",
    "options": [
      "接口隔离原则",
      "开闭原则",
      "里氏替换原则",
      "封装"
    ],
    "correctIndex": 1,
    "explanation": "开闭原则要求提供扩展点，使新增格式时客户仍能工作。常见做法是共享的解析器接口加新实现。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "一个子类对基类支持的方法抛出错误。违反了哪个原则？",
    "options": [
      "单一职责原则",
      "依赖倒置原则",
      "里氏替换原则",
      "接口隔离原则"
    ],
    "correctIndex": 2,
    "explanation": "当预期行为消失时，客户无法安全地把子类当作基类型来使用。里氏替换原则要求子类型保持可用的契约。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "针对臃肿接口，接口隔离原则下的最佳重构是什么？",
    "options": [
      "把每个方法都设为可选",
      "添加更多具体子类",
      "强迫所有客户都实现它",
      "把它拆分为按角色划分的接口"
    ],
    "correctIndex": 3,
    "explanation": "按角色划分的接口让每个客户仅依赖自身所需的内容。可选方法或强制实现掩盖了真正的设计问题。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "在依赖倒置原则下，首选的依赖方向是哪一种？",
    "options": [
      "策略层与细节层都指向抽象",
      "抽象指向具体细节",
      "细节只指向策略",
      "策略指向框架"
    ],
    "correctIndex": 0,
    "explanation": "抽象位于高层策略与低层实现之间。双方依赖于契约，而不是直接依赖彼此。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "哪种症状最清楚地表明紧耦合？",
    "options": [
      "模块之间契约清晰",
      "隔离测试容易进行",
      "许多无关模块必须一起变更",
      "公共 API 很小"
    ],
    "correctIndex": 2,
    "explanation": "当一次编辑迫使多处协调变更时，模块很可能依赖彼此的细节。契约与注入可以松弛这些依赖。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "封装如何保护一个类？",
    "options": [
      "让所有方法都成为静态",
      "增加继承深度",
      "限制对内部状态的直接访问",
      "移除所有构造函数"
    ],
    "correctIndex": 2,
    "explanation": "受限的访问让类可以校验状态转换并保持状态一致。客户依赖公共行为，而不是内部表示。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "组合与继承的主要区别是什么？",
    "options": [
      "组合不能使用接口",
      "组合总是使用私有字段",
      "组合去除了多态",
      "组合通过对象协作组装行为"
    ],
    "correctIndex": 3,
    "explanation": "组合用其他对象构建新对象，而不是通过层次结构派生行为。它通常保持变化的范围更小、更容易重组。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "构造函数注入是哪种思想的常见形式？",
    "options": [
      "依赖注入",
      "模板方法",
      "仅组合的继承",
      "观察者通知"
    ],
    "correctIndex": 0,
    "explanation": "构造函数注入在对象创建时提供协作者。它使依赖显式化，并通过接受抽象来支持依赖倒置原则。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "下面哪项说法最准确地概括了 SOLID？",
    "options": [
      "它是一个 JavaScript 构建工具",
      "它是一组面向可维护面向对象软件的设计原则",
      "它要求总是使用继承",
      "它仅适用于一种编程语言"
    ],
    "correctIndex": 1,
    "explanation": "SOLID 汇总了五条指导职责、扩展、替换、接口与依赖的原则。它们适用于包括 TypeScript 在内的许多面向对象语言。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "solid-in-react"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "class User {\n  saveToDatabase(user) {}\n  sendWelcomeEmail(user) {}\n}\n\n违反了哪个原则，应如何重构？",
    "options": [
      "开闭原则；把两个方法拆到不同的子类中",
      "里氏替换原则；把 sendWelcomeEmail 设为 protected",
      "单一职责原则；把持久化与发邮件移到不同的协作者中",
      "接口隔离原则；添加一个包含两方法的接口"
    ],
    "correctIndex": 2,
    "explanation": "这个类同时承担持久化和消息发送职责，有不止一个变更原因。把仓库与邮件服务分离可使每个职责保持内聚。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "class DiscountCalculator {\n  discount(order) {\n    if (order.type === \"VIP\") return 0.2;\n    if (order.type === \"NEW\") return 0.1;\n    return 0;\n  }\n}\n\n每新增一种类型都要编辑此方法时，违反了哪个原则？",
    "options": [
      "接口隔离原则；把订单类型拆为接口",
      "里氏替换原则；在子类中重写 discount",
      "依赖倒置原则；注入记录器",
      "开闭原则；用可互换的折扣策略替换条件判断"
    ],
    "correctIndex": 3,
    "explanation": "目前添加折扣必须修改现有逻辑，这违反了开闭原则。共享的策略接口使新折扣可以作为新实现添加。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "class Rectangle {\n  setWidth(w) { this.width = w; }\n}\nclass Square extends Rectangle {\n  setWidth(w) { throw new Error(\"unsupported\"); }\n}\n\n违反了哪个原则？",
    "options": [
      "里氏替换原则；Square 不能替代 Rectangle",
      "单一职责原则；几何与错误混在一起",
      "接口隔离原则；该类需要更多接口",
      "依赖倒置原则；子类依赖具体错误"
    ],
    "correctIndex": 0,
    "explanation": "当接受 Rectangle 的客户代码收到 Square 时会出错，因为 setWidth 不再可用。里氏替换原则要求子类型保持基类行为。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "interface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n\n违反了哪个原则？",
    "options": [
      "单一职责原则；work 与 eat 都是动作",
      "接口隔离原则；Robot 被迫依赖 eat",
      "依赖倒置原则；Robot 依赖接口",
      "开闭原则；Robot 不能被扩展"
    ],
    "correctIndex": 1,
    "explanation": "Robot 的客户不应被要求实现进食行为。把 Worker 拆成更小的角色接口可以解决接口隔离原则的违反。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "class OrderService {\n  constructor() {\n    this.repo = new SqlOrderRepository();\n  }\n}\n\n违反了哪个原则，什么重构能有所帮助？",
    "options": [
      "开闭原则；为仓库添加 switch",
      "里氏替换原则；继承 SqlOrderRepository",
      "依赖倒置原则；注入 OrderRepository 抽象",
      "接口隔离原则；把 OrderService 拆为接口"
    ],
    "correctIndex": 2,
    "explanation": "OrderService 直接创建具体的低层仓库。注入抽象可以反转依赖，并允许其他存储实现。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "class PaymentProcessor {\n  charge(amount) {}\n  formatCurrency(amount) {}\n  logAudit(message) {}\n  sendReceipt(email) {}\n}\n\n这个类中最弱的基础概念是什么？",
    "options": [
      "封装",
      "继承",
      "抽象",
      "内聚"
    ],
    "correctIndex": 3,
    "explanation": "扣款、格式化、审计与发送消息是彼此关联很弱的职责。这个类内聚很低，应按聚焦的角色拆分。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "class EmailService {\n  constructor() {\n    this.client = new SmtpClient();\n    this.logger = new FileLogger();\n  }\n  send(message) {}\n}\n\n这里展示了什么设计问题？",
    "options": [
      "与具体基础设施紧耦合",
      "通过聚焦职责实现高内聚",
      "通过替换实现里氏替换原则",
      "通过小接口实现接口隔离原则"
    ],
    "correctIndex": 0,
    "explanation": "这个服务创建并持有具体的 SMTP 客户端与文件记录器实现。注入客户端与记录器抽象可以降低耦合。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "dip"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "interface PaymentProcessor {\n  pay(amount: number): void;\n}\nclass Checkout {\n  constructor(processor: PaymentProcessor) {}\n}\n\n这个接口主要演示了什么？",
    "options": [
      "私有字段的封装",
      "支付行为的抽象",
      "继承自基类的机制",
      "一种叫特性痴迷的代码坏味道"
    ],
    "correctIndex": 1,
    "explanation": "PaymentProcessor 描述了 Checkout 所需的行为，而不暴露具体实现。这是通过接口表达的抽象。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "class BankAccount {\n  balance = 0;\n  withdraw(amount) { this.balance -= amount; }\n}\n\n主要的封装问题是什么？",
    "options": [
      "withdraw 方法过于抽象",
      "该类应继承自 Account",
      "公共 balance 允许外部把状态改成无效值",
      "该类因有方法而违反开闭原则"
    ],
    "correctIndex": 2,
    "explanation": "任何调用者都可以直接设置 balance 并绕过取款规则。把字段设为私有并暴露受控操作可以保护不变式。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "class Animal {\n  speak() {}\n}\nclass Dog extends Animal {\n  speak() { return \"woof\"; }\n}\n\n这段代码演示了什么？",
    "options": [
      "用组合代替继承",
      "违反接口隔离原则",
      "构造函数依赖注入",
      "带 is-a 关系与重写的继承"
    ],
    "correctIndex": 3,
    "explanation": "Dog 是 Animal 的特化，并以自己的行为重新定义了 speak。示例演示了继承与方法重写。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "polymorphism"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "class Engine {\n  start() {}\n}\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n\nCar 演示了什么？",
    "options": [
      "通过委派给 Engine 对象实现组合",
      "违反里氏替换原则",
      "静态工厂方法创建",
      "臃肿接口"
    ],
    "correctIndex": 0,
    "explanation": "Car 由 Engine 协作者构建，而不是继承自 Engine。这是组合与行为委派。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "coupling"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "interface Shape { area(): number; }\nclass Circle implements Shape { area() { return 1; } }\nclass Square implements Shape { area() { return 2; } }\nfunction total(shapes) { return shapes.reduce((sum, s) => sum + s.area(), 0); }\n\n演示了什么？",
    "options": [
      "通过私有字段实现封装",
      "通过共享的 Shape 契约实现多态",
      "模板方法算法",
      "与具体类的紧耦合"
    ],
    "correctIndex": 1,
    "explanation": "total 函数不在乎每一项是 Circle 还是 Square。它依赖共享的 Shape 操作，这演示了多态。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "interface Readable { read(): string; }\ninterface Writable { write(text: string): void; }\nclass ReadOnlyStore implements Readable {\n  read() { return \"data\"; }\n}\n\n把 Readable 与 Writable 分开体现了哪个原则？",
    "options": [
      "接口隔离原则",
      "里氏替换原则",
      "单一职责原则",
      "依赖倒置原则"
    ],
    "correctIndex": 0,
    "explanation": "仅读取的客户不应依赖写入行为。分开的角色接口体现了接口隔离原则并减少不必要的耦合。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "class InvoiceService {\n  constructor(taxCalculator) { this.tax = taxCalculator; }\n}\n\n这里使用了什么技术？",
    "options": [
      "模板方法",
      "依赖注入",
      "适配器转换",
      "继承复用"
    ],
    "correctIndex": 1,
    "explanation": "taxCalculator 是从构造函数外部传入的，而不是在类内部创建的。这就是依赖注入，并支持依赖倒置原则。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "abstract class Dialog {\n  createButton() { return new Button(); }\n  render() { this.createButton(); }\n}\nclass MacDialog extends Dialog {\n  createButton() { return new MacButton(); }\n}\n\n演示了哪种模式？",
    "options": [
      "工厂方法",
      "观察者",
      "装饰器",
      "外观"
    ],
    "correctIndex": 0,
    "explanation": "基类定义了可由子类重写的创建方法。这就是应用于按钮创建的工厂方法模式。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "inheritance"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "interface ShippingCost { calculate(order): number; }\nclass StandardShipping implements ShippingCost { calculate(order) { return 5; } }\nclass Checkout {\n  constructor(cost) { this.cost = cost; }\n}\n\n演示了哪种模式？",
    "options": [
      "适配器",
      "策略",
      "观察者",
      "模板方法"
    ],
    "correctIndex": 1,
    "explanation": "ShippingCost 把算法封装在共同契约之后，Checkout 可以接受它。这就是策略模式，并支持开闭原则。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "class EventBus {\n  constructor() { this.listeners = []; }\n  subscribe(fn) { this.listeners.push(fn); }\n  publish(event) { this.listeners.forEach(fn => fn(event)); }\n}\n\n演示了哪种模式？",
    "options": [
      "外观",
      "适配器",
      "观察者",
      "工厂方法"
    ],
    "correctIndex": 2,
    "explanation": "EventBus 维护订阅者，并在事件发布时通知它们。这就是带有主题与观察者的观察者模式。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "abstraction"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "interface Logger { log(message): void; }\nclass LegacyWriter { writeLine(text) {} }\nclass LoggerAdapter implements Logger {\n  constructor(legacy) { this.legacy = legacy; }\n  log(message) { this.legacy.writeLine(message); }\n}\n\n展示了哪种模式？",
    "options": [
      "装饰器",
      "策略",
      "外观",
      "适配器"
    ],
    "correctIndex": 3,
    "explanation": "LoggerAdapter 把 Logger 接口转换为 LegacyWriter 接口。客户可以使用遗留代码，无需依赖其不兼容的方法名。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "class Notifier { send(message) { console.log(message); } }\nclass SlackNotifier {\n  constructor(inner) { this.inner = inner; }\n  send(message) { this.inner.send(\"SLACK \" + message); }\n}\n\n演示了哪种模式？",
    "options": [
      "装饰器",
      "适配器",
      "观察者",
      "工厂方法"
    ],
    "correctIndex": 0,
    "explanation": "SlackNotifier 包装另一个 Notifier，保留其接口并添加行为。这就是用组合实现的装饰器模式。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "abstract class Report {\n  build() {\n    this.load();\n    this.format();\n    this.save();\n  }\n}\nclass PdfReport extends Report { load() {} format() {} save() {} }\n\n展示了哪种模式？",
    "options": [
      "观察者",
      "模板方法",
      "适配器",
      "策略"
    ],
    "correctIndex": 1,
    "explanation": "Report.build 固定了算法顺序，而子类提供各个步骤。这就是模板方法模式。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "class CheckoutFacade {\n  constructor(inventory, payment) { this.inventory = inventory; this.payment = payment; }\n  placeOrder(order) { this.inventory.reserve(order); this.payment.charge(order); }\n}\n\n演示了什么模式？",
    "options": [
      "装饰器",
      "适配器",
      "外观",
      "观察者"
    ],
    "correctIndex": 2,
    "explanation": "CheckoutFacade 为客户提供了一个跨多个子系统调用的简单操作。这种简化入口就是外观模式。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "const handlers = {\n  pdf: pdfHandler,\n  csv: csvHandler\n};\nfunction exportReport(kind) { return handlers[kind].render(); }\n\n如下所示的旧 switch 语句，哪种重构能最好地将其去除？",
    "options": [
      "把 switch 移到 UI 中",
      "为每个调用者复制处理函数",
      "为新格式添加更多条件",
      "用协作者查找替换条件判断"
    ],
    "correctIndex": 3,
    "explanation": "处理函数查找把选择与执行分离，使新格式以增量方式添加。这种重构支持开闭原则与多态。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "ocp"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "class UtilityUser {\n  validateEmail() {}\n  calculateTax() {}\n  renderChart() {}\n  sendSms() {}\n}\n\n最强烈的代码坏味道是哪一种？",
    "options": [
      "内聚很低的上帝对象",
      "过度使用小接口",
      "正确应用单一职责原则",
      "纯粹的依赖倒置"
    ],
    "correctIndex": 0,
    "explanation": "这个类混合了验证、税务、渲染和消息发送等互不相关的关注点。这种上帝对象坏味道与低内聚密切相关。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "class InvoiceService {\n  constructor(clock) { this.clock = clock; }\n  isOverdue(invoice) { return this.clock.now() > invoice.due; }\n}\n\n为什么它适合单元测试？",
    "options": [
      "它使方法更长",
      "它让测试能够提供确定性的时间",
      "它移除了所有依赖",
      "它增加了与全局时钟的耦合"
    ],
    "correctIndex": 1,
    "explanation": "注入的时钟可以在测试中替换为假时钟。确定性的依赖使单元测试可重复且聚焦。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "interface PaymentGateway {\n  authorize(amount: number): Promise<string>;\n  capture(id: string): Promise<void>;\n}\ndeclare const gateway: PaymentGateway;\n\n这展示了 TypeScript 中 SOLID 的什么特点？",
    "options": [
      "类必须继承自 PaymentGateway",
      "TypeScript 接口不能描述异步方法",
      "接口表达了实现以结构方式满足的契约",
      "Promise 类型阻止依赖注入"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript 接口描述必需成员，包括异步方法。实现以结构方式满足契约，这支持抽象与依赖倒置。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "function UserCard({ user }) {\n  const formatted = fetchCurrency(user.balance);\n  return renderTable(formatted);\n}\n\n这个 React 组件出现了什么 SOLID 问题？",
    "options": [
      "props 太多引起的接口隔离原则违反",
      "坏子类引起的里氏替换原则违反",
      "装饰器误用",
      "获取、格式化与渲染引起的单一职责原则违反"
    ],
    "correctIndex": 3,
    "explanation": "这个组件混合了数据获取、格式化与呈现。抽取 hooks、辅助函数或子组件可以分离这些变更原因。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "interface OrderRepository {\n  find(id: string): Promise<Order>;\n}\nclass PlaceOrder {\n  constructor(repo: OrderRepository) { this.repo = repo; }\n}\n\n展示了哪种整洁架构思想？",
    "options": [
      "用例依赖抽象，而不是依赖数据库",
      "UI 拥有领域模型",
      "框架定义业务规则",
      "低层模块定义高层策略"
    ],
    "correctIndex": 0,
    "explanation": "PlaceOrder 代表应用层策略，并依赖接口而不是具体数据库。依赖指向内层的抽象。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "class Order {\n  #total = 0;\n  addItem(item) { this.#total += item.price; }\n  markPaid() { this.paid = true; }\n}\n\n这里体现了哪种领域驱动设计实践？",
    "options": [
      "带公共 setter 的贫血领域模型",
      "把领域行为放在实体上",
      "UI 中的仓库逻辑",
      "外部 API 的适配器转换"
    ],
    "correctIndex": 1,
    "explanation": "Order 暴露了能改变其状态的有意义操作，而不是仅依赖 setter。这把领域行为保留在实体附近，并有助于保护不变式。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "class FakeOrderRepository implements OrderRepository {\n  find(id) { return Promise.resolve(fixtures[id]); }\n}\n\n为什么这同时支持测试与 SOLID？",
    "options": [
      "它消除了断言的需要",
      "它依赖具体数据库",
      "测试替身遵守同一契约，因而可以替换",
      "它使接口变得不必要"
    ],
    "correctIndex": 2,
    "explanation": "这个假对象实现了与真实仓库相同的接口，因此客户可不加修改地使用它。这体现了里氏式替换与依赖倒置。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "lsp"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "class ReportService {\n  generate() {\n    const logger = new DatabaseLogger();\n    logger.write(\"report\");\n  }\n}\n\n存在哪种反模式？",
    "options": [
      "记录器中的特性痴迷",
      "在方法内部创建的硬编码依赖",
      "正确使用工厂方法",
      "过度的接口隔离"
    ],
    "correctIndex": 3,
    "explanation": "这个服务自己创建具体的记录器，使依赖隐藏且难以替换。注入 Logger 抽象可以避免这种依赖倒置反模式。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "dip"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "class Report {\n  loadData() {}\n  calculateTotals() {}\n  renderPdf() {}\n  uploadToS3() {}\n}\n\n违反了哪个原则？",
    "options": [
      "单一职责原则",
      "里氏替换原则",
      "接口隔离原则",
      "依赖倒置原则"
    ],
    "correctIndex": 0,
    "explanation": "加载、计算、渲染与上传是彼此独立的职责。把它们拆为聚焦的协作者，可使每个角色只有一个变更原因。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "class Parser {\n  parse(input, kind) {\n    if (kind === \"json\") return JSON.parse(input);\n    if (kind === \"yaml\") return parseYaml(input);\n  }\n}\n\n添加 XML 需要编辑这个类。违反了哪个原则？",
    "options": [
      "接口隔离原则",
      "开闭原则",
      "里氏替换原则",
      "封装"
    ],
    "correctIndex": 1,
    "explanation": "新增解析器类型必须修改现有条件逻辑，因此这个类对修改并不关闭。在契约之后使用独立的解析器实现可以支持开闭原则。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "class Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n\n违反了哪个原则？",
    "options": [
      "依赖倒置原则",
      "接口隔离原则",
      "里氏替换原则",
      "单一职责原则"
    ],
    "correctIndex": 2,
    "explanation": "由于 fly 失败，Penguin 不能用在任何期望 Bird 的地方。里氏替换原则要求子类型保持基类契约可用。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "interface Printer { print(): void; fax(): void; scan(): void; }\nclass BasicPrinter implements Printer {\n  print() {}\n  fax() { throw new Error(\"no fax\"); }\n  scan() { throw new Error(\"no scan\"); }\n}\n\n违反了哪个原则？",
    "options": [
      "开闭原则",
      "依赖倒置原则",
      "单一职责原则",
      "接口隔离原则"
    ],
    "correctIndex": 3,
    "explanation": "BasicPrinter 被迫实现它不支持的操作。把 Printer 拆成更小的能力接口可以解决接口隔离原则的违反。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "class NotificationService {\n  send(message) {\n    const sender = new EmailSender();\n    sender.deliver(message);\n  }\n}\n\n违反了哪个原则？",
    "options": [
      "依赖倒置原则",
      "里氏替换原则",
      "接口隔离原则",
      "开闭原则"
    ],
    "correctIndex": 0,
    "explanation": "NotificationService 直接依赖具体的 EmailSender。注入发送者抽象可以替换为其他通知渠道。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "class PaymentProcessor {\n  pay(amount) {}\n  formatDate(date) {}\n  writeLog(text) {}\n  sendEmail(address) {}\n}\n\n最弱的基础概念是什么？",
    "options": [
      "抽象",
      "内聚",
      "继承",
      "多态"
    ],
    "correctIndex": 1,
    "explanation": "支付处理、日期格式化、日志记录与发送邮件并不构成一个聚焦模块。这个类内聚很低且有多个变更原因。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "class OrderTotal {\n  value(order) {\n    return PaymentGateway.round(order.subtotal * order.taxRate);\n  }\n}\n\n出现了什么样的耦合问题？",
    "options": [
      "接口太多",
      "继承深度过度",
      "对 PaymentGateway 的静态依赖使隔离困难",
      "仅由计算逻辑导致的低内聚"
    ],
    "correctIndex": 2,
    "explanation": "OrderTotal 依赖具体的静态网关进行四舍五入。这种隐藏依赖使它耦合到基础设施，并使隔离测试复杂化。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "unit-testing"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "interface Notifier {\n  send(message: string): void;\n}\nclass Checkout {\n  constructor(notifier: Notifier) {}\n}\n\n这里 Notifier 的主要好处是什么？",
    "options": [
      "它让 Checkout 继承自 Notifier",
      "它隐藏所有 Checkout 字段",
      "它迫使每个通知者都是类",
      "它让 Checkout 依赖行为契约"
    ],
    "correctIndex": 3,
    "explanation": "Notifier 表达了 Checkout 所需的能力，而不指定具体投递机制。这种抽象支持依赖倒置与替换。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "dip"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "class Counter {\n  count = 0;\n  increment() { this.count++; }\n}\n\n最合适的封装重构是什么？",
    "options": [
      "把 count 设为私有并暴露只读 getter",
      "把 increment 设为静态",
      "移除类并使用全局变量",
      "添加第二个公共 count 字段"
    ],
    "correctIndex": 0,
    "explanation": "私有字段可防止调用者设置任意值。getter 仍可暴露计数，而不允许不受控的修改。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "refactoring"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "class Person {\n  describe() { return \"person\"; }\n}\nclass Student extends Person {\n  describe() { return \"student \" + super.describe(); }\n}\n\n这演示了什么？",
    "options": [
      "带委派的组合",
      "带重写与复用的继承",
      "违反依赖倒置原则",
      "Person 的适配器"
    ],
    "correctIndex": 1,
    "explanation": "Student 派生自 Person，并通过 super 复用基类的 describe 结果。示例展示了继承与方法重写。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "polymorphism"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "class Car {\n  constructor(engine) { this.engine = engine; }\n  drive() { this.engine.start(); }\n}\nconst car = new Car(new ElectricEngine());\n\n展示了哪两种思想？",
    "options": [
      "继承与适配器",
      "接口隔离原则与模板方法",
      "组合与依赖注入",
      "观察者与工厂方法"
    ],
    "correctIndex": 2,
    "explanation": "Car 包含 Engine 协作者而不是继承自它，且 engine 是从外部传入的。这同时展示了组合与依赖注入。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "dependency-injection"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "interface Discount {\n  apply(total: number): number;\n}\nclass VipDiscount implements Discount { apply(total) { return total * 0.8; } }\nclass Checkout {\n  constructor(discount) { this.discount = discount; }\n}\n\n演示了什么？",
    "options": [
      "适配器转换",
      "模板方法继承",
      "观察者通知",
      "通过可互换策略实现的多态"
    ],
    "correctIndex": 3,
    "explanation": "Checkout 依赖 Discount 契约，可以接受任何实现。这是作为策略使用的多态。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "strategy"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "interface ReadRepository { get(id: string): Promise<Item>; }\ninterface ListRepository { list(): Promise<Item[]>; }\nclass ItemService {\n  constructor(repo: ReadRepository & ListRepository) {}\n}\n\n接口拆分遵循了哪个原则？",
    "options": [
      "接口隔离原则",
      "里氏替换原则",
      "开闭原则",
      "依赖倒置原则"
    ],
    "correctIndex": 0,
    "explanation": "读取单个条目与列出条目是不同的客户角色。保持它们为独立接口遵循接口隔离原则，并使依赖更精确。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "class ReportController {\n  constructor(renderer) { this.renderer = renderer; }\n}\nconst controller = new ReportController(new HtmlRenderer());\n\n展示了什么技术？",
    "options": [
      "工厂方法",
      "构造函数注入",
      "模板方法",
      "适配器包装"
    ],
    "correctIndex": 1,
    "explanation": "renderer 依赖在创建控制器时传入构造函数。这就是构造函数注入，并支持依赖倒置原则。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "class Dialog {\n  createButton() { return new Button(); }\n}\nclass LinuxDialog extends Dialog {\n  createButton() { return new LinuxButton(); }\n}\n\n展示了哪种模式？",
    "options": [
      "观察者",
      "装饰器",
      "工厂方法",
      "策略"
    ],
    "correctIndex": 2,
    "explanation": "基类定义了创建方法，子类改变所创建的产品。这就是工厂方法模式。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "inheritance"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "class Sorter {\n  constructor(strategy) { this.strategy = strategy; }\n  sort(items) { return this.strategy.sort(items); }\n}\n\n演示了哪种模式？",
    "options": [
      "适配器",
      "观察者",
      "外观",
      "策略"
    ],
    "correctIndex": 3,
    "explanation": "Sorter 把排序委派给注入的策略对象。无需改变 Sorter 即可引入新算法，这也支持开闭原则。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "class Topic {\n  constructor() { this.subscribers = []; }\n  subscribe(fn) { this.subscribers.push(fn); }\n  publish(value) { this.subscribers.forEach(fn => fn(value)); }\n}\n\n演示了哪种模式？",
    "options": [
      "观察者",
      "适配器",
      "工厂方法",
      "模板方法"
    ],
    "correctIndex": 0,
    "explanation": "Topic 保存订阅者列表，并把发布的值广播给它们。这就是观察者模式。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "abstraction"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "interface Thermometer { readCelsius(): number; }\nclass FahrenheitSensor {\n  readFahrenheit() { return 72; }\n}\nclass CelsiusAdapter implements Thermometer {\n  readCelsius() { return (new FahrenheitSensor().readFahrenheit() - 32) * 5 / 9; }\n}\n\n展示了哪种模式？",
    "options": [
      "装饰器",
      "适配器",
      "外观",
      "观察者"
    ],
    "correctIndex": 1,
    "explanation": "CelsiusAdapter 把华氏读数转换为客户所期待的摄氏接口。这种兼容性转换就是适配器模式。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "abstraction"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "class Service { run() { return \"base\"; } }\nclass LoggingService {\n  constructor(inner) { this.inner = inner; }\n  run() { console.log(\"run\"); return this.inner.run(); }\n}\n\n演示了哪种模式？",
    "options": [
      "观察者",
      "工厂方法",
      "装饰器",
      "模板方法"
    ],
    "correctIndex": 2,
    "explanation": "LoggingService 包装另一个 Service，添加日志并保留 run 操作。这就是通过组合实现的装饰器模式。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "abstract class Game {\n  run() { this.setup(); this.play(); this.teardown(); }\n}\nclass Chess extends Game {\n  setup() {}\n  play() {}\n  teardown() {}\n}\n\n演示了哪种模式？",
    "options": [
      "策略",
      "适配器",
      "观察者",
      "模板方法"
    ],
    "correctIndex": 3,
    "explanation": "Game 定义固定的 run 顺序，Chess 提供具体步骤。这就是模板方法模式。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "单一职责原则用什么主要标准判断一个类是否应拆分？",
    "options": [
      "它暴露的公共方法数量",
      "它是否有不止一个变更原因",
      "其单元测试的数量",
      "它是否实现某个接口"
    ],
    "correctIndex": 1,
    "explanation": "单一职责原则要求一个类只有一个变更原因，即只有一个角色或关注点推动其修改。多个互不相关的变更原因表明职责应拆分开来。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "哪种变更方式最能体现开闭原则？",
    "options": [
      "给现有分发器添加新的 if 分支",
      "重命名所有调用者使用的方法",
      "不编辑现有客户代码而新增子类",
      "把全部逻辑移到单个工厂中"
    ],
    "correctIndex": 2,
    "explanation": "开闭原则要求软件实体对扩展开放、对修改关闭。新行为应以新代码形式加入，不触动已经通过测试的现有代码。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "polymorphism"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "在里氏替换原则下，子类替换基类型时必须保持什么？",
    "options": [
      "完全相同的私有字段名",
      "自由抛出新异常的能力",
      "更大的公共表面",
      "包括后置条件在内的基类行为契约"
    ],
    "correctIndex": 3,
    "explanation": "里氏替换原则要求子类型对象在任何期望基类型的位置都可用。这意味着要遵守基类契约的前置条件、后置条件与不变式。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "接口隔离原则针对大型通用接口解决什么问题？",
    "options": [
      "客户必须实现从不使用的方法",
      "子类不能重写任何方法",
      "依赖变得过于抽象、无法测试",
      "编译变得更快"
    ],
    "correctIndex": 0,
    "explanation": "接口隔离原则主张用许多小而针对客户的接口代替一个臃肿接口。按角色拆分可防止客户依赖与自身无关的操作。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "在依赖倒置中，高层策略模块应依赖什么？",
    "options": [
      "具体的数据库驱动",
      "底层工具类",
      "策略层拥有的抽象",
      "它们所实例化的具体类"
    ],
    "correctIndex": 2,
    "explanation": "依赖倒置原则指出高层模块不应依赖低层模块；双方都应依赖抽象。让抽象靠近策略层可使业务规则独立于基础设施。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "哪种设计变更最直接增加模块的内聚性？",
    "options": [
      "仅分组服务于同一目的的函数",
      "给它添加更多依赖",
      "把无关的辅助函数移入其中",
      "把每个字段都设为公共"
    ],
    "correctIndex": 0,
    "explanation": "内聚衡量模块元素彼此之间的关联程度。聚焦于单一目的的模块更易理解，也更不容易频繁变更。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "为什么模块间的紧耦合有害？",
    "options": [
      "它使单元测试编译变慢",
      "它迫使所有类实现接口",
      "它保证内聚很低",
      "它传播变更并使隔离测试困难"
    ],
    "correctIndex": 3,
    "explanation": "高耦合意味着模块依赖彼此的内部细节。一个模块的变更随后会波及其他模块，隔离测试也变得困难。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "abstraction"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "在面向对象设计中，抽象的主要好处是什么？",
    "options": [
      "它消除了文档的需要",
      "它把无关细节隐藏在有意义的契约之后",
      "它使类变得更大",
      "它消除了所有 bug"
    ],
    "correctIndex": 1,
    "explanation": "抽象在隐藏实现细节的同时呈现概念的简化视图。客户可以围绕能力推理，而不必纠结于具体机制。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "哪种做法最能体现封装？",
    "options": [
      "把所有字段设为公共",
      "继承每一个基类",
      "在每个方法中复制状态",
      "保持状态私有，暴露受控的方法"
    ],
    "correctIndex": 3,
    "explanation": "封装把状态与行为捆绑在一起，并限制对内部的直接访问。受控访问器可以强制不变式并减少无效状态。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "abstraction"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "深层继承层次结构的一个主要缺点是什么？",
    "options": [
      "它消除了所有代码复用",
      "它让行为依赖一长串父类实现",
      "它阻止方法重写",
      "它自动违反单一职责原则"
    ],
    "correctIndex": 1,
    "explanation": "继承复用了代码，但也使子类耦合到祖先的细节。深层链条使行为难以追溯，且父类一变就脆弱不堪。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "coupling"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "就复用而言，组合通常如何与继承相比？",
    "options": [
      "它把父类字段复制到每个子类中",
      "它要求每个对象共享一个基类",
      "它组装互相委派工作的对象",
      "它禁止使用接口"
    ],
    "correctIndex": 2,
    "explanation": "组合通过结合更简单的对象、委派工作给它们来构建复杂行为。它使协作者可替换，并避免把类绑定到固定父类。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "coupling"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "什么因素使调用点能够进行多态分派？",
    "options": [
      "类型为抽象的变量，其运行时对象提供具体实现",
      "针对每种可能类型的 switch 语句",
      "保存类名的公共字段",
      "创建全部变体的构造函数"
    ],
    "correctIndex": 0,
    "explanation": "多态让同一次调用因抽象背后的运行时类型不同而表现出不同行为。分派使调用点无需按类型分支检查。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "在 TypeScript 中，接口主要定义了什么？",
    "options": [
      "每个实现者都需要的具体字段值",
      "值必须提供的成员的结构契约",
      "方法执行的顺序",
      "固定的内存分配"
    ],
    "correctIndex": 1,
    "explanation": "TypeScript 接口描述值必须具有的形状，但不提供实现。TypeScript 使用结构类型，因此任何匹配的形状都能满足它。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "依赖注入指的是什么？",
    "options": [
      "从外部把协作者传入对象",
      "在构建时生成类",
      "把所有依赖存储在全局变量中",
      "把接口转换成类"
    ],
    "correctIndex": 0,
    "explanation": "依赖注入通过构造函数、setter 或参数把协作者提供给对象。对象不再自行构造依赖，这提高了可测试性与灵活性。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "工厂方法模式把什么委派给子类？",
    "options": [
      "所有产品状态的存储",
      "每个方法参数的校验",
      "每次调用的日志记录",
      "决定创建哪个具体产品的选择权"
    ],
    "correctIndex": 3,
    "explanation": "工厂方法定义了创建对象的接口，但让子类决定实例化哪个类。无需改变调用工厂的客户即可改变创建策略。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "哪种模式把一族可互换的算法封装在共同接口之后？",
    "options": [
      "适配器",
      "策略",
      "观察者",
      "外观"
    ],
    "correctIndex": 1,
    "explanation": "策略模式定义一族算法，并通过共享接口使它们可互换。上下文把工作委派给所选策略，而不是按类型分支。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "在观察者模式中，主题如何通知依赖者？",
    "options": [
      "调用已注册观察者上的共享通知方法",
      "继承每一个观察者",
      "把所有状态存储在每个观察者内部",
      "抛出异常"
    ],
    "correctIndex": 0,
    "explanation": "主题维护观察者列表，并在状态变更时调用共同的更新操作。这使主题与具体的观察者类解耦。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "适配器模式的主要目的是什么？",
    "options": [
      "动态地给对象添加新行为",
      "在不指定具体类的情况下创建对象",
      "把一个接口转换为客户所期待的接口",
      "在基类中定义算法骨架"
    ],
    "correctIndex": 2,
    "explanation": "适配器包装对象并暴露客户所需的接口，必要时转换调用。它让不兼容的类无需改变任意一方即可协作。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "装饰器模式如何给对象添加职责？",
    "options": [
      "为每项功能编辑类源码",
      "继承所有可能的组合",
      "把所有方法都设为静态",
      "用实现相同接口的对象包装它"
    ],
    "correctIndex": 3,
    "explanation": "装饰器包装组件并转发调用，同时在调用前后添加行为。因为它们共享组件接口，装饰器可以任意堆叠组合。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "模板方法模式中算法骨架由什么定义？",
    "options": [
      "返回产品的工厂",
      "调用可重写钩子步骤的基类方法",
      "只有一个方法的接口",
      "客户端的 switch 语句"
    ],
    "correctIndex": 1,
    "explanation": "模板方法把不变的算法结构放在基类方法中，并把可变步骤委派给子类。整体顺序固定，单个步骤各不相同。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "外观在复杂子系统中提供了什么？",
    "options": [
      "简化的统一入口点",
      "对每个子系统类的完整替代",
      "零耦合的保证",
      "动态添加方法的机制"
    ],
    "correctIndex": 0,
    "explanation": "外观提供高层接口，使子系统更易使用。客户无需依赖该子系统的内部类。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "哪种重构定义最为准确？",
    "options": [
      "同时添加功能并重构结构",
      "用新语言重写程序",
      "在不改变可观察行为的前提下重构代码",
      "删除所有注释和测试"
    ],
    "correctIndex": 2,
    "explanation": "重构在保留外部行为的同时改善内部结构。保持行为的小步变更使代码在整个过程中持续可用。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "什么是代码坏味道？",
    "options": [
      "库抛出的运行时异常",
      "强制的命名规范",
      "编译器关于语法的警告",
      "可能存在更深层设计问题的表面迹象"
    ],
    "correctIndex": 3,
    "explanation": "代码坏味道是源码中的症状，可能表明存在更深层的设计问题。它提示需要调查的地方，而不是已确定的 bug。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "anti-patterns"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "哪种性质最能体现优秀的单元测试？",
    "options": [
      "它一次性测试整个系统",
      "它依赖实时生产数据库",
      "它隔离地测试小单元且反馈快速",
      "它避免所有断言"
    ],
    "correctIndex": 2,
    "explanation": "单元测试聚焦于一小块代码，并独立于缓慢的外部资源运行。快速、隔离的测试使失败容易定位。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "为什么 TypeScript 适合应用 SOLID 原则？",
    "options": [
      "它的静态类型与接口使契约显式化",
      "它完全禁止接口",
      "它没有模块的概念",
      "它要求每个类都是抽象的"
    ],
    "correctIndex": 0,
    "explanation": "TypeScript 接口与类型别名让团队能直接在代码中表达抽象。结构类型与访问修饰符有助于强制设计边界。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "单一职责原则如何适用于同时包含数据获取、格式化与渲染的 React 组件？",
    "options": [
      "React 组件不受单一职责原则约束",
      "把一切都放进单个自定义 hook",
      "仅使用类组件",
      "把关注点拆到职责聚焦的 hooks 或子组件中"
    ],
    "correctIndex": 3,
    "explanation": "同时获取、转换与渲染的组件有多个变更原因。抽取处理数据的 hooks 与呈现子组件可使每部分保持聚焦。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "整洁架构的核心依赖规则是什么？",
    "options": [
      "所有层都导入框架层",
      "依赖从内层业务规则指向外层框架",
      "外层框架定义用例",
      "UI 层拥有领域实体"
    ],
    "correctIndex": 1,
    "explanation": "整洁架构要求源代码依赖指向内侧。业务规则对框架、数据库或 UI 细节一无所知。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "在领域驱动设计中，什么是聚合？",
    "options": [
      "覆盖所有表的数据库视图",
      "UI 组件库",
      "被视为一致性单元的一组实体",
      "构建流水线阶段"
    ],
    "correctIndex": 2,
    "explanation": "聚合把相关实体与值对象分组，由一个根来强制不变式。它定义了适用一致性规则的边界。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "依赖倒置通常如何让单元测试更容易？",
    "options": [
      "它让测试以轻量假对象替代真实协作者",
      "它消除了断言的需要",
      "它迫使测试使用生产数据库",
      "它让每个方法都成为静态"
    ],
    "correctIndex": 0,
    "explanation": "依赖抽象使测试能注入桩或模拟对象，而不是缓慢的外部系统。这使测试快速且结果确定。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dip"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "“上帝对象”反模式是什么？",
    "options": [
      "只有一个小方法的对象",
      "集中了系统大多数职责的类",
      "仅创建一次的对象",
      "组织良好的值对象"
    ],
    "correctIndex": 1,
    "explanation": "上帝对象囤积过多状态与行为，违反单一职责与内聚。它成为变更的瓶颈，也难以隔离测试。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "一个类解析 CSV、校验行并写入数据库。哪组概念最能描述这个问题？",
    "options": [
      "高耦合与里氏替换原则违反",
      "接口隔离原则与工厂方法违反",
      "低内聚与单一职责原则违反",
      "封装与装饰器违反"
    ],
    "correctIndex": 2,
    "explanation": "解析、校验与持久化是彼此独立的关注点，因此这个类内聚很低。单一职责原则要求这些变更原因由不同组件处理。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "添加新的通知渠道时，哪种机制最直接支持开闭原则？",
    "options": [
      "给渠道 switch 再加一个 case",
      "编辑通知者基类",
      "在客户中硬编码渠道名",
      "注册通知者接口的新实现"
    ],
    "correctIndex": 3,
    "explanation": "注册新实现可以在不修改现有分发代码的情况下扩展行为。多态让客户以统一方式对待所有渠道。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "polymorphism"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "接口承诺 find 在无匹配时返回 null。哪种实现破坏了里氏替换原则？",
    "options": [
      "无匹配时抛出异常的实现",
      "无匹配时返回 null 的实现",
      "返回找到的对象",
      "缓存结果的实现"
    ],
    "correctIndex": 0,
    "explanation": "不返回 null 而抛出异常，违反了 find 文档记载的后置条件。针对该接口编写的调用者可能不会处理此异常。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "interfaces"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "只读客户使用的臃肿 ReaderWriter 接口最直接的修法是什么？",
    "options": [
      "给它添加更多方法",
      "把所有方法都设为可选",
      "让它继承更大的接口",
      "把它拆为 Reader 与 Writer 接口"
    ],
    "correctIndex": 3,
    "explanation": "按角色拆分接口可使只读客户仅依赖读取。可选方法掩盖真实能力需求，而不是将其澄清。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "需要存储的 OrderService 哪个构造函数最遵循依赖倒置原则？",
    "options": [
      "constructor() { this.repo = new SqlRepo(); }",
      "constructor(repo: OrderRepository) { this.repo = repo; }",
      "constructor() { this.repo = globalRepo; }",
      "constructor() { this.sql = createSql(); }"
    ],
    "correctIndex": 1,
    "explanation": "接受 OrderRepository 抽象可让调用者提供任意存储实现。其他选项把服务绑定到具体或全局依赖。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Car 需要能在运行时更换的 Engine。哪种做法最合适？",
    "options": [
      "继承自 Engine",
      "把 Engine 方法复制到 Car 中",
      "持有一个 Engine 实例并委派给它",
      "让 Car 成为每种 engine 类型的子类"
    ],
    "correctIndex": 2,
    "explanation": "组合允许更换 engine 而不改变 Car 类。继承会在编译时固定关系，并暴露 engine 内部。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "哪种模式让定价服务可以在不编辑核心类的情况下添加新规则？",
    "options": [
      "策略",
      "模板方法",
      "适配器",
      "外观"
    ],
    "correctIndex": 0,
    "explanation": "策略模式把每条定价规则移入共享接口后的可互换实现中。新规则以新类形式添加，核心保持对修改关闭。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "观察者模式提供了什么耦合方面的好处？",
    "options": [
      "它移除了主题的所有状态",
      "观察者必须继承自主题",
      "主题仅依赖观察者抽象，而非具体观察者",
      "它把主题与观察者合并为一个类"
    ],
    "correctIndex": 2,
    "explanation": "主题仅了解最小的观察者契约并维护注册列表。无需改变主题即可添加新观察者。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "一个遗留 API 返回 getPrice()，而客户期待 price()。哪种模式弥合了差距？",
    "options": [
      "装饰器",
      "适配器",
      "观察者",
      "策略"
    ],
    "correctIndex": 1,
    "explanation": "适配器暴露 price()，内部调用 getPrice()。遗留 API 不变，而客户看到的是它们所期待的接口。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "哪种模式通过堆叠包装器来构建缓存、日志等功能？",
    "options": [
      "适配器",
      "工厂方法",
      "外观",
      "装饰器"
    ],
    "correctIndex": 3,
    "explanation": "装饰器实现与被包装组件相同的接口，委派调用的同时添加行为。堆叠包装器是一种组合形式。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "哪种模式在基类中固定步骤顺序，并让子类重写单个步骤？",
    "options": [
      "模板方法",
      "策略",
      "适配器",
      "观察者"
    ],
    "correctIndex": 0,
    "explanation": "模板方法在基类中定义算法骨架，并调用可重写的步骤方法。不变的顺序集中于一处。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "工厂方法封装了什么？",
    "options": [
      "UI 事件顺序",
      "所有日志输出",
      "实例化哪个具体产品的选择",
      "整个领域模型"
    ],
    "correctIndex": 2,
    "explanation": "工厂方法通过创建方法隐藏了创建的是哪个具体类。客户依赖产品抽象，而不是某个具体构造函数。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "encapsulation"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "哪种模式减少了客户对许多子系统类的了解？",
    "options": [
      "装饰器",
      "外观",
      "观察者",
      "工厂方法"
    ],
    "correctIndex": 1,
    "explanation": "外观在子系统前面呈现一个简化接口。客户与该抽象交互，而无需了解每个内部类。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "代码坏味道在重构中为什么有用？",
    "options": [
      "它们证明存在 bug",
      "它们取代了测试的需要",
      "它们由编译器生成",
      "它们标示出值得检查设计问题的地方"
    ],
    "correctIndex": 3,
    "explanation": "代码坏味道是迹象而非确定性结论，表明设计可能需要关注。重构把它们当作改进候选，而测试负责保护行为。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "高耦合为什么使单元测试更难写？",
    "options": [
      "测试必须设置许多协作者或真实基础设施",
      "测试不能使用断言",
      "类无法编译",
      "接口变得非法"
    ],
    "correctIndex": 0,
    "explanation": "紧耦合的代码把依赖拖入每个测试夹具。降低耦合或注入假对象可让测试聚焦于单个单元。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "coupling"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "整洁架构如何使业务规则独立于框架？",
    "options": [
      "在每个用例中导入框架",
      "把全部逻辑存储在控制器中",
      "放置抽象，使依赖指向内侧",
      "移除所有接口"
    ],
    "correctIndex": 2,
    "explanation": "依赖规则使内层对外部细节无感知。依赖倒置通过接口让用例声明自身所需，而不导入基础设施。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "为什么聚合支持内聚的领域建模？",
    "options": [
      "它把不变式分散到整个应用",
      "它在一个一致性边界内分组相关不变式",
      "它完全移除了实体",
      "它把每个类一对一映射到每张数据库表"
    ],
    "correctIndex": 1,
    "explanation": "聚合把相关实体与规则置于一个根之下。该边界使不变式更易强制，模型也更内聚。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "cohesion"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "哪项说法正确关联了反模式与代码坏味道？",
    "options": [
      "反模式是有记载的坏解法；坏味道是警告信号",
      "它们是相同的术语",
      "坏味道总会导致运行时失败",
      "反模式总是有意为之"
    ],
    "correctIndex": 0,
    "explanation": "代码坏味道是表面症状，可能暗示更深的问题。反模式是针对反复问题屡用不灵的解法。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "哪种 TypeScript 特性在编译时边界上最能表达依赖倒置原则？",
    "options": [
      "any 类型",
      "全局变量",
      "数值枚举",
      "描述依赖契约的接口"
    ],
    "correctIndex": 3,
    "explanation": "接口捕捉了高层代码与实现双方约定的契约。TypeScript 会检查注入的对象是否满足这一契约。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "哪种 React 方式最有利于优先组合而非继承？",
    "options": [
      "创建基组件的深层子类",
      "用接受 children 与 props 的小组件构建屏幕",
      "把全部状态放在一个全局模块中",
      "为每个变化复制组件"
    ],
    "correctIndex": 1,
    "explanation": "React 组件模型鼓励从通过 props 与 children 通信的小部件组装行为。这避免了脆弱的继承链。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "class Invoice {\n  calculateTotal(items) {}\n  saveToDb() {}\n  printPdf() {}\n}\n\n违反了哪个原则？什么重构可以修复它？",
    "options": [
      "LSP；在子类中重写每个方法",
      "SRP；将持久化和 PDF 渲染提取到单独的服务中",
      "OCP；为输出格式添加 switch",
      "ISP；添加一个包含全部三个方法的接口"
    ],
    "correctIndex": 1,
    "explanation": "这个类会因为定价、存储和渲染的原因而变化。把这些关注点拆分到不同的协作者中，可以让 Invoice 专注于定价。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "class Notifier {\n  send(user, channel) {\n    if (channel === \"email\") return this.email(user);\n    if (channel === \"sms\") return this.sms(user);\n  }\n}\n\n添加 push 渠道时违反了哪个原则？",
    "options": [
      "ISP；拆分用户模型",
      "LSP；让 Notifier 成为抽象类",
      "OCP；用可互换的通知策略替换分支",
      "DIP；注入一个 logger"
    ],
    "correctIndex": 2,
    "explanation": "每新增一个渠道都必须修改 send，所以这个类没有对修改封闭。带有共同接口的策略可以让新渠道以新类的形式添加。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "class ReadOnlyFile {\n  read() { return \"data\"; }\n  write(text) { throw new Error(\"read only\"); }\n}\nclass Config extends ReadOnlyFile {\n  read() { return super.read(); }\n}\n\n这段代码说明了什么？",
    "options": [
      "违反 LSP；基类承诺了 write，但 Config 无法支持它",
      "ISP；Config 应该实现更小的接口",
      "OCP；Config 在不修改的情况下扩展",
      "SRP；读取和写入是两个职责"
    ],
    "correctIndex": 0,
    "explanation": "在期望 ReadOnlyFile 的地方，Config 实例并不安全地可替换，因为 write 会抛出异常。更窄的只读抽象可以修复契约不一致的问题。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "interface Store {\n  read(key): string;\n  write(key, value): void;\n}\nclass Report implements Store {\n  read(k) { return k; }\n  write() { throw new Error(\"no\"); }\n}\n\n违反了哪个原则？",
    "options": [
      "SRP；Report 的字段太多",
      "DIP；Report 依赖了一个接口",
      "OCP；Report 无法扩展",
      "ISP；将 Store 拆分为 Reader 和 Writer 两个角色"
    ],
    "correctIndex": 3,
    "explanation": "Report 被迫实现它根本无法支持的操作。按角色拆分接口可以消除这些无关的要求。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "class Checkout {\n  constructor() {\n    this.gateway = new StripeGateway();\n  }\n}\n\n哪种重构最能体现 DIP？",
    "options": [
      "在 Checkout 中继承 StripeGateway",
      "根据网关名称添加 switch",
      "在构造函数中注入一个 PaymentGateway 接口",
      "把构造函数逻辑移到静态方法中"
    ],
    "correctIndex": 2,
    "explanation": "Checkout 目前依赖于具体的支付服务商。注入抽象可以让高层服务独立于这一低层细节。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "class Utils {\n  formatDate(d) {}\n  hashPassword(p) {}\n  calculateTax(n) {}\n  connectToDb() {}\n}\n\n这里最弱的是哪个概念？",
    "options": [
      "封装",
      "内聚",
      "多态",
      "继承"
    ],
    "correctIndex": 1,
    "explanation": "这些方法处理的是互不相关的关注点，所以这个类的内聚性很低。把它们拆到专注的工具类中会更容易定位和维护。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "class OrderService {\n  place(order) {\n    const db = new SqlDatabase();\n    db.open();\n    return db.save(order);\n  }\n}\n\n哪种改动可以降低耦合？",
    "options": [
      "注入预配置好的 repository，而不是在 place 内部创建 SqlDatabase",
      "添加更多次 db.open 调用",
      "让 place 成为静态方法",
      "把数据库代码复制到 Order 中"
    ],
    "correctIndex": 0,
    "explanation": "在 place 内部构造 SqlDatabase 会把服务绑定到某个具体实现。注入 repository 可以消除这种直接依赖，并简化测试。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "dependency-injection"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "interface PaymentGateway {\n  charge(amount: number): Receipt;\n}\nclass Checkout {\n  pay(g: PaymentGateway) { return g.charge(10); }\n}\n\n这段代码说明了什么？",
    "options": [
      "封装私有字段",
      "从基类网关继承",
      "没有好处的代码坏味道",
      "抽象：Checkout 依赖的是契约，而不是具体的服务商"
    ],
    "correctIndex": 3,
    "explanation": "这个接口用一个小契约隐藏了服务商特有的细节。Checkout 只表达自己需要什么，不需要知道收费如何实现。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "class BankAccount {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\n\n哪种重构改进了封装？",
    "options": [
      "让 balance 公开且只读",
      "让 balance 私有，并校验取款操作",
      "删除 withdraw 方法",
      "把 balance 存到全局变量中"
    ],
    "correctIndex": 1,
    "explanation": "公开的 balance 可以在没有任何检查的情况下被修改，从而变得无效。私有字段加上受控方法可以强制维护账户的约束条件。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "anti-patterns"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "class Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n\n哪句话是准确的？",
    "options": [
      "继承保证了这里替换的正确性",
      "ISP 要求把 Bird 拆成多个类",
      "LSP 被破坏，因为 Penguin 无法履行 fly",
      "重写操作违反了 OCP"
    ],
    "correctIndex": 2,
    "explanation": "期望得到 Bird 的调用方可能会调用 fly 并撞上异常。共享基类做出了所有鸟都会飞这一错误假设。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "class Car {\n  constructor(engine) { this.engine = engine; }\n  start() { return this.engine.start(); }\n}\n\n这段代码说明了什么？",
    "options": [
      "通过委派实现的组合",
      "深层继承复用",
      "上帝对象",
      "模板方法模式"
    ],
    "correctIndex": 0,
    "explanation": "Car 持有一个 engine 对象，并把 start 委派给它。这是组合，engine 可以替换而不必修改 Car。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "polymorphism"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "interface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3; } }\nclass Square implements Shape { area() { return 4; } }\nconst total = shapes.reduce((s, x) => s + x.area(), 0);\n\n这段代码说明了什么？",
    "options": [
      "Circle 违反了 ISP",
      "观察者通知循环",
      "工厂方法实现",
      "通过共享接口进行多态分派"
    ],
    "correctIndex": 3,
    "explanation": "reduce 调用把每个图形统一对待，并依赖运行时分派到正确的 area 方法。调用处不需要任何类型检查。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "interface Repository<T> {\n  find(id: string): T;\n  save(item: T): void;\n}\n\n这个接口表达了什么？",
    "options": [
      "一个具体的内存实现",
      "面向类型化持久化的结构契约",
      "所有 repository 都必须继承的基类规则",
      "数据库查询的顺序"
    ],
    "correctIndex": 1,
    "explanation": "它声明了任何 repository 都必须提供的操作，并以实体类型为参数。TypeScript 不提供实现，也不要求继承。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "class Report {\n  constructor(formatter) {\n    this.formatter = formatter;\n  }\n}\nconst report = new Report(new CsvFormatter());\n\n这里用的是哪种模式？",
    "options": [
      "工厂方法",
      "观察者注册",
      "通过构造函数进行依赖注入",
      "模板方法钩子"
    ],
    "correctIndex": 2,
    "explanation": "formatter 是在 Report 外面创建并传入的，所以 Report 不选择具体实现。构造函数注入让这个类可以用假对象测试。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "abstract class Dialog {\n  abstract createButton(): Button;\n  render() { return this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n\n这里用的是哪种模式？",
    "options": [
      "工厂方法：由子类决定创建哪个产品",
      "适配器：转换接口",
      "观察者：通知监听器",
      "装饰器：包装行为"
    ],
    "correctIndex": 0,
    "explanation": "Dialog 定义创建契约，WebDialog 选择具体按钮。新增对话框变体时，渲染过程保持不变。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "class Cart {\n  constructor(strategy) { this.strategy = strategy; }\n  total() { return this.strategy.compute(this.items); }\n}\ncart.strategy = new HolidayDiscount();\n\n这里用的是哪种模式？",
    "options": [
      "装饰器",
      "外观",
      "模板方法",
      "策略模式：在接口背后替换算法"
    ],
    "correctIndex": 3,
    "explanation": "Cart 把定价算法委派给一个可替换的策略对象。新的折扣规则可以引入，而不必修改 Cart。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "class Store {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  change(v) { this.listeners.forEach(fn => fn(v)); }\n}\n\n这里用的是哪种模式？",
    "options": [
      "适配器包装旧 API",
      "观察者模式，维护被通知的依赖列表",
      "工厂方法创建产品",
      "模板方法调用钩子"
    ],
    "correctIndex": 1,
    "explanation": "Store 保存回调并在变化时调用它们，不需要知道这些回调的具体类型。新的订阅者可以注册进来，而不必修改 Store。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "interface Target { request(): string; }\nclass Legacy {\n  specificRequest() { return \"old\"; }\n}\nclass Bridge implements Target {\n  constructor(l) { this.l = l; }\n  request() { return this.l.specificRequest(); }\n}\n\n这里用的是哪种模式？",
    "options": [
      "装饰器添加日志",
      "策略选择算法",
      "适配器转换不兼容的接口",
      "观察者通知订阅者"
    ],
    "correctIndex": 2,
    "explanation": "Bridge 暴露 request 并转发到 specificRequest，让 Legacy 能用于期望 Target 的地方。两个类都不需要重写。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "class Service {\n  run() { return \"base\"; }\n}\nclass LoggingService extends Service {\n  constructor(inner) { super(); this.inner = inner; }\n  run() { log(this.inner.run()); return this.inner.run(); }\n}\n\n这里用的是哪种模式？",
    "options": [
      "装饰器：包装组件并添加行为",
      "适配器：转换接口",
      "工厂方法",
      "观察者"
    ],
    "correctIndex": 0,
    "explanation": "LoggingService 接收另一个 Service，委派给它，同时添加日志。共享同一接口的包装器可以自由叠加。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "abstract class Report {\n  build() { this.load(); return this.format(); }\n  abstract load(): void;\n  abstract format(): string;\n}\nclass PdfReport extends Report {\n  load() {}\n  format() { return \"pdf\"; }\n}\n\n这里用的是哪种模式？",
    "options": [
      "可互换算法的策略模式",
      "带回调的观察者模式",
      "转换调用的适配器",
      "模板方法：基类方法固定步骤顺序"
    ],
    "correctIndex": 3,
    "explanation": "build 固定了先 load 再 format 的顺序，子类提供可变的步骤。算法骨架集中在一处。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "class CheckoutFacade {\n  buy(cart) {\n    const inv = new Inventory();\n    const pay = new Payment();\n    return pay.charge(inv.reserve(cart));\n  }\n}\n\n这里用的是哪种模式？",
    "options": [
      "装饰器包装单个组件",
      "外观模式简化多步骤子系统",
      "观察者监听事件",
      "工厂方法返回产品"
    ],
    "correctIndex": 1,
    "explanation": "这个外观用一个方法隐藏了库存与支付的协调。客户端不需要知道子系统内部类。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "class Price {\n  total(items) {\n    let sum = 0;\n    for (const i of items) sum += i.price;\n    return sum;\n  }\n}\n\n如果提取出一个辅助方法且行为保持完全一致，这叫什么？",
    "options": [
      "新功能",
      "反模式",
      "重构",
      "策略替换"
    ],
    "correctIndex": 2,
    "explanation": "在不改变可观察行为的前提下提取辅助方法是保持行为不变的重构。测试有助于确认外部行为没有变化。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "class Order {\n  a() { return this.x * this.y; }\n  b() { return this.x + this.y; }\n  c() { return this.z; }\n}\n\n最明显的坏味道是哪个？",
    "options": [
      "命名没有意义",
      "上帝对象",
      "臆测性通用",
      "霰弹式修改"
    ],
    "correctIndex": 0,
    "explanation": "名为 a、b、c 的方法几乎没有传达出它们的用途。描述性命名是低成本提升可读性的方法。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "class Tax {\n  constructor(rate) { this.rate = rate; }\n  apply(n) { return n * this.rate; }\n}\ntest(\"tax\", () => expect(new Tax(0.2).apply(50)).toBe(10));\n\n为什么它容易做单元测试？",
    "options": [
      "它需要真实数据库",
      "它使用全局状态",
      "它没有断言",
      "它有一个可注入的值，且没有外部 I/O"
    ],
    "correctIndex": 3,
    "explanation": "Tax 只依赖一个简单的值，没有外部副作用。这让测试快速、确定且相互隔离。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "interface Logger { log(m: string): void; }\nclass Service {\n  constructor(private logger: Logger) {}\n  run() { this.logger.log(\"ok\"); }\n}\n\n这里体现了哪种 SOLID 实践？",
    "options": [
      "通过臃肿接口体现 ISP",
      "通过接口类型的协作者体现 DIP",
      "通过抛异常的重写体现 LSP",
      "通过 switch 语句体现 OCP"
    ],
    "correctIndex": 1,
    "explanation": "Service 依赖的是 Logger 契约，而不是具体的 logger。TypeScript 让这种抽象在编译时显式且可检查。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "class UserCard extends Component {\n  render() {\n    return <Card><Avatar src={this.props.avatar} /><Name value={this.props.name} /></Card>;\n  }\n}\n\n这段代码体现了哪个原则？",
    "options": [
      "从基组件继承",
      "上帝组件",
      "由专注的展示组件组合而成",
      "模板方法"
    ],
    "correctIndex": 2,
    "explanation": "UserCard 是组装更小的组件，而不是自己实现一切。每个子组件都有一个狭窄的渲染职责。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "class CreateUser {\n  constructor(private repo: UserRepository) {}\n  execute(name) { return this.repo.save({ name }); }\n}\n\n为什么这个用例遵循整洁架构？",
    "options": [
      "它直接导入 Web 框架",
      "它依赖抽象，而不是数据库实现",
      "它渲染响应",
      "它定义 SQL 模式"
    ],
    "correctIndex": 1,
    "explanation": "这个用例声明了 UserRepository 契约，基础设施留在外层。依赖方向指向内部的业务规则。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "class Order {\n  private items: Item[] = [];\n  add(item) {\n    if (item.price <= 0) throw new Error(\"invalid\");\n    this.items.push(item);\n  }\n}\n\n这段代码说明了什么？",
    "options": [
      "没有行为的数据传输对象",
      "转换 API 的适配器",
      "添加功能的装饰器",
      "维护约束条件的聚合根"
    ],
    "correctIndex": 3,
    "explanation": "Order 守卫着自己的私有 items 集合，并拒绝无效条目。这正是聚合根的作用：保护领域约束条件。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "class Notifier {\n  constructor(private sender: Sender) {}\n  notify(m) { this.sender.send(m); }\n}\ntest(\"notifies\", () => new Notifier({ send: spy }).notify(\"hi\"));\n\n哪种设计选择使这个测试成为可能？",
    "options": [
      "全局 sender 单例",
      "通过构造函数注入小接口",
      "静态 notify 方法",
      "在 notify 内部创建具体的 EmailSender"
    ],
    "correctIndex": 1,
    "explanation": "注入的 Sender 可以被带 spy 的小型测试替身替换。没有这个切入点，测试就需要真实的邮件基础设施。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "class App {\n  user, cart, db, mail, tax, log, ui, cache, config;\n  run() { /* everything */ }\n}\n\n最贴切的反模式是哪个？",
    "options": [
      "观察者",
      "策略",
      "上帝对象",
      "外观"
    ],
    "correctIndex": 2,
    "explanation": "单个类积累了互不相关的状态与控制，这就是上帝对象。拆分职责可以降低耦合、提高内聚。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "class InvoiceService {\n  constructor() {\n    this.db = new Db();\n    this.mail = new Mailer();\n  }\n  finalize(i) { this.db.save(i); this.mail.send(i); }\n}\n\n适用哪两项改进？",
    "options": [
      "按 SRP 拆分，并通过构造函数注入协作者",
      "重写 LSP 并增加更多接口",
      "按 ISP 拆分，并使用静态字段",
      "OCP 的 switch 加全局状态"
    ],
    "correctIndex": 0,
    "explanation": "这个服务既持久化又发送通知，还自己构造这两个依赖。把协作者拆开并通过构造函数注入，可以同时解决 SRP 与 DIP。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "dependency-injection"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "class Shipper {\n  cost(o) {\n    if (o.mode === \"air\") return 10;\n    if (o.mode === \"sea\") return 2;\n  }\n}\n\n什么重构能让新增模式时不修改 Shipper？",
    "options": [
      "再添加一个 if 分支",
      "为每个订单继承 Shipper 子类",
      "让 cost 成为私有方法",
      "注入按 mode 选择的费用策略"
    ],
    "correctIndex": 3,
    "explanation": "一个接口配每种模式一个实现，就能在模式增加时保持 Shipper 不变。选择逻辑可以放在小的注册表或工厂里。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "class Base {\n  run() { return 1; }\n}\nclass Child extends Base {\n  run() { throw new Error(\"nope\"); }\n}\nfunction use(b: Base) { return b.run(); }\n\n最干净的重构是什么？",
    "options": [
      "保留抛异常来表示不支持的行为",
      "用可选能力的组合代替抛异常的重写",
      "让 Child 返回一个坏的默认值",
      "让 use 只接受 Child"
    ],
    "correctIndex": 1,
    "explanation": "抛异常会破坏任何 Base 使用者的可替换性。显式建模可选能力，可以避免假装 Child 支持 run。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "composition"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "interface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n\n最好的重构是什么？",
    "options": [
      "向 Worker 添加第三个方法",
      "让 Robot 的 eat 成为可选",
      "拆分为 Workable 和 Eatable 接口",
      "删除 work 方法"
    ],
    "correctIndex": 2,
    "explanation": "Robot 只需要工作契约，所以单独的 Workable 接口更合适。按角色拆分是 ISP 的标准纠正方式。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "class Service {\n  run() { return new MySqlRepo().all(); }\n}\n\n哪两种模式有助于反转这个依赖？",
    "options": [
      "工厂方法和传入的 repository 抽象",
      "装饰器和观察者",
      "适配器和模板方法",
      "外观和全局状态"
    ],
    "correctIndex": 0,
    "explanation": "repository 接口消除了具体依赖，工厂或注入决定使用哪个实现。Service 之后只依赖契约。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "factory-method"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "interface Stream { write(s: string): void; }\nclass Buffered implements Stream {\n  constructor(private inner: Stream) {}\n  write(s) { this.inner.write(s.toUpperCase()); }\n}\n\n这里结合了哪两个概念？",
    "options": [
      "继承和 LSP",
      "ISP 和适配器",
      "观察者和工厂方法",
      "组合和装饰器"
    ],
    "correctIndex": 3,
    "explanation": "Buffered 持有一个 Stream 并实现同一接口，这既是组合也是装饰。包装器可以任意组合。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "interface Renderer { draw(): string; }\nclass Legacy { paint() { return \"svg\"; } }\nclass LegacyRenderer implements Renderer {\n  draw() { return new Legacy().paint(); }\n}\nfunction show(r: Renderer) { return r.draw(); }\n\n这段代码说明了什么？",
    "options": [
      "show 违反了 LSP",
      "适配器让旧类可以多态地使用",
      "创建 Renderer 的工厂",
      "观察者列表"
    ],
    "correctIndex": 1,
    "explanation": "LegacyRenderer 把 paint 适配为 draw，让 show 可以把它像其它 Renderer 一样对待。这里的适配使多态分派成为可能。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "polymorphism"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "interface Listener { changed(v: number): void; }\nclass Source {\n  private ls: Listener[] = [];\n  add(l: Listener) { this.ls.push(l); }\n  emit(v: number) { this.ls.forEach(l => l.changed(v)); }\n}\n\n这个接口提供了什么？",
    "options": [
      "具体的监听器实现",
      "事件工厂",
      "让 Source 与监听器类解耦的契约",
      "模板算法骨架"
    ],
    "correctIndex": 2,
    "explanation": "Source 只依赖 Listener 契约，而不是具体订阅者。这正是观察者模式核心的解耦机制。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "interfaces"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "abstract class Parser {\n  parse(text) {\n    const clean = this.clean(text);\n    return this.convert(clean);\n  }\n  abstract clean(t): string;\n  abstract convert(t): string;\n}\n\n这里用的是哪种模式？",
    "options": [
      "模板方法，步骤由子类提供",
      "可替换上下文的策略模式",
      "转换两个 API 的适配器",
      "发出更新的观察者"
    ],
    "correctIndex": 0,
    "explanation": "parse 固定了先 clean 再 convert 的顺序，子类实现每一步。这是经典的模板方法结构。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "interface Sort { run(a: number[]): number[]; }\nclass Sorter {\n  constructor(private s: Sort) {}\n  sort(a) { return this.s.run(a); }\n}\nconst s = new Sorter(makeSort(\"quick\"));\n\n这里出现了哪两个概念？",
    "options": [
      "观察者加主题",
      "装饰器加继承",
      "外观加全局变量",
      "策略模式加选择实现的工厂"
    ],
    "correctIndex": 3,
    "explanation": "Sorter 委派给可替换的 Sort 策略，而 makeSort 选择具体算法。两者结合让排序行为易于扩展。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "factory-method"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "class Cache {\n  #store = new Map();\n  get(k, inner) {\n    if (!this.#store.has(k)) this.#store.set(k, inner.get(k));\n    return this.#store.get(k);\n  }\n}\n\n这里出现了哪两个概念？",
    "options": [
      "继承和 LSP",
      "封装缓存状态和装饰器包装取数器",
      "ISP 和适配器",
      "观察者和外观"
    ],
    "correctIndex": 1,
    "explanation": "私有字段隐藏了缓存内部细节，这个类包装了一个 Fetcher 并保留其接口。封装与装饰在这里都可见。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "decorator"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "class Profile {\n  updateName(n) {}\n  renderAvatar() {}\n  syncToCrm() {}\n  sendPush() {}\n}\n\n哪种重构能提高内聚？",
    "options": [
      "向 Profile 添加更多方法",
      "让每个方法都是静态的",
      "把渲染、CRM 同步和消息推送分组到专注的协作者中",
      "继承一个基类 Profile"
    ],
    "correctIndex": 2,
    "explanation": "这个类混杂了身份、UI、集成和消息等关注点。拆分这些角色后，每个模块都有单一连贯的目的。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "class Button {\n  onClick: (() => void)[] = [];\n  on(fn) { this.onClick.push(fn); }\n  click() { this.onClick.forEach(fn => fn()); }\n}\n\n为什么这能降低耦合？",
    "options": [
      "Button 只知道回调契约，不知道具体处理者",
      "Button 导入每个监听器类",
      "监听器继承自 Button",
      "所有状态都是全局的"
    ],
    "correctIndex": 0,
    "explanation": "Button 发布事件时不需要知道谁来处理。新处理者自行注册，所以主题不需要修改。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "class Api {\n  get(path) { return this.client.request(\"GET\", path); }\n  post(path, body) { return this.client.request(\"POST\", path, body); }\n}\n\nApi 在这里扮演什么角色？",
    "options": [
      "添加缓存的装饰器",
      "观察者列表",
      "构建客户端的工厂",
      "隐藏底层请求机制的外观"
    ],
    "correctIndex": 3,
    "explanation": "Api 在通用 client 之上提供了小巧、面向用途的表面。这是一个外观：对常用操作的简化抽象。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "class Calc {\n  getDiscount(c) {\n    if (c.count > 10) return 0.1;\n    if (c.vip) return 0.2;\n    return 0;\n  }\n  sendEmail(c) {}\n}\n\n哪个坏味道和重构相匹配？",
    "options": [
      "长方法；内联条件分支",
      "发散式变化；拆分折扣与邮件职责",
      "原始类型痴迷；添加更多参数",
      "臆测性通用；添加工厂"
    ],
    "correctIndex": 1,
    "explanation": "折扣规则与邮件投递因不同原因而变化。把它们拆到专注类中是提高内聚的重构。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "class Settings {\n  parseConfig() {}\n  connectDb() {}\n  renderMenu() {}\n  sendAnalytics() {}\n}\n\n最接近的反模式是哪个？",
    "options": [
      "观察者",
      "工厂方法",
      "上帝对象",
      "策略"
    ],
    "correctIndex": 2,
    "explanation": "Settings 在一个名称下汇集了互不相关的职责，像一个上帝对象。拆分它们符合 SRP 并提高内聚。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "class Auth {\n  login(u) {\n    const api = new RemoteApi();\n    return api.verify(u);\n  }\n}\n\n为什么它难以做单元测试？",
    "options": [
      "它在内部构造 RemoteApi，没有留出使用假对象的切入点",
      "它没有返回值",
      "它使用接口",
      "它太短了"
    ],
    "correctIndex": 0,
    "explanation": "直接构造迫使测试去调用真实的远程服务。注入抽象能提供一个确定性假对象的切入点。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "interface Payment {\n  capturing(): boolean;\n  amount(): number;\n}\nclass Order {\n  pay(p: Payment) { if (!p.capturing()) throw new Error(\"unpaid\"); }\n}\n\n这段代码建模了什么？",
    "options": [
      "数据库模式迁移",
      "观察者通知",
      "UI 渲染关注点",
      "通过小接口表达的领域规则"
    ],
    "correctIndex": 3,
    "explanation": "Order 使用窄的 Payment 契约强制执行领域规则。这个接口让领域模型独立于支付服务商。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "interfaces"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "class SendWelcome {\n  constructor(private mailer: Mailer) {}\n  execute(email) { this.mailer.send(email); }\n}\n\n这体现了哪一层职责？",
    "options": [
      "渲染响应的 UI",
      "依赖抽象而非邮件库的用例",
      "格式化 SQL 的数据库驱动",
      "引导应用的框架"
    ],
    "correctIndex": 1,
    "explanation": "这个用例声明了由外层提供的 Mailer 契约。依赖反转让业务规则远离框架细节。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "class List extends Component {\n  render() {\n    return <ul>{this.props.items.map((x, i) =>\n      <li key={i}>{this.props.renderItem(x)}</li>)}</ul>;\n  }\n}\n\nrenderItem 体现了哪种 SOLID 思想？",
    "options": [
      "通过继承体现 LSP",
      "通过臃肿的 props 类型体现 ISP",
      "通过注入变化而非修改 List 体现 OCP",
      "List 违反了 SRP"
    ],
    "correctIndex": 2,
    "explanation": "传入 renderItem 让调用方无需修改 List 就能改变条目的呈现方式。这种注入的变化点是 React 中 OCP 式的扩展点。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "ocp"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "单一职责原则所说的唯一变更原因是什么？",
    "options": [
      "一个类必须恰好只有一个方法",
      "一个参与者或干系人驱动这个类的变化",
      "一个类只能被一个客户端使用",
      "一个类绝不能被继承"
    ],
    "correctIndex": 1,
    "explanation": "SRP 说一个类应该只有一个变更原因，实践中就是只有一个参与者或关注点。为不同参与者服务的方法组应该拆开。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "哪种扩展策略能让模块对修改封闭？",
    "options": [
      "在 switch 语句中再添加一个 case",
      "为每种新类型编辑中央工厂",
      "注册已有接口的新实现",
      "修改基类构造函数"
    ],
    "correctIndex": 2,
    "explanation": "OCP 期望新行为以实现已有抽象的新代码形式添加。已有客户端和模块保持不变，保住了已测试的行为。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "polymorphism"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "子类缩小了重写方法可接受的输入范围，哪条原则面临风险？",
    "options": [
      "DIP，因为注入了具体类",
      "ISP，因为接口太大",
      "OCP，因为这个类无法扩展",
      "LSP，因为期望基类契约的调用方可能会失败"
    ],
    "correctIndex": 3,
    "explanation": "LSP 要求子类遵守基类前置条件。加强前置条件意味着替换为子类型时，合法的基类参数可能出问题。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "如何解决客户端被迫依赖自己不调用的方法的问题？",
    "options": [
      "把大接口拆为面向角色的小接口",
      "为每个方法添加默认实现",
      "让所有方法都静态化",
      "把接口并入基类"
    ],
    "correctIndex": 0,
    "explanation": "ISP 主张按客户端角色定制的许多小接口。客户端之后只依赖自己真正使用的操作。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "在分层设计中，高层业务服务应该依赖什么？",
    "options": [
      "SQL repository 实现",
      "调用它的 HTTP 控制器",
      "定义在业务层附近的抽象",
      "框架配置文件"
    ],
    "correctIndex": 2,
    "explanation": "DIP 反转了习惯的依赖方向，让高层与低层模块都依赖抽象。在内层拥有抽象可让策略独立于基础设施。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "clean-architecture"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "哪个现象表明一个模块内聚性高？",
    "options": [
      "它的成员都为一个定义明确的任务出力",
      "它导入了许多外部包",
      "它包含十多个方法",
      "它被多个无关功能使用"
    ],
    "correctIndex": 0,
    "explanation": "内聚描述模块成员彼此之间的相关程度。专注的模块更容易命名、理解和修改。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "哪种改动最能降低两个模块之间的耦合？",
    "options": [
      "共享一个可变的全局对象",
      "让一个模块调用另一个模块的内部方法",
      "让两个模块都读取同一个具体配置类",
      "在它们之间传递窄接口"
    ],
    "correctIndex": 3,
    "explanation": "耦合衡量模块在多大程度上依赖彼此的内部。窄接口限制了一模块的变化能影响到另一模块的表面范围。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "interfaces"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "好的抽象主要提供什么？",
    "options": [
      "每个实现细节的完整副本",
      "隐藏无关细节的简化模型",
      "保证没有任何子类会变化",
      "自动消除耦合"
    ],
    "correctIndex": 1,
    "explanation": "抽象通过暴露本质特征、隐藏偶然实现来降低复杂度。它让客户端在稳定、有意义的层次上推理。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "encapsulation"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "封装的主要目的是什么？",
    "options": [
      "尽可能增加公开字段数量",
      "保证一个类可被子类化",
      "保护内部状态并暴露受控访问",
      "消除对接口的需要"
    ],
    "correctIndex": 2,
    "explanation": "封装把数据与其操纵行为捆绑起来，并限制外部直接访问。这样约束条件可以在一处强制维护。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "abstraction"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "关于继承，哪句话是准确的？",
    "options": [
      "它让子类复用并特化基类的行为",
      "它无需任何设计谨慎即可保证可替换性",
      "相比组合，它总能降低耦合",
      "它只能与抽象类一起使用"
    ],
    "correctIndex": 0,
    "explanation": "继承通过父子关系和动态分派实现代码复用。可替换性仍需要遵守 LSP，而且继承还可能增加耦合。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "为什么组合常常比深层继承层次更受青睐？",
    "options": [
      "它消除了对接口的一切需要",
      "它由协作对象构建行为，并保持层次浅",
      "它让类更大但更快",
      "它禁止多态"
    ],
    "correctIndex": 1,
    "explanation": "组合在运行时组装小而专注的对象来获得行为，避免了深层继承链的僵硬与耦合。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "coupling"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "是什么让同一调用点能根据接收者触发不同行为？",
    "options": [
      "字段的封装",
      "编译时常量折叠",
      "仅靠接口隔离",
      "通过重写方法进行动态分派"
    ],
    "correctIndex": 3,
    "explanation": "多态让不同类型的对象以合乎类型的方式响应同一消息。动态分派在运行时选择重写的实现。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "inheritance"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "在静态类型语言中，接口定义了什么？",
    "options": [
      "类的私有字段布局",
      "每个方法使用的具体算法",
      "实现者必须提供的操作契约",
      "方法执行的顺序"
    ],
    "correctIndex": 2,
    "explanation": "接口声明能力而不涉及实现细节。它支持多态，并把调用方与具体类解耦。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "什么是构造函数注入？",
    "options": [
      "在对象创建时把协作者传入对象",
      "在每次方法调用内部创建协作者",
      "把依赖存入全局单例",
      "从基类继承依赖"
    ],
    "correctIndex": 0,
    "explanation": "构造函数注入在对象构造时提供协作者，让依赖显式化。它支持 DIP，并简化用假对象测试。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "工厂方法模式主要解决什么问题？",
    "options": [
      "它消除了程序中的所有条件分支",
      "它让子类决定创建哪个具体产品",
      "它保证线程安全",
      "它用抽象类取代所有接口"
    ],
    "correctIndex": 1,
    "explanation": "工厂方法把对象创建移到可重写的方法中，让子类选择具体类型。客户端依赖的是产品抽象，而不是具体构造函数。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "在策略模式中，变化的算法位于何处？",
    "options": [
      "上下文里一个长条件语句中",
      "全局常量表中",
      "只在基类构造函数中",
      "共同接口背后一个可互换的类中"
    ],
    "correctIndex": 3,
    "explanation": "策略把一组算法封装在共同接口后，让上下文委派给其中之一。新算法可以添加而不必修改上下文。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "观察者模式建立了什么关系？",
    "options": [
      "一对一的继承关系",
      "严格的分层依赖",
      "一个主题向许多依赖它的观察者通知状态变化",
      "仅编译期的类型别名"
    ],
    "correctIndex": 2,
    "explanation": "观察者模式定义一对多依赖，主题变化时自动通知观察者。它支持主题与其依赖者之间的松耦合。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "适配器模式最适用于何时？",
    "options": [
      "已有类具备所需行为但接口不兼容时",
      "向每个子类添加新方法时",
      "把两个类合并为一个时",
      "消除全部多态时"
    ],
    "correctIndex": 0,
    "explanation": "适配器包装一个类，使其接口与客户端期望相符。被适配的类无需修改。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "装饰器模式如何为对象添加行为？",
    "options": [
      "为每个新功能编辑对象类",
      "用另一个转发并增强调用的对象包装它",
      "复制其源文件",
      "让它所有方法都静态化"
    ],
    "correctIndex": 1,
    "explanation": "装饰器实现被包装对象相同的接口，并在委派前后添加行为。它们允许灵活组合，不会导致子类爆炸。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "模板方法模式的标志性特征是什么？",
    "options": [
      "它要求每一步都被重写",
      "它只能用泛型接口",
      "它把设计中的一切继承都移除",
      "基类方法定义算法骨架，钩子调用子类步骤"
    ],
    "correctIndex": 3,
    "explanation": "模板方法在基类中固定算法结构，子类提供具体步骤。整体顺序保持稳定可控。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "外观相对于复杂子系统的主要好处是什么？",
    "options": [
      "它免除了一切测试的需要",
      "它让客户端直接访问每个内部类",
      "它提供隐藏子系统复杂度的简单统一入口",
      "它总是完全替换子系统"
    ],
    "correctIndex": 2,
    "explanation": "外观提供高层次接口，让子系统更容易使用。客户端依赖的是外观，而不是许多相互作用的组件。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "哪项定义最能概括重构？",
    "options": [
      "在不改变可观察行为的前提下改变内部结构",
      "添加面向用户的新功能",
      "修复生产缺陷",
      "用另一种语言重写项目"
    ],
    "correctIndex": 0,
    "explanation": "重构改进代码内部设计，同时保留外部行为。测试有助于确认行为保持不变。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "unit-testing"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "什么是代码坏味道？",
    "options": [
      "阻碍构建的编译错误",
      "可能表明更深设计问题的表面症状",
      "强制的命名规范",
      "一种单元测试"
    ],
    "correctIndex": 1,
    "explanation": "代码坏味道是提示问题的反复出现的结构，如长方法或霰弹式修改。它标记值得重构的位置，而不是确定的缺陷。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "哪种特性最能表征好的单元测试？",
    "options": [
      "它总是使用真实数据库",
      "它一次性运行整个应用",
      "它依赖当前日期和时间",
      "它隔离测试一个小单元，运行快速且确定"
    ],
    "correctIndex": 3,
    "explanation": "单元测试以其协作者通过假对象控制的方式针对单个单元。快速确定的测试在变化破坏行为时给出精确反馈。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "TypeScript 的哪种特性有助于让无效状态无法表示？",
    "options": [
      "对灵活载荷使用 any",
      "把每个属性都标记为可选",
      "带字面量类型标签的可判别联合",
      "禁用严格空检查"
    ],
    "correctIndex": 2,
    "explanation": "可判别联合让编译器用字面量标签把值收窄到某个变体。这比松散的可选字段更精确地建模领域状态。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "在 React 中，哪种做法最能体现组件的 SRP？",
    "options": [
      "给组件一个清晰的渲染职责，并把副作用提取到 hooks 中",
      "在一个大组件中取数、格式化并渲染",
      "到处共享一个巨大的 props 对象",
      "把所有状态都放进一个 context"
    ],
    "correctIndex": 0,
    "explanation": "专注的组件只有一个变更原因，通常是某块 UI 如何呈现。把数据访问移到 hooks 或服务中可让渲染关注点分离。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "哪条依赖规则是整洁架构的核心？",
    "options": [
      "外层定义内层必须实现的接口",
      "依赖指向内部，使内层对外部层级一无所知",
      "每一层都直接导入框架",
      "数据库层决定领域模型"
    ],
    "correctIndex": 1,
    "explanation": "整洁架构要求源码依赖指向内部的策略。内层独立于框架、UI 和存储细节。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "在领域驱动设计中，什么是值对象？",
    "options": [
      "有唯一标识且生命周期长的对象",
      "存储领域事件的数据库表",
      "处理 HTTP 请求的服务",
      "仅以属性值来标识的不可变概念"
    ],
    "correctIndex": 3,
    "explanation": "值对象没有概念标识；属性相等的两个实例可以互换。不可变性有助于保持其约束条件。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "为什么遵循 SOLID 通常能改善可测试性？",
    "options": [
      "它保证类完全没有依赖",
      "它免除了断言的需要",
      "小的内聚单元加上注入的抽象可以隔离，并用假对象替换",
      "它让测试只在生产环境运行"
    ],
    "correctIndex": 2,
    "explanation": "SOLID 设计让职责保持小巧、依赖在接口后显式化。测试因此可以用轻量假对象替代真实基础设施。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "unit-testing"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "哪个是反模式而非设计模式的例子？",
    "options": [
      "把全部应用逻辑集中在一起的上帝类",
      "共同接口后的一组策略",
      "简化子系统的外观",
      "转换接口的适配器"
    ],
    "correctIndex": 0,
    "explanation": "反模式是对反复出现的问题常见但无效的应对。上帝类集中无关职责，难以维护。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "某类解析配置、记录错误并发送邮件警报，哪种改动最能体现 SRP？",
    "options": [
      "向同一个类添加更多方法",
      "把日志与警报提取到单独协作者中",
      "让三个方法都公开且静态",
      "继承一个 Logger 基类"
    ],
    "correctIndex": 1,
    "explanation": "配置解析、日志记录和警报代表不同的变更原因。拆分它们后每个类都只有一个专注点。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "哪种设计允许添加新折扣规则而不触碰定价服务？",
    "options": [
      "服务内部按折扣代码 switch",
      "一长串 if-else 特例",
      "每种促销写死一个常量",
      "实现同一接口的一组折扣策略"
    ],
    "correctIndex": 3,
    "explanation": "有了策略集合，新增规则就是新增一个类，而不是编辑已有代码。定价服务保持对修改封闭。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Rectangle 的子类 Square 重写 setWidth 时同时改变高度，这令人担忧什么？",
    "options": [
      "LSP 违规，因为继承的行为期望不再成立",
      "ISP 违规，因为接口太大",
      "DIP 违规，因为使用了具体类型",
      "OCP 违规，因为 Square 无法扩展"
    ],
    "correctIndex": 0,
    "explanation": "按 Rectangle 设置宽度的客户端期望高度不变。改变这一后置条件即使方法签名一致也破坏了可替换性。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Printer 接口包含打印、扫描和传真，而只打印的简单打印机客户端只需要打印，正确的 ISP 修复是什么？",
    "options": [
      "要求所有客户端都实现传真",
      "为扫描和传真添加空实现",
      "拆分接口，让只打印的客户端依赖小接口",
      "把接口变成类"
    ],
    "correctIndex": 2,
    "explanation": "ISP 推荐面向角色的接口，让客户端不依赖无关操作。对该客户端来说只可打印的角色就够了。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "DIP 中的依赖反转是什么？",
    "options": [
      "低层模块不再使用接口",
      "高层和低层模块都依赖抽象",
      "高层模块直接导入具体低层类",
      "系统中所有依赖都被移除"
    ],
    "correctIndex": 1,
    "explanation": "DIP 反转了高层策略依赖低层细节的自然方向。两个层级都转而依赖抽象，常常由高层拥有。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "哪种组合通常表明模块设计健康？",
    "options": [
      "高耦合低内聚",
      "高耦合高内聚",
      "低耦合低内聚",
      "低耦合高内聚"
    ],
    "correctIndex": 3,
    "explanation": "模块应该聚集相关行为，同时尽量少了解其它模块。低耦合加高内聚能把变化局部化。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "关于工厂方法与策略的区别，哪项正确？",
    "options": [
      "工厂方法关乎创建哪个对象；策略关乎运行哪个算法",
      "工厂方法只关乎算法；策略只关乎构造函数",
      "两种模式都要求继承且不能使用接口",
      "它们是名称不同但相同的模式"
    ],
    "correctIndex": 0,
    "explanation": "工厂方法通过把产品选择委派给子类来处理对象创建。策略通过把算法委派给可互换对象来处理行为选择。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "strategy"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "观察者模式的常见缺点是什么？",
    "options": [
      "它总是防止内存泄漏",
      "它让主题无法测试",
      "必须谨慎管理观察者，以免泄漏并出现意外更新顺序",
      "它要求所有观察者都继承自主题"
    ],
    "correctIndex": 2,
    "explanation": "未取消订阅的观察者可能让对象一直存活并收到过期通知。通知顺序往往是隐含的，不应依赖。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "哪句话区分了适配器与装饰器？",
    "options": [
      "适配器改变行为；装饰器改变接口",
      "适配器改变接口；装饰器保持接口并添加行为",
      "两者总会为被包装类创建新子类",
      "两者都无法与其它模式组合"
    ],
    "correctIndex": 1,
    "explanation": "适配器把不兼容接口转换成客户端期望的接口。装饰器保留接口，并在调用上叠加额外职责。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "decorator"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "钩子方法在模板方法中起什么作用？",
    "options": [
      "它们在每个子类中替换整个算法",
      "它们阻止子类重写任何内容",
      "它们把算法状态存入数据库",
      "它们让子类可选择地扩展步骤而不改变算法骨架"
    ],
    "correctIndex": 3,
    "explanation": "钩子提供默认的无操作行为供子类重写。模板方法保持对整体顺序的控制。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "polymorphism"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "哪种场景最能说明需要引入外观？",
    "options": [
      "客户端必须为完成共同任务协调许多子系统对象",
      "单个类只有一个公开方法",
      "模块之间没有任何依赖",
      "子系统已经只有一个简单入口"
    ],
    "correctIndex": 0,
    "explanation": "当调用方反复编排同一复杂子系统调用序列时，外观很有用。它为这组序列提供简单稳定的 API。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "哪种做法最能在重构时保护行为？",
    "options": [
      "在没有任何自动检查的情况下重构",
      "在同一次提交中同时改结构与行为",
      "在每个小步骤前后运行可靠的测试套件",
      "删除意外失败的测试"
    ],
    "correctIndex": 2,
    "explanation": "重构应该是增量的，并由测试验证。测试能区分行为变化与有意的结构改进。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "unit-testing"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "某方法从另一个对象取的数据比从自身多，这描述了哪种代码坏味道？",
    "options": [
      "霰弹式修改",
      "特性依恋",
      "重复代码",
      "死代码"
    ],
    "correctIndex": 1,
    "explanation": "特性依恋表明方法应该更靠近它使用的数据。把方法移到那个类通常能提高内聚。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "桩（stub）这类测试替身的用途是什么？",
    "options": [
      "替换被测单元",
      "让测试依赖真实网络服务",
      "增加所需断言数量",
      "用受控行为替换协作者以实现隔离"
    ],
    "correctIndex": 3,
    "explanation": "桩为依赖提供可预测的响应，让被测单元可单独测试。测试替身有助于让单元测试快速且确定。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "DDD 中的限界上下文是什么？",
    "options": [
      "领域模型在其中适用的显式边界",
      "所有团队共享的固定数据库模式",
      "聚合数量的上限",
      "仅服务器之间的网络边界"
    ],
    "correctIndex": 0,
    "explanation": "限界上下文定义某通用语言与模型有效的范围。不同上下文对近似术语可以使用不同模型。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "clean-architecture"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "整洁架构中哪一层通常包含企业业务规则？",
    "options": [
      "Web 框架层",
      "数据库驱动层",
      "最内层的实体层",
      "用户界面层"
    ],
    "correctIndex": 2,
    "explanation": "企业规则位于架构中心的实体中。用例、接口和框架等外层向内依赖它们。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "ddd"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "在 React 中，哪种做法最能为通知类型列表支持 OCP？",
    "options": [
      "为每种类型在渲染器中新增 if 分支",
      "按通知类型注册新的渲染器组件",
      "把所有渲染逻辑塞进父组件的 useEffect",
      "每次新增时改变通知数据形状"
    ],
    "correctIndex": 1,
    "explanation": "渲染器组件注册表让新通知类型可以在不编辑已有渲染代码的情况下添加。分发器保持对修改封闭。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "ocp"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "哪种 TypeScript 做法最能支持 DIP？",
    "options": [
      "把具体类直接导入领域服务",
      "把所有协作者都声明为 any",
      "在每个方法内部构造依赖",
      "在领域层定义接口，并从组合根注入实现"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript 接口描述领域代码依赖的契约。具体实现在组合根选择，让领域独立于基础设施。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "上帝对象反模式典型造成哪种可测试性问题？",
    "options": [
      "一个测试必须为单个单元设置许多无关行为",
      "测试小到无法编译",
      "没有任何公开方法可调用",
      "代码完全没有依赖"
    ],
    "correctIndex": 0,
    "explanation": "上帝对象混杂许多关注点，所以即使狭窄的测试也会带入无关的设置。拆分职责能产生更小、夹具更简单的单元。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "anti-patterns"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "哪种重构能解决霰弹式修改反模式？",
    "options": [
      "添加更多全局变量",
      "在更多文件中复制改动",
      "把相关行为凝聚地分组，让一次变化只触及一个模块",
      "移除所有抽象"
    ],
    "correctIndex": 2,
    "explanation": "霰弹式修改意味着一次概念变化要在许多类中编辑。更好的内聚与封装能把变化定位在一处。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "refactoring"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "class Report {\n  build(data) { /* format rows */ }\n  email(address) { /* send SMTP */ }\n  archive() { /* write to storage */ }\n}\n\n违反了哪个原则？什么重构可以修复它？",
    "options": [
      "LSP；让方法变抽象",
      "SRP；将发邮件与归档提取到单独服务中",
      "OCP；为输出模式添加 switch",
      "ISP；添加一个包含全部三个方法的接口"
    ],
    "correctIndex": 1,
    "explanation": "Report 会因为格式化、投递和存储的原因而变化。把后两者提取到协作者中，可以让 Report 专注于构建报告本身。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "class Shipping {\n  cost(order) {\n    if (order.type === \"air\") return 10;\n    if (order.type === \"sea\") return 4;\n  }\n}\n\n引入第三种运输类型时会出什么问题？",
    "options": [
      "ISP，因为 Shipping 太大了",
      "LSP，因为子类无法重写 cost",
      "DIP，因为使用了具体订单",
      "OCP，因为每新增一种类型都要编辑 cost"
    ],
    "correctIndex": 3,
    "explanation": "每新增一种运输类型都必须打开这个方法。用可互换的费率策略替换分支，可以让 Shipping 对修改封闭。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "code-smells"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "class Collection {\n  add(x) { this.items.push(x); }\n}\nclass FixedCollection extends Collection {\n  add(x) { throw new Error(\"frozen\"); }\n}\n\n这段代码说明了什么？",
    "options": [
      "违反 LSP；Collection 的客户端无法安全使用 FixedCollection",
      "ISP；FixedCollection 需要更小的接口",
      "OCP；FixedCollection 在不修改的情况下扩展",
      "SRP；add 有两个职责"
    ],
    "correctIndex": 0,
    "explanation": "子类改变了 add 的预期后置条件，所以它不可替换。只读抽象能诚实地表达这一限制。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "interface Worker {\n  work(): void;\n  eat(): void;\n  sleep(): void;\n}\nclass Robot implements Worker { work() {} eat() {} sleep() {} }\n\n违反了哪个原则？",
    "options": [
      "SRP；Robot 的状态太多",
      "DIP；Robot 依赖一个接口",
      "ISP；把 Worker 拆分为 Workable 与 Living 角色",
      "OCP；Robot 无法扩展"
    ],
    "correctIndex": 2,
    "explanation": "Robot 被迫实现自己无法有意义支持的生物操作。分开的角色接口消除了无关要求。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "class Orders {\n  constructor() {\n    this.db = new PostgresDb();\n  }\n}\n\n哪种重构最能体现 DIP？",
    "options": [
      "在 Orders 内部继承 PostgresDb",
      "通过构造函数注入 OrderRepository 接口",
      "把字段替换为全局单例",
      "按数据库名称添加 switch"
    ],
    "correctIndex": 1,
    "explanation": "Orders 目前创建了一个具体的低层依赖。注入抽象可以让高层服务独立于数据库选择。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "class Helper {\n  parseCsv(text) {}\n  rotateImage(img) {}\n  hashPassword(pwd) {}\n  connectToDb() {}\n}\n\n最明显的设计问题是哪个？",
    "options": [
      "多态性低",
      "耦合高",
      "继承深",
      "内聚性低"
    ],
    "correctIndex": 3,
    "explanation": "这些方法服务于互不相关的领域，所以这个类没有单一连贯的目的。按关注点划分它们会让每个类更容易命名与维护。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "code-smells"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "class Cart {\n  total() { return this.db.query(\"SELECT price FROM items\") * 1.2; }\n}\n\n哪种重构最能降低耦合？",
    "options": [
      "把定价移到 PriceProvider 接口之后并注入它",
      "在 total 中添加更多 SQL 语句",
      "让 db 成为公开静态字段",
      "在每个方法中复制查询"
    ],
    "correctIndex": 0,
    "explanation": "Cart 同时绑定到数据库模式和税费规则。把两者都藏到注入的抽象之后，可以让 Cart 独立于存储细节。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "dip"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "interface Notifier {\n  send(message: string): void;\n}\nclass EmailNotifier implements Notifier { send(m) {} }\n\n这个接口提供了什么？",
    "options": [
      "具体的 SMTP 实现",
      "保证消息送达",
      "隐藏投递细节的简化契约",
      "共享的可变消息缓冲区"
    ],
    "correctIndex": 2,
    "explanation": "这个接口只暴露调用方需要的能力。实现可以变化而不影响按契约编写的代码。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "class Wallet {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\nlet w = new Wallet();\nw.balance = -100;\n\n破坏了哪个原则？",
    "options": [
      "LSP，因为 Wallet 不可替换",
      "封装；公开状态让调用方能破坏约束条件",
      "OCP，因为 withdraw 无法扩展",
      "ISP，因为接口太小"
    ],
    "correctIndex": 1,
    "explanation": "直接访问 balance 允许了无效的负值。让字段私有并让所有变化都走方法，可以保护约束条件。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "code-smells"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "class Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n\n这说明了哪种问题？",
    "options": [
      "ISP；Penguin 需要更小的接口",
      "OCP；Bird 无法扩展",
      "DIP；没有注入抽象",
      "在飞翔不是共同基类行为时使用了继承"
    ],
    "correctIndex": 3,
    "explanation": "不是所有鸟都会飞，所以把 fly 放进基类会造出糟糕的契约。用组合或单独的 Flying 接口建模这种能力更合适。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "class Engine { start() {} }\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n\n这段代码说明了什么？",
    "options": [
      "组合；Car 把启动行为委派给注入的 Engine",
      "职责过多的上帝对象",
      "Car 违反 LSP",
      "工厂方法实现"
    ],
    "correctIndex": 0,
    "explanation": "Car 通过持有协作者而非继承 Engine 来获得引擎行为。关系保持灵活且显式。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "dependency-injection"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "interface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3.14; } }\nclass Square implements Shape { area() { return 4; } }\nconst s: Shape = new Circle();\ns.area();\n\n这里说明了什么？",
    "options": [
      "Shape 与 Circle 之间的字段继承",
      "只封装私有状态",
      "多态；调用被分派到 Circle 实现",
      "隐藏 Shape 子系统的外观"
    ],
    "correctIndex": 2,
    "explanation": "Shape 类型的变量可以持有任何实现，运行时的接收者决定运行哪个 area 方法。这就是多态分派。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "interface Cache {\n  get(k: string): string;\n  set(k: string, v: string): void;\n  clear(): void;\n}\n\n这个接口定义了什么？",
    "options": [
      "缓存的确切内部数据结构",
      "没有实现细节的缓存操作契约",
      "具体的淘汰算法",
      "缓存方法必须执行的顺序"
    ],
    "correctIndex": 1,
    "explanation": "这个接口只声明能力和类型。任何类都能用不同的存储或淘汰策略来实现它。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "class Service {\n  constructor(clock) { this.clock = clock; }\n  isExpired(t) { return this.clock.now() > t; }\n}\nconst s = new Service(new Clock());\n\n注入时钟的用途是什么？",
    "options": [
      "让 Service 继承时间行为",
      "强制 Service 只用真实系统时钟",
      "消除对方法参数的需要",
      "在测试中控制时间，并与具体时钟解耦"
    ],
    "correctIndex": 3,
    "explanation": "传入一个时钟协作者让时间来源显式且可替换。测试可以注入固定时钟以获得确定结果。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "unit-testing"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "abstract class Dialog {\n  abstract createButton(): Button;\n  render() { this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n\n这里用的是哪种模式？",
    "options": [
      "工厂方法；子类选择要创建的产品",
      "策略；运行时注入算法",
      "适配器；转换接口",
      "外观；隐藏许多对象"
    ],
    "correctIndex": 0,
    "explanation": "Dialog 定义创建钩子，WebDialog 提供具体按钮。这样 render 可以使用任何按钮产品而无需知道其类。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "template-method"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "interface Sort { run(items) {} }\nclass QuickSort implements Sort { run(items) {} }\nclass MergeSort implements Sort { run(items) {} }\nclass Table {\n  constructor(sort) { this.sort = sort; }\n}\n\n这里是哪种模式？",
    "options": [
      "观察者，因为 Table 监视变化",
      "装饰器，因为排序包装条目",
      "策略；同一接口后可互换的算法",
      "适配器，因为 Sort 转换类型"
    ],
    "correctIndex": 2,
    "explanation": "排序算法通过注入 Sort 的实现来选择。Table 无需改动自己的代码就能切换算法。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "class Subject {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  emit(v) { this.listeners.forEach(fn => fn(v)); }\n}\n\n这里用的是哪种模式？",
    "options": [
      "策略，因为函数可互换",
      "观察者；主题通知已订阅的监听器",
      "工厂方法，因为监听器被创建",
      "外观，因为监听器被隐藏"
    ],
    "correctIndex": 1,
    "explanation": "订阅者注册回调，并在主题发出时收到通知。主题无需知道具体监听器。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "interface Reader { read(): string; }\nclass LegacyApi { fetchXml() { return \"<xml/>\"; } }\nclass LegacyAdapter implements Reader {\n  read() { return this.api.fetchXml(); }\n}\n\n使用了哪种模式？",
    "options": [
      "适配器；它把 fetchXml 转换成 read 接口",
      "装饰器；它为 read 添加行为",
      "策略；它选择算法",
      "观察者；它监听变化"
    ],
    "correctIndex": 0,
    "explanation": "适配器暴露 Reader 接口，同时委派给不兼容的 LegacyApi 方法。客户端可以通过期望的契约使用旧代码。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "interface Stream { write(s): void; }\nclass FileStream implements Stream { write(s) {} }\nclass LoggingStream implements Stream {\n  constructor(inner) { this.inner = inner; }\n  write(s) { console.log(s); this.inner.write(s); }\n}\n\n这里用的是哪种模式？",
    "options": [
      "适配器，因为日志改变了接口",
      "工厂方法，因为创建了流",
      "观察者，因为日志监视写入",
      "装饰器；保留 Stream 并增强 write 行为"
    ],
    "correctIndex": 3,
    "explanation": "LoggingStream 实现相同的接口，并在添加日志后委派给被包装的流。装饰器可以叠加而无需为每种组合做子类。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "abstract class Report {\n  build() { this.header(); this.body(); this.footer(); }\n  header() {}\n  footer() {}\n  abstract body(): void;\n}\n\n这里用的是哪种模式？",
    "options": [
      "策略；body 在运行时注入",
      "观察者；步骤订阅 build",
      "模板方法；build 固定算法骨架",
      "适配器；body 转换格式"
    ],
    "correctIndex": 2,
    "explanation": "基类控制顺序，子类填入抽象步骤。像 header 这样的钩子可以重写而不改变骨架。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "class Translator {\n  constructor(db, cache, logger) {}\n  translate(text) {\n    const hit = this.cache.get(text);\n    const result = hit || this.db.lookup(text);\n    this.logger.log(text);\n    return result;\n  }\n}\n\nTranslator 在这里起什么作用？",
    "options": [
      "通知缓存与日志的观察者",
      "简化多步子系统任务的外观",
      "由调用方选择的策略",
      "数据库的装饰器"
    ],
    "correctIndex": 1,
    "explanation": "Translator 用一个方法隐藏了缓存、数据库与日志的协调。客户端不再需要了解子系统细节。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "class Price {\n  value(item) {\n    let total = item.base;\n    if (item.tax) total += item.base * item.tax;\n    if (item.fee) total += item.fee;\n    return total;\n  }\n}\n\n哪种改动是保持行为不变的重构？",
    "options": [
      "提取 calculateTax 与 addFee 辅助方法且不改变行为",
      "删掉税费分支以缩短方法",
      "把返回类型改成 string",
      "在 value 里加一次数据库调用"
    ],
    "correctIndex": 0,
    "explanation": "提取具名辅助方法能提高可读性，同时保持相同的算术。重构不能改变可观察行为，因此测试应确认结果。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "class Processor {\n  run(o) {\n    a.update(o.x);\n    b.update(o.y);\n    c.update(o.z);\n    d.update(o.w);\n  }\n}\n\n如果这种改动模式在许多类中重复，最可能的坏味道是什么？",
    "options": [
      "死代码",
      "拒绝遗赠",
      "臆测性通用",
      "霰弹式修改；一个概念分散在许多类中"
    ],
    "correctIndex": 3,
    "explanation": "当一次变化需要在许多地方编辑时，设计就缺乏内聚。把相关行为聚集在一起是通常的纠正重构。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "class Invoice {\n  total(items, tax) { return items.reduce((a, i) => a + i, 0) * (1 + tax); }\n}\n\n什么让它容易做单元测试？",
    "options": [
      "它写入真实数据库",
      "它依赖系统时钟",
      "它是纯计算，输入显式且没有隐藏依赖",
      "它读取环境变量"
    ],
    "correctIndex": 2,
    "explanation": "显式输入产生确定性输出，不需要外部设置。测试可以用已知数组调用 total 并断言精确值。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "refactoring"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "type Result =\n  { ok: true; value: number } |\n  { ok: false; error: string };\nfunction show(r: Result) {\n  if (r.ok) return r.value;\n  return r.error;\n}\n\n这段代码说明了什么？",
    "options": [
      "使用 any 回避编译器检查",
      "收窄掉无效状态的可判别联合",
      "带有抽象方法的继承",
      "Result 周围的装饰器"
    ],
    "correctIndex": 1,
    "explanation": "ok 字面量标签让 TypeScript 在每个分支把联合收窄到一个变体。这显式建模成功与失败，而不是依赖可选字段。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "class UserCard extends React.Component {\n  state = { data: null };\n  componentDidMount() { fetchUser(this.props.id).then(d => this.setState({ data: d })); }\n  render() { return this.props.renderCard(this.state.data); }\n}\n\n哪种重构最符合 SRP？",
    "options": [
      "把取数移进 renderCard 回调",
      "向 UserCard 添加更多状态字段",
      "删除 componentDidMount",
      "把数据获取移到 hook 或服务中，让该类只负责呈现"
    ],
    "correctIndex": 3,
    "explanation": "数据获取与呈现是不同的变更原因。移出取数后，这个组件只负责渲染。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "class PlaceOrder {\n  constructor(db) { this.db = db; }\n  run(cmd) { this.db.query(\"INSERT INTO orders ...\"); }\n}\n\n哪种改动最符合整洁架构？",
    "options": [
      "依赖基础设施层实现的 OrderRepository 接口",
      "把 ORM 直接导入用例",
      "把 SQL 放到实体类里",
      "把业务规则搬进数据库模式"
    ],
    "correctIndex": 0,
    "explanation": "用例应依赖由基础设施层实现的抽象。这样依赖指向内部，SQL 留在核心之外。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "class Money {\n  constructor(amount, currency) { this.amount = amount; this.currency = currency; }\n  add(other) { return new Money(this.amount + other.amount, this.currency); }\n}\n\n这体现了哪个 DDD 概念？",
    "options": [
      "带标识的聚合根",
      "调用 repository 的领域服务",
      "值对象；相等按属性判断，实例本质上不可变",
      "外部 API 的防腐层"
    ],
    "correctIndex": 2,
    "explanation": "Money 没有标识，其意义来自 amount 与 currency。返回新实例而非改变原实例，体现了值对象语义。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "class Invoice {\n  constructor() { this.gateway = new StripeGateway(); }\n  charge(amount) { return this.gateway.charge(amount); }\n}\n\n为什么它难以做单元测试？什么能修复它？",
    "options": [
      "它方法太少；添加更多断言",
      "违反 DIP；注入 PaymentGateway 接口以便用假对象",
      "违反 ISP；把 Invoice 拆成两个类",
      "违反 OCP；为网关添加 switch"
    ],
    "correctIndex": 1,
    "explanation": "具体网关在类内部创建，测试会打到真实支付商。注入抽象后可用受控假对象。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dip"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "class Application {\n  parseCsv() {}\n  sendEmail() {}\n  renderChart() {}\n  runSql() {}\n  handleHttp() {}\n}\n\n这是哪种反模式？",
    "options": [
      "策略",
      "观察者",
      "适配器",
      "上帝对象；无关职责集中在一个类中"
    ],
    "correctIndex": 3,
    "explanation": "上帝对象积累许多无关职责，成为变化的瓶颈。把它拆为专注的协作者是标准解法。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "class User {\n  constructor(name) { this.name = name; }\n  save() { db.save(this); }\n  toCsv() { return this.name + \",\"; }\n}\n\n违反了哪个原则？",
    "options": [
      "SRP；持久化与格式化不是领域实体的职责",
      "LSP；User 无法被子类化",
      "OCP；name 无法被改变",
      "ISP；接口太小"
    ],
    "correctIndex": 0,
    "explanation": "这个实体现在会因为存储与导出原因（以及领域规则）而变化。把这些职责移到 repository 与格式化器能恢复专注。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "ddd"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "class Notifier {\n  send(user, channel) {\n    if (channel === \"sms\") return this.sms(user);\n    return this.email(user);\n  }\n}\n\nOCP 友好的重构是什么？",
    "options": [
      "再为 push 通知添加一个 if",
      "把 sms 与 email 设为私有",
      "注入一个渠道名到 Notifier 策略对象的映射",
      "加一条记录日志的默认分支"
    ],
    "correctIndex": 2,
    "explanation": "策略映射让新渠道可以注册为新对象。渠道集合扩大时 send 方法不再改变。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "class Counter {\n  inc() { this.value = this.value + 1; }\n}\nclass DownCounter extends Counter {\n  inc() { this.value = this.value - 1; }\n}\n\nLSP 问题是什么？",
    "options": [
      "子类方法太少",
      "重写反转了 inc 承诺的行为",
      "基类是具体的",
      "没有注入依赖"
    ],
    "correctIndex": 1,
    "explanation": "期望 inc 增加数值的调用方在 DownCounter 处得到相反行为。用单独的方法名或抽象表达这一区别更合适。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "class SimplePrinter {\n  print() {}\n  scan() { throw new Error(\"no scanner\"); }\n  fax() { throw new Error(\"no fax\"); }\n}\n\n如果 Device 接口要求这三种方法全部实现，违反了哪个原则？",
    "options": [
      "DIP；接口被注入",
      "OCP；新设备需要编辑",
      "SRP；print 做太多",
      "ISP；接口应拆为 Printable、Scannable 与 Faxable"
    ],
    "correctIndex": 3,
    "explanation": "SimplePrinter 被迫实现自己不支持的操作。按能力拆分接口可以避免无意义的抛异常方法。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "class UseCase {\n  constructor() { this.repo = new SqlUserRepo(); }\n}\n\n哪个类应该拥有 UserRepo 抽象？",
    "options": [
      "用例层或领域层，SQL 实现从外部提供",
      "SQL 驱动包",
      "数据库服务器",
      "调用该用例的 UI 组件"
    ],
    "correctIndex": 0,
    "explanation": "DIP 主张抽象由高层策略拥有。基础设施层实现该接口，并在组合根注入。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "clean-architecture"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "class Checkout {\n  pay(method, amount) {\n    if (method === \"card\") return card(amount);\n    if (method === \"cash\") return cash(amount);\n  }\n}\n\n这段代码说明了什么？",
    "options": [
      "隐藏支付细节的外观",
      "支付方式的观察者",
      "策略族可修复的 OCP 违规",
      "Checkout 中的 LSP 违规"
    ],
    "correctIndex": 2,
    "explanation": "每新增一种支付方式都要编辑 pay，这违反了 OCP。共同接口后的策略把变化移到新类中。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "class Store {\n  constructor() { this.subscribers = []; }\n  on(fn) { this.subscribers.push(fn); }\n  set(v) { this.value = v; this.subscribers.forEach(fn => fn(v)); }\n}\n\n这里的耦合特征是什么？",
    "options": [
      "Store 依赖具体订阅者类",
      "Store 通过回调与订阅者松耦合",
      "订阅者继承自 Store",
      "没有通知机制"
    ],
    "correctIndex": 1,
    "explanation": "Store 只知道回调契约，不知道具体订阅者类型。仍需要适当的取消订阅支持来避免泄漏。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "class Logger {\n  write(msg) { console.log(msg); }\n}\nclass TimestampLogger {\n  constructor(inner) { this.inner = inner; }\n  write(msg) { this.inner.write(Date.now() + \" \" + msg); }\n}\n\n哪种重构改进了设计？",
    "options": [
      "让 Logger 继承 TimestampLogger",
      "在 Logger 里加时间戳并删掉第二个类",
      "移除 inner 字段",
      "提取 LogWriter 接口，让两个类共享契约"
    ],
    "correctIndex": 3,
    "explanation": "共享接口让装饰器可替换被包装的 logger。它也让装饰器能按任意顺序组合。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "interfaces"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "class CheckoutFacade {\n  constructor(cart, payments, shipping, mailer) {}\n  place(order) {\n    this.cart.clear();\n    const id = this.payments.charge(order);\n    this.shipping.schedule(id);\n    this.mailer.confirm(id);\n  }\n}\n\n这个类的主要好处是什么？",
    "options": [
      "它为多步工作流给客户端一个简单入口",
      "它用一个数据库替代全部四个协作者",
      "它保证支付永不失败",
      "它免除了测试的需要"
    ],
    "correctIndex": 0,
    "explanation": "客户端调用 place，而不必按正确顺序编排四个服务。子系统仍可供高级用例使用。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "refactoring"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "class EmailNormalizer {\n  normalize(email) {\n    return email.trim().toLowerCase();\n  }\n}\n\n哪种测试最符合单元测试方法？",
    "options": [
      "对着真实邮件服务器调用 normalize",
      "启动整个应用并提交真实表单",
      "断言 new EmailNormalizer().normalize(\"  A@B.COM \") === \"a@b.com\"",
      "从配置文件读取期望值"
    ],
    "correctIndex": 2,
    "explanation": "纯函数可用小输入与精确期望输出直接验证，不需要外部基础设施。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "interface Repository {\n  get(id: string): Promise<Entity>;\n}\nclass Service {\n  constructor(private repo: Repository) {}\n  load(id: string) { return this.repo.get(id); }\n}\n\n这段代码说明了什么？",
    "options": [
      "Service 里藏着具体数据库连接",
      "通过构造函数注入的类型接口实现依赖反转",
      "Repository 违反 LSP",
      "创建 Service 的工厂方法"
    ],
    "correctIndex": 1,
    "explanation": "TypeScript 用接口表达协作者契约，构造函数参数声明了依赖。无需改变 Service 即可替换具体 repository。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "class UserCard extends React.Component {\n  state = { data: null };\n  componentDidMount() { fetchUser(this.props.id).then(d => this.setState({ data: d })); }\n  render() { return this.props.renderCard(this.state.data); }\n}\n\n下列哪种重构更能体现单一职责原则？",
    "options": [
      "把取数逻辑挪到 renderCard 回调里面",
      "给 UserCard 再多塞几个状态字段",
      "直接删掉 componentDidMount",
      "把数据获取抽到自定义 hook 中，让该类只管呈现"
    ],
    "correctIndex": 3,
    "explanation": "取数与展示属于不同的变更理由。把获取数据的活儿外移之后，组件留下的职责就只有渲染了。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "class TransferMoney {\n  constructor(db) { this.db = db; }\n  run(cmd) {\n    this.db.query(\"UPDATE accounts SET ...\");\n  }\n}\n\n主要架构问题是什么？",
    "options": [
      "用例直接依赖 SQL 基础设施而非抽象",
      "实体字段太少",
      "数据库位于应用之外",
      "这个类太小而无法测试"
    ],
    "correctIndex": 0,
    "explanation": "业务规则与具体存储机制纠缠在一起。在边界引入 repository 接口可让用例独立于 SQL。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "class Order {\n  id: string;\n  status = \"new\";\n  ship() { this.status = \"shipped\"; }\n}\n\nOrder 最能代表哪个 DDD 概念？",
    "options": [
      "没有标识的值对象",
      "repository 实现",
      "有标识且有生命周期的实体",
      "面向 UI 的数据传输对象"
    ],
    "correctIndex": 2,
    "explanation": "Order 有独特标识且状态随时间变化，这是实体的特征。围绕状态转移的约束条件应位于实体内部。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "class PriceService {\n  total(cart) {\n    const tax = new TaxCalculator().for(cart);\n    const fee = new Gateway().fee();\n    return cart.sum() + tax + fee;\n  }\n}\n\n为什么它难以在测试中隔离？",
    "options": [
      "它没有返回值",
      "它在内部构造协作者，依赖无法被替换",
      "它用接口表示税费",
      "它是纯函数且没有状态"
    ],
    "correctIndex": 1,
    "explanation": "隐藏的构造把服务绑定到具体税费与网关实现。注入这些协作者可让测试提供确定性假对象。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "class Utils {\n  static format() {}\n  static validate() {}\n  static connect() {}\n  static render() {}\n  static send() {}\n}\n\n最明显的反模式是哪个？",
    "options": [
      "策略",
      "装饰器",
      "观察者",
      "上帝对象／杂物间式工具类，职责互不相关"
    ],
    "correctIndex": 3,
    "explanation": "大杂烩式工具类内聚低、没有清晰的单一目的。把它拆为专注的服务能提高可发现性与可测试性。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "class Cart {\n  total(items) {\n    let sum = 0;\n    for (const i of items) {\n      if (i.active) sum += i.price;\n    }\n    return sum;\n  }\n}\n\n哪种改动是保持行为不变的重构？",
    "options": [
      "把循环替换为 items.filter(i => i.active).reduce((s, i) => s + i.price, 0)",
      "把未激活条目也计入总和",
      "把结果向上取整",
      "返回 string 而不是数字"
    ],
    "correctIndex": 0,
    "explanation": "filter 与 reduce 版本对每个输入计算出相同的值，同时更直接地表达意图。重构必须保持可观察行为不变。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "class Order {\n  calculateTotal() { /* tax, shipping, and discount logic in one method */ }\n}\n\n哪种坏味道与最合适的重构相匹配？",
    "options": [
      "死代码；删除这个方法",
      "特性依恋；把所有逻辑移到数据库",
      "长方法；把税费、运费与折扣计算提取到专注的方法或对象中",
      "LSP 违规；创建子类"
    ],
    "correctIndex": 2,
    "explanation": "横跨多个关注点的方法难以阅读和测试。把每个关注点提取为具名部分可让行为更清楚而不改变结果。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "class Notifier {\n  constructor() { this.client = new MailClient(); }\n}\n\n哪种改动体现了依赖注入？",
    "options": [
      "在 send 内部新建一个 MailClient",
      "在构造函数中接受 MailClient 参数",
      "把 client 变成全局变量",
      "为测试写死另一个客户端"
    ],
    "correctIndex": 1,
    "explanation": "以参数接受协作者让依赖显式且可替换。这个类不再决定用哪个具体客户端。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "tests-and-solid"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "class Formatter {\n  constructor(strategy) { this.strategy = strategy; }\n  format(value) { return this.strategy(value); }\n}\nconst csv = new Formatter(v => v.join(\",\"));\n\n这段代码说明了什么？",
    "options": [
      "策略继承了 Formatter",
      "违反 LSP",
      "创建 Formatter 的工厂方法",
      "组合；行为由协作函数提供"
    ],
    "correctIndex": 3,
    "explanation": "Formatter 把可变步骤委派给注入函数，而不是用子类继承。这种关系在构造时组装，这就是组合。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "strategy"
    ]
  }
];
