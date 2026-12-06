let boxes= document.querySelectorAll(".box");
let reset=document.querySelectorAll(".reset");
let newgame=document.querySelector(".new-game");
let header =document.querySelector(".header");
let winner=document.querySelector("p");
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

let turn0 = true;//playerx playery;
const winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,8],
    [6,7,8],
];
const resetgame=()=>{
     turn0=true;
     enableBoxes();
     winner.classList.add("hode");
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turn0){
            box.innerText="o";
            turn0=false;
        }
        else{//player X
            box.innerText="x";
            turn0=true;
        }
        box.disabled=true;
        checkWinner();
       
    }) ; 
});
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const showWinner=(winner)=>{
    winner.innerText=`congratulation , you are winner $(winner)`;
    header.classList.remove("hide");
    disableBoxes();
};

const checkWinner=() =>{
    for(let pattern of winPattern){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        if(pos1val!="" && pos2val!="" && pos3val!="" ){
           if(pos1val===pos2val && pos2val===pos3val){
           //alert(`Player ${pos1val} won the game`);
            showWinner(pos1val);
        }
    }
}
};
newgame.addEventListener("click",resetgame);
reset.addEventListener("click",resetgame)


