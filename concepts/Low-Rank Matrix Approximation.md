---
aliases: [Low-Rank Matrix Approximations]
tags: [linear-algebra]
status: refined
date created: Thursday, October 20th 2022, 11:41:33 am
date modified: Friday, August 21st 2026, 10:18:25 am
---

# Low-Rank Matrix Approximation

## Definition

Consider a [Singular Value Decomposition](Singular%20Value%20Decomposition.md) of a [Matrix](Matrix.md) $A$ wherein _singular values_ in the [Singular Value Matrix](Singular%20Value%20Matrix.md) are in descending order.

The [Rank](Rank.md) $k$ approximation of $A$ is defined as the following

$$
A \approx \hat{A}(k)=\sum_{i=1}^k \sigma_i u_i v_i^{\top}
$$

## Element Count

For a [Matrix](Matrix.md) with dimensions $m \times n$, a rank $k$ approximation only needs to store $k(m+n+1)$ numbers, which is a saving whenever the following holds.

$$
m \times n > k(m+n+1)
$$

## References

1. Mathematics for Machine Learning, Ch.4, pp. 129-131
