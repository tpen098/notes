---
aliases: [Overfitting, Underfitting, Fitting, Capacity]
tags: [machine-learning]
status: refined
date created: Sunday, November 13th 2022, 6:04:28 pm
date modified: Friday, August 21st 2026, 2:11:12 pm
---

# Model Fitting

## Statement

The [Capacity](Model%20Fitting.md) or ability of a [Model](Machine%20Learning%20Model.md) to fit a wide variety of [Functions](Function.md) results to the type of [Fitting](Model%20Fitting.md) that occurs with the [Model](Machine%20Learning%20Model.md).

| Capacity          | Fitting Type    | Error (Train) | Error (Test) |
| ----------------- | --------------- | ------------- | ------------ |
| Low Capacity      | Underfitting    | High Error    | High Error   |
| High Capacity     | Overfitting     | Low Error     | High Error   |
| Moderate Capacity | Optimal Fitting | Low Error     | Low Error             |

![Model Fitting](../attachments/Model%20Fitting.png)

## Underfitting

If the [Predictor](Machine%20Learning%20Model.md) has too low [Capacity](Model%20Fitting.md) to represent a [Function](Function.md) that closely resembles the training [Dataset](Dataset.md) or the testing [Dataset](Dataset.md), then both yields poor predictions or high values of the [Loss Function](Loss%20Function.md) or [Empirical Risk](Empirical%20Risk.md). The [Model](Machine%20Learning%20Model.md) has not sufficiently "learned".

> [!tip] Increasing Parameters
> To prevent [Underfitting](Model%20Fitting.md), the [Model](Machine%20Learning%20Model.md) needs an increase on the number of parameters for better representation of possible functions.

## Overfitting

The [Predictor](Machine%20Learning%20Model.md) can reach a point wherein it fits too closely with a given training [Dataset](Dataset.md) such that using another [Dataset](Dataset.md) on the pre-trained [Model](Machine%20Learning%20Model.md) results in poor predictions or high values of the [Loss Function](Loss%20Function.md) or [Empirical Risk](Empirical%20Risk.md). The [Model](Machine%20Learning%20Model.md) has too high [Capacity](Model%20Fitting.md) and "memorized" the training [Dataset](Dataset.md).

> [!tip] Preventing Overfitting
> To prevent [Overfitting](Model%20Fitting.md), [Regularization](Regularization.md) is often used with the given [Model](Machine%20Learning%20Model.md).

## Optimal Fitting

The [Predictor](Machine%20Learning%20Model.md) doesn't suffer from either [Underfitting](Model%20Fitting.md) nor [Overfitting](Model%20Fitting.md). The [Capacity](Model%20Fitting.md) is not too specific to the training [Dataset](Dataset.md) nor too general for other similar [Datasets](Dataset.md). Ideally yields good predictions or low values of the [Loss Function](Loss%20Function.md) or [Empirical Risk](Empirical%20Risk.md).

## References

1. Mathematics for Machine Learning, pp. 270-272
