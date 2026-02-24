console.log("machine added");


// machine code to get value from input field and clear the input
function getvalueFromInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    input.value = ''; // clear the input field after getting the value
    console.log('Value entered:', value);
    return value;
}

// get balance from balance element and convert it to number
function getBalance(){
    const balanceElement = document.getElementById('balance');
    const balance = parseFloat(balanceElement.textContent);
    console.log('Current balance:', balance);
    return balance;
}

// machine value -> set balance to new value
function setBalance(newBalance){
    document.getElementById('balance').textContent = newBalance.toFixed(2);
    console.log('New balance:', newBalance.toFixed(2));
}

// machine value -> hide all -> show the selected section
function showSection(Id){
    const addMoneySection = document.getElementById('add-money');
    const cashoutSection = document.getElementById('cashout');
    addMoneySection.style.display = 'none';
    cashoutSection.style.display = 'none';
    document.getElementById(Id).style.display = 'block';
}

