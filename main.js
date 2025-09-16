import {factorial} from "./math.js";


function calc(event){
    event.preventDefault()
const input = document.getElementById("num1").value;
const calForm = document.getElementById("calForm");
const outPut = document.getElementById("outPut");

}
calForm.addEventListener("submit",factorial =>{
      const num = (parseInt.value);
      if(isNaN(num) || num< 0){
        outPut.innerText = "please enter a valid number";
        outPut.classList.add("error");
        return result;
      }else{
        const result = factorial(num);
        outPut.innerText = `${input}=${result}`
        outPut.classList.add("success")
      }
}); 