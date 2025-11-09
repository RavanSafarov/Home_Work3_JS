let email = document.querySelector('#emailID');
let password = document.querySelector('#passwordID');
let remember = document.querySelector('#rememberID');
let form = document.querySelector('#form');
window.onload = () => {
    const exist = document.cookie.match(/email/)
    if (exist) {
        alert("Hello user!");
        form.style.display = 'none';
    }
}
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const test = email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/i);
    if (test && password.value !== "" && remember.checked === true) {
        document.cookie = "email=" + email.value + "; max-age=" + 7*24*60*60;
        alert("Welcome " + email.value);
        form.style.display = 'none';
    }
    else if (test && password.value !== "")
    {
        alert("Welcome " + email.value);
        form.style.display = 'none';
    }
    else
    {
        alert("Please enter a valid email address");
    }
})

