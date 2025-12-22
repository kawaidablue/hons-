document.addEventListener('DOMContentLoaded', () => {
    const listWrap = document.querySelector('.mainvisual-wrap__body__main');
    const pager = document.querySelector('.pager');
    if (!listWrap || !pager) return;
  
    const prevBtn = pager.querySelector('[data-action="prev"]');
    const nextBtn = pager.querySelector('[data-action="next"]');
    const numList = pager.querySelector('.pager__list');
  
    const perPage = 9;
    const maxNums = 3; // ←最大3つ（4なら3,4,5）
  
    const cards = Array.from(listWrap.querySelectorAll('.mainvisual-wrap__body__item'));
  
    const totalPages = Math.ceil(cards.length / perPage);
    let currentPage = 1;
  
    if (totalPages <= 1) {
      pager.style.display = 'none';
      return;
    }
    pager.style.display = '';
  
    // ====== ページの中身を描画 ======
    function renderPage(page) {
      listWrap.innerHTML = '';
      const start = (page - 1) * perPage;
      const end = start + perPage;
      cards.slice(start, end).forEach(card => listWrap.appendChild(card));
    }
  
    // ✅ 最大3つだけ番号を作る（毎回作り直す）
    function buildNumbers() {
      if (!numList) return;
      numList.innerHTML = '';
  
      const half = Math.floor(maxNums / 2); // 3なら1
      let start = currentPage - half;
      let end = currentPage + half;
  
      // 左端補正
      if (start < 1) {
        start = 1;
        end = Math.min(totalPages, start + maxNums - 1);
      }
  
      // 右端補正
      if (end > totalPages) {
        end = totalPages;
        start = Math.max(1, end - maxNums + 1);
      }
  
      for (let p = start; p <= end; p++) {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pager__num';
        btn.textContent = p;
        btn.dataset.page = String(p);
        btn.setAttribute('aria-label', `${p}ページへ`);
        btn.classList.toggle('is-active', p === currentPage);
        btn.setAttribute('aria-current', p === currentPage ? 'page' : 'false');
        li.appendChild(btn);
        numList.appendChild(li);
      }
    }
  
    // ====== UI更新（矢印 disabled + 番号作り直し） ======
    function updateUI() {
      if (prevBtn) prevBtn.disabled = currentPage === 1;
      if (nextBtn) nextBtn.disabled = currentPage === totalPages;
  
      // ✅ ここで毎回番号を作り直す（←ここに置く）
      buildNumbers();
    }
  
    // ✅ ふわっと切替＋少し上にスクロール（←ここに置く）
    function goTo(page) {
      const next = Math.max(1, Math.min(totalPages, page));
      if (next === currentPage) return;
  
      // ① フェードアウト開始
      listWrap.classList.add('is-fadeout');
  
      // ② フェードアウトが終わったら入れ替え → スクロール → フェードイン
      const DURATION = 300; // CSSのtransitionと合わせる
      setTimeout(() => {
        currentPage = next;
        renderPage(currentPage);
        updateUI();
  
        requestAnimationFrame(() => {
          // 少し上に見せたい（見出しが見えるように）
          const offset = 110;
          const y = listWrap.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: y, behavior: 'smooth' });
  
          // フェードイン
          listWrap.classList.remove('is-fadeout');
        });
      }, DURATION);
    }
  
    // ====== クリック処理 ======
    pager.addEventListener('click', (e) => {
      const numBtn = e.target.closest('.pager__num');
      if (numBtn) {
        goTo(Number(numBtn.dataset.page));
        return;
      }
  
      const arrow = e.target.closest('.pager__arrow');
      if (!arrow) return;
  
      const act = arrow.dataset.action;
      if (act === 'prev') goTo(currentPage - 1);
      if (act === 'next') goTo(currentPage + 1);
    });
  
    // ====== 初期化 ======
    renderPage(currentPage);
    updateUI();
  });
  