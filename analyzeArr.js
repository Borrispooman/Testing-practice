function mergeSort(arr){
	if(arr.length <= 1){
		return arr;
	}
	else{
		const mid = Math.floor(arr.length / 2);
		const left = arr.slice(0, mid);
		const right = arr.slice(mid, arr.length);

		const leftSorted = mergeSort(left);
		const rightSorted = mergeSort(right);

		const sortedArr = [];

		var i = 0;
		var j = 0;
		while(i < leftSorted.length && j < rightSorted.length){

			if(leftSorted[i] === rightSorted[j]){
				sortedArr.push(leftSorted[i]);		
				i++;
			}
			else if(leftSorted[i] < rightSorted[j]){
				sortedArr.push(leftSorted[i]);
				i++;
			}
			else{
				sortedArr.push(rightSorted[j]);
				j++;
			};

		};
		if(i<leftSorted.length){
			while(i<leftSorted.length){
				sortedArr.push(leftSorted[i]);
				i++;
			}
		}
		if(j<rightSorted.length){
			while(j<rightSorted.length){
				sortedArr.push(rightSorted[j]);
				j++;
			}
		}
		return sortedArr;
	};
};

function arrSum(arr){
	let sum = 0;
	for(let i = 0; i < arr.length; i++){
		sum += arr[i];
	}
	return sum;
};

function arrMin(arr){
	const sortedArr = mergeSort(arr);
	return sortedArr[0];
}

function arrMax(arr){
	const sortedArr = mergeSort(arr);
	return sortedArr[sortedArr.length - 1];
}

function analyzeArr(arr){

	const average = arrSum(arr)/arr.length;
	const min = arrMin(arr);
	const max = arrMax(arr);
	const length = arr.length;

	return{average, min, max, length};
};

module.exports = analyzeArr;

