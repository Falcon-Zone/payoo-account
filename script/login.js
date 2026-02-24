
document.getElementById('login-btn').addEventListener('click', function () {
    // get the number from the input field
    const numberInput = document.getElementById('input-number');
    const number = numberInput.value;
    numberInput.value = ''; // clear the input field after getting the value
    console.log('Number entered:', number);

    // get the pin from the input field
    const pinInput = document.getElementById('input-pin');
    const pin = pinInput.value;
    pinInput.value = ''; // clear the input field after getting the value
    console.log('Pin entered:', pin);

    // Match the number and pin with the predefined values
    if (number == '01998582585' && pin == '1234') {
        window.location.assign('/home.html'); // Redirect to home page after successful login
    } else {
        alert('Login failed. Please check your number and pin.');
    }
});
 