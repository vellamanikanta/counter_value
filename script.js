let counterElement=document.getElementById('counterValue');

function onIncrement(){
    let previousCounter=counterElement.textContent;
    let updatedCounterValue =parseInt(previousCounter)+1;
    counterElement.textContent=updatedCounterValue;
    if(updatedCounterValue>=1){
        counterElement.style.color="green";
    }else if(updatedCounterValue<0){
        counterElement.style.color="red";
    }else{
        counterElement.style.color="black";
    }
}
    
function onDecrement(){
    let previousCounter=counterElement.textContent;
    let updatedCounterValue =parseInt(previousCounter)-1;
    counterElement.textContent=updatedCounterValue;
    if(updatedCounterValue>=1){
        counterElement.style.color="green";
    }else if(updatedCounterValue<0){
        counterElement.style.color="red";
    }else{
        counterElement.style.color="black";
    }
}
    


function onReset(){
    counterElement.textContent='0';
    counterElement.style.color="black"
}




