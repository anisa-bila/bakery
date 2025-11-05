function validation_Form(){
    let validName = validation_Name();
    let validEmail = validation_Email();
    let validComment = validation_Comment();
    let validForm = false;
    if (validName && validEmail && validComment){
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

function validation_Comment(){
    let textarea = document.getElementById('comment');
    let Comment = textarea.value.trim();
    let validComment;
    if (Comment == ""){
        textarea.placeholder = "Please enter your comment here"
        textarea.style.border = "2px solid red"
        validComment = false
    } else{
        textarea.placeholder = ""
        textarea.style.border = ""
        validComment = true
    }
    return validComment;
}

