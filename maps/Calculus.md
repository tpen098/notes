---
tags: [map]
---

# Calculus

Limits, derivatives and their rules, Taylor and power series, multivariate and matrix derivatives, and integration. The order follows Calculus Volume 1 (limits, then derivatives, then integrals), with series and vector calculus from Mathematics for Machine Learning (MML, Ch. 5) and limits from Precalculus.

## Limits

- [Limit](../concepts/Limit.md): value $f(x)$ gets arbitrarily close to as $x$ approaches $a$
- [Left-Hand Limit](../concepts/Left-Hand%20Limit.md): limit as $x$ approaches $a$ from values less than $a$
- [Right-Hand Limit](../concepts/Right-Hand%20Limit.md): limit as $x$ approaches $a$ from values greater than $a$

## Derivatives and Differentiation Rules

- [Derivative](../concepts/Derivative.md): limit of the difference quotient as the step $h$ goes to zero
- [Derivative Sum Rule](../concepts/Derivative%20Sum%20Rule.md): derivative of a sum is the sum of the derivatives
- [Derivative Product Rule](../concepts/Derivative%20Product%20Rule.md): $(fg)' = f'g + fg'$
- [Derivative Quotient Rule](../concepts/Derivative%20Quotient%20Rule.md): $(f/g)' = (f'g - g'f)/g^2$
- [Chain Rule](../concepts/Chain%20Rule.md): derivative of a composition is the product of the inner and outer derivatives

## Taylor and Power Series

- [Smooth](../concepts/Smooth.md): function that is continuously differentiable infinitely many times
- [Taylor Polynomial](../concepts/Taylor%20Polynomial.md): degree-$n$ polynomial built from derivatives of $f$ at $x_0$
- [Taylor Series](../concepts/Taylor%20Series.md): infinite sum of derivative terms representing a smooth function around $x_0$
- [Analytical](../concepts/Analytical.md): function equal to its Taylor series near the expansion point
- [Maclaurin Series](../concepts/Maclaurin%20Series.md): Taylor series expanded at $x_0 = 0$
- [Power Series](../concepts/Power%20Series.md): function written as $\sum_k a_k (x - c)^k$
- [Sine Power Series Representation](../concepts/Sine%20Power%20Series%20Representation.md): power series expansion of $\sin(x)$
- [Cosine Power Series Representation](../concepts/Cosine%20Power%20Series%20Representation.md): power series expansion of $\cos(x)$

## Multivariate and Matrix Derivatives

- [Partial Derivative](../concepts/Partial%20Derivative.md): derivative with respect to one variable of a multivariate function; gradients and Jacobians
- [Matrix Gradient](../concepts/Matrix%20Gradient.md): derivatives of matrix-valued functions with respect to matrices
- [Matrix Gradient Identities](../concepts/Matrix%20Gradient%20Identities.md): reference identities for gradients involving transposes, traces, determinants and inverses
- [Higher Order Derivatives](../concepts/Higher%20Order%20Derivatives.md): derivatives or partial derivatives applied repeatedly to a differentiable function
- [Hessian Matrix](../concepts/Hessian%20Matrix.md): matrix of all second-order partial derivatives of a function

## Integration

- [Integral](../concepts/Integral.md): indefinite integral: the most general antiderivative $F(x) + C$
- [Definite Integral](../concepts/Definite%20Integral.md): limit of Riemann sums of $f$ over an interval $[a, b]$
- [Substitution Rule](../concepts/Substitution%20Rule.md): change of variables $u = g(x)$ to undo a chain-rule derivative
