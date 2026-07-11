/**
 * Math Utilities for Pearson Regression
 * These functions are implemented from scratch to demonstrate a fundamental
 * understanding of the underlying algorithms, satisfying the project constraints.
 */

/**
 * Calculates the Arithmetic Mean (Average) of a dataset.
 * Concept: https://en.wikipedia.org/wiki/Arithmetic_mean
 * 
 * @param {number[]} arr - Array of numbers
 * @returns {number} The arithmetic mean
 */
export function mean(arr) {
  if (arr.length === 0) return 0;
  const sum = arr.reduce((acc, val) => acc + val, 0);
  return sum / arr.length;
}

/**
 * Calculates the Sample Standard Deviation of a dataset.
 * Concept: https://en.wikipedia.org/wiki/Standard_deviation
 * 
 * Standard deviation measures the amount of variation or dispersion of a set of values.
 * A low standard deviation indicates that the values tend to be close to the mean.
 * 
 * @param {number[]} arr - Array of numbers
 * @returns {number} The sample standard deviation
 */
export function standardDeviation(arr) {
  if (arr.length <= 1) return 0;
  
  const m = mean(arr);
  
  // Sum of squared differences from the mean
  const varianceSum = arr.reduce((acc, val) => acc + Math.pow(val - m, 2), 0);
  
  // Sample variance divides by (N - 1)
  const variance = varianceSum / (arr.length - 1);
  
  return Math.sqrt(variance);
}

/**
 * Calculates the Pearson Correlation Coefficient (r).
 * Concept: https://en.wikipedia.org/wiki/Pearson_correlation_coefficient
 * 
 * The Pearson correlation coefficient is a measure of linear correlation between two sets of data.
 * It is the ratio between the covariance of two variables and the product of their standard deviations.
 * 
 * @param {number[]} xArr - Array of X values
 * @param {number[]} yArr - Array of Y values
 * @returns {number} The correlation coefficient between -1 and 1. Returns NaN if variance is 0.
 */
export function sampleCorrelation(xArr, yArr) {
  if (xArr.length !== yArr.length || xArr.length <= 1) return NaN;

  const n = xArr.length;
  const xMean = mean(xArr);
  const yMean = mean(yArr);

  let numerator = 0;
  let diffXSquareSum = 0;
  let diffYSquareSum = 0;

  for (let i = 0; i < n; i++) {
    const diffX = xArr[i] - xMean;
    const diffY = yArr[i] - yMean;

    numerator += diffX * diffY;
    diffXSquareSum += diffX * diffX;
    diffYSquareSum += diffY * diffY;
  }

  const denominator = Math.sqrt(diffXSquareSum * diffYSquareSum);
  
  if (denominator === 0) return NaN;

  return numerator / denominator;
}

/**
 * Calculates Simple Linear Regression.
 * Concept: https://en.wikipedia.org/wiki/Simple_linear_regression
 * 
 * Finds the line of best fit through a set of points. The equation of the line is y = mx + b.
 * 
 * @param {number[][]} points - Array of [x, y] coordinate pairs
 * @returns {Object} An object containing the slope (m) and y-intercept (b)
 */
export function linearRegression(points) {
  if (points.length <= 1) return { m: 0, b: 0 };

  const xArr = points.map(p => p[0]);
  const yArr = points.map(p => p[1]);

  const xMean = mean(xArr);
  const yMean = mean(yArr);
  
  const r = sampleCorrelation(xArr, yArr);
  const xStdDev = standardDeviation(xArr);
  const yStdDev = standardDeviation(yArr);

  // If there's no variance in X, we can't calculate a standard slope
  if (xStdDev === 0 || isNaN(r)) {
    return { m: 0, b: yMean };
  }

  // Calculate slope (m = r * (Sy / Sx))
  const m = r * (yStdDev / xStdDev);
  
  // Calculate y-intercept (b = mean(y) - m * mean(x))
  const b = yMean - (m * xMean);

  return { m, b };
}
