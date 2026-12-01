

const form = document.getElementById("gameForm");
const questionHead = document.getElementById("questionHead");
const choice1 = document.getElementById("a1");
const choice2 = document.getElementById("a2");
const choice3 = document.getElementById("a3");
const choices = [choice1, choice2, choice3];
const scoreCard = document.getElementById("scoreCard");
const submitButton = document.getElementById("subButt");
const pic = document.getElementById("pic");
const playAgain = document.getElementById("playAgainButt");



document.addEventListener("DOMContentLoaded",() => {

     const questions = [
            {
               question: "Who was Sir Wilfred Grenfell?",
               answers: ["A man of medicine", "An infamous lumberjack", "An ice fisherman"],
               correctanswer: "A man of medicine",
               picture: "sirwilfredgrenfell.jpg"
            },
            {
               question: "Why did this American B-36 Peacemaker fly over Newfoundland before crashing?",
               answers: ["a highly-classified radar device test", "demonstrating Russia could fly over N.L. to reach the U.S. undetected", "Got lost due to weather"],
               correctanswer: "demonstrating Russia could fly over N.L. to reach the U.S. undetected",
               picture: "peacemaker.jpg"
            }
        ]


        //VVVVVV INIT VVVVV
        let unusedQuestions = questions;
        let score = 0;
        //init scorecard
        const totalQs = questions.length;
        scoreCard.innerText = "SCORE: " + score + " / " + totalQs;
        
         //initial question setup 
        let randomPick = Math.floor(Math.random() * questions.length)
        let pickedQuestion = questions[randomPick]
        pic.src = pickedQuestion.picture;
        questionHead.innerText = pickedQuestion.question;
        for (i = 0; i < choices.length; i++) {
            choices[i].value = pickedQuestion.answers[i];
            choices[i].nextElementSibling.innerText = pickedQuestion.answers[i];
        }
        //hide playagain
        playAgain.style.display = "none";


        // ^^^ INIT ^^^^^^

        function updateScore () {
            scoreCard.innerText = "SCORE: " + score + " / " + totalQs; 
        }


        function doNextQuestion() {
            submitButton.disabled = true; //prevent spamclicking to cheese score
            setTimeout(() => { //this lets you have time to read CORRECT or WRONG
                setNewAnswers();
            }, 2500)
        }

        function setNewAnswers () {

            submitButton.disabled = false;

            //get rid of the current question from the list then pick from what remains
            const usedQuestion = unusedQuestions.indexOf(pickedQuestion);
            unusedQuestions.splice(usedQuestion, 1);
            //pick new question
            randomPick = Math.floor(Math.random() * unusedQuestions.length);
            if (unusedQuestions.length > 0) {
                pickedQuestion = unusedQuestions[randomPick];

            //probably go to next page here 
            } else if (unusedQuestions.length === 0) {
                questionHead.innerText = "END OF GAME!";
                pic.src = "awesomeEnd.gif"
                pickedQuestion = null;

                //turn off form when done
                form.style.display = "none"; 
                form.querySelectorAll("input").forEach(input => {
                    input.disabled = true;
                })
                //put back on the play again button
                playAgain.style.display = "block";
                return; //stops from picking same remaining question over and over
            }


            //set question header and update img 
            questionHead.innerText = pickedQuestion.question;
            pic.src = pickedQuestion.picture;
            //update labels and answer values
            if (pickedQuestion) {
                for (i = 0; i < choices.length; i++) {
                    choices[i].value = pickedQuestion.answers[i];
                    choices[i].nextElementSibling.innerText = pickedQuestion.answers[i];
                }
            }
        }

        

    form.addEventListener("submit", (event) => { //i want event for preventdefault
        event.preventDefault();

        // this gets what radio button is picked vvvv
        const answer = document.querySelector(
            'input[name="questForm"]:checked'
        )

        if (answer.value === pickedQuestion.correctanswer) {
            questionHead.innerText = "CORRECT!"
            score += 1;
            updateScore();
            doNextQuestion();
        } else if (answer.value != pickedQuestion.correctanswer) {
            questionHead.innerText = "WRONG!";
            updateScore(); 
            doNextQuestion();
        }

    })

})