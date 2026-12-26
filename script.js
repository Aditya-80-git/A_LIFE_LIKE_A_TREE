const messages = [
  { name: "Mummy & Papa G", emoji: "🤍", image: "https://i.ibb.co/3YL97pZ4/Screenshot-2026-11-22-120543.png", text: "You were my first teachers and my fav teachers. Whatever I am today is just because of you. You did everything without saying a word, always supportive, kind and understanding. Some days weren't good and we argued, but you still backed me. Yes, you got angry, scolded me, even beat me, and now I realise it was necessary. People rightly say, as you grow up you understand the reasons behind your parents' actions. Now when you scold me, most of the time I don't even get upset. Thank you for everything. 🤍" },
  { name: "My friends", emoji: "🫂", image: "https://i.ibb.co/3yJTf4Hp/Anime-Classroom-Group-Portrait-1.png", text: "You all taught me the beauty of life. Running to the corner, walking back from the academic block, our hideout in the block, late night drama, ground games, swimming pool, taking a bath near the dam like a picnic, cooking together, ED khana, going bang bang in the mess. Those were the best days of my life, and I smile every time I think of them. Some days I miss it so much it almost hurts. But the best part is that we're still in touch. Thank you for being my people. 🫂" },
  { name: "My housemates", emoji: "🏠", image: "https://i.ibb.co/pjKcvy1G/Anime-Basketball-Team-at-Sunset.png", text: "Living with you all felt like home. Getting scolded together, and even during the punishment we'd look at each other and smile for no reason, which got us in trouble again. Loop. 😂 Somehow we turned every serious situation funny. We'd make a blunder, the lottery would come, and while taking the punishment we'd steer the seniors from a serious topic to a funny one, which cost us another 1-2 hrs. 🥲 Card fights, late night debates and declamations on our deepest secrets, and through all of it you stood by me, right or wrong. So much more I can't even list. Thank you for all of it. 🏠" },
  { name: "My teacher", emoji: "📚", image: "https://i.ibb.co/FbSV0Zk5/Sayonara-Zetsubo-Sensei-Assassin-Classroom-and-Great-Teacher-Onizuka.avif", text: "We know we gave you a hard time—misbehaved, argued, and had a proper 36 ka aakda, especially when we seniors tried to skip PT 😅 And when we pushed back, it was only because something didn’t feel right from our perspective as seniors. Through all that nok-jhok, we’ve always respected you, and always will. Thanks for putting up with us! 📚" },
  { name: "My Online friends", emoji: "✨", image: "https://i.ibb.co/tTJ5skmq/on.jpg", text: "I love how sometimes we're serious, and sometimes none of us even knows what we're talking about 😂 You make boring days better and heavy ones feel lighter. Hope we get to meet IRL soon, <mark>Subho</mark>, <mark>Kalpesh</mark>, <mark>Sky</mark>, <mark>Ritaj</mark>, <mark>Aditi (BOSS)</mark>! 🫶" },
  { name: "My seniors", emoji: "🙂‍↕️", image:"https://i.ibb.co/tptz4NVX/Anime-Group-on-Blue-School-Steps.png", text: "We still remember sleeping in the box rooms, hiding phones, buttering you up when we got caught. 😅 You beat us a lot and it was harsh, but you cared. Those Sunday punishments from 3 to 8 am till the mess siren rang 🥲, and extra workout if we lost the inter-house. Our alternate seniors were our fav batch, seniority with kindness. You always stood behind us, even in front of the principal, right or wrong. Once a senior, always a senior. I'd gladly be your junior again, same school, same class.🙌🏼" },
  { name: "My juniors", emoji: "🌟", image: "https://i.ibb.co/fVYMDXxL/Anime-Schoolboys-Under-a-Colourful-Canopy.png", text: "Whatever we did to our seniors, you did to us, obviously. 😂 You were our stars and you're doing great, taking the house to its zenith with full domination in every event. Really proud of you. We enjoyed our seniority because of you all: coming to our rooms asking for a party after every achievement 🫩, arranging our rooms, carrying our food from the mess, finishing your missions of bringing utensils from the mess.🍿 Thank you for all of it. 🫶" },
  { name: "SL Community", emoji: "💻",  image: "https://i.ibb.co/7xZLN6Gs/Screenshot-2026-11-22-133037.png", text: "I felt coming here was one of my best decisions. I found good, trusted friends and a wonderful community. 🫶 Yes, there are few creeps 🥀, but the mentors do their job well, always helping and solving things. 🙌 One small request: sometimes IDs get permanently banned without much of a blunder, so please look into it. 🙏 Other than that, thank you for all of it. I learnt coding here, and I love the way it was taught. 💻🤍" },
  { name: "Everyone", emoji: "🤍", image:"https://i.ibb.co/fzT7dz5k/Anime-Friendship-Wheel-Collage.png", text: "Thank you, Mom and Dad, my teachers, friends, school, university, the ground, the block, the auditorium, the mess, the dormitory, the ward, Waiter G, HM & HS,Myself, my seniors and juniors. Every one of you has given me something I’ll carry with me—memories, lessons, laughter, and support. I wouldn’t be who I am today without you all. I’m truly grateful for everything. 🤍" }
];

window.onload = function () {
  const scene = document.getElementById("scene");
  const sky = document.getElementById("sky");
  const dayBox = document.getElementById("daycount");
  const seed = document.getElementById("seed");
  const sowBtn = document.getElementById("sowbtn");
  const waterBtn = document.getElementById("waterbtn");
  const canvas = document.getElementById("treecanvas");
  const ctx = canvas.getContext("2d");
  const popup = document.getElementById("popup");
  const who = document.getElementById("who");
  const note = document.getElementById("note");
  const pic = document.getElementById("pic");
  const textbox = document.getElementById("textbox");

  let day = 0;
  let sown = false;
  let shown = 0;
  let target = 0;
  let droop = 0;
  let tips = [];
  let fruits = [];
  let canvasWidth = 0;
  let canvasHeight = 0;

  const greens = ["#2f7a3a", "#3f8f46", "#5aa65a"];
  const fruitColors = ["#e4572e", "#f5a623", "#d7385e"];

  const loaded = [];
  for (let i = 0; i < messages.length; i++) {
    const link = messages[i].image || messages[i].photo;
    if (link) {
      const img = new Image();
      img.src = link;
      loaded.push(img);
    }
  }

  const r = [];
  for (let i = 0; i < 800; i++) {
    r.push(Math.random());
  }

  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }

  function drawBranch(x, y, len, angle, width, level, id) {
    let f = shown * 9 - level;
    if (f <= 0) return;
    if (f > 1) f = 1;

    const endX = x + Math.sin(angle) * len * f;
    const endY = y - Math.cos(angle) * len * f;

    ctx.strokeStyle = shown < 0.12 ? "#4f9d3a" : "#5c3b21";
    ctx.lineWidth = Math.max(1, width);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    if (level >= 5) tips.push([endX, endY]);
    if (level >= 7) return;

    const spread = 0.35 + r[id] * 0.25 + droop;
    const shrink = 0.74 + r[id + 256] * 0.08;
    const other = spread * (0.8 + r[id + 512] * 0.4);

    drawBranch(endX, endY, len * shrink, angle - spread, width * 0.7, level + 1, id * 2);
    drawBranch(endX, endY, len * shrink, angle + other, width * 0.7, level + 1, id * 2 + 1);
  }

  function drawTree() {
    const w = canvasWidth;
    const h = canvasHeight;

    ctx.clearRect(0, 0, w, h);
    fruits = [];
    if (shown <= 0) return;

    tips = [];
    droop = Math.max(0, shown - 0.5) * 0.3 + Math.max(0, shown - 0.8) * 0.4;

    const base = Math.min(h * 0.12, w * 0.15);
    ctx.lineCap = "round";
    drawBranch(w / 2, h * 0.81, base, 0, base * 0.17, 0, 1);

    let leafAmt = (shown - 0.45) * 2.2;
    if (leafAmt < 0) leafAmt = 0;
    if (leafAmt > 1) leafAmt = 1;
    const size = Math.min(w, h) * 0.022 * leafAmt;

    ctx.globalAlpha = 0.9;
    for (let i = 0; i < tips.length; i++) {
      for (let k = 0; k < 3; k++) {
        const n = (i * 3 + k) % 800;
        const px = tips[i][0] + (r[n] - 0.5) * size * 3;
        const py = tips[i][1] + (r[(n + 7) % 800] - 0.5) * size * 3;
        ctx.fillStyle = greens[Math.floor(r[(n + 13) % 800] * 3)];
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    const fruitAmt = Math.max(0, (shown - 0.8) / 0.2) * messages.length;
    const fs = Math.min(w, h) * 0.026;

    let step = Math.floor(messages.length / 2) + 1;
    while (gcd(step, messages.length) !== 1) step++;

    for (let i = 0; i < messages.length; i++) {
      let grown = fruitAmt - i;
      if (grown <= 0 || tips.length === 0) continue;
      if (grown > 1) grown = 1;

      let slot = (i * step) % messages.length;
      if (i === 4) slot = 7;
      else if (i === 5) slot = 2;

      const t = tips[Math.floor((slot + 0.5) * tips.length / messages.length)];
      const fr = fs * grown;
      const fx = t[0];
      const fy = t[1] + fr;

      ctx.fillStyle = fruitColors[i % 3];
      ctx.beginPath();
      ctx.arc(fx, fy, fr, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
      ctx.beginPath();
      ctx.arc(fx - fr * 0.3, fy - fr * 0.3, fr * 0.3, 0, Math.PI * 2);
      ctx.fill();

      fruits.push({ id: i, x: fx, y: fy, r: Math.max(fr * 1.4, 18) });
    }
  }

  setInterval(function () {
    if (shown !== target) {
      shown = shown + (target - shown) * 0.08;
      if (Math.abs(target - shown) < 0.001) shown = target;
      drawTree();
    }
  }, 30);

  function showDay() {
    day = Math.min(day, 120);
    dayBox.textContent = "Day " + day;
    target = Math.min(day / 120, 1);
    waterBtn.disabled = day >= 120;
  }

  function fit() {
    const rect = scene.getBoundingClientRect();
    const dpr = Math.max(1, window.devicePixelRatio || 1);

    canvasWidth = rect.width;
    canvasHeight = rect.height;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawTree();
  }

  canvas.onclick = function (e) {
    const box = canvas.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;

    for (let i = 0; i < fruits.length; i++) {
      const dx = x - fruits[i].x;
      const dy = y - fruits[i].y;

      if (dx * dx + dy * dy < fruits[i].r * fruits[i].r) {
        const m = messages[fruits[i].id];
        who.textContent = m.name;
        note.innerHTML = m.text;

        if (m.image) {
          textbox.style.backgroundImage =
            "linear-gradient(rgba(255,255,255,0.84), rgba(255,255,255,0.84)), url('" + m.image + "')";
        } else {
          textbox.style.backgroundImage = "none";
        }

        if (m.photo) {
          pic.style.backgroundImage = "url(" + m.photo + ")";
          pic.textContent = "";
        } else if (m.image) {
          pic.style.backgroundImage = "url(" + m.image + ")";
          pic.textContent = "";
        } else {
          pic.style.backgroundImage = "none";
          pic.textContent = m.emoji || m.name.charAt(0);
        }

        popup.classList.add("show");
        return;
      }
    }
  };

  popup.onclick = function () {
    popup.classList.remove("show");
  };

  sky.addEventListener("animationiteration", function () {
    if (sown && day < 120) {
      day++;
      showDay();
    }
  });

  waterBtn.addEventListener("click", function () {
    if (day >= 120) return;
    day = Math.min(day + 10, 120);
    showDay();
  });

  sowBtn.addEventListener("click", function () {
    sowBtn.style.display = "none";
    infoDetails.open = false;
    seed.classList.add("buried");

    setTimeout(function () {
      sown = true;
      day = 1;
      showDay();
      waterBtn.style.display = "block";
    }, 1300);
  });

  const infoBox = document.getElementById("info");
  const infoDetails = document.getElementById("infodetails");
  const infoSummary = infoDetails.querySelector("summary");
  const infoText = document.getElementById("infotext");
  const scrollHint = document.getElementById("scrollhint");
  const waveSvg = document.getElementById("wave");
  const wavePath = document.getElementById("wavepath");
  let t = 0;

  const lines = [
    {
      box: document.getElementById("line1"),
      text: "This tree is a human life. 🌱 The seed is childhood. Water is education and good food, which help us grow. 💧"
    },
    {
      box: document.getElementById("line2"),
      text: "Fruits are good qualities, knowledge and understanding. 🍎 A tree full of fruit bends low so others can pick them. In the same way, the more we learn, the more humble we become, to help others. 🌳"
    },
    {
      box: document.getElementById("line3"),
      text: "Thank you SL for this topic, and thank you to everyone viewing. 🙏 Want to send this to someone? Put their name in the messages list and share the link. 💛"
    }
  ];

  function checkScroll() {
    const more = infoText.scrollHeight - infoText.scrollTop - infoText.clientHeight > 8;
    scrollHint.style.display = infoDetails.open && more ? "block" : "none";
  }

  function typeLine(n) {
    if (n >= lines.length) {
      highlightWords();
      checkScroll();
      return;
    }

    const words = lines[n].text.split(" ");
    let i = 0;

    const timer = setInterval(function () {
      lines[n].box.textContent += words[i] + " ";
      i++;
      infoText.scrollTop = infoText.scrollHeight;
      checkScroll();

      if (i >= words.length) {
        clearInterval(timer);
        typeLine(n + 1);
      }
    }, 30);
  }

  function highlightWords() {
    for (let i = 0; i < lines.length; i++) {
      const b = lines[i].box;
      b.innerHTML = b.textContent.replace(/(childhood|education|humble|messages)/g, "<mark>$1</mark>");
    }
  }

  function drawWave() {
    const pad = 8;
    const amp = 3.5;
    const gap = 22;
    const w = infoBox.offsetWidth;
    const h = infoBox.offsetHeight;
    const pts = [];

    function addEdge(x0, y0, x1, y1, nx, ny) {
      const len = Math.hypot(x1 - x0, y1 - y0);

      for (let s = 0; s < len; s += 4) {
        const k = s / len;
        const soft = Math.min(1, s / 20, (len - s) / 20);
        const off = Math.sin((s / gap) * Math.PI * 2 + t) * amp * soft;
        const x = x0 + (x1 - x0) * k + nx * off;
        const y = y0 + (y1 - y0) * k + ny * off;
        pts.push(x.toFixed(1) + "," + y.toFixed(1));
      }
    }

    addEdge(pad, pad, pad + w, pad, 0, -1);
    addEdge(pad + w, pad, pad + w, pad + h, 1, 0);
    addEdge(pad + w, pad + h, pad, pad + h, 0, 1);
    addEdge(pad, pad + h, pad, pad, -1, 0);

    waveSvg.setAttribute("width", w + pad * 2);
    waveSvg.setAttribute("height", h + pad * 2);
    wavePath.setAttribute("d", "M" + pts.join(" L") + " Z");
  }

  setInterval(function () {
    t = t + 0.2;
    drawWave();
  }, 50);

  infoText.addEventListener("scroll", checkScroll);
  infoDetails.addEventListener("toggle", checkScroll);

  let typed = false;

  infoSummary.addEventListener("click", function () {
    if (!infoDetails.open && !typed) {
      typed = true;
      typeLine(0);
    }
  });

  window.onresize = fit;
  fit();
};
