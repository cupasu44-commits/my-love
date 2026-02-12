const noBtn = document.getElementById("noBtn");
const music = document.getElementById("bg-music");

/* tombol NO kabur */
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

/* klik pertama di mana aja → unmute + play */
document.addEventListener("click", () => {
  music.muted = false;
  music.volume = 0;
  music.play();

  // fade in volume (romantis dikit 😌)
  let vol = 0;
  const fade = setInterval(() => {
    if (vol < 1) {
      vol += 0.05;
      music.volume = vol;
    } else {
      clearInterval(fade);
    }
  }, 100);
}, { once: true });

/* klik YES */
function yesClick() {
  music.muted = false;
  music.play();

  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      flex-direction:column;
      align-items:center;
      justify-content:center;
      background:linear-gradient(135deg,#ffb3d9,#ffd6e8);
      font-family:'Comic Sans MS', cursive;
      text-align:center;
    ">
      <h1 style="color:#ff1a75;">YAYYYY 💖💖💖</h1>
      <p style="font-size:22px; margin:15px 0;">Aku seneng banget 😭💕</p>
      <p style="font-size:26px;">💗 💞 💘 💖 💕</p>
      <img src="https://media.tenor.com/Fn8z4pZ0xjAAAAAi/cute-love.gif" width="250"/>
    </div>
  `;
}
