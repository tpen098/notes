---
aliases:
  - Discrete Cross Entropy
tags:
  - machine-learning
  - optimization
status: refined
date created: Sunday, November 13th 2022, 9:42:15 pm
date modified: Friday, August 21st 2026, 3:45:15 pm
---


# Categorical Cross Entropy

## Definition

The [Discrete Cross Entropy](Categorical%20Cross%20Entropy.md) or [Categorical Cross Entropy](Categorical%20Cross%20Entropy.md), the discrete case of the [Cross Entropy](Cross%20Entropy.md), of the [Ground Truth](Model%20Label.md) and prediction $y, \hat{y}$, both in terms of the discrete [Random Variable](Random%20Variable.md) $X$, is defined as the [Expected Value](Expected%20Value.md) with respect to the true distribution $P = y$ of the information content $-\log Q$ of the predicted distribution $Q = \hat{y}$, or equivalently the [Entropy](Entropy.md) of $P$ plus the [Relative Entropy](Kullback%E2%80%93Leibler%20Divergence.md) of $Q$ from $P$. [^1] [^2] [^3]

$$
\begin{align}
H(y, \hat{y})
&= H(y) + D_{KL}(y \mid\mid \hat{y}) \\
&= -\sum_{x \in X} y(x) \log(\hat{y}(x)) \\
\end{align}
$$

### One-Hot Labels

In classification with $C$ classes the ground truth is usually a one-hot vector $y \in \{0, 1\}^{C}$ with $y_{c} = 1$ for the observed class $c$, and the prediction $\hat{y}$ is a vector of class probabilities, e.g. the output of a softmax. The sum then collapses to the negative log probability of the true class, called the log loss. [^2] [^4]

$$
H(y, \hat{y}) = -\sum_{j=1}^{C} y_{j} \log \hat{y}_{j} = -\log \hat{y}_{c}
$$

The loss is always positive, approaches $0$ as $\hat{y}_{c} \to 1$ and diverges as $\hat{y}_{c} \to 0$, heavily penalizing confident mistakes. [^4] Averaging it over a dataset gives the [Batch Cross Entropy](Batch%20Cross%20Entropy.md), the negative log likelihood of multinomial logistic regression. [^5]

## References

[^1]: Dive into Deep Learning, Ch. 3.1.2.3, p. 147
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 5.1.6.1, p. 178
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 6.1.2, p. 209
[^4]: Dive into Deep Learning, Ch. 3.1.2.1, pp. 145-146
[^5]: Probabilistic Machine Learning - An Introduction, Ch. 10.3.2.1, pp. 351-352
