const cat = document.getElementById("catgirl");
const bubble = document.getElementById("bubble");

let mouseX = innerWidth/2;
let mouseY = innerHeight/2;

let x = mouseX;
let y = mouseY;

let lastMove = Date.now();
let state="happy";

// ==========================
// ANIME CAT GIRL EXPRESSIONS
// ==========================
const sprites = {

happy:`
<svg viewBox="0 0 160 200">
<!-- ears -->		
<polygon points="40,40 60,5 75,45" fill="#ffc0cb"/>
<polygon points="85,45 100,5 120,40" fill="#ffc0cb"/>
<!-- hair -->
<circle cx="80" cy="80" r="50" fill="#ffb6c1"/>
<!-- face -->
<circle cx="80" cy="90" r="38" fill="#ffe4ec"/>
<!-- eyes -->
<ellipse cx="65" cy="90" rx="7" ry="9"/>
<ellipse cx="95" cy="90" rx="7" ry="9"/>
<!-- smile -->
<path d="M65 110 Q80 125 95 110" stroke="black" fill="none"/>
<!-- body -->
<rect x="55" y="125" width="50" height="60" rx="18" fill="#ffd1dc"/>
</svg>`,

bored:`
<svg viewBox="0 0 160 200">
<circle cx="80" cy="90" r="38" fill="#ffe4ec"/>
<line x1="60" y1="90" x2="70" y2="90" stroke="black"/>
<line x1="90" y1="90" x2="100" y2="90" stroke="black"/>
<path d="M65 115 Q80 110 95 115" stroke="black" fill="none"/>
</svg>`,

sad:`
<svg viewBox="0 0 160 200">
<circle cx="80" cy="90" r="38" fill="#ffe4ec"/>
<ellipse cx="65" cy="90" rx="6" ry="8"/>
<ellipse cx="95" cy="90" rx="6" ry="8"/>
<path d="M65 120 Q80 100 95 120" stroke="black" fill="none"/>
<!-- tears -->
<circle cx="65" cy="105" r="4" fill="#66ccff"/>
<circle cx="95" cy="105" r="4" fill="#66ccff"/>
</svg>`
};

cat.innerHTML = sprites.happy;

// ==========================
// CURSOR TRACKING
// ==========================
document.addEventListener("mousemove",e=>{
    mouseX=e.clientX;
    mouseY=e.clientY;
    lastMove=Date.now();

    if(state!=="happy"){
        setState("happy");
        hideBubble();
    }
});

// ==========================
// MAIN GAME LOOP
// ==========================
function loop(){

    // smooth follow
    x += (mouseX-x)*0.06;
    y += (mouseY-y)*0.06;

    cat.style.left=(x-70)+"px";
    cat.style.top=(y-120)+"px";

    bubble.style.left=x+"px";
    bubble.style.top=(y-120)+"px";

    emotionCheck();

    requestAnimationFrame(loop);
}
loop();

// ==========================
// EMOTION SYSTEM
// ==========================
function emotionCheck(){

    let idle=(Date.now()-lastMove)/1000;

    if(idle>10 && state!=="sad"){
        setState("sad");
        speak("Please move :(");
    }
    else if(idle>5 && idle<=10 && state!=="bored"){
        setState("bored");
        speak("Keep moving...");
    }
}

function setState(s){
    state=s;
    cat.classList.remove("walk","cry");
    cat.innerHTML=sprites[s];

    if(s==="bored") cat.classList.add("walk");
    if(s==="sad") cat.classList.add("cry");
}

// ==========================
// SPEECH
// ==========================
function speak(text){
    bubble.innerText=text;
    bubble.style.display="block";
}

function hideBubble(){
    bubble.style.display="none";
}

// ==========================
// HEAD PAT
// ==========================
document.addEventListener("click",e=>{

    x=e.clientX;
    y=e.clientY;

    setState("happy");
    speak("Hehe… keep patting :3");

    cat.style.transform="scale(1.15)";
    setTimeout(()=>cat.style.transform="scale(1)",200);

    setTimeout(hideBubble,1500);
});

// ==========================
// RANDOM BLINK (life effect)
// ==========================
setInterval(()=>{
    if(state==="happy"){
        cat.style.transform="scaleY(0.9)";
        setTimeout(()=>cat.style.transform="scaleY(1)",120);
    }
},4000);

if(mouseX < x){
  cat.style.transform = "scaleX(-1)";
}else{
  cat.style.transform = "scaleX(1)";
}
