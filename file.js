let range=document.getElementById("range");
let val=document.getElementById("slider");
let input=document.getElementById("input");
let upper=document.getElementById("upper");
let lower=document.getElementById("lower");
let num=document.getElementById("number");
let symbol=document.getElementById("symbol");
let button=document.getElementById("button")
let logo=document.getElementById("logo")
val.innerText=range.value;
// now add the input event and control range
range.addEventListener("input",()=>{
    val.innerText=range.value
})

//make button functionality
button.addEventListener("click",()=>{
    input.value=data();
});
// now make a condition 
let big="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let small="abcdefghijklmnopqrstuvwxyz"
let sy="@!#$%^&*()?|}{][<,.>/?"
let n="0123456789"
function data(){

    let string="";
    let store="";
    store+= upper.checked?big:"";
     store+= lower.checked?small:"";
      store+= num.checked?n:"";
       store+= symbol.checked?sy:"";
    if(store==""||store.length==0){
        return string;
    }
    let i=1;
    while(i<=range.value){
         string+=store.charAt(Math.floor(Math.random()*store.length));
        i++;
    }
    return string;
   
}
logo.addEventListener("click",()=>{
    if(input.value!==""||input.length>=1){
        navigator.clipboard.writeText(input.value)
        logo.title="Copied!"
    }

})