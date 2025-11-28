function calculateLove(){
    const d1=document.getElementById("d1").value;
    const d2=document.getElementById("d2").value;
    if(!d1||!d2){alert("Select both dates");return;}

    const special=
     (d1==="2006-05-05"&&d2==="2004-09-01")||
     (d1==="2004-09-01"&&d2==="2006-05-05");

    let love=special?100:Math.floor(Math.random()*91)+10;

    document.getElementById("result").innerHTML=
    `<span>${love}% ❤️</span><br>
     ${love===100?"Perfect soulmates 💕":"Beautiful love ✨"}`;
}
