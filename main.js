
function changeTemp(scale) {
    convertTemp(scale, 1);
    convertTemp(scale, 2);
    convertTemp(scale, 3);
    convertTemp(scale, 4);
}
function convertTemp (scale, num) {
    var high = document.querySelector(".high-temp" + num);
    var low = document.querySelector(".low-temp" + num);

    var highTemp= parseInt (high.innerText);
    var lowTemp = parseInt (low.innerText);
    if(scale === "C") {
        high.innerText= Math.floor((highTemp * 1.8) + 32);
        low.innerText= Math.floor((lowTemp * 1.8) + 32);
    }
    else {
        high.innerText= Math.floor((highTemp - 32) * 5/9);
        low.innerText= Math.floor((lowTemp - 32) * 5/9);
    } 
        high.style.color="red";
        low.style.color="blue";
}



//For removing the fixed cookie message//
function removeMessage (button){
    var mesg = document.querySelector(".cookie");
        mesg.style. display="none";
    }