import questions, { QUESTION_BANK_META } from './questions.js';

const app = document.querySelector('#app');
const topicOrder = QUESTION_BANK_META.topics.map((topic) => topic.id);
const topicById = Object.fromEntries(QUESTION_BANK_META.topics.map((topic) => [topic.id, topic]));
const topicShort = {
  STATE: 'Nhà nước',
  LAW: 'Pháp luật',
  LIABILITY: 'Vi phạm & trách nhiệm',
  CONSTITUTION: 'Hiến pháp',
  LABOR: 'Lao động',
  CRIMINAL: 'Hình sự',
  CIVIL: 'Dân sự & gia đình'
};
const letters = ['A', 'B', 'C', 'D', 'E'];
const QUESTION_COUNT = 50;
const EXAM_SECONDS = 60 * 60;

let settings = { timed: true };
let session = null;
let timerHandle = null;

const icon = (name, size = 18) => {
  const paths = {
    scales: '<path d="M12 3v18M5 7h14M7 7l-4 7h8L7 7Zm10 0-4 7h8l-4-7ZM8 21h8"/>',
    play: '<path d="m8 5 12 7-12 7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5m6 6-6-6 6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    x: '<path d="m18 6-12 12M6 6l12 12"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    alert: '<path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 4h.01"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20M8 7h8m-8 4h8"/>',
    trophy: '<path d="M8 21h8m-4-4v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4m9-6h3v2a4 4 0 0 1-4 4"/>',
    chart: '<path d="M4 19V5m0 14h17M8 15l3-4 3 2 5-7"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.info}</svg>`;
};

const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const shuffle = (input) => {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
};

function stopTimer() {
  if (timerHandle) window.clearInterval(timerHandle);
  timerHandle = null;
}

function renderHome() {
  stopTimer();
  session = null;

  const categoryCounts = QUESTION_BANK_META.topics.map((topic) => ({
    ...topic,
    short: topicShort[topic.id] || topic.title
  }));

  app.innerHTML = `
    <header class="topbar">
      <a class="brand" href="#home" aria-label="LuậtLab trang chủ">
        <span class="brand-mark">${icon('scales', 23)}</span>
        <span><span class="brand-name">LUẬTLAB</span><span class="brand-sub">TDTU · PHÁP LUẬT ĐẠI CƯƠNG</span></span>
      </a>
      <div class="topbar-right"><span class="eyebrow-pill"><i class="pulse-dot"></i> Ôn tập cuối kỳ · TDTU</span></div>
    </header>

    <section class="hero">
      <div class="hero-copy">
        <div class="kicker">Introduction to law · Final review</div>
        <h1>Vững kiến thức, <span class="gradient-word">tự tin cuối kỳ.</span></h1>
        <p class="hero-lede">Ngân hàng 219 câu trắc nghiệm được trích từ tài liệu ôn tập Pháp luật đại cương cuối kỳ bạn gửi. Có thể luyện đề trộn, ôn toàn bộ ngân hàng hoặc luyện riêng từng nhóm chủ đề.</p>
        <div class="hero-tags"><span>219 câu hỏi</span><span>7 nhóm chủ đề</span><span>Đáp án tô xanh theo PDF</span><span>20 câu có cảnh báo cập nhật</span></div>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="orbit-card law-orbit">
          <div class="orbit-lines"></div><div class="orbit-path"></div>
          <span class="orbit-label label-a">NHÀ NƯỚC</span><span class="orbit-label label-b">PHÁP LUẬT</span><span class="orbit-label label-c">QUYỀN & NGHĨA VỤ</span><span class="orbit-label label-d">TRÁCH NHIỆM</span>
          <div class="node node-main">${icon('scales', 31)}</div>
          <div class="node node-small node-a">${icon('book', 20)}</div>
          <div class="node node-small node-b">${icon('shield', 20)}</div>
          <div class="node node-small node-c">${icon('layers', 20)}</div>
          <div class="node node-small node-d">${icon('target', 20)}</div>
        </div>
        <div class="float-chip">219 QUESTIONS<small>Ngân hàng cuối kỳ</small></div>
      </div>
    </section>

    <section aria-labelledby="setup-title">
      <div class="section-heading"><div><h2 id="setup-title">Chọn cách ôn tập</h2><p>Đề trộn có 50 câu; ôn toàn bộ và ôn theo chủ đề không giới hạn số câu.</p></div><span class="source-pill">${icon('shield', 13)} Học tập cá nhân</span></div>
      <div class="setup-layout">
        <div class="panel setup-panel">
          <div class="panel-title"><span class="panel-icon">${icon('book', 17)}</span> Kho đề Pháp luật đại cương cuối kỳ</div>
          <div class="mode-grid">
            <button class="mode-card active" id="start-exam" type="button">
              <span class="mode-symbol">📝</span><strong>Đề ngẫu nhiên 50 câu</strong>
              <small>Trộn câu hỏi từ toàn bộ ngân hàng, không lặp trong cùng lượt. Có thể chọn 60 phút hoặc không giới hạn.</small>
              <span class="mode-meta">50 CÂU · CÓ CHẤM ĐIỂM</span>
            </button>
            <button class="mode-card" id="start-all" type="button">
              <span class="mode-symbol">📚</span><strong>Ôn toàn bộ ngân hàng</strong>
              <small>Làm hết 219 câu theo thứ tự ngẫu nhiên, không giới hạn thời gian. Phù hợp để rà soát toàn bộ nội dung.</small>
              <span class="mode-meta">219 CÂU · KHÔNG GIỚI HẠN</span>
            </button>
          </div>
          <div class="setup-divider"></div>
          <div class="time-row">
            <div class="time-label"><strong>Thời gian cho đề 50 câu</strong><span>Đây là tùy chọn luyện tập, không khẳng định thời lượng thi chính thức.</span></div>
            <div class="segmented" role="group" aria-label="Chọn thời gian làm bài">
              <button type="button" data-time="timed" class="${settings.timed ? 'active' : ''}">60 phút</button>
              <button type="button" data-time="untimed" class="${!settings.timed ? 'active' : ''}">Không giới hạn</button>
            </div>
          </div>
          <p class="fine-print">Chọn đáp án để xem đối chiếu với phương án được tô xanh trong PDF · Có thể nộp bài sớm</p>
        </div>
        <aside class="panel info-panel">
          <div><h3>Thông tin ngân hàng:</h3><p>Ôn theo tài liệu cuối kỳ bạn đã cung cấp.</p></div>
          <div class="info-stat-grid">
            <div class="info-stat"><b>${questions.length}</b><span>Câu trong kho</span></div>
            <div class="info-stat"><b>50</b><span>Câu / đề trộn</span></div>
            <div class="info-stat"><b>07</b><span>Nhóm chủ đề</span></div>
            <div class="info-stat"><b>43</b><span>Trang PDF nguồn</span></div>
          </div>
          <div class="info-foot">${icon('info', 14)} <span>Đáp án được lấy theo phương án tô màu xanh trong PDF. Đây là tài liệu ôn tập do bạn cung cấp, không phải đề thi hay khóa đáp án chính thức của TDTU.</span></div>
        </aside>
      </div>
    </section>

    <section class="coverage-section">
      <div class="section-heading"><div><h2>Ôn tập theo nhóm chủ đề</h2><p>Nhóm được sắp xếp theo nội dung câu hỏi; PDF nguồn không chia sẵn thành các chương này.</p></div></div>
      <div class="chapter-grid">
        ${categoryCounts.map((item, index) => `
          <article class="chapter-card">
            <span class="chapter-number">NHÓM 0${index + 1}</span>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.description)}</p>
            <div class="chapter-bottom"><span>Trong ngân hàng</span><strong>${item.count} câu</strong></div>
            <button class="topic-start-button" type="button" data-topic="${item.id}">Ôn chủ đề ${icon('arrow', 13)}</button>
          </article>
        `).join('')}
      </div>
      <div class="disclaimer">${icon('info', 15)} <span><strong>Lưu ý về tài liệu và đáp án:</strong> Ngân hàng gồm 219 câu trích từ PDF. Đáp án được giữ theo phương án tô xanh trong tài liệu, không tự thay bằng đáp án pháp luật khác. Một số câu sử dụng văn bản cũ hoặc có nội dung cần cập nhật; website sẽ hiện cảnh báo ngay tại câu tương ứng. Câu 188 bị thiếu nhãn và bị cắt phần cuối lựa chọn D nên đã được đánh dấu riêng. Hãy ưu tiên đề cương, slide và hướng dẫn của giảng viên cho học kỳ hiện tại. Đây không phải tư vấn pháp lý.</span></div>
    </section>

    <footer class="footer"><span>LUẬTLAB · PHÁP LUẬT ĐẠI CƯƠNG</span><span>Website tự học · Không cần tài khoản</span></footer>
  `;

  app.querySelectorAll('[data-time]').forEach((button) => button.addEventListener('click', () => {
    settings.timed = button.dataset.time === 'timed';
    renderHome();
  }));
  app.querySelector('#start-exam').addEventListener('click', startExam);
  app.querySelector('#start-all').addEventListener('click', startAllQuestions);
  app.querySelectorAll('[data-topic]').forEach((button) => button.addEventListener('click', () => startTopic(button.dataset.topic)));
}

function beginSession(list, label, mode, timed, topicKey = null) {
  const questionsForSession = [...list];
  session = {
    questions: questionsForSession,
    label,
    mode,
    topicKey,
    index: 0,
    answers: Array(questionsForSession.length).fill(null),
    timed,
    remainingSeconds: timed ? EXAM_SECONDS : null,
    startedAt: Date.now(),
    deadlineAt: timed ? Date.now() + EXAM_SECONDS * 1000 : null,
    timeExpired: false,
    result: null
  };
  renderExam();
  if (session.timed) timerHandle = window.setInterval(tickTimer, 1000);
}

function startExam() {
  const list = shuffle(questions).slice(0, Math.min(QUESTION_COUNT, questions.length));
  beginSession(list, 'Đề ngẫu nhiên · 50 câu', 'random', settings.timed);
}

function startAllQuestions() {
  beginSession(shuffle(questions), `Ôn toàn bộ · ${questions.length} câu`, 'all', false);
}

function startTopic(topicKey) {
  const selectedTopic = topicById[topicKey];
  if (!selectedTopic) return;
  const list = shuffle(questions.filter((question) => question.chapter === topicKey));
  beginSession(list, `${selectedTopic.title} · ${list.length} câu`, 'topic', false, topicKey);
}

function restartCurrentSession() {
  if (!session) return;
  if (session.mode === 'all') return startAllQuestions();
  if (session.mode === 'topic') return startTopic(session.topicKey);
  return startExam();
}

function tickTimer() {
  if (!session || session.result || !session.timed) return;
  session.remainingSeconds = Math.max(0, Math.ceil((session.deadlineAt - Date.now()) / 1000));
  const timer = document.querySelector('#timer-value');
  const chip = document.querySelector('#timer-chip');
  if (timer) timer.textContent = formatTime(Math.max(0, session.remainingSeconds));
  if (chip) chip.classList.toggle('urgent', session.remainingSeconds <= 300);
  if (session.remainingSeconds <= 0) {
    session.timeExpired = true;
    finishExam();
  }
}

function getTopicProgress() {
  return topicOrder.map((topicKey) => {
    const total = session.questions.filter((question) => question.chapter === topicKey).length;
    const done = session.questions.reduce((count, question, index) => count + (question.chapter === topicKey && session.answers[index] ? 1 : 0), 0);
    return { topicKey, total, done };
  }).filter((item) => item.total > 0);
}

function renderExam() {
  if (!session) return;
  const question = session.questions[session.index];
  const answer = session.answers[session.index];
  const totalQuestions = session.questions.length;
  const completed = session.answers.filter(Boolean).length;
  const shownProgress = Math.min(100, Math.round((session.index + (answer ? 1 : 0)) / totalQuestions * 100));
  const topicProgress = getTopicProgress();

  app.innerHTML = `
    <div class="exam-shell">
      <header class="exam-top">
        <div class="exam-brand">
          <button class="back-button" id="back-home" title="Về trang chủ" aria-label="Về trang chủ">${icon('arrowLeft', 17)}</button>
          <span class="brand-mark">${icon('scales', 22)}</span>
          <div class="exam-title"><strong>LUẬTLAB <span style="color:var(--cyan)">/</span> LUYỆN TẬP</strong><span>${escapeHTML(session.label)}</span></div>
        </div>
        <div class="exam-tools">
          ${session.timed ? `<div class="timer-chip ${session.remainingSeconds <= 300 ? 'urgent' : ''}" id="timer-chip">${icon('clock', 15)}<span id="timer-value">${formatTime(session.remainingSeconds)}</span></div>` : '<div class="timer-chip">∞ <span>Không giới hạn</span></div>'}
          <button class="submit-small" id="submit-early" type="button">Nộp bài</button>
        </div>
      </header>

      <div class="exam-progress-panel">
        <div class="progress-top"><div class="progress-label">Tiến độ bài làm <strong>${completed}/${totalQuestions} câu</strong></div><span class="progress-percent">${shownProgress}%</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${shownProgress}%"></div></div>
      </div>

      <div class="exam-layout">
        <main class="panel question-panel">
          <div class="question-meta">
            <span class="chapter-tag">${icon('book', 13)} ${escapeHTML(topicShort[question.chapter] || question.topic)}</span>
            <div><span class="question-number">CÂU ${String(session.index + 1).padStart(2, '0')} / ${totalQuestions}</span></div>
          </div>
          <h1 class="question-text">${escapeHTML(question.question)}</h1>
          <p class="question-hint">Chọn một phương án đúng nhất. · Nguồn: PDF trang ${question.sourcePage}, câu ${question.sourceNumber}.</p>
          ${question.sourceNote ? `<div class="source-warning">${icon('alert', 14)} <span>${escapeHTML(question.sourceNote)}</span></div>` : ''}
          ${question.legalWarning ? `<div class="source-warning legal-warning">${icon('info', 14)} <span>${escapeHTML(question.legalWarning)}</span></div>` : ''}
          <div class="options-list">
            ${question.options.map((option, index) => {
              let className = 'option-button';
              let status = '';
              if (answer) {
                if (index === question.answerIndex) { className += index === answer.selectedIndex ? ' selected-correct' : ' reveal-correct'; status = '✓'; }
                else if (index === answer.selectedIndex) className += ' selected-wrong';
              }
              return `<button class="${className}" data-option="${index}" type="button" ${answer ? 'disabled' : ''}><span class="option-letter">${letters[index]}</span><span class="option-text">${escapeHTML(option)}</span>${status ? `<span class="option-status">${status}</span>` : ''}</button>`;
            }).join('')}
          </div>
          ${answer ? `
            <div class="feedback ${answer.isCorrect ? 'correct' : 'wrong'}">
              <div class="feedback-heading">${icon(answer.isCorrect ? 'check' : 'x', 16)} ${answer.isCorrect ? 'Chính xác! Bạn đã chọn đúng.' : 'Chưa chính xác — cùng xem lại nhé.'}</div>
              ${!answer.isCorrect ? `<p class="answer-line">Bạn chọn: ${letters[answer.selectedIndex]}. ${escapeHTML(question.options[answer.selectedIndex])}</p><p class="answer-line">Đáp án đúng: ${letters[question.answerIndex]}. ${escapeHTML(question.options[question.answerIndex])}</p>` : ''}
              <p><strong>Đối chiếu PDF:</strong> ${escapeHTML(question.explanation)}</p>
            </div>
          ` : ''}
          <div class="question-footer">
            <span class="question-footer-note">${answer ? 'Đã ghi nhận câu trả lời của bạn.' : 'Chọn đáp án để đối chiếu với phương án được đánh dấu trong PDF.'}</span>
            <button class="next-button ${answer ? 'enabled' : ''}" id="next-question" type="button" ${answer ? '' : 'disabled'}>${session.index === totalQuestions - 1 ? 'Xem xác nhận nộp bài' : 'Câu tiếp theo'} ${icon('arrow', 15)}</button>
          </div>
        </main>

        <aside class="question-aside">
          <div class="panel aside-card">
            <h3>Tiến độ theo chủ đề</h3>
            <div class="chapter-progress">
              ${topicProgress.map((item, index) => `<div class="chapter-progress-row"><span class="chapter-mini">${index + 1}</span><div><div class="chapter-progress-name">${escapeHTML(topicShort[item.topicKey] || topicById[item.topicKey].title)}</div><div class="chapter-mini-track"><div class="chapter-mini-fill" style="width:${item.total ? item.done / item.total * 100 : 0}%"></div></div></div><span class="chapter-progress-count">${item.done}/${item.total}</span></div>`).join('')}
            </div>
          </div>
          <div class="panel aside-card tip-card"><h3>💡 Mẹo làm bài</h3><p>Đọc kỹ yêu cầu của câu hỏi, đặc biệt các từ như <strong>đúng, sai, không, chủ thể, thẩm quyền</strong>. Một số câu trong PDF dẫn chiếu văn bản pháp luật cũ; hãy ghi nhớ nội dung theo yêu cầu môn học và đối chiếu tài liệu giảng viên.</p></div>
        </aside>
      </div>
    </div>
  `;

  document.querySelector('#back-home').addEventListener('click', showExitModal);
  document.querySelector('#submit-early').addEventListener('click', openSubmitModal);
  document.querySelectorAll('[data-option]').forEach((button) => button.addEventListener('click', () => selectOption(Number(button.dataset.option))));
  document.querySelector('#next-question').addEventListener('click', nextQuestion);
}

function selectOption(optionIndex) {
  if (!session || session.answers[session.index]) return;
  const question = session.questions[session.index];
  if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= question.options.length) return;
  session.answers[session.index] = { selectedIndex: optionIndex, isCorrect: optionIndex === question.answerIndex };
  renderExam();
}

function nextQuestion() {
  if (!session || !session.answers[session.index]) return;
  if (session.index >= session.questions.length - 1) {
    openSubmitModal();
    return;
  }
  session.index += 1;
  renderExam();
}

function openSubmitModal() {
  if (!session) return;
  const done = session.answers.filter(Boolean).length;
  const blank = session.answers.length - done;
  showModal({
    title: 'Xác nhận nộp bài?',
    message: blank ? `Bạn đã trả lời ${done}/${session.questions.length} câu. ${blank} câu chưa làm sẽ không được tính điểm. Bạn chắc chắn muốn kết thúc lượt ôn tập?` : 'Bạn đã hoàn thành toàn bộ câu hỏi. Xác nhận nộp bài để xem điểm nhé.',
    stats: `<span>Đã trả lời <strong>${done}/${session.questions.length}</strong></span><span>Chưa làm <strong>${blank}</strong></span>`,
    confirmText: 'Nộp bài ngay',
    onConfirm: finishExam
  });
}

function showExitModal() {
  showModal({
    title: 'Thoát lượt ôn tập?',
    message: 'Tiến độ của lượt làm bài hiện tại sẽ bị xóa. Bạn có muốn quay về trang chủ không?',
    confirmText: 'Thoát bài',
    onConfirm: renderHome
  });
}

function showModal({ title, message, stats = '', confirmText = 'Xác nhận', onConfirm }) {
  document.querySelector('.modal-backdrop')?.remove();
  const overlay = document.createElement('div');
  overlay.className = 'modal-backdrop';
  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-symbol">${icon('alert', 22)}</div>
      <h2 id="modal-title">${escapeHTML(title)}</h2>
      <p>${escapeHTML(message)}</p>
      ${stats ? `<div class="modal-stats">${stats}</div>` : ''}
      <div class="modal-actions"><button class="modal-cancel" id="modal-cancel" type="button">Tiếp tục làm</button><button class="modal-confirm" id="modal-confirm" type="button">${escapeHTML(confirmText)}</button></div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector('#modal-cancel').addEventListener('click', () => overlay.remove());
  overlay.querySelector('#modal-confirm').addEventListener('click', () => { overlay.remove(); onConfirm?.(); });
  overlay.addEventListener('click', (event) => { if (event.target === overlay) overlay.remove(); });
}

function finishExam() {
  if (!session || session.result) return;
  stopTimer();
  document.querySelector('.modal-backdrop')?.remove();
  const correct = session.answers.reduce((sum, answer) => sum + (answer?.isCorrect ? 1 : 0), 0);
  const attempted = session.answers.filter(Boolean).length;
  const wrong = attempted - correct;
  const unanswered = session.questions.length - attempted;
  session.result = {
    correct,
    wrong,
    attempted,
    unanswered,
    score: Math.round(correct / session.questions.length * 100),
    elapsedSeconds: session.timed ? EXAM_SECONDS - Math.max(0, session.remainingSeconds) : Math.round((Date.now() - session.startedAt) / 1000)
  };
  renderResult();
}

function renderResult() {
  const result = session.result;
  const totalQuestions = session.questions.length;
  const wrongItems = session.questions.map((question, index) => ({ question, answer: session.answers[index], index })).filter((item) => !item.answer || !item.answer.isCorrect);
  const timeText = session.timeExpired ? 'Đã hết 60 phút' : session.timed ? `Còn lại ${formatTime(Math.max(0, session.remainingSeconds))} khi nộp` : `Thời gian làm ${formatTime(result.elapsedSeconds)}`;
  const heading = result.score >= 85 ? 'Làm tốt lắm!' : result.score >= 65 ? 'Bạn đang đi đúng hướng.' : result.score >= 50 ? 'Cần ôn thêm một chút.' : 'Đừng nản nhé, hãy thử lại!';

  app.innerHTML = `
    <div class="result-shell">
      <header class="result-header">
        <a class="brand" href="#home"><span class="brand-mark">${icon('scales', 22)}</span><span><span class="brand-name">LUẬTLAB</span><span class="brand-sub">KẾT QUẢ ÔN TẬP</span></span></a>
        <span class="source-pill">${icon('trophy', 13)} Hoàn thành lượt ôn tập</span>
      </header>
      <section class="panel result-hero">
        <div class="result-kicker">${escapeHTML(session.label)} · ${session.timeExpired ? 'Hết giờ' : 'Đã nộp bài'}</div>
        <div class="score-ring" style="--score:${result.score}"><div class="score-inner"><div class="score-value">${result.score}<span>/100</span></div><div class="score-caption">ĐIỂM SỐ</div></div></div>
        <h1>${heading}</h1><p>${timeText} · ${result.attempted}/${totalQuestions} câu đã trả lời</p>
      </section>
      <section class="result-stats">
        <div class="result-stat good"><strong>${result.correct}</strong><span>${icon('check', 10)} Câu đúng</span></div>
        <div class="result-stat bad"><strong>${result.wrong}</strong><span>${icon('x', 10)} Câu sai</span></div>
        <div class="result-stat blank"><strong>${result.unanswered}</strong><span>Câu chưa trả lời</span></div>
        <div class="result-stat"><strong>${totalQuestions}</strong><span>Tổng số câu</span></div>
      </section>
      <section>
        <div class="result-section-title"><div><h2>Những câu cần xem lại</h2><p>${wrongItems.length ? `${wrongItems.length} câu sai hoặc chưa trả lời — kèm đáp án được tô xanh trong PDF.` : 'Bạn đã trả lời đúng tất cả câu hỏi.'}</p></div></div>
        ${wrongItems.length ? `<div class="review-list">${wrongItems.map(({ question, answer, index }) => `
          <details class="review-item" open>
            <summary class="review-head"><span class="review-index">${String(index + 1).padStart(2, '0')}</span><div><div class="review-question">${escapeHTML(question.question)}</div><div class="review-chapter">${escapeHTML(topicById[question.chapter].title)} · Câu gốc ${question.sourceNumber} · Mã ${question.id}</div></div></summary>
            <div class="review-body">
              <p class="review-line"><strong>Bạn chọn:</strong> ${answer ? `${letters[answer.selectedIndex]}. ${escapeHTML(question.options[answer.selectedIndex])}` : 'Chưa trả lời câu này.'}</p>
              <p class="review-line answer"><strong>Đáp án đúng trong lượt này:</strong> ${letters[question.answerIndex]}. ${escapeHTML(question.options[question.answerIndex])}</p>
              <p class="review-explanation"><strong>Đối chiếu nguồn:</strong> ${escapeHTML(question.explanation)}</p>
              ${question.sourceNote ? `<p class="review-explanation source-warning-inline">${escapeHTML(question.sourceNote)}</p>` : ''}
              ${question.legalWarning ? `<p class="review-explanation source-warning-inline">${escapeHTML(question.legalWarning)}</p>` : ''}
            </div>
          </details>
        `).join('')}</div>` : '<div class="empty-review"><strong>🌟 Xuất sắc!</strong>Không có câu sai cần xem lại trong lượt này.</div>'}
      </section>
      <div class="result-actions"><button class="start-button" id="new-exam" type="button">Làm lượt mới ${icon('refresh', 16)}</button><button class="secondary-button" id="back-to-top" type="button">Về trang chủ</button></div>
      <footer class="footer"><span>LUẬTLAB · PHÁP LUẬT ĐẠI CƯƠNG</span><span>Hãy đối chiếu tài liệu PDF và hướng dẫn của giảng viên.</span></footer>
    </div>
  `;
  document.querySelector('#new-exam').addEventListener('click', restartCurrentSession);
  document.querySelector('#back-to-top').addEventListener('click', renderHome);
}

renderHome();
