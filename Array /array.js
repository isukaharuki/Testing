let cars = ["Toyota", 'Honda', 'Misubishi', 'BMW', 'Mercedes'];
cars.push('Bugati')
for (let i = 1; i <= 5; i = i + 1) {
   
   document.write(cars[i] + ',');
};



cars.sort().forEach(function(carName){
   // Tab to 
   document.write(carName + '<br>');
});


cars.forEach(car=>document.write(car + '<br>'));

const numbers = [34, 68 ,12, 48, 14 , 23, 42];

/*let numbersReverseSort = numbers.sort().reverse().map(function (numberReverseSort) {
   return numberReverseSort * 2;
});*/

//document.write(numbersReverseSort);


/*let evenNumbers = numbers.sort(function (a,b) {
   return b - a;
}
).filter(number => number % 2 === 0);
document.write(evenNumbers); */




let nums = [1, 3, 5, 7, 9, 11];

let tNum = nums.reduce(function (currentNum, total) {
   return currentNum + total;
},1);
document.write(tNum);

