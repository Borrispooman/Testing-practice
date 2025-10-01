const Calculator = (() => {
	const sum = function(a, b){
		return a + b;
	};
	const divide = function(a, b){
		return a/b;
	};
	const multiply = function(a, b){
		return a * b;
	};
	return {
		sum: sum, 
		divide: divide,
		multiply: multiply
	};
})();

module.exports = Calculator;

