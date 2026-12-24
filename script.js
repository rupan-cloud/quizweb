const questions = [
    {
        question : "What does HTML stand for?",
        options:[
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correctAnswer:0
    },
    {
        question: "Which language is used for styling web pages?",
        options:[
            "HTML",
            "CSS",
            "Java",
            "Python"
        ],
        correctAnswer:1
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        options:[
            "var",
            "let",
            "const",
            "static"
        ],
        correctAnswer:2
    },
    {
        question: "Which method selects an element by ID?",
        options:[
            "getElementById()",
            "queryAll()",
            "getClass()",
            "selectId()"
        ],
        correctAnswer:0
    },
    {
        question: "Which symbol is used for strict equality?",
        options:[
            "=",
            "==",
            "===",
            "!="
        ],
        correctAnswer:2
    }
];

let score=0;
let currentquestion;
let currentquestionindex=0;
let timeleft=15;

const optionelement = document.getElementById("options");
const questionelement = document.getElementById("question");
const scoreelement = document.getElementById("score");
const current = document.getElementById("current-question");
const timeelement = document.getElementById("time");
const resultelement = document.getElementById("result-section");
const quizelement = document.getElementById("quiz-section");
const restartbtn = document.getElementById("restart-btn");
const nextbtn = document.getElementById("next-btn");
const bar = document.getElementById("progress-bar");

function showquestion(index){
    starttimer();
    for(let i=0; i<4; i++){
        optionelement.children[i].disabled = false;
        optionelement.children[i].classList.remove("correct", "wrong");
    }
    nextbtn.disabled=true;
    currentquestionindex=index;
    currentquestion = questions[index];

    for(let i=0; i<4; i++){
        optionelement.children[i].innerHTML = questions[index].options[i];  
    }
    questionelement.innerText = questions[index].question;
    current.innerText = `${currentquestionindex+1}`;
    bar.style.width = `${((currentquestionindex+1)/questions.length)*100}%`;
    
}

restartbtn.addEventListener("click", ()=>{
    score=0;
    currentquestionindex=0;
    startquiz();
});

nextbtn.addEventListener("click", ()=>{
    currentquestionindex++;
    if(currentquestionindex == questions.length){
        document.getElementById("final-score").innerText = `Final score : ${score}`;
        resultelement.classList.remove("hidden");
        quizelement.classList.add("hidden");
        return;
    }
    showquestion(currentquestionindex);
});

let timer;

function disable(){
    for(let i=0; i<4; i++){
        optionelement.children[i].disabled = true;
    }
    nextbtn.disabled=false;
}

function starttimer(){
    clearInterval(timer);
    timeleft=15;
    timeelement.innerText = `${timeleft}`;
    timer = setInterval( ()=> {
        timeleft--;
        timeelement.innerText = `${timeleft}`;
        if(timeleft <= 0){
            clearInterval(timer);
            disable(currentquestionindex);
        }
    }, 1000);
}

function startquiz(){
    resultelement.classList.add("hidden");
    quizelement.classList.remove("hidden");
    showquestion(0);
}

for(let i = 0; i < 4; i++) {
    optionelement.children[i].addEventListener("click", () => {
        answer(i);
    });
}

function answer(index){
    clearInterval(timer);
    disable();
    if(index == currentquestion.correctAnswer){
        score++;
    }
    else{
        optionelement.children[index].classList.add("wrong");
    }
    optionelement.children[currentquestion.correctAnswer].classList.add("correct");
    scoreelement.innerText = `Score : ${score}`;
}

startquiz();
