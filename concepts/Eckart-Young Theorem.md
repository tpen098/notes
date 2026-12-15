---
aliases: []
tags: [linear-algebra]
date created: Thursday, October 20th 2022, 11:54:24 am
date modified: Thursday, August 20th 2026, 6:21:06 pm
---

# Eckart-Young Theorem

## Definition

Consider a [[Matrix]] $A \in \mathbb{R}^{m \times n}$ of [[Rank]] $r$ with singular values $\sigma_1 \geq \ldots \geq \sigma_r > 0$, and let $B \in \mathbb{R}^{m \times n}$ be a [[Matrix]] of [[Rank]] $k$. For any $k \leq r$, let $\hat{A}(k) = \sum_{i=1}^k \sigma_i u_i v_i^{\top}$ be the rank-$k$ [[Low-Rank Matrix Approximation]] of $A$. Then the following holds (with $\lVert \cdot \rVert_2$ the [[Matrix Spectral Norm]] and $\sigma_{r+1} := 0$).

$$
\hat{A}(k) = \mathop{\arg\min}_{rk(B)=k}{\lVert A - B\rVert_2}
$$

$$
{\lVert A - \hat{A}(k)\rVert_2} = \sigma_{k+1}
$$

This theorem shows that $\hat{A}(k)$ is an optimal, [[Low-Rank Matrix Approximation]] of $A$ using a $k$-rank.

## References

1. Mathematics for Machine Learning, Ch.4, pp. 131-132
