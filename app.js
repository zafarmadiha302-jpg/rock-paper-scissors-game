let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorepara = document.querySelector("#user");
const compScorepara = document.querySelector("#comp");

const compuchoice = () =>{
    const  options = ["rock", "paper", "scissors"];
     const  randIdx = Math.floor(Math.random()*3);
     return options[randIdx]
}

const drawGame = () =>  {
    console.log("game is draw");
    msg.innerText = "game was draw!"
    msg.style.backgroundColor = "#081b31"
}

const showWinner = (userwin , userchoice,compuser) => {
    if(userwin) {
        userscore++;
        userScorepara.innerText = userscore;
        console.log("you win")
          msg.innerText = `you win you ${userchoice} beat ${compuser}`
          msg.style.backgroundColor = "green"
          

    }else {
         compscore++;
        compScorepara.innerText = compscore;

        console.log("you loss")
          msg.innerText =`you loss ${compuser} beat ${userchoice}`
          msg.style.backgroundColor = "red"
    }
}
const playgame = (userchoice) =>{
    console.log("user choice =",userchoice);
    const compuser = compuchoice();
    console.log("compu choice = ", compuser)

    if(userchoice === compuser){
      drawGame();

    }else {
        let userwin = true;
        if(userchoice === "rock" ){
            userwin = compuser === "paper"?false:true;
        }else if(userchoice === "paper"){
            userwin = compuser === "scissors"? false : true;
        }else{
            userwin = compuser === "rock "? false: true
        }
        showWinner(userwin , userchoice, compuser)
    }
}


choices.forEach((choice) => {
     choice.addEventListener("click", ()=>{
        const userchoice = choice.getAttribute("id")
        playgame(userchoice)

     })
})