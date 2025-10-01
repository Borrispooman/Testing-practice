const Calculator = require("./calculator.js");


test('sum', () => {
  expect(Calculator.sum(1, 2)).toBe(3);
});

test('divide', () => {
	expect(Calculator.divide(10, 2)).toBe(5);
});

test('multiply', () => {
	expect(Calculator.multiply(5, 5)).toBe(25);
});

