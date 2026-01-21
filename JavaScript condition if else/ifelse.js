let btnBuyTicket = document.getElementById('btnBuyTicket');
btnBuyTicket.onclick = function (){
  let userAge = document.getElementById('userAge');
  let displayTicketFee = document.getElementById('displayTicketFee');
  userAge = parseInt(userAge.value);
  
  if (userAge >= 65) {
    displayTicketFee.innerHTML = 'You are Grand age, Pay 5$'
  } else if (userAge>=18) {
    displayTicketFee.innerHTML = 'You are adult, Pay 10$';
  } else if (userAge>=10) {
    displayTicketFee.innerHTML = 'You are teenage, Pay 3$';
  } else {
    displayTicketFee.innerHTML = 'You are child, Free.';
  }
}
