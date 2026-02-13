function validateForm() {
    clearErrors();
    
    let isValid = true;
    
    let firstName = document.getElementById('firstName').value;
    let lastName = document.getElementById('lastName').value;
    let username = document.getElementById('username').value;
    let phoneNumber = document.getElementById('phoneNumber').value;
    let email = document.getElementById('email').value;
    let dob = document.getElementById('dob').value;
    let password = document.getElementById('password').value;
    let confirmPassword = document.getElementById('confirmPassword').value;
    
    if (!validateLettersOnly(firstName)) {
        document.getElementById('firstNameError').innerText = 'Only letters are allowed';
        isValid = false;
    }
    
    if (!validateLettersOnly(lastName)) {
        document.getElementById('lastNameError').innerText = 'Only letters are allowed';
        isValid = false;
    }
    
    if (!validateUsername(username)) {
        document.getElementById('usernameError').innerText = 'Only letters and numbers allowed';
        isValid = false;
    }
    
    if (!validatePhoneNumber(phoneNumber)) {
        document.getElementById('phoneError').innerText = 'Only numbers are allowed';
        isValid = false;
    }
    
    if (!validateEmail(email)) {
        document.getElementById('emailError').innerText = 'Please enter a valid email';
        isValid = false;
    }
    
    if (!validateDOB(dob)) {
        document.getElementById('dobError').innerText = 'Please use DD/MM/YY format';
        isValid = false;
    }
    
    if (password.length < 6) {
        document.getElementById('passwordError').innerText = 'Password must be at least 6 characters';
        isValid = false;
    }
    
    if (password !== confirmPassword) {
        document.getElementById('confirmPasswordError').innerText = 'Passwords do not match';
        isValid = false;
    }
    
    if (isValid) {
        alert('Registration Successful!');
        $('#registrationModal').modal('hide');
        document.getElementById('registrationForm').reset();
        return false;
    }
    
    return false;
}

function validateLettersOnly(input) {
    let pattern = /^[A-Za-z\s]+$/;
    return pattern.test(input);
}

function validateUsername(input) {
    let pattern = /^[A-Za-z0-9]+$/;
    return pattern.test(input);
}

function validatePhoneNumber(input) {
    let pattern = /^[0-9]+$/;
    return pattern.test(input);
}

function validateEmail(input) {
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(input);
}

function validateDOB(input) {
    let pattern = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{2}$/;
    return pattern.test(input);
}

function clearErrors() {
    let errorElements = document.getElementsByClassName('error-msg');
    for (let i = 0; i < errorElements.length; i++) {
        errorElements[i].innerText = '';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('firstName').addEventListener('input', function() {
        if (!validateLettersOnly(this.value) && this.value !== '') {
            document.getElementById('firstNameError').innerText = 'Only letters are allowed';
        } else {
            document.getElementById('firstNameError').innerText = '';
        }
    });
    
    document.getElementById('lastName').addEventListener('input', function() {
        if (!validateLettersOnly(this.value) && this.value !== '') {
            document.getElementById('lastNameError').innerText = 'Only letters are allowed';
        } else {
            document.getElementById('lastNameError').innerText = '';
        }
    });
    
    document.getElementById('username').addEventListener('input', function() {
        if (!validateUsername(this.value) && this.value !== '') {
            document.getElementById('usernameError').innerText = 'Only letters and numbers allowed';
        } else {
            document.getElementById('usernameError').innerText = '';
        }
    });
    
    document.getElementById('phoneNumber').addEventListener('input', function() {
        if (!validatePhoneNumber(this.value) && this.value !== '') {
            document.getElementById('phoneError').innerText = 'Only numbers are allowed';
        } else {
            document.getElementById('phoneError').innerText = '';
        }
    });
    
    document.getElementById('email').addEventListener('input', function() {
        if (!validateEmail(this.value) && this.value !== '') {
            document.getElementById('emailError').innerText = 'Please enter a valid email';
        } else {
            document.getElementById('emailError').innerText = '';
        }
    });
});
