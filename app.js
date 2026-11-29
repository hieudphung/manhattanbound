const QUESTIONS = window.QUESTION_BANKS.pretest;
const root = document.querySelector('#app');
let index = 0;
const PRETEST_STORAGE_KEY = 'manhattanbound.pretest.v1';
let pretestStorageAvailable = true;
let pretestRecord = readPretestProgress();
let pretestResultAttempt = pretestRecord?.latestAttempt || null;
let choices = pretestRecord ? pretestRecord.latestAttempt.answers.slice() : [];
let firstAttemptScore = pretestRecord?.firstAttempt.score ?? null;
let completedAttempts = pretestRecord?.completedAttempts ?? 0;
function validPretestBank(bank) {
  return Array.isArray(bank) && bank.length === 5 && bank.every(q => q && ['tag','context','question','explanation'].every(field => typeof q[field] === 'string') && Array.isArray(q.options) && q.options.length >= 2 && q.options.length <= 3 && q.options.every(o => o && typeof o.title === 'string' && typeof o.sub === 'string') && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length);
}
function readPretestProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PRETEST_STORAGE_KEY) || 'null');
    if (!saved) return null;
    if (![1,2].includes(saved.version) || typeof saved.bankSignature !== 'string') throw Error('Unsupported pretest record');
    const bank = JSON.parse(saved.bankSignature);
    if (!validPretestBank(bank)) throw Error('Invalid saved questions');
    const validAttempt = attempt => {
      const questions = attempt?.questionBank || bank;
      return attempt && validPretestBank(questions) && attempt.total === questions.length && Array.isArray(attempt.answers) && attempt.answers.length === questions.length && attempt.answers.every((n,i) => Number.isInteger(n) && n >= 0 && n < questions[i].options.length) && attempt.score === questions.filter((q,i) => q.answer === attempt.answers[i]).length;
    };
    if (!validAttempt(saved.firstAttempt) || !validAttempt(saved.latestAttempt) || !Number.isInteger(saved.completedAttempts) || saved.completedAttempts < 1) throw Error('Invalid pretest attempt');
    const snapshot = attempt => ({...attempt, questionBank:attempt.questionBank || bank});
    const updated = saved.bankSignature !== JSON.stringify(QUESTIONS);
    const clean = {...saved, version:2, bankSignature:JSON.stringify(QUESTIONS), firstAttempt:snapshot(saved.firstAttempt), latestAttempt:snapshot(saved.latestAttempt)};
    if (updated) clean.updateNote = 'Pretest questions were updated. Completed scores and their original questions are preserved. Scores from older and current versions are not equivalent.';
    if (saved.version === 1 || updated) {
      try {localStorage.setItem(PRETEST_STORAGE_KEY,JSON.stringify(clean));}
      catch {pretestStorageAvailable=false;}
    }
    return clean;
  } catch { pretestStorageAvailable = false; return null; }
}
function savePretestAttempt(total) {
  const attempt = {score:total, total:QUESTIONS.length, answers:choices.slice(), questionBank:JSON.parse(JSON.stringify(QUESTIONS)), completedAt:new Date().toISOString(), questionResults:QUESTIONS.map((q,i) => ({scene:q.scene, tag:q.tag, selectedIndex:choices[i], correctIndex:q.answer, correct:choices[i] === q.answer}))};
  pretestRecord = {...pretestRecord, version:2, bankSignature:JSON.stringify(QUESTIONS), firstAttempt:pretestRecord?.firstAttempt || attempt, latestAttempt:attempt, completedAttempts};
  pretestResultAttempt = attempt;
  try { localStorage.setItem(PRETEST_STORAGE_KEY, JSON.stringify(pretestRecord)); pretestStorageAvailable = true; }
  catch { pretestStorageAvailable = false; }
}
function pretestProgressNotice() {
  return [pretestRecord?.updateNote,pretestDraftNotice].filter(Boolean).map(note => `<p class="lesson-storage-note" role="status">${safe(note)}</p>`).join('');
}
function getPretestBaseline() {
  return pretestRecord ? JSON.parse(JSON.stringify(pretestRecord.firstAttempt)) : null;
}
function safe(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}
function focusHeading() {
  const heading = root.querySelector('h1');
  heading.tabIndex = -1;
  heading.focus();
  window.scrollTo(0, 0);
}
function startPretest() {
  index = 0;
  choices = [];
  pretestResultAttempt = null;
  savePretestDraft();
  question();
}
const ACTIVITIES = window.ACTIVITIES;
function routeOverview() {
  return `<aside class="route-section" aria-label="Planned practice route">
    <h2>Your route</h2>
    <div class="route">
      <div class="dot"></div><div><strong>LaGuardia Airport</strong><small>Terminal B &middot; Q70 LaGuardia Link</small></div>
      <div class="line"></div><div></div>
      <div class="dot"></div><div><strong>74 St&ndash;Broadway</strong><small>Manhattan bound <span class="train-line seven">7</span></small></div>
      <div class="line"></div><div></div>
      <div class="dot"></div><div><strong>Grand Central&ndash;42 St</strong><small>Uptown local <span class="train-line six">6</span></small></div>
      <div class="line"></div><div></div>
      <div class="dot"></div><div><strong>51 St to your hotel</strong><small>Hilton Garden Inn &middot; 206 East 52nd Street</small></div>
    </div>
  </aside>`;
}
function openActivity(id) {
  history.pushState(null, '', '#' + id);
  activityIntro(id);
}
function returnHome() {
  history.pushState(null, '', '#home');
  welcome();
  focusHeading();
}
function activityIntro(id) {
  const activity = ACTIVITIES[id];
  if (!activity) { welcome(); return; }
  const savedDraft = id === 'pretest' ? readPretestDraft() : null;
  root.innerHTML = `<section class="hero activity-intro">
    <div class="intro">${activity.label ? `<div class="kicker">${safe(activity.label)}</div>` : ''}<h1>${safe(activity.title)}</h1><p>${safe(activity.description)}</p>${id === 'challenge' ? '<p class="assessment-note">Six scenes, 12 decisions. Assume regular weekday daytime service without disruptions. Feedback appears after you finish. Signs and maps are simplified educational recreations, not verified installed layouts.</p>' + challengeNotice() : id === 'pretest' ? pretestProgressNotice() : ''}</div>
  </section><div class="card-strip navigation-strip">
    <div class="question-buttons"><button class="transit-button" id="activity-home">Home</button>
      ${id === 'challenge' ? `${challengeRecord.latestAttempt ? '<button class="transit-button" id="saved-challenge-results">View Results</button>' : ''}<button class="transit-button" id="begin-challenge">${challengeRecord.current ? 'Continue Challenge' : challengeRecord.firstAttempt ? 'Try Again' : 'Start Challenge'}</button>` : id === 'pretest' ? `${savedDraft ? '<button class="transit-button" id="resume-pretest">Continue Pretest</button>' : ''}${pretestRecord ? '<button class="transit-button" id="saved-pretest-results">View Results</button>' : ''}<button class="transit-button" id="take-pretest">Take Pretest &rarr;</button>` : window.LESSONS?.[id] ? `<button class="transit-button" id="begin-lesson">${lessonIsComplete(id) ? 'Review Lesson' : lessonProgress[id]?.step > 0 ? 'Continue Lesson' : 'Start Lesson'}</button>` : '<button class="transit-button" disabled>Unavailable</button>'}
    </div>
  </div>`;
  sizeCard();
  document.getElementById('activity-home').onclick = returnHome;
  if (id === 'challenge') {
    document.getElementById('begin-challenge').onclick = () => startChallenge();
    if(challengeRecord.latestAttempt) document.getElementById('saved-challenge-results').onclick = challengeResults;
  }
  else if (id === 'pretest') {
    if(savedDraft) document.getElementById('resume-pretest').onclick = resumePretest;
    document.getElementById('take-pretest').onclick = startPretest;
    if (pretestRecord) document.getElementById('saved-pretest-results').onclick = () => { choices = pretestRecord.latestAttempt.answers.slice(); pretestResultAttempt = pretestRecord.latestAttempt; showResults(); };
  }
  else if (window.LESSONS?.[id]) document.getElementById('begin-lesson').onclick = () => startLesson(id, lessonIsComplete(id));
  focusHeading();
}
function homeMarkup() {
  return `<section class="hero home-hero"><div class="intro">
    <h1>Manhattan<br>Bound</h1>
    <div class="home-description">
      <p>New to NYC? Take a short pretest and practice navigating from LaGuardia Airport to Manhattan by reading transit signs,<br>choosing the right trains, and finding your way around the city.</p>
    </div>
    <button class="inline-action reset-progress" id="reset-progress">Reset Saved Progress</button>
  </div></section><div class="card-strip activity-strip">
    <div class="activity-heading"><span class="kicker" id="activity-title">Transit practice</span></div>
    <nav class="activity-menu" aria-labelledby="activity-title">
      <button class="transit-button activity-ready" id="start"><span class="activity-step" aria-hidden="true">P</span><span class="activity-label">Pretest</span></button>
      <button class="transit-button" data-activity="airport-buses" aria-label="Lesson 1: Airport Buses"><span class="activity-step" aria-hidden="true">A</span><span class="activity-label">Airport Buses</span></button>
      <button class="transit-button" data-activity="subway-signs" aria-label="Lesson 2: Subway Signs"><span class="activity-step" aria-hidden="true">S</span><span class="activity-label">Subway Signs</span></button>
      <button class="transit-button" data-activity="transfers" aria-label="Lesson 3: Transfers"><span class="activity-step" aria-hidden="true">T</span><span class="activity-label">Transfers</span></button>
      <button class="transit-button" data-activity="street-signs" aria-label="Lesson 4: Street Signs"><span class="activity-step" aria-hidden="true">S</span><span class="activity-label">Street Signs</span></button>
      <button class="transit-button" data-activity="challenge" aria-label="Final Challenge"><span class="activity-step" aria-hidden="true">F</span><span class="activity-label">Final Challenge</span></button>
    </nav>
  </div>`;
}
function welcome() {
  root.innerHTML = homeMarkup();
  updateLessonBadges();
  document.getElementById('reset-progress').onclick = resetSavedProgress;
  sizeCard();
  document.getElementById('start').onclick = () => openActivity('pretest');
  root.querySelectorAll('[data-activity]').forEach(button => {
    button.onclick = () => openActivity(button.dataset.activity);
  });
}
function showLandingPage() {
  const id = location.hash.slice(1);
  if (ACTIVITIES[id]) activityIntro(id);
  else welcome();
}
window.addEventListener('popstate', showLandingPage);
function pretestMarkup(questionIndex) {
  const q = QUESTIONS[questionIndex];
  const last = choices[questionIndex];
  return `<section class="panel pretest-panel">
    <h1 class="question-title">${safe(q.tag)}</h1>
    <div class="scenario">${safe(q.context)}${questionIndex === 2 ? ' Assume regular weekday daytime service with no service changes.' : ''}</div><p class="prompt">${safe(q.question)}</p>${q.visualNote ? `<p class="assessment-note">${safe(q.visualNote)}</p>` : ''}
    <div class="sign-gallery answers ${q.type === 'airport' ? 'airport-choices' : ''}" role="group" aria-label="Choose a sign">${q.options.map((o, i) => `
      <button class="choice sign-choice ${last === i ? 'selected' : ''}" data-choice="${i}" aria-pressed="${last === i}" aria-label="${safe(o.title)}${o.sub !== o.title ? ' \u00b7 ' + safe(o.sub) : ''}">
        ${renderSign(q, o)}
      </button>`).join('')}</div>
    ${pretestStorageAvailable ? '' : '<p class="lesson-storage-note">Pretest progress is available for this visit only.</p>'}
  </section>
  <div class="card-strip navigation-strip">
      <nav class="question-navigation" aria-label="Pretest navigation">
        <div class="question-buttons">
          <button class="transit-button" id="previous" ${questionIndex === 0 ? 'disabled' : ''}><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5m6-6-6 6 6 6"/></svg><span>Previous</span></button>
          <button class="transit-button" id="continue" ${last === undefined ? 'disabled' : ''}><span>${questionIndex === QUESTIONS.length - 1 ? 'Results' : 'Next'}</span><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button>
        </div>
      </nav>
    <div class="progress-track" aria-hidden="true"><div class="progress-bar" style="width:${questionIndex / QUESTIONS.length * 100}%"></div></div>
  </div>`;
}
let measuredCardWidth = 0;
let sharedCardHeight = 0;
let sharedStripHeight = 0;
function sizeCard() {
  const width = root.getBoundingClientRect().width;
  if (Math.abs(width - measuredCardWidth) > 0.5) {
    // The home screen defines the shared outer size at each responsive width.
    const measuringCard = root.cloneNode(false);
    measuringCard.removeAttribute('id');
    measuringCard.removeAttribute('aria-live');
    measuringCard.removeAttribute('style');
    measuringCard.classList.add('card-measure');
    measuringCard.setAttribute('aria-hidden', 'true');
    Object.assign(measuringCard.style, {
      position: 'fixed', left: '-10000px', top: '0', width: `${width}px`,
      visibility: 'hidden', pointerEvents: 'none'
    });
    measuringCard.innerHTML = homeMarkup();
    document.body.append(measuringCard);
    sharedCardHeight = Math.ceil(measuringCard.getBoundingClientRect().height);
    sharedStripHeight = Math.ceil(measuringCard.querySelector('.card-strip').getBoundingClientRect().height);
    measuringCard.remove();
    measuredCardWidth = width;
  }
  root.style.setProperty('--card-height', `${sharedCardHeight}px`);
  root.style.setProperty('--strip-height', `${sharedStripHeight}px`);
  alignLessonFeedback();
}
window.addEventListener('resize', sizeCard);
document.fonts.ready.then(() => { measuredCardWidth = 0; sizeCard(); });
function question() {
  root.innerHTML = pretestMarkup(index);
  sizeCard();
  root.querySelectorAll('.choice').forEach(button => {
    button.onclick = () => {
      choices[index] = Number(button.dataset.choice);
      savePretestDraft();
      root.querySelectorAll('.choice').forEach((item, i) => {
        item.classList.toggle('selected', i === choices[index]);
        item.setAttribute('aria-pressed', String(i === choices[index]));
      });
      root.querySelector('#continue').disabled = false;
    };
  });
  root.querySelector('#previous').onclick = () => {
    if (index === 0) return;
    index--;
    savePretestDraft();
    question();
  };
  root.querySelector('#continue').onclick = () => {
    if (choices[index] === undefined) return;
    index++;
    if (index === QUESTIONS.length) results();
    else {savePretestDraft(); question();}
  };
  focusHeading();
}
function results() {
  const total = QUESTIONS.filter((q, i) => q.answer === choices[i]).length;
  if (firstAttemptScore === null) firstAttemptScore = total;
  completedAttempts++;
  savePretestAttempt(total);
  try {localStorage.removeItem(PRETEST_DRAFT_KEY);} catch {}
  previousPretestDraft=null; pretestDraftNotice='';
  showResults();
}
function optionDescription(option) {
  return safe(option.title) + (option.sub !== option.title ? ' &middot; ' + safe(option.sub) : '') + (option.destination ? ' &middot; ' + safe(option.destination) : '');
}
function showResults() {
  const attempt = pretestResultAttempt || pretestRecord?.latestAttempt;
  if (!attempt) {activityIntro('pretest'); return;}
  pretestResultAttempt = attempt;
  const total = attempt.score;
  root.innerHTML = `<div class="result-grid"><section class="panel results-summary">
    <h1 class="question-title">Your Results</h1>
    <div class="score">${total}<small> / ${QUESTIONS.length}</small></div>
    <p>${completedAttempts === 1 ? 'First completed attempt.' : 'Retry score. First attempt: ' + firstAttemptScore + ' / ' + QUESTIONS.length + '.'}</p>${pretestStorageAvailable ? '' : '<p class="lesson-storage-note">Pretest results are saved for this visit only.</p>'}${pretestProgressNotice()}
  </section>${routeOverview()}</div><div class="card-strip results-strip">
    <div class="results-actions"><button class="transit-button" id="home">Home</button><button class="transit-button" id="retry">Try Again</button><button class="transit-button" id="review-answers">Review Answers</button>${completedAttempts > 1 ? '<button class="transit-button" id="review-first-pretest">Review First Attempt</button>' : ''}</div>
  </div>`;
  sizeCard();
  document.getElementById('retry').onclick = startPretest;
  document.getElementById('home').onclick = returnHome;
  document.getElementById('review-answers').onclick = () => reviewQuestion(0);
  const reviewFirst = document.getElementById('review-first-pretest');
  if (reviewFirst) reviewFirst.onclick = () => reviewQuestion(0, true);
  focusHeading();
}
function reviewQuestion(reviewIndex, first = false) {
  const attempt = first ? pretestRecord.firstAttempt : pretestResultAttempt || pretestRecord.latestAttempt;
  const q = (attempt.questionBank || QUESTIONS)[reviewIndex];
  const selected = attempt.answers[reviewIndex];
  const correct = selected === q.answer;
  root.innerHTML = `<section class="panel review-page">
    <div class="kicker">${first ? 'First attempt &middot; ' : ''}Question ${reviewIndex + 1} of ${QUESTIONS.length}</div>
    <h1 class="question-title">${safe(q.tag)}</h1>
    <p class="review-prompt">${safe(q.question)}</p>
    <div class="review-status">${correct ? 'Correct' : 'Review this answer'}</div>
    <dl class="review-choices"><div><dt>Your choice</dt><dd>${optionDescription(q.options[selected])}</dd></div><div><dt>Correct choice</dt><dd>${optionDescription(q.options[q.answer])}</dd></div></dl>
    <p class="review-explanation">${safe(q.feedback?.[selected] || q.reviewExplanation || q.explanation)}</p>
  </section><div class="card-strip navigation-strip">
    <nav class="review-navigation" aria-label="Answer review navigation"><button class="transit-button" id="review-results">Results</button><button class="transit-button" id="review-previous" ${reviewIndex === 0 ? 'disabled' : ''}>&larr; Previous</button><button class="transit-button" id="review-next">${reviewIndex === QUESTIONS.length - 1 ? 'Done' : 'Next &rarr;'}</button></nav>
  </div>`;
  sizeCard();
  document.getElementById('review-results').onclick = showResults;
  document.getElementById('review-previous').onclick = () => { if (reviewIndex > 0) reviewQuestion(reviewIndex - 1, first); };
  document.getElementById('review-next').onclick = () => { if (reviewIndex < QUESTIONS.length - 1) reviewQuestion(reviewIndex + 1, first); else showResults(); };
  focusHeading();
}
showLandingPage();
