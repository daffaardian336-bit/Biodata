// reveal name

var text="Welcome Daffa 💖";

var i=0;

function reveal(){

if(i<text.length){

document.getElementById("reveal").innerHTML+=text[i];

i++;

setTimeout(reveal,100);

}

}

reveal();

// login

function login(){

if(username.value=="daffa@login.com" && password.value=="2407"){

location="biodata.html";

}else{

error.innerHTML="Wrong";

}

}

// slideshow

var imgs=["foto1.jpg","foto2.jpg","foto3.jpg"];

var j=0;

function slide(){

if(document.getElementById("slide")){

slide.src=imgs[j];

j=(j+1)%imgs.length;

}

setTimeout(slide,2000);

}

slide();

// open gift

function openGift(){

gift.style.display="none";

content.style.display="block";

typing();

flowers();

confetti();

}

// typing

var msg="Happy Birthday Daffa. I hope you always be happy. Thank you for existing.";

var k=0;

function typing(){

if(k<msg.length){

typing.innerHTML+=msg[k];

k++;

setTimeout(typing,50);

}

}

// flowers

function flowers(){

for(let i=0;i<30;i++){

var f=document.createElement("div");

f.className="flower";

f.innerHTML="🌸";

f.style.left=Math.random()*100+"%";

f.style.animationDuration=3+Math.random()*5+"s";

document.body.appendChild(f);

}

}

// confetti

function confetti(){

var c=document.getElementById("confetti");

var ctx=c.getContext("2d");

c.width=window.innerWidth;

c.height=window.innerHeight;

for(let i=0;i<300;i++){

ctx.fillStyle="pink";

ctx.fillRect(Math.random()*c.width,Math.random()*c.height,5,5);

}

}

// love button

function love(){

alert("I love you 💖");

}

// komentar

function simpan(){

var li=document.createElement("li");

li.innerHTML=komentar.value;

list.appendChild(li);

}
