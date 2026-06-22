
document.getElementById('sendBtn').addEventListener('click', function () {


    const nameField = document.getElementById('userName').value.trim();
    const emailField = document.getElementById('userEmail').value.trim();


    if (nameField === "" || emailField === "") {
        alert("Please fill missing fields!");
    } else {

        alert("Thank you for subscribing!");


        document.getElementById('userName').value = "";
        document.getElementById('userEmail').value = "";
    }
});