let userSeq = [] ;
let gameSeq = [] ;
let start = false ;
let level = 0 ;
let btns = ["yellow",  "red" , "purple" , "green"];
let h2 = document.querySelector("h2");
document.addEventListener("keypress", function(){
    if(start == false){
        console.log("game started");
        start = true ;
        levelUp() ;
    }
});
function levelUp(){
    userSeq = [] ;
    level++;
    h2.innerText = `level ${level}`;
    let radIdx = Math.floor(Math.random()*3 );
    let randColor = btns[radIdx];
    let randbtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor)
    gameFlash(randbtn) ;
}

function gameFlash(btn){
    btn.classList.add("flash")
    setTimeout(function() {
        btn.classList.remove("flash");
        
    }, 250);
    
}
function userFlash(btn){
    btn.classList.add("user")
    setTimeout(function() {
        btn.classList.remove("user");
        
    }, 250);
    
}
function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp , 1000);
        }    
    }
    else{
        h2.innerHTML = `GAME OVER ! Your score was <b>${level}</b> <br> Press any key to start`;
        let body = document.querySelector("body");
        body.style.backgroundColor = "red";
        setTimeout(function(){
            body.style.backgroundColor = "white";
        } , 150);
       
        reset();

    }
    

}
function btnPress (){
    let btn = this;
    userFlash(btn) ;
    userColor  = btn.getAttribute("id") ;
    userSeq.push(userColor)
    checkAns(userSeq.length-1);

}
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click" , btnPress)
}
function reset(){
    start = false ; 
    gameSeq = [];
    userSeq = [] ;
    level = 0 ;
}

