const quoteText = document.getElementById('quoteText');
const personalityTag = document.getElementById('personalityTag');
const styleTag = document.getElementById('styleTag');
const characterName = document.getElementById('characterName');
const intensity = document.getElementById('intensity');
const intensityValue = document.getElementById('intensityValue');
const meterScore = document.getElementById('meterScore');
const meterFill = document.getElementById('meterFill');
const historyList = document.getElementById('historyList');
const toast = document.getElementById('toast');

let personality = '曖昧型';
let style = '幽默';
let history = [];

const quoteBank = {
  '曖昧型': {
    '幽默': [
      '我不是不回你，是在讓你學會期待。',
      '我不冷，我只是不知道要先暖哪條聊天紀錄。',
      '關注人很多，回你是特權。只是特權今天沒來。',
      '我們不像戀人，也不像朋友，更像限時消息。'
    ],
    '高冷': [
      '有些人是收藏，有些人是已讀不回。',
      '我不是曖昧，我只是把可能性存進草稿。',
      '你說得對，我現在很忙，忙著不說明。'
    ],
    '毒舌': [
      '你不是沒被重視，你只是把對話進度條拉得太慢。',
      '我的曖昧不是難懂，是你不願意承認答案。',
      '別再猜了，我連自己都不知道這段在幹嘛。'
    ]
  },
  '冷淡型': {
    '幽默': [
      '我不是冷，我只是把熱情放在飛航模式。',
      '這不是冷戰，是語音被我設成靜音。',
      '你的訊息很可愛，就像通知一樣有存在感。'
    ],
    '高冷': [
      '不回不是態度，是能力之外的判斷。',
      '保持距離，是我最穩定的承諾。',
      '有些關係，退出不需要公告。'
    ],
    '毒舌': [
      '你期待的關心，不在我的顯示區域。',
      '別把我的沉默當成謎題，你只是沒有答案。',
      '我不需要壞，只需要把話說得剛好冷。'
    ]
  },
  '嘴硬型': {
    '幽默': [
      '我才沒在等你，手機只是剛好一直對著螢幕。',
      '不會想你，但會在晚餐選項裡出現你。',
      '我不是心軟，我只是滑到你訊息時手指失守。'
    ],
    '高冷': [
      '我沒改變，只是你終於看清原本的我。',
      '嘴上說不要，打字速度比誰都快。',
      '放不下的人，從來不會承認自己還掛著。'
    ],
    '毒舌': [
      '你猜，我說不在意就是不在意。真的猜錯了。',
      '嘴硬的人，通常只是在等一個台階。',
      '別拆穿我，我的體面只剩這句了。'
    ]
  }
};

const names = {
  '曖昧型': '曖昧學長',
  '冷淡型': '冷淡顧問',
  '嘴硬型': '嘴硬隊友'
};

function updateMeter() {
  const value = Number(intensity.value);
  intensityValue.textContent = value;
  meterScore.textContent = value;
  meterFill.style.width = `${value}%`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 1600);
}

function renderHistory() {
  historyList.innerHTML = '';
  history.slice(0, 3).forEach(text => {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.textContent = text;
    historyList.appendChild(item);
  });
}

function generateQuote() {
  const bank = quoteBank[personality][style];
  let next = bank[Math.floor(Math.random() * bank.length)];
  const score = Number(intensity.value);

  if (score >= 82 && !next.includes('責任比例')) {
    next = `「${next}」責任比例先別找我。`;
  } else if (score <= 28) {
    next = `${next} 只是有點社恐。`;
  }

  quoteText.textContent = next;
  personalityTag.textContent = personality;
  styleTag.textContent = `${style}語氣`;
  characterName.textContent = names[personality];

  history = [next, ...history.filter(item => item !== next)].slice(0, 6);
  renderHistory();

  const saveButton = document.querySelector('.save-button');
  saveButton.classList.remove('saved');
  saveButton.textContent = '收藏';
}

document.querySelectorAll('.segment').forEach(button => {
  button.addEventListener('click', () => {
    personality = button.dataset.personality;
    document.querySelectorAll('.segment').forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-checked', String(active));
    });
    generateQuote();
  });
});

document.querySelectorAll('.style-chip').forEach(button => {
  button.addEventListener('click', () => {
    style = button.dataset.style;
    document.querySelectorAll('.style-chip').forEach(item => item.classList.toggle('active', item === button));
    generateQuote();
  });
});

intensity.addEventListener('input', updateMeter);
document.getElementById('generateButton').addEventListener('click', generateQuote);

document.getElementById('copyButton').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(quoteText.textContent);
    showToast('已複製語錄');
  } catch {
    showToast('複製失敗');
  }
});

document.getElementById('saveButton').addEventListener('click', event => {
  const button = event.currentTarget;
  button.classList.toggle('saved');
  button.textContent = button.classList.contains('saved') ? '已收藏' : '收藏';
  showToast(button.classList.contains('saved') ? '已加入收藏' : '已取消收藏');
});

document.getElementById('clearButton').addEventListener('click', () => {
  history = [];
  renderHistory();
  showToast('已清除紀錄');
});

updateMeter();
renderHistory();
