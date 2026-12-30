
// Smart Campus Assistant
// Islamia University of Bahawalpur

function showMessage() {
    alert("Welcome to Smart Campus Assistant!");
}

function showNotice() {
    alert("Welcome! Please check the university notice board for updates.");
}

function showContact() {
    alert("Contact: Islamia University of Bahawalpur\nStudent Support System");
}

function askAssistant() {
    let question = prompt("Ask your campus assistant:");

    if (question && question.trim() !== "") {
        alert("Thank you for your question!\n\nYour question: " + question +
        "\n\nOur student support team will assist you.");
    }
}

function showCourses() {
    alert("Course information will be available soon.");
}

function showTimetable() {
    alert("Class timetable will be available soon.");
}

function showLibrary() {
    alert("Library information will be available soon.");
}

console.log("Smart Campus Assistant Loaded Successfully!");
