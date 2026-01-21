



function check() {
  let  inputValue = document.getElementById('inputValue').value;
  let inputSplit = inputValue.split("").reverse();
  inputSplit = inputSplit.join("");
  document.getElementById('resultText').innerHTML = inputSplit;
  if (inputValue == inputSplit) {
    document.getElementById('resultText').innerHTML = inputValue + ' = ' + inputSplit + "<br> This is a Palindrome.";
  } else {
    document.getElementById('resultText').innerHTML = inputValue + ' != ' + inputSplit + "<br> This is not a Palindrome.";
  };
  
  
  
  
};