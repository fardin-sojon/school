// 1. Show Current Date & Time using JavaScript
function showDateTime() {
    var dt = new Date();
    document.getElementById("currentDateTime").innerHTML = dt.toLocaleString();
}
setInterval(showDateTime, 1000);

// 2. JavaScript Login Confirmation Popup Window
function handleLogin() {
    var isConfirmed = confirm("Are you sure you want to log in?");
    if (isConfirmed) {
        alert("Login Confirmed Successfully!");
    }
}

// 3. Image Zoom Function
function zoomImage(img) {
    alert("Image Detail Zoom: " + img.alt);
}
