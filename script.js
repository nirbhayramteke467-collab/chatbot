let data = [];

// Load dataset
fetch("dataset.json")
.then(res => res.json())
.then(json => {

    data = json;

})
.catch(err => console.log(err));


// Press Enter to Send

document.getElementById("user-input").addEventListener("keydown",function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});


function sendMessage(){

    let input=document.getElementById("user-input");

    let message=input.value.trim().toLowerCase();

    if(message==="") return;

    addMessage(message,"user");

    let reply="Sorry! I don't understand.";

    for(let item of data){

        if(item.question.toLowerCase()===message){

            reply=item.answer;

            break;

        }

    }

    setTimeout(function(){

        addMessage(reply,"bot");

    },500);

    input.value="";

}


function addMessage(text,type){

    let chat=document.getElementById("chat-box");

    let div=document.createElement("div");

    div.className=type;

    if(type==="user"){

        div.innerHTML="<b>You :</b> "+text;

    }

    else{

        div.innerHTML="<b>Bot :</b> "+text;

    }

    chat.appendChild(div);

    chat.scrollTop=chat.scrollHeight;

}