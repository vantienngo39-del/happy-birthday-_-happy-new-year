/* ================= PHÁO HOA ================= */
const canvas=document.getElementById("fireworks");
const ctx=canvas.getContext("2d");

function resize(){canvas.width=innerWidth; canvas.height=innerHeight;}
resize();
window.addEventListener("resize",resize);

let fireworks=[];
function createFirework(){
    fireworks.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height*0.5,
        r:0,
        max:Math.random()*120+80,
        hue:Math.random()*360
    });
}

function drawFireworks(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    fireworks.forEach((f,i)=>{
        ctx.beginPath();
        ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
        ctx.strokeStyle=`hsla(${f.hue},100%,65%,0.9)`;
        ctx.lineWidth=2;
        ctx.stroke();
        f.r+=4;
        if(f.r>f.max) fireworks.splice(i,1);
    });
    requestAnimationFrame(drawFireworks);
}

setInterval(createFirework,500);
drawFireworks();

/* ================= TEXT ================= */
const tetTexts=[
"✨ Một năm cũ đã khép lại…",
"Không phải mọi điều đã qua đều dễ dàng",
"Nhưng từng bước bạn đi, đều rất đáng trân trọng",
"🌸 Năm mới đến không để xóa đi quá khứ",
"Mà để bạn bước tiếp… vững vàng hơn",
"🌿 Chúc bạn năm 2026",
"Mỗi sáng thức dậy đều có lý do để mỉm cười",
"🌈 Chúc cho những ước mơ còn dang dở sẽ tìm được khởi đầu mới",
"🔥 Chúc cho những cố gắng âm thầm cuối cùng cũng được nhìn thấy",
"💫 Và mong rằng… hôm nay bạn thật sự hạnh phúc"
];

const birthdayTexts=[
"🎂 Hôm nay là một ngày rất đặc biệt",
"Ngày thế giới có thêm lý do để dịu dàng hơn",
"🌟 Chúc mừng sinh nhật",
"Chúc mừng một hành trình mới của bạn",
"💖 Mong rằng tuổi mới sẽ nhẹ nhàng hơn những năm đã qua",
"🌱 Biết trân trọng những niềm vui nhỏ bé",
"🔥 Đủ mạnh mẽ để theo đuổi điều mình tin",
"🌈 Và đủ dịu dàng để không đánh mất chính mình",
"✨ Dù thế giới đổi thay, bạn vẫn giữ ánh sáng riêng",
"🎂 Chúc mừng sinh nhật vui vẻ nha và sớm có người đồng hành"
];

const effects=["fade-slide","zoom-glow","wave","rotate-in","typewriter"];

let index=0;
let phase="tet";

const tetBox=document.getElementById("tetText");
const bdBox=document.getElementById("bdText");
const nextBtn=document.getElementById("nextBtn");

function showIntro(){
    let texts = phase==="tet"? tetTexts : birthdayTexts;
    let box = phase==="tet"? tetBox : bdBox;

    box.innerHTML="";
    const p=document.createElement("div");
    p.className=`intro-text ${effects[index%effects.length]}`;
    p.innerText=texts[index];
    box.appendChild(p);

    setTimeout(()=>p.classList.add("show"),50);

    setTimeout(()=>{
        p.classList.remove("show");
        setTimeout(()=>{
            index++;
            if(index<texts.length){
                showIntro();
            } else {
                if(phase==="tet"){
                    nextBtn.classList.add("show");
                }
            }
        },700);
    },3200);
}

showIntro();

nextBtn.onclick=()=>{
    document.getElementById("tet").classList.remove("active");
    document.getElementById("birthday").classList.add("active");
    nextBtn.style.display="none";

    phase="birthday";
    index=0;
    setTimeout(showIntro,700);
};
