const quotes = [
  { quote: "성공은 준비와 기회가 만나는 곳에서 탄생한다.", author: "보비 언서" },
  { quote: "행동은 모든 성공의 기본 열쇠다.", author: "파블로 피카소" },
  { quote: "포기하지 마라. 위대한 일은 시간이 걸린다.", author: "익명" },
  { quote: "어제와 똑같이 살면서 다른 미래를 기대할 수는 없다.", author: "아인슈타인" },
  { quote: "시작이 반이다.", author: "아리스토텔레스" },
  { quote: "자신을 이기는 자가 가장 강한 자다.", author: "노자" },
  { quote: "문제는 목표가 아니라 실행이다.", author: "토니 로빈스" },
  { quote: "작은 습관이 큰 변화를 만든다.", author: "제임스 클리어" },
  { quote: "배움에는 끝이 없다.", author: "미켈란젤로" },
  { quote: "두려움 너머에 성장이 있다.", author: "로빈 샤르마" },
  { quote: "오늘 할 수 있는 일을 내일로 미루지 마라.", author: "벤저민 프랭클린" },
  { quote: "꿈꾸는 만큼 이루어진다.", author: "요한 볼프강 폰 괴테" }
];

const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const newQuoteButton = document.getElementById("new-quote");
const copyQuoteButton = document.getElementById("copy-quote");

function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const selected = quotes[randomIndex];
  quoteEl.textContent = `"${selected.quote}"`;
  authorEl.textContent = `- ${selected.author}`;
}

async function copyCurrentQuote() {
  if (!quoteEl.textContent || !authorEl.textContent) {
    return;
  }

  const fullText = `${quoteEl.textContent} ${authorEl.textContent}`;
  try {
    await navigator.clipboard.writeText(fullText);
    copyQuoteButton.textContent = "복사 완료!";
    setTimeout(() => {
      copyQuoteButton.textContent = "복사";
    }, 1200);
  } catch (error) {
    copyQuoteButton.textContent = "복사 실패";
    setTimeout(() => {
      copyQuoteButton.textContent = "복사";
    }, 1200);
  }
}

newQuoteButton.addEventListener("click", showRandomQuote);
copyQuoteButton.addEventListener("click", copyCurrentQuote);

showRandomQuote();
