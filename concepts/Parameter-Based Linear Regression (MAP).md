---
aliases: [Parameter-Based Linear Regressions, MAP]
tags: [statistics-probability, machine-learning]
date created: Saturday, November 26th 2022, 7:39:14 pm
date modified: Friday, August 21st 2026, 2:23:00 pm
---

# Parameter-Based Linear Regression (MAP)

## Motivation

For a known [Dataset](Dataset.md), the [Posterior](unrefined/Bayes%27%20Theorem.md) $p(\theta|\mathcal{X,Y})$ can be determined using [Bayes' Theorem](unrefined/Bayes%27%20Theorem.md)

$$
p(\theta|\mathcal{X,Y}) = \frac{
p(\mathcal{Y|X, \theta})
p(\theta)}
{p(\mathcal{Y|X})}
$$

## Parameter Estimation

Applying [Maximum A Posteriori Estimation](Maximum%20A%20Posteriori%20Principle.md), the [Negative-Log](Maximum%20Likelihood%20Estimation.md) of the [Prior Knowledge](unrefined/Bayes%27%20Theorem.md) and [Likelihood Function](unrefined/Bayes%27%20Theorem.md) must be minimized with respect to the parameters $\theta$. Thus, the [Gradient](Partial%20Derivative.md) of the [Negative-Log](Maximum%20Likelihood%20Estimation.md) of the [Posterior](unrefined/Bayes%27%20Theorem.md) must be the zero vector.

$$
\frac{d}{d\theta} (-\log(p(\theta|\mathcal{X, Y})))
= \frac{d}{d\theta} (-\log(p(\mathcal{Y|X, \theta})))
+ \frac{d}{d\theta} (-\log(p(\theta))) = 0^{\top}
$$

With a [Conjugate Prior](unrefined/Conjugate%20Prior.md) $p(\theta) = \mathcal{N}(0, b^2 I)$, and using the derivation in [Parameter-Based Linear Regression (MLE)](Parameter-Based%20Linear%20Regression%20%28MLE%29.md) for the [Likelihood Function](unrefined/Bayes%27%20Theorem.md), the [Gradient](Partial%20Derivative.md) can be evaluated further to obtain the optimal parameters $\theta_{MAP}$

$$
\begin{align}
\frac{d}{d\theta} (-\log(p(\theta|\mathcal{X, Y})))
&= \frac{1}{\sigma^2}(\theta^{\top}\Phi^{\top}\Phi-y^{\top}\Phi)
+ \frac{1}{b^2}\theta ^{\top} = 0^{\top} \\
0^{\top}
&= \theta^{\top}
\left( \frac{1}{\sigma^2} \Phi ^{\top} \Phi+ \frac{1}{b^2}I\right)
- \frac{1}{\sigma^2} y^{\top}\Phi \\
y^{\top}\Phi
&= \theta^{\top} \left( \Phi ^{\top}\Phi+\frac{\sigma^2}{b^2}I \right) \\
\theta ^{\top}
&= y^{\top}\Phi \left( \Phi ^{\top}\Phi+\frac{\sigma^2}{b^2}I \right)^{-1} \\
\theta_{MAP}
&= \left( \Phi ^{\top}\Phi+\frac{\sigma^2}{b^2}I \right)^{-1} \Phi ^{\top} y
\end{align}
$$

## Regularization Term

The [Negative-Log](Maximum%20Likelihood%20Estimation.md) of the [Prior Knowledge](unrefined/Bayes%27%20Theorem.md) functions as a [Regularizer](Regularization.md). The term $\dfrac{\sigma^2}{b^2}I$ is the only difference of the [Parameter-Based Linear Regression (MAP)](Parameter-Based%20Linear%20Regression%20%28MAP%29.md) with [Parameter-Based Linear Regression (MLE)](Parameter-Based%20Linear%20Regression%20%28MLE%29.md). It serves to adjust the [Model](Machine%20Learning%20Model.md) such that it generalizes and minimizes [Overfitting](Model%20Fitting.md).

## References

1. Mathematics for Machine Learning, pp. 300-303
