
let input = document.querySelector("#inp")
let text = document.querySelector(".text")

function abc(){
    text.innerHTML = "";
   

    new QRCode(text, {
        text: input.value,
        width: 200,
        height: 200,
        margin:200
       
    });
}