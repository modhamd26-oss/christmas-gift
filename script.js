const correctPassword = "16/9";
const music = document.getElementById("music");

const message = `
يا بطوطه ياحبيبتي
انتي مكسبي الوحيد
وحياتي من غيرك ملهاش معنى
بحبك قد الدنيا ❤️
Happy New Year Batotty 🎄
`;

function unlock() {
  const pass = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (pass === correctPassword) {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("message").classList.remove("hidden");

    music.volume = 0.6;
    music.play().catch(() => {
      alert("اضغطي مرة كمان علشان الصوت يشتغل ❤️");
    });

    document.getElementById("text").innerHTML = "";
    typeText();
  } else {
    error.innerText = "Wrong password 💔";
  }
}

function typeText() {
  let i = 0;
  const el = document.getElementById("text");

  const interval = setInterval(() => {
    el.innerHTML += message.charAt(i);
    i++;
    if (i === message.length) clearInterval(interval);
  }, 40);
}

function showVideo() {
  // إيقاف الأغنية
  music.pause();
  music.currentTime = 0;

  // الانتقال للفيديو
  document.getElementById("message").classList.add("hidden");
  document.getElementById("videoPage").classList.remove("hidden");

  document.getElementById("vid").play();
}

