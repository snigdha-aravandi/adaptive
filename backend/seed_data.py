from database import get_db, init_db

def seed_data():
    init_db()
    conn = get_db()
    
    with conn:
        # TASK 1: CLEAR ONLY EXISTING QUESTIONS (DO NOT DROP TABLE)
        conn.execute('DELETE FROM questions')
        
        # Competency IDs (Hard-coded to ensure valid 1-6 mapping as per database.py)
        # 1: Variables, 2: Control Flow, 3: Loops, 4: Functions, 5: Lists & Dims, 6: File I/O
        
        def q(cid, diff, text, a, b, c, d, corr, expl):
            conn.execute('''INSERT INTO questions 
            (competency_id, question_text, option_a, option_b, option_c, option_d, correct_option, difficulty, explanation)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)''', (cid, text, a, b, c, d, corr, diff, expl))

        # --- TOPIC 1: VARIABLES & DATA TYPES ---
        # Easy
        q(1, "easy", "What is result of: 10 // 3?", "3", "3.33", "4", "0", "A", "Floor division '//' returns the integer quotient.")
        q(1, "easy", "Which is a valid variable name?", "2my_var", "my-var", "my_var", "my var", "C", "Names must start with a letter/underscore and use only alphanumerics/underscores.")
        q(1, "easy", "What does type(3.14) return?", "int", "float", "double", "str", "B", "Python floats are used for decimal numbers.")
        q(1, "easy", "What is result of: 'Hi' * 2?", "HiHi", "Hi2", "Error", "None", "A", "String repetition multiplication is a native Python feature.")
        q(1, "easy", "Conversion of '5' to integer?", "str(5)", "int('5')", "eval('5')", "float('5')", "B", "The int() function converts strings to integers.")
        # Medium
        q(1, "medium", "What is result: bool([])?", "True", "False", "Error", "None", "B", "Empty collections (lists, dicts, strings) are falsy in Python.")
        q(1, "medium", "Wait for result: 3 + '3' in Python?", "6", "33", "TypeError", "None", "C", "Python is strongly typed and cannot implicitly add int and str.")
        q(1, "medium", "Symbol for modulo (remainder)?", "%", "/", "//", "**", "A", "The modulo operator '%' returns the remainder of a division.")
        q(1, "medium", "Result of: 2 ** 3?", "6", "8", "4", "None", "B", "Double asterisk '**' is the exponentiation operator.")
        q(1, "medium", "What is result: round(2.5)?", "2", "3", "2.0", "None", "A", "Python rounds to the nearest even number (Banker's Rounding) for .5.")
        # Hard
        q(1, "hard", "Is Python dynamically typed?", "Yes", "No", "Only for lists", "Sometimes", "A", "Values have types, but variables don't – they can be reassigned to any type.")
        q(1, "hard", "Result: int('10', 2)?", "10", "2", "Error", "None", "B", "The second argument in int() is the numeric base (Binary starts with 2).")
        q(1, "hard", "What is an f-string?", "Full string", "Format string", "Fast string", "Final string", "B", "f-strings (Formatted Strings) allow direct variable interpolation.")
        q(1, "hard", "Result of: list({1: 'a', 2: 'b'})?", "['a', 'b']", "[1, 2]", "[(1, 'a'), (2, 'b')]", "Error", "B", "Casting a dict to a list returns its keys.")
        q(1, "hard", "What is purpose of id()?", "Identity map", "Memory address", "Index check", "Type check", "B", "The id() function returns a unique identifier for that object in memory.")

        # --- TOPIC 2: CONTROL FLOW --- [Similar logic (5 E, 5 M, 5 H)...]
        q(2, "easy", "Keyword for 'else if'?", "elseif", "elif", "elsif", "else if", "B", "elif is short for else if.")
        q(2, "easy", "Result: 5 > 3?", "True", "False", "1", "0", "A", "Boolean comparison returns True.")
        q(2, "easy", "Does 'if 5:' execute?", "Yes", "No", "Error", "None", "A", "Any non-zero integer is truthy.")
        q(2, "easy", "Operator for 'not equal'?", "!=", "=", "<>", "==", "A", "!= checks if two values are different.")
        q(2, "easy", "Correct: if x > 5?", "if x > 5:", "if (x > 5)", "if x > 5 then", "if x > 5", "A", "Python uses colons to start blocks.")
        # Medium
        q(2, "medium", "Result: True and False?", "True", "False", "None", "Error", "B", "The 'and' operator requires both sides to be True.")
        q(2, "medium", "Result: True or False?", "True", "False", "None", "Error", "A", "The 'or' operator requires only one side to be True.")
        q(2, "medium", "Keyword to 'do nothing'?", "pass", "skip", "break", "next", "A", "pass is a null operation.")
        q(2, "medium", "What is result: 1 in [1, 2, 3]?", "True", "False", "1", "0", "A", "The 'in' operator checks for membership.")
        q(2, "medium", "Is 'A' > 'B'?", "True", "False", "Error", "None", "B", "Strings are compared lexicographically by ordinal value.")
        # Hard
        q(2, "hard", "Ternary expression syntax?", "x if T else y", "if T x else y", "T ? x : y", "x ? T ! y", "A", "Conditional expressions (ternary) follow the 'A if T else B' pattern.")
        q(2, "hard", "Result: bool('False')?", "True", "False", "Error", "None", "A", "Any non-empty string is truthy.")
        q(2, "hard", "Precedence: 'and' vs 'or'?", "and first", "or first", "Same", "Random", "A", "'and' has higher precedence than 'or'.")
        q(2, "hard", "What is Short-Circuiting?", "Quick code", "Early exit in logic", "Syntax bypass", "None", "B", "Logic stops once result is known (e.g. False and ...).")
        q(2, "hard", "Nested logic result: not(True and False)?", "True", "False", "Error", "None", "A", "True and False is False; not False is True.")

        # --- TOPIC 3: LOOPS ---
        q(3, "easy", "Loop through a range?", "for", "while", "during", "loop", "A", "for loops are best for defined iteration.")
        q(3, "easy", "Loop until condition is False?", "for", "while", "count", "while-not", "B", "while loops run until a condition is no longer True.")
        q(3, "easy", "Keyword to end loop early?", "stop", "exit", "break", "halt", "C", "break exits the nearest enclosing loop.")
        q(3, "easy", "Skip to next iteration?", "continue", "next", "skip", "pass", "A", "continue immediately starts the next iteration of the loop.")
        q(3, "easy", "Is 'range(5)' up to or include 5?", "Exclude 5", "Include 5", "Dynamic", "Error", "A", "range() is exclusive of the stop value.")
        # Medium
        q(3, "medium", "Does 'else' work with 'for' loops?", "Yes", "No", "Only if break", "No", "A", "for/else runs the else block if the loop finishes without a break.")
        q(3, "medium", "Result of: list(range(2))?", "[0, 1, 2]", "[1, 2]", "[0, 1]", "[2]", "C", "range starts at 0 by default.")
        q(3, "medium", "Purpose of 'enumerate()'?", "Count items", "Index and value", "Sort list", "Total sum", "B", "enumerate returns (index, value) pairs.")
        q(3, "medium", "Complexity of 'for x in LIST'?", "O(1)", "O(N)", "O(log N)", "O(N^2)", "B", "Linear iteration takes time proportional to list length.")
        q(3, "medium", "Result: [x for x in range(3)]?", "[0, 1, 2]", "[1, 2, 3]", "[0, 1, 2, 3]", "Error", "A", "List comprehension creates a new list from an iterator.")
        # Hard
        q(3, "hard", "What is a generator?", "Fast loop", "Lazy iterator", "Binary shift", "Module", "B", "Generators produce values one by one, saving memory.")
        q(3, "hard", "What is 'zip()' used for?", "Compression", "Parallel iteration", "Logic check", "Merge files", "B", "zip() iterates through multiple iterables at once.")
        q(3, "hard", "Can while loops be infinite?", "Yes", "No", "Only with error", "No", "A", "A while loop with a constantly True condition never stops.")
        q(3, "hard", "Complexity of nested for (N x M)?", "O(N)", "O(M)", "O(N*M)", "O(N+M)", "C", "Nested loops multiply complexities.")
        q(3, "hard", "Result of loop on string 'HI'?", "Iterates 'H' then 'I'", "Error", "None", "Whole string", "A", "In Python, strings are iterable.")

        # --- TOPIC 4: FUNCTIONS ---
        q(4, "easy", "Keyword to define function?", "define", "function", "def", "func", "C", "def is the reserved keyword for function definitions.")
        q(4, "easy", "Which keyword gives back result?", "return", "print", "send", "give", "A", "return sends a value back to the caller.")
        q(4, "easy", "Calling a function f?", "f", "f()", "@f", "call f", "B", "Function names must be suffixed with () to be called.")
        q(4, "easy", "Variable inside a function?", "Global", "Local", "Static", "Native", "B", "Local variables exist only within the function scope.")
        q(4, "easy", "Can function have no arguments?", "Yes", "No", "Only main", "None", "A", "Functions can be defined with an empty parameter list (()).")
        # Medium
        q(4, "medium", "What is result: def f(x=0)?", "Mandatory", "Optional", "Static", "Locked", "B", "The = syntax defines a default value, making the argument optional.")
        q(4, "medium", "What is *args?", "List of options", "Variable positional args", "Pointer", "Error", "B", "*args allows and packs any number of positional arguments into a tuple.")
        q(4, "medium", "What is **kwargs?", "List of options", "Variable keyword args", "Pointer", "Error", "B", "**kwargs allows passing any number of key=value arguments.")
        q(4, "medium", "Result of f() if it has no return?", "None", "Error", "0", "Empty string", "A", "Python functions return None implicitly if no return is reach.")
        q(4, "medium", "Lambda functions are?", "Long", "Anonymous", "Recursive only", "Static", "B", "lambda allows defining one-line small anonymous functions.")
        # Hard
        q(4, "hard", "What is a closure?", "Function inside function", "Variable scope", "Nested function with state", "Class", "C", "A closure is a function object that remembers values in enclosing scopes.")
        q(4, "hard", "Scope of 'global x' inside def?", "Read only", "Read and write global", "Local only", "Error", "B", "'global' keyword allows mutating global state from a function.")
        q(4, "hard", "Recursion limit in Python?", "None", "Fixed/Adjustable", "10", "Infinite", "B", "Python has a depth limit to prevent stack overflow.")
        q(4, "hard", "Mutable default argument f(L=[])?", "Safe", "Persistent bug risk", "Fast", "Normal", "B", "Mutable defaults persist across calls, leading to silent bugs.")
        q(4, "hard", "Purpose of docstrings?", "Code logic", "Internal docs", "Optimization", "None", "B", "Docstrings (triple quotes) document function behavior at runtime.")

        # --- TOPIC 5: LISTS & DICTIONARIES ---
        q(5, "easy", "Add item to list?", "add", "push", "append", "extend", "C", "append() adds a single item to the end of a list.")
        q(5, "easy", "Access 'a' in L=['a', 'b']?", "L[0]", "L(0)", "L.first", "L[1]", "A", "Python lists use 0-based indexing.")
        q(5, "easy", "Symbol for dictionary?", "[]", "{}", "()", "<>", "B", "Curly braces denote a dictionary (or set).")
        q(5, "easy", "Get dictionary value for key K?", "d[K]", "d(K)", "d.get", "Both A and C", "D", "Both direct indexing and .get() can fetch values.")
        q(5, "easy", "How many items in [1, 1]?", "1", "2", "Error", "0", "B", "Lists allow duplicate items.")
        # Medium
        q(5, "medium", "Result of: [1] + [2]?", "[3]", "[1, 2]", "Error", "None", "B", "List concatenation (+) merges two lists.")
        q(5, "medium", "Method to remove last item?", "pop()", "remove()", "del", "clear()", "A", "pop() removes and returns the last item.")
        q(5, "medium", "Difference: List vs Tuple?", "Mutable vs Immutable", "Size", "Speed", "None", "A", "Lists can change (mutable); tuples cannot (immutable).")
        q(5, "medium", "Key in dictionary must be?", "Any type", "Immutable", "String", "Number", "B", "Dictionary keys must be hashable (immutable type).")
        q(5, "medium", "Result: 'a' in {'a': 1}?", "True", "False", "1", "None", "A", "The 'in' operator checks dictionary keys by default.")
        # Hard
        q(5, "hard", "Complexity: List search (in)?", "O(1)", "O(N)", "O(log N)", "O(1) avg", "B", "Searching a list requires checking every element (linear).")
        q(5, "hard", "Complexity: Dict search (in)?", "O(1)", "O(N)", "O(log N)", "O(N!)", "A", "Hash maps (dicts) provide constant time key lookups on average.")
        q(5, "hard", "Shallow vs Deep Copy?", "Pointer vs Full Recurse", "Speed", "Memory", "None", "A", "Shallow copy only copies one level; deep copy copies everything nested.")
        q(5, "hard", "Slicing: L[::-1]?", "Reverse list", "Clear list", "Step by 1", "Error", "A", "The step -1 in slicing reverses the sequence.")
        q(5, "hard", "Dict comprehensions: {x: x*x for x in L}?", "Native", "Error", "Old syntax", "None", "A", "Python supports concise syntax for dictionary generation.")

        # --- TOPIC 6: FILE I/O ---
        q(6, "easy", "Function to open file?", "start", "read", "open", "file", "C", "The open() built-in function handles file system interaction.")
        q(6, "easy", "Mode for reading text?", "r", "w", "x", "a", "A", "'r' stands for READ mode.")
        q(6, "easy", "Mode for writing text?", "r", "w", "x", "rb", "B", "'w' stands for WRITE mode (overwrites existing).")
        q(6, "easy", "Close a file f?", "f.exit", "f.stop", "f.close()", "delete f", "C", "The close() method releases file resources.")
        q(6, "easy", "Read whole file to string?", "f.readlines", "f.read()", "f.all", "f.get", "B", "f.read() with no args reads the entire content.")
        # Medium
        q(6, "medium", "Keyword to auto-close file?", "with", "open", "try", "catch", "A", "The 'with' statement (Context Manager) ensures files close even if errors occur.")
        q(6, "medium", "Difference: read() vs readlines()?", "Byte vs String", "String vs List", "Speed", "None", "B", "read returns a string; readlines returns a list of lines.")
        q(6, "medium", "Appends text to file?", "r", "a", "w", "x", "B", "'a' mode appends content without clearing the file.")
        q(6, "medium", "How to read JSON from file?", "json.read", "json.load(f)", "f.json", "None", "B", "The json module's load() method parses file streams.")
        q(6, "medium", "Result if file 'A' missing in 'r'?", "Creates it", "Error", "Empty", "None", "B", "READ mode throws a FileNotFoundError if the file doesn't exist.")
        # Hard
        q(6, "hard", "Mode: 'rb'?", "Read Binary", "Read Background", "Read Book", "Reset", "A", "'rb' is used for non-text files like images or executables.")
        q(6, "hard", "What is an absolute path?", "Starts from ROOT", "Relative to script", "Short", "Virtual", "A", "Absolute paths provide the full location from the system root.")
        q(6, "hard", "Try-Except-Finally for files?", "Best practice", "Unsafe", "Redundant", "None", "A", "Ensures resources are released even during exceptions.")
        q(6, "hard", "Writing non-string L to file f.write(L)?", "Works", "Requires casting L to str", "Both", "Error", "B", "The write() method only accepts string (or byte) data.")
        q(6, "hard", "Context Manager's __exit__ purpose?", "Cleanup", "Open door", "Speed", "Security", "A", "__exit__ is triggered automatically to handle closure and errors.")

    print("Task 1 Complete: 90 Unique Questions successfully seeded for full curriculum.")
    seed_resources()

def seed_resources():
    init_db()
    conn = get_db()
    with conn:
        conn.execute('DELETE FROM learning_resources')
        resources = [
            (1, "https://www.youtube.com/embed/Z1Yd7upQsXY", "Learn how Python handles data and variables.", "x = 5\ny = 'hello'\nprint(type(x))", "Dynamic typing, Naming rules, Integers vs Strings", "https://docs.python.org/3/tutorial/introduction.html#numbers"),
            (2, "https://www.youtube.com/embed/DZwmZ8KlWNo", "Master if, elif, and else statements.", "if x > 5:\n  print('High')\nelse:\n  print('Low')", "Colons, Indentation, Boolean Logic", "https://docs.python.org/3/tutorial/controlflow.html#if-statements"),
            (3, "https://www.youtube.com/embed/6iF8Xb7Z3wQ", "Understand range-based and condition-based loops.", "for i in range(5):\n  print(i)\nwhile x < 10:\n  x += 1", "for vs while, range(), break/continue", "https://docs.python.org/3/tutorial/controlflow.html#for-statements"),
            (4, "https://www.youtube.com/embed/9Os0o3wgcms", "Defining reusable logic blocks with def.", "def greet(name):\n  return f'Hi {name}'", "def keyword, Parameters, return", "https://docs.python.org/3/tutorial/controlflow.html#defining-functions"),
            (5, "https://www.youtube.com/embed/W8KRzm-HUcc", "Managing collections and key-value pairs.", "L = [1, 2, 3]\nD = {'a': 1}", "append, keys/values, indexing", "https://docs.python.org/3/tutorial/datastructures.html"),
            (6, "https://www.youtube.com/embed/Uh2ebFW8OYM", "Reading and writing to the local system.", "with open('f.txt', 'r') as f:\n  data = f.read()", "open(), modes (r, w, a), with context", "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files")
        ]
        for r in resources:
            conn.execute('INSERT INTO learning_resources (competency_id, video_url, documentation, examples, key_points, doc_url) VALUES (?,?,?,?,?,?)', r)
    conn.close()
    print("Learning resources seeded.")

if __name__ == "__main__":
    seed_data()
