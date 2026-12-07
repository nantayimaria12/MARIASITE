
const form = document.getElementById("applicationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let student = document.getElementById("student").value;
    let parent = document.getElementById("parent").value;

    if (student !== "" && parent !== "") {
        document.getElementById("message").textContent =
        "Thank you " + parent + "! Your application has been received for " + student + ".";
    } else {
        document.getElementById("message").textContent =
        "Please fill in all required fields.";
    }
});





  