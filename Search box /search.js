let names = ["Zaw Naing Htwe", "Htet Myet Htun", "Soe Htet Oo", "Ye Htet Aung", ];

function inputText(name) {
   let tempName = names.filter(function(temp){
      return temp == document.getElementById(textValue);
   });
      document.getElementById(searchList).innerHTML = tempName;
};

