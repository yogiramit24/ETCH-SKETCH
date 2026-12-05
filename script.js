const container = document.getElementById('container');
const resizeBtn = document.getElementById('resizeBtn');

// Helper: Generate random RGB color string
function getRandomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

// Create an N x N grid inside #container
function createGrid(size) {
  // Clear existing grid squares
  container.innerHTML = '';

  const squareSizePercentage = 100 / size;
  const totalSquares = size * size;

  for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement('div');
    square.classList.add('grid-square');

    // Flexbox sizing so exactly `size` squares fit per row
    square.style.flex = `0 0 ${squareSizePercentage}%`;
    square.style.height = `${squareSizePercentage}%`;

    // Track hover count for progressive darkening (0 to 10)
    square.dataset.interactions = 0;

    square.addEventListener('mouseover', () => {
      let interactions = Number(square.dataset.interactions);

      if (interactions < 10) {
        interactions += 1;
        square.dataset.interactions = interactions;

        // Extra Credit 1: Random RGB color on first hover
        if (interactions === 1) {
          square.style.backgroundColor = getRandomRGB();
        }

        // Extra Credit 2: Increase opacity by 10% per interaction
        square.style.opacity = interactions * 0.1;
      }
    });

    container.appendChild(square);
  }
}

// Prompt user for new grid size (max 100)
resizeBtn.addEventListener('click', () => {
  const userInput = prompt('Enter number of squares per side (1 - 100):');
  if (userInput === null) return; // User clicked Cancel

  const newSize = parseInt(userInput, 10);

  if (isNaN(newSize) || newSize < 1 || newSize > 100) {
    alert('Please enter a valid number between 1 and 100.');
    return;
  }

  createGrid(newSize);
});

// Initialize default 16x16 grid on page load

