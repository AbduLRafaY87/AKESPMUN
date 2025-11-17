// Fade-out loader after DOM content loads
document.addEventListener("DOMContentLoaded", function () {
    const loaderWrapper = document.querySelector(".loader-wrapper");
    loaderWrapper.style.opacity = 0;
    setTimeout(() => {
      loaderWrapper.style.display = "none";
    }, 2000); // Wait for fade-out transition
  });