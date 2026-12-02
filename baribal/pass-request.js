const form = document.querySelector('.inquiry');
const panels = Array.from(form.querySelectorAll('.step-panel'));
const steps = Array.from(form.querySelectorAll('.step-nav li'));
const chassis = form.querySelector('#chassis');
const phone = form.elements.phone;
const baseNote = document.querySelector('.base-note');
const basePrice = Number(baseNote.dataset.price);
const currency = new Intl.NumberFormat('ru-RU', { style:'currency', currency:'RUB', maximumFractionDigits:0 });
const options = [];
const docs = form.querySelector('#docs');
const attachments = [];
const advance = form.querySelector('.advance');
const draftStatus = form.querySelector('.draft-status');
let preparing = false;
let step = 0;

for (const button of document.querySelectorAll('[data-option]')) {
  const name = button.dataset.option;
  const price = Number(button.dataset.price);
  const label = document.createElement('label');
  const box = document.createElement('input');
  box.type = 'checkbox';
  const caption = document.createElement('span');
  caption.textContent = name;
  label.append(box, caption);
  form.querySelector('.option-rows').append(label);

  const actions = document.createElement('div');
  actions.className = 'card-actions';
  button.replaceWith(actions);
  const amount = document.createElement('span');
  amount.className = 'card-price';
  amount.textContent = currency.format(price);
  amount.hidden = true;
  actions.append(button, amount);
  options.push({name, price, box, button});

  box.addEventListener('change', render);
  button.addEventListener('click', () => {
    box.checked = !box.checked;
    render();
  });
}

function estimate() {
  const custom = form.elements.base.value === 'other';
  const base = custom ? chassis.value.trim() : form.elements.base.value;
  const selected = options.filter(option => option.box.checked);
  const sum = selected.reduce((total, item) => total + item.price, basePrice);
  return { custom, base, selected, sum };
}

function render() {
  const { custom, base, selected, sum } = estimate();
  form.querySelector('#custom-base').hidden = !custom;
  chassis.disabled = !custom;
  chassis.required = custom;
  const callback = form.elements.reply.value === 'phone';
  form.querySelector('#callback').hidden = !callback;
  form.querySelector('#mail-field').hidden = callback;
  form.elements.email.disabled = callback;
  form.elements.email.required = !callback;
  phone.disabled = !callback;
  phone.required = callback;

  for (const {button, box, name} of options) {
    button.setAttribute('aria-pressed',String(box.checked));
    button.setAttribute('aria-label',(box.checked ? 'Убрать из запроса: ' : 'Добавить в запрос: ') + name);
    button.textContent = box.checked ? 'Выбрано ✓' : 'Добавить';
  }
  form.querySelector('.quote-base').textContent = base || 'Другое шасси';
  form.querySelector('.quote-items').textContent = ['Спальный отсек', ...selected.map(o => o.name.toLowerCase())].join(', ');
  form.querySelector('.request-total strong').textContent = currency.format(sum);
  form.querySelector('.action-hint').textContent = step === 0
    ? 'Следующий шаг — ваши контакты.'
    : attachments.length ? 'Сохраните письмо с вложениями и откройте его в почтовой программе.' : 'Письмо откроется в вашей почтовой программе.';
  advance.textContent = step === 0 ? 'Далее' : attachments.length ? 'Скачать черновик' : 'Подготовить письмо';
  const illustration = form.querySelector('.request-detail .side-art');
  const src = custom ? 'assets/real-module.webp' : 'assets/real-studio.webp';
  if (illustration.getAttribute('src') !== src) illustration.src = src;
}

function showStep(index) {
  step = index;
  panels.forEach((panel, i) => {
    panel.disabled = panel.hidden = i !== index;
    if (i === index) steps[i].setAttribute('aria-current','step');
    else steps[i].removeAttribute('aria-current');
  });
  form.querySelectorAll('[data-side]').forEach((side,i) => { side.hidden = i !== index; });
  form.querySelector('.back').hidden = index === 0;
  draftStatus.textContent = '';
  render();
  panels[index].querySelector('legend').focus();
}

form.addEventListener('input', () => {
  chassis.setCustomValidity('');
  phone.setCustomValidity('');
  render();
});
form.querySelector('.back').addEventListener('click', () => showStep(0));
form.addEventListener('submit', async event => {
  event.preventDefault();
  const { custom, base, selected, sum } = estimate();
  if (step === 0) {
    if (custom && !base) {
      chassis.setCustomValidity('Введите марку и модель шасси.');
      chassis.reportValidity();
      return;
    }
    showStep(1);
    return;
  }
  const callback = form.elements.reply.value === 'phone';
  if (callback && !/^\d{7,15}$/.test(phone.value.replace(/[\s()+-]/g,''))) {
    phone.setCustomValidity('Проверьте номер телефона с кодом города или оператора.');
    phone.reportValidity();
    return;
  }
  const message = [
    'Добрый день! Прошу рассчитать комплектацию «Барибала».',
    'Моё шасси — ' + base + '.',
    'Оснащение — ' + ['базовый спальный отсек', ...selected.map(o => o.name.toLowerCase())].join(', ') + '.',
    'Ориентир по модулю и опциям — ' + currency.format(sum) + '. Прошу уточнить монтаж и сроки.',
    form.elements.person.value.trim() && 'Имя: ' + form.elements.person.value.trim(),
    callback ? 'Прошу позвонить по номеру ' + phone.value.trim() + '.' : 'Ответ прошу направить на ' + form.elements.email.value.trim() + '.',
    form.elements.question.value.trim()
  ].filter(Boolean).join('\n');
  if (!attachments.length) {
    window.location.href = 'mailto:siberian.motorbears@gmail.com?subject=' + encodeURIComponent('Расчёт комплектации Барибала') + '&body=' + encodeURIComponent(message);
    return;
  }
  if (preparing) return;
  preparing = true;
  advance.disabled = true;
  try {
    await downloadDraft(message, attachments.slice());
    draftStatus.textContent = 'Черновик готов. Откройте скачанный файл в почтовой программе.';
  } catch {
    draftStatus.textContent = 'Не удалось прочитать вложение. Вернитесь и выберите файл ещё раз.';
  } finally {
    preparing = false;
    advance.disabled = false;
  }
});

const formats = {
  jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',pdf:'application/pdf',
  docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
};
function extension(file) {
  return file.name.split('.').pop().toLowerCase();
}
function renderFiles() {
  const list = form.querySelector('.file-list');
  list.replaceChildren();
  for (const file of attachments) {
    const row = document.createElement('li');
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '×';
    remove.setAttribute('aria-label','Убрать ' + file.name);
    remove.addEventListener('click', () => {
      attachments.splice(attachments.indexOf(file),1);
      form.querySelector('.file-error').textContent = '';
      renderFiles();
      docs.focus();
    });
    row.append(document.createTextNode(file.name),remove);
    list.append(row);
  }
  render();
}

docs.addEventListener('change', () => {
  const incoming = Array.from(docs.files);
  docs.value = '';
  const all = [...attachments,...incoming];
  const error = form.querySelector('.file-error');
  if (incoming.some(f => !Object.hasOwn(formats,extension(f)))) {
    error.textContent = 'Подойдут JPG, PNG, WEBP, PDF, DOCX или XLSX.';
    return;
  }
  if (all.length > 5 || all.reduce((n,f) => n + f.size,0) > 5 * 1024 * 1024) {
    error.textContent = 'Выберите до пяти файлов общим размером до 5 МБ.';
    return;
  }
  error.textContent = '';
  attachments.push(...incoming);
  renderFiles();
});

function base64(bytes) {
  let binary = '';
  for (let i=0; i<bytes.length; i+=8192) binary += String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(binary);
}
async function downloadDraft(message, files) {
  const encoder = new TextEncoder();
  const boundary = 'baribal-' + crypto.randomUUID();
  const fold = value => value.match(/.{1,76}/g)?.join('\r\n') || '';
  const parts = ['X-Unsent: 1','To: siberian.motorbears@gmail.com',
    'Subject: =?UTF-8?B?' + base64(encoder.encode('Запрос по Барибалу')) + '?=',
    'MIME-Version: 1.0','Content-Type: multipart/mixed; boundary="' + boundary + '"','',
    '--' + boundary,'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',
    fold(base64(encoder.encode(message)))];
  for (const file of files) {
    const name = encodeURIComponent(file.name).replace(/'/g,'%27');
    parts.push('--' + boundary,'Content-Type: ' + formats[extension(file)],
      'Content-Disposition: attachment; filename*=UTF-8' + "''" + name,'Content-Transfer-Encoding: base64','',
      fold(base64(new Uint8Array(await file.arrayBuffer()))));
  }
  parts.push('--' + boundary + '--','');
  const url = URL.createObjectURL(new Blob([parts.join('\r\n')], {type:'message/rfc822'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Барибал — запрос комплектации.eml';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url),60000);
}

const prices = document.querySelector('.price-switch');
prices.addEventListener('click', () => {
  const open = prices.getAttribute('aria-expanded') !== 'true';
  prices.setAttribute('aria-expanded',String(open));
  prices.textContent = open ? 'Скрыть цены' : 'Оснащение и цены';
  document.querySelector('#price-note').hidden = !open;
  document.querySelectorAll('.card-price').forEach(amount => { amount.hidden = !open; });
  baseNote.textContent = open ? 'База · ' + currency.format(basePrice) : 'Входит в базу';
});
render();
const hero = document.querySelector('.pass-scene');
const titles = hero.querySelector('.pass-titles');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let pending = false;
function drawDepth() {
  const distance = Math.min(hero.offsetHeight, Math.max(0, -hero.getBoundingClientRect().top));
  titles.style.setProperty('--depth-title', reducedMotion.matches ? '0px' : Math.round(distance * .19) + 'px');
  pending = false;
}
function queueDepth() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(drawDepth);
  }
}
window.addEventListener('scroll', queueDepth, { passive:true });
reducedMotion.addEventListener('change',queueDepth);
drawDepth();
