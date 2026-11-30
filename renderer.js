const topicEl = document.getElementById('topic');
const keywordEl = document.getElementById('keyword');
const extraEl = document.getElementById('extra');
const lengthEl = document.getElementById('length');
const resultEl = document.getElementById('result');
const statusEl = document.getElementById('status');
const generateBtn = document.getElementById('generate');
const saveBtn = document.getElementById('save');

let currentArticle = null;

function setStatus(message) { statusEl.textContent = message; }

generateBtn.addEventListener('click', async () => {
  const topic = topicEl.value.trim();
  const keyword = keywordEl.value.trim();
  if (!topic || !keyword) {
    setStatus('주제와 메인 키워드를 입력해주세요.');
    return;
  }
  setStatus('원고 생성 기능을 사용하려면 서버 측 AI 연결이 필요합니다. API 키를 앱 코드에 넣지 않도록 별도 로컬 백엔드 연결을 준비 중입니다.');
  resultEl.textContent = '아직 AI 생성 서버가 연결되지 않았습니다. API 키를 안전하게 보관할 서버 또는 로컬 백엔드가 필요합니다.';
  currentArticle = null;
  saveBtn.disabled = true;
});

saveBtn.addEventListener('click', async () => {
  if (!currentArticle) return;
  try {
    const saved = await window.blogAuto.saveArticle(currentArticle);
    setStatus('원고를 저장했습니다.\n' + saved.folder);
  } catch (error) {
    setStatus('저장 실패: ' + error.message);
  }
});

document.getElementById('naver').addEventListener('click', async () => {
  await window.blogAuto.openNaver();
  setStatus('네이버 블로그를 열었습니다. 로그인은 직접 진행해주세요.');
});