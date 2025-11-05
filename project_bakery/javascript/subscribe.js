function validation_Form(){
    let validName = validation_Name();
    let validUsername = validation_User();
    let validPassword = validation_Password();
    let validConfirmPassword = validation_ConfirmationPassword();
    let validEmail = validation_Email();
    let validAge = validation_Age();
    let validNumber = validation_Number();
    let validBlg = validation_Building();
    let validStreet = validation_Street();
    let validConfirmEmail = validation_ConfirmationEmail();
    let validForm = false;
    if (validName && validUsername && validPassword && validConfirmPassword && validEmail && validAge && validNumber && 
    validBlg && validStreet && validDoB && validConfirmEmail){
        validForm = true;
    } 

    return validForm;
}

function validation_Name(){
    let Name = document.getElementById('fullname');
    let Error = document.getElementById('errorMsgName');
    let validName;
    if (Name.value == ""){
        Name.style.border = "2px solid red";
        Error.innerHTML = "Please enter your full name";
        Error.style.color = "red"
        validName = false;
    } else {
        Name.style.border = "";
        Error.innerHTML = "";
        Error.style.color = "black";
        validName = true;
    }
    return validName;
}

function validation_User(){
    let Username = document.getElementById('username');
    let Error = document.getElementById('errorMsgUser');
    let validUsername;
    if (Username.value == ""){
        Username.style.border = "2px solid red";
        Error.innerHTML = "Please enter your username";
        Error.style.color = "red"
        validUsername = false;
    } else {
        Username.style.border = "";
        Error.innerHTML = "";
        Error.style.color = "black";
        validUsername = true;
    }
    return validUsername;
}

function validation_Password(){
    let Password = document.getElementById('pass').value;
    let PasswordBorder = document.getElementById('pass');
    let Error = document.getElementById('errorMsgPassword');
    let validPassword;
    if (Password.length < 6){
        PasswordBorder.style.border = "2px solid red";
        Error.innerHTML = "Password must be 6 characters long."
        Error.style.color = "red"
        validPassword = false;
    } else {
        PasswordBorder.style.border = "";
        Error.innerHTML = "";
        Error.style.color = "black";
        validPassword = true;
    }
    return validPassword;
}


function validation_ConfirmationPassword(){
    let Password = document.getElementById('pass').value;
    let PasswordBorder = document.getElementById('confirmpass');
    let ConfirmPassword = document.getElementById('confirmpass').value;
    let Error = document.getElementById('errorMsgConfirmPassword');
    let validConfirmPassword;
    if (Password.length < 6){
        PasswordBorder.style.border = "2px solid red";
        Error.innerHTML = "Password must be 6 characters long."
        Error.style.color = "red"
        validConfirmPassword = false;
    } else {
        Error.innerHTML = "";
        Error.style.color = "black";
        PasswordBorder.style.border = "";
        validConfirmPassword = true;
        if (Password != ConfirmPassword){
            PasswordBorder.style.border = "2px solid red";
            Error.innerHTML = "Your password does not match!"
            Error.style.color = "red"
            validConfirmPassword = false; 
        } else{
            validConfirmPassword = true
        }
    }
    return validConfirmPassword;
}


function validation_Email(){
    let Email = document.getElementById('email').value;
    let EmailBorder = document.getElementById('email');
    let Error = document.getElementById('errorMsgEmail');
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let validEmail;
    if(!emailPattern.test(Email)){
        EmailBorder.style.border = "2px solid red";
        Error.innerHTML = "Please enter a valid email";
        Error.style.color = "red"
        validEmail = false;
    } else{
        EmailBorder.style.border = "";
        Error.innerHTML = "";
        Error.style.color = "black";
        validEmail = true;
    }
    return validEmail;
}

function validation_ConfirmationEmail(){
    let Email = document.getElementById('email').value;
    let EmailBorder = document.getElementById('confirmemail');
    let ConfirmEmail = document.getElementById('confirmemail').value;
    let Error = document.getElementById('errorMsgConfirmEmail');
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let validConfirmEmail;
    if(!emailPattern.test(ConfirmEmail)){
        EmailBorder.style.border = "2px solid red";
        Error.innerHTML = "Please enter a valid email";
        Error.style.color = "red"
        validConfirmEmail = false; 
    } else {
        Error.innerHTML = "";
        Error.style.color = "black";
        EmailBorder.style.border = "";
        validConfirmEmail = true; 
        if (Email != ConfirmEmail){
            EmailBorder.style.border = "2px solid red";
            Error.innerHTML = "Your e-mail does not match!"
            Error.style.color = "red"
            validConfirmEmail = false; 
        } else{
            validConfirmEmail = true
        }
    }
    return validConfirmEmail;
}

function validation_Number(){
    let Number = document.getElementById('number').value;
    let NumberBorder = document.getElementById('number');
    let Error = document.getElementById('errorMsgNumber');
    let validNumber;
    let cleanedInput = Number.replace('+', '');
    if (cleanedInput.length < 11) {
        NumberBorder.style.border = "2px solid red";
        Error.innerHTML = "Please enter a valid number";
        Error.style.color = "red";
        validNumber = false;
    } else if (isNaN(cleanedInput)) { 
        NumberBorder.style.border = "2px solid red";
        Error.innerHTML = "Please enter a valid number (only numbers with no spaces)";
        Error.style.color = "red";
        validNumber = false;
    } else {
        NumberBorder.style.border = "";
        Error.innerHTML = "";
        Error.style.color = "black";
        validNumber = true;
    }

    return validNumber;
}

function validation_Age(){
    let Age = document.getElementById('age').value;
    let AgeBorder = document.getElementById('age');
    let Error = document.getElementById('errorMsgAge');
    let validAge;
    if (Age == ""){
        AgeBorder.style.border = "2px solid red";
        Error.innerHTML = "Please enter your age";
        Error.style.color = "red";
        validAge = false;
    } else {
        AgeBorder.style.border = "";
        Error.innerHTML = "";
        Error.style.color = "black";
        validAge = true;
    }
    return validAge;
}

function validation_Building(){
    let Blg = document.getElementById('blgno').value;
    let BlgBorder = document.getElementById('blgno');
    let Error = document.getElementById('errorMsgBlg');
    let validBlg;
    if (Blg == 0){
        BlgBorder.style.border = "2px solid red";
        Error.innerHTML = "Please enter your building number";
        Error.style.color = "red";
        validBlg = false;
    } else {
        BlgBorder.style.border = "";
        Error.innerHTML = "";
        Error.style.color = "black";
        validBlg = true;
    }
    return validBlg;
}

function validation_Street(){
    let Street = document.getElementById('street');
    let Error = document.getElementById('errorMsgStreet');
    let validStreet;
    if (Street.value == ""){
        Street.style.border = "2px solid red";
        Error.innerHTML = "Please enter your street";
        Error.style.color = "red";
        validStreet = false;
    } else {
        Street.style.border = "";
        Error.innerHTML = "";
        Error.style.color = "black";
        validStreet = true;
    }
    return validStreet;
}


// function validation_DOB(){
//     let DoB = document.getElementById('date');
//     let Error = document.getAnimations('errorMsgDoB');
//     let validDoB;
//     if (!DoB.value){
//         DoB.style.border = "2px solid red";
//         Error.innerHTML = "Please enter your date of birth";
//         Error.style.color = "red";
//         validDoB = false;
//     } else {
//         DoB.style.border = "";
//         Error.innerHTML = "";
//         Error.style.color = "black";
//         validDoB = true;
//     }
//     return validDoB;
// }