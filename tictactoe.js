let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#resetBtn");

let turnO = true;

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]

boxes.forEach( (box) => 
{
    box.addEventListener("click", () => {
        if(turnO){// player O
            box.innerHTML = "O";
            turnO = false;
        }
        else{// player X
            box.innerHTML = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
        
    });
});

const checkWinner = () =>
{
    for(let pattern of winPattern)
    {
       let val1 = boxes[pattern[0]].innerText;
       let val2 = boxes[pattern[1]].innerText;
       let val3 = boxes[pattern[2]].innerText;
    

    if(val1 != "" && val2 != "" && val3 != ""){

    if( val1 == val2 && val2 == val3)
    {
        console.log("winner");
        disableBoxes();
        
    }
    }
    }
   
};

const disableBoxes= () =>
{
    for(let box of boxes)
    {
        box.disabled = true;
    }
}

const resetGame=  ()=>{
    for(let box of boxes)
    {
        box.innerText ="";
        box.disabled = false;
        turnO = true;
    }
}

resetBtn.addEventListener('click',resetGame)