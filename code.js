

const form = document.getElementById("gameForm");
const questionHead = document.getElementById("questionHead");
const choice1 = document.getElementById("a1");
const choice2 = document.getElementById("a2");
const choice3 = document.getElementById("a3");
const choices = [choice1, choice2, choice3];
const scoreCard = document.getElementById("scoreCard");

document.addEventListener("DOMContentLoaded",() => {

    let score = 0;

     const questions = [
            {
               question: "what up yo",
               answers: ["not much diddyblud", "dont pick me", "oh god"],
               correctanswer: "not much diddyblud"
            }
        ]

        const pickedQuestion = questions[0]
        //now show question in header
        questionHead.innerText = pickedQuestion.question;

        for (i = 0; i < choices.length; i++) {
            choices[i].value = pickedQuestion.answers[i];
            choices[i].nextElementSibling.innerText = pickedQuestion.answers[i];
        }


    form.addEventListener("submit", (event) => { //i want event for preventdefault
        event.preventDefault();

        const answer = document.querySelector(
            'input[name="questForm"]:checked'
        )

        if (answer.value === pickedQuestion.correctanswer) {
            questionHead.innerText = "CORRECT!"
            score += 1;
            scoreCard.innerText = "SCORE: " + score;
        }

    })

})