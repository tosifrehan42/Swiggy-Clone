const form = document.getElementById("signupForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const phone = document.getElementById("phone").value;
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if(phone === "" || name === "" || email === ""){
        alert("Please fill all fields");
        return;
    }

    window.location.href = "index.html";
});