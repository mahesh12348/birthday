(() => {
  "use strict";

  // Add photos here with a local path, descriptive alt text, and a caption.
  const photos = [
    { src: "images/srishti.jpg", alt: "Srishti smiling in a colorful traditional outfit", caption: "A celebration in color" },
    { src: "images/srishti2.jpg", alt: "Srishti smiling in a beautiful rose-pink sari", caption: "All dressed in joy" },
    { src: "images/srishti3.jpg", alt: "A sweet childhood portrait of Srishti", caption: "The sweetest beginnings" },
    { src: "images/srishti4.jpg", alt: "Srishti dressed up as a little girl", caption: "Little star, big dreams" },
    { src: "images/srishti5.jpg", alt: "Young Srishti with a bright, happy smile", caption: "That beautiful smile" },
    { src: "images/srishti-story.jpeg", alt: "Srishti smiling beside her birthday cake", caption: "A birthday wish come true" },
    { src: "images/srishti-snapshot-06.jpeg", alt: "Srishti smiling in a festive magenta outfit", caption: "A little joy in magenta" },
    { src: "images/srishti-snapshot-07.jpeg", alt: "Srishti dressed in an elegant pale green outfit", caption: "Grace wrapped in green" },
    { src: "images/srishti-snapshot-08.jpeg", alt: "Srishti smiling in the sunshine", caption: "Sunshine, laughter, and you" },
    { src: "images/srishti-snapshot-09.jpeg", alt: "A childhood portrait of Srishti in a red outfit", caption: "Our tiny star, always" }
  ];
  const gallery = document.querySelector(".gallery");
  photos.forEach((photo, index) => {
    const card = document.createElement("button");
    card.className = "gallery-card reveal";
    card.type = "button";
    card.dataset.photo = String(index);
    card.setAttribute("aria-label", `Open photo ${index + 1}: ${photo.caption}`);

    const polaroid = document.createElement("span");
    polaroid.className = "gallery-card__polaroid";
    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";
    image.decoding = "async";
    const caption = document.createElement("span");
    caption.className = "gallery-card__label";
    caption.textContent = photo.caption;
    const number = document.createElement("span");
    number.className = "gallery-card__number";
    number.textContent = String(index + 1).padStart(2, "0");

    polaroid.append(image, caption, number);
    card.append(polaroid);
    gallery.append(card);
  });
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loader = document.querySelector("#loader");
  const welcomeScreen = document.querySelector("#welcome-screen");
  const welcomeButton = document.querySelector("#welcome-start");
  const giftWrap = document.querySelector(".gift-wrap");
  const giftButton = document.querySelector("#gift-button");
  const giftMessage = document.querySelector("#gift-message");
  const letterWrap = document.querySelector(".letter-wrap");
  const letterButton = document.querySelector("#letter-button");
  const letterContent = document.querySelector("#letter-content");
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const lightboxCaption = document.querySelector("#lightbox-caption");
  let activePhoto = 0;

  const codeForm = document.querySelector("#birthday-code-form");
  const codeInput = document.querySelector("#birthday-code");
  const codeError = document.querySelector("#birthday-code-error");
  const codeGate = document.querySelector("#code-gate");
  codeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (codeInput.value.trim().toUpperCase() !== codeForm.dataset.birthdayCode.trim().toUpperCase()) {
      codeError.hidden = false;
      codeInput.setAttribute("aria-invalid", "true");
      codeInput.focus();
      return;
    }
    codeError.hidden = true;
    codeInput.removeAttribute("aria-invalid");
    document.body.classList.remove("journey-locked");
    codeGate.classList.add("is-unlocking");
    window.setTimeout(() => { codeGate.hidden = true; }, reducedMotion ? 0 : 560);
  });
  codeInput.addEventListener("input", () => {
    codeError.hidden = true;
    codeInput.removeAttribute("aria-invalid");
  });

  const steps = Array.from(document.querySelectorAll("main > section"));
  const progressLabel = document.querySelector("#journey-progress-label");
  const progressBar = document.querySelector("#journey-progress-bar");
  let activeStep = 0;
  let transitionTimer = 0;
  const updateProgress = () => {
    progressLabel.textContent = `Step ${activeStep + 1} of ${steps.length}`;
    progressBar.style.width = `${((activeStep + 1) / steps.length) * 100}%`;
    steps.forEach((step, index) => {
      if (index === activeStep) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
  };
  const activateStep = (index, immediate = false) => {
    if (index < 0 || index >= steps.length || index === activeStep && !immediate) return;
    window.clearTimeout(transitionTimer);
    const previous = steps[activeStep];
    const next = steps[index];
    activeStep = index;
    updateProgress();
    if (immediate) {
      steps.forEach((step, stepIndex) => {
        step.hidden = stepIndex !== index;
        step.classList.toggle("is-active", stepIndex === index);
        step.classList.remove("is-leaving");
      });
      return;
    }
    previous.classList.add("is-leaving");
    transitionTimer = window.setTimeout(() => {
      previous.hidden = true;
      previous.classList.remove("is-leaving", "is-active");
      next.hidden = false;
      next.classList.remove("is-active");
      void next.offsetWidth;
      next.classList.add("is-active");
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    }, reducedMotion ? 0 : 200);
  };
  steps.forEach((step, index) => {
    step.classList.add("journey-step");
    step.tabIndex = -1;
    step.hidden = index !== 0;
    const controls = document.createElement("nav");
    controls.className = "step-navigation";
    controls.setAttribute("aria-label", "Birthday journey navigation");
    if (index > 0) {
      const back = document.createElement("button");
      back.className = "button button--outline";
      back.type = "button";
      back.textContent = "← Back";
      back.addEventListener("click", () => activateStep(activeStep - 1));
      controls.append(back);
    }
    if (index < steps.length - 1) {
      const next = document.createElement("button");
      next.className = "button button--gold";
      next.type = "button";
      next.textContent = "Continue →";
      next.addEventListener("click", () => activateStep(activeStep + 1));
      if (step.id === "birthday-balloons") next.disabled = true;
      controls.append(next);
    }
    step.append(controls);
  });
  activateStep(0, true);

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const stepIndex = steps.findIndex((step) => step.id === link.getAttribute("href").slice(1));
    if (stepIndex < 0) return;
    event.preventDefault();
    activateStep(stepIndex);
  });

  const balloons = Array.from(document.querySelectorAll(".balloon"));
  const balloonCounter = document.querySelector("#balloon-counter");
  const balloonContinue = document.querySelector("#birthday-balloons .step-navigation button:last-child");
  let poppedBalloons = 0;
  balloons.forEach((balloon, index) => {
    balloon.addEventListener("click", () => {
      if (balloon.disabled) return;
      balloon.disabled = true;
      balloon.classList.add("is-popped");
      balloon.setAttribute("aria-label", `Balloon ${index + 1} popped`);
      poppedBalloons += 1;
      balloonCounter.textContent = `${poppedBalloons}/${balloons.length} balloons popped`;
      if (poppedBalloons === balloons.length) balloonContinue.disabled = false;

      const burst = document.createElement("span");
      burst.className = "balloon-burst";
      burst.setAttribute("aria-hidden", "true");
      ["✦", "♡", "✧", "•", "♡", "✦", "•", "✧"].forEach((symbol) => {
        const piece = document.createElement("span");
        piece.textContent = symbol;
        piece.style.setProperty("--burst-x", `${Math.round(Math.random() * 110 - 55)}px`);
        piece.style.setProperty("--burst-y", `${Math.round(Math.random() * 100 - 80)}px`);
        burst.append(piece);
      });
      balloon.append(burst);
      window.setTimeout(() => burst.remove(), reducedMotion ? 100 : 900);
    });
  });

  window.setTimeout(() => loader.classList.add("is-hidden"), reducedMotion ? 250 : 1900);

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const hero = document.querySelector(".hero");
  const portraitFrame = document.querySelector(".portrait-frame");
  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", (event) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      portraitFrame.style.translate = `${x * 7}px ${y * 7}px`;
    });
    hero.addEventListener("pointerleave", () => { portraitFrame.style.translate = "0 0"; });
  }

  giftButton.addEventListener("click", () => {
    const opening = giftButton.getAttribute("aria-expanded") !== "true";
    giftButton.setAttribute("aria-expanded", String(opening));
    giftButton.innerHTML = opening ? "Your little gift, with love <span aria-hidden=\"true\">♡</span>" : "Unwrap your little gift <span aria-hidden=\"true\">✦</span>";
    giftWrap.classList.toggle("is-open", opening);
    giftMessage.hidden = !opening;
    if (opening) giftMessage.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
  });

  letterButton.addEventListener("click", () => {
    const opening = letterButton.getAttribute("aria-expanded") !== "true";
    letterButton.setAttribute("aria-expanded", String(opening));
    letterButton.setAttribute("aria-label", opening ? "Close the birthday letter" : "Open the birthday letter");
    letterWrap.classList.toggle("is-open", opening);
    letterContent.hidden = !opening;
    if (opening) letterContent.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
  });

  const renderPhoto = (index) => {
    activePhoto = (index + photos.length) % photos.length;
    const photo = photos[activePhoto];
    lightboxImage.classList.remove("is-revealed");
    void lightboxImage.offsetWidth;
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;
    lightboxCaption.textContent = photo.caption;
    lightboxImage.classList.add("is-revealed");
  };
  document.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      renderPhoto(Number(card.dataset.photo));
      lightbox.showModal();
    });
  });
  lightbox.querySelector(".lightbox__close").addEventListener("click", () => lightbox.close());
  lightbox.querySelector(".lightbox__previous").addEventListener("click", () => renderPhoto(activePhoto - 1));
  lightbox.querySelector(".lightbox__next").addEventListener("click", () => renderPhoto(activePhoto + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  document.addEventListener("keydown", (event) => {
    if (!lightbox.open) return;
    if (event.key === "ArrowRight") renderPhoto(activePhoto + 1);
    if (event.key === "ArrowLeft") renderPhoto(activePhoto - 1);
  });

  const ambience = document.querySelector("#ambience");
  const context = ambience.getContext("2d");
  const particles = [];
  const fireworkSparks = [];
  let animationFrame = 0;
  let lastFrameTime = 0;
  let width = 0;
  let height = 0;
  let drawStaticFireworks = () => {};
  const particleCount = window.innerWidth < 700 ? 22 : 42;

  const resizeCanvas = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    ambience.width = Math.round(width * ratio);
    ambience.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  const addAmbientParticle = (above = false) => ({
    x: Math.random() * width,
    y: above ? -Math.random() * height * 0.4 : Math.random() * height,
    radius: Math.random() * 1.8 + 0.5,
    fall: Math.random() * 0.28 + 0.08,
    drift: (Math.random() - 0.5) * 0.22,
    phase: Math.random() * Math.PI * 2,
    petal: Math.random() < 0.11,
    heart: Math.random() < 0.06,
    star: Math.random() < 0.1
  });
  const drawAmbience = (time = 0) => {
    animationFrame = 0;
    if (document.hidden) return;
    if (time - lastFrameTime < 32) {
      animationFrame = requestAnimationFrame(drawAmbience);
      return;
    }
    lastFrameTime = time;
    context.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      particle.y += particle.heart ? -particle.fall : particle.fall;
      particle.x += particle.drift + Math.sin(time / 1600 + particle.phase) * 0.13;
      if (particle.y > height + 5) Object.assign(particle, addAmbientParticle(true));
      else if (particle.y < -5) Object.assign(particle, addAmbientParticle());
      if (particle.x < -5) particle.x = width + 5;
      if (particle.x > width + 5) particle.x = -5;
      const glow = 0.35 + (Math.sin(time / 850 + particle.phase) + 1) * 0.24;
      context.globalAlpha = glow;
      if (particle.petal) {
        context.fillStyle = "#b87572";
        context.beginPath();
        context.ellipse(particle.x, particle.y, particle.radius * 1.35, particle.radius * .7, time / 900 + particle.phase, 0, Math.PI * 2);
        context.fill();
      } else if (particle.heart) {
        const size = particle.radius * 2.8;
        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(Math.sin(time / 1000 + particle.phase) * 0.2);
        context.fillStyle = "#ce827c";
        context.beginPath();
        context.moveTo(0, size * 0.38);
        context.bezierCurveTo(-size * 0.9, -size * 0.08, -size * 0.45, -size * 0.78, 0, -size * 0.3);
        context.bezierCurveTo(size * 0.45, -size * 0.78, size * 0.9, -size * 0.08, 0, size * 0.38);
        context.fill();
        context.restore();
      } else if (particle.star) {
        const size = particle.radius * 1.8;
        context.fillStyle = "#f2dfb7";
        context.beginPath();
        context.moveTo(particle.x, particle.y - size);
        context.lineTo(particle.x + size * .24, particle.y - size * .24);
        context.lineTo(particle.x + size, particle.y);
        context.lineTo(particle.x + size * .24, particle.y + size * .24);
        context.lineTo(particle.x, particle.y + size);
        context.lineTo(particle.x - size * .24, particle.y + size * .24);
        context.lineTo(particle.x - size, particle.y);
        context.lineTo(particle.x - size * .24, particle.y - size * .24);
        context.closePath();
        context.fill();
      } else {
        context.fillStyle = "#e7c780";
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
    });
    context.globalAlpha = 1;
    for (let i = fireworkSparks.length - 1; i >= 0; i--) {
      const spark = fireworkSparks[i];
      spark.x += spark.vx;
      spark.y += spark.vy;
      spark.vy += 0.035;
      spark.life -= 0.013;
      context.globalAlpha = Math.max(spark.life, 0);
      context.fillStyle = spark.color;
      context.beginPath();
      context.arc(spark.x, spark.y, spark.radius, 0, Math.PI * 2);
      context.fill();
      if (spark.life <= 0) fireworkSparks.splice(i, 1);
    }
    context.globalAlpha = 1;
    if (fireworkSparks.length || !reducedMotion) animationFrame = requestAnimationFrame(drawAmbience);
  };
  const startAmbience = () => {
    if (!reducedMotion && !animationFrame && !document.hidden) animationFrame = requestAnimationFrame(drawAmbience);
  };
  const launchFireworks = () => {
    const burstCount = window.innerWidth < 700 ? 3 : 5;
    for (let burst = 0; burst < burstCount; burst++) {
      const centerX = width * (0.18 + Math.random() * 0.64);
      const centerY = height * (0.14 + Math.random() * 0.34);
      const hue = [42, 350, 28][burst % 3];
      const sparkCount = window.innerWidth < 700 ? 24 : 38;
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount;
        const speed = 1 + Math.random() * 2.5;
        fireworkSparks.push({
          x: centerX, y: centerY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          life: 0.8 + Math.random() * 0.2, radius: Math.random() * 1.7 + 0.7,
          color: `hsl(${hue + Math.random() * 18} 74% ${67 + Math.random() * 20}%)`
        });
      }
    }
    startAmbience();
  };
  resizeCanvas();
  if (!reducedMotion) {
    for (let i = 0; i < particleCount; i++) particles.push(addAmbientParticle());
    startAmbience();
  }
  window.addEventListener("resize", resizeCanvas, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    } else startAmbience();
  });
  if (reducedMotion) {
    drawStaticFireworks = () => {
      for (let i = 0; i < 80; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 100;
        context.fillStyle = i % 4 ? "#e7c780" : "#b87572";
        context.globalAlpha = Math.random() * 0.7 + 0.3;
        context.fillRect(width / 2 + Math.cos(angle) * radius, height / 3 + Math.sin(angle) * radius, 2, 2);
      }
      context.globalAlpha = 1;
      window.setTimeout(() => context.clearRect(0, 0, width, height), 1800);
    };
  }

  const wishButton = document.querySelector("#wish-button");
  const wishMessage = document.querySelector("#wish-message");
  wishButton.addEventListener("click", () => {
    wishMessage.hidden = false;
    wishButton.textContent = "Wish sent with love";
    wishButton.disabled = true;
    reducedMotion ? drawStaticFireworks() : launchFireworks();
  });
  document.querySelector("#finale-button").addEventListener("click", () => {
    reducedMotion ? drawStaticFireworks() : launchFireworks();
  });

  const audio = document.querySelector("#local-music");
  const musicToggle = document.querySelector("#music-toggle");
  const musicMute = document.querySelector("#music-mute");
  const volumeControl = document.querySelector("#music-volume");
  const musicStatus = document.querySelector("#music-status");
  const equalizer = document.querySelector("#music-equalizer");
  let youtubePlayer = null;
  let youtubeLoading = null;
  let usingYoutube = false;
  let savedVolume = Number(volumeControl.value);

  const setPlayingState = (playing) => {
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicToggle.setAttribute("aria-label", playing ? "Pause birthday music" : "Play birthday music");
    equalizer.classList.toggle("is-playing", playing);
    musicStatus.textContent = playing
      ? "A little music for your birthday moment."
      : usingYoutube
        ? "The soundtrack is paused. Press play whenever you like."
        : "Press play when you’re ready. Sound begins only when you choose.";
  };
  const loadYouTubeApi = () => {
    if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
    if (youtubeLoading) return youtubeLoading;
    youtubeLoading = new Promise((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error("The featured soundtrack could not be loaded.")), 12000);
      const previousCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        window.clearTimeout(timeout);
        if (typeof previousCallback === "function") previousCallback();
        resolve(window.YT);
      };
      const apiScript = document.createElement("script");
      apiScript.src = "https://www.youtube.com/iframe_api";
      apiScript.async = true;
      apiScript.onerror = () => {
        window.clearTimeout(timeout);
        reject(new Error("The featured soundtrack could not be loaded."));
      };
      document.head.append(apiScript);
    });
    return youtubeLoading;
  };
  const startYouTube = async () => {
    usingYoutube = true;
    musicStatus.textContent = "Connecting to the featured soundtrack…";
    try {
      const api = await loadYouTubeApi();
      if (youtubePlayer) {
        youtubePlayer.playVideo();
        return;
      }
      youtubePlayer = new api.Player("youtube-player", {
        videoId: "57jZJ2QpKRg",
        playerVars: { autoplay: 1, controls: 0, playsinline: 1, rel: 0, origin: window.location.origin },
        events: {
          onReady: (event) => {
            event.target.setVolume(savedVolume * 100);
            event.target.playVideo();
            setPlayingState(true);
          },
          onStateChange: (event) => setPlayingState(event.data === api.PlayerState.PLAYING),
          onError: () => {
            setPlayingState(false);
            musicStatus.textContent = "This video can’t be played here. Try the featured soundtrack link below.";
          }
        }
      });
    } catch (error) {
      setPlayingState(false);
      musicStatus.textContent = "Soundtrack unavailable right now. You can still open the featured track below.";
    }
  };
  musicToggle.addEventListener("click", async () => {
    if (usingYoutube) {
      if (youtubePlayer && youtubePlayer.getPlayerState() === window.YT.PlayerState.PLAYING) youtubePlayer.pauseVideo();
      else if (youtubePlayer) youtubePlayer.playVideo();
      else await startYouTube();
      return;
    }
    if (!audio.paused && !audio.error) {
      audio.pause();
      return;
    }
    try {
      if (!audio.getAttribute("src")) {
        const response = await fetch(audio.dataset.localSrc, { method: "HEAD" });
        if (!response.ok) throw new Error("Local birthday music is not available.");
        audio.src = audio.dataset.localSrc;
      }
      await audio.play();
      musicStatus.textContent = "A little music for your birthday moment.";
      setPlayingState(true);
    } catch {
      await startYouTube();
    }
  });
  audio.addEventListener("error", () => {
    if (audio.error) musicStatus.textContent = "Local music.mp3 isn’t included yet. Play will use the featured soundtrack instead.";
  });
  audio.addEventListener("pause", () => { if (!usingYoutube) setPlayingState(false); });
  audio.addEventListener("play", () => { if (!usingYoutube) setPlayingState(true); });
  audio.addEventListener("ended", () => { if (!usingYoutube) setPlayingState(false); });
  volumeControl.addEventListener("input", () => {
    savedVolume = Number(volumeControl.value);
    audio.volume = savedVolume;
    if (youtubePlayer && !audio.muted) youtubePlayer.setVolume(savedVolume * 100);
  });
  audio.volume = savedVolume;
  musicMute.addEventListener("click", () => {
    const muted = musicMute.getAttribute("aria-pressed") !== "true";
    audio.muted = muted;
    musicMute.setAttribute("aria-pressed", String(muted));
    musicMute.textContent = muted ? "Unmute" : "Mute";
    musicMute.setAttribute("aria-label", muted ? "Unmute music" : "Mute music");
    if (youtubePlayer) muted ? youtubePlayer.mute() : youtubePlayer.unMute();
  });

  welcomeButton.addEventListener("click", () => {
    welcomeButton.disabled = true;
    musicToggle.click();
    loader.classList.add("is-hidden");
    codeGate.hidden = false;
    welcomeScreen.classList.add("is-opening");
    window.setTimeout(() => {
      welcomeScreen.hidden = true;
      codeInput.focus();
    }, reducedMotion ? 0 : 850);
  });
})();
