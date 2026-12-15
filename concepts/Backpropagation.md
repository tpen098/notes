---
aliases: []
tags: [machine-learning, optimization]
date created: Monday, October 24th 2022, 2:23:40 pm
date modified: Friday, August 21st 2026, 3:45:08 pm
---

# Backpropagation

## Motivation

To train a [Deep Neural Network](Deep%20Neural%20Network.md) $f_{i} = \sigma_{i}(A_{i-1}f_{i-1}+b_{i-1})$, $f_{0} = x$, with [Gradient Descent](Gradient%20Descent.md), the [Gradient](Partial%20Derivative.md) of the [Loss Function](unrefined/Loss%20Function.md) $L(\theta)$ with respect to every parameter is required, where $\theta = \{ A_{0}, b_{0}, \dots, A_{K-1}, b_{K-1} \}$ and $\theta_{i} = \{ A_{i}, b_{i} \}$ are the scaling weight $A_{i}$ and additive bias $b_{i}$ of layer $i+1$. At a (local) minimum this [Gradient](Partial%20Derivative.md) is zero (a necessary condition). [^1]

$$
\frac{ dL(\theta) }{ d\theta } = 0
$$

## Inner and Outer Partial Derivatives

Through the repeated use of the [Chain Rule](Chain%20Rule.md), the [Partial Derivatives](Partial%20Derivative.md) of the layer functions with respect to their inputs $\frac{ \partial f_{i} }{ \partial f_{i-1} }$ and with respect to their parameters $\frac{ \partial f_{i+1} }{ \partial \theta_{i} }$ are multiplied to obtain the [Partial Derivatives](Partial%20Derivative.md) of the [Loss Function](unrefined/Loss%20Function.md) $L$. [^1]

$$
\begin{align}
\frac{ \partial L }{ \partial \theta_{K-1} } &=
\frac{ \partial L }{ \partial f_{K} }
\frac{ \partial f_{K} }{ \partial \theta_{K-1} } \\
\frac{ \partial L }{ \partial \theta_{K-2} } &=
\frac{ \partial L }{ \partial f_{K} }
\frac{ \partial f_{K} }{ \partial f_{K-1} }
\frac{ \partial f_{K-1} }{ \partial \theta_{K-2} } \\
\frac{ \partial L }{ \partial \theta_{K-3} } &=
\frac{ \partial L }{ \partial f_{K} }
\frac{ \partial f_{K} }{ \partial f_{K-1} }
\frac{ \partial f_{K-1} }{ \partial f_{K-2} }
\frac{ \partial f_{K-2} }{ \partial \theta_{K-3} } \\
&\vdots \\
\frac{ \partial L }{ \partial \theta_{i} } &=
\frac{ \partial L }{ \partial f_{K} }
\frac{ \partial f_{K} }{ \partial f_{K-1} }
\dots
\frac{ \partial f_{i+2} }{ \partial f_{i+1} }
\frac{ \partial f_{i+1} }{ \partial \theta_{i} }
\end{align}
$$

The method generalizes to the following

$$
\frac{ \partial L }{ \partial \theta_{i} } =
\frac{ \partial L }{ \partial f_{K} }
\frac{ \partial f_{K} }{ \partial f_{K-1} }
\dots
\frac{ \partial f_{i+2} }{ \partial f_{i+1} }
\frac{ \partial f_{i+1} }{ \partial \theta_{i} }
$$

> [!tip] Recursive Definition
> The products are shared between layers: $\frac{ \partial L }{ \partial f_{i+1} } = \frac{ \partial L }{ \partial f_{i+2} } \frac{ \partial f_{i+2} }{ \partial f_{i+1} }$ is computed once, going backwards from the last layer, and $\frac{ \partial L }{ \partial \theta_{i} } = \frac{ \partial L }{ \partial f_{i+1} } \frac{ \partial f_{i+1} }{ \partial \theta_{i} }$ only multiplies it with the local term $\frac{ \partial f_{i+1} }{ \partial \theta_{i} }$.

## Parameter-Based Partial Derivatives

The parameters of different layers are independent variables, so $\frac{ \partial \theta_{i+1} }{ \partial \theta_{i} } = 0$ and the chain cannot run through the parameters themselves. The equivalent chain runs through the pre-activations $z_{i} = A_{i-1}f_{i-1}+b_{i-1}$, with $f_{i} = \sigma_{i}(z_{i})$, which are the quantities that the parameters $\theta_{i-1}$ enter

$$
\frac{ \partial L }{ \partial z_{i} } =
\frac{ \partial L }{ \partial z_{K} }
\frac{ \partial z_{K} }{ \partial z_{K-1} }
\dots
\frac{ \partial z_{i+2} }{ \partial z_{i+1} }
\frac{ \partial z_{i+1} }{ \partial z_{i} },
\quad
\frac{ \partial L }{ \partial z_{K} } =
\frac{ \partial L }{ \partial f_{K} }
\frac{ \partial f_{K} }{ \partial z_{K} }
$$

Since $z_{i+1}$ depends on $z_{i}$ only through $f_{i}$, the [Chain Rule](Chain%20Rule.md) splits each factor into a product of two [Partial Derivatives](Partial%20Derivative.md) with $f_i$ as the dependency.

$$
\frac{ \partial z_{i+1} }{ \partial z_{i} } =
\frac{ \partial z_{i+1} }{ \partial f_{i} }
\frac{ \partial f_{i} }{ \partial z_{i} } =
A_{i} \operatorname{diag}(\sigma_{i}'(z_{i}))
$$

The alternative, general solution to the [Partial Derivative](Partial%20Derivative.md) of the [Loss Function](unrefined/Loss%20Function.md) is defined as the following

$$
\frac{ \partial L }{ \partial z_{i} } =
\frac{ \partial L }{ \partial z_{K} }
\frac{ \partial z_{K} }{ \partial f_{K-1} }
\frac{ \partial f_{K-1} }{ \partial z_{K-1} }
\frac{ \partial z_{K-1} }{ \partial f_{K-2} }
\frac{ \partial f_{K-2} }{ \partial z_{K-2} }
\dots
\frac{ \partial z_{i+1} }{ \partial f_{i} }
\frac{ \partial f_{i} }{ \partial z_{i} }
$$

> [!tip] Recursive Definition
> Going backwards from the last layer, each $\frac{ \partial L }{ \partial z_{i} } = \frac{ \partial L }{ \partial z_{i+1} } \frac{ \partial z_{i+1} }{ \partial z_{i} }$ reuses the result of the following layer and multiplies it with the local term $A_{i} \operatorname{diag}(\sigma_{i}'(z_{i}))$.

## Layer Parameters

The weight $A_{i-1}$ and _bias_ $b_{i-1}$ parameters can be solved by using the [Chain Rule](Chain%20Rule.md) with the pre-activation $z_{i}$ as the dependency variable. With $\frac{ \partial L }{ \partial z_{i} }$ as a row vector, entry-wise $\frac{ \partial L }{ \partial (A_{i-1})_{jk} } = \left( \frac{ \partial L }{ \partial z_{i} } \right)_{j} (f_{i-1})_{k}$, i.e.

$$
\begin{align}
\frac{ \partial L }{ \partial A_{i-1} }
&=
\frac{ \partial L }{ \partial z_{i} }
\frac{ \partial z_{i} }{ \partial A_{i-1} }
=
\frac{ \partial L }{ \partial z_{i} }
\frac{ \partial (A_{i-1}f_{i-1}+b_{i-1}) }{ \partial A_{i-1} }
=
\left( \frac{ \partial L }{ \partial z_{i} } \right)^{\top} f_{i-1}^{\top} \\
\\
\frac{ \partial L }{ \partial b_{i-1} }
&=
\frac{ \partial L }{ \partial z_{i} }
\frac{ \partial z_{i} }{ \partial b_{i-1} }
=
\frac{ \partial L }{ \partial z_{i} }
\frac{ \partial (A_{i-1}f_{i-1}+b_{i-1}) }{ \partial b_{i-1} }
=
\frac{ \partial L }{ \partial z_{i} } (I) \\
\end{align}
$$

## References

[^1]: Mathematics for Machine Learning, Ch. 5.6, pp. 159-165
