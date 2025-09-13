const secret=Math.round(Math.random()*100);
const leter=document.getElementById("letter");
let lives=10;
function game() {
    const guess=document.getElementById("guessno").value;
    console.log(guess);
    lives--;
    if (lives>0) {
        if (secret==guess) {
            window.location.href="./winpage.html";
        }else if(secret > guess) {
            leter.innerText="Your answer is low and your remaining lives: "+lives;
        }else{
            leter.innerText="Your answer is high and your remaining lives: "+lives;
        }
    }else{
        window.location.href="./losepage.html";
    }
}