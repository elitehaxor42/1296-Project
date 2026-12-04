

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

const customQuestion = document.getElementById("customQuestion"); //this is the custom form
const customQEntry = document.getElementById("customQEntry");
const possibleAnswer1 = document.getElementById("pAnswer1");
const possibleAnswer2 = document.getElementById("pAnswer2");
const possibleAnswer3 = document.getElementById("pAnswer3");
const customRealAnswer = document.getElementById("realAnswer");
const customSubButton = document.getElementById("cusSubmit");
const custQHead = document.getElementById("enterCusQHead");




document.addEventListener("DOMContentLoaded",() => {

     const questions = [
            {
               question: "Who was Sir Wilfred Grenfell?",
               answers: ["A man of medicine", "An infamous lumberjack", "An ice fisherman"],
               correctanswer: "A man of medicine",
               picture: "pictures/sirwilfredgrenfell.jpg"
            },
            {
               question: "Why did this American B-36 Peacemaker fly over Newfoundland before crashing?",
               answers: ["a highly-classified radar device test", "demonstrating Russia could fly over N.L. to reach the U.S. undetected", "Got lost due to weather"],
               correctanswer: "demonstrating Russia could fly over N.L. to reach the U.S. undetected",
               picture: "pictures/peacemaker.jpg"
            },
            {
                question: "Who discovered Newfoundland (for the Europeans)?",
                answers: ["John Cabot", "Christopher Columbus", "Donald Dunphy"],
                correctanswer: "John Cabot",
                picture: "pictures/cabottower.jpg"
            },
            {
                question: "During World War 2, German U-boats sunk shipping vessels docked at which N.L. island?",
                answers: ["Bell Island", "Random Island", "Fogo Island"],
                correctanswer: "Bell Island",
                picture: "pictures/uboat.jpg"
            },
            {
                question: "Which Newfoundland tradition involves guessing the identities of masked people?",
                answers: ["Jimmying", "Mummering", "Waltzing"],
                correctanswer: "Mummering",
                picture: "pictures/mummering.jpg"
            },
            {
                question: "What was the primary industry of Newfoundland prior to the 1990s?",
                answers: ["Gold mining", "Oil drilling", "Fishing"],
                correctanswer: "Fishing",
                picture: "pictures/oldStJohns.jpg",
            },
            {
                question: "Why did a vast amount of St. John's burn down in 1892?",
                answers: ["Lightning strike", "Housefire", "Dropped tobacco pipe"],
                correctanswer: "Dropped tobacco pipe",
                picture: "pictures/oldstjohns.jpg"
            },
            {
                question: "How did the government attempt to quell the 1932 riot at the Colonial Building?",
                answers: ["Police violence", "playing 'an Ode to Newfoundland'", "Offering payment to return home"],
                correctanswer: "playing 'an Ode to Newfoundland'",
                picture: "pictures/colonialbuilding.jpg"
            },
            {
                question: "Where does the government of Newfoundland hold office?",
                answers: ["Colonial Building", "Confederation Building", "M.U.N."],
                correctanswer: "Confederation Building",
                picture: "pictures/govPic.jpg"
            },
            {
                question: "Where do Newfoundlanders originate from historically?",
                answers: ["Ireland", "France", "Norway"],
                correctanswer: "Ireland",
                picture: "pictures/oldNLers.jpg"
            },
            {
                question: "In what year did Newfoundland join Canada?",
                answers: ["1914", "1892", "1949"],
                correctanswer: "1949",
                picture: "pictures/tricolor.jpg"
            },
            {
                question: "What type of fish throws itself on the rocks of the beaches of Newfoundland?",
                answers: ["Capelin", "Cod", "Salmon"],
                correctanswer: "Capelin",
                picture: "pictures/capelin.jpg"
            },
            {
                question: "What is the name of a very popular traditional song in Newfoundland?",
                answers: ["Rocks of Cape Spear", "Brenda", "Grey Foggy Day"],
                correctanswer: "Grey Foggy Day",
                picture: "pictures/dunphy.jpg"
            },
            {
                question: "Newfoundland is known in Canada as...?",
                answers: ["The fishery", "The rock", "The eastern spear"],
                correctanswer: "The rock",
                picture: "pictures/shore.jpg"
            },
            {
                question: "Traditionally, to be initiated as a 'Newfoundlander', one must...?",
                answers: ["Jump into Water Street harbor", "Eat a teaspoon of seasalt", "Kiss a codfish"],
                correctanswer: "Kiss a codfish",
                picture:"pictures/screech.jpg"
            }

        ]


        //VVVVVV INIT VVVVV
        //get the custom question before setting up the quiz (fixes score problem)
        let item = localStorage.getItem("customQuestions");

        //make array of the custom questions then put them in the questions list (so can have multiple custom questions)
        let customQuestions = [];
        if (item) {
            customQuestions = JSON.parse(item);
        } else {
            item = localStorage.getItem("customQuestion");
            if (item) {
                customQuestions.push(JSON.parse(item));
            }
        }
        for (const cusQ of customQuestions) {
            questions.push(cusQ);
        }

        //make list of questions not yet used 
        const unusedQuestions = questions;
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

        // hide custom question entry til end
        customQuestion.style.display = "none";
        
        //put back on customQ submit button 
        customSubButton.disabled = false;

        //the instructions actually say to display the score at the end so im hiding the scorecard at init
        scoreCard.style.display = 'none';



        // ^^^ INIT ^^^^^^
        
        function customQSubmit () {
            let cusQ = {
                question: customQEntry.value,
                answers: [possibleAnswer1.value, possibleAnswer2.value, possibleAnswer3.value],
                correctanswer: customRealAnswer.value,
                picture: "pictures/guestquest.jpg"
            }
            customQuestions.push(cusQ);
            localStorage.setItem("customQuestions", JSON.stringify(customQuestions));
        }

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
            //redundant i think now(?)
            submitButton.disabled = false;

            //get rid of the current question from the list then pick from what remains
            const usedQuestion = unusedQuestions.indexOf(pickedQuestion);
            unusedQuestions.splice(usedQuestion, 1);
            //pick new question
            randomPick = Math.floor(Math.random() * unusedQuestions.length);
            if (unusedQuestions.length > 0) {
                pickedQuestion = unusedQuestions[randomPick];

            // VVVVV END OF GAME VVVVV
            } else if (unusedQuestions.length === 0) {
                questionHead.innerText = "END OF GAME!";
                pic.src = "pictures/awesomeEnd.gif"
                pickedQuestion = null;

                //turn off form when done
                form.style.display = "none"; 
                form.querySelectorAll("input").forEach(input => {
                    input.disabled = true;
                })
                //put back on the play again button and display score
                playAgain.style.display = "block";
                scoreCard.style.display = "block";
                //turn on custom question entry
                customQuestion.style.display = "block";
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
            questionHead.innerText = "CORRECT! +1 SCORE"
            score += 1;
            updateScore();
            doNextQuestion();
        } else if (answer.value != pickedQuestion.correctanswer) {
            questionHead.innerText = "WRONG!";
            updateScore(); 
            doNextQuestion();
        }
    })

    customSubButton.addEventListener("click", () => {
        //the below conditional has to be added because for some reason this eventlistener overrides the required tag?
        if (customQEntry.value != "" && possibleAnswer1.value != "" && possibleAnswer2.value != "" && possibleAnswer3.value != "" && customRealAnswer.value != "") {
            custQHead.innerText = "Submitted!";
            setTimeout(() => {
                custQHead.innerText = "Enter your own question!";
            }, 2500)

            //save for replay
            customQSubmit();
            // clear form for next input
            customQEntry.value = "";
            possibleAnswer1.value = "";
            possibleAnswer2.value = "";
            possibleAnswer3.value = "";
            customRealAnswer.value = "";
        } 
    })

    playAgain.addEventListener("click", () => {
        location.reload();       
    })

})