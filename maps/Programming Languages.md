---
tags: [map]
---

# Programming Languages

Language evaluation criteria and implementation, syntax, names, bindings and scope, data types, expressions and control flow, and subprograms. The order follows Sebesta's Concepts of Programming Languages (11th ed.), Ch. 1-9 and 14, with a few notes from Programming Languages: Principles and Practice.

## Evaluation Criteria and Implementation

- [Readability](../concepts/Readability.md): how easily programs in a language can be read and understood
- [Simplicity](../concepts/Simplicity.md): too many basic constructs make a language harder to learn and read
- [Feature Multiplicity](../concepts/Feature%20Multiplicity.md): more than one way to accomplish the same operation
- [Operator Overloading](../concepts/Operator%20Overloading.md): one operator symbol having more than one meaning
- [Orthogonality](../concepts/Orthogonality.md): few primitive constructs combine in few ways to build all structures
- [Writability](../concepts/Writability.md): how easily a language can create programs for a problem domain
- [Expressivity](../concepts/Expressivity.md): features that make writing programs convenient rather than cumbersome
- [Reliability](../concepts/Reliability.md): how well a language supports programs that meet their specifications
- [Aliasing](../concepts/Aliasing.md): two or more distinct names accessing the same memory
- [Definedness](../concepts/Definedness.md): completeness and precision of a language's official definition
- [Compilation](../concepts/Compilation.md): translating programs into machine language executed directly by the computer
- [Source Language](../concepts/Source%20Language.md): the language a compiler translates into machine language
- [Pure Interpretation](../concepts/Pure%20Interpretation.md): running programs through an interpreter program, with no compilation

## Syntax

- [Syntax](../concepts/Syntax.md): defines which strings over a language's alphabet belong to the language
- [Language](../concepts/Language.md): set of strings over a finite alphabet $\Sigma$
- [Sentence](../concepts/Sentence.md): a string belonging to a language
- [Statement](../concepts/Statement.md): syntactically executable unit of a programming language

## Names, Variables and Bindings

- [Name](../concepts/Name.md): string of characters identifying an entity in a program
- [Keyword](../concepts/Keyword.md): word special only in certain contexts; can be redefined, unlike reserved words
- [Reserved Word](../concepts/Reserved%20Word.md): special word that cannot be used as a name
- [Program Variable](../concepts/Program%20Variable.md): abstraction of memory cells with name, address, value, type, lifetime, scope
- [Binding](../concepts/Binding.md): association between an attribute and an entity, or an operation and a symbol
- [Binding Time](../concepts/Binding%20Time.md): the time at which a binding takes place
- [Allocation](../concepts/Allocation.md): taking memory from the available pool to bind to a variable
- [Deallocation](../concepts/Deallocation.md): returning a variable's unbound memory to the available pool
- [Lifetime](../concepts/Lifetime.md): time during which a variable is bound to a specific memory location
- [Static Variable](../concepts/Static%20Variable.md): bound to memory before execution and stays bound until termination
- [Stack-Dynamic Variable](../concepts/Stack-Dynamic%20Variable.md): storage bound when its declaration is elaborated at run time
- [Explicit Heap-Dynamic Variable](../concepts/Explicit%20Heap-Dynamic%20Variable.md): nameless heap cell allocated and deallocated by explicit programmer instructions
- [Implicit Heap-Dynamic Variable](../concepts/Implicit%20Heap-Dynamic%20Variable.md): bound to heap storage only when assigned a value

## Scope

- [Scope](../concepts/Scope.md): range of statements in which a variable is visible
- [Static Scope](../concepts/Static%20Scope.md): scope of variables determined before execution
- [Local](../concepts/Local.md): variable declared in the block where it is used
- [Nonlocal](../concepts/Nonlocal.md): variable visible in a block but declared elsewhere
- [Global](../concepts/Global.md): nonlocal variable defined outside all function definitions
- [Block](../concepts/Block.md): code section with its own local variables, opening a new static scope
- [Dynamic Scope](../concepts/Dynamic%20Scope.md): scope determined by the run-time calling sequence of subprograms
- [Referencing Environment](../concepts/Referencing%20Environment.md): all variables visible in a statement
- [Named Constant](../concepts/Named%20Constant.md): variable bound to a value only once

## Data Types

- [Primitive Data Type](../concepts/Primitive%20Data%20Type.md): data type not defined in terms of other data types
- [Numeric Type](../concepts/Numeric%20Type.md): primitive type for numbers, varying in size and signedness
- [Boolean Type](../concepts/Boolean%20Type.md): primitive type with only two values, true and false
- [Character Type](../concepts/Character%20Type.md): primitive type for characters, the building blocks of text
- [ASCII](../concepts/ASCII.md): seven-bit character code with 128 code values
- [Unicode](../concepts/Unicode.md): sixteen-bit UCS-2 character code whose first 128 characters match ASCII
- [UTF-32](../concepts/UTF-32.md): four-byte (32-bit) Unicode character encoding, also called UCS-4
- [String](../concepts/String.md): finite sequence of elements of a finite set, e.g. characters
- [User-Defined Ordinal Type](../concepts/User-Defined%20Ordinal%20Type.md): type whose values have a discrete order mappable to integers
- [Subrange](../concepts/Subrange.md): contiguous subsequence of an ordinal type, given by least and greatest elements
- [Associative Array](../concepts/Associative%20Array.md): unordered collection of elements indexed by keys
- [Record](../concepts/Record.md): aggregate of named fields of possibly different types; or key plus satellite data
- [Tuple Data Type](../concepts/Tuple%20Data%20Type.md): like a record, but its elements are not named
- [Tuple](../concepts/Tuple.md): ordered list of elements where order matters
- [List Data Type](../concepts/List%20Data%20Type.md): structured type storing elements and other lists, often as linked lists
- [Union Data Type](../concepts/Union%20Data%20Type.md): variables may store values of different types at different times
- [Reference Data Type](../concepts/Reference%20Data%20Type.md): refers directly to an object or value in memory, unlike a pointer
- [Type Coercion](../concepts/Type%20Coercion.md): automatic conversion from one data type to another
- [Type Error](../concepts/Type%20Error.md): applying an operator to an operand of an incompatible type
- [Type Checking](../concepts/Type%20Checking.md): ensuring operands of an operator have compatible types
- [Strong Typing](../concepts/Strong%20Typing.md): a language where type errors are always detected
- [Type Equivalence](../concepts/Type%20Equivalence.md): when an operand of one type can substitute for another without coercion

## Expressions and Control Flow

- [Programming Expression](../concepts/Programming%20Expression.md): fundamental means of specifying computations from constants, variables, operators and calls
- [Operator](../concepts/Operator.md): shorthand invocation of a value-returning procedure on operands
- [Control Statement](../concepts/Control%20Statement.md): statement selecting among control flow paths or repeating execution
- [Control Structure](../concepts/Control%20Structure.md): a control statement plus the statements whose execution it controls
- [Selection Statement](../concepts/Selection%20Statement.md): chooses between two or more execution paths
- [Iterative Statement](../concepts/Iterative%20Statement.md): executes statements zero, one or more times

## Subprograms and Exception Handling

- [Subprogram](../concepts/Subprogram.md): named or anonymous block with a single entry point performing a task
- [Subprogram Definition](../concepts/Subprogram%20Definition.md): describes the interface and actions of a subprogram
- [Subprogram Call](../concepts/Subprogram%20Call.md): explicit request to execute a specific subprogram
- [Active Subprogram](../concepts/Active%20Subprogram.md): subprogram that has begun execution but not yet completed
- [Subprogram Header](../concepts/Subprogram%20Header.md): first part of a definition: marks it, names it, lists parameters
- [Subprogram Parameter](../concepts/Subprogram%20Parameter.md): formal and actual parameters passing data to a subprogram
- [Pass-by-Value](../concepts/Pass-by-Value.md): actual parameter's value initializes the formal parameter
- [Pass-by-Result](../concepts/Pass-by-Result.md): no value goes in; formal parameter's value is copied back out
- [Pass-by-Value-Result](../concepts/Pass-by-Value-Result.md): value copied in on call and copied back out on return
- [Pass-by-Reference](../concepts/Pass-by-Reference.md): passes an access path, usually an address, to the actual parameter
- [Coroutine](../concepts/Coroutine.md): subprogram with multiple self-controlled entry points, an equal of its caller
- [Exception Handling](../concepts/Exception%20Handling.md): special processing of unusual events detected by hardware or software
