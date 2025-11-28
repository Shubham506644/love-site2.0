const app=document.getElementById("app");

/* Music mobile fix */
const music=document.getElementById("bgMusic");
document.addEventListener("click",()=>music.play().catch(()=>{}),{once:true});

/* Heart flow */
setInterval(()=>{
    const h=document.createElement("div");
    h.className="flow-heart";
    h.innerText=["❤️","💖","💕","💘"][Math.floor(Math.random()*4)];
    h.style.left=Math.random()*95+"vw";
    h.style.fontSize=(16+Math.random()*18)+"px";
    const dur=4500+Math.random()*2500;
    h.style.animationDuration=dur+"ms";
    document.querySelector(".floating-hearts").appendChild(h);
    setTimeout(()=>h.remove(),dur+300);
},380);

/* Pages */
const pages={
home:`
<section class="hero">
<div class="hero-card">
<h1>My Favourite Person in the World</h1>
<p>With you, even ordinary days feel like a fairytale.
This space belongs only to <span>you & me</span>.</p>
<div class="btn" onclick="go('promise')">Next ➜</div>
</div>
</section>`,

promise:`
<section class="section">
<h2>My Promise to You ❤️</h2>
<div class="promise-grid">
<div class="promise-card">Always There 🤍</div>
<div class="promise-card">Only You 🌙</div>
<div class="promise-card">Forever Us 💍</div>
</div>
<div class="btn" onclick="go('memories')">Next ➜</div>
</section>`,

memories:`
<section class="section">
<h2>Our Memories 📸</h2>
<div class="memory-strip">
<img src="img1.jpeg">
<img src="img2.jpeg">
<img src="img3.jpeg">
</div>
<div class="btn" onclick="go('love')">Next ➜</div>
</section>`,

love:`
<section class="section">
<h2>How Much I Love You 💗</h2>
<p>If love had numbers, mine would still be endless.</p>
<div class="btn" onclick="go('letter')">Next ➜</div>
</section>`,

letter:`
<section class="section">
<h2>A Small Letter 📝</h2>
<div class="letter-card">
<p id="typedText" data-text="
My Love,
I don’t know what I did right to deserve you.
I am forever yours ❤️
"></p>
</div>
<div class="btn" onclick="go('calc')">Calculate Our Love ❤️</div>
</section>`,

calc:`
<section class="section">
<div class="calc-card">
<h2>Love Calculator ❤️</h2>
<input type="date" id="d1">
<input type="date" id="d2">
<button onclick="calculateLove()">Calculate Love</button>
<div id="result"></div>
</div>
</section>`
};

function go(p){
    app.classList.add("page-fade-out");
    setTimeout(()=>{
        app.innerHTML=pages[p];
        app.classList.remove("page-fade-out");
        if(p==="letter") typeText();
    },300);
}
go("home");

/* Typing */
function typeText(){
    const el=document.getElementById("typedText");
    const text=el.dataset.text.trim();
    el.textContent="";
    let i=0;(function t(){
        if(i<text.length){
            el.textContent+=text[i++];setTimeout(t,35);
        }
    })();
}
