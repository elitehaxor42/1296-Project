

const form = document.getElementById("gameForm");
const questionHead = document.getElementById("questionHead");

document.addEventListener("DOMContentLoaded",() => {

    form.addEventListener("submit", (event) => { //i want event for preventdefault
        event.preventDefault();

        const answer = document.querySelector(
            'input[name="questForm"]:checked'
        )

        if (answer.value === "placeholder1") {
            questionHead.innerText = "work";
        }

    })

})