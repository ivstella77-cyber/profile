// 한국어 / 일본어 화면 문구 모음 (일본어 문장은 나중에 자유롭게 수정 가능)
const translations = {
  ko: {
    pageTitle: '김효은 | 자기소개',
    name: '김효은',
    intro: '일본어과 신입생 · 매일 조금씩 배우고 만드는 중입니다.',
    interestsTitle: '관심 분야',
    card1Title: '웹 개발',
    card1Desc: '누구나 쉽고 편하게 쓸 수 있는 깔끔한 화면과 기능을 만드는 데 관심이 있어요.',
    card2Title: '인공지능',
    card2Desc: 'AI 에이전트를 활용해 개발 효율을 높이고 새로운 아이디어를 실험해 보고 있어요.',
    card3Title: '게임',
    card3Desc: '직접 움직이고 반응하는 인터랙티브한 화면과 게임 로직 구현에 흥미가 있어요.',
    goalsTitle: '올해 목표',
    goal1: 'HTML, CSS, JavaScript 기초 익히기',
    goal2: 'Git과 GitHub로 프로젝트 관리하기',
    goal3: '나만의 첫 웹 프로젝트 완성하기',
    goal4: '알고리즘 문제 하루 1개씩 풀기',
    goal5: '일본어(JLPT) 꾸준히 공부하기',
    themeDark: '다크모드',
    themeLight: '라이트모드',
    copyright: '© 2026 김효은. Built with HTML, CSS & JS.',
  },
  ja: {
    pageTitle: 'キム・ヒョウン | 自己紹介',
    name: 'キム・ヒョウン',
    intro: '日本語学科の新入生 · 毎日少しずつ学んでいます。',
    interestsTitle: '興味のある分野',
    card1Title: 'Web開発',
    card1Desc: '使いやすくきれいな画面や機能を作ることに興味があります。',
    card2Title: '人工知能',
    card2Desc: 'AIエージェントを活用した開発に興味があります。',
    card3Title: 'ゲーム',
    card3Desc: '動きのある画面やゲームづくりに興味があります。',
    goalsTitle: '今年の目標',
    goal1: 'HTML・CSS・JavaScriptの基礎を学ぶ',
    goal2: 'GitとGitHubでプロジェクトを管理する',
    goal3: '初めてのWebサイトを完成させる',
    goal4: 'アルゴリズム問題を毎日1問解く',
    goal5: '日本語（JLPT）をコツコツ勉強する',
    themeDark: 'ダークモード',
    themeLight: 'ライトモード',
    copyright: '© 2026 キム・ヒョウン. Built with HTML, CSS & JS.',
  },
};

const langToggleButton = document.getElementById('langToggle');
const themeToggleButton = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeText = document.getElementById('themeText');
const langLabels = document.querySelectorAll('[data-lang-label]');
const goalCheckboxes = document.querySelectorAll('input[data-goal]');

// 저장된 설정이 있으면 불러오고, 없으면 기본값 사용
let currentLang = localStorage.getItem('profileLang') || 'ko';
let currentTheme = localStorage.getItem('profileTheme') || 'light';

// 다크모드/라이트모드를 화면과 버튼에 반영
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('profileTheme', theme);

  const dict = translations[currentLang];
  if (theme === 'dark') {
    themeIcon.textContent = '☀️';
    themeText.textContent = dict.themeLight;
  } else {
    themeIcon.textContent = '🌙';
    themeText.textContent = dict.themeDark;
  }
}

// 선택한 언어에 맞게 모든 텍스트를 교체
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.setAttribute('lang', lang);
  localStorage.setItem('profileLang', lang);

  const dict = translations[lang];
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    if (dict[key]) {
      element.textContent = dict[key];
    }
  });

  // 버튼 안의 활성 언어 표시 갱신
  langLabels.forEach((label) => {
    const isActive = label.getAttribute('data-lang-label') === lang;
    label.classList.toggle('active', isActive);
  });

  // 언어에 맞춰 다크모드 버튼 문구도 업데이트
  applyTheme(currentTheme);
}

// 체크리스트 상태를 localStorage에 저장하고 불러오기
function loadGoalStates() {
  const saved = JSON.parse(localStorage.getItem('profileGoals') || '{}');
  goalCheckboxes.forEach((checkbox) => {
    const goalId = checkbox.getAttribute('data-goal');
    if (typeof saved[goalId] === 'boolean') {
      checkbox.checked = saved[goalId];
    }
  });
}

function saveGoalStates() {
  const state = {};
  goalCheckboxes.forEach((checkbox) => {
    const goalId = checkbox.getAttribute('data-goal');
    state[goalId] = checkbox.checked;
  });
  localStorage.setItem('profileGoals', JSON.stringify(state));
}

// 버튼 클릭 이벤트 연결
langToggleButton.addEventListener('click', () => {
  applyLanguage(currentLang === 'ko' ? 'ja' : 'ko');
});

themeToggleButton.addEventListener('click', () => {
  applyTheme(currentTheme === 'light' ? 'dark' : 'light');
});

goalCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener('change', saveGoalStates);
});

// 초기 화면 적용
loadGoalStates();
applyLanguage(currentLang);
