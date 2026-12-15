---
aliases:
  - ReLU
  - ReLU Activation Function
tags:
  - optimization
  - machine-learning
status: refined
date created: Monday, October 24th 2022, 1:53:14 pm
date modified: Friday, August 21st 2026, 2:42:08 pm
---

# Rectified Linear Unit Activation Function

## Definition

The [Rectified Linear Unit Activation Function](Rectified%20Linear%20Unit%20Activation%20Function.md) is the [Activation Function](Activation%20Function.md) that "turns off" negative inputs and passes positive inputs unchanged, i.e. the [Maximum](Maximum%20Operation.md) of the input and zero. [^1] [^2]

$$
\sigma(x) = \operatorname{ReLU}(x) = \max(x, 0) =
\begin{cases}
0, & x < 0 \\
x, & x \geq 0 \\
\end{cases}
$$

> [!note] Differentiability
> The [Rectified Linear Unit Activation Function](Rectified%20Linear%20Unit%20Activation%20Function.md) is differentiable everywhere except $x=0$. Its [Derivative](Derivative.md) is $1$ for $x > 0$ and $0$ for $x < 0$, and is conventionally set to $0$ at $x = 0$. [^2] [^3]

### Non-saturation

Because its slope is exactly $1$ on the whole positive half-line, active ReLU units do not attenuate gradients, which is why ReLU is the most common non-saturating activation for deep networks. [^1] [^2] A unit whose input is negative for every training example receives zero gradient permanently (a dead ReLU); the leaky ReLU $\max(x, \alpha x)$ with small $\alpha \approx 0.01$ avoids this. [^2]

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 13.2.3, p. 429
[^2]: Dive into Deep Learning, Ch. 4.1.4, p. 202
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 13.4.3.1, p. 449
