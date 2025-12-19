// Project Whale Talk

const input = 'turpentine and turtles';

const vowels = ['a', 'e', 'i', 'o', 'u'];
var resultArray = [];

for (let i = 0; i < input.length; i++) {
    const inputLetters = input[i];
    // console.log(inputLetters);
    if (inputLetters === 'e')
        resultArray.push(inputLetters);
    if (inputLetters === 'u')
        resultArray.push(inputLetters);
    for (let j = 0; j < vowels.length; j++) {
        const inputVowels = vowels[j];
        if (inputLetters === inputVowels) {
            resultArray.push(inputLetters);
        }
    }
}
console.log(resultArray);

var resultString = resultArray.join('');
resultString = resultString.toUpperCase();
console.log(resultString);
