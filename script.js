

let userScore=0;
let comScore=0;

const choices= document.querySelectorAll(".choice");
const msg= document.querySelector("#msg");

const userScorePara=document.querySelector("#user-score");
const comScorePara=document.querySelector("#com-score");

const genCompChoice=() =>{
        const options=["rock","paper","scissors"];
        const randIdx=Math.floor(Math.random() * 3);
        return options[randIdx];
}

const drawGame=()=>{
    console.log("Game was draw ");
     msg.innerText="Game is draw! Play again";
    msg.style.backgroundColor="black";
};

const showWinner=(userWin, userChoice, comChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;

        console.log("You win!");
        msg.innerText=`You win!  Your ${userChoice} beats ${comChoice}` ;
        msg.style.backgroundColor="green";
    } else {
        comScore++;
        comScorePara.innerText = comScore;
        console.log("You lose!");
         msg.innerText=`You lose!${comChoice} beats  Your ${userChoice}`;
          msg.style.backgroundColor="red";
    }
}

const playGame = (userChoice) => {
    console.log("User choice = ",userChoice);
    //generate com choice-> modular
    const comChoice= genCompChoice();
    console.log("computer choice=",comChoice);
    if(userChoice == comChoice){
        drawGame();
        } else{
            let userWin= true;
            if(userChoice=== "rock"){
                userWin= comChoice === 'paper'? false: true;
                } else if(userChoice=== "paper"){
                    userWin= comChoice==="scissors"?false:true;
                }else{
                    userWin= comChoice==="rock"? false:true;
                }
                showWinner(userWin,userChoice, comChoice);
        }
    }




choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
            console.log("Choice was clicked",userChoice);
            playGame(userChoice);
    });
});