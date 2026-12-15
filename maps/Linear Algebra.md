---
tags: [map]
---

# Linear Algebra

Vectors, matrices, linear systems, vector spaces and linear mappings, through inner-product geometry to eigenvalues and matrix decompositions. The order follows Mathematics for Machine Learning (MML, Ch. 2-4), with matrix basics from Elementary Linear Algebra and CLRS Appendix D.

## Matrices and Matrix Operations

- [Matrix](../concepts/Matrix.md): rectangular array of numbers arranged in $m$ rows and $n$ columns
- [Square Matrix](../concepts/Square%20Matrix.md): matrix with the same number of rows and columns
- [Zero Matrix](../concepts/Zero%20Matrix.md): matrix whose entries are all zero
- [Identity Matrix](../concepts/Identity%20Matrix.md): square matrix with ones on the diagonal and zeros elsewhere
- [Upper Triangular Matrix](../concepts/Upper%20Triangular%20Matrix.md): square matrix with all entries below the diagonal equal to zero
- [Lower Triangular Matrix](../concepts/Lower%20Triangular%20Matrix.md): square matrix with all entries above the diagonal equal to zero
- [Symmetric Matrix](../concepts/Symmetric%20Matrix.md): square matrix equal to its own transpose
- [Matrix Addition](../concepts/Matrix%20Addition.md): entrywise sum of two matrices of the same size
- [Matrix Scaling](../concepts/Matrix%20Scaling.md): multiplying every entry of a matrix by a scalar
- [Matrix Multiplication](../concepts/Matrix%20Multiplication.md): product $AB$ whose entries are row-by-column sums of products
- [Matrix Transpose](../concepts/Matrix%20Transpose.md): swaps rows and columns, $a_{ij}^{\top} = a_{ji}$
- [Matrix Inverse](../concepts/Matrix%20Inverse.md): matrix $A^{-1}$ undoing $A$, found by row-reducing $[A \mid I]$
- [General Linear Group](../concepts/General%20Linear%20Group.md): the invertible $n \times n$ matrices form a group under multiplication

## Solving Linear Systems

- [Linear System](../concepts/Linear%20System.md): system of $m$ linear equations in $n$ unknowns, written $Ax = b$
- [Elementary Row Operations](../concepts/Elementary%20Row%20Operations.md): row swaps, scalings and additions that keep the solution set unchanged
- [Elementary Matrix](../concepts/Elementary%20Matrix.md): identity matrix with a single elementary row operation applied
- [Elementary Transformations](../concepts/Elementary%20Transformations.md): Gaussian elimination and Gauss-Jordan reduction procedures for row-reducing matrices
- [Matrix Row Echelon Form](../concepts/Matrix%20Row%20Echelon%20Form.md): staircase form: zero rows last, each leading entry right of the one above
- [Matrix Row Reduced Row Echelon Form](../concepts/Matrix%20Row%20Reduced%20Row%20Echelon%20Form.md): echelon form with every leading-entry column otherwise zero
- [Solving Linear Systems](../concepts/Solving%20Linear%20Systems.md): solve $Ax = b$ by Gaussian elimination and back-substitution, or Gauss-Jordan
- [Linear System Particular Solution](../concepts/Linear%20System%20Particular%20Solution.md): any single vector $x_p$ that solves $Ax = b$
- [Linear System General Solution](../concepts/Linear%20System%20General%20Solution.md): all solutions of the homogeneous system $Ax = 0$, i.e. the kernel
- [Linear System Total Solution](../concepts/Linear%20System%20Total%20Solution.md): particular solution plus general solution gives every solution of $Ax = b$
- [Minus 1 Trick](../concepts/Minus%201%20Trick.md): shortcut reading the homogeneous solutions off a reduced echelon form matrix

## Vector Spaces

- [Vector Space](../concepts/Vector%20Space.md): set with vector addition and scalar multiplication satisfying the vector space axioms
- [Vector Subspace](../concepts/Vector%20Subspace.md): nonempty subset of a vector space closed under its operations
- [Linear Combination](../concepts/Linear%20Combination.md): sum of vectors each scaled by a scalar coefficient
- [Linear Independence](../concepts/Linear%20Independence.md): only the trivial linear combination of the vectors gives the zero vector
- [Generating Set](../concepts/Generating%20Set.md): set of vectors whose linear combinations produce every vector in the space
- [Span](../concepts/Span.md): set of all linear combinations of a set of vectors
- [Minimal](../concepts/Minimal.md): generating set with no smaller subset that still spans the space
- [Basis](../concepts/Basis.md): linearly independent generating set; equivalently a minimal generating set
- [Ordered Basis](../concepts/Ordered%20Basis.md): basis written as an $n$-tuple because the order of vectors matters
- [Dimension](../concepts/Dimension.md): number of basis vectors of a finite-dimensional vector space
- [Rank](../concepts/Rank.md): number of linearly independent columns (equivalently rows) of a matrix

## Linear Mappings

- [Linear Mapping](../concepts/Linear%20Mapping.md): map between vector spaces that preserves addition and scalar multiplication
- [Injective Property](../concepts/Injective%20Property.md): linear mapping where equal images imply equal inputs
- [Surjective Property](../concepts/Surjective%20Property.md): linear mapping whose image is the whole codomain
- [Bijective Property](../concepts/Bijective%20Property.md): linear mapping that is injective and surjective, hence invertible
- [Isomorphism](../concepts/Isomorphism.md): bijective linear mapping; finite-dimensional spaces are isomorphic iff dimensions match
- [Endomorphism](../concepts/Endomorphism.md): linear mapping from a vector space to itself
- [Automorphism](../concepts/Automorphism.md): endomorphism that is also bijective
- [Transformation Matrix](../concepts/Transformation%20Matrix.md): matrix representing a linear mapping with respect to chosen ordered bases
- [Basis Change](../concepts/Basis%20Change.md): how a transformation matrix changes under new bases: $\tilde{A} = T^{-1}AS$
- [Similar](../concepts/Similar.md): matrices related by $\tilde{A} = S^{-1}AS$ for some invertible $S$
- [Kernel](../concepts/Kernel.md): null space: all vectors a linear mapping sends to zero

## Analytic Geometry

- [Norm](../concepts/Norm.md): function assigning each vector a length
- [Bilinear Mapping](../concepts/Bilinear%20Mapping.md): map of two vector arguments that is linear in each argument
- [Inner Product](../concepts/Inner%20Product.md): symmetric positive definite bilinear mapping on a vector space
- [Dot Product](../concepts/Dot%20Product.md): the standard inner product on $\mathbb{R}^n$: $x^{\top}y$
- [Symmetric Positive Definite](../concepts/Symmetric%20Positive%20Definite.md): symmetric matrix with $x^{\top}Ax > 0$ for all nonzero $x$
- [Symmetric, Positive Semidefinite](../concepts/Symmetric%2C%20Positive%20Semidefinite.md): symmetric matrix with $x^{\top}Ax \geq 0$ for all $x$
- [Cauchy-Schwarz Inequality](../concepts/Cauchy-Schwarz%20Inequality.md): an inner product never exceeds the product of the two norms in magnitude
- [Distance](../concepts/Distance.md): distance between vectors as the norm of their difference
- [Metric](../concepts/Metric.md): distance function that is positive definite, symmetric and obeys the triangle inequality
- [Angle](../concepts/Angle.md): angle between vectors via the inner product, bounded by Cauchy-Schwarz
- [Orthogonal](../concepts/Orthogonal.md): vectors whose inner product is zero
- [Orthonormal](../concepts/Orthonormal.md): orthogonal vectors that each have unit norm
- [Orthogonal Matrix](../concepts/Orthogonal%20Matrix.md): square matrix with orthonormal columns, so $A^{-1} = A^{\top}$
- [Orthogonal Basis](../concepts/Orthogonal%20Basis.md): basis whose vectors are pairwise orthogonal
- [Orthonormal Basis](../concepts/Orthonormal%20Basis.md): basis whose vectors are pairwise orthogonal with unit norm
- [Gram-Schmidt Process](../concepts/Gram-Schmidt%20Process.md): orthogonalize a basis by Gaussian elimination on $[B^{\top}B \mid B^{\top}]$
- [Orthogonal Complement](../concepts/Orthogonal%20Complement.md): subspace of all vectors orthogonal to a given subspace
- [Inner Product of Functions](../concepts/Inner%20Product%20of%20Functions.md): inner product of two functions as a definite integral of their product
- [Projection](../concepts/Projection.md): linear mapping $\pi$ with $\pi^2 = \pi$, onto a subspace
- [Gram-Schmidt Orthogonalization](../concepts/Gram-Schmidt%20Orthogonalization.md): iteratively turns any basis into an orthogonal basis using projections
- [Rotation](../concepts/Rotation.md): linear mapping rotating a plane by an angle about the origin
- [Rotation in 2D](../concepts/Rotation%20in%202D.md): rotation matrix in $\mathbb{R}^2$ with respect to the standard basis
- [Rotation in 3D](../concepts/Rotation%20in%203D.md): rotation matrices about each axis in $\mathbb{R}^3$
- [Projective Transformation](../concepts/Projective%20Transformation.md): homography mapping homogeneous points via a $3 \times 3$ matrix (draft)

## Determinants and Eigenvalues

- [Matrix Determinant](../concepts/Matrix%20Determinant.md): scalar of a square matrix, defined recursively by cofactor expansion
- [Matrix Adjoint](../concepts/Matrix%20Adjoint.md): transpose of the cofactor matrix of a square matrix
- [Matrix Trace](../concepts/Matrix%20Trace.md): sum of the diagonal elements of a square matrix
- [Characteristic Polynomial](../concepts/Characteristic%20Polynomial.md): $\det(A - \lambda I)$, whose roots are the eigenvalues
- [Eigenvalue Equation](../concepts/Eigenvalue%20Equation.md): $Ax = \lambda x$ defines eigenvalue $\lambda$ and nonzero eigenvector $x$
- [Collinear](../concepts/Collinear.md): vectors that are nonzero scalar multiples of each other
- [Codirected](../concepts/Codirected.md): collinear vectors pointing in the same direction
- [Eigen Space](../concepts/Eigen%20Space.md): subspace spanned by the eigenvectors of one eigenvalue
- [Eigen Spectrum](../concepts/Eigen%20Spectrum.md): the set of all eigenvalues of a square matrix
- [Algebraic Multiplicity](../concepts/Algebraic%20Multiplicity.md): number of times an eigenvalue appears as a root of the characteristic polynomial
- [Geometric Multiplicity](../concepts/Geometric%20Multiplicity.md): number of linearly independent eigenvectors for an eigenvalue
- [Solving for the Eigen Equation](../concepts/Solving%20for%20the%20Eigen%20Equation.md): procedure: find characteristic polynomial roots, then each eigenspace
- [Defective](../concepts/Defective.md): square matrix with fewer than $n$ linearly independent eigenvectors
- [Spectral Theorem](../concepts/Spectral%20Theorem.md): symmetric matrices have an orthonormal eigenbasis and real eigenvalues

## Matrix Decompositions

- [Cholesky Decomposition](../concepts/Cholesky%20Decomposition.md): factor a symmetric positive definite matrix as $LL^{\top}$
- [Diagonal Matrix](../concepts/Diagonal%20Matrix.md): square matrix whose non-diagonal entries are all zero
- [Diagonalizable](../concepts/Diagonalizable.md): square matrix similar to a diagonal matrix
- [Eigendecomposition](../concepts/Eigendecomposition.md): $A = PDP^{-1}$, possible exactly when $A$ is diagonalizable
- [Singular Value Decomposition](../concepts/Singular%20Value%20Decomposition.md): $A = U \Sigma V^{\top}$ with orthogonal $U, V$, for any matrix
- [Singular Value Matrix](../concepts/Singular%20Value%20Matrix.md): the diagonal-like $\Sigma$ of the SVD holding ordered singular values
- [Solving for Singular Value Decomposition](../concepts/Solving%20for%20Singular%20Value%20Decomposition.md): compute the SVD via the eigendecomposition of $A^{\top}A$
- [Low-Rank Matrix Approximation](../concepts/Low-Rank%20Matrix%20Approximation.md): rank-$k$ approximation keeping the $k$ largest singular values of the SVD
- [Matrix Spectral Norm](../concepts/Matrix%20Spectral%20Norm.md): largest factor by which a matrix stretches a vector
- [Eckart-Young Theorem](../concepts/Eckart-Young%20Theorem.md): the truncated SVD is the best rank-$k$ approximation in spectral norm

## Toward Vector Calculus and Statistics

- [Matrix Gradient](../concepts/Matrix%20Gradient.md): derivatives of matrix-valued functions with respect to matrices
- [Matrix Gradient Identities](../concepts/Matrix%20Gradient%20Identities.md): reference identities for gradients involving transposes, traces, determinants and inverses
- [Hessian Matrix](../concepts/Hessian%20Matrix.md): matrix of all second-order partial derivatives of a function
- [Convex](../concepts/Convex.md): function whose chord between any two points lies on or above the graph
- [Empirical Covariance](../concepts/Empirical%20Covariance.md): covariance matrix estimated from a finite dataset of observations
