const readline = require('readline-sync');


function passwordIsValid(password) {

    let hasUppercase = false;
    let hasNumber = false;

    if (password.length < 8) {
        return false;
    }

    for (let i = 0; i < password.length; i++) {
        let char = password[i];

        if (char >= 'A' && char <= 'Z') {
            hasUppercase = true;
        }

        if (char >= '0' && char <= '9') {
            hasNumber = true;
        }
    }

    return hasUppercase && hasNumber;

}

let userPassword = readline.question("Please create a password: ");

let validationCheck = passwordIsValid(userPassword);

// console.log(validationCheck);

do {
    userPassword = readline.question(`
    Password does not meet minimum requirements!
    --------------------------
    Password requirements:
    -The password must be at least 8 characters long.
    -The password must contain at least one uppercase letter.
    -The password must contain at least one number. 
    --------------------------
    Please enter password: `);

    validationCheck = passwordIsValid(userPassword);

} while (validationCheck === false);
