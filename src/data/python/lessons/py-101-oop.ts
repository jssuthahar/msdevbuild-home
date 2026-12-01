/** PY-101 module 12: Object-oriented Python. Checked by scripts/check-python-lessons.mjs. */
import { py, type Lesson } from './types';

const DOCS = 'https://docs.python.org/3';

export const OOP_LESSONS: Lesson[] = [
  {
    slug: 'classes-and-objects',
    title: 'Classes and objects',
    seoTitle: 'Python Classes and Objects for Beginners',
    description: 'What classes and objects are in Python: a class is a blueprint, an object is one thing built from it. Create your first class and several objects live.',
    answer: 'A class is a blueprint that describes a kind of thing, and an object is one actual thing made from that blueprint. You define a class with the class keyword and create objects by calling it like a function, such as Dog(). Each object keeps its own data, so two dogs can have different names.',
    learn: ['Define a class', 'Create objects from it', 'Give each object its own data'],
    story: 'A school app tracks 900 students. Each has a name, a class and marks. A Student blueprint, used 900 times, keeps every student\'s data together and tidy.',
    eli10: 'A class is a cookie cutter; objects are the cookies. One cutter, many cookies, and you can decorate each cookie differently.',
    tip: 'Class names use CapitalWords (PascalCase): `BankAccount`, not `bank_account`. Objects and variables stay in snake_case.',
    why: 'Most large Python programs, frameworks and libraries are organised into classes. Reading them needs this foundation.',
    explain: [
      '`class Dog:` starts a blueprint. `rex = Dog()` creates an object, also called an instance.',
      'You can attach data to an object with a dot: `rex.name = "Rex"`. Next lesson shows the proper way, `__init__`.',
      '`type(rex)` shows the class and `isinstance(rex, Dog)` checks it.',
    ],
    syntax: py`
class Name:
    ...

obj = Name()
`,
    code: py`
class Dog:
    pass

rex = Dog()
rex.name = "Rex"
bella = Dog()
bella.name = "Bella"
print(rex.name, bella.name)
print(type(rex).__name__, isinstance(bella, Dog))
`,
    expected: py`
Rex Bella
Dog True
`,
    realWorld: 'In Django every table is a class, and every row you load from the database becomes an object of that class.',
    challenge: {
      task: 'Create a class Book with no body (pass). Make two Book objects, give each a title attribute, and print both titles on one line: Gita Wings',
      starter: py`
# define Book, make two books, print their titles

`,
      hint: 'class Book: pass; a = Book(); a.title = "Gita"; ...',
      solution: py`
class Book:
    pass

a = Book()
a.title = "Gita"
b = Book()
b.title = "Wings"
print(a.title, b.title)
`,
      test: py`
assert "class Book" in __code__, "Define a class called Book"
books = [v for v in dict(globals()).values() if type(v).__name__ == "Book"]
assert len(books) >= 2, "Create at least two Book objects"
assert __stdout__.strip() == "Gita Wings", "Print Gita Wings"
`,
    },
    quiz: [
      { q: 'What is a class?', options: ['A variable', 'A blueprint for objects', 'A loop', 'A module'], answer: 1, why: 'It describes a kind of thing.' },
      { q: 'How do you create an object from class Car?', options: ['new Car', 'Car()', 'create Car', 'Car.new'], answer: 1, why: 'Call the class.' },
      { q: 'What is an instance?', options: ['A class', 'An object made from a class', 'A method', 'A module'], answer: 1, why: 'Instance and object mean the same.' },
      { q: 'Naming style for classes?', options: ['snake_case', 'PascalCase', 'UPPERCASE', 'kebab-case'], answer: 1, why: 'Classes use CapitalWords.' },
      { q: 'Do two objects of the same class share their attributes?', options: ['Yes', 'No, each has its own data', 'Only numbers', 'Only strings'], answer: 1, why: 'Each object keeps its own values.' },
    ],
    faq: [
      { q: 'What is the difference between a class and an object in Python?', a: 'A class is the definition, like the plan for a house. An object is one actual house built from the plan. One class can create many objects.' },
      { q: 'Is everything an object in Python?', a: 'Yes. Numbers, strings, lists, functions and even classes are objects, which is why they all have methods you call with a dot.' },
    ],
    docs: [{ label: 'Classes', href: `${DOCS}/tutorial/classes.html` }],
  },
  {
    slug: 'init-and-attributes',
    title: '__init__ and attributes',
    seoTitle: 'Python __init__ and self: Object Attributes',
    description: 'Give every Python object its data at creation with __init__ and self. Understand what self is, set attributes, and use default values. Live example.',
    answer: '__init__ is a special method that runs automatically when an object is created, and it sets up the object\'s attributes. Its first parameter, self, is the object being built, so self.name = name stores the name on that object. After that, obj.name reads it back.',
    learn: ['Write __init__', 'Understand self', 'Set and read attributes'],
    story: 'Creating a student and then remembering to add name, roll number and marks one by one is error-prone. __init__ makes the class demand them up front.',
    eli10: 'self is the object saying "me". self.name = name means "write this name on MY label".',
    tip: 'Forgetting self. is the classic bug: `name = name` inside __init__ only creates a local variable that disappears.',
    why: 'Almost every class you write or read starts with __init__. It defines what an object holds.',
    explain: [
      '`def __init__(self, name, roll):` runs when you call `Student("Asha", 12)`.',
      'Python passes the new object as self automatically; you pass only the other arguments.',
      'Attributes can have defaults: `def __init__(self, name, marks=None):`.',
    ],
    syntax: py`
class Name:
    def __init__(self, a, b=0):
        self.a = a
        self.b = b
`,
    code: py`
class Student:
    def __init__(self, name, roll, marks=0):
        self.name = name
        self.roll = roll
        self.marks = marks

asha = Student("Asha", 12, 91)
ravi = Student("Ravi", 7)
print(asha.name, asha.roll, asha.marks)
print(ravi.name, ravi.marks)
ravi.marks = 78
print("Updated:", ravi.marks)
`,
    expected: py`
Asha 12 91
Ravi 0
Updated: 78
`,
    realWorld: 'API client libraries take your key and settings in __init__: client = OpenAI(api_key=...), then every call uses self.api_key.',
    challenge: {
      task: 'Write class Product with __init__(self, name, price, qty=1). Create Product("Pen", 20, 3) and print its total value (price times qty): 60',
      starter: py`
class Product:
    pass

p = Product("Pen", 20, 3)
print(p.price * p.qty)
`,
      hint: 'def __init__(self, name, price, qty=1): self.name = name; self.price = price; self.qty = qty',
      solution: py`
class Product:
    def __init__(self, name, price, qty=1):
        self.name = name
        self.price = price
        self.qty = qty

p = Product("Pen", 20, 3)
print(p.price * p.qty)
`,
      test: py`
assert Product("Bag", 500).qty == 1, "qty should default to 1"
assert Product("Pen", 20, 3).name == "Pen", "Store the name on self"
assert __stdout__.strip() == "60", "20 x 3 = 60"
`,
    },
    quiz: [
      { q: 'When does __init__ run?', options: ['When you import the class', 'When an object is created', 'When the program ends', 'Never automatically'], answer: 1, why: 'Calling the class runs __init__.' },
      { q: 'What is self?', options: ['The class', 'The object being created or used', 'A keyword for loops', 'The module'], answer: 1, why: 'self is the current object.' },
      { q: 'Student("Asha", 12) passes how many arguments yourself?', options: ['1', '2', '3', '0'], answer: 1, why: 'Python adds self for you.' },
      { q: 'Inside __init__, name = name (no self.) does what?', options: ['Stores the attribute', 'Only makes a local variable', 'Raises an error', 'Deletes name'], answer: 1, why: 'Without self. nothing is stored.' },
      { q: 'How do you read an attribute?', options: ['obj->name', 'obj.name', 'obj[name]', 'name(obj)'], answer: 1, why: 'Use a dot.' },
    ],
    faq: [
      { q: 'Is __init__ a constructor in Python?', a: 'It is usually called the constructor. Strictly, __new__ creates the object and __init__ initialises it, but you will almost always only write __init__.' },
      { q: 'Why is self needed in Python methods?', a: 'Python passes the object explicitly so methods know which object they are working on. The name self is a convention, but always use it.' },
    ],
    docs: [{ label: 'Class objects and __init__', href: `${DOCS}/tutorial/classes.html#class-objects` }],
  },
  {
    slug: 'methods',
    title: 'Methods',
    seoTitle: 'Python Methods: Functions Inside a Class',
    description: 'Python methods are functions that belong to a class and work on an object\'s own data through self. Build a bank account with deposit and withdraw live.',
    answer: 'A method is a function defined inside a class. It receives the object as self, so it can read and change that object\'s attributes. You call it with a dot, such as account.deposit(500), which is the same as Account.deposit(account, 500).',
    learn: ['Define methods with self', 'Change attributes from a method', 'Return values from methods'],
    story: 'A bank account should never let its balance be changed directly from anywhere. Methods like deposit and withdraw are the official doors, with the rules built in.',
    eli10: 'Methods are the buttons on a machine. Pressing "deposit" changes what is inside that one machine, not every machine in the shop.',
    tip: 'Methods that change the object usually return nothing; methods that answer a question return a value. Keep those two jobs separate.',
    why: 'Classes bundle data with the behaviour that is allowed on it. Methods are that behaviour.',
    explain: [
      'Every method\'s first parameter is self. Use `self.balance` to read or change this object\'s balance.',
      'Call methods on the object: `acc.deposit(100)`. Python supplies self.',
      'Methods can call other methods on the same object: `self.deposit(x)`.',
    ],
    syntax: py`
class Name:
    def method(self, x):
        self.value += x
        return self.value
`,
    code: py`
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            return False
        self.balance -= amount
        return True

acc = Account("Asha", 1000)
acc.deposit(500)
print(acc.withdraw(2000), acc.balance)
print(acc.withdraw(300), acc.balance)
`,
    expected: py`
False 1500
True 1200
`,
    realWorld: 'A shopping cart object has add_item, remove_item and total methods. The checkout page only ever talks to the cart through them.',
    challenge: {
      task: 'Add a method total(self) to Cart that returns the sum of the prices in self.items. Print the total for the cart below (120).',
      starter: py`
class Cart:
    def __init__(self):
        self.items = []

    def add(self, price):
        self.items.append(price)

c = Cart()
c.add(50)
c.add(70)
print(c.total())
`,
      hint: 'def total(self): return sum(self.items)',
      solution: py`
class Cart:
    def __init__(self):
        self.items = []

    def add(self, price):
        self.items.append(price)

    def total(self):
        return sum(self.items)

c = Cart()
c.add(50)
c.add(70)
print(c.total())
`,
      test: py`
k = Cart()
assert k.total() == 0, "An empty cart totals 0"
k.add(5); k.add(10)
assert k.total() == 15, "total() should add up the prices"
assert __stdout__.strip() == "120", "50 + 70 = 120"
`,
    },
    quiz: [
      { q: 'What is a method?', options: ['A variable', 'A function defined inside a class', 'A module', 'A loop'], answer: 1, why: 'It belongs to the class.' },
      { q: 'What is the first parameter of a normal method?', options: ['cls', 'self', 'this', 'obj'], answer: 1, why: 'self is the object.' },
      { q: 'acc.deposit(100) is the same as?', options: ['deposit(100)', 'Account.deposit(acc, 100)', 'acc(100)', 'Account(100)'], answer: 1, why: 'The object is passed as self.' },
      { q: 'Can a method change an attribute?', options: ['Yes, through self', 'No', 'Only __init__ can', 'Only with global'], answer: 0, why: 'self.x = ... changes it.' },
      { q: 'Two Account objects: does acc1.deposit change acc2?', options: ['Yes', 'No', 'Sometimes', 'Only the balance'], answer: 1, why: 'Each object has its own attributes.' },
    ],
    faq: [
      { q: 'What is the difference between a function and a method in Python?', a: 'A method is a function that belongs to a class and receives the object as its first argument. You call it on an object with a dot.' },
      { q: 'What are classmethod and staticmethod?', a: '@classmethod receives the class (cls) instead of an object, often used for alternative constructors. @staticmethod receives neither; it is a plain function grouped inside the class.' },
    ],
    docs: [{ label: 'Method objects', href: `${DOCS}/tutorial/classes.html#method-objects` }],
  },
  {
    slug: 'inheritance',
    title: 'Inheritance',
    seoTitle: 'Python Inheritance: Child Classes and super()',
    description: 'Python inheritance lets a child class reuse and extend a parent class. Override methods, call the parent with super(), and check with isinstance. Live example.',
    answer: 'Inheritance lets a new class (the child) start from an existing class (the parent) and get all its attributes and methods, written class Child(Parent):. The child can add new methods or override existing ones, and call the parent\'s version with super(). It avoids copying code between similar classes.',
    learn: ['Create a child class', 'Override a method', 'Call the parent with super()'],
    story: 'A company has employees and managers. Managers are employees too, with one extra thing: a team. Copying the whole Employee class would mean fixing every bug twice.',
    eli10: 'A child class is like a phone\'s new model: it keeps everything the old model did, adds a better camera, and maybe changes one or two things.',
    tip: 'Use inheritance for "is a" relationships (a Manager is an Employee). For "has a" (a Car has an Engine), store one object inside another instead.',
    why: 'Frameworks are built on inheritance: you subclass their base classes to plug in your own behaviour.',
    explain: [
      '`class Manager(Employee):` gives Manager everything Employee has.',
      'Defining a method with the same name overrides it. `super().__init__(...)` runs the parent\'s version first.',
      '`isinstance(m, Employee)` is True for a Manager, because a Manager is an Employee.',
    ],
    syntax: py`
class Child(Parent):
    def __init__(self, a, b):
        super().__init__(a)
        self.b = b
`,
    code: py`
class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def describe(self):
        return f"{self.name} earns {self.salary}"

class Manager(Employee):
    def __init__(self, name, salary, team):
        super().__init__(name, salary)
        self.team = team

    def describe(self):
        return super().describe() + f" and leads {len(self.team)} people"

m = Manager("Asha", 90000, ["Ravi", "Li"])
print(m.describe())
print(isinstance(m, Employee))
`,
    expected: py`
Asha earns 90000 and leads 2 people
True
`,
    realWorld: 'In Django you write class Order(models.Model): and inherit saving, loading and querying without writing any of it.',
    challenge: {
      task: 'Write class Dog(Animal) that overrides sound() to return "Woof". Print Dog("Rex").speak(), which should show: Rex says Woof',
      starter: py`
class Animal:
    def __init__(self, name):
        self.name = name

    def sound(self):
        return "..."

    def speak(self):
        return f"{self.name} says {self.sound()}"

# write Dog here

print(Dog("Rex").speak())
`,
      hint: 'class Dog(Animal): def sound(self): return "Woof"',
      solution: py`
class Animal:
    def __init__(self, name):
        self.name = name

    def sound(self):
        return "..."

    def speak(self):
        return f"{self.name} says {self.sound()}"

class Dog(Animal):
    def sound(self):
        return "Woof"

print(Dog("Rex").speak())
`,
      test: py`
assert issubclass(Dog, Animal), "Dog should inherit from Animal"
assert "def speak" not in __code__.split("class Dog")[1], "Reuse speak() from Animal; only override sound()"
assert __stdout__.strip() == "Rex says Woof", "Expected: Rex says Woof"
`,
    },
    quiz: [
      { q: 'How do you write a child class of Animal?', options: ['class Dog extends Animal:', 'class Dog(Animal):', 'class Dog: Animal', 'Dog = Animal()'], answer: 1, why: 'Put the parent in brackets.' },
      { q: 'What does super() do?', options: ['Creates a parent', 'Calls the parent class\'s version', 'Deletes the method', 'Makes it faster'], answer: 1, why: 'It reaches the parent\'s methods.' },
      { q: 'A child defines a method with the parent\'s name. This is?', options: ['Overloading', 'Overriding', 'Hiding', 'An error'], answer: 1, why: 'The child\'s version replaces the parent\'s.' },
      { q: 'isinstance(Manager(...), Employee) when Manager inherits Employee?', options: ['True', 'False', 'Error', 'None'], answer: 0, why: 'A Manager is an Employee.' },
      { q: 'Use inheritance for which relationship?', options: ['"has a"', '"is a"', 'Any', 'None'], answer: 1, why: '"is a" relationships.' },
    ],
    faq: [
      { q: 'Does Python support multiple inheritance?', a: 'Yes: class C(A, B):. Python uses the method resolution order (C.__mro__) to decide which parent\'s method wins. Keep it simple and use it sparingly.' },
      { q: 'What is composition vs inheritance?', a: 'Inheritance: a class is a specialised version of another. Composition: a class holds other objects as attributes. Prefer composition when the relationship is "has a".' },
    ],
    docs: [{ label: 'Inheritance', href: `${DOCS}/tutorial/classes.html#inheritance` }],
  },
  {
    slug: 'polymorphism',
    title: 'Polymorphism',
    seoTitle: 'Python Polymorphism: One Call, Many Forms',
    description: 'Polymorphism in Python: different classes answer the same method call in their own way, so one loop can handle them all. Payment methods example, live.',
    answer: 'Polymorphism means different classes can be used the same way because they share a method name, even though each does its own thing. A loop can call shape.area() on a circle and a square without knowing which is which. Python cares about what an object can do, not what it is ("duck typing").',
    learn: ['Call the same method on different classes', 'Write code that works with any matching object', 'Understand duck typing'],
    story: 'A checkout accepts cards, UPI and wallets. Each pays differently, but the checkout just calls method.pay(amount). Add a new payment type next year and the checkout code does not change.',
    eli10: 'You say "speak!" to a dog, a cat and a parrot. Each answers in its own voice. You did not need three different commands.',
    tip: 'If an `if type(x) == ...` chain keeps growing, that is a sign to give each class the same method and let polymorphism choose.',
    why: 'It is how plugins, payment providers, file formats and AI model clients can be swapped without rewriting the code that uses them.',
    explain: [
      'Each class defines a method with the same name and parameters, such as `pay(self, amount)`.',
      'Code that uses them just calls `method.pay(amount)` and does not check the type.',
      'Duck typing: "if it walks like a duck and quacks like a duck", Python treats it as one. No shared parent is required.',
    ],
    syntax: py`
for thing in things:
    thing.common_method()
`,
    code: py`
class Card:
    def pay(self, amount):
        return f"Charged {amount} to card"

class UPI:
    def pay(self, amount):
        return f"Requested {amount} via UPI"

class Wallet:
    def __init__(self, balance):
        self.balance = balance
    def pay(self, amount):
        self.balance -= amount
        return f"Paid {amount} from wallet, {self.balance} left"

for method in [Card(), UPI(), Wallet(500)]:
    print(method.pay(120))
`,
    expected: py`
Charged 120 to card
Requested 120 via UPI
Paid 120 from wallet, 380 left
`,
    realWorld: 'AI apps can switch between model providers because each client class offers the same generate() method; the rest of the app never changes.',
    challenge: {
      task: 'Add a Square class with side and an area() method, then print the total area of all shapes: Circle(1) area is 3.14, so the total is 3.14 + 16 = 19.14.',
      starter: py`
class Circle:
    def __init__(self, r):
        self.r = r
    def area(self):
        return round(3.14 * self.r ** 2, 2)

# add Square here

shapes = [Circle(1), Square(4)]
print(round(sum(s.area() for s in shapes), 2))
`,
      hint: 'class Square: def __init__(self, side): self.side = side; def area(self): return self.side ** 2',
      solution: py`
class Circle:
    def __init__(self, r):
        self.r = r
    def area(self):
        return round(3.14 * self.r ** 2, 2)

class Square:
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side ** 2

shapes = [Circle(1), Square(4)]
print(round(sum(s.area() for s in shapes), 2))
`,
      test: py`
assert Square(3).area() == 9, "Square(3).area() should be 9"
assert __stdout__.strip() == "19.14", "Total area should be 19.14"
`,
    },
    quiz: [
      { q: 'What is polymorphism?', options: ['Many loops', 'Different classes answering the same method in their own way', 'Copying a class', 'Private attributes'], answer: 1, why: 'Same call, different behaviour.' },
      { q: 'Does duck typing need a shared parent class?', options: ['Yes', 'No, just the same method', 'Only for numbers', 'Only with super()'], answer: 1, why: 'Python checks behaviour, not type.' },
      { q: 'Sign you could use polymorphism?', options: ['A long if type(x) == ... chain', 'A short loop', 'A comment', 'An import'], answer: 0, why: 'Let each class handle its own case.' },
      { q: 'len("hi") and len([1, 2]) both work because?', options: ['Coincidence', 'Polymorphism: both define __len__', 'They are the same type', 'len is a loop'], answer: 1, why: 'Built-ins are polymorphic too.' },
      { q: 'Main benefit?', options: ['Shorter names', 'Add new types without changing the code that uses them', 'Faster maths', 'Fewer files'], answer: 1, why: 'Code stays open for new types.' },
    ],
    faq: [
      { q: 'What is duck typing in Python?', a: 'Using an object based on what it can do rather than what class it is. If it has the method you call, it works.' },
      { q: 'What are abstract base classes for?', a: 'abc.ABC with @abstractmethod lets you require that every subclass implements certain methods, so mistakes are caught early.' },
    ],
    docs: [{ label: 'abc — abstract base classes', href: `${DOCS}/library/abc.html` }],
  },
  {
    slug: 'encapsulation',
    title: 'Encapsulation',
    seoTitle: 'Python Encapsulation, _private and @property',
    description: 'Encapsulation in Python: keep an object\'s data safe behind methods and @property, use the _private convention, and validate values when they are set.',
    answer: 'Encapsulation means an object protects its own data and only lets the outside change it in controlled ways. Python marks internal attributes with a leading underscore, such as self._balance, and @property lets you expose a value that reads like an attribute but runs checks behind the scenes. That way nobody can set a balance to -500 by accident.',
    learn: ['Mark internal data with _', 'Use @property and a setter', 'Validate values on the way in'],
    story: 'Any line of code anywhere can write account.balance = -500. One bad line and the bank is wrong. Encapsulation forces every change through a door that checks the rules.',
    eli10: 'It is a piggy bank with a slot: anyone can put coins in through the slot, but you cannot reach in and grab them.',
    tip: 'Python does not truly lock attributes; the underscore is a polite "please do not touch". Respect it, and add @property when rules matter.',
    why: 'Bugs where data is changed from somewhere unexpected are the hardest to find. Encapsulation keeps changes in one place.',
    explain: [
      '`self._balance` means "internal, use the methods". It is a convention every Python developer recognises.',
      '`@property def balance(self):` lets callers write `acc.balance` (no brackets) to read it.',
      '`@balance.setter` runs when someone writes `acc.balance = x`, so you can reject bad values.',
    ],
    syntax: py`
class Name:
    @property
    def value(self):
        return self._value

    @value.setter
    def value(self, v):
        ...
        self._value = v
`,
    code: py`
class Thermostat:
    def __init__(self, temp):
        self._temp = temp

    @property
    def temp(self):
        return self._temp

    @temp.setter
    def temp(self, value):
        if not 10 <= value <= 30:
            raise ValueError("temperature must be 10-30")
        self._temp = value

t = Thermostat(22)
t.temp = 25
print(t.temp)
try:
    t.temp = 99
except ValueError as e:
    print("Rejected:", e)
print(t.temp)
`,
    expected: py`
25
Rejected: temperature must be 10-30
25
`,
    realWorld: 'Libraries keep their internals in _underscore attributes, so they can change them freely between versions without breaking your code.',
    challenge: {
      task: 'Give Person a name property whose setter rejects empty names with ValueError. Person("Asha").name prints Asha; setting it to "" must raise ValueError.',
      starter: py`
class Person:
    def __init__(self, name):
        self.name = name

p = Person("Asha")
print(p.name)
`,
      hint: 'Store self._name; add @property name and @name.setter that raises ValueError if not value.strip().',
      solution: py`
class Person:
    def __init__(self, name):
        self.name = name

    @property
    def name(self):
        return self._name

    @name.setter
    def name(self, value):
        if not value.strip():
            raise ValueError("name must not be empty")
        self._name = value

p = Person("Asha")
print(p.name)
`,
      test: py`
assert __stdout__.strip() == "Asha", "Print Asha"
q = Person("Li")
try:
    q.name = "  "
except ValueError:
    pass
else:
    raise AssertionError("Setting an empty name should raise ValueError")
assert q.name == "Li", "A rejected name must not replace the old one"
`,
    },
    quiz: [
      { q: 'What does a leading underscore like _balance mean?', options: ['Python locks it', 'Internal: please use the methods', 'It is a constant', 'Nothing'], answer: 1, why: 'A convention for internal data.' },
      { q: 'What does @property let you do?', options: ['Call a method without brackets, like an attribute', 'Delete an attribute', 'Make a class', 'Import'], answer: 0, why: 'obj.value runs the getter.' },
      { q: 'When does a @value.setter run?', options: ['When reading obj.value', 'When writing obj.value = x', 'At import', 'Never'], answer: 1, why: 'Assignment triggers the setter.' },
      { q: 'Main goal of encapsulation?', options: ['Speed', 'Protect data and control how it changes', 'Shorter code', 'Inheritance'], answer: 1, why: 'Changes go through checked doors.' },
      { q: 'Can Python code still read obj._x?', options: ['No', 'Yes, it is a convention, not a lock', 'Only in tests', 'Only with super()'], answer: 1, why: 'Python trusts developers.' },
    ],
    faq: [
      { q: 'Does Python have private variables?', a: 'Not truly. A single underscore means internal by convention. A double underscore (__x) triggers name mangling, which makes accidental access harder but not impossible.' },
      { q: 'When should I use @property?', a: 'When reading or setting a value needs logic (validation, conversion, or computing it from other data) but you want callers to use simple attribute syntax.' },
    ],
    docs: [{ label: 'property()', href: `${DOCS}/library/functions.html#property` }],
  },
  {
    slug: 'dunder-methods',
    title: 'Dunder methods',
    seoTitle: 'Python Dunder Methods: __str__, __eq__, __len__',
    description: 'Make your Python classes feel built-in with dunder (magic) methods: __str__ and __repr__ for printing, __eq__ for ==, __len__, __add__ and __lt__ for sorting.',
    answer: 'Dunder methods are special methods with double underscores, like __str__ or __eq__, that Python calls for you in certain situations. Define __str__ and print(obj) shows something readable; define __eq__ and == compares your objects; define __len__ and len(obj) works. They make your own classes behave like built-in types.',
    learn: ['Control printing with __str__ and __repr__', 'Compare with __eq__ and __lt__', 'Support len() and + with __len__ and __add__'],
    story: 'print(order) shows <__main__.Order object at 0x10...>, which helps nobody. One __str__ method and it shows "Order #42: 3 items, ₹540".',
    eli10: 'Dunder methods are secret handshakes. When Python sees print, == or +, it looks for the matching handshake on your object.',
    tip: '__repr__ is for developers (unambiguous, ideally looks like code); __str__ is for users (friendly). If you write only one, write __repr__.',
    why: 'Well-designed classes print nicely, compare correctly and sort naturally. Dunder methods are how.',
    explain: [
      '`print(obj)` and `str(obj)` call `__str__`; the console and lists show `__repr__`.',
      '`a == b` calls `a.__eq__(b)`; `a < b` calls `__lt__`, which also makes `sorted()` work.',
      '`len(obj)` calls `__len__`; `a + b` calls `__add__`.',
    ],
    syntax: py`
def __str__(self): ...
def __eq__(self, other): ...
def __len__(self): ...
`,
    code: py`
class Money:
    def __init__(self, amount):
        self.amount = amount
    def __str__(self):
        return f"₹{self.amount:,}"
    def __repr__(self):
        return f"Money({self.amount})"
    def __add__(self, other):
        return Money(self.amount + other.amount)
    def __eq__(self, other):
        return self.amount == other.amount
    def __lt__(self, other):
        return self.amount < other.amount

a, b = Money(1500), Money(250)
print(a + b)
print(a == Money(1500))
print(sorted([a, b, Money(900)]))
`,
    expected: py`
₹1,750
True
[Money(250), Money(900), Money(1500)]
`,
    realWorld: 'pandas DataFrames print as neat tables and support + and == column by column, all through dunder methods.',
    challenge: {
      task: 'Give Playlist a __len__ that returns the number of songs, and a __str__ that returns "Playlist (3 songs)". Print len(p) and then p.',
      starter: py`
class Playlist:
    def __init__(self, songs):
        self.songs = songs

p = Playlist(["A", "B", "C"])
print(len(p))
print(p)
`,
      hint: 'def __len__(self): return len(self.songs); def __str__(self): return f"Playlist ({len(self)} songs)"',
      solution: py`
class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __len__(self):
        return len(self.songs)

    def __str__(self):
        return f"Playlist ({len(self)} songs)"

p = Playlist(["A", "B", "C"])
print(len(p))
print(p)
`,
      test: py`
assert len(Playlist([])) == 0, "len of an empty playlist is 0"
assert str(Playlist(["x"])) == "Playlist (1 songs)", "__str__ should use the song count"
assert __stdout__.strip().splitlines() == ["3", "Playlist (3 songs)"], "Expected 3 then Playlist (3 songs)"
`,
    },
    quiz: [
      { q: 'Which method does print(obj) use?', options: ['__init__', '__str__', '__len__', '__eq__'], answer: 1, why: 'print calls str(), which uses __str__.' },
      { q: 'a == b calls?', options: ['__eq__', '__cmp__', '__same__', '__is__'], answer: 0, why: '__eq__ defines equality.' },
      { q: 'What makes sorted() work on your objects?', options: ['__len__', '__lt__', '__str__', '__add__'], answer: 1, why: 'sorted compares with <.' },
      { q: 'What does dunder stand for?', options: ['Double under(score)', 'Dynamic under', 'Default under', 'Data under'], answer: 0, why: 'Double underscore.' },
      { q: '__repr__ is mainly for?', options: ['End users', 'Developers and debugging', 'Sorting', 'Adding'], answer: 1, why: 'Unambiguous developer output.' },
    ],
    faq: [
      { q: 'What is the difference between __str__ and __repr__?', a: '__str__ is the friendly text for users (print). __repr__ is the precise text for developers (console, lists, logs). If __str__ is missing, Python uses __repr__.' },
      { q: 'Why are they called magic methods?', a: 'Because Python calls them for you behind operators and built-ins like +, == and len(). "Dunder methods" is the more common name today.' },
    ],
    docs: [{ label: 'Special method names', href: `${DOCS}/reference/datamodel.html#special-method-names` }],
  },
  {
    slug: 'dataclasses',
    title: 'Dataclasses',
    seoTitle: 'Python Dataclasses: Less Boilerplate Classes',
    description: 'Python @dataclass writes __init__, __repr__ and __eq__ for you. Define data classes in a few lines, with defaults, ordering and frozen objects. Live example.',
    answer: 'A dataclass is a class mainly for holding data, created with the @dataclass decorator. You list the fields with type hints, and Python writes __init__, __repr__ and __eq__ for you. Options like frozen=True (cannot change) and order=True (can sort) add more with one word.',
    learn: ['Define a @dataclass with typed fields', 'Use defaults and field(default_factory=list)', 'Use frozen and order'],
    story: 'A Product class with name, price and qty needs a 6-line __init__, a __repr__ and an __eq__. A dataclass needs four lines and gets all of it, correct, for free.',
    eli10: 'A dataclass is a ready-made form: you just write the field names, and Python builds the boxes, labels and checks for you.',
    tip: 'Never write `items: list = []` in a dataclass. Use `items: list = field(default_factory=list)` so each object gets its own list.',
    why: 'Modern Python uses dataclasses (and their cousins in Pydantic) for config, API models and records everywhere.',
    explain: [
      '`@dataclass class Point: x: int; y: int` gives you `Point(1, 2)`, a readable repr and `==` that compares fields.',
      'Defaults work like functions: `qty: int = 1`. Mutable defaults need `field(default_factory=list)`.',
      '`@dataclass(frozen=True)` makes objects read-only; `order=True` adds <, > so they sort by their fields.',
    ],
    syntax: py`
from dataclasses import dataclass, field

@dataclass
class Name:
    a: int
    b: str = "x"
`,
    code: py`
from dataclasses import dataclass, field

@dataclass
class Product:
    name: str
    price: float
    qty: int = 1
    tags: list[str] = field(default_factory=list)

    def total(self):
        return self.price * self.qty

pen = Product("Pen", 20.0, 3)
print(pen)
print(pen.total(), pen == Product("Pen", 20.0, 3))

@dataclass(frozen=True, order=True)
class Version:
    major: int
    minor: int

print(sorted([Version(2, 1), Version(1, 9), Version(2, 0)]))
`,
    expected: py`
Product(name='Pen', price=20.0, qty=3, tags=[])
60.0 True
[Version(major=1, minor=9), Version(major=2, minor=0), Version(major=2, minor=1)]
`,
    realWorld: 'FastAPI and Pydantic models look just like dataclasses: typed fields that validate incoming JSON automatically.',
    challenge: {
      task: 'Turn Book into a @dataclass with title: str, author: str and pages: int = 100. print(Book("Gita", "Vyasa")) should show Book(title=\'Gita\', author=\'Vyasa\', pages=100).',
      starter: py`
class Book:
    pass

print(Book("Gita", "Vyasa"))
`,
      hint: 'from dataclasses import dataclass; @dataclass class Book: title: str; author: str; pages: int = 100',
      solution: py`
from dataclasses import dataclass

@dataclass
class Book:
    title: str
    author: str
    pages: int = 100

print(Book("Gita", "Vyasa"))
`,
      test: py`
import dataclasses
assert dataclasses.is_dataclass(Book), "Use @dataclass"
assert Book("A", "B") == Book("A", "B"), "Dataclasses compare by fields"
assert __stdout__.strip() == "Book(title='Gita', author='Vyasa', pages=100)", "Check the printed repr"
`,
    },
    quiz: [
      { q: 'Which methods does @dataclass write for you?', options: ['__init__, __repr__, __eq__', 'Only __init__', 'Only __str__', 'None'], answer: 0, why: 'Those three by default.' },
      { q: 'How do you declare fields?', options: ['self.x = 0', 'With type-hinted class attributes', 'In a list', 'With def'], answer: 1, why: 'name: str, price: float…' },
      { q: 'Safe default for a list field?', options: ['tags: list = []', 'tags: list = field(default_factory=list)', 'tags = list', 'tags: list = None only'], answer: 1, why: 'Each object gets a new list.' },
      { q: 'What does frozen=True do?', options: ['Speeds it up', 'Makes objects read-only', 'Sorts them', 'Hides fields'], answer: 1, why: 'Assigning a field raises an error.' },
      { q: 'What does order=True add?', options: ['__len__', 'Comparison operators so objects can sort', '__add__', 'Nothing'], answer: 1, why: '<, <=, >, >= by field order.' },
    ],
    faq: [
      { q: 'When should I use a dataclass instead of a normal class?', a: 'When the class mainly holds data. You still can add methods. For classes that are mostly behaviour with little data, a normal class is fine.' },
      { q: 'What is the difference between dataclasses and Pydantic?', a: 'Dataclasses (standard library) generate methods but do not validate types at run time. Pydantic models validate and convert data, which suits API input.' },
    ],
    docs: [{ label: 'dataclasses', href: `${DOCS}/library/dataclasses.html` }],
  },
];
