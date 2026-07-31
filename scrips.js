// HTMLから要素を取得
const titleElement = document.getElementById('title');
const buttonElement = document.getElementById('btn');

// ボタンをクリックした時のイベント設定
buttonElement.addEventListener('click', () => {
  if (titleElement.textContent === 'Hello World!') {
    titleElement.textContent = 'こんにちは、世界！';
  } else {
    titleElement.textContent = 'Hello World!';
  }
});