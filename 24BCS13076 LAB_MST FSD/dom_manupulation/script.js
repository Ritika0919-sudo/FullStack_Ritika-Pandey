const output = document.getElementById('output');
const changeBtn = document.getElementById('changeBtn');

changeBtn.addEventListener('click', () => {
  output.textContent = 'Welcome to JavaScript DOM Manipulation';
  output.style.color = 'blue';
  output.style.fontSize = '24px';
});
