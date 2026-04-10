document.getElementById("profile-form").addEventListener("submit", function(e) {
    e.preventDefault();  // Prevent form submission

    // Getting the user input values
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var age = document.getElementById("age").value;
    var profilePicture = document.getElementById("profile-picture").files[0];

    // Validate that the user has entered all fields
    if (name === "" || email === "" || age === "" || !profilePicture) {
        alert("Please fill all fields and upload a profile picture.");
        return;
    }

    // Display the profile information
    document.getElementById("profile-name").innerText = "Name: " + name;
    document.getElementById("profile-email").innerText = "Email: " + email;
    document.getElementById("profile-age").innerText = "Age: " + age;

    // Display the profile picture
    var reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById("profile-img").src = e.target.result;
    };
    reader.readAsDataURL(profilePicture);

    // Show the profile display
    document.getElementById("profile-display").style.display = "block";
});