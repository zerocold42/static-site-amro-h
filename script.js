let form = document.getElementById('contact-form');
let nameInput = document.getElementById('name');
let emailInput = document.getElementById('email');
let nameError = document.getElementById('name-error');
let emailError = document.getElementById('email-error');
let resultDiv = document.getElementById('result');

form.addEventListener('submit', function(event) {
    console.log(event);      
    event.preventDefault();  

    nameError.textContent = '';
    emailError.textContent = '';
    resultDiv.textContent = '';

    let nameValue = nameInput.value.trim();
    let emailValue = emailInput.value.trim();

    let isValid = true;

    if (nameValue === '') {
        nameError.textContent = 'Name is required.';
        isValid = false;
    }

    if (emailValue === '') {
        emailError.textContent = 'Email is required.';
        isValid = false;
    } else if (!(emailValue.includes('@') && emailValue.includes('.'))) {
        emailError.textContent = 'Please enter a valid email.';
        isValid = false;
    }
    if (isValid) {
        resultDiv.textContent = 'Thank you, ' + nameValue + '! Your email (' + emailValue + ') has been received.';
        form.reset();
        nameInput.focus();
    }
});