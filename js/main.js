import { runRandomAnimation } from './animations.js';

const nameInput = document.getElementById('name-input');
const greetBtn = document.getElementById('greet-btn');
const greetingOutput = document.getElementById('greeting-output');
const animationContainer = document.getElementById('animation-container');

if (!nameInput || !greetBtn || !greetingOutput || !animationContainer) {
  console.error('Greeting app: required DOM elements not found');
} else {
  greetBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const displayName = name || 'there';
    greetingOutput.textContent = `Hello, ${displayName}!`;
    runRandomAnimation(animationContainer);
  });
}
