const form = document.getElementById("signupForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let username = document.getElementById("username");
    let email = document.getElementById("email");
    let password = document.getElementById("password");
    let terms = document.getElementById("terms");

    let isValid = true;

    document.getElementById("usernameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("termsError").textContent = "";

    username.style.border = "";
    email.style.border = "";
    password.style.border = "";

    if(username.value.trim() === ""){
        document.getElementById("usernameError").textContent =
        "Username is required";
        username.style.border = "2px solid red";
        isValid = false;
    }

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value)){
        document.getElementById("emailError").textContent =
        "Enter a valid email";
        email.style.border = "2px solid red";
        isValid = false;
    }

    if(password.value.length < 8){
        document.getElementById("passwordError").textContent =
        "Password must be at least 8 characters";
        password.style.border = "2px solid red";
        isValid = false;
    }

    if(!terms.checked){
        document.getElementById("termsError").textContent =
        "You must accept the terms";
        isValid = false;
    }

    if(isValid){
        alert("Signup Successful!");
    }

});