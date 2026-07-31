function showToast(message){

const toast=document.getElementById("toast");

toast.innerHTML=message;

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},3000);

}
let history = [];
let totalOperations = 0;

function addHistory(mode, input, output) {

    const now = new Date();

    const time = now.toLocaleTimeString();

    history.unshift(`
        <div class="history-card">

            <div class="history-header">
                <span class="history-mode">${mode.toUpperCase()}</span>
                <span class="history-time">${time}</span>
            </div>

            <div class="history-body">
                <b>Input:</b><br>
                ${input}
                <br><br>

                <b>Output:</b><br>
                ${output}
            </div>

        </div>
    `);

    if(history.length > 5){
        history.pop();
    }

    document.getElementById("history").innerHTML = history.join("");

}

async function processCipher(mode) {

    const text = document.getElementById("message").value;
    const shift = document.getElementById("shift").value;

    if(text.trim()==""){
        alert("Please enter a message.");
        return;
    }

    const response = await fetch("/process",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            text:text,
            shift:shift,
            mode:mode

        })

    });

    const data=await response.json();

    document.getElementById("result").value=data.result;
    addHistory(mode,text,data.result);
totalOperations++;

document.getElementById("operationCount").innerHTML=totalOperations;

showToast("Operation Completed Successfully");
    document.getElementById("statusShift").innerHTML=shift;

document.getElementById("statusOperation").innerHTML=mode;

document.getElementById("statusText").innerHTML="SUCCESS ✅";

}

document.getElementById("encryptBtn").onclick=function(){

    processCipher("encrypt");

}

document.getElementById("decryptBtn").onclick=function(){

    processCipher("decrypt");

}

document.getElementById("resetBtn").onclick=function(){

    document.getElementById("message").value="";
    document.getElementById("result").value="";
  document.getElementById("shift").value=3;

document.getElementById("statusShift").innerHTML=3;

document.getElementById("statusOperation").innerHTML="Waiting";

document.getElementById("statusText").innerHTML="Ready";

}
function updateStats(text){

let letters=0;
let numbers=0;
let symbols=0;

for(let c of text){

if(/[a-zA-Z]/.test(c))
letters++;

else if(/[0-9]/.test(c))
numbers++;

else if(c!=" ")
symbols++;

}

document.getElementById("charCount").innerHTML=text.length;
document.getElementById("letterCount").innerHTML=letters;
document.getElementById("numberCount").innerHTML=numbers;
document.getElementById("symbolCount").innerHTML=symbols;

}

document.getElementById("message").addEventListener("input",function(){

updateStats(this.value);

});

document.getElementById("copyBtn").onclick = function () {

    const result = document.getElementById("result");

    if(result.value.trim() === ""){
        alert("Nothing to copy.");
        return;
    }

    result.select();
    result.setSelectionRange(0, 99999);

    try {
        document.execCommand("copy");
        alert("Copied Successfully!");
    } catch (err) {
        alert("Copy failed.");
    }

    window.getSelection().removeAllRanges();

}
document.getElementById("downloadBtn").onclick=function(){

const text=document.getElementById("result").value;

if(text==""){

alert("Nothing to download.");

return;

}

const blob=new Blob([text],{type:"text/plain"});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="Encrypted_Message.txt";

link.click();

}
document.addEventListener("keydown",function(e){

if(e.ctrlKey && e.key==="Enter"){

processCipher("encrypt");

}

});