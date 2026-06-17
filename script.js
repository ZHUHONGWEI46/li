const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const messages = [
  "频道播报：李东阳信号已进入高清但离谱状态。",
  "系统提示：抽象指数上升，请保持正常围观。",
  "突发插播：今日帅气数据上传成功，缓存略有闪烁。",
  "信号检测：人类样本识别成功，频道继续运行。",
  "技术说明：本页面出现的雪花点属于节目效果。"
];

const revealTargets = document.querySelectorAll("[data-reveal]");
const hero = document.querySelector(".hero");
const toast = document.querySelector("#broadcastToast");
const broadcastButton = document.querySelector("#broadcastButton");
const calibrateButton = document.querySelector("#calibrateButton");
const signalStatus = document.querySelector("#signalStatus");
const photoCards = document.querySelectorAll(".photo-card");

let toastTimer;
let calibrationTimer;

function showBroadcast(message) {
  if (!toast) return;

  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3600);
}

function randomMessage() {
  return messages[Math.floor(Math.random() * messages.length)];
}

function setupReveal() {
  if (!revealTargets.length) return;

  if (!("IntersectionObserver" in window)) {
    revealTargets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealTargets.forEach((target) => observer.observe(target));
}

function setupHeroParallax() {
  if (!hero || prefersReducedMotion) return;

  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    hero.style.setProperty("--mx", `${x * 18}px`);
    hero.style.setProperty("--my", `${y * 18}px`);
  });

  hero.addEventListener("pointerleave", () => {
    hero.style.setProperty("--mx", "0px");
    hero.style.setProperty("--my", "0px");
  });
}

function setupPhotoReveal() {
  if (!photoCards.length) return;

  photoCards.forEach((card, index) => {
    card.style.setProperty("--photo-order", index);
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    photoCards.forEach((card) => card.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.22 }
  );

  photoCards.forEach((card) => observer.observe(card));
}

function setupBroadcasts() {
  broadcastButton?.addEventListener("click", () => {
    showBroadcast(randomMessage());
  });

  if (!prefersReducedMotion) {
    window.setTimeout(() => showBroadcast("自动播报：李东阳频道连接成功。"), 1400);
  }
}

function setupCalibration() {
  calibrateButton?.addEventListener("click", () => {
    window.clearTimeout(calibrationTimer);
    document.body.classList.add("is-calibrating");
    calibrateButton.disabled = true;

    if (signalStatus) {
      signalStatus.textContent = "过载恢复中";
    }

    showBroadcast("正在校准李东阳信号：请稍等，抽象波形正在变得更离谱。");

    calibrationTimer = window.setTimeout(() => {
      document.body.classList.remove("is-calibrating");
      calibrateButton.disabled = false;

      if (signalStatus) {
        signalStatus.textContent = "公开运行";
      }

      showBroadcast("校准完成：频道恢复公开运行，围观体验提升 17%。");
    }, 3200);
  });
}

setupReveal();
setupHeroParallax();
setupPhotoReveal();
setupBroadcasts();
setupCalibration();
