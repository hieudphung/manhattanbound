const CHALLENGE_STORAGE_KEY = 'manhattanbound.challenge.v1';
const FEEDBACK_STORAGE_KEY = 'manhattanbound.feedback.v1';
const PRETEST_DRAFT_KEY = 'manhattanbound.pretest-draft.v1';
const CHALLENGE = window.QUESTION_BANKS.challenge;
let challengeStorageAvailable = true;
function challengeScore(answers, bank = CHALLENGE) { return bank.filter((q, i) => answers[i] === q.answer).length; }
function validChallengeAnswer(answer, i) { return validBankAnswer(answer, i, CHALLENGE); }
function validBankAnswer(answer, i, bank) { return Number.isInteger(answer) && answer >= 0 && answer < bank[i].options.length; }
function emptyChallenge() { return {version:2, signature:JSON.stringify(CHALLENGE), firstAttempt:null, latestAttempt:null, current:null, completedAttempts:0}; }
function validChallengeBank(bank) {
  return Array.isArray(bank) && bank.length === 12 && bank.every(q => q && ['tag','context','question','explanation','skill'].every(field => typeof q[field] === 'string') && Number.isInteger(q.scene) && q.scene >= 1 && q.scene <= 6 && Array.isArray(q.options) && q.options.length === 3 && q.options.every(o => o && typeof o.title === 'string' && typeof o.sub === 'string') && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length);
}
function attemptBank(attempt) { return attempt.questionBank || CHALLENGE; }
function readChallengeProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(CHALLENGE_STORAGE_KEY) || 'null');
    if (!saved) return emptyChallenge();
    if (![1,2].includes(saved.version) || typeof saved.signature !== 'string') throw Error('Unsupported challenge record');
    const bank = JSON.parse(saved.signature);
    if (!validChallengeBank(bank)) throw Error('Invalid saved questions');
    const attemptOK = a => {
      const questions = a?.questionBank || bank;
      return a && validChallengeBank(questions) && a.total === questions.length && Array.isArray(a.answers) && a.answers.length === questions.length && a.answers.every((answer,i) => validBankAnswer(answer,i,questions)) && a.score === challengeScore(a.answers,questions) && typeof a.completedAt === 'string';
    };
    if ((saved.firstAttempt || saved.latestAttempt) && (!attemptOK(saved.firstAttempt) || !attemptOK(saved.latestAttempt))) throw Error('Invalid assessment');
    if (!Number.isInteger(saved.completedAttempts) || saved.completedAttempts < 0 || (!!saved.firstAttempt !== (saved.completedAttempts > 0))) throw Error('Invalid completion count');
    if (saved.current) {
      const c = saved.current;
      const validList = list => Array.isArray(list) && list.length === bank.length && list.every((a,i) => a === null || validBankAnswer(a,i,bank));
      if (!Number.isInteger(c.index) || c.index < 0 || c.index >= bank.length || !validList(c.answers) || !validList(c.drafts)) throw Error('Invalid draft');
    }
    // Retain the questions that produced each score; never rescore old answers against revised questions.
    const snapshot = attempt => attempt ? {...attempt, questionBank:attempt.questionBank || bank} : null;
    const clean = {...saved, version:2, firstAttempt:snapshot(saved.firstAttempt), latestAttempt:snapshot(saved.latestAttempt)};
    const updated = saved.signature !== JSON.stringify(CHALLENGE);
    if (updated) {
      if (saved.current) clean.previousDraft = {...saved.current, questionBank:bank};
      clean.current = null;
      clean.signature = JSON.stringify(CHALLENGE);
      clean.updateNote = 'Challenge questions were updated. Completed scores and their original question wording are preserved. An unfinished older attempt is kept separately and cannot be resumed with the revised questions; start a new journey. Scores across question versions are not equivalent.';
    }
    if (saved.version === 1 || updated) {
      try { localStorage.setItem(CHALLENGE_STORAGE_KEY, JSON.stringify(clean)); }
      catch { challengeStorageAvailable = false; }
    }
    return clean;
  } catch { challengeStorageAvailable = false; return emptyChallenge(); }
}
let challengeRecord = readChallengeProgress();
function saveChallengeProgress() {
  try { localStorage.setItem(CHALLENGE_STORAGE_KEY, JSON.stringify(challengeRecord)); challengeStorageAvailable = true; }
  catch { challengeStorageAvailable = false; }
}
function challengeNotice() { return (challengeRecord.updateNote ? `<p class="lesson-storage-note" role="status">${safe(challengeRecord.updateNote)}</p>` : '') + (challengeStorageAvailable ? '' : '<p class="lesson-storage-note" role="status">Challenge progress is available for this visit only; browser storage could not be read or saved.</p>'); }
function startChallenge(retry = false) {
  if (retry || !challengeRecord.current) challengeRecord.current = {index:0, answers:CHALLENGE.map(() => null), drafts:CHALLENGE.map(() => null), startedAt:new Date().toISOString()};
  saveChallengeProgress();
  challengePage();
}
function challengePage() {
  const state = challengeRecord.current;
  if (!state) { activityIntro('challenge'); return; }
  const i = state.index, q = CHALLENGE[i], submitted = state.answers[i] !== null;
  const selected = submitted ? state.answers[i] : state.drafts[i];
  root.innerHTML = `<section class="panel challenge-page"><div class="lesson-heading"><span class="kicker">Scene ${q.scene} of 6 &middot; ${safe(q.sceneTitle)}</span><span>Decision ${i % 2 + 1} of 2</span></div><h1 class="question-title">${safe(q.tag)}</h1><p class="scenario">${safe(q.context)}</p><p class="prompt">${safe(q.question)}</p>${q.visual ? lessonVisual(q.visual) : ''}<div class="challenge-options" role="group" aria-label="Navigation choices">${q.options.map((o,n) => `<button class="choice sign-choice ${selected === n ? 'selected' : ''}" data-challenge-choice="${n}" aria-pressed="${selected === n}" aria-label="${safe(o.title + ' ' + o.sub + (o.destination ? ' ' + o.destination : ''))}" ${submitted ? 'disabled' : ''}>${lessonSign(q.type,o)}</button>`).join('')}</div><p class="assessment-note">${submitted ? 'Answer submitted. You can review it after completing the journey.' : 'Choose, then submit with Next. Submitted answers stay fixed for this attempt.'}</p><div id="challenge-storage-status">${challengeNotice()}</div></section><div class="card-strip navigation-strip"><nav class="lesson-navigation" aria-label="Challenge navigation"><button class="transit-button" id="challenge-home">Home</button><button class="transit-button" id="challenge-previous" ${i === 0 ? 'disabled' : ''}>&larr; Previous</button><button class="transit-button" id="challenge-next" ${selected === null ? 'disabled' : ''}>${i === CHALLENGE.length - 1 ? 'Finish Challenge' : submitted ? 'Next' : 'Submit & Next'}</button></nav><div class="progress-track" role="progressbar" aria-label="Challenge decisions submitted" aria-valuemin="0" aria-valuemax="12" aria-valuenow="${state.answers.filter(a => a !== null).length}"><div class="progress-bar" style="width:${state.answers.filter(a => a !== null).length / 12 * 100}%"></div></div></div>`;
  sizeCard();
  document.getElementById('challenge-home').onclick = returnHome;
  document.getElementById('challenge-previous').onclick = () => { if (state.index > 0) {state.index--; saveChallengeProgress(); challengePage();} };
  root.querySelectorAll('[data-challenge-choice]').forEach(button => button.onclick = () => {
    if (submitted) return;
    state.drafts[i] = Number(button.dataset.challengeChoice);
    root.querySelectorAll('[data-challenge-choice]').forEach((el,n) => { el.classList.toggle('selected',n === state.drafts[i]); el.setAttribute('aria-pressed',String(n === state.drafts[i])); });
    document.getElementById('challenge-next').disabled = false;
    saveChallengeProgress(); document.getElementById('challenge-storage-status').innerHTML = challengeNotice();
  });
  document.getElementById('challenge-next').onclick = () => {
    if (state.answers[i] === null) {
      if (!validChallengeAnswer(state.drafts[i],i)) return;
      state.answers[i] = state.drafts[i];
    }
    if (i === CHALLENGE.length - 1) { finishChallenge(); return; }
    state.index++; saveChallengeProgress(); challengePage();
  };
  focusHeading();
}
function finishChallenge() {
  const c = challengeRecord.current;
  if (!c || !c.answers.every(validChallengeAnswer)) return;
  const attempt = {answers:c.answers.slice(), score:challengeScore(c.answers), total:CHALLENGE.length, questionBank:JSON.parse(JSON.stringify(CHALLENGE)), startedAt:c.startedAt, completedAt:new Date().toISOString()};
  if (!challengeRecord.firstAttempt) challengeRecord.firstAttempt = attempt;
  challengeRecord.latestAttempt = attempt;
  challengeRecord.completedAttempts++;
  challengeRecord.current = null;
  saveChallengeProgress(); challengeResults();
}
function comparisonMarkup() {
  const baseline = getPretestBaseline(), final = challengeRecord.firstAttempt;
  if (!baseline) return '<p>No original pretest is saved in this browser. A pretest comparison is unavailable.</p>';
  const before = baseline.score / baseline.total * 100, after = final.score / final.total * 100, difference = after - before;
  return `<dl class="comparison"><div><dt>Original pretest</dt><dd>${baseline.score} / ${baseline.total} (${before.toFixed(1)}%)</dd></div><div><dt>First final challenge</dt><dd>${final.score} / ${final.total} (${after.toFixed(1)}%)</dd></div><div><dt>Difference</dt><dd>${difference > 0 ? '+' : ''}${difference.toFixed(1)} percentage points</dd></div></dl>${baseline.questionBank && JSON.stringify(baseline.questionBank) !== JSON.stringify(QUESTIONS) ? '<p class="assessment-note">The original pretest used an earlier question version. Its original score is preserved; comparisons across versions are descriptive and not equivalent.</p>' : ''}`;
}
function challengeResults() {
  const a = challengeRecord.latestAttempt;
  if (!a) { activityIntro('challenge'); return; }
  const bank = attemptBank(a);
  const skills = [...new Set(bank.map(q => q.skill))];
  root.innerHTML = `<section class="panel challenge-results"><h1 class="question-title">Your Final Results</h1><div class="score">${a.score}<small> / 12 &middot; ${(a.score / 12 * 100).toFixed(1)}%</small></div><p>${challengeRecord.completedAttempts > 1 ? 'Latest retry. First completed challenge: ' + challengeRecord.firstAttempt.score + ' / 12 (' + (challengeRecord.firstAttempt.score / 12 * 100).toFixed(1) + '%).' : 'First completed challenge attempt.'}</p><h2>Assessment comparison</h2>${comparisonMarkup()}<p class="assessment-note">This compares performance within this website. Different questions and lengths, prior experience and retries affect scores; the difference does not prove that learning occurred.</p><h2>Skills in this attempt</h2><ul class="skill-summary">${skills.map(skill => { const items = bank.map((q,i) => ({q,i})).filter(item => item.q.skill === skill); const n = items.filter(item => a.answers[item.i] === item.q.answer).length; return `<li><strong>${safe(skill)}: ${n} / ${items.length}.</strong> ${n === items.length ? 'Both decisions correct.' : 'Review the missed decisions; this is a limited sample.'}</li>`; }).join('')}</ul>${challengeNotice()}<button class="inline-action" id="open-feedback">Optional experience feedback</button><p class="assessment-note">Check <a href="https://www.mta.info/" target="_blank" rel="noopener">official MTA service information</a> before traveling.</p></section><div class="card-strip navigation-strip"><nav class="results-actions" aria-label="Final results navigation"><button class="transit-button" id="challenge-home">Home</button><button class="transit-button" id="challenge-lessons">Review Lessons</button><button class="transit-button" id="challenge-review">Review Answers</button>${challengeRecord.completedAttempts > 1 ? '<button class="transit-button" id="challenge-review-first">Review First Attempt</button>' : ''}<button class="transit-button" id="challenge-retry">Try Again</button></nav></div>`;
  sizeCard();
  document.getElementById('challenge-home').onclick = returnHome;
  document.getElementById('challenge-lessons').onclick = returnHome;
  document.getElementById('challenge-review').onclick = () => challengeReview(0);
  const reviewFirst = document.getElementById('challenge-review-first');
  if (reviewFirst) reviewFirst.onclick = () => challengeReview(0, true);
  document.getElementById('challenge-retry').onclick = () => startChallenge(true);
  document.getElementById('open-feedback').onclick = feedbackPage;
  focusHeading();
}
function challengeReview(i, first = false) {
  const a = first ? challengeRecord.firstAttempt : challengeRecord.latestAttempt;
  const q = attemptBank(a)[i], selected = a.answers[i];
  root.innerHTML = `<section class="panel review-page"><div class="kicker">${first ? 'First attempt &middot; ' : ''}Scene ${q.scene} &middot; Decision ${i+1} of 12</div><h1 class="question-title">${safe(q.tag)}</h1><p>${safe(q.context)}</p><p class="review-prompt">${safe(q.question)}</p><div class="review-status">${selected === q.answer ? 'Correct' : 'Review this answer'}</div><dl class="review-choices"><div><dt>Your choice</dt><dd>${optionDescription(q.options[selected])}</dd></div><div><dt>Correct choice</dt><dd>${optionDescription(q.options[q.answer])}</dd></div></dl><p class="review-explanation">${safe(q.explanation)}</p>${selected !== q.answer && q.feedback?.[selected] ? `<p class="challenge-review-feedback">${safe(q.feedback[selected])}</p>` : ''}</section><div class="card-strip navigation-strip"><nav class="review-navigation" aria-label="Challenge answer review"><button class="transit-button" id="challenge-results">Results</button><button class="transit-button" id="challenge-review-previous" ${i === 0 ? 'disabled' : ''}>&larr; Previous</button><button class="transit-button" id="challenge-review-next">${i === 11 ? 'Done' : 'Next'}</button></nav></div>`;
  sizeCard(); focusHeading();
  document.getElementById('challenge-results').onclick = challengeResults;
  document.getElementById('challenge-review-previous').onclick = () => { if(i > 0) challengeReview(i-1, first); };
  document.getElementById('challenge-review-next').onclick = () => i === 11 ? challengeResults() : challengeReview(i+1, first);
}
let feedbackDraft = readFeedback();
function readFeedback() {
  try {
    const f = JSON.parse(localStorage.getItem(FEEDBACK_STORAGE_KEY) || '{}');
    return {familiarity:['none','some','frequent'].includes(f.familiarity) ? f.familiarity : '', clarity:rating(f.clarity), confidence:rating(f.confidence), usefulness:rating(f.usefulness), comments:typeof f.comments === 'string' ? f.comments.slice(0,2000) : ''};
  } catch { return {}; }
}
function rating(value) { return ['1','2','3','4','5'].includes(String(value)) ? String(value) : ''; }
function feedbackPage() {
  const select = (id,label,options) => `<label for="${id}">${label}</label><select id="${id}" name="${id}"><option value="">Choose (optional)</option>${options.map(([v,t]) => `<option value="${v}" ${feedbackDraft[id] === v ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
  const ratings = ['1','2','3','4','5'].map(n => [n,n]);
  root.innerHTML = `<section class="panel feedback-page"><h1 class="question-title">Optional Feedback</h1><p>Participation is voluntary. Responses stay in this browser; nothing is sent to a server. Export the file if you choose to share it with the project author.</p><form id="feedback-form">${select('familiarity','Previous experience with NYC transit',[['none','No previous experience'],['some','Some experience'],['frequent','Frequent rider']])}${select('clarity','Lessons were easy to understand (1 = strongly disagree, 5 = strongly agree)',ratings)}${select('confidence','Confidence navigating this route (1 = very low, 5 = very high)',ratings)}${select('usefulness','Recreated signs seem useful for real-life navigation (1 = strongly disagree, 5 = strongly agree)',ratings)}<label for="comments">What was confusing or could improve? (optional; please omit personal information)</label><textarea id="comments" name="comments" maxlength="2000" rows="3">${safe(feedbackDraft.comments || '')}</textarea><p id="feedback-status" role="status">Changes are saved locally when possible.</p><button class="inline-action" type="button" id="feedback-export">Export Feedback (JSON)</button></form></section><div class="card-strip navigation-strip"><nav class="results-actions"><button class="transit-button" id="feedback-home">Home</button><button class="transit-button" id="feedback-results">Results</button></nav></div>`;
  const form = document.getElementById('feedback-form');
  form.onsubmit = event => event.preventDefault();
  form.oninput = () => {
    feedbackDraft = Object.fromEntries(new FormData(form));
    try {localStorage.setItem(FEEDBACK_STORAGE_KEY,JSON.stringify(feedbackDraft)); document.getElementById('feedback-status').textContent = 'Saved in this browser only. Not submitted.';}
    catch { document.getElementById('feedback-status').textContent = 'Browser storage is unavailable. You can still export during this visit.'; }
  };
  document.getElementById('feedback-export').onclick = () => {
    form.oninput();
    const url = URL.createObjectURL(new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),responses:feedbackDraft},null,2)],{type:'application/json'}));
    const link = document.createElement('a'); link.href=url; link.download='manhattan-bound-feedback.json'; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url),1000);
    document.getElementById('feedback-status').textContent = 'Export requested. Nothing was submitted to a server.';
  };
  document.getElementById('feedback-home').onclick = returnHome;
  document.getElementById('feedback-results').onclick = challengeResults;
  sizeCard(); focusHeading();
}
function resetSavedProgress() {
  if (!confirm('Reset all Manhattan Bound progress in this browser? This deletes the original pretest baseline, lessons, challenge attempts and optional feedback. This cannot be undone.')) return;
  let failed = false;
  for (const key of [PRETEST_STORAGE_KEY,PRETEST_DRAFT_KEY,LESSON_STORAGE_KEY,CHALLENGE_STORAGE_KEY,FEEDBACK_STORAGE_KEY]) {
    try { localStorage.removeItem(key); } catch { failed = true; }
  }
  if (failed) { alert('Some browser records could not be deleted. Progress has not been reset for this visit. Check browser storage settings and try again.'); return; }
  pretestRecord=null; pretestResultAttempt=null; pretestDraftNotice=''; previousPretestDraft=null; choices=[]; firstAttemptScore=null; completedAttempts=0; lessonProgress={}; challengeRecord=emptyChallenge(); feedbackDraft={}; index=0;
  returnHome();
}
let pretestDraftNotice = '';
let previousPretestDraft = null;
function readPretestDraft() {
  try {
    const draft=JSON.parse(localStorage.getItem(PRETEST_DRAFT_KEY) || 'null');
    if (!draft || typeof draft.signature !== 'string') return null;
    const bank=JSON.parse(draft.signature);
    if (!validPretestBank(bank) || !Number.isInteger(draft.index) || draft.index < 0 || draft.index >= bank.length || !Array.isArray(draft.choices) || draft.choices.length !== bank.length || !draft.choices.every((a,i) => a === null || (Number.isInteger(a) && a >= 0 && a < bank[i].options.length))) return null;
    if (draft.signature !== JSON.stringify(QUESTIONS)) {
      previousPretestDraft=draft;
      pretestDraftNotice='An unfinished pretest uses older questions and cannot be resumed. Its saved draft is retained until you choose Take Pretest to begin a new version. Completed baselines are unchanged.';
      return null;
    }
    previousPretestDraft=draft.previousDraft || null;
    pretestDraftNotice='';
    return draft;
  } catch {pretestStorageAvailable=false; return null;}
}
function savePretestDraft() {
  const draft={version:2,signature:JSON.stringify(QUESTIONS),index,choices:QUESTIONS.map((q,i) => choices[i] ?? null)};
  if(previousPretestDraft) draft.previousDraft=previousPretestDraft;
  pretestDraftNotice='';
  try {localStorage.setItem(PRETEST_DRAFT_KEY,JSON.stringify(draft));}
  catch {pretestStorageAvailable=false;}
}
function resumePretest() {
  const draft=readPretestDraft();
  if (!draft) {startPretest(); return;}
  index=draft.index; choices=draft.choices.map(a => a === null ? undefined : a); question();
}
