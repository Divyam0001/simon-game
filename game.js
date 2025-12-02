var userclickedpattern =[];
var gamepattern = [];

const buttoncolors = ["red","blue","green","yellow"]; 
var started = false;
var level = 0;
$(document).keypress(function(){
if (!started){
    $("#level-title").text("level " + level);
    nextSequence();
    started = true;
}
});

$(".btn").click(function(){
    var userchosencolor = $(this).attr("id");
    userclickedpattern.push(userchosencolor);
    playsound(userchosencolor);
    animatepress(userchosencolor);
    checkanswer(userclickedpattern.length-1);
});

function checkanswer(currentlevel1) {

    if (gamepattern[currentlevel1] === userclickedpattern[currentlevel1]) {
        console.log("success");
        
        if (userclickedpattern.length === gamepattern.length) {
            setTimeout(function () {
                nextSequence();
            }, 1000);
        }
    } else {
        console.log("wrong");

        playsound("wrong");
        $("body").addClass("game-over");
        setTimeout(function () {
            $("body").removeClass("game-over");
        },200);

        $("#level-title").text("Game-Over,Press Any Key to Restart");

        startover();
    }
    
    
    
}

function nextSequence(){
userclickedpattern = [];
level++;
$("#level-title").text("level " + level);
var randomnumber = Math.floor(Math.random()*4);
var randomchosencolor = buttoncolors[randomnumber];
gamepattern.push(randomchosencolor);
$("#" + randomchosencolor).fadeIn(100).fadeOut(100).fadeIn(100);
playsound(randomchosencolor);
}

function playsound(name){
var audio = new Audio("sounds/"+ name +".mp3");
audio.play();
}

function animatepress(currentcolor){

    $("#" + currentcolor).addClass("pressed");
    setTimeout(function () {
        $("#" + currentcolor).removeClass("pressed");   
},100);

}
   
function startover() {
    level = 0;
    gamepattern = [];
    started = false;
}
