document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  const overlay = document.getElementById("workOverlay");
  const closeBtn = overlay.querySelector(".work-close");

  const workImage = document.getElementById("workImage");
  const workTitle = document.getElementById("workTitle");
  const workCategory = document.getElementById("workCategory");

  function openModal(card) {
    workImage.src = card.dataset.work;
    workTitle.textContent = card.dataset.title;
    workCategory.textContent = card.dataset.category;

    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    // 다음 작품 열 때 깔끔하게
    workImage.src = "";
    workTitle.textContent = "";
    workCategory.textContent = "";
  }

  // 카드 클릭 시 열기
  cards.forEach(card => {
    card.addEventListener("click", () => openModal(card));
  });

  // 닫기 버튼
  closeBtn.addEventListener("click", closeModal);

  // 바깥(검은 배경) 클릭 시 닫기
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  // ESC 키로 닫기
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("active")) {
      closeModal();
    }
  });
});
