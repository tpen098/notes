---
tags: [map]
---

# Mathematics

Foundational mathematics: number sets, algebraic expressions and equations, sets, relations, functions, sequences and series, combinatorics and abstract algebra, followed by general notes also filed under other subjects. The order follows Precalculus: Mathematics for Calculus for numbers and algebra, and CLRS (4th ed.) Ch. 3 and Appendices A-C for discrete mathematics.

## Numbers

- [Natural Number](../concepts/Natural%20Number.md): the positive counting numbers $\{1, 2, 3, \dots\}$
- [Whole Number](../concepts/Whole%20Number.md): the natural numbers together with zero
- [Integer](../concepts/Integer.md): positive and negative natural numbers and zero
- [Rational Number](../concepts/Rational%20Number.md): numbers expressible as a ratio of integers
- [Irrational Number](../concepts/Irrational%20Number.md): real numbers that cannot be written as a ratio of integers
- [Real Number](../concepts/Real%20Number.md): set containing the rational and irrational numbers
- [Absolute Value](../concepts/Absolute%20Value.md): $\lvert a \rvert$: $a$ if non-negative, otherwise $-a$
- [Complex Number](../concepts/Complex%20Number.md): real part plus imaginary part times $i = \sqrt{-1}$
- [Complex Conjugate](../concepts/Complex%20Conjugate.md): complex number with the same real part and negated imaginary part
- [Open Interval](../concepts/Open%20Interval.md): reals strictly between $a$ and $b$
- [Closed Interval](../concepts/Closed%20Interval.md): reals between $a$ and $b$, including both endpoints
- [Half-Open Interval](../concepts/Half-Open%20Interval.md): interval including one endpoint but not the other
- [Floor](../concepts/Floor.md): largest integer less than or equal to $x$
- [Ceiling](../concepts/Ceiling.md): smallest integer greater than or equal to $x$
- [Modular Arithmetic](../concepts/Modular%20Arithmetic.md): $a \bmod n$: the remainder of dividing $a$ by $n$
- [Greatest Common Divisor](../concepts/Greatest%20Common%20Divisor.md): largest positive integer dividing the given integers without remainder

## Algebra

- [Exponent](../concepts/Exponent.md): $a^n$: the product of $n$ factors of the base $a$
- [Root](../concepts/Root.md): principal $n$-th root $b$ of $a$, where $b^n = a$
- [Variable](../concepts/Variable.md): symbol that can represent any value from a given set
- [Expression](../concepts/Expression.md): variables combined using operations or functions
- [Monomial](../concepts/Monomial.md): a real coefficient times $x^k$ with non-negative integer $k$
- [Binomial](../concepts/Binomial.md): expression adding two monomials in the same variable
- [Trinomial](../concepts/Trinomial.md): expression adding three monomials in the same variable
- [Polynomial](../concepts/Polynomial.md): sum of monomials with non-negative integer powers
- [Equation](../concepts/Equation.md): statement that two expressions are equal
- [Linear Equation](../concepts/Linear%20Equation.md): equation $ax + b = 0$ with $a \neq 0$
- [Reciprocal](../concepts/Reciprocal.md): one divided by a nonzero term
- [Zero-Product Property](../concepts/Zero-Product%20Property.md): $ab = 0$ exactly when $a = 0$ or $b = 0$
- [Quadratic Equation](../concepts/Quadratic%20Equation.md): second-degree polynomial equation $ax^2 + bx + c = 0$
- [Natural Exponent](../concepts/Natural%20Exponent.md): exponential expression $e^x$ with base Euler's number
- [Logarithm](../concepts/Logarithm.md): inverse of the exponential function $b^x$
- [Binomial Theorem](../concepts/Binomial%20Theorem.md): expansion of $(x + y)^n$ using binomial coefficients
- [Commutative](../concepts/Commutative.md): binary operation whose result does not depend on operand order

## Sets

- [Set](../concepts/Set.md): unordered collection of distinct elements
- [Set Membership](../concepts/Set%20Membership.md): notation $s \in S$ for an element belonging to a set
- [Set Equality](../concepts/Set%20Equality.md): sets are equal when they contain the same elements
- [Null Set](../concepts/Null%20Set.md): the empty set $\emptyset$, with no elements
- [Multiset](../concepts/Multiset.md): set-like collection whose elements need not be distinct
- [Subset](../concepts/Subset.md): $A \subseteq S$ when every element of $A$ is in $S$
- [Proper Subset](../concepts/Proper%20Subset.md): subset that is not equal to the whole set
- [Set Intersection](../concepts/Set%20Intersection.md): elements belonging to both sets
- [Set Union](../concepts/Set%20Union.md): elements belonging to either set
- [Set Difference](../concepts/Set%20Difference.md): elements of $A$ that are not in $B$
- [Set Universe](../concepts/Set%20Universe.md): larger set containing all sets under consideration as subsets
- [Set Complement](../concepts/Set%20Complement.md): elements of the universe not in $A$
- [Set Disjoint](../concepts/Set%20Disjoint.md): two sets whose intersection is empty
- [Set Pairwise Disjoint](../concepts/Set%20Pairwise%20Disjoint.md): collection of sets in which every pair is disjoint
- [Set Collection](../concepts/Set%20Collection.md): a set of sets
- [Set Cardinality](../concepts/Set%20Cardinality.md): number of elements in a set
- [Singleton](../concepts/Singleton.md): set with exactly one element
- [Power Set](../concepts/Power%20Set.md): collection of all subsets of a set
- [Cartesian Product](../concepts/Cartesian%20Product.md): set of all ordered tuples taking one element from each set

## Relations

- [Binary Relation](../concepts/Binary%20Relation.md): subset of the Cartesian product $A \times B$
- [Reflexive Relation](../concepts/Reflexive%20Relation.md): every element is related to itself
- [Symmetric Relation](../concepts/Symmetric%20Relation.md): $(a, b)$ in the relation implies $(b, a)$ is too
- [Transitive Relation](../concepts/Transitive%20Relation.md): $a R b$ and $b R c$ imply $a R c$
- [Equivalence Relation](../concepts/Equivalence%20Relation.md): relation that is reflexive, symmetric and transitive
- [Antisymmetric Relation](../concepts/Antisymmetric%20Relation.md): $(a, b)$ and $(b, a)$ both related implies $a = b$
- [Partial Order](../concepts/Partial%20Order.md): relation that is reflexive, antisymmetric and transitive
- [Total Relation](../concepts/Total%20Relation.md): every pair of elements is related in at least one direction
- [Total Order](../concepts/Total%20Order.md): partial order that is also a total relation
- [Total Preorder](../concepts/Total%20Preorder.md): total, transitive relation, not necessarily symmetric or antisymmetric

## Functions

- [Function](../concepts/Function.md): relation giving each element of the domain exactly one codomain element
- [Domain](../concepts/Domain.md): set of all possible function inputs
- [Codomain](../concepts/Codomain.md): set containing all possible function values
- [Image](../concepts/Image.md): set of function values produced from a subset of the domain
- [Range](../concepts/Range.md): image of the whole domain under a function
- [Injection](../concepts/Injection.md): function sending distinct arguments to distinct values
- [Surjection](../concepts/Surjection.md): function whose range equals its codomain
- [Bijection](../concepts/Bijection.md): function that is both injective and surjective
- [Inverse](../concepts/Inverse.md): function $f^{-1}$ undoing a bijection: $f^{-1}(b) = a \iff f(a) = b$
- [Monotonicity](../concepts/Monotonicity.md): monotonically increasing or decreasing functions preserve or reverse input order
- [Floor Function](../concepts/Floor%20Function.md): function returning the floor of its argument
- [Ceil Function](../concepts/Ceil%20Function.md): function returning the ceiling of its argument
- [Polynomially Bounded](../concepts/Polynomially%20Bounded.md): function that is $O(n^k)$ for some constant $k$
- [Absolute Value Function](../concepts/Absolute%20Value%20Function.md): function returning the absolute value of its argument
- [Root Function](../concepts/Root%20Function.md): function returning the $n$-th root of its argument
- [Exponential Function](../concepts/Exponential%20Function.md): $f(x) = a^x$ with base $a > 0$, $a \neq 1$
- [Logarithm Function](../concepts/Logarithm%20Function.md): $\log_a x$, the inverse of the exponential function
- [Hyperbolic Tangent Function](../concepts/Hyperbolic%20Tangent%20Function.md): ratio of hyperbolic sine to hyperbolic cosine
- [Sigmoid Function](../concepts/Sigmoid%20Function.md): logistic S-shaped function mapping the real line into $(0, 1)$
- [Gamma Function](../concepts/Gamma%20Function.md): function defined by an integral, satisfying $\Gamma(t+1) = t\Gamma(t)$

## Sequences and Series

- [Finite Sequence](../concepts/Finite%20Sequence.md): function on $\{1, \dots, n\}$ listing $n$ values in order
- [Infinite Sequence](../concepts/Infinite%20Sequence.md): function on the natural numbers listing values in order
- [Partial Sum](../concepts/Partial%20Sum.md): sum of the first $n$ values of a sequence
- [Arithmetic Sequence](../concepts/Arithmetic%20Sequence.md): sequence with a common difference between consecutive terms
- [Arithmetic Series](../concepts/Arithmetic%20Series.md): partial sum of an arithmetic sequence
- [Geometric Sequence](../concepts/Geometric%20Sequence.md): sequence with a common ratio between consecutive terms
- [Geometric Series](../concepts/Geometric%20Series.md): sum of terms of a geometric sequence
- [Infinite Series](../concepts/Infinite%20Series.md): summation of an infinite sequence
- [Convergent](../concepts/Convergent.md): infinite series whose partial sums approach a finite limit
- [Divergent](../concepts/Divergent.md): infinite series whose partial sums have no finite limit
- [Infinite Geometric Series](../concepts/Infinite%20Geometric%20Series.md): converges to $a/(1 - r)$ when $\lvert r \rvert < 1$

## Combinatorics

- [Factorial](../concepts/Factorial.md): $n! = n \cdot (n-1)!$ with $0! = 1$
- [Principle of Inclusion and Exclusion](../concepts/Principle%20of%20Inclusion%20and%20Exclusion.md): counts the cardinality of a union of sets
- [Permutation](../concepts/Permutation.md): ordering of all elements of a finite set, each used once
- [Combination](../concepts/Combination.md): $k$-element subset of an $n$-element set
- [Binomial Coefficient](../concepts/Binomial%20Coefficient.md): $\binom{n}{k} = n!/(k!(n-k)!)$

## Abstract Algebra

- [Group](../concepts/Group.md): set with an operation satisfying closure, associativity, a neutral element and inverses
- [Abelian Group](../concepts/Abelian%20Group.md): group whose operation is commutative
- [Homomorphism](../concepts/Homomorphism.md): map between groups that preserves the group operation

## General Mathematics

- [Tuple](../concepts/Tuple.md): ordered list of elements where order matters
- [String](../concepts/String.md): finite sequence of elements of a finite set
- [Euler's Number](../concepts/Euler%27s%20Number.md): $e$, the limit of $(1 + 1/n)^n$ as $n \to \infty$
- [Convex Set](../concepts/Convex%20Set.md): set containing the line segment between any two of its points
- [Limit](../concepts/Limit.md): value $f(x)$ gets arbitrarily close to as $x$ approaches $a$
- [Left-Hand Limit](../concepts/Left-Hand%20Limit.md): limit as $x$ approaches $a$ from values less than $a$
- [Right-Hand Limit](../concepts/Right-Hand%20Limit.md): limit as $x$ approaches $a$ from values greater than $a$
- [Chain Rule](../concepts/Chain%20Rule.md): derivative of a composition is the product of the inner and outer derivatives
- [Smooth](../concepts/Smooth.md): function that is continuously differentiable infinitely many times
- [Analytical](../concepts/Analytical.md): function equal to its Taylor series near the expansion point
- [Cosine Power Series Representation](../concepts/Cosine%20Power%20Series%20Representation.md): power series expansion of $\cos(x)$
- [Substitution Rule](../concepts/Substitution%20Rule.md): change of variables $u = g(x)$ to undo a chain-rule derivative
- [General Linear Group](../concepts/General%20Linear%20Group.md): the invertible $n \times n$ matrices form a group under multiplication
- [Vector Subspace](../concepts/Vector%20Subspace.md): nonempty subset of a vector space closed under its operations
- [Minimal](../concepts/Minimal.md): generating set with no smaller subset that still spans the space
- [Linear Mapping](../concepts/Linear%20Mapping.md): map between vector spaces that preserves addition and scalar multiplication
- [Injective Property](../concepts/Injective%20Property.md): linear mapping where equal images imply equal inputs
- [Bijective Property](../concepts/Bijective%20Property.md): linear mapping that is injective and surjective, hence invertible
- [Isomorphism](../concepts/Isomorphism.md): bijective linear mapping; finite-dimensional spaces are isomorphic iff dimensions match
- [Endomorphism](../concepts/Endomorphism.md): linear mapping from a vector space to itself
- [Automorphism](../concepts/Automorphism.md): endomorphism that is also bijective
- [Dot Product](../concepts/Dot%20Product.md): the standard inner product on $\mathbb{R}^n$: $x^{\top}y$
- [Bilinear Mapping](../concepts/Bilinear%20Mapping.md): map of two vector arguments that is linear in each argument
- [Angle](../concepts/Angle.md): angle between vectors via the inner product, bounded by Cauchy-Schwarz
- [Codirected](../concepts/Codirected.md): collinear vectors pointing in the same direction
- [Algebraic Multiplicity](../concepts/Algebraic%20Multiplicity.md): number of times an eigenvalue appears as a root of the characteristic polynomial
