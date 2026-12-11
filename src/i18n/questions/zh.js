// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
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
    "question": "```\nclass User {\n  saveToDatabase(user) {}\n  sendWelcomeEmail(user) {}\n}\n```\n\n违反了哪个原则，应如何重构？",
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
    "question": "```\nclass DiscountCalculator {\n  discount(order) {\n    if (order.type === \"VIP\") return 0.2;\n    if (order.type === \"NEW\") return 0.1;\n    return 0;\n  }\n}\n```\n\n每新增一种类型都要编辑此方法时，违反了哪个原则？",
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
    "question": "```\nclass Rectangle {\n  setWidth(w) { this.width = w; }\n}\nclass Square extends Rectangle {\n  setWidth(w) { throw new Error(\"unsupported\"); }\n}\n```\n\n违反了哪个原则？",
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
    "question": "```\ninterface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n```\n\n违反了哪个原则？",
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
    "question": "```\nclass OrderService {\n  constructor() {\n    this.repo = new SqlOrderRepository();\n  }\n}\n```\n\n违反了哪个原则，什么重构能有所帮助？",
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
    "question": "```\nclass PaymentProcessor {\n  charge(amount) {}\n  formatCurrency(amount) {}\n  logAudit(message) {}\n  sendReceipt(email) {}\n}\n```\n\n这个类中最弱的基础概念是什么？",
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
    "question": "```\nclass EmailService {\n  constructor() {\n    this.client = new SmtpClient();\n    this.logger = new FileLogger();\n  }\n  send(message) {}\n}\n```\n\n这里展示了什么设计问题？",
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
    "question": "```\ninterface PaymentProcessor {\n  pay(amount: number): void;\n}\nclass Checkout {\n  constructor(processor: PaymentProcessor) {}\n}\n```\n\n这个接口主要演示了什么？",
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
    "question": "```\nclass BankAccount {\n  balance = 0;\n  withdraw(amount) { this.balance -= amount; }\n}\n```\n\n主要的封装问题是什么？",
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
    "question": "```\nclass Animal {\n  speak() {}\n}\nclass Dog extends Animal {\n  speak() { return \"woof\"; }\n}\n```\n\n这段代码演示了什么？",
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
    "question": "```\nclass Engine {\n  start() {}\n}\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n```\n\nCar 演示了什么？",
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
    "question": "```\ninterface Shape { area(): number; }\nclass Circle implements Shape { area() { return 1; } }\nclass Square implements Shape { area() { return 2; } }\nfunction total(shapes) { return shapes.reduce((sum, s) => sum + s.area(), 0); }\n```\n\n演示了什么？",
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
    "question": "```\ninterface Readable { read(): string; }\ninterface Writable { write(text: string): void; }\nclass ReadOnlyStore implements Readable {\n  read() { return \"data\"; }\n}\n```\n\n把 Readable 与 Writable 分开体现了哪个原则？",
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
    "question": "```\nclass InvoiceService {\n  constructor(taxCalculator) { this.tax = taxCalculator; }\n}\n```\n\n这里使用了什么技术？",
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
    "question": "```\nabstract class Dialog {\n  createButton() { return new Button(); }\n  render() { this.createButton(); }\n}\nclass MacDialog extends Dialog {\n  createButton() { return new MacButton(); }\n}\n```\n\n演示了哪种模式？",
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
    "question": "```\ninterface ShippingCost { calculate(order): number; }\nclass StandardShipping implements ShippingCost { calculate(order) { return 5; } }\nclass Checkout {\n  constructor(cost) { this.cost = cost; }\n}\n```\n\n演示了哪种模式？",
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
    "question": "```\nclass EventBus {\n  constructor() { this.listeners = []; }\n  subscribe(fn) { this.listeners.push(fn); }\n  publish(event) { this.listeners.forEach(fn => fn(event)); }\n}\n```\n\n演示了哪种模式？",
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
    "question": "```\ninterface Logger { log(message): void; }\nclass LegacyWriter { writeLine(text) {} }\nclass LoggerAdapter implements Logger {\n  constructor(legacy) { this.legacy = legacy; }\n  log(message) { this.legacy.writeLine(message); }\n}\n```\n\n展示了哪种模式？",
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
    "question": "```\nclass Notifier { send(message) { console.log(message); } }\nclass SlackNotifier {\n  constructor(inner) { this.inner = inner; }\n  send(message) { this.inner.send(\"SLACK \" + message); }\n}\n```\n\n演示了哪种模式？",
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
    "question": "```\nabstract class Report {\n  build() {\n    this.load();\n    this.format();\n    this.save();\n  }\n}\nclass PdfReport extends Report { load() {} format() {} save() {} }\n```\n\n展示了哪种模式？",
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
    "question": "```\nclass CheckoutFacade {\n  constructor(inventory, payment) { this.inventory = inventory; this.payment = payment; }\n  placeOrder(order) { this.inventory.reserve(order); this.payment.charge(order); }\n}\n```\n\n演示了什么模式？",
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
    "question": "```\nconst handlers = {\n  pdf: pdfHandler,\n  csv: csvHandler\n};\nfunction exportReport(kind) { return handlers[kind].render(); }\n```\n\n如下所示的旧 switch 语句，哪种重构能最好地将其去除？",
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
    "question": "```\nclass UtilityUser {\n  validateEmail() {}\n  calculateTax() {}\n  renderChart() {}\n  sendSms() {}\n}\n```\n\n最强烈的代码坏味道是哪一种？",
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
    "question": "```\nclass InvoiceService {\n  constructor(clock) { this.clock = clock; }\n  isOverdue(invoice) { return this.clock.now() > invoice.due; }\n}\n```\n\n为什么它适合单元测试？",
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
    "question": "```\ninterface PaymentGateway {\n  authorize(amount: number): Promise<string>;\n  capture(id: string): Promise<void>;\n}\ndeclare const gateway: PaymentGateway;\n```\n\n这展示了 TypeScript 中 SOLID 的什么特点？",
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
    "question": "```\nfunction UserCard({ user }) {\n  const formatted = fetchCurrency(user.balance);\n  return renderTable(formatted);\n}\n```\n\n这个 React 组件出现了什么 SOLID 问题？",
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
    "question": "```\ninterface OrderRepository {\n  find(id: string): Promise<Order>;\n}\nclass PlaceOrder {\n  constructor(repo: OrderRepository) { this.repo = repo; }\n}\n```\n\n展示了哪种整洁架构思想？",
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
    "question": "```\nclass Order {\n  #total = 0;\n  addItem(item) { this.#total += item.price; }\n  markPaid() { this.paid = true; }\n}\n```\n\n这里体现了哪种领域驱动设计实践？",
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
    "question": "```\nclass FakeOrderRepository implements OrderRepository {\n  find(id) { return Promise.resolve(fixtures[id]); }\n}\n```\n\n为什么这同时支持测试与 SOLID？",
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
    "question": "```\nclass ReportService {\n  generate() {\n    const logger = new DatabaseLogger();\n    logger.write(\"report\");\n  }\n}\n```\n\n存在哪种反模式？",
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
    "question": "```\nclass Report {\n  loadData() {}\n  calculateTotals() {}\n  renderPdf() {}\n  uploadToS3() {}\n}\n```\n\n违反了哪个原则？",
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
    "question": "```\nclass Parser {\n  parse(input, kind) {\n    if (kind === \"json\") return JSON.parse(input);\n    if (kind === \"yaml\") return parseYaml(input);\n  }\n}\n```\n\n添加 XML 需要编辑这个类。违反了哪个原则？",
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
    "question": "```\nclass Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n```\n\n违反了哪个原则？",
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
    "question": "```\ninterface Printer { print(): void; fax(): void; scan(): void; }\nclass BasicPrinter implements Printer {\n  print() {}\n  fax() { throw new Error(\"no fax\"); }\n  scan() { throw new Error(\"no scan\"); }\n}\n```\n\n违反了哪个原则？",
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
    "question": "```\nclass NotificationService {\n  send(message) {\n    const sender = new EmailSender();\n    sender.deliver(message);\n  }\n}\n```\n\n违反了哪个原则？",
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
    "question": "```\nclass PaymentProcessor {\n  pay(amount) {}\n  formatDate(date) {}\n  writeLog(text) {}\n  sendEmail(address) {}\n}\n```\n\n最弱的基础概念是什么？",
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
    "question": "```\nclass OrderTotal {\n  value(order) {\n    return PaymentGateway.round(order.subtotal * order.taxRate);\n  }\n}\n```\n\n出现了什么样的耦合问题？",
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
    "question": "```\ninterface Notifier {\n  send(message: string): void;\n}\nclass Checkout {\n  constructor(notifier: Notifier) {}\n}\n```\n\n这里 Notifier 的主要好处是什么？",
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
    "question": "```\nclass Counter {\n  count = 0;\n  increment() { this.count++; }\n}\n```\n\n最合适的封装重构是什么？",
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
    "question": "```\nclass Person {\n  describe() { return \"person\"; }\n}\nclass Student extends Person {\n  describe() { return \"student \" + super.describe(); }\n}\n```\n\n这演示了什么？",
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
    "question": "```\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  drive() { this.engine.start(); }\n}\nconst car = new Car(new ElectricEngine());\n```\n\n展示了哪两种思想？",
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
    "question": "```\ninterface Discount {\n  apply(total: number): number;\n}\nclass VipDiscount implements Discount { apply(total) { return total * 0.8; } }\nclass Checkout {\n  constructor(discount) { this.discount = discount; }\n}\n```\n\n演示了什么？",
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
    "question": "```\ninterface ReadRepository { get(id: string): Promise<Item>; }\ninterface ListRepository { list(): Promise<Item[]>; }\nclass ItemService {\n  constructor(repo: ReadRepository & ListRepository) {}\n}\n```\n\n接口拆分遵循了哪个原则？",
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
    "question": "```\nclass ReportController {\n  constructor(renderer) { this.renderer = renderer; }\n}\nconst controller = new ReportController(new HtmlRenderer());\n```\n\n展示了什么技术？",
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
    "question": "```\nclass Dialog {\n  createButton() { return new Button(); }\n}\nclass LinuxDialog extends Dialog {\n  createButton() { return new LinuxButton(); }\n}\n```\n\n展示了哪种模式？",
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
    "question": "```\nclass Sorter {\n  constructor(strategy) { this.strategy = strategy; }\n  sort(items) { return this.strategy.sort(items); }\n}\n```\n\n演示了哪种模式？",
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
    "question": "```\nclass Topic {\n  constructor() { this.subscribers = []; }\n  subscribe(fn) { this.subscribers.push(fn); }\n  publish(value) { this.subscribers.forEach(fn => fn(value)); }\n}\n```\n\n演示了哪种模式？",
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
    "question": "```\ninterface Thermometer { readCelsius(): number; }\nclass FahrenheitSensor {\n  readFahrenheit() { return 72; }\n}\nclass CelsiusAdapter implements Thermometer {\n  readCelsius() { return (new FahrenheitSensor().readFahrenheit() - 32) * 5 / 9; }\n}\n```\n\n展示了哪种模式？",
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
    "question": "```\nclass Service { run() { return \"base\"; } }\nclass LoggingService {\n  constructor(inner) { this.inner = inner; }\n  run() { console.log(\"run\"); return this.inner.run(); }\n}\n```\n\n演示了哪种模式？",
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
    "question": "```\nabstract class Game {\n  run() { this.setup(); this.play(); this.teardown(); }\n}\nclass Chess extends Game {\n  setup() {}\n  play() {}\n  teardown() {}\n}\n```\n\n演示了哪种模式？",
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
    "question": "把协作者提供给对象时，依赖注入可以采用哪几种形式？",
    "options": [
      "构造函数注入、setter 注入和方法注入",
      "只有构造函数注入",
      "只能存入全局变量",
      "从基类继承"
    ],
    "correctIndex": 0,
    "explanation": "依赖可以通过构造函数注入、构造后通过 setter 方法注入，或作为单个方法的参数传入。构造函数注入通常更受推荐，因为它能保证必需的依赖一定存在。",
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
    "question": "```\nclass Invoice {\n  calculateTotal(items) {}\n  saveToDb() {}\n  printPdf() {}\n}\n```\n\n违反了哪个原则？什么重构可以修复它？",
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
    "question": "```\nclass Notifier {\n  send(user, channel) {\n    if (channel === \"email\") return this.email(user);\n    if (channel === \"sms\") return this.sms(user);\n  }\n}\n```\n\n添加 push 渠道时违反了哪个原则？",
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
    "question": "```\nclass ReadOnlyFile {\n  read() { return \"data\"; }\n  write(text) { throw new Error(\"read only\"); }\n}\nclass Config extends ReadOnlyFile {\n  read() { return super.read(); }\n}\n```\n\n这段代码说明了什么？",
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
    "question": "```\ninterface Store {\n  read(key): string;\n  write(key, value): void;\n}\nclass Report implements Store {\n  read(k) { return k; }\n  write() { throw new Error(\"no\"); }\n}\n```\n\n违反了哪个原则？",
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
    "question": "```\nclass Checkout {\n  constructor() {\n    this.gateway = new StripeGateway();\n  }\n}\n```\n\n哪种重构最能体现 DIP？",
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
    "question": "```\nclass Utils {\n  formatDate(d) {}\n  hashPassword(p) {}\n  calculateTax(n) {}\n  connectToDb() {}\n}\n```\n\n这里最弱的是哪个概念？",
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
    "question": "```\nclass OrderService {\n  place(order) {\n    const db = new SqlDatabase();\n    db.open();\n    return db.save(order);\n  }\n}\n```\n\n哪种改动可以降低耦合？",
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
    "question": "```\ninterface PaymentGateway {\n  charge(amount: number): Receipt;\n}\nclass Checkout {\n  pay(g: PaymentGateway) { return g.charge(10); }\n}\n```\n\n这段代码说明了什么？",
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
    "question": "```\nclass BankAccount {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\n```\n\n哪种重构改进了封装？",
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
    "question": "```\nclass Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n```\n\n哪句话是准确的？",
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
    "question": "```\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { return this.engine.start(); }\n}\n```\n\n这段代码说明了什么？",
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
    "question": "```\ninterface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3; } }\nclass Square implements Shape { area() { return 4; } }\nconst total = shapes.reduce((s, x) => s + x.area(), 0);\n```\n\n这段代码说明了什么？",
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
    "question": "```\ninterface Repository<T> {\n  find(id: string): T;\n  save(item: T): void;\n}\n```\n\n这个接口表达了什么？",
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
    "question": "```\nclass Report {\n  constructor(formatter) {\n    this.formatter = formatter;\n  }\n}\nconst report = new Report(new CsvFormatter());\n```\n\n这里用的是哪种模式？",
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
    "question": "```\nabstract class Dialog {\n  abstract createButton(): Button;\n  render() { return this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n```\n\n这里用的是哪种模式？",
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
    "question": "```\nclass Cart {\n  constructor(strategy) { this.strategy = strategy; }\n  total() { return this.strategy.compute(this.items); }\n}\ncart.strategy = new HolidayDiscount();\n```\n\n这里用的是哪种模式？",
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
    "question": "```\nclass Store {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  change(v) { this.listeners.forEach(fn => fn(v)); }\n}\n```\n\n这里用的是哪种模式？",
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
    "question": "```\ninterface Target { request(): string; }\nclass Legacy {\n  specificRequest() { return \"old\"; }\n}\nclass Bridge implements Target {\n  constructor(l) { this.l = l; }\n  request() { return this.l.specificRequest(); }\n}\n```\n\n这里用的是哪种模式？",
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
    "question": "```\nclass Service {\n  run() { return \"base\"; }\n}\nclass LoggingService extends Service {\n  constructor(inner) { super(); this.inner = inner; }\n  run() { log(this.inner.run()); return this.inner.run(); }\n}\n```\n\n这里用的是哪种模式？",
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
    "question": "```\nabstract class Report {\n  build() { this.load(); return this.format(); }\n  abstract load(): void;\n  abstract format(): string;\n}\nclass PdfReport extends Report {\n  load() {}\n  format() { return \"pdf\"; }\n}\n```\n\n这里用的是哪种模式？",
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
    "question": "```\nclass CheckoutFacade {\n  buy(cart) {\n    const inv = new Inventory();\n    const pay = new Payment();\n    return pay.charge(inv.reserve(cart));\n  }\n}\n```\n\n这里用的是哪种模式？",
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
    "question": "```\nclass Price {\n  total(items) {\n    let sum = 0;\n    for (const i of items) sum += i.price;\n    return sum;\n  }\n}\n```\n\n如果提取出一个辅助方法且行为保持完全一致，这叫什么？",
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
    "question": "```\nclass Order {\n  a() { return this.x * this.y; }\n  b() { return this.x + this.y; }\n  c() { return this.z; }\n}\n```\n\n最明显的坏味道是哪个？",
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
    "question": "```\nclass Tax {\n  constructor(rate) { this.rate = rate; }\n  apply(n) { return n * this.rate; }\n}\ntest(\"tax\", () => expect(new Tax(0.2).apply(50)).toBe(10));\n```\n\n为什么它容易做单元测试？",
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
    "question": "```\ninterface Logger { log(m: string): void; }\nclass Service {\n  constructor(private logger: Logger) {}\n  run() { this.logger.log(\"ok\"); }\n}\n```\n\n这里体现了哪种 SOLID 实践？",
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
    "question": "```\nclass UserCard extends Component {\n  render() {\n    return <Card><Avatar src={this.props.avatar} /><Name value={this.props.name} /></Card>;\n  }\n}\n```\n\n这段代码体现了哪个原则？",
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
    "question": "```\nclass CreateUser {\n  constructor(private repo: UserRepository) {}\n  execute(name) { return this.repo.save({ name }); }\n}\n```\n\n为什么这个用例遵循整洁架构？",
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
    "question": "```\nclass Order {\n  private items: Item[] = [];\n  add(item) {\n    if (item.price <= 0) throw new Error(\"invalid\");\n    this.items.push(item);\n  }\n}\n```\n\n这段代码说明了什么？",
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
    "question": "```\nclass Notifier {\n  constructor(private sender: Sender) {}\n  notify(m) { this.sender.send(m); }\n}\ntest(\"notifies\", () => new Notifier({ send: spy }).notify(\"hi\"));\n```\n\n哪种设计选择使这个测试成为可能？",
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
    "question": "```\nclass App {\n  user, cart, db, mail, tax, log, ui, cache, config;\n  run() { /* everything */ }\n}\n```\n\n最贴切的反模式是哪个？",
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
    "question": "```\nclass InvoiceService {\n  constructor() {\n    this.db = new Db();\n    this.mail = new Mailer();\n  }\n  finalize(i) { this.db.save(i); this.mail.send(i); }\n}\n```\n\n适用哪两项改进？",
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
    "question": "```\nclass Shipper {\n  cost(o) {\n    if (o.mode === \"air\") return 10;\n    if (o.mode === \"sea\") return 2;\n  }\n}\n```\n\n什么重构能让新增模式时不修改 Shipper？",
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
    "question": "```\nclass Base {\n  run() { return 1; }\n}\nclass Child extends Base {\n  run() { throw new Error(\"nope\"); }\n}\nfunction use(b: Base) { return b.run(); }\n```\n\n最干净的重构是什么？",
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
    "question": "```\ninterface Worker {\n  work(): void;\n  eat(): void;\n}\nclass Robot implements Worker {\n  work() {}\n  eat() { throw new Error(\"no\"); }\n}\n```\n\n最好的重构是什么？",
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
    "question": "```\nclass Service {\n  run() { return new MySqlRepo().all(); }\n}\n```\n\n哪两种模式有助于反转这个依赖？",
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
    "question": "```\ninterface Stream { write(s: string): void; }\nclass Buffered implements Stream {\n  constructor(private inner: Stream) {}\n  write(s) { this.inner.write(s.toUpperCase()); }\n}\n```\n\n这里结合了哪两个概念？",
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
    "question": "```\ninterface Renderer { draw(): string; }\nclass Legacy { paint() { return \"svg\"; } }\nclass LegacyRenderer implements Renderer {\n  draw() { return new Legacy().paint(); }\n}\nfunction show(r: Renderer) { return r.draw(); }\n```\n\n这段代码说明了什么？",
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
    "question": "```\ninterface Listener { changed(v: number): void; }\nclass Source {\n  private ls: Listener[] = [];\n  add(l: Listener) { this.ls.push(l); }\n  emit(v: number) { this.ls.forEach(l => l.changed(v)); }\n}\n```\n\n这个接口提供了什么？",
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
    "question": "```\nabstract class Parser {\n  parse(text) {\n    const clean = this.clean(text);\n    return this.convert(clean);\n  }\n  abstract clean(t): string;\n  abstract convert(t): string;\n}\n```\n\n这里用的是哪种模式？",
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
    "question": "```\ninterface Sort { run(a: number[]): number[]; }\nclass Sorter {\n  constructor(private s: Sort) {}\n  sort(a) { return this.s.run(a); }\n}\nconst s = new Sorter(makeSort(\"quick\"));\n```\n\n这里出现了哪两个概念？",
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
    "question": "```\nclass Cache {\n  #store = new Map();\n  get(k, inner) {\n    if (!this.#store.has(k)) this.#store.set(k, inner.get(k));\n    return this.#store.get(k);\n  }\n}\n```\n\n这里出现了哪两个概念？",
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
    "question": "```\nclass Profile {\n  updateName(n) {}\n  renderAvatar() {}\n  syncToCrm() {}\n  sendPush() {}\n}\n```\n\n哪种重构能提高内聚？",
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
    "question": "```\nclass Button {\n  onClick: (() => void)[] = [];\n  on(fn) { this.onClick.push(fn); }\n  click() { this.onClick.forEach(fn => fn()); }\n}\n```\n\n为什么这能降低耦合？",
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
    "question": "```\nclass Api {\n  get(path) { return this.client.request(\"GET\", path); }\n  post(path, body) { return this.client.request(\"POST\", path, body); }\n}\n```\n\nApi 在这里扮演什么角色？",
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
    "question": "```\nclass Calc {\n  getDiscount(c) {\n    if (c.count > 10) return 0.1;\n    if (c.vip) return 0.2;\n    return 0;\n  }\n  sendEmail(c) {}\n}\n```\n\n哪个坏味道和重构相匹配？",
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
    "question": "```\nclass Settings {\n  parseConfig() {}\n  connectDb() {}\n  renderMenu() {}\n  sendAnalytics() {}\n}\n```\n\n最接近的反模式是哪个？",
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
    "question": "```\nclass Auth {\n  login(u) {\n    const api = new RemoteApi();\n    return api.verify(u);\n  }\n}\n```\n\n为什么它难以做单元测试？",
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
    "question": "```\ninterface Payment {\n  capturing(): boolean;\n  amount(): number;\n}\nclass Order {\n  pay(p: Payment) { if (!p.capturing()) throw new Error(\"unpaid\"); }\n}\n```\n\n这段代码建模了什么？",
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
    "question": "```\nclass SendWelcome {\n  constructor(private mailer: Mailer) {}\n  execute(email) { this.mailer.send(email); }\n}\n```\n\n这体现了哪一层职责？",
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
    "question": "```\nclass List extends Component {\n  render() {\n    return <ul>{this.props.items.map((x, i) =>\n      <li key={i}>{this.props.renderItem(x)}</li>)}</ul>;\n  }\n}\n```\n\nrenderItem 体现了哪种 SOLID 思想？",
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
    "question": "下列哪一项是代码坏味道的经典例子？",
    "options": [
      "一个做了很多无关事情的长方法",
      "通过的单元测试",
      "有文档的公共 API",
      "不可变的值对象"
    ],
    "correctIndex": 0,
    "explanation": "长方法是经典的代码坏味道：一个表面症状，可能指向隐藏的职责和更深的设计问题。长方法或霰弹式修改这类坏味道标记的是值得调查和重构的位置，而不是确定的缺陷。",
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
    "question": "```\nclass Report {\n  build(data) { /* format rows */ }\n  email(address) { /* send SMTP */ }\n  archive() { /* write to storage */ }\n}\n```\n\n违反了哪个原则？什么重构可以修复它？",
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
    "question": "```\nclass Shipping {\n  cost(order) {\n    if (order.type === \"air\") return 10;\n    if (order.type === \"sea\") return 4;\n  }\n}\n```\n\n引入第三种运输类型时会出什么问题？",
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
    "question": "```\nclass Collection {\n  add(x) { this.items.push(x); }\n}\nclass FixedCollection extends Collection {\n  add(x) { throw new Error(\"frozen\"); }\n}\n```\n\n这段代码说明了什么？",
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
    "question": "```\ninterface Worker {\n  work(): void;\n  eat(): void;\n  sleep(): void;\n}\nclass Robot implements Worker { work() {} eat() {} sleep() {} }\n```\n\n违反了哪个原则？",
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
    "question": "```\nclass Orders {\n  constructor() {\n    this.db = new PostgresDb();\n  }\n}\n```\n\n哪种重构最能体现 DIP？",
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
    "question": "```\nclass Helper {\n  parseCsv(text) {}\n  rotateImage(img) {}\n  hashPassword(pwd) {}\n  connectToDb() {}\n}\n```\n\n最明显的设计问题是哪个？",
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
    "question": "```\nclass Cart {\n  total() { return this.db.query(\"SELECT price FROM items\") * 1.2; }\n}\n```\n\n哪种重构最能降低耦合？",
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
    "question": "```\ninterface Notifier {\n  send(message: string): void;\n}\nclass EmailNotifier implements Notifier { send(m) {} }\n```\n\n这个接口提供了什么？",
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
    "question": "```\nclass Wallet {\n  balance = 0;\n  withdraw(n) { this.balance -= n; }\n}\nlet w = new Wallet();\nw.balance = -100;\n```\n\n破坏了哪个原则？",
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
    "question": "```\nclass Bird {\n  fly() { return \"flying\"; }\n}\nclass Penguin extends Bird {\n  fly() { throw new Error(\"cannot fly\"); }\n}\n```\n\n这说明了哪种问题？",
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
    "question": "```\nclass Engine { start() {} }\nclass Car {\n  constructor(engine) { this.engine = engine; }\n  start() { this.engine.start(); }\n}\n```\n\n这段代码说明了什么？",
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
    "question": "```\ninterface Shape { area(): number; }\nclass Circle implements Shape { area() { return 3.14; } }\nclass Square implements Shape { area() { return 4; } }\nconst s: Shape = new Circle();\ns.area();\n```\n\n这里说明了什么？",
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
    "question": "```\ninterface Cache {\n  get(k: string): string;\n  set(k: string, v: string): void;\n  clear(): void;\n}\n```\n\n这个接口定义了什么？",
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
    "question": "```\nclass Service {\n  constructor(clock) { this.clock = clock; }\n  isExpired(t) { return this.clock.now() > t; }\n}\nconst s = new Service(new Clock());\n```\n\n注入时钟的用途是什么？",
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
    "question": "```\nabstract class Dialog {\n  abstract createButton(): Button;\n  render() { this.createButton().draw(); }\n}\nclass WebDialog extends Dialog {\n  createButton() { return new WebButton(); }\n}\n```\n\n这里用的是哪种模式？",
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
    "question": "```\ninterface Sort { run(items) {} }\nclass QuickSort implements Sort { run(items) {} }\nclass MergeSort implements Sort { run(items) {} }\nclass Table {\n  constructor(sort) { this.sort = sort; }\n}\n```\n\n这里是哪种模式？",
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
    "question": "```\nclass Subject {\n  listeners = [];\n  subscribe(fn) { this.listeners.push(fn); }\n  emit(v) { this.listeners.forEach(fn => fn(v)); }\n}\n```\n\n这里用的是哪种模式？",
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
    "question": "```\ninterface Reader { read(): string; }\nclass LegacyApi { fetchXml() { return \"<xml/>\"; } }\nclass LegacyAdapter implements Reader {\n  read() { return this.api.fetchXml(); }\n}\n```\n\n使用了哪种模式？",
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
    "question": "```\ninterface Stream { write(s): void; }\nclass FileStream implements Stream { write(s) {} }\nclass LoggingStream implements Stream {\n  constructor(inner) { this.inner = inner; }\n  write(s) { console.log(s); this.inner.write(s); }\n}\n```\n\n这里用的是哪种模式？",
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
    "question": "```\nabstract class Report {\n  build() { this.header(); this.body(); this.footer(); }\n  header() {}\n  footer() {}\n  abstract body(): void;\n}\n```\n\n这里用的是哪种模式？",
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
    "question": "```\nclass Translator {\n  constructor(db, cache, logger) {}\n  translate(text) {\n    const hit = this.cache.get(text);\n    const result = hit || this.db.lookup(text);\n    this.logger.log(text);\n    return result;\n  }\n}\n```\n\nTranslator 在这里起什么作用？",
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
    "question": "```\nclass Price {\n  value(item) {\n    let total = item.base;\n    if (item.tax) total += item.base * item.tax;\n    if (item.fee) total += item.fee;\n    return total;\n  }\n}\n```\n\n哪种改动是保持行为不变的重构？",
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
    "question": "```\nclass Processor {\n  run(o) {\n    a.update(o.x);\n    b.update(o.y);\n    c.update(o.z);\n    d.update(o.w);\n  }\n}\n```\n\n如果这种改动模式在许多类中重复，最可能的坏味道是什么？",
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
    "question": "```\nclass Invoice {\n  total(items, tax) { return items.reduce((a, i) => a + i, 0) * (1 + tax); }\n}\n```\n\n什么让它容易做单元测试？",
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
    "question": "```\ntype Result =\n  { ok: true; value: number } |\n  { ok: false; error: string };\nfunction show(r: Result) {\n  if (r.ok) return r.value;\n  return r.error;\n}\n```\n\n这段代码说明了什么？",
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
    "question": "```\nclass UserCard extends React.Component {\n  state = { data: null };\n  componentDidMount() { fetchUser(this.props.id).then(d => this.setState({ data: d })); }\n  render() { return this.props.renderCard(this.state.data); }\n}\n```\n\n哪种重构最符合 SRP？",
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
    "question": "```\nclass PlaceOrder {\n  constructor(db) { this.db = db; }\n  run(cmd) { this.db.query(\"INSERT INTO orders ...\"); }\n}\n```\n\n哪种改动最符合整洁架构？",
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
    "question": "```\nclass Money {\n  constructor(amount, currency) { this.amount = amount; this.currency = currency; }\n  add(other) { return new Money(this.amount + other.amount, this.currency); }\n}\n```\n\n这体现了哪个 DDD 概念？",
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
    "question": "```\nclass Invoice {\n  constructor() { this.gateway = new StripeGateway(); }\n  charge(amount) { return this.gateway.charge(amount); }\n}\n```\n\n为什么它难以做单元测试？什么能修复它？",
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
    "question": "```\nclass Application {\n  parseCsv() {}\n  sendEmail() {}\n  renderChart() {}\n  runSql() {}\n  handleHttp() {}\n}\n```\n\n这是哪种反模式？",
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
    "question": "```\nclass User {\n  constructor(name) { this.name = name; }\n  save() { db.save(this); }\n  toCsv() { return this.name + \",\"; }\n}\n```\n\n违反了哪个原则？",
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
    "question": "```\nclass Notifier {\n  send(user, channel) {\n    if (channel === \"sms\") return this.sms(user);\n    return this.email(user);\n  }\n}\n```\n\nOCP 友好的重构是什么？",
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
    "question": "```\nclass Counter {\n  inc() { this.value = this.value + 1; }\n}\nclass DownCounter extends Counter {\n  inc() { this.value = this.value - 1; }\n}\n```\n\nLSP 问题是什么？",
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
    "question": "```\nclass SimplePrinter {\n  print() {}\n  scan() { throw new Error(\"no scanner\"); }\n  fax() { throw new Error(\"no fax\"); }\n}\n```\n\n如果 Device 接口要求这三种方法全部实现，违反了哪个原则？",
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
    "question": "```\nclass UseCase {\n  constructor() { this.repo = new SqlUserRepo(); }\n}\n```\n\n哪个类应该拥有 UserRepo 抽象？",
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
    "question": "```\nclass Checkout {\n  pay(method, amount) {\n    if (method === \"card\") return card(amount);\n    if (method === \"cash\") return cash(amount);\n  }\n}\n```\n\n这段代码说明了什么？",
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
    "question": "```\nclass Store {\n  constructor() { this.subscribers = []; }\n  on(fn) { this.subscribers.push(fn); }\n  set(v) { this.value = v; this.subscribers.forEach(fn => fn(v)); }\n}\n```\n\n这里的耦合特征是什么？",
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
    "question": "```\nclass Logger {\n  write(msg) { console.log(msg); }\n}\nclass TimestampLogger {\n  constructor(inner) { this.inner = inner; }\n  write(msg) { this.inner.write(Date.now() + \" \" + msg); }\n}\n```\n\n哪种重构改进了设计？",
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
    "question": "```\nclass CheckoutFacade {\n  constructor(cart, payments, shipping, mailer) {}\n  place(order) {\n    this.cart.clear();\n    const id = this.payments.charge(order);\n    this.shipping.schedule(id);\n    this.mailer.confirm(id);\n  }\n}\n```\n\n这个类的主要好处是什么？",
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
    "question": "```\nclass EmailNormalizer {\n  normalize(email) {\n    return email.trim().toLowerCase();\n  }\n}\n```\n\n哪种测试最符合单元测试方法？",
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
    "question": "```\ninterface Repository {\n  get(id: string): Promise<Entity>;\n}\nclass Service {\n  constructor(private repo: Repository) {}\n  load(id: string) { return this.repo.get(id); }\n}\n```\n\n这段代码说明了什么？",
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
    "question": "```\nclass OrderReport {\n  calculateTax(order) { /* tax rules */ }\n  saveToDatabase(order) { /* persistence */ }\n  emailReport(order) { /* mailing */ }\n  render(order) { return this.calculateTax(order); }\n}\n```\n\n下列哪种重构最符合单一职责原则？",
    "options": [
      "在 render() 里再多塞些计算",
      "把计税、持久化、发送报告和渲染拆到各自的类中",
      "把所有方法都改成静态方法",
      "把订单存进全局变量"
    ],
    "correctIndex": 1,
    "explanation": "OrderReport 会因税率规则、存储方式、报告发送和呈现方式的变化而改变——四种变更理由。把每项职责拆到各自的类中，每个类就只剩一种变更理由。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "```\nclass TransferMoney {\n  constructor(db) { this.db = db; }\n  run(cmd) {\n    this.db.query(\"UPDATE accounts SET ...\");\n  }\n}\n```\n\n主要架构问题是什么？",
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
    "question": "```\nclass Order {\n  id: string;\n  status = \"new\";\n  ship() { this.status = \"shipped\"; }\n}\n```\n\nOrder 最能代表哪个 DDD 概念？",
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
    "question": "```\nclass PriceService {\n  total(cart) {\n    const tax = new TaxCalculator().for(cart);\n    const fee = new Gateway().fee();\n    return cart.sum() + tax + fee;\n  }\n}\n```\n\n为什么它难以在测试中隔离？",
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
    "question": "```\nclass Utils {\n  static format() {}\n  static validate() {}\n  static connect() {}\n  static render() {}\n  static send() {}\n}\n```\n\n最明显的反模式是哪个？",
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
    "question": "```\nclass Cart {\n  total(items) {\n    let sum = 0;\n    for (const i of items) {\n      if (i.active) sum += i.price;\n    }\n    return sum;\n  }\n}\n```\n\n哪种改动是保持行为不变的重构？",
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
    "question": "```\nclass Order {\n  calculateTotal() { /* tax, shipping, and discount logic in one method */ }\n}\n```\n\n哪种坏味道与最合适的重构相匹配？",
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
    "question": "```\nclass Notifier {\n  constructor() { this.client = new MailClient(); }\n}\n```\n\n哪种改动体现了依赖注入？",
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
    "question": "```\nclass Formatter {\n  constructor(strategy) { this.strategy = strategy; }\n  format(value) { return this.strategy(value); }\n}\nconst csv = new Formatter(v => v.join(\",\"));\n```\n\n这段代码说明了什么？",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "在 Robert Martin 以参与者为核心的 SRP 表述中，什么才算“变更的原因”？",
    "options": [
      "某个参与者（利益相关者群体）提出变更，要求该模块的行为不同",
      "需要编辑的任意一行代码",
      "公共方法签名的任意变更",
      "该模块所触及的每一个不同的数据库表"
    ],
    "correctIndex": 0,
    "explanation": "SRP 以参与者为导向：如果两个不同群体为不同关注点提出变更，这些关注点就应属于不同的模块。行数或表数只是代理指标，不是判断标准。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "一个模块被计费团队、支持团队和合规团队变更，各自为了互不相关的政策。最可能出现哪种 SRP 问题？",
    "options": [
      "它太短，难以维护",
      "它有多个参与者，因此有多个变更原因",
      "它缺少基类",
      "它一定使用了过多接口"
    ],
    "correctIndex": 1,
    "explanation": "不同参与者把模块朝不同方向拉扯，正是以参与者为核心的 SRP 症状。大小和接口数量本身并不能证明违反 SRP。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "为所有可想见的变化都引入抽象、激进地追求 OCP，会付出什么实际代价？",
    "options": [
      "抽象保证程序运行得更快",
      "以后再也不能添加新变体",
      "间接层和投机式设计会让代码比它本应吸收的变更更难理解",
      "没有继承就无法测试"
    ],
    "correctIndex": 2,
    "explanation": "OCP 用修改风险换取抽象复杂度，因此应把它用在变化真实存在的地方（例如由测试覆盖的接缝之后），而不是到处投机地套用。它本身并不会改变运行时速度，也不会禁止以后变更。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "在 TypeScript 中，哪种机制最直接地让 OCP 无需类层次结构即可应用？",
    "options": [
      "每次添加标签时都编辑中央 switch",
      "把每个处理器都做成全局单例",
      "禁止调用方传入新变体",
      "可判别联合加上按标签键控的处理器注册表，通过新增条目进行扩展"
    ],
    "correctIndex": 3,
    "explanation": "新行为作为新的注册表条目或处理器对象加入，而不是编辑稳定的分发代码。每次添加标签都必须编辑的中央 switch，正是 OCP 要避免的修改。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "abstraction"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "在 LSP 的契约设计规则下，子类型对基类方法的前置条件可以做什么？",
    "options": [
      "它不得强化前置条件：必须接受基类接受的每一个输入（至少同样多）",
      "只要记录说明，它可以要求更窄的输入",
      "它必须拒绝自己子类包的输入",
      "它可以增加一个必填的第二个参数"
    ],
    "correctIndex": 0,
    "explanation": "强化前置条件会破坏可替换性，因为依赖基类契约的调用方可能会传入如今被拒绝的输入。子类型可以放宽接受的输入，但不能收窄。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "子类型必须保持什么不变量，才能满足 LSP 的历史约束？",
    "options": [
      "它必须允许基类禁止的额外历史，且调用方能察觉这种允许",
      "在基类上合法的调用序列必须保持合法、保持其不变量，并以相同的可观察方式运行",
      "它必须以不同方式重新排列方法调用",
      "它必须暴露新的公共可变字段"
    ],
    "correctIndex": 1,
    "explanation": "历史约束规定，子类型不能通过调用序列做基类不允许的事情。只有当基类合法的历史仍按承诺表现时，额外能力才没有问题。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "基类 `Storage.save` 承诺存储任意有效记录或抛出 `StorageError`。某子类改为抛出 `NetworkDown`。这违反了哪项 LSP 契约？",
    "options": [
      "它用了继承而不是组合",
      "它返回了一个 Promise",
      "它把承诺的异常类型换成了未记录的异常类型，基类契约的调用方无法处理它",
      "它在注释里记录了该错误"
    ],
    "correctIndex": 2,
    "explanation": "针对基类编写的调用方只能预见已记录的失败模式。替换为未记录的异常会破坏后置条件/失败契约，哪怕正常路径能工作。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "interfaces"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "为什么 ISP 在编译时同样重要，而不仅是运行时行为？",
    "options": [
      "接口会拖慢方法分发",
      "小接口无法多态地实现",
      "TypeScript 会在运行时擦除接口",
      "当臃肿的接口变更时，即使是它们从未调用的方法，客户端也必须重新编译（或重新依赖）"
    ],
    "correctIndex": 3,
    "explanation": "臃肿接口会制造人为的编译时依赖：任意变更都会迫使每个实现者和客户端重新构建。按角色划分的接口缩小了这种依赖面。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "“每个客户端角色一个接口”的思想（接口构建器模式）是什么？",
    "options": [
      "每个消费上下文都声明它实际需要的窄接口，实现者同时满足其中几个",
      "把所有客户端需求合并成一个共享接口",
      "客户端在运行时通过反射构建接口",
      "每个类恰好每个方法对应一个接口"
    ],
    "correctIndex": 0,
    "explanation": "消费者定义自己使用的操作；单个实现者可以结构性地满足许多小型角色接口。这是 ISP 从客户端一侧的应用，在结构化类型系统中很常见。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "在 DIP 中，“细节”与“策略”的区别是什么？",
    "options": [
      "细节是私有字段；策略是公共方法",
      "策略是业务规则（做什么）；细节是用来实现它的可替换机制（数据库、时钟、网络）",
      "细节是任何遗留代码；策略是新代码",
      "策略是接口；细节是类"
    ],
    "correctIndex": 1,
    "explanation": "DIP 要求策略模块依赖于其所需细节的抽象，扭转了策略指向具体机制的通常箭头方向。仅有接口并不能决定哪一方是策略。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "abstraction"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "为什么 DIP 依赖于其抽象的实现者遵守 LSP？",
    "options": [
      "没有继承，抽象就无法存在",
      "所有实现必须共享同一个构造函数",
      "接入抽象之后的任意实现都必须能安全地替换其他实现",
      "DIP 禁止运行时替换"
    ],
    "correctIndex": 2,
    "explanation": "只有当可互换的实现都按抽象承诺的方式表现时，倒置才有意义；违反 LSP 的实现无论依赖箭头指向哪里都会破坏客户端。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "lsp"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "哪类内聚等级最低，其中元素仅因处于同一任意分组而相关（例如同一周执行）？",
    "options": [
      "功能内聚",
      "通信内聚",
      "顺序内聚",
      "偶然内聚"
    ],
    "correctIndex": 3,
    "explanation": "偶然内聚最弱，因为元素之间没有真实目的、数据流或时序关系。功能内聚中每个元素都为同一任务贡献，因此等级最高。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "模块中的两个方法共享同一数据结构，通常按固定顺序一起调用。这说明该模块具有什么特点？",
    "options": [
      "至少是通信/顺序内聚：共享数据与顺序把元素联系在一起",
      "文本内聚，仅因为处于同一文件中",
      "没有关系的偶然内聚",
      "必须删除的负内聚"
    ],
    "correctIndex": 0,
    "explanation": "共享相同输入数据（通信内聚）或把输出送入下一步（顺序内聚）都表明内聚高于偶然等级。单纯同处一个文件说明不了什么。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "传入耦合和传出耦合分别衡量包的什么？",
    "options": [
      "传入耦合：代码行数；传出耦合：测试数量",
      "传入耦合：有多少外部包依赖它；传出耦合：它依赖多少个包",
      "传入耦合：继承深度；传出耦合：内聚",
      "传入耦合：运行时延迟；传出耦合：编译时间"
    ],
    "correctIndex": 1,
    "explanation": "传入耦合是入向依赖（扇入），传出耦合是出向依赖（扇出）。传入耦合高的包被广泛依赖，所以变更它的影响也会广泛涟漪。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "内容耦合被认为是最严重的耦合形式。内容耦合中发生了什么？",
    "options": [
      "两个模块共享一个已发布的接口",
      "两个模块只交换不可变值",
      "一个模块直接修改或伸入另一个模块的内部数据或代码",
      "两个模块只在运行时链接"
    ],
    "correctIndex": 2,
    "explanation": "伸入另一模块内部（其私有表示）比印记耦合或数据耦合更糟，因为任何内部变更都会破坏入侵者。共享接口相比之下要松散得多。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "anti-patterns"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "当低层细节泄漏到高层 API 时，“抽象层级”问题是什么？",
    "options": [
      "API 变得太短",
      "代码编译得太快",
      "调用方必须写更多单元测试",
      "客户端被迫推理并依赖该细节，违背了抽象的目的"
    ],
    "correctIndex": 3,
    "explanation": "泄漏的抽象让客户端依赖实现机制（SQL 字符串、线缆格式），于是细节再也不能自由变更。把细节隐藏在能力之后是解决办法。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Parnas 的信息隐藏（封装背后的思想）主张每个模块应隐藏哪种选择？",
    "options": [
      "最可能变更的设计决策，只向外部暴露稳定的接口",
      "每个方法体，改为暴露原始字段",
      "只隐藏其导入，为测试暴露内部",
      "隐藏类名，暴露其他一切"
    ],
    "correctIndex": 0,
    "explanation": "把易变决策（表示、算法）隐藏在稳定边界之后，使其可以变更而不产生涟漪。任意隐藏东西却暴露状态，则违背了目的。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "脆弱基类问题是什么？",
    "options": [
      "基类总是比组合慢",
      "基类的变更会悄悄破坏那些重写过或隐式依赖其行为的子类",
      "子类不能有自己的构造函数",
      "继承要求所有方法都必须是公共的"
    ],
    "correctIndex": 1,
    "explanation": "子类常依赖基类未规定的行为（哪个方法调用哪个方法），所以基类变更会无形地破坏它们。组合避免了这种白盒耦合。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "refactoring"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "为什么让 Ellipse 成为 Circle 的子类是经典的 LSP 陷阱？",
    "options": [
      "圆没有面积公式",
      "Ellipse 需要自己的颜色属性",
      "Circle 的契约允许独立改变宽和高；Ellipse 在保持单一半径时无法履行这一点",
      "子类不得添加方法"
    ],
    "correctIndex": 2,
    "explanation": "Circle 上独立的 setWidth/setHeight 无法被只有一个半径的椭圆履行，于是替换会破坏调用方预期。几何上的“是”直觉与行为契约并不匹配。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "lsp"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "为什么继承被称为白盒复用，而组合被称为黑盒复用？",
    "options": [
      "继承比组合编译得更快",
      "黑盒复用禁止使用接口",
      "白盒复用只使用私有字段",
      "继承要求了解基类内部才能安全重写；组合只使用协作者的公共接口"
    ],
    "correctIndex": 3,
    "explanation": "继承子类会耦合到实现细节（自调用、不变量），而被组合的协作者仅通过其公共契约使用。这就是组合更适合复用的原因。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "inheritance"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "子类型多态与参数多态有何区别？",
    "options": [
      "子类型多态：某种类型对象被用在期望另一种类型的地方，分发选择其行为；参数多态：一个泛型定义适用于许多类型",
      "子类型多态使用泛型；参数多态使用继承",
      "它们是完全相同的概念",
      "参数多态要求虚方法"
    ],
    "correctIndex": 0,
    "explanation": "子类型（包含）多态依赖类型层次和动态分发；参数多态（泛型）让单个定义可实例化为许多类型，而无需层次结构。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "多态如何支持调用点处的 OCP？",
    "options": [
      "多态会自动写出新的子类型",
      "调用点依赖抽象，因此新子类型添加行为时无需修改调用点",
      "新子类型必须编辑调用点",
      "多态免除了对抽象的需要"
    ],
    "correctIndex": 1,
    "explanation": "依赖抽象可让新实现接入现有客户端代码之后。若客户端按具体类型分支，多态便无法带来这种开放性。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "ocp"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "“面向接口编程，而非面向实现”主要获得哪种性质？",
    "options": [
      "每个方法都变成静态的",
      "任何地方都不再需要继承",
      "当实现被另一个遵守同一契约的实现替换时，客户端仍可正常工作",
      "编译时间总是改善"
    ],
    "correctIndex": 2,
    "explanation": "依赖契约而非具体类，才允许替换、测试替身和 OCP。它本身不会消除继承，也不会改变编译速度。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "setter 注入与构造器注入相比，主要权衡是什么？",
    "options": [
      "setter 注入总是更快",
      "构造器注入不能与接口一起使用",
      "setter 注入强制不可变性",
      "setter 注入允许可选/迟到的依赖，但可能留下一个部分初始化的对象；构造器注入保证必需依赖存在"
    ],
    "correctIndex": 3,
    "explanation": "构造器注入使必需协作者在创建时强制且显式。setter 注入对可选依赖更灵活，却可能因忘记调用某个 setter 而让对象不可用。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "服务定位器反模式与依赖注入有何不同？",
    "options": [
      "组件从全局注册表拉取自己的依赖，因此其真实需求在运行时之前被隐藏",
      "定位器通过构造器注入",
      "服务定位只不过是构造器注入的另一名称",
      "定位器像 DI 一样在编译时检查"
    ],
    "correctIndex": 0,
    "explanation": "使用定位器时，类并不声明自己需要什么；缺失的注册会在运行时失败。DI 则在组件自身签名中显式声明依赖。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "anti-patterns"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "工厂方法与按类型名切换的简单静态工厂函数有何不同？",
    "options": [
      "它们是完全相同的模式",
      "工厂方法把具体产品的选择推迟给重写创建方法的子类；静态版本把 switch 集中在一处",
      "静态工厂总是使用继承",
      "工厂方法禁止返回接口"
    ],
    "correctIndex": 1,
    "explanation": "工厂方法中创建者把实例化委派给子类，因此新产品以新子类的形式到来（对 OCP 友好）。中央 switch 则必须为每个新类型编辑。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "ocp"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "带参数的工厂方法变体增加了什么？",
    "options": [
      "每个产品都要第二个基类",
      "产品的全局变量",
      "创建方法接收参数以标识要构建哪个产品变体，而创建者类仍不知道具体类",
      "强制单例产品"
    ],
    "correctIndex": 2,
    "explanation": "参数化允许一个工厂方法在相关产品之间选择（例如按类或键），而调用方无需命名具体类。这是关于由谁/什么决定具体类型的变体。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "除了 OCP，Strategy 对算法测试有什么好处？",
    "options": [
      "算法再也无法测试",
      "测试必须一次实例化所有策略",
      "Strategy 取代了断言的需要",
      "每个算法都可用简单输入孤立地做单元测试，无需构造使用它的上下文"
    ],
    "correctIndex": 3,
    "explanation": "把可变算法隔离在接口之后，使其可独立测试，并在上下文测试中可替换。只有一个方法的纯 Strategy 对象也常充当测试替身的插槽。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "unit-testing"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Strategy 与 State 虽然都委派给可互换对象，主要区别是什么？",
    "options": [
      "Strategy 通常强调由客户端/上下文选择算法；State 强调随对象内部状态而变化的行为",
      "State 从不使用接口",
      "Strategy 总是使用继承",
      "结构上毫无区别"
    ],
    "correctIndex": 0,
    "explanation": "结构上它们看起来相似，意图不同：State 对象通常了解并转换上下文，策略通常是外部选定的无状态算法。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "polymorphism"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Observer 实现中 push 与 pull 的区别是什么？",
    "options": [
      "push 使用继承；pull 使用组合",
      "push：主题在通知中发送新数据；pull：观察者向主题查询变更了什么",
      "push 只通知一个观察者；pull 通知全部",
      "pull 轮询运行在定时器线程上"
    ],
    "correctIndex": 1,
    "explanation": "push 可能因发送不需要的数据浪费带宽，但观察者无需回引；pull 让观察者选择性地获取，却把它们耦合到主题的查询 API 上。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "如果忘记取消订阅，Observer 常见什么生命周期 bug？",
    "options": [
      "主题再也不能通知",
      "所有通知都变成同步的",
      "观察者在完成之后（或消亡之后）仍保持注册，泄漏内存并收到陈旧通知",
      "接口必须重新生成"
    ],
    "correctIndex": 2,
    "explanation": "持有对观察者的强引用会让它们存活并发射。显式取消订阅（或弱引用）是正确使用 Observer 的一部分，不是可选项。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "anti-patterns"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "类适配器与对象适配器有何区别？",
    "options": [
      "类适配器使用组合；对象适配器使用继承",
      "对象适配器无法实现新接口",
      "类适配器只能用于没有多重继承的语言",
      "类适配器继承被适配者以复用其实现；对象适配器组合/包装它并委派"
    ],
    "correctIndex": 3,
    "explanation": "对象（组合）适配器通常更受欢迎，因为它们只占用一个继承或接口槽位，且可适配任意实现。类适配器还把被适配者内部暴露给子类。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "为什么 Decorator 特性可以任意顺序组合，而不必每个特性一个子类？",
    "options": [
      "每个包装器实现同一接口，因此包装器可按任意组合堆叠在核心对象周围",
      "装饰器自动合并为一个组合子类",
      "顺序从不重要，任意堆叠都等价",
      "装饰器复制被包装对象的源代码"
    ],
    "correctIndex": 0,
    "explanation": "同接口包装器的组合可从少数可复用包装器产生指数级组合。顺序在语义上可能重要（缓存包在日志外不同于日志包在缓存外），所以堆叠须有意选择。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Adapter 与 Decorator 虽然都包装对象，意图上有何区别？",
    "options": [
      "Adapter 添加行为；Decorator 转换接口",
      "Adapter 把不兼容接口转为期望的接口；Decorator 保持同一接口并添加职责",
      "Decorator 要求继承，Adapter 禁止继承",
      "意图上毫无区别"
    ],
    "correctIndex": 1,
    "explanation": "Adapter 回答“这不契合”，Decorator 回答“这需要额外行为”。两者都委派，但被包装接口的兼容性是判别标准。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "decorator"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "在模板方法中，钩子方法是什么？",
    "options": [
      "每个子类都必须重写的方法",
      "客户端调用的公共入口点",
      "带默认（通常为空）实现的可选步骤，子类可重写它来自定义算法",
      "基类上的静态方法"
    ],
    "correctIndex": 2,
    "explanation": "钩子让子类改变骨架的一部分，而不必实现每一步；与之相对，基本操作是抽象的、必须实现的。模板方法本身编排它们的顺序。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "结构上，模板方法与 Strategy 有何不同？",
    "options": [
      "模板方法使用组合；Strategy 使用继承",
      "Strategy 在基类中固定算法顺序",
      "模板方法要求每步一个接口",
      "模板方法通过继承钩子在固定算法内部改变步骤；Strategy 通过组合在运行时换掉整个算法对象"
    ],
    "correctIndex": 3,
    "explanation": "模板方法是白盒、基于层次结构的；Strategy 是黑盒组合，上下文把可变算法整体委派给运行时选定的协作者。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "strategy"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Facade 常被误认为子系统的替代品。它实际是什么？",
    "options": [
      "子系统前方的高层入口点；子系统仍在，需要的人仍可直接使用它",
      "删除子系统的完整重写",
      "强制所有客户端使用的单方法接口",
      "包裹每个子系统类的继承包装器"
    ],
    "correctIndex": 0,
    "explanation": "Facade 简化常见路径，但并不禁止直接使用子系统。替换子系统是迁移，不是该模式的作用。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Facade 在意图上与 Adapter 有何不同？",
    "options": [
      "Facade 转换接口；Adapter 隐藏许多类",
      "Facade 为许多协作部分创建新的更简单接口；Adapter 把一个已有接口转成期望接口",
      "Facade 要求基类",
      "Adapter 总是把许多子系统简化为一个"
    ],
    "correctIndex": 1,
    "explanation": "Facade 通常是你自身子系统的新抽象（为简洁而设计），而 Adapter 翻译外部/不兼容接口（为兼容而设计）。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "adapter"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "为什么“先让变更变容易，再做容易的变更”（Kent Beck）是一种重构纪律？",
    "options": [
      "重构必须由独立团队完成",
      "应先加功能，再考虑任何重构",
      "先做结构重构（不改变行为），使功能变更成为小型局部编辑，而不是两者混在一起",
      "行为变更才是重构的定义"
    ],
    "correctIndex": 2,
    "explanation": "把结构变更与行为变更分开，可让每一步都由测试验证。两者同时进行会使失败难以归因。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "重构文化中“规则三”（rule of three）准则是怎样的？",
    "options": [
      "只重构有三个方法的类",
      "每个想法必须经三人评审",
      "函数测试之前至少要有三个调用方",
      "重复到第二次出现时容忍；到第三次时提取共享抽象"
    ],
    "correctIndex": 3,
    "explanation": "等到第三个相似出现才提取抽象，可避免因偶然相似而过早抽象（错误抽象问题）。这是启发式规则，不是硬规则。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "基本类型痴迷描述的是滥用原始基本类型而非小型领域类型。哪个例子最贴切？",
    "options": [
      "Money 值在各处以单独的 amount:number 与 currency:string 参数传递且容易颠倒",
      "方法很多的类",
      "很长的继承链",
      "没有测试的方法"
    ],
    "correctIndex": 0,
    "explanation": "用裸基本类型表示概念会丢失不变量（币种不匹配、顺序颠倒），而小型 Money 类型能强制这些不变量。这种坏味关乎缺少领域建模，而非大小。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "霰弹式修改（一次变更迫使多处编辑）与哪种坏味互为镜像？",
    "options": [
      "长参数列表",
      "发散式变更：一个模块为许多不同原因而变更",
      "死代码",
      "懒惰类"
    ],
    "correctIndex": 1,
    "explanation": "发散式变更把许多原因集中在一处；霰弹式修改把一个原因分散到许多处。两者都源于职责错位。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "在模块层面，哪种坏味是“一个类有许多不相关的职责，因此为许多原因而变更”？",
    "options": [
      "特性依恋",
      "消息链",
      "发散式变更（类层面的低内聚）",
      "投机性泛化"
    ],
    "correctIndex": 2,
    "explanation": "被许多参与者/原因拉扯的类就是发散式变更，是低内聚/SRP 违反在类层面的表现。特性依恋指过度使用另一对象的数据。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "为什么像 a.getB().getC().getD() 这样的长链是一种坏味（消息链/火车残骸）？",
    "options": [
      "链在运行时总是更慢",
      "链只破坏最终对象的封装",
      "链无法测试",
      "调用方依赖若干对象的内部导航，与其结构耦合"
    ],
    "correctIndex": 3,
    "explanation": "每一环都让调用方依赖前一对象的内部，所以重构任何一跳都会破坏客户端。用“告诉而非询问”或在第一个对象上加方法可去掉长链。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "FIRST 的各个字母要求好的单元测试套件具备什么？",
    "options": [
      "快速、独立（隔离/与顺序无关）、可重复、自验证、及时（随写随测）",
      "正式、集成、回归、静态、彻底",
      "频繁、埋点、随机、共享状态、临时",
      "扁平、即时、远程、缓慢、平凡"
    ],
    "correctIndex": 0,
    "explanation": "FIRST 概括了让单元测试保持有用的实际性质：反馈快、测试间无耦合、结果确定、通过/失败明确、测试随代码一起编写。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "为什么 mock 每个内部协作者的测试本身常是坏味？",
    "options": [
      "mock 总是比真实对象运行慢",
      "它们钉死实现交互，无害重构也会破坏测试，即使行为未变",
      "mock 不能与 DIP 一起使用",
      "mock 使断言不再需要"
    ],
    "correctIndex": 1,
    "explanation": "过度 mock 测试的是布线而非可观察行为，会产生抗拒重构的脆弱测试。应优先在边界上测试行为，只 mock 真正的外部因素。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "anti-patterns"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "哪种 TypeScript 手段最能表达支付结果的“让无效状态不可表示”？",
    "options": [
      "两个都可能同时设置的 optional 字段",
      "带布尔标志且两个字段恒在的类",
      "判别联合：成功分支携带收据，失败分支携带错误，绝不同时出现",
      "用 `as any` 转换未知输入"
    ],
    "correctIndex": 2,
    "explanation": "判别联合让类型系统排除不可能的组合（没有失败却同时有收据和错误）。标志加双字段的类允许编译器无法拒绝的无效状态。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "在 React 里，哪种拆分最能对“加载用户并渲染个人资料”的页面应用 SRP？",
    "options": [
      "一个组件同时获取数据、格式化日期并渲染所有标记",
      "只负责渲染的组件，取数放在全局 CSS 里",
      "把个人资料按字母拆成几十个文件",
      "数据 hook/组件负责获取用户，展示型组件只渲染给定的用户"
    ],
    "correctIndex": 3,
    "explanation": "把数据获取与渲染分开，使每部分只有一个变更原因（API 形状与布局）。单个巨型组件会因任一原因变更，违反 SRP。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "在整洁架构中，边界上的“端口”与“适配器”分别是什么？",
    "options": [
      "端口是内层定义的接口（被驱动/驱动方）；适配器在外层技术（数据库、网络、队列）中实现它",
      "端口是 TCP 套接字；适配器是电源插头",
      "端口只用于网络代码",
      "适配器必须继承实体"
    ],
    "correctIndex": 0,
    "explanation": "端口是内侧拥有的边界接口；适配器是外层实现。由于内层代码定义端口、外层代码实现端口，依赖箭头指向内侧（架构尺度的 DIP）。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "在整洁架构中，企业业务规则（实体）相对于应用用例处于何处？",
    "options": [
      "用例是实体内部的方法",
      "实体持有与任何用例无关的领域规则；用例（应用业务规则）编排实体并向内依赖它们",
      "实体依赖数据库 schema",
      "两层都依赖网络框架"
    ],
    "correctIndex": 1,
    "explanation": "实体是最内层、最稳定的规则；用例依赖实体，但实体对用例、持久化和框架一无所知。这种仅向内的依赖是该架构的核心规则。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "ddd"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "```\nclass LibraryBook {\n  borrow(member) {}\n  fineFor(daysLate) {}\n  sendOverdueEmail(member) {}\n  printCatalogueCard() {}\n}\n```\n\n哪种 SRP/内聚重构最合适？",
    "options": [
      "添加包含全部四个方法的 LibraryBookInterface",
      "让 LibraryBook 继承 Member",
      "把借阅、罚款计算、通知和卡片打印提取为独立的聚焦协作者",
      "把四个方法都移到静态辅助函数里"
    ],
    "correctIndex": 2,
    "explanation": "该类会因借阅规则、罚款政策、消息发送和打印等原因变更，因此应按参与者/关注点拆分。列举一切的接口或静态辅助函数仍保留同样的混合职责。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "```\nclass TicketPricer {\n  price(kind, base) {\n    if (kind === 'child') return base * 0.5;\n    if (kind === 'senior') return base * 0.7;\n    return base;\n  }\n}\n```\n\n如何在不编辑 TicketPricer 的情况下添加“学生”票价？",
    "options": [
      "在 price 内添加第三个 if 分支",
      "为每种票价子类化 TicketPricer",
      "把 price 改成静态方法",
      "注入按 kind 选择的定价策略；添加 StudentPricing 实现"
    ],
    "correctIndex": 3,
    "explanation": "为每种票价编辑 price，正是 OCP 警示的修改。按票价种类划分的策略（由注册表选择）以新代码添加学生票价。对定价器子类化仍要编辑调用方的构造。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "```\nclass Account {\n  deposit(amount) { this.balance += amount; }\n}\nclass LockedAccount extends Account {\n  deposit(amount) { throw new Error('deposits disabled'); }\n}\nfunction fund(a: Account) { a.deposit(10); }\n```\n\n什么坏了？",
    "options": [
      "LSP：fund 依赖 Account 的契约，而 LockedAccount 拒绝履行该契约",
      "SRP：Account 有两个职责",
      "ISP：Account 的接口太大",
      "DIP：fund 依赖抽象"
    ],
    "correctIndex": 0,
    "explanation": "fund 接受任意 Account 并存款，但 LockedAccount 对基类合法的调用抛错。这是替换失败，与接口大小或依赖方向无关。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "```\ninterface Vehicle {\n  drive(): void;\n  sail(): void;\n  fly(): void;\n}\nclass Truck implements Vehicle {\n  drive() {}\n  sail() { throw new Error('no'); }\n  fly() { throw new Error('no'); }\n}\n```\n\nISP 的修复办法是什么？",
    "options": [
      "把 Truck 做成抽象类",
      "拆为 Drivable、Sailable 和 Flyable 角色接口；Truck 只实现 Drivable",
      "给 Truck 添加 fly 和 sail 方法",
      "把 Vehicle 重命名为 Transport"
    ],
    "correctIndex": 1,
    "explanation": "Truck 被迫为自己没有的能力留桩，正是臃肿接口的症状。角色接口让 Truck 只承诺驾驶。把类做成抽象对具体客户端没有帮助。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "```\nclass ReportMailer {\n  send(text) {\n    const smtp = new SmtpClient('mail.example.com');\n    smtp.post(text);\n  }\n}\n```\n\n哪个变更应用了 DIP？",
    "options": [
      "每个测试中新建一个 SmtpClient",
      "让 ReportMailer 继承 SmtpClient",
      "注入 MailTransport 抽象；由调用方提供 SMTP 实现",
      "只把主机存在全局配置中"
    ],
    "correctIndex": 2,
    "explanation": "ReportMailer 当前自己决定具体传输方式，所以策略依赖细节。注入传输抽象可倒置这种依赖，并让测试使用假实现。继承客户端会把策略与细节绑得更紧。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "```\nclass Kit {\n  resizeImage(img) {}\n  encryptPassword(p) {}\n  pingServer() {}\n  formatPhone(n) {}\n}\n```\n\n这里哪种概念最弱？",
    "options": [
      "耦合：Kit 依赖过多接口",
      "多态：方法不能被重写",
      "封装：字段是私有的",
      "内聚：方法不共享目的、数据或主题，这是个大杂烩（发散/低内聚）类"
    ],
    "correctIndex": 3,
    "explanation": "不相关的工具方法放进一个类，就是偶然内聚。这里没有接口或字段，所以耦合/多态/封装的诊断不适用于这段代码。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "code-smells"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "```\nclass CheckoutTotal {\n  total(cart) {\n    return cart.items.reduce((s,i)=>s+i.price,0) * TaxRates.current().vat;\n  }\n}\n```\n\n什么使它难以孤立地做单元测试？",
    "options": [
      "它耦合到全局 TaxRates 单例，税率无法在每个测试中受控",
      "它用 reduce 而不是循环",
      "它根本没有接口",
      "它返回一个数字"
    ],
    "correctIndex": 0,
    "explanation": "全局单例意味着每个测试都暗中共享同一税率来源，无法替换为已知税率。注入税率提供者（DIP）可使计算与测试解耦。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "unit-testing"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "```\ninterface Clock {\n  now(): Date;\n}\nclass Stamp {\n  constructor(private clock: Clock) {}\n  stamp() { return this.clock.now().toISOString(); }\n}\n```\n\n依赖 Clock 给 Stamp 带来什么？",
    "options": [
      "它保证使用系统时钟",
      "它依赖于“当前时间”的抽象，测试可提供固定时钟",
      "它免除了对 Date 对象的需要",
      "它使 Stamp 成为单例"
    ],
    "correctIndex": 1,
    "explanation": "Stamp 从不指名具体时间源，因此测试中行为是确定的，生产中也可更换。依赖抽象是 DIP 的好处；单例/全局时钟会破坏这一点。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "```\nclass Thermostat {\n  target = 18;\n  setTarget(t) { if (t < 5 || t > 30) throw new Error('range'); this.target = t; }\n}\nconst th = new Thermostat();\nth.target = 99;\n```\n\n出现哪种封装问题，如何修复？",
    "options": [
      "setTarget 太短",
      "Thermostat 需要子类",
      "公共 target 绕过了范围检查；把它设为私有，只暴露 setTarget（如需再加 getter）",
      "错误信息应该更长"
    ],
    "correctIndex": 2,
    "explanation": "直接访问字段使 setTarget 强制的不变量失效。把字段私有化并保留受控访问器可恢复封装；其他选项都留着这个绕过入口。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "refactoring"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "```\nclass Instrument {\n  play() { return '...'; }\n}\nclass Drum extends Instrument {\n  play() { return 'bang'; }\n}\nfunction concert(i: Instrument) { return i.play(); }\nconcert(new Drum());\n\nconcert(new Drum()) 返回什么，这是什么概念？\n```",
    "options": [
      "'...' ——静态类型总是胜出",
      "错误：Drum 不是 Instrument",
      "什么都不返回：play 是私有的",
      "'bang' ——动态分发通过 Instrument 引用选择了 Drum.play（多态）"
    ],
    "correctIndex": 3,
    "explanation": "接收者的运行时类决定执行哪个重写，这是通过动态分发的子类型多态。静态类型决定可以调用什么，而不是哪个实现执行。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "polymorphism"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "```\nclass Brake {\n  stop() { return 'stopped'; }\n}\nclass Bike {\n  constructor(brake) { this.brake = brake; }\n  stop() { return this.brake.stop(); }\n}\nconst bike = new Bike(new Brake());\n```\n\nBike 与 Brake 是什么关系？",
    "options": [
      "组合（has-a）：Bike 委派给传入的 Brake 协作者",
      "继承（is-a）：Bike 是 Brake",
      "不相关的单例聚合",
      "工厂方法产品"
    ],
    "correctIndex": 0,
    "explanation": "Bike 不是继承 Brake；它持有 Brake 并委派。这种构造时的 has-a 组装就是组合，刹车也可以换成另一个实现。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "dependency-injection"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "```\ninterface Greeter { greet(name: string): string; }\nclass FormalGreeter implements Greeter { greet(n) { return `Good day, ${n}`; } }\nclass CasualGreeter implements Greeter { greet(n) { return `Hey ${n}`; } }\nfunction hello(g: Greeter, n: string) { return g.greet(n); }\nhello(new CasualGreeter(), 'Ada');\n```\n\n返回什么？",
    "options": [
      "'Good day, Ada' ——第一个实现胜出",
      "'Hey Ada' ——Greeter 抽象把调用分发到 CasualGreeter 的实现",
      "编译错误：存在两个实现",
      "undefined：greet 未被调用"
    ],
    "correctIndex": 1,
    "explanation": "hello 只依赖 Greeter，因此传入的 CasualGreeter 以多态方式提供行为。这里不存在按具体类型分支，其他结果都不会发生。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "interfaces"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "```\ninterface Hasher {\n  hash(input: string): string;\n}\nclass SessionService {\n  constructor(private hasher: Hasher) {}\n  token(raw: string) { return this.hasher.hash(raw); }\n}\n```\n\nHasher 接口主要给 SessionService 提供什么？",
    "options": [
      "具体的哈希算法",
      "哈希在密码学上足够强的保证",
      "哈希契约，任何符合的实现都能满足，而 SessionService 无需知道算法",
      "继承自某个基类"
    ],
    "correctIndex": 2,
    "explanation": "接口固定了“字符串入、字符串出”的形状并隐藏算法，从而支持测试替身和替换。强度和继承并不是接口本身承诺的。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "solid-in-typescript"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "```\nclass Scheduler {\n  constructor(jobStore, notifier) {\n    this.store = jobStore;\n    this.notifier = notifier;\n  }\n}\nconst s = new Scheduler(new MemoryStore(), new ConsoleNotifier());\n```\n\n展示了哪种技术？",
    "options": [
      "从全局注册表做服务定位",
      "用工厂方法创建 Scheduler",
      "Scheduler 继承其协作者",
      "构造器注入两个协作者"
    ],
    "correctIndex": 3,
    "explanation": "协作者在构造时由调用方传入，是典型的构造器注入/DIP 形状。没有注册表查找、工厂重写或基类参与。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "dip"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "```\nabstract class DocumentFactory {\n  abstract createDocument(): Document;\n  open() { const d = this.createDocument(); return d.render(); }\n}\nclass PdfFactory extends DocumentFactory {\n  createDocument() { return new PdfDocument(); }\n}\n```\n\n这是什么模式？",
    "options": [
      "工厂方法：open() 按抽象创建步骤定义，该步骤由 PdfFactory 决定",
      "Strategy：算法在运行时被换掉",
      "Adapter：PdfDocument 的接口被转换",
      "Facade：Document 被隐藏"
    ],
    "correctIndex": 0,
    "explanation": "创建者的模板（open）把具体产品的选择委派给子类的 createDocument 重写——这是工厂方法。这里没有运行时算法替换或接口转换。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "inheritance"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "```\ninterface RouteCost { minutes(from: string, to: string): number; }\nclass BusRoute implements RouteCost { minutes() { return 40; } }\nclass MetroRoute implements RouteCost { minutes() { return 12; } }\nclass TripPlanner {\n  constructor(private route: RouteCost) {}\n  eta(a: string, b: string) { return this.route.minutes(a,b); }\n}\n```\n\n是什么模式，有什么好处？",
    "options": [
      "带钩子的模板方法",
      "Strategy：TripPlanner 委派给可替换的 RouteCost，因此新增有轨电车实现无需编辑它",
      "Observer 通知",
      "上帝对象"
    ],
    "correctIndex": 1,
    "explanation": "可变计算位于 RouteCost 之后并被注入，所以新方式就是新类（OCP）。它不是基于继承的（没有钩子/骨架），也没有谁被通知或被胀大。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "```\nclass ScoreBoard {\n  private fans: Array<(s:number)=>void> = [];\n  subscribe(fn) { this.fans.push(fn); }\n  goal() { this.fans.forEach(fn => fn(1)); }\n}\n```\n\n哪种模式把 ScoreBoard 与其球迷解耦？",
    "options": [
      "继承：ScoreBoard 按每个球迷子类化",
      "每个球迷一个工厂方法",
      "Observer：球迷注册回调并被通知，ScoreBoard 无需知道其具体类型",
      "静态全局球迷列表"
    ],
    "correctIndex": 2,
    "explanation": "ScoreBoard 只持有回调并通知它们；它不导入球迷类，也不需要按球迷分子类。这种发布/订阅解耦就是 Observer。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "```\ninterface WeatherView { celsius(): number; }\nclass OldSensor { readFahrenheit() { return 77; } }\nclass SensorAdapter implements WeatherView {\n  constructor(private s: OldSensor) {}\n  celsius() { return (this.s.readFahrenheit() - 32) * 5 / 9; }\n}\n```\n\nSensorAdapter 做了什么？",
    "options": [
      "用额外华氏特性装饰 OldSensor",
      "永久替换 OldSensor",
      "通过工厂创建 OldSensor 实例",
      "把 OldSensor 不兼容的华氏 API 适配为摄氏的 WeatherView 契约"
    ],
    "correctIndex": 3,
    "explanation": "适配器转换单位和方法名，使客户端看到 celsius() 而 OldSensor 保留旧 API。它没有增加新天气特性（不是 Decorator），也没有构造任何东西（不是工厂）。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "```\nclass Text { render() { return 'base'; } }\nclass ShoutDecorator {\n  constructor(private inner: Text) {}\n  render() { return this.inner.render().toUpperCase(); }\n}\nnew ShoutDecorator(new Text()).render();\n```\n\n返回什么，哪种模式添加了该行为？",
    "options": [
      "'BASE'——Decorator：围绕 Text 的同接口包装器把委派结果转大写",
      "'base'——继承自 Text",
      "错误：Text 未被包装",
      "'BASEBASE'——包装器调用了两次 render"
    ],
    "correctIndex": 0,
    "explanation": "ShoutDecorator 持有 Text，转发 render() 并增强结果，这是 Decorator 的组合形状。它没有继承 Text，所以继承类解释不适用。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "```\nabstract class Soup {\n  cook() { this.boil(); this.season(); return this.serve(); }\n  boil() {}\n  abstract season(): void;\n  serve() { return 'served'; }\n}\nclass MisoSoup extends Soup { season() {} }\n```\n\n哪种模式固定 cook() 的 boil-season-serve 顺序，同时让 MisoSoup 提供 season()？",
    "options": [
      "Strategy：cook 在运行时被换掉",
      "模板方法：基类定义骨架（cook），子类填充基本步骤",
      "工厂方法：Soup 创建 MisoSoup",
      "步骤的 Observer"
    ],
    "correctIndex": 1,
    "explanation": "cook() 是不变量骨架；boil/season/serve 是步骤，season 是抽象的。这种继承驱动的骨架是模板方法，不是运行时可替换的策略。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "```\nclass OrderFacade {\n  constructor(private stock, private payments, private courier) {}\n  buy(item) {\n    const ok = this.stock.reserve(item);\n    if (!ok) return 'sold out';\n    const id = this.payments.charge(item.price);\n    this.courier.dispatch(id);\n    return id;\n  }\n}\n```\n\nOrderFacade 给客户端什么？",
    "options": [
      "直接访问每个子系统类",
      "Stock 的子类",
      "一个简单的 buy() 入口点，隐藏库存/支付/快递的协调",
      "把 Stock 接口转成 Payments 的接口"
    ],
    "correctIndex": 2,
    "explanation": "客户端调用 buy()，而不是自己编排三个子系统。这种覆盖复杂协作的统一简单界面就是 Facade，不是接口转换或继承。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "```\nconst printers = {\n  laser: () => 'laser',\n  inkjet: () => 'inkjet'\n};\nfunction print(kind: string) { return printers[kind](); }\n```\n\n新增徽章打印机类型。对 OCP 友好的改动是什么？",
    "options": [
      "添加第三个分支选择 printers[kind]",
      "把 print 做成子类",
      "在 print 内硬编码 badge",
      "向 printers 注册表添加 badge 条目；print 保持不变"
    ],
    "correctIndex": 3,
    "explanation": "注册表已经把选择与分发分开；新增条目即可扩展行为而无需修改 print。在 print 内添加分支会重新引入 OCP 要避免的修改。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "ocp"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "```\nclass ReportTools {\n  totalSales(rows) {}\n  drawPie(data) {}\n  mailBoss(text) {}\n  backupDb() {}\n}\n```\n\n这些方法关联着哪种坏味？",
    "options": [
      "低内聚/发散式变更：不相关的销售、绘图、邮件和备份工作共处一类",
      "对数据库的特性依恋",
      "死代码",
      "长参数列表"
    ],
    "correctIndex": 0,
    "explanation": "四个不相关工作挤在一个类里是大杂烩/发散式变更的坏味。没有某个外部对象被过度使用，也没有参数参与，所以其他坏味不贴切。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "```\nclass Greeter {\n  constructor(private clock: { now(): number }) {}\n  greeting() { return this.clock.now() < 12 ? 'morning' : 'afternoon'; }\n}\nconst g = new Greeter({ now: () => 9 });\ng.greeting();\n```\n\n这套设置说明什么，返回什么？",
    "options": [
      "'afternoon'——总是使用真实时钟",
      "'morning'——注入的固定时钟使依赖时间的分支可确定性地测试",
      "错误：Greeter 需要真实的 Clock 类",
      "greeting 依赖系统时区"
    ],
    "correctIndex": 1,
    "explanation": "假时钟（now() => 9）被注入，无需等待或 mock 内部即可走到 morning 分支。这种确定性替换正是 DI 给单元测试带来的价值。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "```\ninterface DiscountPolicy { rate(): number; }\nclass Checkout {\n  constructor(private policy: DiscountPolicy) {}\n  total(n: number) { return n * (1 - this.policy.rate()); }\n}\n```\n\n体现了哪种 TypeScript 中的 SOLID 实践？",
    "options": [
      "用 `any` 绕过类型",
      "让 Checkout 继承 DiscountPolicy",
      "依赖结构化接口（DiscountPolicy）而非具体折扣类——类型层面的 DIP",
      "让 rate() 私有"
    ],
    "correctIndex": 2,
    "explanation": "Checkout 只指名 DiscountPolicy 形状；任何带 rate() 的对象都契合（结构化类型），实现可被替换或伪造。继承或 `any` 都无法表达这种边界。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "```\nfunction Avatar({ src }) { return <img src={src} alt=\"\" />; }\nfunction ProfileCard(props) { return <section><Avatar src={props.avatar} />{props.children}</section>; }\n```\n\nProfileCard 展示了哪种 React 实践？",
    "options": [
      "继承 Avatar 类",
      "在 Avatar 内部取数",
      "面条式条件渲染",
      "组合：ProfileCard 组合 Avatar 与调用方提供的 children，而不是继承基组件"
    ],
    "correctIndex": 3,
    "explanation": "ProfileCard 组装较小的展示片段和任意 children，这是 React 的组合惯用法。没有用到生命周期/取数，也没有组件继承。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "```\ninterface UserStore { save(u): void; }\nclass RegisterUser {\n  constructor(private store: UserStore) {}\n  execute(u) { this.store.save(u); }\n}\nclass PgUserStore implements UserStore { save(u) {} }\n```\n\n展示了哪种整洁架构依赖方向？",
    "options": [
      "用例依赖它定义的 UserStore 端口；PgUserStore（外层适配器）实现之——箭头指向内侧",
      "用例直接依赖 PostgreSQL",
      "实体实现 PgUserStore",
      "RegisterUser 继承 UserStore"
    ],
    "correctIndex": 0,
    "explanation": "RegisterUser 只知道端口；具体存储是实现该端口的外层适配器。这是 DIP/整洁架构把依赖指向内层用例。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "```\nclass Money {\n  constructor(private cents: number, private currency: string) {}\n  add(other: Money) {\n    if (other.currency !== this.currency) throw new Error('currency');\n    return new Money(this.cents + other.cents, this.currency);\n  }\n}\n```\n\n出现了哪些 DDD/SOLID 思想？",
    "options": [
      "Money 是带可变标识的实体",
      "Money 是值对象：不可变、按值相等，并强制自身不变量（同币种相加）",
      "Money 因不可变而违反封装",
      "Money 需要数据库仓库才能相加"
    ],
    "correctIndex": 1,
    "explanation": "值对象由其属性定义、不可变，并在此靠币种检查自保护。代码中没有标识、变更或持久化。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "```\nclass FakeMailer { sent = []; send(m) { this.sent.push(m); } }\nclass Welcome {\n  constructor(private mailer: { send(m): void }) {}\n  run(email) { this.mailer.send(email); }\n}\nconst fake = new FakeMailer();\nnew Welcome(fake).run('a@b.c');\nfake.sent.length;\n```\n\nfake.sent.length 是多少，为什么可行？",
    "options": [
      "0——假实现无法注入",
      "错误：FakeMailer 不是子类",
      "1——Welcome 依赖 send() 抽象，假实现可在测试中替真实邮寄方",
      "取决于真实 SMTP 服务器"
    ],
    "correctIndex": 2,
    "explanation": "Welcome 构造器只要求带 send 形状的对象，所以 FakeMailer 结构性地满足它并记录调用。在 TypeScript 结构化系统中无需子类化。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dip"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "```\nclass MegaApp {\n  router() {}\n  orm() {}\n  renderer() {}\n  scheduler() {}\n  mailer() {}\n  auth() {}\n  run() { /* calls everything */ }\n}\n```\n\n最接近哪种反模式？",
    "options": [
      "Facade：子系统之上的简单入口点",
      "Strategy：可互换算法",
      "模板方法骨架",
      "上帝对象：一个臃肿的类几乎知道并做一切，抗拒变更和测试"
    ],
    "correctIndex": 3,
    "explanation": "MegaApp 把不相关子系统集中在一个类里——这就是上帝对象。Facade 是有意做薄的，策略是可互换的，这里也没有固定步骤的骨架。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "```\nclass InvoiceFinalizer {\n  constructor() { this.db = new InvoiceDb(); this.pdf = new PdfWriter(); }\n  finish(inv) { this.db.save(inv); this.pdf.write(inv); }\n}\n```\n\n哪两项改进适用？",
    "options": [
      "把持久化与 PDF 渲染拆开（SRP），并注入两个协作者（DIP）",
      "按发票类型添加 switch",
      "让 finish() 变静态",
      "把 db 和 pdf 合并为一个类"
    ],
    "correctIndex": 0,
    "explanation": "Finalizer 同时持久化和渲染（两个变更原因），还自己构造两个细节。提取协作者并注入它们可同时解决 SRP 与 DIP。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "dependency-injection"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "```\nclass Fare {\n  fare(zone) {\n    if (zone === 1) return 2;\n    if (zone === 2) return 3;\n    return 5;\n  }\n}\n```\n\n必须添加 3 区票价。哪种 OCP 重构可避免下次再编辑 Fare？",
    "options": [
      "为 3 区添加 else-if",
      "把分支替换为按区注入的定价策略",
      "为每趟行程子类化 Fare",
      "让 fare() 读取全局表"
    ],
    "correctIndex": 1,
    "explanation": "今天多一个区就要编辑 fare()；策略/注册表条目以新代码添加区域。全局表仍要编辑 Fare 的所有者，子类化把编辑推到构造处。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "```\nclass Stack {\n  push(x) { this.items.push(x); }\n  pop() { return this.items.pop(); }\n}\nclass CappedStack extends Stack {\n  push(x) { if (this.items.length >= 3) throw new Error('full'); super.push(x); }\n}\n```\n\n客户端通过 Stack 引用推入四项。LSP 裁决是什么？",
    "options": [
      "没问题：子类总可添加限制",
      "只是 SRP 问题",
      "有违反风险：CappedStack 强化了 push 前置条件（如今可拒绝），破坏了 Stack 契约",
      "只有重写 pop 时才有"
    ],
    "correctIndex": 2,
    "explanation": "基类 Stack.push 承诺接受；CappedStack 可能对以往合法的调用抛错，所以替换它的客户端会失败。这种强化前置条件是经典 LSP 违约；组合则避免假装它是 Stack。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "composition"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "```\ninterface Editor {\n  open(): void;\n  rename(): void;\n  publish(): void;\n}\nclass DraftViewer implements Editor {\n  open() {}\n  rename() { throw new Error('read only'); }\n  publish() { throw new Error('pending'); }\n}\n```\n\n什么 ISP 重构适合 DraftViewer？",
    "options": [
      "把 Editor 做成抽象类",
      "给 DraftViewer 添加 rename/publish 桩",
      "把 Editor 合并为一个类",
      "给查看者一个只含 open() 的窄 Viewer 接口；编辑者另有其接口"
    ],
    "correctIndex": 3,
    "explanation": "DraftViewer 被迫假装 rename/publish——这是臃肿接口的证据。只含 open() 的查看者角色接口可去掉被迫的桩。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "```\ninterface Page { render(): string; }\nclass TextPage implements Page { render() { return 'text'; } }\nfunction makePage(kind: string): Page {\n  if (kind === 'text') return new TextPage();\n  throw new Error('unknown');\n}\n```\n\nmakePage 与前面工厂方法卡片有何不同？",
    "options": [
      "这是把选择集中在一处 switch 的简单工厂函数；客户端仍无需指名 TextPage，但添加种类要编辑 makePage",
      "它是带子类创建的 GoF 工厂方法",
      "因为 Page 是接口，它就是 Strategy",
      "它是 Adapter"
    ],
    "correctIndex": 0,
    "explanation": "makePage 对调用方隐藏具体类，但 switch 是每种种类都必须变更的唯一处。GoF 工厂方法把该选择推迟给子类；策略关乎运行时可替换算法。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "strategy"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "```\nclass Thermostat {\n  private listeners: Array<(t:number)=>void> = [];\n  onChange(fn) { this.listeners.push(fn); }\n  setTemp(t: number) { this.listeners.forEach(fn => fn(t)); }\n}\n```\n\n什么把 Thermostat 与其显示器解耦？",
    "options": [
      "按显示器类型继承",
      "Observer 式回调：显示器注册函数；Thermostat 只知道回调形状",
      "全局显示器注册表",
      "直接导入显示器类"
    ],
    "correctIndex": 1,
    "explanation": "Thermostat 只依赖函数类型，不依赖任何显示器类，所以新显示器订阅时无需编辑它。这种一对多通知解耦就是 Observer。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "abstraction"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "```\ninterface Speaker { speak(): string; }\nclass LegacyBox { utter() { return 'beep'; } }\nclass BoxSpeaker implements Speaker {\n  constructor(private box: LegacyBox) {}\n  speak() { return this.box.utter(); }\n}\nfunction announce(s: Speaker) { return s.speak(); }\nannounce(new BoxSpeaker(new LegacyBox()));\n```\n\n返回什么？",
    "options": [
      "错误：LegacyBox 未实现 Speaker",
      "'speak'——返回方法名本身",
      "'beep'——适配器把 utter() 转为 speak()，Speaker 客户端可多态工作",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "BoxSpeaker 把 LegacyBox 适配为 Speaker；announce 只看到 Speaker。没有适配器，客户端无法多态地对待 LegacyBox，这正是该模式的职责。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "polymorphism"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "```\ninterface Sink { write(text: string): void; }\nclass LogSink implements Sink { write(t) {} }\nclass PrefixSink implements Sink {\n  constructor(private inner: Sink, private prefix: string) {}\n  write(t) { this.inner.write(this.prefix + t); }\n}\n```\n\n为什么 PrefixSink 是 Decorator 而不是 Adapter？",
    "options": [
      "它把 Sink 转为新接口",
      "它继承 LogSink",
      "它创建 Sink 实例",
      "它实现被包装的同一 Sink 接口并添加前缀行为；没有不兼容接口被转换"
    ],
    "correctIndex": 3,
    "explanation": "PrefixSink 对 Sink 客户端透明，同时增强消息——这是 Decorator 意图。适配器则会把另一种不兼容 API 翻译为 Sink。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "interfaces"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "```\nabstract class DataSync {\n  sync() { const rows = this.fetch(); this.store(rows); }\n  abstract fetch(): string[];\n  store(rows: string[]) {}\n}\nclass ApiSync extends DataSync { fetch() { return ['x']; } }\nnew ApiSync().sync();\n```\n\n哪种模式保证每个子类中 fetch() 先于 store() 运行？",
    "options": [
      "模板方法：sync() 是固定骨架，调用子类提供的 fetch 步骤",
      "工厂方法：sync 创建 ApiSync",
      "Strategy：fetch 被注入",
      "Facade：DataSync 隐藏 ApiSync"
    ],
    "correctIndex": 0,
    "explanation": "sync() 固定顺序，并把可变步骤委派给子类的重写——这是模板方法。这里没有被注入的算法对象，也没有决定产品的创建方法。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "polymorphism"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "```\nclass Shop {\n  constructor(private cart, private payments, private mailer) {}\n  checkout() {\n    const total = this.cart.total();\n    const id = this.payments.charge(total);\n    this.mailer.sendReceipt(id);\n    return id;\n  }\n}\n```\n\n用重构术语，Shop 提供了什么？",
    "options": [
      "应吞下各子系统的上帝对象",
      "Facade/意图揭示入口点，调用方无需自己编排购物车、支付和邮寄方",
      "把 cart 转为 payments 的适配器",
      "静态工具类"
    ],
    "correctIndex": 1,
    "explanation": "Shop 是薄薄的协调 Facade：把三步协作隐藏在 checkout() 之后。它不吞噬子系统（上帝对象），也不翻译接口（适配器）。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "refactoring"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "```\nfunction totalWithTax(items, taxRate) {\n  let s = 0;\n  for (const i of items) s += i.price;\n  return s * (1 + taxRate);\n}\n```\n\n把求和提取为 sumPrices(items) 是一次重构。为何安全？",
    "options": [
      "它增加了新的税收功能",
      "它改变了返回类型",
      "外部行为完全不变（相同输入、相同输出），结构却改善——测试可确认行为未变",
      "它免除了测试需要"
    ],
    "correctIndex": 2,
    "explanation": "按定义，重构保留可观察行为；提取语义相同的辅助函数之所以安全，正是因为结果不变，现有测试会验证这一点。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "```\nclass OrderProcessor {\n  run(o) {\n    validate(o);\n    discountFor(o);\n    save(o);\n    email(o);\n    audit(o);\n  }\n}\n```\n\n若 run() 为每个新需求持续增加步骤，最可能是什么坏味？",
    "options": [
      "死代码",
      "基本类型痴迷",
      "懒惰类",
      "长方法/发散式变更：一个方法累积不相关的步骤和变更原因"
    ],
    "correctIndex": 3,
    "explanation": "run() 不断获得校验、折扣、持久化、邮件和审计步骤，是不断变大的方法/发散式变更的坏味。提取命名步骤/策略是通常的重构。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "```\nclass Slugger {\n  slug(text: string) { return text.trim().toLowerCase().replace(/\\s+/g, '-'); }\n}\n```\n\n哪种单元测试最贴合？",
    "options": [
      "断言 slugger.slug('  Hello World ') === 'hello-world'——用已知输入/输出孤立验证纯函数",
      "启动 Web 服务器并请求 /slug",
      "mock Slugger 的每个协作者",
      "只测覆盖率"
    ],
    "correctIndex": 0,
    "explanation": "Slugger 纯且无依赖，所以直接的输入/输出断言是最理想的快速隔离单元测试。服务器测试是集成测试，且没有协作者可 mock。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "```\ntype Handler = { kind: 'email'; to: string } | { kind: 'sms'; to: string };\nfunction send(h: Handler) {\n  if (h.kind === 'email') return h.to;\n  return h.to;\n}\n```\n\n判别联合给 send() 什么？",
    "options": [
      "基于继承的多态",
      "按 kind 穷尽、类型安全的处理（对 OCP 友好的分发），无需可相互冲突的转换或标志",
      "运行时接口强制",
      "对 `to` 自动校验"
    ],
    "correctIndex": 1,
    "explanation": "kind 标签在每个分支收窄 h，所以新增 kind 会在编译时暴露为穷尽性问题，而不是静默地在运行时漏过。无需类层次。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\nclass ProductTile extends React.Component {\n  componentDidMount() { fetch('/price').then(r => r.json()).then(p => this.setState({p})); }\n  render() { return <div>{this.state.p}</div>; }\n}\n```\n\n哪种 SRP 拆分能改进 ProductTile？",
    "options": [
      "给 ProductTile 添加更多状态字段",
      "让 ProductTile 继承 BaseTile 组件",
      "把取数移到数据 hook/容器，ProductTile 只渲染价格 prop",
      "把 fetch 内联进 render()"
    ],
    "correctIndex": 2,
    "explanation": "取数（API 形状原因）与渲染（布局原因）是单组件里的两个职责。把取数提取到 hook/容器，可让磁贴成为纯展示组件。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "```\nclass Order {\n  private lines: Line[] = [];\n  addLine(line: Line) { this.lines.push(line); }\n  total() { return this.lines.reduce((s,l)=>s+l.amount,0); }\n}\n```\n\n带私有 lines 的 Order 最能代表哪种 DDD 概念？",
    "options": [
      "加载订单的仓库",
      "带公共可变字段的 DTO",
      "数据库之上的 Facade",
      "保护不变量的聚合/实体：lines 只能通过 addLine 变更，total 由封装状态导出"
    ],
    "correctIndex": 3,
    "explanation": "Order 用行为方法守护内部集合，是聚合根模式。它不持久化任何东西，也不暴露原始字段，与仓库或 DTO 不同。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "ddd"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "```\nclass Service {\n  run() { return new MySqlRepo().all(); }\n}\n```\n\n哪种组合既倒置具体依赖，又把创建留在 Service 之外？",
    "options": [
      "依赖注入 Service 的 Repo 抽象；让工厂/组合根在外构造 MySqlRepo",
      "Service 继承 MySqlRepo",
      "Service 调用静态 MySqlRepo.create()",
      "添加全局仓库变量"
    ],
    "correctIndex": 0,
    "explanation": "注入抽象满足 DIP；Service 外的组合根/工厂选择具体仓库。继承或静态创建具体类，仍把策略绑在细节上。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "factory-method"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "```\nclass Cache {\n  #map = new Map();\n  get(k: string) { return this.#map.get(k); }\n  set(k: string, v: string) { this.#map.set(k, v); }\n}\n```\n\n为什么 #map 优于公共 map 字段？",
    "options": [
      "私有字段更快",
      "私有状态迫使经 get/set 访问，表示可变更而不破坏客户端（封装）",
      "公共字段不能存字符串",
      "# 字段使 Cache 成为 Decorator"
    ],
    "correctIndex": 1,
    "explanation": "#私有字段隐藏表示；客户端依赖行为，而非 Map 内部。这是封装，与装饰或字段类型无关。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "decorator"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "```\nclass AccountTools {\n  openAccount() {}\n  closeAccount() {}\n  freezeAccount() {}\n}\n```\n\n与大杂烩的 Utils 类相比，这里改进了什么？",
    "options": [
      "与数据库的耦合增加了",
      "多态被去除了",
      "内聚/SRP 聚焦：每个方法都服务于唯一的账户生命周期目的，给出一个变更原因",
      "封装被破坏了"
    ],
    "correctIndex": 2,
    "explanation": "三个方法都属于账户生命周期管理，所以该类只有一个连贯的参与者和变更原因。这是 SRP 所追求的内聚，哪怕类很小。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "```\nclass TextFormatter {\n  constructor(private style: (s: string) => string) {}\n  format(s: string) { return this.style(s); }\n}\nconst upper = new TextFormatter(s => s.toUpperCase());\nupper.format('abc');\n```\n\n返回什么，它说明什么？",
    "options": [
      "'abc'——注入的 style 被忽略",
      "错误：函数不能做协作者",
      "'ABCABC'——style 运行两次",
      "'ABC'——行为由注入函数组合而成（类似策略的组合），而非继承"
    ],
    "correctIndex": 3,
    "explanation": "format 委派给传入的 style 函数，所以组合（及注入策略）决定输出。没有继承，也没有重复应用。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "strategy"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "SRP 在包/模块尺度与类尺度都适用。其违反在模块尺度有什么症状？",
    "options": [
      "模块因不相关参与者的原因而变更，发布和复用把不相关消费者绑在一起",
      "模块有超过十个文件",
      "模块使用了接口",
      "模块用 TypeScript 编写"
    ],
    "correctIndex": 0,
    "explanation": "在模块尺度，SRP 违反意味着当任一参与者政策变更时，不相关消费者也被迫一起发布和重建，哪怕每个类看起来都很聚焦。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "用 Bertrand Meyer 的术语评估模块的 OCP 封闭性，是在问什么？",
    "options": [
      "该模块是否完全没有条件语句",
      "在抽象之后新增变体时，现有客户端和测试是否不变即通过",
      "每个方法是否都是虚方法",
      "该模块是否永远禁止一切编辑"
    ],
    "correctIndex": 1,
    "explanation": "Meyer 的检验是操作性的：在抽象之后添加变体，并检查现有客户端/测试是否无需修改即通过。封闭性关乎变更影响，而非零条件语句。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "refactoring"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "行为子类型（Meyer 的契约设计）通过约束子类型可改变契约的哪些部分，使 LSP 精确化。哪组正确？",
    "options": [
      "它可以强化前置条件、弱化后置条件",
      "只要记录说明，它两者都可自由改变",
      "它可以弱化前置条件、强化后置条件，绝不能反过来",
      "它必须保持完全相同的代码"
    ],
    "correctIndex": 2,
    "explanation": "契约设计：子类型可以接受更多（弱化前置条件）、承诺至少同样多（强化后置条件）。反过来做会破坏依赖基类契约的调用方。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "实现者必须为空桩方法或为接口部分抛“未实现”，这表明什么？",
    "options": [
      "健康接口被完整实现",
      "应移除接口",
      "该类需要子类",
      "臃肿接口：违反 ISP，因为一些实现者被迫承诺自己无法履行的操作"
    ],
    "correctIndex": 3,
    "explanation": "空桩/抛错桩的可见症状是接口承诺了某些实现者无法交付的东西，这正是 ISP 的臃肿接口问题。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "DIP 与依赖注入在范围上如何不同？",
    "options": [
      "DIP 是原则（依赖抽象、向策略倒置）；DI 是在运行时提供这些抽象的一种技术",
      "它们是没有差别的确切同义词",
      "DI 是原则；DIP 是容器产品",
      "DIP 只关乎构造器"
    ],
    "correctIndex": 0,
    "explanation": "DIP 是指导原则（策略依赖抽象）；DI 是把实现交给组件、使该原则在运行时成立的机制。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "由强到弱排内聚类型，哪种顺序是标准约定（Yourdon/Constantine）？",
    "options": [
      "偶然 > 逻辑 > 时间 > 功能",
      "功能 > 顺序 > 通信 > 过程 > 时间 > 逻辑 > 偶然",
      "所有类型等级相等",
      "时间 > 功能 > 偶然"
    ],
    "correctIndex": 1,
    "explanation": "Yourdon/Constantine 排序从功能（所有元素服务同一任务）到偶然（没有关系）。时间/逻辑分组居于中低区间。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "一个包传出耦合高、传入耦合低，被描述为不稳定。为什么这信息有用？",
    "options": [
      "它总是编译更快",
      "它必须被删除",
      "它依赖许多他人、却很少被依赖，因此可相对自由地变更；反过来（稳定）应很少变更",
      "它的测试太多"
    ],
    "correctIndex": 2,
    "explanation": "传出高/传入低意味着不稳定：预计常变更且可安全变更，因为很少有人依赖它。稳定包（传入高）应谨慎变更。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "clean-architecture"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "抛开 API 暴露 SQL 字符串这一例子，实践中“泄漏抽象”是什么？",
    "options": [
      "接口小的抽象",
      "由子类实现的抽象",
      "有文档的抽象",
      "隐藏细节仍强加于用户身上的抽象（例如 ORM 懒加载在会话外令人意外地失败）"
    ],
    "correctIndex": 3,
    "explanation": "泄漏抽象把隐藏机制暴露给用户（ORM 会话、SQL 方言），于是客户端依赖细节，变更也变得困难。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "getter 返回内部可变集合的直接引用，如何损害封装？",
    "options": [
      "调用方可以绕过不变量修改对象状态，对象不再控制自身一致性",
      "getter 总是坏味",
      "集合应总是公共的",
      "它破坏了多态"
    ],
    "correctIndex": 0,
    "explanation": "交出内部集合让调用方越过对象方法改状态，破坏类本应保护的不变量。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "TypeScript 用结构化类型而非名义类层次。从 Java 移植基于继承的设计时，这意味着什么？",
    "options": [
      "每个类都必须有基类",
      "形状相同的不相关类型已经兼容，因此行为/契约（LSP）必须设计进去，不能从共同祖先想当然",
      "结构化类型使接口不必要",
      "继承在运行时强制"
    ],
    "correctIndex": 1,
    "explanation": "结构化类型下不存在保证行为的名义祖先；形状匹配的两个类型即兼容，所以必须显式设计 LSP 式契约纪律。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "solid-in-typescript"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "组合实现的“黑盒复用”相比白盒继承复用有何具体优势？",
    "options": [
      "复用代码运行更快",
      "复用者必须知道私有字段",
      "被复用组件的内部可变更而不破坏复用者，复用者只依赖其公共接口",
      "无需接口"
    ],
    "correctIndex": 2,
    "explanation": "黑盒（组合）复用仅依赖公共接口，所以协作者内部变更不会破坏复用者——与暴露基类内部的白盒继承不同。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "静态（编译时）多态与动态多态有何不同？",
    "options": [
      "静态多态用继承；动态用泛型",
      "它们是同一机制",
      "静态多态只用于基本类型",
      "静态：泛型/重载在编译时解析实现；动态：运行时接收者类型选择重写"
    ],
    "correctIndex": 3,
    "explanation": "泛型/重载由编译器解析（静态），而虚分发从运行时接收者类型选择重写（动态）。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "“面向接口编程”常被误读为“为每个类创建一个接口”。正确读法是什么？",
    "options": [
      "依赖你需要的契约（常由消费者定义），而非具体实现类",
      "每个类必须立即声明一个接口",
      "接口应与每个类一一镜像",
      "具体类应向测试隐藏"
    ],
    "correctIndex": 0,
    "explanation": "GoF 的建议是依赖所需能力和契约，最好由消费者定义，而不是每个类都要一个镜像接口。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "dip"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "控制反转比依赖注入更广。IoC 还涵盖什么？",
    "options": [
      "仅构造器参数",
      "谁决定执行流（框架调用你的代码、回调、模板），而不只是谁构造依赖",
      "仅 setter 注入",
      "仅单例作用域"
    ],
    "correctIndex": 1,
    "explanation": "IoC 一般涵盖控制流反转（框架调用你的钩子、回调驱动执行）；DI 是提供已构造依赖这一具体实践。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "工厂方法与模板方法常在同一设计中协作。如何协作？",
    "options": [
      "它们是可互换的名称",
      "工厂方法替代模板骨架",
      "创建者中的模板方法定义调用工厂方法的算法骨架，子类重写该方法决定产品",
      "模板方法创建产品"
    ],
    "correctIndex": 2,
    "explanation": "创建者的模板方法固定算法骨架并调用工厂方法；该方法的子类重写选择具体产品。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "template-method"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "依赖当天日期的定价策略难以确定性测试。哪种 SOLID 补救合适？",
    "options": [
      "只在正确日期测试",
      "把策略做成单例",
      "从全局读取日期",
      "向策略注入时钟抽象（DIP），测试提供固定日期"
    ],
    "correctIndex": 3,
    "explanation": "注入时钟去掉了隐藏的环境依赖，是策略内部应用 DIP/DI 的例子，于是依赖日期的分支在测试中变得确定。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "unit-testing"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "事件聚合器与普通的主体-观察者列表主要区别是什么？",
    "options": [
      "中央中介把发布者与订阅者解耦，彼此不知对方，也不针对具体主题",
      "它与继承相同",
      "发布者直接调用订阅者",
      "订阅者用定时器轮询"
    ],
    "correctIndex": 0,
    "explanation": "中介（事件聚合器）意味着发布者/订阅者无需了解彼此或具体主题，耦合比简单主体列表更松。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "适配厂商 SDK 是 Adapter 的教科书用法。为什么不直接在整个代码库改写 SDK 调用？",
    "options": [
      "适配器让厂商调用更快",
      "防腐适配器把厂商怪癖（单位、错误、命名）隔离在一处边界，保护领域代码不受其扰",
      "类型系统禁止改写",
      "适配器免除了接口需要"
    ],
    "correctIndex": 1,
    "explanation": "把厂商 SDK 包在一处适配器之后，可使单位、错误形状和命名留在领域代码之外，厂商变更也留在边界处局部化。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "哪些横切关注点因 SRP 原因自然适合映射到 Decorator？",
    "options": [
      "存储核心算法",
      "选择具体类",
      "日志、缓存、重试和指标，各自作为核心服务外的包装器",
      "定义服务接口"
    ],
    "correctIndex": 2,
    "explanation": "日志/缓存/重试/指标是独立的横切行为；每个包装器只加一项，满足 SRP 并可通过 Decorator 自由组合。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "srp"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "“好莱坞原则”（“不要打电话给我们，我们会打给你”）描述哪种模式的控制流？",
    "options": [
      "Observer 通知",
      "工厂方法创建",
      "Strategy 选择",
      "模板方法：基类模板调用子类的步骤方法，反转了谁来发起步骤"
    ],
    "correctIndex": 3,
    "explanation": "模板方法反转控制：基类骨架调用子类步骤（“不要打电话给我们，我们会打给你”），而不是由子类驱动序列。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "把 Facade 放在子系统边界上，如何帮助耦合？",
    "options": [
      "外部代码依赖 Facade 的小接口，于是子系统内部重构不会涟漪到客户端",
      "它把所有子系统类合并为一个",
      "它消除了内部耦合",
      "它迫使客户端使用内部"
    ],
    "correctIndex": 0,
    "explanation": "客户端依赖 Facade 稳定小接口，于是子系统内部可重构，而无需每个客户端重新编译/重写。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "“按抽象分支”是针对什么情况的重构技术？",
    "options": [
      "给 switch 添加新分支",
      "逐步替换被广泛使用的组件：先引入抽象，分步迁移调用方，再替换实现",
      "分支仓库",
      "抽象单个方法"
    ],
    "correctIndex": 1,
    "explanation": "按抽象分支先引入接缝，在其后分步迁移调用方，再替换实现——避免一次性大爆炸式替换。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "投机性泛化描述的是……的代码。",
    "options": [
      "对某一情形过于具体",
      "没有测试",
      "为永不到来的想象未来需求构建钩子、参数和抽象，使当前设计复杂化",
      "重复代码"
    ],
    "correctIndex": 2,
    "explanation": "投机性泛化为假想未来构建扩展机制，在没有当前变更理由时增加间接层和成本。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "很长的参数列表（在各处传递六个相关值）最常表明哪种重构？",
    "options": [
      "再加参数",
      "让参数全局化",
      "把方法拆成六个方法",
      "提取参数对象/引入捆绑相关值的领域类型（基本类型痴迷的补救）"
    ],
    "correctIndex": 3,
    "explanation": "许多总是同行的参数呼唤一个参数对象/领域类型，为该概念命名并防颠倒参数错误。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Arrange-Act-Assert 把测试组织成哪些阶段？",
    "options": [
      "Arrange 输入/设置，Act 于被测单元，Assert 可观察结果",
      "Import、Compile、Run、Deploy",
      "Mock、Mock、Assert、Teardown",
      "Read、Write、Execute、Refactor"
    ],
    "correctIndex": 0,
    "explanation": "AAA 分开 given/when/then，使意图清晰、失败可定位到设置、动作或期望。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "tests-and-solid"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "特征化（黄金主数据）测试主要用于重构遗留代码，因为……",
    "options": [
      "它们比单元测试快",
      "行为尚未规格化，所以测试先把当前可观察行为钉死，作为重构前的安全网",
      "它们永远免除了理解代码的需要",
      "它们只测用户界面"
    ],
    "correctIndex": 1,
    "explanation": "没有规格时，黄金主数据测试记录遗留代码今天实际做什么，为后续重构提供回归网。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "refactoring"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "TypeScript 的品牌（名义）类型，如 `type UserId = string & { readonly __brand: 'UserId' }`，主要带来……",
    "options": [
      "字符串的运行时校验",
      "更快的字符串操作",
      "在编译时区分两种类字符串的概念，在期望 UserId 处防止传入 OrderId",
      "自动数据库 id"
    ],
    "correctIndex": 2,
    "explanation": "品牌化添加编译器结构性检查的幻影判别符，减少相似 id 之间基本类型痴迷式颠倒。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "encapsulation"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "React 的“状态就近放置”准则如何支持 SRP/SOLID？",
    "options": [
      "把所有状态提升到根组件",
      "把状态存全局",
      "在每个组件中复制状态",
      "把状态放在真正需要它的组件（或 hook）里，使不相关组件不因彼此状态关切而变更/重渲染"
    ],
    "correctIndex": 3,
    "explanation": "把状态与其唯一消费者就近放置，给状态一个所有者和一个变更原因，避免根部出现上帝组件。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "整洁架构由中心向外的四环是……",
    "options": [
      "实体、用例、接口适配器、框架与驱动——依赖仅指向内侧",
      "驱动、实体、用例、适配器",
      "适配器、实体、驱动、用例",
      "所有环可相互依赖"
    ],
    "correctIndex": 0,
    "explanation": "实体（企业规则）在中心，其次用例，然后接口适配器（呈现者/仓库），最后框架/驱动在外；每支箭头都指向内侧，内环永不指名外层技术。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "DDD 的通用语言要求……",
    "options": [
      "每个类用拉丁名",
      "开发者与领域专家在对话、代码和模型中使用相同术语且含义一致",
      "只有文档使用领域术语",
      "忽略 UI 语言"
    ],
    "correctIndex": 1,
    "explanation": "通用语言意味着共享同一词汇：专家使用的词就是类/方法名和对话中的词，消除业务与代码之间的翻译漂移。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "cohesion"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "DDD 中的领域事件是……",
    "options": [
      "任何 UI 点击处理器",
      "仅数据库触发器",
      "领域中发生的重要事情的记录，以过去时命名（OrderPlaced），用于整合上下文/反应",
      "直接改变聚合的方法"
    ],
    "correctIndex": 2,
    "explanation": "领域事件以过去时捕捉有领域意义的事实（OrderPlaced、PaymentCaptured）；其他聚合/上下文对其作出反应，而非被直接变更。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "observer"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "契约测试如何验证 SOLID/LSP？",
    "options": [
      "只测一个最爱实现",
      "用负载测试取代单元测试",
      "检查接口文件格式",
      "对接口的每个实现运行同一套测试，证明每个都可替换地履行共享契约"
    ],
    "correctIndex": 3,
    "explanation": "契约测试对每个实现运行一套共享测试；全部通过即在实践中证明可替换性（LSP），超出类型本身的承诺。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "interfaces"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "“金锤”反模式是……",
    "options": [
      "不论适配如何，把一个熟悉的方案（一种框架、一个模式）用于每个问题",
      "在 UI 设计中使用锤子",
      "用单一黄金文件测试",
      "用一个工具重构"
    ],
    "correctIndex": 0,
    "explanation": "金锤：对每个问题都抓起唯一会用的工具，哪怕更简单或不同的设计更贴切。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "“非我发明”（NIH）综合征如何损害设计？",
    "options": [
      "偏好标准库",
      "拒绝已证可靠的库/组件并重建之，增加延迟和缺陷，却无领域收益",
      "编写可复用工具",
      "在适配器之后使用厂商 SDK"
    ],
    "correctIndex": 1,
    "explanation": "NIH 把精力浪费在重建商品化能力上，引入其缺陷并延迟交付；采用经证明的组件并置于适配器之后通常更明智。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "refactoring"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "“每个函数一种抽象层级”（与 SRP 相关的干净代码指引）意味着……",
    "options": [
      "函数必须只有一行",
      "每个函数需要自己的类",
      "函数应局限于单一概念层级——不把业务政策、SQL 和字符串格式化混在一个函数体里",
      "抽象层级是类型概念"
    ],
    "correctIndex": 2,
    "explanation": "在单个函数内混政策、持久化和格式化，给它多个变更原因；每函数一层使每个单元具内聚且可重构。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "abstraction"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "插件架构主要如何支持 OCP？",
    "options": [
      "禁止插件",
      "要求插件编辑核心",
      "把核心做成单例",
      "通过工厂/注册表发现新实现，使核心无需编辑分发代码即可加载变体"
    ],
    "correctIndex": 3,
    "explanation": "插件经注册表或工厂接缝在核心外被发现/构造，于是新变体无需编辑核心分发即可加载（OCP）。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "factory-method"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "TypeScript 方法式声明的方法参数是双变的（不健全地）。这对 LSP 为何重要？",
    "options": [
      "子类型可用更窄参数类型而不报编译错误，所以可替换性须由测试/契约而非仅编译器来守护",
      "TypeScript 自动强制 LSP",
      "双变免除了接口需要",
      "方法与属性行为一致"
    ],
    "correctIndex": 0,
    "explanation": "双变方法参数允许不健全的更窄签名编译通过；因此 TS 中的 LSP 可替换性需契约测试和纪律，而不是仅信任编译器。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "solid-in-typescript"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "在微服务契约中，ISP 建议每个服务暴露……",
    "options": [
      "包含每个操作的一个契约",
      "仅其消费者实际需要的操作，置于小而按角色的契约中，而非一个共享的超级 schema",
      "完全没有契约",
      "由内部表生成的契约"
    ],
    "correctIndex": 1,
    "explanation": "小而由消费者驱动的契约限制编译/运行时耦合：消费者只依赖自己调用的操作，提供者可自由演化其他操作。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "在 DIP/整洁设计中，谁应拥有仓库接口？",
    "options": [
      "数据库驱动，总是",
      "HTTP 层",
      "需要持久化的内层/领域方；外层基础设施实现它（依赖指向内侧）",
      "没人：仓库不需要接口"
    ],
    "correctIndex": 2,
    "explanation": "领域/用例方定义自己需要的仓库端口；基础设施向内实现之——按 DIP，接口由依赖方拥有。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "clean-architecture"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "包内聚考量（发布-复用、共同闭包）如何补充类 SRP？",
    "options": [
      "禁止复用包",
      "按包衡量代码行数",
      "完全替代类内聚",
      "把一起变更/发布的一组类分组，使消费者不被迫拿不相关的模块"
    ],
    "correctIndex": 3,
    "explanation": "共同闭包/发布-复用的包原则把一起变更和发布的类分组，将 SRP/内聚从类扩展到模块。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "srp"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "由重到轻排耦合严重度，哪种顺序是标准？",
    "options": [
      "内容 > 公共 > 外部 > 控制 > 印记 > 数据",
      "数据 > 印记 > 控制 > 内容",
      "所有耦合相等",
      "外部 > 内容 > 数据"
    ],
    "correctIndex": 0,
    "explanation": "内容耦合（伸入内部）最重，其次公共（共享全局）、外部、控制（标志）、印记（整个结构），最后数据（简单值）最轻。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "“依赖抽象，不要依赖具体”引自哪种与 SOLID 相邻的思想来源？",
    "options": [
      "SRP 的参与者定义",
      "依赖倒置原则：高层策略应指名能力（抽象），具体留待接入",
      "Observer 模式",
      "重构的行为保持"
    ],
    "correctIndex": 1,
    "explanation": "这是 DIP 自己的口号（GoF 术语中的抽象原则）：策略依赖抽象/能力，具体接入其后。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "dip"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "“告诉而非询问”通过什么表达封装？",
    "options": [
      "从不向对象要数据",
      "完全禁止 getter",
      "要求对象用其自身数据执行动作（order.total()），而不是抽出其字段在外部决策",
      "为速度暴露字段"
    ],
    "correctIndex": 2,
    "explanation": "告诉而非询问把决策留给数据所有者：调用 order.total()，而不是把行抽出来在外部计算，以保持封装。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "接口继承与实现继承的不同之处在于……",
    "options": [
      "它们完全相同",
      "实现继承允许 Java 多基类",
      "接口继承复用方法体",
      "接口继承只保证契约（允许多个）；实现继承还从一个基类复用代码/状态"
    ],
    "correctIndex": 3,
    "explanation": "接口继承只传达类型契约且可多个；实现继承额外复用一个基类的代码，因此单且是白盒的。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "interfaces"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "运行时绑定是组合的招牌优势：……",
    "options": [
      "协作者可在运行时被换掉/注入（不同策略、引擎或通知方），而无需改变被组合类的类型",
      "子类在运行时创建",
      "类在运行时合并",
      "接口在运行时生成"
    ],
    "correctIndex": 0,
    "explanation": "协作者是运行时持有的对象，不同引擎/策略/通知方可注入，而无需改变类层次——这是组合使能的运行时绑定。",
    "docUrl": "https://en.wikipedia.org/wiki/Object_composition",
    "topics": [
      "composition",
      "strategy"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "临时多态与子类型多态、参数多态有何不同，因为……",
    "options": [
      "它要求泛型",
      "同一操作名按参数类型解析为每类型不相关的实现（例如重载），无需共同抽象",
      "它要求基类",
      "它只在运行时按接收者解析"
    ],
    "correctIndex": 1,
    "explanation": "重载/临时多态在编译时按参数类型选不相关的实现；它们背后没有共享子类型或泛型定义。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "在 TypeScript 中，为回调参数定义消费方接口带来什么？",
    "options": [
      "运行时强制",
      "自动 mock",
      "结构性检查传入对象是否提供所需操作，无需导入生产者具体类",
      "继承"
    ],
    "correctIndex": 2,
    "explanation": "消费者定义的接口结构性地检查回调是否提供所需操作，把消费者与生产者具体类解耦（DIP 味类型）。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "abstraction"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "组合根如何集中 DI？",
    "options": [
      "把每个类都做成单例",
      "把依赖藏在全局中",
      "去掉构造器",
      "把对象图构造集中在一处（main/bootstrap），组件对具体布线无感"
    ],
    "correctIndex": 3,
    "explanation": "组合根是唯一知道具体布线之处；组件只接收协作者，图谱显式且在一处可改。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "refactoring"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "“以多态替代条件”是哪种情况下的经典重构？",
    "options": [
      "同一概念上的重复类型代码 switch 把一次变更分散到多处（霰弹式修改）",
      "方法太短",
      "缺少测试",
      "类只有一个方法"
    ],
    "correctIndex": 0,
    "explanation": "当同一类型代码条件在概念变更的每个地方反复出现时，多态化为按类型类/策略可终结霰弹式修改（OCP）。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "ocp"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "作为反模式的面条代码特征是……",
    "options": [
      "结构良好的分层代码",
      "无清晰结构的切线式控制流（类似 goto 的跳转、标志驱动的纠缠），使行为难追踪难变更",
      "接口太多",
      "测试过度"
    ],
    "correctIndex": 1,
    "explanation": "面条代码以标志驱动跳转纠缠控制流，无可辨结构，使追踪和安全变更行为变得不成比例地困难。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "```\nclass Shipment {\n  assignCourier(s) {}\n  printLabel(s) {}\n  emailTracking(s) {}\n  chargeCard(s) {}\n}\n```\n\n哪种重构最能应用 SRP？",
    "options": [
      "把四个操作都加到 ShipmentInterface",
      "让 Shipment 继承 Courier",
      "把派单、打单、通知和收款拆为独立协作者；Shipment 保留货物数据/行为",
      "把四个方法都变静态"
    ],
    "correctIndex": 2,
    "explanation": "Shipment 会因派快递、打印、消息和支付等原因变更。独立协作者各得一个参与者/原因，这就是 SRP 修复。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "cohesion"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "```\nclass TaxEngine {\n  tax(country, amount) {\n    if (country === 'FR') return amount * 0.2;\n    if (country === 'DE') return amount * 0.19;\n    return amount * 0.1;\n  }\n}\n```\n\n每月都有新国家规则到来。什么破了，哪种 OCP 重构有帮助？",
    "options": [
      "TaxEngine 每次调用都需要子类",
      "if 语句太短",
      "amount 应是全局变量",
      "每月编辑 tax() 破坏封闭；注入按国家键控的税务策略"
    ],
    "correctIndex": 3,
    "explanation": "每个新国家都迫使编辑稳定的代码——这是 switch 坏味。按国家划分的策略对象（由注册表选择）以新代码添加规则。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "code-smells"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "```\nclass IntList {\n  addAll(items) { for (const i of items) this.items.push(i); }\n}\nclass UniqueIntList extends IntList {\n  addAll(items) { throw new Error('bulk unsupported'); }\n}\n```\n\nLSP 问题是什么？",
    "options": [
      "UniqueIntList 拒绝基类合法的调用（addAll），按 IntList 编的类型代码被替换时即坏",
      "IntList 职责太多",
      "addAll 应是私有的",
      "UniqueIntList 需要接口"
    ],
    "correctIndex": 0,
    "explanation": "UniqueIntList 对 IntList 合法的 addAll 抛错，所以按 IntList 编的客户端在替换下会坏——这是 LSP 的前置/后置条件违反。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "inheritance"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "```\ninterface Appliance {\n  wash(): void;\n  dry(): void;\n  fold(): void;\n}\nclass WasherOnly implements Appliance {\n  wash() {}\n  dry() { throw new Error('no dryer'); }\n  fold() { throw new Error('no'); }\n}\n```\n\nISP 诊断和修复是什么？",
    "options": [
      "把 Appliance 做成抽象类",
      "臃肿接口：拆为 Washable/Dryable/Foldable 角色接口；WasherOnly 只实现 Washable",
      "加真正的烘干硬件",
      "把 Appliance 重命名为 Machine"
    ],
    "correctIndex": 1,
    "explanation": "WasherOnly 因 Appliance 强迫它没有的能力而必须假装 dry()/fold()。角色接口（只 Washable）去掉了被迫承诺。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "```\nclass PasswordReset {\n  request(email) {\n    const mail = new SendGridMailer();\n    mail.send(email);\n  }\n}\n```\n\n哪种重构应用 DIP？",
    "options": [
      "只在测试中实例化 SendGridMailer",
      "让 PasswordReset 继承 SendGridMailer",
      "向 PasswordReset 注入 Mailer 抽象；SendGridMailer 保持外层实现",
      "从全局读取 API 密钥"
    ],
    "correctIndex": 2,
    "explanation": "PasswordReset 直接创建 SendGridMailer 把策略绑到细节并阻止测试替换。注入 Mailer 抽象倒置依赖（DIP）。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
    "topics": [
      "dip",
      "dependency-injection"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "```\nclass Pricing {\n  standardDiscount(qty) { return qty > 10 ? 0.1 : 0; }\n  seasonalMultiplier(month) { return month === 12 ? 1.2 : 1; }\n  finalPrice(qty, month, base) { return base * (1 - this.standardDiscount(qty)) * this.seasonalMultiplier(month); }\n}\n```\n\n它为何具内聚？",
    "options": [
      "它完全没有方法",
      "它依赖数据库",
      "它字段是公共的",
      "所有方法服务于同一目的——用共享定价概念计算价格"
    ],
    "correctIndex": 3,
    "explanation": "standardDiscount、seasonalMultiplier 和 finalPrice 都为定价这一单一工作贡献，共享定价概念——功能内聚。",
    "docUrl": "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
    "topics": [
      "cohesion",
      "coupling"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "```\nclass ReportRunner {\n  run() { return DbConnection.single.query('SELECT ...'); }\n}\n```\n\n哪种变更最降低耦合？",
    "options": [
      "注入 ReportRepository/数据源抽象，使 ReportRunner 依赖数据访问契约，而非全局 DB 句柄",
      "让 query() 变静态",
      "添加更多 SQL 字符串",
      "把 run() 移到基类"
    ],
    "correctIndex": 0,
    "explanation": "依赖 DbConnection.single 全局把 ReportRunner 耦合到具体单例。注入仓库抽象以数据访问契约取而代之。",
    "docUrl": "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
    "topics": [
      "coupling",
      "refactoring"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "```\ninterface Notifier {\n  notify(message: string): void;\n}\nclass SmsNotifier implements Notifier { notify(m) {} }\nclass Dispatcher {\n  constructor(private notifier: Notifier) {}\n  dispatch(m: string) { this.notifier.notify(m); }\n}\n```\n\nNotifier 接口对 Dispatcher 隐藏什么？",
    "options": [
      "消息文本",
      "通道机制（短信、邮件、推送）——Dispatcher 只依赖 notify 行为",
      "测试需要",
      "SmsNotifier 的构造器"
    ],
    "correctIndex": 1,
    "explanation": "Dispatcher 只依赖 notify(message)；具体通道（短信/邮件/推送）隐藏在 Notifier 之后，通道可被替换或伪造。",
    "docUrl": "https://en.wikipedia.org/wiki/Abstraction_(computer_science)",
    "topics": [
      "abstraction",
      "interfaces"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "```\nclass Cart {\n  items = [];\n  total() { return this.items.reduce((s,i)=>s+i.price,0); }\n}\nconst c = new Cart();\nc.items.push({price: -50});\nc.total();\n```\n\n什么问题，哪种封装重构？",
    "options": [
      "total() 太聪明",
      "Cart 需要子类",
      "公共 items 让调用方插入无效行项；暴露校验价格的 addItem() 并让 items 私有",
      "items 应是全局变量"
    ],
    "correctIndex": 2,
    "explanation": "直接 push 公共 items 插入了 total() 乐意求和的负价。把 items 私有化并在 addItem() 校验可恢复不变量。",
    "docUrl": "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)",
    "topics": [
      "encapsulation",
      "anti-patterns"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "```\nclass Renderer {\n  draw() { return 'draw'; }\n}\nclass CanvasRenderer extends Renderer {}\nclass Widget {\n  constructor(renderer) { this.renderer = renderer; }\n  paint() { return this.renderer.draw(); }\n}\n```\n\nWidget “has-a” Renderer 而不是 “is-a”。用了哪种关系？",
    "options": [
      "继承：Widget 继承 Renderer",
      "工厂方法创建",
      "Observer 订阅",
      "组合：Widget 持有并委派给传入的 Renderer 协作者"
    ],
    "correctIndex": 3,
    "explanation": "Widget 持有 Renderer 并把 paint() 委派给它：这是注入组装的 has-a 组合，不是 is-a 继承（Widget 不继承 Renderer）。",
    "docUrl": "https://en.wikipedia.org/wiki/Inheritance_(object-oriented_programming)",
    "topics": [
      "inheritance",
      "composition"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "```\ninterface Compressor { zip(data: string): string; }\nclass GzipCompressor implements Compressor { zip(d) { return 'gz:' + d; } }\nclass SnappyCompressor implements Compressor { zip(d) { return 'sn:' + d; } }\nfunction pack(c: Compressor, d: string) { return c.zip(d); }\npack(new SnappyCompressor(), 'hi');\n```\n\n返回什么？",
    "options": [
      "'sn:hi'——pack 多态地分发到 SnappyCompressor",
      "'gz:hi'——第一个实现胜出",
      "错误：存在两个压缩器",
      "'hi'——zip 被忽略"
    ],
    "correctIndex": 0,
    "explanation": "pack 调用 c.zip；传入 SnappyCompressor 时动态分发返回 'sn:hi'。静态 Compressor 类型仅限制可调用的方法。",
    "docUrl": "https://en.wikipedia.org/wiki/Polymorphism_(computer_science)",
    "topics": [
      "polymorphism",
      "strategy"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "```\ninterface Repository<T> {\n  find(id: number): T | null;\n  save(item: T): void;\n}\nclass UserService {\n  constructor(private repo: Repository<User>) {}\n}\n```\n\nRepository<T> 表达什么？",
    "options": [
      "具体用户表",
      "泛型契约：按数字 id 查找返回 T 或 null，保存接受 T——任何符合对象都满足",
      "继承自 User",
      "运行时 null 检查"
    ],
    "correctIndex": 1,
    "explanation": "Repository<T> 是泛型结构契约（对 T 的 find/save），UserService 依赖它；任何符合的实现——而非某张具体表——都满足它。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_(computing)",
    "topics": [
      "interfaces",
      "solid-in-typescript"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "```\nclass Expiry {\n  constructor(private clock: { today(): string }) {}\n  isPast(date: string) { return date < this.clock.today(); }\n}\nconst e = new Expiry({ today: () => '2026-01-15' });\ne.isPast('2026-01-01');\n```\n\n返回什么，假实现为何有用？",
    "options": [
      "false——总是使用真实今天",
      "错误：clock 必须是类",
      "true——注入的固定 today 使比较在测试中确定",
      "仅取决于时区"
    ],
    "correctIndex": 2,
    "explanation": "isPast 与注入 today 的固定 '2026-01-15' 比较，所以 '2026-01-01' 已过（true），在测试中确定。",
    "docUrl": "https://en.wikipedia.org/wiki/Dependency_injection",
    "topics": [
      "dependency-injection",
      "unit-testing"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "```\nabstract class Transport {\n  abstract deliver(): string;\n}\nclass Truck extends Transport { deliver() { return 'road'; } }\nclass Ship extends Transport { deliver() { return 'sea'; } }\nabstract class Logistics {\n  abstract createTransport(): Transport;\n  plan() { return this.createTransport().deliver(); }\n}\nclass RoadLogistics extends Logistics { createTransport() { return new Truck(); } }\nnew RoadLogistics().plan();\n```\n\n返回什么？",
    "options": [
      "'sea'——默认创建 Ship",
      "错误：createTransport 是抽象的",
      "undefined",
      "'road'——plan() 用子类创建的 Truck"
    ],
    "correctIndex": 3,
    "explanation": "RoadLogistics.createTransport() 提供 Truck，plan() 经它交付返回 'road'——工厂方法把产品选择推迟给子类。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "polymorphism"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "```\nclass Sorter {\n  constructor(private sorter: { run(a: number[]): number[] }) {}\n  sort(a: number[]) { return this.sorter.run(a); }\n}\nconst s = new Sorter({ run: a => [...a].sort((x,y)=>x-y) });\ns.sort([3,1,2]).join(',');\n```\n\n返回什么？",
    "options": [
      "'1,2,3'——委派给注入的排序策略",
      "'3,1,2'——策略被忽略",
      "错误：对象字面量不能是策略",
      "'321'"
    ],
    "correctIndex": 0,
    "explanation": "sort 委派给注入的 run 函数，它升序排序，所以 join(',') 得 '1,2,3'——函数值策略被组合进来。",
    "docUrl": "https://en.wikipedia.org/wiki/Strategy_pattern",
    "topics": [
      "strategy",
      "ocp"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "```\nclass NewsRoom {\n  private subs: Array<(h: string)=>void> = [];\n  subscribe(fn) { this.subs.push(fn); }\n  publish(h: string) { this.subs.forEach(fn => fn(h)); }\n}\n```\n\n订阅者与 NewsRoom 如何解耦？",
    "options": [
      "NewsRoom 导入每个订阅者类",
      "它们注册回调；NewsRoom 只知道回调形状，不知订阅者类型",
      "每个订阅者子类化 NewsRoom",
      "订阅者轮询全局"
    ],
    "correctIndex": 1,
    "explanation": "订阅者注册普通回调；NewsRoom 只依赖 (h:string)=>void，从不依赖具体订阅者类（Observer 解耦）。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "coupling"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "```\ninterface Payment {\n  charge(cents: number): boolean;\n}\nclass StripeLike {\n  pay(amountDollars: number) { return amountDollars > 0; }\n}\nclass PaymentAdapter implements Payment {\n  constructor(private s: StripeLike) {}\n  charge(cents: number) { return this.s.pay(cents / 100); }\n}\n```\n\nPaymentAdapter 桥接什么？",
    "options": [
      "什么都不桥接：接口相同",
      "新支付算法",
      "单位与命名：Payment 期望的 cents/charge() 对比 StripeLike 提供的 dollars/pay()",
      "数据库持久化"
    ],
    "correctIndex": 2,
    "explanation": "PaymentAdapter 翻译 cents->dollars 与 charge()->pay()，把 Payment 期望接口桥接到 StripeLike 不兼容的接口。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "interfaces"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "```\ninterface Writer { write(s: string): string; }\nclass PlainWriter implements Writer { write(s) { return s; } }\nclass UpperWriter implements Writer {\n  constructor(private inner: Writer) {}\n  write(s: string) { return this.inner.write(s).toUpperCase(); }\n}\nnew UpperWriter(new PlainWriter()).write('ok');\n```\n\n返回什么？",
    "options": [
      "'ok'——装饰被忽略",
      "错误：UpperWriter 必须继承 PlainWriter",
      "'OKOK'",
      "'OK'——装饰器转发给 PlainWriter 再把结果转大写"
    ],
    "correctIndex": 3,
    "explanation": "UpperWriter 把 write('ok') 转发给 PlainWriter（'ok'），再把委派结果转大写为 'OK'——包装添加的 Decorator 行为。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "composition"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "```\nabstract class Exporter {\n  export() { const rows = this.load(); return this.render(rows); }\n  load(): string[] { return []; }\n  abstract render(rows: string[]): string;\n}\nclass CsvExporter extends Exporter { render(rows) { return rows.join(','); } }\n```\n\n哪种模式固定 export() 的先 load 后 render 顺序？",
    "options": [
      "模板方法：export() 是骨架；CsvExporter 提供 render()",
      "Strategy：render 被注入",
      "工厂方法：CsvExporter 创建 Exporter",
      "Facade"
    ],
    "correctIndex": 0,
    "explanation": "export() 固定先 load 后 render；CsvExporter 重写基本步骤 render。这种带子类步骤的不变量骨架是模板方法。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "```\nclass BookingFacade {\n  constructor(private flights, private hotels, private payments) {}\n  bookTrip(req) {\n    const f = this.flights.reserve(req);\n    const id = this.payments.charge(req.budget);\n    this.hotels.hold(f, id);\n    return id;\n  }\n}\n```\n\nBookingFacade 让客户端免去做什么？",
    "options": [
      "学习 Facade 接口",
      "自己按正确顺序协调航班、支付和酒店",
      "测试各子系统",
      "永远使用子系统"
    ],
    "correctIndex": 1,
    "explanation": "客户端调用 bookTrip() 而非自己排序航班预订、支付和酒店预留——Facade 隐藏了这种协调。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "abstraction"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "```\nfunction discountFor(user) {\n  if (user.tier === 'gold') return 0.2;\n  if (user.tier === 'silver') return 0.1;\n  return 0;\n}\nfunction shippingFor(user) {\n  if (user.tier === 'gold') return 0;\n  if (user.tier === 'silver') return 5;\n  return 9;\n}\n```\n\n添加 'platinum' 等级时，哪种坏味/重构贴合？",
    "options": [
      "长方法：缩短两个函数",
      "死代码：删一个函数",
      "重复的等级 switch = 霰弹式修改风险；以多态替代条件为每个等级的策略对象",
      "特性依恋：把 tier 移到 discountFor"
    ],
    "correctIndex": 2,
    "explanation": "等级逻辑在两个 switch 中重复，所以 platinum 等级意味着两处都要找（霰弹式修改）。按等级策略对象把每个等级规则局部化。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "```\nclass StringTools {\n  reverse(s) {}\n  countWords(s) {}\n  isPalindrome(s) {}\n  toTitleCase(s) {}\n}\n```\n\n与混合的 Utils 类相比，StringTools 更好是因为……",
    "options": [
      "它方法更多",
      "它用继承",
      "它没有封装",
      "它具内聚：每个方法都为明确目的操作字符串"
    ],
    "correctIndex": 3,
    "explanation": "四个方法都是服务同一主题的字符串操作，不同于大杂烩 Utils；这种共享目的是内聚。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "cohesion"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "```\nclass FakeClock { now() { return 1000; } }\nclass Session {\n  constructor(private clock: { now(): number }) {}\n  expired(now: number) { return now - this.clock.now() > 600; }\n}\nnew Session(new FakeClock()).expired(2000);\n```\n\n返回什么？",
    "options": [
      "true——2000-1000 超过 600，因假时钟而确定",
      "false——用真实时间",
      "错误：FakeClock 不是子类",
      "取决于系统负载"
    ],
    "correctIndex": 0,
    "explanation": "expired 用 FakeClock 固定 now 计算 2000 - 1000 = 1000 > 600，返回 true 而不碰真实时间。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "dependency-injection"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "```\ntype Result<T> = { ok: true; value: T } | { ok: false; error: string };\nfunction unwrap(r: Result<number>) {\n  if (r.ok) return r.value;\n  throw new Error(r.error);\n}\nunwrap({ ok: true, value: 7 });\n```\n\n返回什么，联合保证了什么？",
    "options": [
      "不能抛错",
      "7——ok 分支收窄到携带 value 的变体；error/value 不能同时在",
      "true",
      "undefined，因 Result 被擦除无效果"
    ],
    "correctIndex": 1,
    "explanation": "unwrap 在 r.ok 上收窄并返回 value 7；判别联合保证 ok 分支有 value、失败分支有 error，绝不混合。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "interfaces"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "```\nfunction Layout({ header, children }) {\n  return <div><header>{header}</header><main>{children}</main></div>;\n}\n```\n\nLayout 展示哪种 React SOLID 实践？",
    "options": [
      "继承自 BaseLayout 类",
      "在 Layout 内取数",
      "通过 props/槽位的组合：调用方提供 header 与主体，而非 Layout 继承变体",
      "全局状态"
    ],
    "correctIndex": 2,
    "explanation": "header 与 children 由调用方作为 props 提供，用片段组合 Layout，而非子类化布局变体。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "composition"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "```\ninterface OrderRepo { find(id: string): Promise<Order>; }\nclass PlaceOrder {\n  constructor(private repo: OrderRepo) {}\n  run(id: string) { return this.repo.find(id); }\n}\nclass SqlOrderRepo implements OrderRepo { async find(id: string) { return null; } }\n```\n\n展示了哪种依赖方向？",
    "options": [
      "PlaceOrder 直接依赖 SQL",
      "SqlOrderRepo 依赖 PlaceOrder",
      "OrderRepo 继承 PlaceOrder",
      "PlaceOrder 依赖 OrderRepo 端口；SqlOrderRepo 是实现它的外层适配器——依赖指向内侧"
    ],
    "correctIndex": 3,
    "explanation": "用例仅指名端口，SQL 类在外环实现它；箭头指向内层用例，这就是整洁架构/DIP 规则。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "```\nclass BankAccount {\n  private cents = 0;\n  deposit(c: number) { if (c <= 0) throw new Error('amount'); this.cents += c; }\n  balance() { return this.cents; }\n}\n```\n\n展示了哪种 DDD 实践？",
    "options": [
      "保护不变量的聚合根：存款在改变私有状态前先校验",
      "加载账户的仓库",
      "带可变字段的公共 DTO",
      "账本之上的 Facade"
    ],
    "correctIndex": 0,
    "explanation": "BankAccount 仅通过 deposit() 改变状态，它强制 amount > 0，保持私有状态一致——聚合封装。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "```\nclass FakeRepo { data = new Map(); async find(id) { return this.data.get(id) ?? null; } }\nclass GetUser {\n  constructor(private repo: { find(id): Promise<any> }) {}\n  async run(id: number) { return this.repo.find(id); }\n}\n```\n\nFakeRepo 为何能在 GetUser 测试中无需子类化即可工作？",
    "options": [
      "FakeRepo 继承真实仓库",
      "GetUser 依赖带 find 形状的抽象（结构化类型），假实现直接满足之",
      "GetUser 用全局注册表",
      "TypeScript 运行时检查 instanceof"
    ],
    "correctIndex": 1,
    "explanation": "构造器类型只要求 find(id)；FakeRepo 提供它，所以替身无需继承即可替换。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "```\nclass KitchenSink {\n  parse() {}\n  render() {}\n  queryDb() {}\n  sendEmail() {}\n  compress() {}\n  auth() {}\n  run() { /* everything */ }\n}\n```\n\n哪种反模式最贴合 KitchenSink？",
    "options": [
      "子系统之上的 Facade",
      "Strategy 选择",
      "上帝对象：一个类集中不相关子系统",
      "模板方法骨架"
    ],
    "correctIndex": 2,
    "explanation": "KitchenSink 知道并做解析、渲染、DB、邮件、压缩和鉴权——这是臃肿的上帝对象，不同于薄 Facade。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "srp"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "```\nclass CheckoutService {\n  constructor() { this.inventory = new Inventory(); this.mailer = new Mailer(); }\n  buy(cart) { this.inventory.reserve(cart); this.mailer.send('bought'); }\n}\n```\n\n哪两项改进适用？",
    "options": [
      "按支付方式添加 switch",
      "让 buy() 变静态",
      "把 Inventory 合并进 Mailer",
      "把预留与通知拆开（SRP）并注入两个协作者（DIP）"
    ],
    "correctIndex": 3,
    "explanation": "CheckoutService 同时预留库存和发邮件（SRP），还自己构造两个细节（DIP）；提取并注入协作者可同时修复两者。",
    "docUrl": "https://en.wikipedia.org/wiki/Single-responsibility_principle",
    "topics": [
      "srp",
      "dependency-injection"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "```\nclass Notifier {\n  send(user, channel) {\n    if (channel === 'push') return this.push(user);\n    return this.email(user);\n  }\n}\n```\n\n通过编辑 send() 添加 'webhook' 通道违反哪个原则，OCP 修复是什么？",
    "options": [
      "OCP；注入按调用方选择的各通道通知策略",
      "SRP；拆分用户模型",
      "LSP；抽象 Notifier",
      "ISP；拆分接口"
    ],
    "correctIndex": 0,
    "explanation": "每个通道都要编辑 send()，它对修改开放。共同接口之后的各通道策略以新代码添加 webhook。",
    "docUrl": "https://en.wikipedia.org/wiki/Open–closed_principle",
    "topics": [
      "ocp",
      "strategy"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "```\nclass Greeter {\n  greet() { return 'hello'; }\n}\nclass MuteGreeter extends Greeter {\n  greet() { throw new Error('...'); }\n}\nfunction welcome(g: Greeter) { return g.greet(); }\n\nwelcome(new MuteGreeter()) 做什么，违反哪个原则？\n```",
    "options": [
      "返回 'hello'——基类总是胜出",
      "抛错——MuteGreeter 拒绝基类 greet() 契约，破坏 LSP 可替换性",
      "静默返回 undefined",
      "只有 ISP 破坏"
    ],
    "correctIndex": 1,
    "explanation": "welcome 依赖 Greeter.greet() 总能打出招呼；MuteGreeter 对这一基类合法调用抛错，是教科书式的 LSP 违反。",
    "docUrl": "https://en.wikipedia.org/wiki/Liskov_substitution_principle",
    "topics": [
      "lsp",
      "composition"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "```\ninterface SmartDevice {\n  toggle(): void;\n  dim(): void;\n  playAudio(): void;\n}\nclass Plug implements SmartDevice {\n  toggle() {}\n  dim() { throw new Error('no dimmer'); }\n  playAudio() { throw new Error('no speaker'); }\n}\n```\n\nPlug 的 ISP 修复是什么？",
    "options": [
      "把 SmartDevice 做成抽象类",
      "给 Plug 一个 dimmer 桩",
      "收窄角色接口（toggle 的 Switchable）；Plug 只实现 Switchable",
      "把 SmartDevice 重命名为 Device"
    ],
    "correctIndex": 2,
    "explanation": "Plug 被迫假装 dim/playAudio。只含 toggle() 的 Switchable 角色接口符合插头实际提供的能力。",
    "docUrl": "https://en.wikipedia.org/wiki/Interface_segregation_principle",
    "topics": [
      "isp",
      "interfaces"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "```\nfunction makeFormatter(kind: string) {\n  if (kind === 'csv') return (v: string[]) => v.join(',');\n  if (kind === 'tsv') return (v: string[]) => v.join('\\t');\n  throw new Error('kind');\n}\n```\n\n添加 'pipe' 种类需编辑 makeFormatter。哪种与 SOLID 一致的精炼有帮助？",
    "options": [
      "永远添加第三个 if 分支",
      "把 makeFormatter 做成类层次根",
      "返回全局格式化器",
      "把创建移到按种类划分的工厂对象/注册表之后，新种类注册时无需编辑选择器"
    ],
    "correctIndex": 3,
    "explanation": "集中 switch 仍要每种编辑选择器。工厂条目注册表（或工厂方法子类）靠添加扩展，恢复 OCP。",
    "docUrl": "https://en.wikipedia.org/wiki/Factory_method_pattern",
    "topics": [
      "factory-method",
      "strategy"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "```\ninterface Listener { onEvent(text: string): void; }\nclass Broadcaster {\n  private ls: Listener[] = [];\n  add(l: Listener) { this.ls.push(l); }\n  emit(t: string) { this.ls.forEach(l => l.onEvent(t)); }\n}\n```\n\n哪种模式把 Broadcaster 与监听器类型解耦？",
    "options": [
      "通过 Listener 接口的 Observer：Broadcaster 只知道 onEvent",
      "按监听器继承",
      "全局监听器列表",
      "直接导入监听器类"
    ],
    "correctIndex": 0,
    "explanation": "Broadcaster 仅依赖 Listener 契约，以多态通知注册者——没有具体导入的 Observer 解耦。",
    "docUrl": "https://en.wikipedia.org/wiki/Observer_pattern",
    "topics": [
      "observer",
      "interfaces"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "```\ninterface Reader { read(): string; }\nclass XmlApi { fetchXml() { return '<x/>'; } }\nclass XmlReaderAdapter implements Reader {\n  constructor(private api: XmlApi) {}\n  read() { return this.api.fetchXml(); }\n}\nnew XmlReaderAdapter(new XmlApi()).read();\n```\n\n返回什么？",
    "options": [
      "错误：XmlApi 未实现 Reader",
      "'<x/>'——对象适配器经 read() 委派 fetchXml()",
      "'read'",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "适配器组合/包装 XmlApi，并按 Reader 要求暴露 read()，为客户端转换不兼容接口。",
    "docUrl": "https://en.wikipedia.org/wiki/Adapter_pattern",
    "topics": [
      "adapter",
      "composition"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "```\ninterface Logger { log(msg: string): void; }\nclass ConsoleLogger implements Logger { log(m) {} }\nclass StampLogger implements Logger {\n  constructor(private inner: Logger) {}\n  log(m: string) { this.inner.log('[stamp] ' + m); }\n}\nnew StampLogger(new ConsoleLogger()).log('hi');\n```\n\nStampLogger 为何是 Decorator？",
    "options": [
      "它把 Logger 转为新接口",
      "它继承 ConsoleLogger 的方法",
      "它包装另一个 Logger（同一接口），在委派前增强消息",
      "它创建 Logger 实例"
    ],
    "correctIndex": 2,
    "explanation": "StampLogger 对 Logger 客户端透明，同时靠委派添加打戳行为——这是 Decorator 意图，不是接口转换。",
    "docUrl": "https://en.wikipedia.org/wiki/Decorator_pattern",
    "topics": [
      "decorator",
      "interfaces"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "```\nabstract class Builder {\n  build() { this.partA(); this.partB(); }\n  partA() {}\n  abstract partB(): void;\n}\nclass HouseBuilder extends Builder { partB() {} }\n```\n\n哪种模式保证 partA() 总是先于 partB() 运行？",
    "options": [
      "工厂方法：Builder 创建 HouseBuilder",
      "Strategy：partB 被注入",
      "Observer：partA 通知 partB",
      "模板方法：build() 是固定骨架，调用子类提供的 partB"
    ],
    "correctIndex": 3,
    "explanation": "build() 硬编码顺序并把可变步骤委派给子类重写——这是模板方法的不变量骨架。",
    "docUrl": "https://en.wikipedia.org/wiki/Template_method_pattern",
    "topics": [
      "template-method",
      "inheritance"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "```\nclass Checkout {\n  constructor(private cart, private payments, private shipping) {}\n  place() {\n    const total = this.cart.total();\n    const id = this.payments.charge(total);\n    this.shipping.schedule(id);\n    return id;\n  }\n}\n```\n\nCheckout 对调用方扮演什么重构角色？",
    "options": [
      "Facade：一个 place() 入口点隐藏购物车/支付/配送编排",
      "吞下三者的上帝对象",
      "把 cart 转为 payments 的适配器",
      "静态工具带"
    ],
    "correctIndex": 0,
    "explanation": "Checkout 在单个操作之后薄薄地协调三个协作者；调用方无需排序它们，这是 Facade 而非吞噬或转换。",
    "docUrl": "https://en.wikipedia.org/wiki/Facade_pattern",
    "topics": [
      "facade",
      "refactoring"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "```\nclass Pricer {\n  total(items: {price:number}[]) {\n    let t = 0;\n    for (const i of items) t += i.price;\n    return t;\n  }\n}\n```\n\n把循环提取为 sumPrices(items) 并从 total() 调用，是安全重构因为……",
    "options": [
      "新增了折扣功能",
      "可观察行为（相同输入->相同总价）不变；对 total() 的现有测试仍通过",
      "total() 签名改变了",
      "测试不再必要"
    ],
    "correctIndex": 1,
    "explanation": "提取精确保持行为——这是重构的定义性安全性质——所以既有测试可仲裁正确性。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "tests-and-solid"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "```\nclass Processor {\n  run(o) {\n    a.update(o.x);\n    b.update(o.y);\n    c.update(o.z);\n    d.update(o.w);\n  }\n}\n```\n\n穿透 o 并触及四个协作者最可能表明哪种坏味？",
    "options": [
      "死代码",
      "基本类型痴迷",
      "长方法/特性依恋倾向：Processor 编排他人内部，而非委派连贯行为",
      "只是大类"
    ],
    "correctIndex": 2,
    "explanation": "Processor 穿透 o 进入四个协作者的 update 方法，编排其内部——属特性依恋/长方法范畴；补救是把连贯行为委派给每个协作者。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "```\nclass EmailNormalizer {\n  normalize(email: string) { return email.trim().toLowerCase(); }\n}\n```\n\n哪种测试最适合 normalize 的单元测试？",
    "options": [
      "启动邮件服务器并发邮件",
      "mock trim() 与 toLowerCase()",
      "检查类文件存在",
      "expect(new EmailNormalizer().normalize('  A@B.C ')).toBe('a@b.c')——孤立输入/输出断言"
    ],
    "correctIndex": 3,
    "explanation": "normalize 纯且无依赖，所以对 '  A@B.C ' 去空格/小写到 'a@b.c' 的直接断言是理想的快速隔离单元测试。",
    "docUrl": "https://martinfowler.com/bliki/UnitTest.html",
    "topics": [
      "unit-testing",
      "refactoring"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "```\ninterface Clock { now(): number; }\nclass TokenService {\n  constructor(private clock: Clock) {}\n  issue() { return this.clock.now(); }\n}\n```\n\n展示了哪种 TypeScript 中的 DIP 实践？",
    "options": [
      "TokenService 依赖 Clock 抽象；任何带 now() 形状的对象（真实或假）都可注入",
      "TokenService 继承 Clock",
      "issue() 直接读 Date.now()",
      "Clock 是单例"
    ],
    "correctIndex": 0,
    "explanation": "TokenService 只指名所需的 Clock 形状并经构造接收——以结构化类型表达 DIP，假实现可替真实时间。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-typescript",
      "dip"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "```\nfunction UserBadge({ user }) {\n  const label = fetchLabel(user.id);\n  return <span>{label}</span>;\n}\n```\n\n哪种 SRP 拆分适合 UserBadge？",
    "options": [
      "给 UserBadge 添加取数分支",
      "把取数提取到 hook/容器；UserBadge 渲染传入的 label",
      "让 UserBadge 继承基组件",
      "把 fetch 内联进 JSX"
    ],
    "correctIndex": 1,
    "explanation": "取数（数据理由）与渲染 label（呈现理由）是独立职责；提取取数可让 UserBadge 纯粹做展示。",
    "docUrl": "https://en.wikipedia.org/wiki/SOLID",
    "topics": [
      "solid-in-react",
      "srp"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "```\nclass TransferMoney {\n  constructor(private accounts: AccountPort) {}\n  run(cmd) { return this.accounts.move(cmd.from, cmd.to, cmd.amount); }\n}\ninterface AccountPort { move(from: string, to: string, amount: number): void; }\n```\n\n主要架构要点是什么？",
    "options": [
      "TransferMoney 依赖 SQL",
      "AccountPort 继承 TransferMoney",
      "用例依赖向内端口（AccountPort）；数据库适配器在外实现它",
      "实体实现该端口"
    ],
    "correctIndex": 2,
    "explanation": "TransferMoney 依赖向内的 AccountPort 抽象；账户存储是实现它的外层适配器，保持箭头指向内侧。",
    "docUrl": "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
    "topics": [
      "clean-architecture",
      "dip"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "```\nclass Order {\n  private status: string = 'new';\n  pay() { if (this.status !== 'new') throw new Error('state'); this.status = 'paid'; }\n  isPaid() { return this.status === 'paid'; }\n}\n```\n\nOrder 展示哪种 DDD/SOLID 思想？",
    "options": [
      "暴露 status 供直接写入的 DTO",
      "仓库",
      "工厂",
      "在私有状态之后守护状态不变量的聚合/实体行为（只能从 'new' 支付）"
    ],
    "correctIndex": 3,
    "explanation": "pay() 守护 new->paid 转换，status 保持私有，所以作为聚合根的 Order 保护其生命周期不变量免受外部写入。",
    "docUrl": "https://en.wikipedia.org/wiki/Domain-driven_design",
    "topics": [
      "ddd",
      "encapsulation"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "```\nclass PriceService {\n  total(cart) {\n    const tax = new TaxCalculator().for(cart);\n    const fee = new Gateway().fee();\n    return cart.sum() + tax + fee;\n  }\n}\n```\n\n为何 PriceService 这样写难以单元测试？",
    "options": [
      "它在 total() 内具体构造 TaxCalculator 与 Gateway，测试无法替换受控值",
      "它参数太多",
      "它返回数字",
      "它缺少基类"
    ],
    "correctIndex": 0,
    "explanation": "在 total() 内构造 TaxCalculator 与 Gateway 把具体协作者硬连线，阻止测试注入已知税费值。",
    "docUrl": "https://en.wikipedia.org/wiki/Test-driven_development",
    "topics": [
      "tests-and-solid",
      "dependency-injection"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "```\nclass Utils {\n  static formatDate() {}\n  static validate() {}\n  static connectDb() {}\n  static renderMenu() {}\n  static sendMail() {}\n}\n```\n\n最接近哪种反模式/坏味？",
    "options": [
      "Facade",
      "大杂烩工具类（低内聚/霰弹式修改）：无主题的不相关静态方法",
      "策略集合",
      "模板钩子"
    ],
    "correctIndex": 1,
    "explanation": "不相关的静态辅助（日期、校验、DB、菜单、邮件）放一类是大杂烩/低内聚的坏味；应按主题拆分。",
    "docUrl": "https://en.wikipedia.org/wiki/Anti-pattern",
    "topics": [
      "anti-patterns",
      "code-smells"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "```\nclass Cart {\n  total(items) {\n    let sum = 0;\n    for (const i of items) { if (i.active) sum += i.price; }\n    return sum;\n  }\n}\n```\n\n把循环提取为 sumActive(items) 是……的例子。",
    "options": [
      "添加功能",
      "改变行为以排除非活跃项作为新规则",
      "提取方法重构：行为保持、意图命名",
      "改变总价的完善性维护"
    ],
    "correctIndex": 2,
    "explanation": "把活跃项求和提取为命名辅助函数保持 total() 行为同时改善可读性——教科书式提取方法重构。",
    "docUrl": "https://en.wikipedia.org/wiki/Code_refactoring",
    "topics": [
      "refactoring",
      "code-smells"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "```\nclass Order {\n  calculateTotal() { /* tax, shipping and discount logic in one long method */ }\n}\n```\n\n哪种坏味和重构最贴合？",
    "options": [
      "死代码；删除 calculateTotal",
      "特性依恋；把逻辑移到数据库",
      "LSP 违反；子类化 Order",
      "长方法；把税费、运费和折扣提取为命名方法/对象"
    ],
    "correctIndex": 3,
    "explanation": "一个方法混税费、运费和折扣是长方法；提取每个命名计算保持行为不变，同时使之可读可测。",
    "docUrl": "https://martinfowler.com/bliki/CodeSmell.html",
    "topics": [
      "code-smells",
      "refactoring"
    ]
  }
];
