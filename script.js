const moves = ["rock", "paper", "scissors"]

function getComputerChoice(){

   return moves[Math.floor( Math.random() * moves.length )];
    
}

function getHumanChoice(){
    let movesList = "";
    for(let i = 0; i<moves.length; i++){
        movesList += moves[i];
        if(i < moves.length - 1)
            movesList += ", ";
    }
    let message = `Enter your move(${movesList})`;
    while(true){
        let input = prompt(message, moves[0]);

        if(input === null)
            return null;
        
        for(let i=0; i< moves.length; i++)
            if(input.toLowerCase() === moves[i])
                return moves[i];
        
            message = `Wrong move. Choose from list(${movesList})`;
       
    }
}

function playRound(humanChoice, computerChoice){
    if(humanChoice !== computerChoice){
        //if human wins
        if(
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")

          ){    
            console.log("Human won the round");
            return "human";
        } 
        else{
            console.log("Computer won the round")
            return "computer";
        }
    }else{
            console.log("This round is a tie");
            return "none"
        } 
}

function playGame() {
    let humanChoice, computerChoice;
    let humanScore = 0, computerScore = 0;
    for(let i=1;i<=5; i++){
        computerChoice = getComputerChoice();
        humanChoice = getHumanChoice();
        if(humanChoice !== null){
            console.log(`Round ${i}`);
            console.log(`Computer move :${computerChoice}`); 
            console.log(`Human move :${humanChoice} `);
            
            let winner = playRound(humanChoice, computerChoice);
            if(winner === "human")
                humanScore++;
            else if(winner === "computer")
                computerScore++;
            console.log(`Human Score: ${humanScore} \n Computer Score: ${computerScore}`);
        }else
            break;
        }
    if(humanChoice === null)
        console.log("Game Cancelled");
    else{
        if(humanScore > computerScore)
            console.log("You Won");
        else if(computerScore > humanScore)
            console.log("Computer Won")
        else
            console.log("It's a tie")
    }

}

playGame();

