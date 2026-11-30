

const form = document.getElementById("gameForm");
const questionHead = document.getElementById("questionHead");
const choice1 = document.getElementById("a1");
const choice2 = document.getElementById("a2");
const choice3 = document.getElementById("a3");
const choices = [choice1, choice2, choice3];
const scoreCard = document.getElementById("scoreCard");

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

        let randomPick = Math.floor(Math.random() * questions.length)

        const pickedQuestion = questions[randomPick]

        //now show question in header
        questionHead.innerText = pickedQuestion.question;
        //update labels and values of the buttons 
        for (i = 0; i < choices.length; i++) {
            choices[i].value = pickedQuestion.answers[i];
            choices[i].nextElementSibling.innerText = pickedQuestion.answers[i];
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
        } else if (answer.value != pickedQuestion.correctanswer) {
            questionHead.innerText = "WRONG!";
            score -= 1;
            updateScore()
        }

    })

})