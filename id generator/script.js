
const form = document.getElementById("idForm");

const photoInput = document.getElementById("photo");

let uploadedPhoto = null;


// Upload and preview photo
photoInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {
        uploadedPhoto = null;
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {

        uploadedPhoto = event.target.result;

        document.getElementById("cardPhoto").src =
            uploadedPhoto;

    };

    reader.readAsDataURL(file);

});


// Generate ID Card
form.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get information from form
    const name = document.getElementById("name").value;
    const college = document.getElementById("college").value;
    const studentId = document.getElementById("studentId").value;
    const course = document.getElementById("course").value;
    const department = document.getElementById("department").value;
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;

    // Display information on ID card
    document.getElementById("cardName").innerText = name;

    document.getElementById("cardCollege").innerText = college;

    document.getElementById("cardId").innerText = studentId;

    document.getElementById("cardCourse").innerText = course;

    document.getElementById("cardDepartment").innerText = department;

    document.getElementById("cardDob").innerText =
        dob ? new Date(dob + "T00:00:00").toLocaleDateString("en-GB") : "-";

    document.getElementById("cardGender").innerText =
        gender || "-";

    document.getElementById("cardPhone").innerText =
        phone || "-";

    document.getElementById("cardEmail").innerText =
        email || "-";

});


// Download ID Card
function downloadCard() {

    const card = document.getElementById("idCard");

    if (typeof html2canvas === "undefined") {
        alert("Download library could not load. Check your internet connection.");
        return;
    }

    html2canvas(card, {
        scale: 3,
        useCORS: true,
        backgroundColor: "#ffffff"
    }).then(function (canvas) {

        const link = document.createElement("a");

        link.download = "Student-ID-Card.png";

        link.href = canvas.toDataURL("image/png");

        link.click();

    }).catch(function () {

        alert("Unable to download the card. Please try again.");

    });

}
