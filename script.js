const patternInput = document.getElementById('pattern');
const flagsInput = document.getElementById('flags');
const testStringArea = document.getElementById('test-string');
const errorEl = document.getElementById('error');
const previewEl = document.getElementById('preview');
const matchesEl = document.getElementById('matches');
const matchCountEl = document.getElementById('match-count');

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function run() {
  const patternText = patternInput.value;
  const flags = flagsInput.value;
  const text = testStringArea.value;

  matchesEl.innerHTML = '';
  matchCountEl.textContent = '0';

  if (patternText === '') {
    errorEl.textContent = '';
    previewEl.innerHTML = escapeHtml(text);
    return;
  }

  let regex;
  try {
    regex = new RegExp(patternText, flags.includes('g') ? flags : flags + 'g');
    errorEl.textContent = '';
  } catch (err) {
    errorEl.textContent = `Regex inválida: ${err.message}`;
    previewEl.innerHTML = escapeHtml(text);
    return;
  }

  const matches = [...text.matchAll(regex)];
  matchCountEl.textContent = matches.length;

  let lastIndex = 0;
  let highlighted = '';
  matches.forEach(match => {
    highlighted += escapeHtml(text.slice(lastIndex, match.index));
    highlighted += `<mark>${escapeHtml(match[0])}</mark>`;
    lastIndex = match.index + match[0].length;

    const li = document.createElement('li');
    li.textContent = match[0] === '' ? '(correspondência vazia)' : match[0];
    matchesEl.appendChild(li);
  });
  highlighted += escapeHtml(text.slice(lastIndex));

  previewEl.innerHTML = highlighted || '<span style="color:#aaa">Nenhuma correspondência</span>';
}

[patternInput, flagsInput, testStringArea].forEach(el => el.addEventListener('input', run));
run();
