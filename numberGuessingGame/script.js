let secretNumber;
let attempts;

const guessInput=document.getElementById("guessInput");

const message=document.getElementById("message");

const attemptsText=document.getElementById("attempts");

const lastGuess=document.getElementById("lastGuess");

function startGame(){

    secretNumber=Math.floor(Math.random()*100)+1;

    attempts=0;

    attemptsText.textContent=0;

    lastGuess.textContent="-";

    message.textContent="🎯 Start Guessing...";

    message.style.color="#facc15";

    guessInput.disabled=false;

    guessInput.value="";

    guessInput.focus();

}

startGame();

document.getElementById("guessBtn").onclick=checkGuess;

document.getElementById("newGameBtn").onclick=startGame;

guessInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        checkGuess();

    }

});

function checkGuess(){

    const guess=Number(guessInput.value);

    if(!guess){

        showMessage("⚠️ Enter a number","#ef4444");

        shake();

        return;

    }

    if(guess<1||guess>100){

        showMessage("⚠️ Guess between 1 and 100","#ef4444");

        shake();

        return;

    }

    attempts++;

    attemptsText.textContent=attempts;

    lastGuess.textContent=guess;

    if(guess===secretNumber){

        showMessage(`🎉 Correct! You guessed it in ${attempts} attempts.`,"#22c55e");

        guessInput.disabled=true;

        return;

    }

    if(guess<secretNumber){

        showMessage("📈 Too Low!","#38bdf8");

    }

    else{

        showMessage("📉 Too High!","#f97316");

    }

    guessInput.value="";

    guessInput.focus();

}

function showMessage(text,color){

    message.textContent=text;

    message.style.color=color;

}

function shake(){

    guessInput.animate([

        {transform:"translateX(-6px)"},

        {transform:"translateX(6px)"},

        {transform:"translateX(-6px)"},

        {transform:"translateX(6px)"},

        {transform:"translateX(0)"}

    ],{

        duration:250

    });

}