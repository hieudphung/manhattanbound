/* Lesson delivery and progress use a separate storage record from the pretest. */
const LESSON_STORAGE_KEY = 'manhattanbound.lesson-progress.v1';
let lessonStorageAvailable = true;
function validLessonAnswer(q, answer) { return Number.isInteger(answer) && answer >= 0 && answer < q.options.length ? answer : null; }
function readLessonProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(LESSON_STORAGE_KEY) || 'null');
    if (!saved || saved.version !== 1 || !saved.lessons || typeof saved.lessons !== 'object') return {};
    const clean = {};
    for (const id of Object.keys(window.LESSONS || {})) {
      const item = saved.lessons[id];
      if (!item || typeof item !== 'object') continue;
      const questions = window.QUESTION_BANKS[id];
      const length = window.LESSONS[id].sections.length + questions.length;
      clean[id] = {
        step: Number.isInteger(item.step) && item.step >= 0 && item.step < length ? item.step : 0,
        answers: questions.map((q, i) => validLessonAnswer(q, item.answers?.[i])),
        submissions: questions.map((q, i) => validLessonAnswer(q, item.submissions?.[i])),
        firstAnswers: questions.map((q, i) => validLessonAnswer(q, item.firstAnswers?.[i])),
        attempts: questions.map((q, i) => Number.isInteger(item.attempts?.[i]) && item.attempts[i] >= 0 ? item.attempts[i] : 0),
        pending: questions.map((q, i) => validLessonAnswer(q, item.submissions?.[i]) === null || item.pending?.[i] !== false),
        completed: item.completed === true
      };
    }
    return clean;
  } catch {
    lessonStorageAvailable = false;
    return {};
  }
}
let lessonProgress = readLessonProgress();
function lessonState(id) {
  if (!lessonProgress[id]) lessonProgress[id] = {step:0, answers:window.QUESTION_BANKS[id].map(() => null), submissions:window.QUESTION_BANKS[id].map(() => null), firstAnswers:window.QUESTION_BANKS[id].map(() => null), attempts:window.QUESTION_BANKS[id].map(() => 0), pending:window.QUESTION_BANKS[id].map(() => true), completed:false};
  return lessonProgress[id];
}
function saveLessonProgress() {
  try {
    localStorage.setItem(LESSON_STORAGE_KEY, JSON.stringify({version:1, lessons:lessonProgress}));
    lessonStorageAvailable = true;
  } catch { lessonStorageAvailable = false; }
  const note = document.querySelector('#lesson-storage-note');
  if (note) { note.textContent = lessonStorageAvailable ? '' : 'Progress is available for this visit only.'; note.hidden = lessonStorageAvailable; }
}
function lessonIsComplete(id) { return lessonProgress[id]?.completed === true; }
function updateLessonBadges() {
  root.querySelectorAll('[data-activity], #start').forEach(button => {
    const id = button.id === 'start' ? 'pretest' : button.dataset.activity;
    const done = id === 'pretest' ? !!getPretestBaseline() : id === 'challenge' ? !!challengeRecord.firstAttempt : lessonIsComplete(id);
    button.classList.toggle('lesson-completed', done);
    if (done) button.setAttribute('aria-label', ACTIVITIES[id].title + ', completed');
  });
}
function startLesson(id, review = false) {
  if (!window.LESSONS[id]) return;
  const state = lessonState(id);
  if (review) state.step = 0;
  saveLessonProgress();
  lessonPage(id);
}
function lessonFeedback(question, answer) {
  if (answer === null || answer === undefined) return '';
  const correct = answer === question.answer;
  return `<strong>${correct ? 'Correct.' : 'Not quite.'}</strong> ${safe(question.feedback[answer])}${correct ? '' : ' You can try again or continue.'}`;
}
function alignLessonFeedback() {
  const feedback = root.querySelector('#lesson-feedback');
  const row = root.querySelector('.lesson-options');
  if (!feedback || !row) return;
  const signs = Array.from(row.querySelectorAll('.sign-scene, .lesson-action'), el => el.getBoundingClientRect());
  if (!signs.length) return;
  const left = Math.min(...signs.map(rect => rect.left));
  const right = Math.max(...signs.map(rect => rect.right));
  for (const element of [feedback, root.querySelector('.practice-actions')]) {
    if (!element) continue;
    element.style.marginLeft = `${left - row.getBoundingClientRect().left}px`;
    element.style.width = `${right - left}px`;
  }
}
function lessonPage(id) {
  const lesson = window.LESSONS[id];
  const questions = window.QUESTION_BANKS[id];
  const state = lessonState(id);
  const teaching = state.step < lesson.sections.length;
  const count = lesson.sections.length + questions.length;
  const questionIndex = state.step - lesson.sections.length;
  const item = teaching ? lesson.sections[state.step] : questions[questionIndex];
  const answer = teaching ? null : state.answers[questionIndex];
  const submitted = !teaching && state.submissions[questionIndex] !== null && !state.pending[questionIndex];
  const correct = submitted && state.submissions[questionIndex] === item.answer;
  root.innerHTML = `<section class="panel lesson-page ${teaching ? 'lesson-teaching' : 'lesson-practice'}" data-lesson="${safe(id)}">
    <div class="lesson-heading"><span class="kicker">${safe(ACTIVITIES[id].title)}</span><span class="lesson-step">${teaching ? 'Learn ' + (state.step + 1) + ' of ' + lesson.sections.length : 'Practice ' + (questionIndex + 1) + ' of ' + questions.length}</span></div>
    <h1 class="question-title">${safe(teaching ? item.title : item.tag)}</h1>
    ${teaching ? `<div class="lesson-copy">${item.paragraphs.map(paragraph => `<p>${safe(paragraph)}</p>`).join('')}</div><figure class="lesson-figure">${lessonVisual(item.visual)}</figure>` : `<p class="scenario">${safe(item.context)}</p><p class="prompt">${safe(item.question)}</p>${item.visual ? lessonVisual(item.visual) : ''}<div class="lesson-options" role="group" aria-label="Practice choices">${item.options.map((option, i) => `<button class="choice sign-choice ${answer === i ? 'selected' : ''}" data-lesson-choice="${i}" aria-pressed="${answer === i}" aria-label="${safe(option.title + ' ' + option.sub)}">${lessonSign(item.type, option)}</button>`).join('')}</div><div id="lesson-feedback" class="lesson-feedback ${!submitted ? '' : correct ? 'feedback-correct' : 'feedback-incorrect'}" role="status" aria-live="polite">${submitted ? lessonFeedback(item, state.submissions[questionIndex]) : ''}</div><div class="practice-actions"><button class="transit-button practice-submit" id="lesson-submit" ${answer === null || submitted ? 'disabled' : ''}>Submit Answer</button><button class="transit-button practice-retry" id="lesson-try-again" ${submitted ? '' : 'hidden'}>Try Again</button></div>`}
    <p id="lesson-storage-note" class="lesson-storage-note" ${lessonStorageAvailable ? 'hidden' : ''}>${lessonStorageAvailable ? '' : 'Progress is available for this visit only.'}</p>
  </section><div class="card-strip navigation-strip"><nav class="lesson-navigation" aria-label="Lesson navigation"><button class="transit-button" id="lesson-home">Home</button><button class="transit-button" id="lesson-previous" ${state.step === 0 ? 'disabled' : ''}>&larr; Previous</button><button class="transit-button" id="lesson-next" ${!teaching && !submitted ? 'disabled' : ''}>${state.step === count - 1 ? 'Complete Lesson' : 'Next &rarr;'}</button></nav><div class="progress-track" role="progressbar" aria-label="Lesson progress" aria-valuemin="0" aria-valuemax="${count}" aria-valuenow="${state.step}"><div class="progress-bar" style="width:${state.step / count * 100}%"></div></div></div>`;
  sizeCard();
  document.getElementById('lesson-home').onclick = returnHome;
  document.getElementById('lesson-previous').onclick = () => { if (state.step > 0) { state.step--; saveLessonProgress(); lessonPage(id); } };
  document.getElementById('lesson-next').onclick = () => {
    if (!teaching && (state.submissions[questionIndex] === null || state.pending[questionIndex])) return;
    if (state.step < count - 1) { state.step++; saveLessonProgress(); lessonPage(id); }
    else completeLesson(id);
  };
  if (!teaching) {
    const feedback = document.getElementById('lesson-feedback');
    const submit = document.getElementById('lesson-submit');
    const retry = document.getElementById('lesson-try-again');
    const clearFeedback = () => {
      feedback.innerHTML = '';
      feedback.className = 'lesson-feedback';
      feedback.style.marginLeft = '';
      feedback.style.width = '';
      document.getElementById('lesson-next').disabled = true;
      retry.hidden = true;
    };
    root.querySelectorAll('[data-lesson-choice]').forEach(button => {
      button.onclick = () => {
        const choice = Number(button.dataset.lessonChoice);
        state.answers[questionIndex] = choice;
        state.pending[questionIndex] = true;
        root.querySelectorAll('[data-lesson-choice]').forEach((el, i) => { el.classList.toggle('selected', i === choice); el.setAttribute('aria-pressed', String(i === choice)); });
        clearFeedback();
        submit.disabled = false;
        alignLessonFeedback();
        saveLessonProgress();
      };
    });
    submit.onclick = () => {
      const choice = state.answers[questionIndex];
      if (choice === null || !state.pending[questionIndex]) return;
      if (state.firstAnswers[questionIndex] === null) state.firstAnswers[questionIndex] = choice;
      state.submissions[questionIndex] = choice;
      state.attempts[questionIndex]++;
      state.pending[questionIndex] = false;
      saveLessonProgress();
      feedback.innerHTML = lessonFeedback(item, choice);
      feedback.className = 'lesson-feedback ' + (choice === item.answer ? 'feedback-correct' : 'feedback-incorrect');
      submit.disabled = true;
      retry.hidden = false;
      document.getElementById('lesson-next').disabled = false;
      alignLessonFeedback();
      feedback.scrollIntoView({block:'nearest'});
    };
    retry.onclick = () => {
      state.answers[questionIndex] = null;
      state.pending[questionIndex] = true;
      clearFeedback();
      submit.disabled = true;
      root.querySelectorAll('[data-lesson-choice]').forEach(el => { el.classList.remove('selected'); el.setAttribute('aria-pressed', 'false'); });
      alignLessonFeedback();
      saveLessonProgress();
      root.querySelector('[data-lesson-choice]').focus();
    };
  }
  focusHeading();
}
function completeLesson(id) {
  const state = lessonState(id);
  const questions = window.QUESTION_BANKS[id];
  if (!questions.every((q, i) => state.submissions[i] !== null && !state.pending[i])) return;
  const firstCorrect = questions.filter((q, i) => state.firstAnswers[i] === q.answer).length;
  const latestCorrect = questions.filter((q, i) => state.submissions[i] === q.answer).length;
  state.completed = true;
  saveLessonProgress();
  const ids = Object.keys(window.LESSONS);
  const next = ids[ids.indexOf(id) + 1];
  root.innerHTML = `<section class="panel lesson-page lesson-completion"><div class="kicker">${safe(ACTIVITIES[id].title)}</div><h1 class="question-title">Lesson Complete</h1><p>You worked through three teaching sections and submitted all ${questions.length} practice questions.</p><p>First tries: ${firstCorrect} / ${questions.length} correct. Latest answers: ${latestCorrect} / ${questions.length} correct.</p><p>You can review the lesson and retry the practice whenever you like.</p><p>${lessonStorageAvailable ? 'Your completed lesson is saved in this browser.' : 'Progress is available for this visit only.'}</p></section><div class="card-strip navigation-strip"><nav class="lesson-navigation" aria-label="Lesson completion navigation"><button class="transit-button" id="lesson-home">Home</button><button class="transit-button" id="lesson-review">Review Lesson</button>${next ? '<button class="transit-button" id="lesson-following">Next Lesson &rarr;</button>' : '<button class="transit-button" id="lesson-challenge">Final Challenge</button>'}</nav><div class="progress-track" role="progressbar" aria-label="Lesson progress" aria-valuemin="0" aria-valuemax="1" aria-valuenow="1"><div class="progress-bar" style="width:100%"></div></div></div>`;
  sizeCard();
  document.getElementById('lesson-home').onclick = returnHome;
  document.getElementById('lesson-review').onclick = () => startLesson(id, true);
  if (next) document.getElementById('lesson-following').onclick = () => openActivity(next);
  else document.getElementById('lesson-challenge').onclick = () => openActivity('challenge');
  focusHeading();
}
