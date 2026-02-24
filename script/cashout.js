
document.getElementById('cashout-btn').addEventListener('click', function (){

    // get the agent number from the input field
    const agentNumber = getvalueFromInput('cashout-number');
    if (agentNumber.length !== 11) {
        alert('Cashout failed. Please check the agent number.');
        return;
    }
    // get the current balance from balance element
    const balance = getBalance();

    // get the cashout amount from the input field
    const amount = getvalueFromInput('cashout-amount');
    if (amount <= 0 || isNaN(amount)) {
        alert('Please enter a valid cashout amount.');
        return;
    }

    // get the new balance after cashout
    const newBalance = balance - parseFloat(amount);
    if (newBalance < 0) {
        alert('Insufficient balance for cashout.');
        return;
    }
    // Match the agent number and pin with the predefined values
    const pin = getvalueFromInput('cashout-pin');
    if (pin == '1234') { 
    setBalance(newBalance); // Update the balance on the page
    alert('Cashout successful. New balance: ' + newBalance.toFixed(2));
    }else {
        alert('Cashout failed. Please check your pin.');
        return;
    }
});

// document.getElementById('cashout-btn').addEventListener('click', function () {
//     // get the agent number from the input field
//     const agentNumber = document.getElementById('cashout-number').value;
//     if (agentNumber.length !== 11) {
//         alert('Cashout failed. Please check the agent number.');
//         return;
//     }

//     // get the current balance from balance element
//     const balanceElement = document.getElementById('balance');
//     const balance = parseFloat(balanceElement.textContent);
//     console.log('Current balance:', balance);

//     // get the cashout amount from the input field
//     const amount = document.getElementById('cashout-amount').value;
//     if (amount <= 0 || isNaN(amount)) {
//         alert('Please enter a valid cashout amount.');
//         return;
//     }
    
//     // get the new balance after cashout
//     const newBalance = balance - parseFloat(amount);
//     if (newBalance < 0) {
//         alert('Insufficient balance for cashout.');
//         return;
//     }
//     console.log('New balance after cashout:', newBalance);


//     // Match the agent number and pin with the predefined values
//     const pin = document.getElementById('cashout-pin').value;
//     if (pin == '1234') {
//         balanceElement.textContent = newBalance.toFixed(2); // Update the balance on the page
//         alert('Cashout successful. New balance: ' + newBalance.toFixed(2));
//     } else {
//         alert('Cashout failed. Please check your pin.');
//         return;
//     }
// });