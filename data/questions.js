const quizData = {
  categories: [
    {
      id: "basics",
      name: "Java Basics",
      icon: "☕",
      color: "#E8A020",
      description: "Fundamentals of Java programming",
      questions: [
        {
          id: 1,
          question: "Which of the following is the correct way to declare a variable in Java?",
          options: ["int x = 5;", "x int = 5;", "5 = int x;", "variable int x = 5;"],
          answer: 0,
          explanation: "In Java, variable declaration follows the syntax: dataType variableName = value;",
          difficulty: "Easy"
        },
        {
          id: 2,
          question: "What is the default value of a boolean variable in Java?",
          options: ["true", "false", "null", "0"],
          answer: 1,
          explanation: "In Java, the default value of a boolean instance variable is 'false'.",
          difficulty: "Easy"
        },
        {
          id: 3,
          question: "Which of the following is NOT a primitive data type in Java?",
          options: ["int", "boolean", "String", "char"],
          answer: 2,
          explanation: "String is a class (object) in Java, not a primitive data type. The 8 primitives are: byte, short, int, long, float, double, boolean, char.",
          difficulty: "Easy"
        },
        {
          id: 4,
          question: "What is the size of an int in Java?",
          options: ["8 bits", "16 bits", "32 bits", "64 bits"],
          answer: 2,
          explanation: "In Java, an int is always 32 bits (4 bytes), regardless of the platform.",
          difficulty: "Easy"
        },
        {
          id: 5,
          question: "Which keyword is used to define a constant in Java?",
          options: ["const", "final", "static", "constant"],
          answer: 1,
          explanation: "The 'final' keyword is used to declare constants in Java. Once assigned, the value cannot be changed.",
          difficulty: "Easy"
        },
        {
          id: 6,
          question: "What does JVM stand for?",
          options: ["Java Visual Machine", "Java Virtual Machine", "Java Variable Method", "Java Verified Module"],
          answer: 1,
          explanation: "JVM stands for Java Virtual Machine. It is the engine that drives Java programs, providing runtime environment for bytecode execution.",
          difficulty: "Easy"
        },
        {
          id: 7,
          question: "Which operator is used for string concatenation in Java?",
          options: ["&", ".", "+", "concat"],
          answer: 2,
          explanation: "The '+' operator is used for string concatenation in Java. E.g., \"Hello\" + \" World\" = \"Hello World\".",
          difficulty: "Easy"
        },
        {
          id: 8,
          question: "What will System.out.println(10 / 3) print?",
          options: ["3.33", "3", "3.333333", "Error"],
          answer: 1,
          explanation: "Since both 10 and 3 are integers, Java performs integer division and the result is 3 (decimal truncated).",
          difficulty: "Medium"
        }
      ]
    },
    {
      id: "oop",
      name: "OOP Concepts",
      icon: "🧩",
      color: "#5B6DCD",
      description: "Object-Oriented Programming principles",
      questions: [
        {
          id: 1,
          question: "Which OOP principle is implemented by hiding internal details of a class?",
          options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
          answer: 2,
          explanation: "Encapsulation is the process of wrapping data (variables) and code (methods) together as a single unit, hiding internal details using access modifiers.",
          difficulty: "Easy"
        },
        {
          id: 2,
          question: "Which keyword is used to inherit a class in Java?",
          options: ["implements", "extends", "inherits", "super"],
          answer: 1,
          explanation: "The 'extends' keyword is used for class inheritance in Java. A child class extends a parent class.",
          difficulty: "Easy"
        },
        {
          id: 3,
          question: "What is method overloading in Java?",
          options: [
            "Having the same method name with different return types only",
            "Having multiple methods with same name but different parameters",
            "Overriding a method in a subclass",
            "Using multiple inheritance"
          ],
          answer: 1,
          explanation: "Method overloading means having multiple methods with the same name but different parameter lists (type, number, or order).",
          difficulty: "Medium"
        },
        {
          id: 4,
          question: "Which of the following cannot be inherited by a subclass?",
          options: ["Public methods", "Protected variables", "Private members", "Default methods"],
          answer: 2,
          explanation: "Private members of a class are not inherited by subclasses. They can only be accessed within the class where they are declared.",
          difficulty: "Medium"
        },
        {
          id: 5,
          question: "What is the purpose of an abstract class in Java?",
          options: [
            "To create objects directly",
            "To provide a blueprint that other classes must follow",
            "To prevent inheritance",
            "To allow multiple inheritance"
          ],
          answer: 1,
          explanation: "Abstract classes serve as blueprints. They can have abstract methods (without implementation) that must be implemented by subclasses.",
          difficulty: "Medium"
        },
        {
          id: 6,
          question: "Which keyword is used to call a parent class constructor in Java?",
          options: ["parent()", "super()", "base()", "this()"],
          answer: 1,
          explanation: "super() is used to call the parent class constructor. It must be the first statement in the child class constructor.",
          difficulty: "Medium"
        },
        {
          id: 7,
          question: "What is the difference between an interface and an abstract class?",
          options: [
            "No difference",
            "Interface can have constructors, abstract class cannot",
            "Interface supports multiple inheritance, abstract class does not",
            "Abstract class cannot have any methods"
          ],
          answer: 2,
          explanation: "A class can implement multiple interfaces (multiple inheritance) but can only extend one abstract class (single inheritance).",
          difficulty: "Hard"
        },
        {
          id: 8,
          question: "What is runtime polymorphism in Java?",
          options: [
            "Method overloading",
            "Method overriding resolved at compile time",
            "Method overriding resolved at runtime",
            "Using final keyword"
          ],
          answer: 2,
          explanation: "Runtime polymorphism (dynamic dispatch) occurs when a method call to an overridden method is resolved at runtime based on the actual object type.",
          difficulty: "Hard"
        }
      ]
    },
    {
      id: "collections",
      name: "Collections & Generics",
      icon: "📦",
      color: "#2BAC76",
      description: "Java Collections Framework",
      questions: [
        {
          id: 1,
          question: "Which collection allows duplicate elements in Java?",
          options: ["Set", "Map", "List", "TreeSet"],
          answer: 2,
          explanation: "List allows duplicate elements and maintains insertion order. Set does not allow duplicates.",
          difficulty: "Easy"
        },
        {
          id: 2,
          question: "What is the initial capacity of an ArrayList in Java?",
          options: ["0", "5", "10", "16"],
          answer: 2,
          explanation: "The default initial capacity of an ArrayList is 10. It grows dynamically as elements are added.",
          difficulty: "Medium"
        },
        {
          id: 3,
          question: "Which Map implementation maintains insertion order?",
          options: ["HashMap", "TreeMap", "LinkedHashMap", "Hashtable"],
          answer: 2,
          explanation: "LinkedHashMap maintains the insertion order of elements. HashMap does not guarantee order, and TreeMap sorts by keys.",
          difficulty: "Medium"
        },
        {
          id: 4,
          question: "What does the 'E' represent in ArrayList<E>?",
          options: ["Error type", "Element type (generic)", "Enum type", "Empty type"],
          answer: 1,
          explanation: "'E' is a type parameter (generic) representing the element type. It's a convention meaning 'Element'.",
          difficulty: "Medium"
        },
        {
          id: 5,
          question: "Which interface does HashMap implement?",
          options: ["List", "Set", "Map", "Queue"],
          answer: 2,
          explanation: "HashMap implements the Map interface. It stores key-value pairs and doesn't allow duplicate keys.",
          difficulty: "Easy"
        },
        {
          id: 6,
          question: "What is the time complexity of get() in a HashMap?",
          options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
          answer: 0,
          explanation: "HashMap provides O(1) average time complexity for get() operations using hashing. In worst case (many collisions) it can be O(n).",
          difficulty: "Hard"
        },
        {
          id: 7,
          question: "Which collection class is thread-safe in Java?",
          options: ["ArrayList", "HashMap", "Vector", "LinkedList"],
          answer: 2,
          explanation: "Vector is a thread-safe implementation of a dynamic array. ArrayList is not synchronized. Use Collections.synchronizedList() for thread-safe ArrayList.",
          difficulty: "Medium"
        },
        {
          id: 8,
          question: "What does the Iterator's remove() method do?",
          options: [
            "Removes all elements from the collection",
            "Removes the last element returned by next()",
            "Removes an element by index",
            "It doesn't exist in Iterator"
          ],
          answer: 1,
          explanation: "The Iterator's remove() method removes the last element returned by the next() method from the underlying collection.",
          difficulty: "Hard"
        }
      ]
    },
    {
      id: "exceptions",
      name: "Exception Handling",
      icon: "⚠️",
      color: "#D64045",
      description: "Error and exception management",
      questions: [
        {
          id: 1,
          question: "Which block is always executed regardless of whether an exception occurs?",
          options: ["try", "catch", "finally", "throw"],
          answer: 2,
          explanation: "The 'finally' block always executes, whether or not an exception is thrown or caught. It's used for cleanup operations.",
          difficulty: "Easy"
        },
        {
          id: 2,
          question: "What is the parent class of all exceptions in Java?",
          options: ["Error", "Exception", "Throwable", "RuntimeException"],
          answer: 2,
          explanation: "Throwable is the root class of all exceptions and errors in Java. Both Exception and Error extend Throwable.",
          difficulty: "Medium"
        },
        {
          id: 3,
          question: "Which of the following is a checked exception?",
          options: ["NullPointerException", "ArrayIndexOutOfBoundsException", "IOException", "ClassCastException"],
          answer: 2,
          explanation: "IOException is a checked exception that must be declared in the method signature or caught. The others are unchecked (RuntimeException subclasses).",
          difficulty: "Medium"
        },
        {
          id: 4,
          question: "What keyword is used to manually throw an exception?",
          options: ["throws", "throw", "catch", "exception"],
          answer: 1,
          explanation: "'throw' is used to explicitly throw an exception. 'throws' is used in method signatures to declare that a method may throw exceptions.",
          difficulty: "Easy"
        },
        {
          id: 5,
          question: "Can we have a try block without a catch block in Java?",
          options: ["No, always need catch", "Yes, if there's a finally block", "Yes, always", "No, never"],
          answer: 1,
          explanation: "A try block must be followed by either a catch block, a finally block, or both. try-finally without catch is valid.",
          difficulty: "Medium"
        },
        {
          id: 6,
          question: "What is a custom exception in Java?",
          options: [
            "An exception from java.lang package",
            "A user-defined class extending Exception or RuntimeException",
            "An exception with custom messages only",
            "An exception caught by multiple catch blocks"
          ],
          answer: 1,
          explanation: "A custom exception is a user-defined exception class that extends Exception (checked) or RuntimeException (unchecked) to represent application-specific errors.",
          difficulty: "Medium"
        },
        {
          id: 7,
          question: "What happens when an exception is not caught?",
          options: [
            "Program continues normally",
            "Exception is ignored",
            "JVM terminates the program and prints stack trace",
            "Program restarts"
          ],
          answer: 2,
          explanation: "If an exception is not caught, it propagates up the call stack. If it reaches the main method uncaught, the JVM terminates the program and prints a stack trace.",
          difficulty: "Easy"
        },
        {
          id: 8,
          question: "Which exception is thrown when accessing an array with invalid index?",
          options: ["IndexException", "ArrayException", "ArrayIndexOutOfBoundsException", "OutOfBoundsException"],
          answer: 2,
          explanation: "ArrayIndexOutOfBoundsException is thrown when you try to access an array element with an index that's negative or >= array length.",
          difficulty: "Easy"
        }
      ]
    },
    {
      id: "multithreading",
      name: "Multithreading",
      icon: "🔄",
      color: "#7B2D8B",
      description: "Concurrency and thread management",
      questions: [
        {
          id: 1,
          question: "Which method is called to start a thread in Java?",
          options: ["run()", "start()", "execute()", "begin()"],
          answer: 1,
          explanation: "start() method is called to begin thread execution. It internally calls the run() method in a new thread. Directly calling run() executes it in the current thread.",
          difficulty: "Easy"
        },
        {
          id: 2,
          question: "How can you create a thread in Java?",
          options: [
            "Extending Thread class only",
            "Implementing Runnable interface only",
            "Both extending Thread and implementing Runnable",
            "Using the Thread keyword"
          ],
          answer: 2,
          explanation: "You can create a thread by extending the Thread class or implementing the Runnable (or Callable) interface. Runnable is preferred as Java doesn't support multiple inheritance.",
          difficulty: "Easy"
        },
        {
          id: 3,
          question: "What does the 'synchronized' keyword do in Java?",
          options: [
            "Makes a method run faster",
            "Allows only one thread to access a method/block at a time",
            "Creates a new thread",
            "Kills a thread"
          ],
          answer: 1,
          explanation: "'synchronized' ensures mutual exclusion — only one thread can execute the synchronized method or block at a time, preventing race conditions.",
          difficulty: "Medium"
        },
        {
          id: 4,
          question: "What is a deadlock in Java?",
          options: [
            "A thread that runs forever",
            "Two or more threads blocked forever, each waiting for the other",
            "A method that doesn't return",
            "When a thread throws an exception"
          ],
          answer: 1,
          explanation: "Deadlock occurs when two or more threads are blocked forever, each waiting for resources held by the other, creating a circular dependency.",
          difficulty: "Medium"
        },
        {
          id: 5,
          question: "Which class provides thread pool functionality in Java?",
          options: ["ThreadGroup", "ExecutorService", "ThreadFactory", "Runnable"],
          answer: 1,
          explanation: "ExecutorService (via Executors factory class) provides thread pool management. It helps manage a pool of worker threads efficiently.",
          difficulty: "Hard"
        },
        {
          id: 6,
          question: "What does the volatile keyword ensure?",
          options: [
            "Variable is never changed",
            "Variable is always read from main memory, not cached",
            "Variable is thread-local",
            "Variable cannot be null"
          ],
          answer: 1,
          explanation: "volatile ensures visibility — reads/writes go directly to main memory, not CPU cache. This prevents threads from seeing stale values of a variable.",
          difficulty: "Hard"
        },
        {
          id: 7,
          question: "What is the difference between wait() and sleep()?",
          options: [
            "No difference",
            "sleep() releases the lock, wait() does not",
            "wait() releases the lock, sleep() does not",
            "Both release the lock"
          ],
          answer: 2,
          explanation: "wait() releases the object lock and waits until notified. sleep() pauses execution for a specified time but does NOT release the lock.",
          difficulty: "Hard"
        },
        {
          id: 8,
          question: "Which state is a thread in when it's waiting for a monitor lock?",
          options: ["WAITING", "BLOCKED", "SLEEPING", "DEAD"],
          answer: 1,
          explanation: "A thread is in BLOCKED state when it's waiting to acquire a monitor lock to enter a synchronized block/method held by another thread.",
          difficulty: "Medium"
        }
      ]
    }
  ]
};
