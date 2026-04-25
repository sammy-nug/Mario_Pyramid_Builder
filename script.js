const heightInput = document.getElementById("height");

// Rebuild when mode changes
document.getElementById("mode").addEventListener("change", generatePyramid);

// Rebuild when block type changes (important for Mario theme)
document.getElementById("blockType").addEventListener("change", generatePyramid);

// Press Enter to build
heightInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    generatePyramid();
  }
});

// Initial render
window.onload = () => {
  generatePyramid();
};

function generatePyramid() {
  const height = parseInt(heightInput.value);
  const blockType = document.getElementById("blockType").value;
  const mode = document.getElementById("mode").value;
  const pyramid = document.getElementById("pyramid");

  // Apply Mario background if selected
  applyMarioTheme(blockType);

  // Validation
  if (isNaN(height) || height < 1 || height > 20) {
    alert("Please enter a height between 1 and 20");
    return;
  }

  pyramid.innerHTML = "";

  for (let i = 1; i <= height; i++) {
    const row = document.createElement("div");
    row.classList.add("row");

    if (mode === "single") {
      for (let j = 0; j < height - i; j++) {
        const space = document.createElement("div");
        space.classList.add("block");
        space.style.visibility = "hidden";
        row.appendChild(space);
      }

      for (let j = 0; j < i; j++) {
        row.appendChild(createBlock(blockType, j));
      }

    } else {
      for (let j = 0; j < height - i; j++) {
        const space = document.createElement("div");
        space.classList.add("block");
        space.style.visibility = "hidden";
        row.appendChild(space);
      }

      for (let j = 0; j < i; j++) {
        row.appendChild(createBlock(blockType, j));
      }

      // Gap
      for (let j = 0; j < 2; j++) {
        const gap = document.createElement("div");
        gap.classList.add("block");
        gap.style.visibility = "hidden";
        row.appendChild(gap);
      }

      for (let j = 0; j < i; j++) {
        row.appendChild(createBlock(blockType, j));
      }
    }

    pyramid.appendChild(row);
  }
}

// Block creator with animation + sound
function createBlock(type, delayIndex) {
  const block = document.createElement("div");
  block.classList.add("block", type);

  const sound = document.getElementById("buildSound");

  block.style.opacity = "0";

  setTimeout(() => {
    block.style.transition = "0.3s";
    block.style.opacity = "1";

    if (delayIndex % 2 === 0) {
      sound.currentTime = 0;
      sound.play();
    }

  }, 50 * delayIndex);

  return block;
}

// Theme toggle
function toggleTheme() {
  document.body.classList.toggle("light");
}

// Mario background handler
function applyMarioTheme(type) {
  if (type === "mario") {
    document.body.classList.add("mario-bg");
  } else {
    document.body.classList.remove("mario-bg");
  }
}