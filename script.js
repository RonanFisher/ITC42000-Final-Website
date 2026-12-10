// Three JavaScript features for the existing personal website
const themeButton = document.getElementById('theme-button');
const tipButton = document.getElementById('tip-button');
const tipResult = document.getElementById('tip-result');
const calculateButton = document.getElementById('calculate-button');
const weightResult = document.getElementById('weight-result');

// Feature 1: switch between light and dark colors
themeButton.addEventListener('click', function () {
    const isDark = document.body.classList.toggle('dark-mode');
    themeButton.textContent = isDark ? 'Turn Off Dark Mode' : 'Turn On Dark Mode';
    themeButton.setAttribute('aria-pressed', String(isDark));
});

// Feature 2: show a randomly selected fishing tip
const tips = [
    'Check the weather and wind before heading out to fish.',
    'Try fishing early in the morning or later in the evening.',
    'Choose your bait based on the fish you are trying to catch.',
    'Keep your fishing line and hooks in good condition.',
    'Follow local fishing regulations and size limits.'
];
tipButton.addEventListener('click', function () {
    const randomIndex = Math.floor(Math.random() * tips.length);
    tipResult.textContent = tips[randomIndex];
});

// Feature 3: add two nonnegative fish weights and validate input
calculateButton.addEventListener('click', function () {
    const firstText = document.getElementById('fish-one').value.trim();
    const secondText = document.getElementById('fish-two').value.trim();
    const first = Number(firstText);
    const second = Number(secondText);
    if (firstText === '' || secondText === '' || !Number.isFinite(first) || !Number.isFinite(second) || first < 0 || second < 0) {
        weightResult.textContent = 'Please enter two valid weights of zero or more.';
        return;
    }
    weightResult.textContent = 'Total catch weight: ' + Number((first + second).toFixed(2)) + ' pounds.';
});

// Fishing Fact Button
const fishingFactButton = document.querySelector("#fishingFactButton");
const fishingFactMessage = document.querySelector("#fishingFactMessage");

fishingFactButton.addEventListener("click", function () {
    fishingFactMessage.textContent =
        "Fun fact: Salmon swim up river from the great lakes to their birthplace every year without eating until they are deceased.";
});

// Course planner class array and DOM events 
class Course {
    constructor(name, credits) {
        this.name = name;
        this.credits = credits;
        this.completed = false;
    }

    toggleComplete() {
        this.completed = !this.completed;
    }
}

const courses = [
    new Course("ITC 42000 Web Development", 3),
    new Course("ITC 44000 Foundations of Cloud Computing", 3),
    new Course("ITC 35000 Databases", 3)
];

const courseForm = document.querySelector("#course-form");
const courseName = document.querySelector("#course-name");
const courseCredits = document.querySelector("#course-credits");
const courseError = document.querySelector("#course-error");
const courseSummary = document.querySelector("#course-summary");
const courseList = document.querySelector("#course-list");

function renderCourses() {
    courseList.replaceChildren();

    const completedCount = courses.filter(course => course.completed).length;
    courseSummary.textContent = `${completedCount} of ${courses.length} complete`;

    if (courses.length === 0) {
        courseList.textContent = "No courses added yet.";
        return;
    }

    courses.forEach((course, index) => {
        const card = document.createElement("article");
        card.className = "course-card";
        card.classList.toggle("course-complete", course.completed);

        const title = document.createElement("h3");
        title.textContent = course.name;

        const details = document.createElement("p");
        const status = course.completed ? "Complete" : "In Progress";
        details.textContent = `${course.credits} credit(s) · ${status}`;

        const statusButton = document.createElement("button");
        statusButton.type = "button";
        statusButton.textContent = course.completed
            ? "Mark In Progress"
            : "Mark Complete";
        statusButton.addEventListener("click", () => {
            course.toggleComplete();
            renderCourses();
            courseList.children[index].querySelector("button").focus();
        });

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => {
            courses.splice(index, 1);
            renderCourses();
            courseName.focus();
        });

        card.append(title, details, statusButton, removeButton);
        courseList.append(card);
    });
}

renderCourses();

courseForm.addEventListener("submit", event => {
    event.preventDefault();
    courseError.textContent = "";

    const name = courseName.value.trim();
    const credits = courseCredits.valueAsNumber;

    if (name === "") {
        courseError.textContent = "Enter a course name";
        courseName.focus();
        return;
    }

    if (!Number.isInteger(credits) || credits < 1) {
        courseError.textContent = "Enter a positive whole number for credit hours";
        courseCredits.focus();
        return;
    }

    courses.push(new Course(name, credits));
    courseForm.reset();
    renderCourses();
    courseName.focus();
});

// JavaScript loops, controls, and CSS lab: visitor form
const userForm = document.getElementById("userForm");
userForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let email = document.getElementById("email").value.trim();
    let errorMsg = document.getElementById("errorMsg");
    let formResult = document.getElementById("formResult");

    formResult.textContent = "";
    if (name === "" || age === "" || email === "") {
        errorMsg.textContent = "All fields are required.";
    } else if (isNaN(age) || Number(age) <= 0) {
        errorMsg.textContent = "Please enter a valid age (number > 0).";
    } else if (!email.includes("@")) {
        errorMsg.textContent = "Please enter a valid email.";
    } else {
        errorMsg.textContent = "";
        formResult.textContent = "Thank you for completing the visitor form, " + name + "!";
        alert("Form submitted successfully!");
    }

    // Loop through checkboxes and build an array of selected colors
    let colors = document.getElementsByName("color");
    let selectedColors = [];
    for (let i = 0; i < colors.length; i++) {
        if (colors[i].checked) {
            selectedColors.push(colors[i].value);
        }
    }
    console.log("Selected colors:", selectedColors);

    // Loop through radio buttons to find the selected subscription
    let subs = document.getElementsByName("sub");
    let subscription = "";
    for (let i = 0; i < subs.length; i++) {
        if (subs[i].checked) {
            subscription = subs[i].value;
        }
    }
    console.log("Subscription:", subscription);

    // Read the selected dropdown value
    let country = document.getElementById("country").value;
    console.log("Country:", country);
});

// Existing theme button handler above uses classList.toggle("dark-mode")

