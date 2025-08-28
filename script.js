const countDownElement = document.getElementById("countDown");
const resetValueElement = document.querySelector(".resetValue");
let startcount =0;
let intervalId = null;

const startTimer = ()=>{
    if(intervalId)
        return;
    intervalId = setInterval( ()=> {
    countDownElement.innerText= startcount++;
    }, 1000);
};
const stopTimer = ()=>{
    clearInterval(intervalId);
    intervalId = null;
};
const resetTimer = () =>{
    stopTimer();
    clearTime();
    startcount=0;
    countDownElement.innerText = startcount;
}
const getTime = () =>{
    const newPTag = document.createElement('p');
    newPTag.innerHTML= `The Stop Time is ${startcount-1}`;
    // resetValueElement.append(newPTag);
    resetValueElement.prepend(newPTag);
}
const clearTime = ()=>{
    resetValueElement.innerHTML = ``;
}


document.querySelector(".start_btn").addEventListener("click",startTimer);
document.querySelector(".stop_btn").addEventListener("click",stopTimer);
document.querySelector(".reset_btn").addEventListener("click",resetTimer);
document.querySelector(".time_btn").addEventListener("click",getTime);
document.querySelector(".clear_btn").addEventListener("click",clearTime);