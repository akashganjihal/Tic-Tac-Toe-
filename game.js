let boxes= document.querySelectorAll(".box")
let resetButton= document.querySelector("#reset-button");
let newButton= document.querySelector("#new_btn");
let msg= document.querySelector("#msg");
let msg_container=document.querySelector(".msg_container");
let turnIndicator=document.querySelector("#turn-indicator");
document.getElementById("clickSound").play();


let turno=true
 const winpatterns =[
 [0,1,2],
 [0,3,6],
 [0,4,8],
 [3,4,5],
 [1,4,7],
 [2,5,8],
 [2,4,6],
 [6,7,8]
];
const resetGame=()=>{
    turno = true
    boxes.forEach((box) =>{
    box.disabled=false;
    box.innerText="";
    box.classList.remove("win");
    });
    msg_container.classList.add("hide");
};



boxes.forEach((box) => {
    box.addEventListener("click",() => {
        console.log("box was clicked");
       if(turno){
        box.innerText="O";
        turnIndicator.innerText="Player X's turn";
        turno=false;
       }else{
        box.innerText="X";
        turnIndicator.innerText="Player O's turn";
        turno=true;
       }
       box.disabled=true;
       checkWinner();

    });
});
disableBoxes= ()=>{
    for(let box of boxes)
    box.disabled=true 

}
const showWinner= (Winner,pattern)=>{
    msg.innerText=`!Congratulations,Winner is ${Winner.toUpperCase()}`;
    msg_container.classList.remove("hide");

    pattern.forEach(index => {
        boxes[index].classList.add("win");
    });

    disableBoxes();
            
};
const checkWinner = () =>{
    for(let pattern of winpatterns){
            let pos1Val=boxes[pattern[0]].innerText;
            let pos2Val=boxes[pattern[1]].innerText;
            let pos3Val=boxes[pattern[2]].innerText; 
                                                      
            if(pos1Val!=""&&pos2Val!=""&&pos3Val!=""){
                if(pos1Val==pos2Val&&pos2Val==pos3Val){
                    console.log("Winner");
                    console.log(pattern[0],pattern[1],pattern[2]);
                    console.log(pattern[0].innerText,pattern[1].innerText,pattern[2].innerText);
                    showWinner(pos1Val,pattern)
                    return;

                }

    }

}
}

resetButton.addEventListener("click",resetGame);
newButton.addEventListener("click",resetGame);

let moveCount = 0;

const checkDraw = () => {
    if (moveCount === 9) {
        msg.innerText = "oohhh! It's a Draw!";
        msg_container.classList.remove("hide");
        disableBoxes();
    }
};
