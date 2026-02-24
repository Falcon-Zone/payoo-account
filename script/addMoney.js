document.getElementById('add-money-btn').addEventListener('click', function () {
    // get bank account 
    const bankAccount = getvalueFromInput('bank-select');
    if (bankAccount === 'Select Bank') {
        alert('Please select a bank account.');
        return;
    }
    // get the bank account number
    const accountNumber = getvalueFromInput('add-money-number');
    if (accountNumber.length !== 13 || isNaN(accountNumber)) {
        alert('Please enter a valid 13-digit bank account number.');
        return;
    }
    // get the amount to add 
    const amountToAdd = getvalueFromInput('add-amount');
    if (amountToAdd <= 0 || isNaN(amountToAdd)) {
        alert('Please enter a valid amount to add.');
        return;
    }
    // get the current balance from balance element
    const balance = getBalance();
    // calculate the new balance after adding money
    const newBalance = balance + parseFloat(amountToAdd);


    // get the pin for verification
    const pin = getvalueFromInput('add-money-pin');
    if (pin == '1234') {
        alert('Pin verified successfully. New balance: $' + newBalance.toFixed(2));
        setBalance(newBalance);
    }else {
        alert('Pin verified failed.');
        return;
    }
});