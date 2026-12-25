(function () {
  // =========================================================
  // 1. ÁRBOL INTERACTIVO EN EL LOGIN (ESFERAS Y LUCES)
  // =========================================================
  let currentTool = "ornament";
  const lightColors = [
    "#ff5252",
    "#ffd740",
    "#69f0ae",
    "#40c4ff",
    "#ea80fc",
    "#ffffff",
  ];
  const ornamentColors = [
    "#e11d48",
    "#f59e0b",
    "#38bdf8",
    "#c084fc",
    "#fb7185",
    "#facc15",
  ];

  // Posiciones iniciales de luces y esferas
  const initialLights = [
    { x: 185, y: 120 },
    { x: 215, y: 135 },
    { x: 165, y: 155 },
    { x: 235, y: 165 },
    { x: 150, y: 195 },
    { x: 195, y: 200 },
    { x: 245, y: 205 },
    { x: 130, y: 235 },
    { x: 175, y: 245 },
    { x: 220, y: 240 },
    { x: 270, y: 240 },
    { x: 115, y: 280 },
    { x: 160, y: 295 },
    { x: 205, y: 290 },
    { x: 255, y: 285 },
    { x: 95, y: 335 },
    { x: 145, y: 345 },
    { x: 195, y: 355 },
    { x: 240, y: 340 },
    { x: 285, y: 345 },
  ];
  const initialOrnaments = [
    { x: 200, y: 148, c: "#e11d48" },
    { x: 170, y: 180, c: "#facc15" },
    { x: 228, y: 190, c: "#38bdf8" },
    { x: 145, y: 225, c: "#c084fc" },
    { x: 205, y: 228, c: "#e11d48" },
    { x: 258, y: 225, c: "#f59e0b" },
    { x: 135, y: 275, c: "#38bdf8" },
    { x: 238, y: 270, c: "#facc15" },
    { x: 112, y: 325, c: "#f59e0b" },
    { x: 222, y: 328, c: "#38bdf8" },
  ];

  const svgNS = "http://www.w3.org/2000/svg";
  const lightsGroup = document.getElementById("lightsGroup");
  const ornamentsGroup = document.getElementById("ornamentsGroup");
  const treeSvg = document.getElementById("loginTree");
  const treeFoliage = document.getElementById("treeFoliage");

  // Agrega una luz parpadeante en las coordenadas (x, y)
  function addLight(x, y, idx = null) {
    const c = document.createElementNS(svgNS, "circle");
    c.setAttribute("cx", x);
    c.setAttribute("cy", y);
    c.setAttribute("r", "5.2");
    c.setAttribute(
      "fill",
      idx !== null
        ? lightColors[idx % lightColors.length]
        : lightColors[Math.floor(Math.random() * lightColors.length)],
    );
    c.classList.add("light-soft");
    c.style.animationDelay = `${(Math.random() * 2).toFixed(2)}s`;
    lightsGroup.appendChild(c);
  }

  // Agrega una esfera con brillo en las coordenadas (x, y)
  function addOrnament(x, y, color = null) {
    const g = document.createElementNS(svgNS, "g");
    const ball = document.createElementNS(svgNS, "circle");
    ball.setAttribute("cx", x);
    ball.setAttribute("cy", y);
    ball.setAttribute("r", "8.5");
    ball.setAttribute(
      "fill",
      color ||
        ornamentColors[Math.floor(Math.random() * ornamentColors.length)],
    );
    const shine = document.createElementNS(svgNS, "circle");
    shine.setAttribute("cx", x - 3);
    shine.setAttribute("cy", y - 3);
    shine.setAttribute("r", "2.5");
    shine.setAttribute("fill", "rgba(255,255,255,0.58)");
    g.appendChild(ball);
    g.appendChild(shine);
    ornamentsGroup.appendChild(g);
  }

  // Restaura la decoración inicial del árbol
  function renderInitialTree() {
    lightsGroup.innerHTML = "";
    ornamentsGroup.innerHTML = "";
    initialOrnaments.forEach((o) => addOrnament(o.x, o.y, o.c));
    initialLights.forEach((l, i) => addLight(l.x, l.y, i));
  }

  // Botones para alternar entre esfera, luz y reiniciar
  const toolOrnamentBtn = document.getElementById("toolOrnamentBtn");
  const toolLightBtn = document.getElementById("toolLightBtn");
  toolOrnamentBtn.addEventListener("click", () => {
    currentTool = "ornament";
    toolOrnamentBtn.classList.add("active");
    toolLightBtn.classList.remove("active");
  });
  toolLightBtn.addEventListener("click", () => {
    currentTool = "light";
    toolLightBtn.classList.add("active");
    toolOrnamentBtn.classList.remove("active");
  });
  document
    .getElementById("resetTreeBtn")
    .addEventListener("click", renderInitialTree);

  // Detecta el clic exacto dentro del SVG del árbol
  treeFoliage.addEventListener("click", (e) => {
    const pt = treeSvg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(treeSvg.getScreenCTM().inverse());
    if (currentTool === "ornament") addOrnament(p.x, p.y);
    else addLight(p.x, p.y);
  });

  // =========================================================
  // 2. MÚSICA: TUS 4 ARCHIVOS MP3 REALES
  // =========================================================
  const TRACKS = [
    { title: "BTS — Jingle Bell Rock", src: "1.mp3" },
    { title: "Jimin & Jungkook — Christmas Day", src: "2.mp3" },
    { title: "BTS — Feliz Navidad", src: "3.mp3" },
    { title: "BTS — Santa Claus Is Comin' To Town", src: "4.mp3" },
  ];

  let isPlaying = false,
    currentTrack = 0;
  const audio = document.getElementById("audio-player");
  const vinyl = document.getElementById("vinyl");
  const playBtn = document.getElementById("play-btn");
  const trackTitle = document.getElementById("track-title");
  const trackIndex = document.getElementById("track-index");
  const progressBar = document.getElementById("progress-bar");
  const volumeBar = document.getElementById("volume-bar");
  const trackItems = document.querySelectorAll(".track-item");

  // Actualiza el título, contador y botón activo en la lista
  function updateTrackUI() {
    trackTitle.textContent = TRACKS[currentTrack].title;
    trackIndex.textContent = `${currentTrack + 1} / 4`;
    trackItems.forEach((b, i) =>
      b.classList.toggle("active", i === currentTrack),
    );
  }

  // Carga y reproduce la pista seleccionada
  function startMusic(idx = currentTrack) {
    currentTrack = (idx + TRACKS.length) % TRACKS.length;
    const targetSrc = TRACKS[currentTrack].src;
    if (!audio.src.endsWith(targetSrc)) {
      audio.src = targetSrc;
    }
    audio.volume = parseFloat(volumeBar.value);
    audio
      .play()
      .then(() => {
        isPlaying = true;
        playBtn.textContent = "⏸";
        vinyl.classList.add("spinning");
        updateTrackUI();
      })
      .catch(() => {
        isPlaying = false;
        playBtn.textContent = "▶";
        vinyl.classList.remove("spinning");
        updateTrackUI();
      });
  }

  // Pausa la reproducción y detiene el giro del vinilo
  function stopMusic() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
    vinyl.classList.remove("spinning");
  }

  playBtn.addEventListener("click", () =>
    audio.paused ? startMusic(currentTrack) : stopMusic(),
  );
  document
    .getElementById("prev-btn")
    .addEventListener("click", () => startMusic(currentTrack - 1));
  document
    .getElementById("next-btn")
    .addEventListener("click", () => startMusic(currentTrack + 1));
  trackItems.forEach((btn) =>
    btn.addEventListener("click", () => startMusic(Number(btn.dataset.index))),
  );

  audio.addEventListener("ended", () => startMusic(currentTrack + 1));
  audio.addEventListener("timeupdate", () => {
    if (audio.duration)
      progressBar.value = Math.round(
        (audio.currentTime / audio.duration) * 100,
      );
  });
  progressBar.addEventListener("input", () => {
    if (audio.duration)
      audio.currentTime = (progressBar.value / 100) * audio.duration;
  });
  volumeBar.addEventListener("input", () => {
    audio.volume = parseFloat(volumeBar.value);
  });

  // =========================================================
  // 3. LOGIN (EXCLUSIVO PARA "jimin") + CAMBIO DE ESCENARIOS
  // =========================================================
  const loginOverlay = document.getElementById("login-overlay");
  const loginCard = document.getElementById("login-card");
  const loginForm = document.getElementById("login-form");
  const nameInput = document.getElementById("name-input");
  const errorMsg = document.getElementById("error-msg");
  const appShell = document.getElementById("app-shell");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (nameInput.value.trim().toLowerCase() === "jimin") {
      errorMsg.classList.remove("show");
      loginOverlay.classList.add("hidden");
      appShell.classList.remove("hidden");
      launchConfetti();
      startMusic(0);
    } else {
      errorMsg.classList.add("show");
      loginCard.classList.remove("shake");
      void loginCard.offsetWidth;
      loginCard.classList.add("shake");
      nameInput.focus();
    }
  });
  nameInput.addEventListener("input", () => errorMsg.classList.remove("show"));

  document.getElementById("logout-btn").addEventListener("click", () => {
    stopMusic();
    appShell.classList.add("hidden");
    loginOverlay.classList.remove("hidden");
    nameInput.value = "";
  });

  // Cambio entre los 4 escenarios de fondo
  let activeScene = "scene-village";
  const bgScenes = document.querySelectorAll(".bg-scene");
  document.querySelectorAll(".scen-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeScene = btn.dataset.scene;
      document
        .querySelectorAll(".scen-btn")
        .forEach((b) => b.classList.toggle("active", b === btn));
      bgScenes.forEach((s) =>
        s.classList.toggle("active", s.id === activeScene),
      );
    });
  });

  // =========================================================
  // 4. INTERIOR DE LA CASA + 10 MENSAJES SECRETOS
  // =========================================================
  const MESSAGES = {
    wreath: {
      emoji: "⭐",
      title: "Estrellita de Buenos Deseos",
      text: "Cuando necesites fuerza, recuerda que siempre hay una estrella guiándote. ¡Chimmy siempre cree en ti! Y yo también creo en ti, hermanita.",
    },
    fireplace: {
      emoji: "🔥",
      title: "Calorcito en el Corazón",
      text: " Ya terminamos el año y hemos pasado de todo entre tú y yo, momentos buenos y difíciles, pero seguimos juntas. Aquí siempre tienes un lugar calientito para descansar conmigo.",
    },
    tree: {
      emoji: "🎄",
      title: "Nuestro Arbolito",
      text: "Espero que estos últimos días de este año podamos disfrutarlos las dos, tranquilas. Y el año que viene seguir con lo mismo: seguir haciendo planes para nosotras y apoyarnos mutuamente."",
    },
    gift: {
      emoji: "🎁",
      title: "El Mejor Regalo",
      text: " El mejor regalo es seguir compartiendo momentos juntas. Gracias por estar conmigo en todo, Lily. Podemos superar muchas cosas más si estamos las dos. ",
    },
    cocoa: {
      emoji: "☕",
      title: "Chocolate para Ti",
      text: "  Hemos pasado por nuestros gatitos, juntas. En lo bueno y en lo triste estuvimos las dos. Gracias por no dejarme sola en todo eso.",
    },
    cookies: {
      emoji: "🍪",
      title: "Dulces Deseos",
      text: "Debemos seguir así, juntas, cuidándonos. Que el otro año nos traiga más momentos dulces, más risas y más tiempo para nosotras.",
    },
    bts: {
      emoji: "💜",
      title: "Borahae — Te quiero",
      text: "Como BTS nos enseñó, el morado es el último color del arcoíris: significa confiar Como dijo BTS Life Goes On. Y gracias a ellos aprendimos a seguir nuestros sueños hasta poder conseguirlos. Si tenemos algo en mente, vamos por eso. Borahae",
    },
    naruto: {
      emoji: "🍥",
      title: "¡Nunca te rindas, Dattebayo!",
      text: "Al igual que Naruto, tu fuerza y tu corazón valiente pueden superar cualquier obstáculo. Sigue creyendo en tus sueños porque son enormes.",
    },
    pimm: {
      emoji: "🐾",
      title: "En honor a Pimm ✨",
      text: " Sé que Pimm no está con nosotras y nos gustaría tenerla en esta Navidad. La extrañamos mucho. Pero podemos estar tranquilas porque ella ya no está sufriendo y está feliz. Siempre va a estar en nuestros corazones.",
    },
    tigreso: {
      emoji: "🐯",
      title: "Malesa",
      text: " Yo creo que Male siempre nos hace renegar, ya está lista para el otro año esperando su comida y pensando en que quiere comer para sus gustos jaja. Pero hay que cuidarla también porque nos quiere mucho, y nosotras también la queremos aunque nos haga renegar.",
    },
  };

  const interiorModal = document.getElementById("interior-modal");
  const progressBadge = document.getElementById("interior-progress");
  const msgModal = document.getElementById("message-modal");
  const discovered = new Set();

  // Abrir, cerrar y reiniciar el interior de la casa
  const interiorScroll = document.getElementById("interior-scroll");
  function openInterior() {
    interiorModal.classList.remove("hidden");
    // En celular empieza mirando el centro de la sala
    interiorScroll.scrollLeft =
      (interiorScroll.scrollWidth - interiorScroll.clientWidth) / 2;
  }
  document
    .getElementById("open-interior-btn")
    .addEventListener("click", openInterior);
  document
    .getElementById("knock-door-svg")
    .addEventListener("click", openInterior);
  document
    .getElementById("close-interior-btn")
    .addEventListener("click", () => interiorModal.classList.add("hidden"));
  document
    .getElementById("interior-reset-btn")
    .addEventListener("click", () => {
      discovered.clear();
      progressBadge.textContent = "🎁 0/10 mensajes descubiertos";
      document
        .querySelectorAll(".hotspot")
        .forEach((el) => el.classList.remove("discovered"));
    });

  // Clic en cualquiera de los 10 objetos interactivos
  document.querySelectorAll(".hotspot").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = el.dataset.msg;
      const data = MESSAGES[id];
      if (!data) return;

      discovered.add(id);
      el.classList.add("discovered");
      progressBadge.textContent = `🎁 ${discovered.size}/10 mensajes descubiertos`;

      document.getElementById("modal-emoji").textContent = data.emoji;
      document.getElementById("modal-title").textContent = data.title;
      document.getElementById("modal-text").textContent = data.text;
      msgModal.classList.add("open");

      // Lanza confeti si descubre los 10 mensajes
      if (discovered.size === 10) setTimeout(launchConfetti, 250);
    });
  });

  document
    .getElementById("modal-close-btn")
    .addEventListener("click", () => msgModal.classList.remove("open"));
  msgModal.addEventListener("click", (e) => {
    if (e.target === msgModal) msgModal.classList.remove("open");
  });

  // =========================================================
  // 5. ANIMACIONES CANVAS: ESCENARIOS, NIEVE, CHISPAS Y CONFETI
  // =========================================================
  const bgCanvas = document.getElementById("bg-canvas");
  const bgCtx = bgCanvas.getContext("2d");
  const snowCanvas = document.getElementById("snow-canvas");
  const sCtx = snowCanvas.getContext("2d");
  const confCanvas = document.getElementById("confetti-canvas");
  const confCtx = confCanvas.getContext("2d");
  const spCanvas = document.getElementById("sparkle-canvas");
  const spCtx = spCanvas.getContext("2d");

  // Sube este número si quieres que la nieve caiga más rápido
  const VELOCIDAD_NIEVE = 1.3;

  let w = 0,
    h = 0,
    tick = 0;
  let stars = [],
    embers = [],
    loginFlakes = [],
    snowPile = [],
    confetti = [],
    sparkles = [];

  // Ajusta todos los canvas al tamaño de la ventana
  function resizeAll() {
    // En el celular la barra del navegador cambia solo el alto: no reiniciar la nieve
    const sameWidth = w === window.innerWidth;
    w = window.innerWidth;
    h = window.innerHeight;
    [bgCanvas, snowCanvas, confCanvas, spCanvas].forEach((c) => {
      c.width = w;
      c.height = h;
    });
    if (sameWidth) return;
    stars = Array.from({ length: 110 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h * 0.72,
      r: Math.random() * 1.5 + 0.4,
      p: Math.random() * 6,
    }));
    embers = Array.from({ length: 28 }, () => ({
      x: w * 0.5 + (Math.random() - 0.5) * 260,
      y: h * 0.78,
      vy: -(Math.random() * 1.8 + 0.6),
      life: Math.random(),
    }));
    snowPile = new Array(Math.ceil(w / 4)).fill(0);
    loginFlakes = Array.from({ length: 120 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.8 + 1,
      vy: Math.random() * 1.4 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      a: Math.random() * 0.65 + 0.3,
    }));
  }

  // Dispara una lluvia de confeti festivo
  function launchConfetti() {
    const colors = [
      "#fde047",
      "#f59e0b",
      "#ef4444",
      "#22c55e",
      "#38bdf8",
      "#c084fc",
      "#ffffff",
    ];
    for (let i = 0; i < 90; i++) {
      confetti.push({
        x: w * 0.5 + (Math.random() - 0.5) * 200,
        y: h * 0.38,
        vx: (Math.random() - 0.5) * 11,
        vy: Math.random() * -9 - 2,
        s: Math.random() * 7 + 4,
        c: colors[i % colors.length],
        life: 1,
      });
    }
  }

  // Estela de chispitas que sigue el puntero
  window.addEventListener("pointermove", (e) => {
    if (sparkles.length > 70) sparkles.shift();
    sparkles.push({
      x: e.clientX,
      y: e.clientY,
      vx: (Math.random() - 0.5) * 1.2,
      vy: Math.random() * 1 + 0.2,
      r: Math.random() * 3.5 + 2,
      life: 1,
      c: Math.random() > 0.35 ? "#fde047" : "#ffffff",
    });
  });

  // Bucle principal de animación (60 FPS)
  let lastTime = null;
  function animate(now) {
    // dt = 1 equivale a un cuadro a 60 FPS; así la velocidad es igual en todos los equipos
    const dt =
      lastTime === null || now === undefined
        ? 1
        : Math.min((now - lastTime) / (1000 / 60), 4);
    if (now !== undefined) lastTime = now;
    tick += dt;
    bgCtx.clearRect(0, 0, w, h);

    // Escenario activo: chispas de chimenea o estrellas/aurora/nieve
    if (activeScene === "scene-fireplace") {
      embers.forEach((e) => {
        e.y += e.vy * dt;
        e.life -= 0.008 * dt;
        if (e.life <= 0) {
          e.y = h * 0.85;
          e.x = w * 0.5 + (Math.random() - 0.5) * 320;
          e.life = 1;
        }
        bgCtx.beginPath();
        bgCtx.arc(e.x, e.y, 2.5, 0, Math.PI * 2);
        bgCtx.fillStyle = `rgba(255,190,60,${e.life})`;
        bgCtx.fill();
      });
    } else {
      stars.forEach((s) => {
        const a = 0.3 + 0.7 * Math.abs(Math.sin(tick * 0.02 + s.p));
        bgCtx.beginPath();
        bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        bgCtx.fillStyle = `rgba(255,255,255,${a})`;
        bgCtx.fill();
      });
      if (activeScene === "scene-aurora") {
        const grad = bgCtx.createLinearGradient(0, h * 0.12, 0, h * 0.48);
        grad.addColorStop(0, "rgba(0,0,0,0)");
        grad.addColorStop(0.5, "rgba(16,185,129,0.34)");
        grad.addColorStop(1, "rgba(168,85,247,0.18)");
        bgCtx.beginPath();
        bgCtx.moveTo(0, h * 0.5);
        for (let x = 0; x <= w; x += 28) {
          bgCtx.lineTo(x, h * 0.26 + Math.sin(x * 0.003 + tick * 0.015) * 44);
        }
        bgCtx.lineTo(w, h * 0.5);
        bgCtx.closePath();
        bgCtx.fillStyle = grad;
        bgCtx.fill();
      }
    }

    // Nieve que cae y se acumula (en la entrada y en la casa)
    if (interiorModal.classList.contains("hidden")) {
      const paso = dt * VELOCIDAD_NIEVE;
      sCtx.clearRect(0, 0, w, h);
      sCtx.beginPath();
      sCtx.moveTo(0, h);
      for (let i = 0; i < snowPile.length; i++)
        sCtx.lineTo(i * 4, h - snowPile[i]);
      sCtx.lineTo(w, h);
      sCtx.closePath();
      sCtx.fillStyle = "rgba(241, 245, 249, 0.92)";
      sCtx.fill();

      // Todos los copos se pintan de una sola vez: mucho más liviano
      sCtx.beginPath();
      loginFlakes.forEach((f) => {
        f.y += f.vy * paso;
        f.x += (f.vx + Math.sin(f.y * 0.015) * 0.22) * paso;
        if (f.x > w) f.x = 0;
        if (f.x < 0) f.x = w;
        const col = Math.max(
          0,
          Math.min(snowPile.length - 1, Math.floor(f.x / 4)),
        );
        if (f.y + f.r >= h - snowPile[col]) {
          if (snowPile[col] < (w < 900 ? 35 : 70)) {
            snowPile[col] += 0.45;
            if (col > 0) snowPile[col - 1] += 0.22;
            if (col < snowPile.length - 1) snowPile[col + 1] += 0.22;
          }
          f.y = -6;
          f.x = Math.random() * w;
        }
        sCtx.moveTo(f.x + f.r, f.y);
        sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      });
      sCtx.fillStyle = "rgba(255,255,255,0.82)";
      sCtx.fill();
    }

    // Animación del confeti
    if (confetti.length > 0) {
      confCtx.clearRect(0, 0, w, h);
      confetti.forEach((c) => {
        c.vy += 0.2 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.life -= 0.01 * dt;
        if (c.life <= 0) return;
        confCtx.globalAlpha = c.life;
        confCtx.fillStyle = c.c;
        confCtx.fillRect(c.x, c.y, c.s, c.s * 0.65);
      });
      confCtx.globalAlpha = 1;
      confetti = confetti.filter((c) => c.life > 0);
    }

    // Animación de las chispas del puntero
    if (sparkles.length > 0) {
      spCtx.clearRect(0, 0, w, h);
      sparkles.forEach((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= 0.028 * dt;
        if (p.life <= 0) return;
        spCtx.globalAlpha = p.life;
        spCtx.fillStyle = p.c;
        spCtx.beginPath();
        spCtx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        spCtx.fill();
      });
      spCtx.globalAlpha = 1;
      sparkles = sparkles.filter((p) => p.life > 0);
    }

    requestAnimationFrame(animate);
  }

  // Inicialización al cargar la página
  window.addEventListener("resize", resizeAll);
  // El script está al final del <body>: arranca ya, sin esperar a que todo cargue
  resizeAll();
  renderInitialTree();
  requestAnimationFrame(animate);
})();
