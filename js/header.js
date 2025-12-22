document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("hamburger");
  const menu = document.getElementById("spMenu");
  const closeBtn = document.getElementById("spMenuClose");
  if (!btn || !menu) return;

  const open = () => {
    menu.classList.add("is-open");
    btn.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-hidden", "false");
    document.documentElement.style.overflow = "hidden";
  };

  const close = () => {
    menu.classList.remove("is-open");
    btn.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-hidden", "true");
    document.documentElement.style.overflow = "";
  };

  btn.addEventListener("click", () => {
    menu.classList.contains("is-open") ? close() : open();
  });

  closeBtn?.addEventListener("click", close);

  // ESCで閉じる
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      close();
    }
  });

  // メニュー内リンクを押したら閉じる
  menu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", close);
  });

  /* =========================
     画面幅が広くなったら閉じる
  ========================= */
  const bp = window.matchMedia("(min-width: 901px)");

  const handleBp = (e) => {
    if (e.matches) {
      close();
    }
  };

  // 初回チェック
  handleBp(bp);

  // 監視
  if (bp.addEventListener) {
    bp.addEventListener("change", handleBp);
  } else {
    bp.addListener(handleBp); // Safari旧対策
  }
});
document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.header-wrap__hero .d');
  if (!items.length) return;

  const baseDelay = 280; // 1枚ごとの遅延(ms) ←速さはここ
  items.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('is-show');
    }, i * baseDelay);
  });
});
