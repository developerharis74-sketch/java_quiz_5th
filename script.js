// ==========================
// STATE MANAGEMENT
// ==========================

localStorage.clear();
const form = document.getElementById("student-form");
const startBtn = document.getElementById("startBtn");
const quizSection = document.getElementById("quiz-section");
const homeSection = document.getElementById("home-section");
const resultSection = document.getElementById("result-section");
const questionsContainer = document.getElementById("questions-container");
const resultContent = document.getElementById("result-content");
const timeDisplay = document.getElementById("time");

let timerInterval;
let duration = 15 * 60;
let currentStudent = null;

// ==========================
// QUESTIONS
// ==========================

const questions = [
{q:"Which method is entry point of Java?",options:["run()","main()","start()","init()"],answer:1},
{q:"Which keyword enables inheritance?",options:["this","super","extends","implements"],answer:2},
{q:"Encapsulation is achieved using?",options:["Inheritance","Private variables","Polymorphism","Interfaces"],answer:1},
{q:"Polymorphism means?",options:["Many forms","Many classes","One form","No form"],answer:0},
{q:"Thread class belongs to?",options:["java.io","java.lang","java.util","java.thread"],answer:1},
{q:"Which method starts thread?",options:["run()","start()","sleep()","init()"],answer:1},
{q:"Abstraction hides?",options:["Data","Implementation","Objects","Classes"],answer:1},
{q:"Which is primitive type?",options:["String","int","Integer","Array"],answer:1},
{q:"Which is not OOP pillar?",options:["Encapsulation","Abstraction","Compilation","Inheritance"],answer:2},
{q:"sleep() throws?",options:["IOException","InterruptedException","SQLException","Error"],answer:1},
{q:"Interface supports?",options:["Multiple inheritance","Single inheritance","No inheritance","Compilation"],answer:0},
{q:"super keyword refers to?",options:["Current class","Parent class","Thread","Object"],answer:1},
{q:"int size?",options:["2 bytes","4 bytes","8 bytes","Depends"],answer:1},
{q:"Synchronization prevents?",options:["Deadlock","Race condition","Compilation","Garbage"],answer:1},
{q:"Runnable is?",options:["Class","Interface","Method","Package"],answer:1},
{q:"Overriding supports?",options:["Compile-time poly","Run-time poly","Abstraction","Threading"],answer:1},
{q:"Constructor used to?",options:["Destroy object","Initialize object","Compile code","Sleep thread"],answer:1},
{q:"java.lang is?",options:["Optional","Auto-imported","Deprecated","Library file"],answer:1},
{q:"join() method?",options:["Pause thread","Wait thread finish","Stop thread","Delete thread"],answer:1},
{q:"final keyword prevents?",options:["Overloading","Inheritance","Compilation","Object creation"],answer:1}
];

// ==========================
// VALIDATION
// ==========================

const inputs = form.querySelectorAll("input");

inputs.forEach(input => {
    input.addEventListener("input", validateForm);
});

function validateForm() {
    let valid = true;

    inputs.forEach(input => {
        if (input.value.trim() === "") valid = false;
    });

    startBtn.disabled = !valid;
}

// ==========================
// ONE ATTEMPT LOGIC
// ==========================

function hasAttempted(roll) {
    return localStorage.getItem("quiz_attempt_" + roll);
}

function lockAttempt(roll, data) {
    localStorage.setItem("quiz_attempt_" + roll, JSON.stringify(data));
}

// ==========================
// QUIZ START
// ==========================

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const roll = rollNo.value.trim();

    if (hasAttempted(roll)) {
        alert("This Roll No has already attempted the quiz.");
        startBtn.disabled = true;
        return;
    }

    currentStudent = {
        roll: roll,
        name: studentName.value.trim(),
        semester: semester.value.trim()
    };

    homeSection.classList.add("hidden");
    quizSection.classList.remove("hidden");

    renderQuestions();
    startTimer();
});

// ==========================
// RENDER QUESTIONS
// ==========================

function renderQuestions() {
    questionsContainer.innerHTML = "";

    questions.forEach((q,index)=>{
        const card = document.createElement("div");
        card.classList.add("question-card");

        card.innerHTML = `
            <h3>${index+1}. ${q.q}</h3>
            ${q.options.map((opt,i)=>`
                <div class="option">
                    <input type="radio" name="q${index}" value="${i}">
                    ${opt}
                </div>
            `).join("")}
        `;

        questionsContainer.appendChild(card);
    });
}

// ==========================
// TIMER
// ==========================

function startTimer() {
    timerInterval = setInterval(()=>{
        let minutes = Math.floor(duration/60);
        let seconds = duration%60;

        timeDisplay.textContent = 
        `${minutes}:${seconds<10?'0':''}${seconds}`;

        duration--;

        if(duration < 0) {
            clearInterval(timerInterval);
            submitQuiz(true);
        }
    },1000);
}

// ==========================
// SUBMIT
// ==========================

document.getElementById("submitBtn")
.addEventListener("click", ()=> submitQuiz(false));

function submitQuiz(auto=false) {

    clearInterval(timerInterval);

    let score = 0;

    questions.forEach((q,index)=>{
        const selected = document.querySelector(
            `input[name="q${index}"]:checked`
        );

        if(selected && parseInt(selected.value) === q.answer)
            score++;
    });

    const resultData = {
        ...currentStudent,
        score: score,
        total: questions.length
    };

    lockAttempt(currentStudent.roll, resultData);

    quizSection.classList.add("hidden");
    resultSection.classList.remove("hidden");

    resultContent.innerHTML = `
        <p><strong>Name:</strong> ${resultData.name}</p>
        <p><strong>Roll No:</strong> ${resultData.roll}</p>
        <p><strong>Semester:</strong> ${resultData.semester}</p>
        <p><strong>Marks:</strong> ${resultData.score} / ${resultData.total}</p>
        <p>${auto ? "Auto Submitted (Time Expired)" : "Submitted Successfully"}</p>
    `;
}
