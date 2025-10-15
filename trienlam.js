// Giữ header cố định khi cuộn
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 50) header.classList.add("scrolled");
  else header.classList.remove("scrolled");
});

// Khi trang load xong
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".gallery-item img");

  // Tạo modal phóng to ảnh
  const modal = document.createElement("div");
  modal.classList.add("modal");
  modal.innerHTML = `
    <span class="close">&times;</span>
    <img class="modal-img" id="modalImg">
    <div id="caption"></div>
  `;
  document.body.appendChild(modal);

  const modalImg = document.getElementById("modalImg");
  const captionText = document.getElementById("caption");
  const closeBtn = modal.querySelector(".close");

  // Khi click ảnh → hiện modal
  images.forEach(img => {
    img.addEventListener("click", () => {
      modal.classList.add("active");
      modalImg.src = img.src;
      captionText.textContent = img.alt;
    });
  });

  // Đóng modal
  closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  // Click ra ngoài cũng đóng
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
  });
});
