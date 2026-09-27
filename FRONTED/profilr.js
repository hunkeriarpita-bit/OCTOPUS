function saveProfile() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const college = document.getElementById("college").value;
    const skills = document.getElementById("skills").value;

    if(name === "" || email === "" || college === "" || skills === ""){
        alert("Please fill all fields!");
        return;
    }

    // Save data in browser
    localStorage.setItem("name", name);
    localStorage.setItem("email", email);
    localStorage.setItem("college", college);
    localStorage.setItem("skills", skills);

    alert("Profile Saved Successfully!");

    // Dashboard pe redirect
    window.location.href = "dashboard.html";
}

// Load saved data
window.onload = function(){

    if(localStorage.getItem("name")){
        document.getElementById("name").value = localStorage.getItem("name");
        document.getElementById("email").value = localStorage.getItem("email");
        document.getElementById("college").value = localStorage.getItem("college");
        document.getElementById("skills").value = localStorage.getItem("skills");
    }

}