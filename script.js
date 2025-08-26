let i = 1;
function next(){
        document.getElementById("back").removeAttribute("disabled");
        document.images[0].src = "../Images/SlideShow/"+ (i+1) +".jpg";
        i++;
    if(i==6) document.getElementById("next").setAttribute("disabled", true);
}

function previous(){
    document.getElementById("next").removeAttribute("disabled");
    document.images[0].src = "../Images/SlideShow/"+ (i-1) +".jpg";
    i--;
    if(i==1) document.getElementById("back").setAttribute("disabled", true);
}
let interval;
function slideShow(){
    interval = setInterval(() => {
        document.images[0].src = "../Images/SlideShow/"+ (i+1) +".jpg";
        i++
        if(i>6){
            i=1;
            document.images[0].src = "../Images/SlideShow/"+ (i) +".jpg"
        }
    }, 1000);
}

function stop(){
    clearInterval(interval);
}