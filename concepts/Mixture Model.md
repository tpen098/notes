---
aliases:
  - Mixture Models
tags:
  - statistics-probability
status: refined
date created: Tuesday, December 6th 2022, 4:03:09 pm
date modified: Friday, August 21st 2026, 3:46:53 pm
---

# Mixture Model

## Definition

A [Mixture Model](Mixture%20Model.md) is a finite combination of $K$ [Probability Distributions](Probability.md) with individual mixture weights $0 \leq \pi_{k} \leq 1$ that sum to one $\sum_{k=1}^{K} \pi_{k} = 1$, i.e. a convex combination of the mixture components $p_{k}$ [^1]

$$
p(x) = \sum_{k=1}^{K} \pi_{k} p_{k} (x)
$$

### Latent Variable Form

A [Mixture Model](Mixture%20Model.md) can be written as a hierarchical model with a discrete latent [Random Variable](Random%20Variable.md) $z \in \{1, \dots, K\}$ that selects the component: $p(z = k) = \pi_{k}$ and $p(x \mid z = k) = p_{k}(x)$. Marginalizing out $z$ with the [Sum Rule](Sum%20Rule.md) recovers the mixture. [^1]

$$
p(x) = \sum_{k=1}^{K} p(z = k)\, p(x \mid z = k) = \sum_{k=1}^{K} \pi_{k} p_{k}(x)
$$

Different kinds of mixture models are obtained by varying the component distributions $p_{k}$, e.g. the [Gaussian Mixture Model](Gaussian%20Mixture%20Model.md) or a mixture of Bernoullis. [^1] [^2]

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 3.5, p. 96
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 3.5.2, p. 98
