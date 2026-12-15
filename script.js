const quizCard = document.getElementById("quiz-card");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const endScreen = document.getElementById("end-screen");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
let socoreText = document.getElementById("score");
const currentQuestionNumText = document.getElementById("current-question")
const answersContainer = document.getElementById("answers-container");
const h1EndScreen= document.getElementById("h1-endscreen");
const finalScore = document.getElementById("final-score");
const progressBar = document.getElementById("progress-bar");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

// 5 questions inside the array questions👇
const questions =[

    {    question: "In which country will the 2026 FIFA World Cup final match be played?",
        answers: ["Canada", "Mexico", "United States", "France"],
        correct : "United States"
    },

    {
        question: "Which one of the following is grammatically correct?",
        answers: ["I have been living in America since 2005", "I readed book yesterday", "I am watched a movie today", "I will coded tomrrow"],
        correct: "I have been living in America since 2005",

    },
      {
        question: "Which planet is known as the Red Planet?",
        answers: ["Earth", "Mars", "Jupiter", "Saturn"],
        correct: "Mars"
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: ["Atlantic Ocean", "Indian Ocean", "Arctic     Ocean", "Pacific Ocean"],
        correct: "Pacific Ocean"
    },
    {
        question: "How many continents are there on Earth?",
        answers: ["5", "6", "7", "8"],
        correct: "7"
    }
    ]
let currentQuestionIndex = 0;
let score = 0;

// By clicking the button on the start screen tag we'll add .hide class which is already decleard on our css file

const startQuiz = ()=>{
    // Adding a hide class to make the start screen disappear
    startScreen.classList.add("hide");
    // remove the .hide class on the quizScreen because we don't need it to make it disapper here.
    quizScreen.classList.remove("hide")
    showQuestions();
}
startBtn.addEventListener("click", startQuiz);
const showQuestions = () =>{
    // saving an index of questions array into a variable for later use
    const currentQuestion = questions[currentQuestionIndex];

//  changing the inner value of the question text with the current question
    questionText.innerText = currentQuestion.question;
    // console.log(currentQuestion);

    // changing the value of currentQuestionNumText Dynamically
    currentQuestionNumText.innerText = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

// clear the previous button
        answersContainer.innerHTML = "";
//     // Loop through answers array and create button dynamically
    currentQuestion.answers.forEach((answer)=>{
        const button = document.createElement("button")

// Assigning the value answers array into each new created button.
        button.innerText = answer;

// // Adding class name in order to manipulate them in css
        button.classList.add("answer-btn");
// // after all we need to send the new created button to the parent container(answersContainer)
        answersContainer.appendChild(button);

// validator
    button.addEventListener("click", () =>{
        if(answer === currentQuestion.correct){
            button.style.backgroundColor ="#28A745";
            score+=1;
            socoreText.textContent = `score: ${score}`;

        }else{
            button.style.backgroundColor ="red"
            
        }
 const allBtn = answersContainer.querySelectorAll(".answer-btn")
    allBtn.forEach((btn) =>{
        btn.disabled = true;

if(btn.innerText ===currentQuestion.correct){
    btn.style.backgroundColor = "#28A745";
}

})
        
    })

// styiling a progress bar based on the pecent of acommplishment of the question
const progressPercentage = ((currentQuestionIndex +1) / questions.length)*100;
progressBar.style.width = `${progressPercentage}%`;
    })
    


if(currentQuestionIndex === questions.length - 1){
        nextBtn.textContent = "Finish 🏁";
        nextBtn.style.backgroundColor = "#32d157"; 
    } else {
        nextBtn.textContent = "Next";
        nextBtn.style.backgroundColor = ""; // Hands styling control completely back to your CSS file!
    }




}


// declaring end screen function
    const showEndScreen = ()=>{
    quizCard.classList.add("hide")
    endScreen.classList.remove("hide")
    finalScore.textContent = `You scored ${score} out of ${questions.length}`
}
// a function which changes the page by changing the the index of questions array
const nextButton =()=>{
    if (currentQuestionIndex < questions.length-1) {
        currentQuestionIndex++;
        showQuestions()
    } else{
        showEndScreen();
        socoreValidator();
    }

    // if(currentQuestionIndex >= questions.length-1){
    // nextBtn.textContent ="Finish🏁"
    // nextBtn.style.backgroundColor ="#32d157"
    // nextBtn.addEventListener("mouseout", ()=>{
    //     nextBtn.style.backgroundColor ="#32d157"
    // })
//     }else{
//     nextBtn.textContent = "Next";
//     nextBtn.style.backgroundColor =""
//     }
}

const handlePreviousBtn = ()=>{
    if(currentQuestionIndex >0){
        currentQuestionIndex--;
        showQuestions()
    }  else{
            currentQuestionIndex--;
            showQuestions()
            // nextBtn.textContent ="Next"
            // nextBtn.style.backgroundColor = "#6c757d";
            // nextBtn.addEventListener('mouseenter', () => {
            // nextBtn.style.backgroundColor = '#73a6ce';})

            // nextBtn.addEventListener('mouseout', () => {
            // nextBtn.style.backgroundColor = '';

            
        
    }



    
}
prevBtn.addEventListener("click", handlePreviousBtn);
nextBtn.addEventListener("click", nextButton);

const socoreValidator = ()=>{
    if (score <=2 ) {
        h1EndScreen.innerText="Nice try!!"
        restartBtn.textContent ="Try again"
        h1EndScreen.style.color ='red';
        h1EndScreen.style.fontWeight = 900;
    } else {
        h1EndScreen.innerHTML ="Congratulations🎉";
        h1EndScreen.style.color = "#32d157";
        restartBtn.textContent ="Play again"
    }
}
// If we wanna explore the question again we need to have a restart button that what this logic works!
restartBtn.addEventListener("click", ()=>{
    endScreen.classList.add("hide");
    quizCard.classList.remove("hide");
    nextBtn.textContent = "Next";
    nextBtn.style.backgroundColor =""
    // startScreen.classList.add("hide")
    currentQuestionIndex = 0;
    score =0;
    socoreText.textContent = `score: ${score}`;
    showQuestions()
})