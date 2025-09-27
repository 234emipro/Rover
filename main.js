canvas=document.getElementById("myCanvas");
ctx=canvas.getContext("2d");
rovert_width=100;
rovert_height=90;
background_image="mars.jpg";
rover_image="rover.png";
rover_x=10;
rover_y=10;
function add() {
    background_imgTag=new Image();
    background_imgTag.unload=uploadbackground;
    background_imgTag.src=background_image;
    rover_imgTag=new Image ();
    rover_imgTag.unload=uploadrover;
    rover_imgTag.src=rover_image;
}
function uploadbackground () {
    ctx.drawImage(background_imgTag,0,0,canvas.width,canvas.height);
}
function uploadrover () {
    ctx.drawImage(rover_imgTag,rover_x,rover_y,rovert_width,rovert_height);
}
window.addEventListener("keydown",my_keydown);
function my_keydown(e) {
    keyPressed=e.keyCode;
    console.log(keyPressed);
    if(keyPressed=="38") {
        up();
        console.log("up")
    }
    if(keyPressed=="40") {
        down();
        console.log("down")
    }
    if(keyPressed=="37") {
        left();
        console.log("left")
    }
    if(keyPressed=="39") {
        right();
        console.log("rigth")
    }
}
function up () {
    if(rover_y>=0) {
        rover_y=rover_y-10;
        console.log("Estas llendo hacia arriba,x="+rover_x+"|y="+rover_y);
        uploadbackground ();
        uploadrover ();
    }
}
function down () {
    if(rover_y<=500) {
        rover_y=rover_y+10;
        console.log("Estas llendo hacia abajo,x="+rover_x+"|y="+rover_y);
        uploadbackground ();
        uploadrover ();
    }
}
function left () {
    if(rover_y>=0) {
        rover_x=rover_x-10;
        console.log("Estas llendo hacia arriba,x="+rover_x+"|y="+rover_y);
        uploadbackground ();
        uploadrover ();
    }
}
function right () {
    if(rover_y<=700) {
        rover_x=rover_x+10;
        console.log("Estas llendo hacia arriba,x="+rover_x+"|y="+rover_y);
        uploadbackground ();
        uploadrover ();
    }
}