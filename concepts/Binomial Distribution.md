---
aliases: [Binomial, Binomial Distributions]
tags: [statistics-probability]
status: refined
date created: Monday, November 7th 2022, 5:44:35 pm
date modified: Sunday, August 16th 2026, 9:16:44 pm
---

# Binomial Distribution

## Definition

The [Binomial Distribution](Binomial%20Distribution.md) is a [Probability Mass Function](Probability%20Mass%20Function.md) that generalizes the [Bernoulli Distribution](Bernoulli%20Distribution.md) to a distribution over integers (as opposed to being binary). It describes the probability of observing $m \in \{ 0, \dots, N \}$ occurrences of $X=1$ in $N$ [independent](Statistical%20Independence.md) samples from the same [Bernoulli Distribution](Bernoulli%20Distribution.md). It is defined as the following: [^1][^2]

$$
p(m|N, \mu) = {N \choose m} \mu^{m} (1-\mu)^{N-m}
$$

## Mean

The [Mean](Mean.md) of a [Binomial Distribution](Binomial%20Distribution.md) is equal to its describing parameter $\mu$ times by $N$ shown in the following

$$
\mathbb{E}[m] = N\mu
$$

## Variance

The [Variance](Variance.md) of a [Binomial Distribution](Binomial%20Distribution.md) is equal to the product of parameter $\mu$ by $(1-\mu)$ times $N$ as shown in the following

$$
\mathbb{V}[m] = N \mu (1-\mu)
$$

## References

[^1]: Mathematics for Machine Learning, p. 206
[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix C.4, pp. 1198-1200
