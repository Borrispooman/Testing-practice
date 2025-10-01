function isAlpha(char) {
  return /^[a-zA-Z]$/.test(char);
}

function isUpperCase(str) {
  return str === str.toUpperCase();
}

function shiftChar(char, factor){
	if(isAlpha(char)){
		const alphabet = [
			"a","b","c","d","e","f","g","h","i","j","k","l","m",
			"n","o","p","q","r","s","t","u","v","w","x","y","z"
		];

		let index = alphabet.indexOf(char.toLowerCase());
		let limit = 25;

		for(let i = 0; i < factor;){
			if(index === limit){
				index = 0;
				i++;
			}
			else{
				index += 1;
				i++;
			}
		}
		if(isUpperCase(char)){
			return alphabet[index].toUpperCase();
		}
		else{
			return alphabet[index];
		};
	}
	else{
		return char;
	};
};

function cipher(string, factor){
	let shifted = "";	
	for(let i = 0; i < string.length + 1; i++){
		shifted += shiftChar(string.charAt(i), factor); 
	}
	return shifted;
};


module.exports = cipher;
