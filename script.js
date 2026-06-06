document.getElementById("openCardBtn").addEventListener("click", () => {
    document.getElementById("intro-screen").style.display = "none";
    const container = document.getElementById("card-container");
    container.style.display = "flex";
  
    setTimeout(() => {
      container.classList.add("card-open");
    }, 100);
  });
  
  // Floating hearts
  const heartsContainer = document.querySelector('.hearts');
  
  function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (3 + Math.random() * 2) + 's';
    heart.style.opacity = Math.random();
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }
  setInterval(createHeart, 400);
  
  // Gift button logic
  document.getElementById("giftBtn").addEventListener("click", () => {
    const cardContainer = document.getElementById("card-container");
    tulipField.innerHTML = ""; // Clear previous tulips
  
    // Hide the notebook card
    const notebookCard = document.getElementById("notebook-card");
    notebookCard.style.display = "none";
  });