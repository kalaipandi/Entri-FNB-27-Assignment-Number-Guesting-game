var msg1=document.querySelector("#msg1");
var msg2=document.querySelector("#msg2");
var msg3=document.querySelector("#msg3");

//lucky number

var result=Number(Math.floor(Math.random()*10));
console.log(result)
let no_of_guess = 0;

var guesses_num = [];

var max_attempts = 3;

function play()
{
    var user_guess=Number(document.querySelector('#guess').value);
        let diff = Math.abs(user_guess - result);
    // console.log(typeof(user_guess))

    if(user_guess < 1 || user_guess > 10)
        //  if(user_gues > 1 && user_gues < 10)
    {
        alert("Enter number between 1 to 10");
    }
    else if( no_of_guess >=  max_attempts)
    {
         msg1.textContent = "Game Over ❌ Try New Game";
    //         setTimeout(function() {
    //          location.reload();
    // }, 2000);  we are given  time 

    //  document.querySelector('#guess').disabled = false;
    }
    else{
        //push element in the array
        guesses_num.push(user_guess);
        no_of_guess = no_of_guess+1;   
        
    if( user_guess > result)
    {
               if(diff === 1) {
            msg1.textContent = "High but very close!";
        } else {
            msg1.textContent = "High";
        }
            // {
            //         msg1.textContent="your guess is low";
                    msg2.textContent="Number of Guesses:" +no_of_guess;
                    msg3.textContent="Guesses Numbers are:"+guesses_num;
        }
        else if( user_guess < result)
        {
              if(diff === 1) {
            msg1.textContent = "Low but very close!";
        } else {
            msg1.textContent = "Low";
        }
                
                // msg1.textContent="your guess is high";
                msg2.textContent="Number of Guesses:"+no_of_guess;
                msg3.textContent="Guesses Numbers are:"+guesses_num;
        }
        else if(user_guess === result)
        {
            
            msg1.textContent="your are the Winner";
            msg2.textContent="The Lucky Number is :"+result;
            msg3.textContent="You Guessed:"+ no_of_guess+" guesses";
        }
    }
}
