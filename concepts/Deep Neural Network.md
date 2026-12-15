---
tags: [machine-learning]
status: refined
aliases: [Deep Neural Networks]
date created: Monday, September 12th 2022, 3:27:48 pm
date modified: Sunday, August 16th 2026, 11:28:42 pm
---

# Deep Neural Network

## Mathematical Model

A [Deep Neural Network](Deep%20Neural%20Network.md) can be modelled as a composition of [Functions](Function.md) as shown

$$
\begin{align}
y &= (f_K \circ f_{K-1} \circ \dots \circ f_{1})(x) \\
{}&= f_{K}(f_{K-1}(\dots(f_{1}(x))\dots))
\end{align}
$$

![Deep Neural Network](../attachments/Deep%20Neural%20Network.png)

## Layer Parameters

Each [Function](Function.md) $f_i$ in the $i$-th layer of the [Deep Neural Network](Deep%20Neural%20Network.md) is recursively defined as the past output $f_{i-1}$ scaled by a _weight_ parameter $A_{i-1}$ and offset by a _bias_ parameter $b_{i-1}$ being fed into an [Activation Function](Activation%20Function.md) $\sigma_{i}(\cdot)$ as shown in the following

$$
\begin{align}
f_{0} &:= x \\
f_{i} &:= \sigma_{i}(A_{i-1} f_{i-1} + b_{i-1}), \quad i = 1, \dots, K \\
\end{align}
$$

The [Gradients](Partial%20Derivative.md) of a [Loss Function](Loss%20Function.md) with respect to $A_{i}, b_{i}$ are computed with [Backpropagation](Backpropagation.md).

## References

1. Mathematics for Machine Learning, Ch. 5.6, pp. 159-165
