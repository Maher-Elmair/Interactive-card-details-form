let form = document.getElementById("form");
let tYou = document.getElementById("thank_you");

let cName = document.getElementById("cardholder_name");
let cNumber = document.getElementById("card_number");
let expMM = document.getElementById("exp_date_mm");
let expYY = document.getElementById("exp_date_yy");
let expDate = document.getElementById("exp_date");
let cvc = document.getElementById("cvc_number");
let btnOne = document.getElementById("btn_one");
let btnTwo = document.getElementById("btn_two");

let nameOn = document.getElementById("name_on");
let numberOn = document.getElementById("number_on");
let cvcOn = document.getElementById("cvc_on");
let mmOn = document.getElementById("mm_on");
let yyOn = document.getElementById("yy_on");


form.addEventListener('submit', e => {
    e.preventDefault();
    const carName = cName.value.trim();
    const cardNumber = cNumber.value.trim();
    const MM = expMM.value.trim();
    const YY = expYY.value.trim();
    const cvcNumber = cvc.value.trim();
    // Javascript reGex for name Validation.
    var regName = /^[a-zA-Z ]{2,30}$/;
    // Javascript reGex for credit card mask Validation.
    var regCreditCard = /((\d{4}[-|" "|\.])|(\d{4})){3}\d{4}/g;

    if (carName === "") {
        error(cName, "Name Cannot be empty")
    } else if (!carName.match(regName)) {
        error(cName, "please provide a valid Name")
    } else {
        success(cName);
        nameOn.innerHTML = carName;
    }
    if (cardNumber === "") {
        error(cNumber, "Card Number Cannot be empty")
    } else if (!cardNumber.match(regCreditCard) || cardNumber.length > 18) {
        error(cNumber, "please provide a valid Card Number")
    } else {
        success(cNumber);
        numberOn.innerHTML = cardNumber;
    }
    if (MM === "") {
        error(expMM, "Can`t be blank")
    } else if (MM.length < 1 || MM.length > 2) {
        error(expMM, "Wrong input")
    } else {
        success(expMM);
        mmOn.innerHTML = MM;
    }
    if (YY === "") {
        error(expYY, "Can`t be blank")
    } else if (YY.length < 1 || YY.length > 2) {
        error(expYY, "Wrong input")
    } else {
        success(expYY);
        yyOn.innerHTML = YY;
    }
    if (cvcNumber === "") {
        error(cvc, "CVC Number Cannot be empty")
    } else if (cvcNumber.length < 3 || cvcNumber.length > 6) {
        error(cvc, "please provide a valid CVC Number")
    } else {
        success(cvc);
        cvcOn.innerHTML = cvcNumber;
    }
    //  Form Button
    if (document.getElementsByClassName('error').length <= 0) {
        console.log("Done")
        tYou.style.display = "flex";
        form.style.display = "none";
    }
})

function error(req, message) {
    const formControl = req.parentElement;
    const span = formControl.querySelector("span");
    span.innerText = message || "Error";
    req.className = "error"
    span.className = "error-text";
}

function success(req, message) {
    const formControl = req.parentElement;
    const span = formControl.querySelector("span");
    span.innerText = message || "Done";
    req.className = "success"
    span.className = "success-text";
}

//  THANK YOU Button
btnTwo.onclick = function () {
    tYou.style.display = "none";
    form.style.display = "flex";
};


