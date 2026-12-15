---
aliases: []
tags: [statistics-probability]
status: refined
date created: Wednesday, November 9th 2022, 6:09:43 pm
date modified: Thursday, August 20th 2026, 6:45:49 pm
---

# Distribution Function Technique

## Algorithm

1. Establish the definition of the [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md) for the [Random Variable](Random%20Variable.md) of interest $Y$ related to the initial [Random Variable](Random%20Variable.md) $X$

$$
F_{Y}(y) = P(Y \leq y)
$$

1. Apply transformation to the [Random Variable](Random%20Variable.md) of interest

$$
F_{Y}(y) = P(U(X) \leq y)
$$

1. Invert the transformation (move to right side), assuming $U$ is strictly increasing (for a decreasing $U$ the inequality flips)

$$
F_{Y}(y) = P(X \leq U^{-1}(y))
$$

1. Solve for the [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md) with $f(x=t)$, where $a$ is the lower end of the support of $X$ ($a = 0$ in the example below)

$$
F_{Y}(y) = \int_{a} ^{U^{-1}(y)} f(t) \, dt
$$

1. If the [Probability Density Function](Probability%20Density%20Function.md) is needed, find the [Derivative](Derivative.md) of the previous step with respect to $y$

$$
f(y) = \frac{d}{dy} F_{Y}(y)
$$

## Derivation

The [Distribution Function Technique](Distribution%20Function%20Technique.md) follows directly from the definition of the [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md). Conversely, the [Univariate Change of Variable Technique](Univariate%20Change%20of%20Variable%20Technique.md) is derived by carrying out these steps for a general invertible $U$

## Example

Consider a continuous [Random Variable](Random%20Variable.md) $X$ with [Probability Density Function](Probability%20Density%20Function.md) on $0 \leq x \leq 1$

$$
f(x) = 3 x^2
$$

To find the [Probability Density Function](Probability%20Density%20Function.md) $Y=X^2$, the steps are shown in the following

$$
\begin{align}
F_{Y}(y)
&= P(Y \leq y) \\
&= P(X^2 \leq y) \\
&= P(X \leq y^{1/2}) \\
&= \int _{0}^{y^{1/2}} 3t^2 \, dt = y^{3/2} \\
f(y)
&= \frac{d}{dy} F_{Y}(y) = \frac{3}{2}y^{1/2}, \quad 0 \leq y \leq 1
\end{align}
$$

## References

1. Mathematics for Machine Learning, pp. 215-221
