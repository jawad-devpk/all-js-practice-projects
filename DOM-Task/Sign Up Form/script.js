

function signupInfo(event) {

    event.preventDefault();

    let name = document.createElement("td");
    let email = document.createElement("td");
    let password = document.createElement("td");
    let country = document.createElement("td")

    let targetName = document.getElementById("name").value;
    let targeEmail = document.getElementById("email").value;
    let targetPassword = document.getElementById("pwd").value;
    let targetCountry = document.getElementById("country").value;
    let body = document.getElementById("tbody");

    if (targetName == "" || targeEmail == "" || targetPassword == "" || targetCountry == "") {
        alert("Please fill the form then submit");
        return;
    }



    name.textContent = targetName;
    email.textContent = targeEmail;
    password.textContent = targetPassword;
    country.textContent = targetCountry;

    let row = document.createElement("tr");

    row.appendChild(name)
    row.appendChild(email)
    row.appendChild(password)
    row.appendChild(country)

    body.appendChild(row)


    document.querySelector("form").reset();


    let containertb = document.getElementById("containerTable").style.display = "block";

}
