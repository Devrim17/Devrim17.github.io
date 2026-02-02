const music = document.getElementById("music");

// ŞİFRE
enterBtn.onclick = () => {
  if (passwordInput.value === "🤍") {
    lockScreen.style.display = "none";
    content.classList.remove("hidden");
    setTimeout(()=>content.classList.add("show"),100);

    music.volume = 0;
    music.play();
    let v = setInterval(()=>{
      music.volume += 0.05;
      if(music.volume>=0.7) clearInterval(v);
    },300);

    setTimeout(()=>{
      softMessage.style.display="flex";
      setTimeout(()=>softMessage.style.display="none",5000);
    },12000);
  } else {
    errorScreen.style.display="flex";
    setTimeout(()=>errorScreen.style.display="none",2000);
  }
};

// ❤️
loveBtn.onclick=()=>{
  loveText.style.display="flex";
  setTimeout(()=>loveText.style.display="none",2000);
};

// 🌙
nightToggle.onclick=()=>document.body.classList.toggle("night");

// ⏱️ SAYAÇ
const start=new Date("2025-02-02T00:00:00");
setInterval(()=>{
  let d=Math.floor((new Date()-start)/1000);
  days.innerText=Math.floor(d/86400)+" gün";
  hours.innerText=Math.floor(d%86400/3600)+" saat";
  minutes.innerText=Math.floor(d%3600/60)+" dakika";
  seconds.innerText=d%60+" saniye";
},1000);

// 🕰️ SAAT METNİ
const h=new Date().getHours();
document.querySelector(".timeText").innerText=
h<12?"Güne seninle başlamak isterdim.":
h<18?"Bugün de bitti, biz hâlâ buradayız.":
"Bu saatlerde hep seni düşünürüm.";

// 💤 HAREKETSİZ 5 SN
let idleTimer;
function resetIdle(){
  idleText.style.display="none";
  clearTimeout(idleTimer);
  idleTimer=setTimeout(()=>idleText.style.display="block",5000);
}
["mousemove","scroll","touchstart"].forEach(e=>{
  document.addEventListener(e,resetIdle);
});

// 🐢 SCROLL (1 KERE)
let shown=false;
window.addEventListener("scroll",()=>{
  if(!shown){
    slowScroll.style.display="block";
    shown=true;
    setTimeout(()=>slowScroll.style.display="none",2000);
  }
});

// 💕 ARKA PLAN KALPLER
for(let i=0;i<25;i++){
  let s=document.createElement("span");
  s.innerText="🤍";
  s.style.left=Math.random()*100+"%";
  s.style.fontSize=10+Math.random()*20+"px";
  s.style.animationDuration=15+Math.random()*15+"s";
  hearts.appendChild(s);
}

// 🚪
window.onbeforeunload=()=> "Gitmeden önce… seni sevdiğimi unutma.";
// ✉️ MEKTUP AÇ / KAPAT
const letter = document.querySelector(".envelope");
letter.addEventListener("click", () => {
  letter.classList.toggle("open");
});
