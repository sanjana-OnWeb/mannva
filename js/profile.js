const nameInput = document.getElementById("name");

const locationInput = document.getElementById("location");





window.onload = function () {

    const savedProfile = JSON.parse(localStorage.getItem("profile"));





    if (savedProfile) {

        nameInput.value = savedProfile.name;

        locationInput.value = savedProfile.location;

    }

};





function saveProfile() {

    const profile = {

        name: nameInput.value,

        location: locationInput.value

    };





    localStorage.setItem(
        "profile",
        JSON.stringify(profile)
    );





    alert("Profile Saved ✅");

}





function deleteProfile() {

    localStorage.removeItem("profile");





    nameInput.value = "";

    locationInput.value = "";





    alert("Profile Deleted ❌");

}