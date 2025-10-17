let counterValue=1;
const pValue=document.getElementById("counter-value");
const errorMsg = document.querySelector(".red");


pValue.textContent=counterValue;
errorMsg.style.display="none"
function decrement(){
    if(counterValue>0){
        counterValue-=1;
        errorMsg.style.display="none"
    }else{
       errorMsg.style.display="inline"
    }
    pValue.textContent=counterValue;
}
function increment(){
    counterValue+=1;
    errorMsg.style.display="none";
    pValue.textContent=counterValue;
}
function reset(){
    counterValue=0;
     pValue.textContent=counterValue;
     errorMsg.style.display="none"
}