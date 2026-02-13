onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };
  const nextBtn = document.getElementById("nextBtn");

// Show button after 8 seconds
setTimeout(() => {
    nextBtn.style.display = "block";
}, 8000);
