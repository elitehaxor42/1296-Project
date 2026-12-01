

const form = document.getElementById("gameForm");
const questionHead = document.getElementById("questionHead");
const choice1 = document.getElementById("a1");
const choice2 = document.getElementById("a2");
const choice3 = document.getElementById("a3");
const choices = [choice1, choice2, choice3];
const scoreCard = document.getElementById("scoreCard");
const submitButton = document.getElementById("subButt");

document.addEventListener("DOMContentLoaded",() => {

    let score = 0;
    
    function updateScore () {
        scoreCard.innerText = "SCORE: " + score;
    }

     const questions = [
            {
               question: "what up yo",
               answers: ["not much diddyblud", "dont pick me", "oh god"],
               correctanswer: "not much diddyblud"
            },
            {
               question: "are we chilling",
               answers: ["mayhaps B", "prob not", "pick me pick me pick"],
               correctanswer: "pick me pick me pick"
            }
        ]

        let unusedQuestions = questions;

        //initial question setup 
        let randomPick = Math.floor(Math.random() * questions.length)
        let pickedQuestion = questions[randomPick]
        questionHead.innerText = pickedQuestion.question;
        for (i = 0; i < choices.length; i++) {
            choices[i].value = pickedQuestion.answers[i];
            choices[i].nextElementSibling.innerText = pickedQuestion.answers[i];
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
                pickedQuestion = null;
                //turn off form when done 
                form.querySelectorAll("input").forEach(input => {
                    input.disabled = true;
                })
                return; //stops from picking same remaining question over and over
            }

            questionHead.innerText = pickedQuestion.question;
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
            score -= 1;
            updateScore();
            doNextQuestion();
        }

    })

})