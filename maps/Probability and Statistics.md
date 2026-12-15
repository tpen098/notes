---
tags: [map]
---

# Probability and Statistics

Probability spaces, random variables and distributions, summary statistics, the Gaussian and the exponential family, change of variables, parameter estimation, and information theory. The order follows Mathematics for Machine Learning (MML, Ch. 6, then Ch. 8-10), with information theory from MacKay's Information Theory, Inference, and Learning Algorithms.

## Probability Spaces

- [Sample Space](../concepts/Sample%20Space.md): set of all possible outcomes of an experiment
- [Event Space](../concepts/Event%20Space.md): collection of subsets (events) of the sample space
- [Probability](../concepts/Probability.md): function assigning each event a degree of belief that it occurs
- [Probability Space](../concepts/Probability%20Space.md): the triple of sample space, event space and probability
- [Target Space](../concepts/Target%20Space.md): set of all possible values (states) of a quantity of interest
- [Random Variable](../concepts/Random%20Variable.md): function mapping the sample space to the target space

## Distributions, Sum Rule and Product Rule

- [Joint Probability Mass Function](../concepts/Joint%20Probability%20Mass%20Function.md): probability that several discrete random variables take given values together
- [Probability Mass Function](../concepts/Probability%20Mass%20Function.md): gives the probability that a discrete random variable takes each value
- [Marginal Probability Mass Function](../concepts/Marginal%20Probability%20Mass%20Function.md): probability of one discrete variable regardless of the others
- [Conditional Probability Mass Function](../concepts/Conditional%20Probability%20Mass%20Function.md): probability of $X = x_i$ given that $Y = y_j$ is observed
- [Probability Density Function](../concepts/Probability%20Density%20Function.md): function whose integral gives the probability of a continuous random variable
- [Cumulative Distribution Function](../concepts/Cumulative%20Distribution%20Function.md): probability that a random variable is at most a given value
- [Joint Probability Density Function](../concepts/Joint%20Probability%20Density%20Function.md): non-negative density over several continuous random variables
- [Joint Cumulative Distribution Function](../concepts/Joint%20Cumulative%20Distribution%20Function.md): probability that every component of a random vector is at most its value
- [Marginal Cumulative Distribution Function](../concepts/Marginal%20Cumulative%20Distribution%20Function.md): cumulative distribution of one variable taken from a joint distribution
- [Marginal Probability Density Function](../concepts/Marginal%20Probability%20Density%20Function.md): density of one continuous variable regardless of the others
- [Conditional Probability Density Function](../concepts/Conditional%20Probability%20Density%20Function.md): density of $X$ given an observed $Y = y$
- [Conditional Cumulative Distribution Function](../concepts/Conditional%20Cumulative%20Distribution%20Function.md): probability that $X \le x$ given an observed $Y = y$
- [Uniform Distribution](../concepts/Uniform%20Distribution.md): constant density $1/(b-a)$ on an interval $[a, b]$, zero elsewhere
- [Sum Rule](../concepts/Sum%20Rule.md): obtain a marginal distribution by summing or integrating the joint over other variables
- [Product Rule](../concepts/Product%20Rule.md): joint distribution equals a conditional times a marginal
- [Bayes' Theorem](../concepts/Bayes%27%20Theorem.md): invert a conditional: $p(x|y) = p(y|x)p(x)/p(y)$

## Summary Statistics and Independence

- [Expected Value](../concepts/Expected%20Value.md): probability-weighted average of a function of a random variable
- [Mean](../concepts/Mean.md): expected value of the random variable itself
- [Covariance](../concepts/Covariance.md): expected product of two variables' deviations from their means
- [Variance](../concepts/Variance.md): covariance of a random variable with itself
- [Standard Deviation](../concepts/Standard%20Deviation.md): square root of the variance
- [Correlation](../concepts/Correlation.md): covariance normalized by both standard deviations; measures linear dependence
- [Empirical Mean](../concepts/Empirical%20Mean.md): arithmetic average of the $N$ observations in a dataset
- [Empirical Covariance](../concepts/Empirical%20Covariance.md): covariance matrix estimated from a finite dataset of observations
- [Statistical Independence](../concepts/Statistical%20Independence.md): knowing one variable gives no information about the other; joint factorizes
- [Conditional Independence](../concepts/Conditional%20Independence.md): $X$ and $Y$ independent once $Z$ is known: $p(x, y|z) = p(x|z)p(y|z)$
- [Random Variable Inner Product](../concepts/Random%20Variable%20Inner%20Product.md): covariance used as an inner product between zero-mean random variables
- [Random Variable Length](../concepts/Random%20Variable%20Length.md): length of a random variable under that inner product: its standard deviation
- [Random Variable Angle](../concepts/Random%20Variable%20Angle.md): angle between random variables, which equals their correlation

## Gaussian Distribution and Mixtures

- [Standard Normal Distribution](../concepts/Standard%20Normal%20Distribution.md): Gaussian with zero mean and identity covariance
- [Gaussian Distribution](../concepts/Gaussian%20Distribution.md): the normal density, parameterized by a mean and a covariance
- [Gaussian Linear Transformation](../concepts/Gaussian%20Linear%20Transformation.md): mean and covariance of $y = Ax$ for a Gaussian $x$
- [Joint Gaussian Distribution](../concepts/Joint%20Gaussian%20Distribution.md): joint density of two jointly Gaussian random vectors
- [Conditional Gaussian Distribution](../concepts/Conditional%20Gaussian%20Distribution.md): conditioning a joint Gaussian gives another Gaussian
- [Marginal Gaussian Distribution](../concepts/Marginal%20Gaussian%20Distribution.md): marginalizing a joint Gaussian with the sum rule gives a Gaussian
- [Gaussian Products](../concepts/Gaussian%20Products.md): product of two Gaussian densities is a scaled Gaussian
- [Gaussian Sums](../concepts/Gaussian%20Sums.md): sum of independent Gaussian variables is Gaussian with summed means and covariances
- [Univariate Gaussian Mixture](../concepts/Univariate%20Gaussian%20Mixture.md): weighted mixture of two univariate Gaussians, with its mean and variance
- [Mixture Model](../concepts/Mixture%20Model.md): convex combination of $K$ probability distributions with mixture weights
- [Gaussian Mixture Model](../concepts/Gaussian%20Mixture%20Model.md): mixture model of $K$ Gaussians with weights, means and covariances

## Conjugacy and the Exponential Family

- [Bernoulli Distribution](../concepts/Bernoulli%20Distribution.md): distribution of a single binary variable with parameter $\mu$
- [Binomial Distribution](../concepts/Binomial%20Distribution.md): number of successes in $N$ Bernoulli trials
- [Beta Distribution](../concepts/Beta%20Distribution.md): density on $[0, 1]$ with shape parameters $\alpha, \beta$
- [Conjugate Prior](../concepts/Conjugate%20Prior.md): prior that yields a posterior of the same family as itself
- [Beta-Binomial Conjugacy](../concepts/Beta-Binomial%20Conjugacy.md): Beta prior with binomial likelihood gives a Beta posterior
- [Beta-Bernoulli Conjugacy](../concepts/Beta-Bernoulli%20Conjugacy.md): Beta prior with Bernoulli likelihood gives a Beta posterior
- [Fisher-Neyman Theorem](../concepts/Fisher-Neyman%20Theorem.md): statistics are sufficient iff the density factorizes through them
- [Exponential Family](../concepts/Exponential%20Family.md): distributions of the form $h(x)\exp(\langle\theta, \phi(x)\rangle - A(\theta))$

## Change of Variables

- [Affine Transformation](../concepts/Affine%20Transformation.md): linear mapping followed by a translation, $f(x) = Ax + b$
- [Distribution Function Technique](../concepts/Distribution%20Function%20Technique.md): find a transformed variable's density by differentiating its derived CDF
- [Probability Integral Transform](../concepts/Probability%20Integral%20Transform.md): applying a variable's own CDF to it gives a uniform variable
- [Univariate Change of Variable Technique](../concepts/Univariate%20Change%20of%20Variable%20Technique.md): density of a transformed variable via integration by substitution
- [Multivariate Change of Variable Technique](../concepts/Multivariate%20Change%20of%20Variable%20Technique.md): density of $y = U(x)$ using the Jacobian of the inverse map

## Parameter Estimation and Probabilistic Models

- [Maximum Likelihood Estimation](../concepts/Maximum%20Likelihood%20Estimation.md): choose parameters minimizing the negative log-likelihood of the data
- [Maximum A Posteriori Principle](../concepts/Maximum%20A%20Posteriori%20Principle.md): choose parameters maximizing the posterior, combining prior and likelihood
- [Parameter-Based Linear Regression](../concepts/Parameter-Based%20Linear%20Regression.md): fit parameters $\theta$ of a model linear in $\theta$ to labelled data
- [Parameter-Based Linear Regression (MLE)](../concepts/Parameter-Based%20Linear%20Regression%20%28MLE%29.md): linear regression parameters by maximum likelihood under Gaussian noise
- [Parameter-Based Linear Regression (MAP)](../concepts/Parameter-Based%20Linear%20Regression%20%28MAP%29.md): linear regression parameters by maximizing the posterior with a prior
- [Probabilistic Principal Component Analysis](../concepts/Probabilistic%20Principal%20Component%20Analysis.md): PCA as a latent-variable Gaussian model fitted by maximum likelihood

## Information Theory

- [Entropy](../concepts/Entropy.md): average information content (uncertainty) of a discrete random variable
- [Joint Entropy](../concepts/Joint%20Entropy.md): entropy of several random variables taken together
- [Kullback–Leibler Divergence](../concepts/Kullback%E2%80%93Leibler%20Divergence.md): relative entropy: expected log-ratio between two distributions
- [Gibbs’ Inequality](../concepts/Gibbs%E2%80%99%20Inequality.md): KL divergence is non-negative, zero only when the distributions match
- [Conditional Entropy](../concepts/Conditional%20Entropy.md): remaining uncertainty in $Y$ once $X$ is known
- [Mutual Information](../concepts/Mutual%20Information.md): average reduction in uncertainty about one variable given the other
- [Cross Entropy](../concepts/Cross%20Entropy.md): average surprisal under a model distribution of data from the true distribution
- [Binary Cross Entropy](../concepts/Binary%20Cross%20Entropy.md): cross entropy for two classes, between label and predicted probability
- [Batch Cross Entropy](../concepts/Batch%20Cross%20Entropy.md): empirical mean of a cross entropy loss over a batch
