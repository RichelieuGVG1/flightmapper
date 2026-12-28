// ---- Перевод интерфейса: ключ – русский текст, значение – польский. Язык хранится в ui.json (lang).
const PL = {
  'FlightMapper – карта полетов': 'FlightMapper – mapa lotów', 'FlightMapper – редактор': 'FlightMapper – edytor',
  'Карта': 'Mapa', 'API ключ карты': 'Klucz API mapy', 'Редактор': 'Edytor', 'Годы': 'Lata', 'Статистика': 'Statystyki',
  'Проекция': 'Projekcja', 'Меркатор': 'Merkator', 'Глобус': 'Globus',
  'Наведите на маршрут или аэропорт, чтобы увидеть сведения.': 'Najedź na trasę lub lotnisko, aby zobaczyć szczegóły.',
  'Итоговая карта –>': 'Mapa końcowa –>', '‹ Скрыть панель': '‹ Ukryj panel', '✓ Сохранено': '✓ Zapisano', 'Сохранить': 'Zapisz',
  'Ввод': 'Wprowadzanie',
  'Введите код IATA, город или название аэропорта. Дата и авиакомпания – по желанию. Если даты нет, год можно указать отдельно.':
    'Wpisz kod IATA, miasto lub nazwę lotniska. Data i linia lotnicza są opcjonalne. Jeśli nie ma daty, rok można podać osobno.',
  'Время полета считается приблизительно: по расстоянию и крейсерской скорости типа ВС для этой дальности, плюс 30 мин на взлет и посадку.':
    'Czas lotu jest liczony w przybliżeniu: z odległości i prędkości przelotowej typu samolotu dla danego zasięgu, plus 30 min na start i lądowanie.',
  'Колонки: date, from, to, airline, year': 'Kolumny: date, from, to, airline, year', 'Импорт CSV': 'Import CSV', 'Экспорт CSV': 'Eksport CSV',
  'Траектории': 'Trajektorie',
  'Таблица и карта стоят рядом: границу между ними можно двигать мышкой. Схватите линию в любом месте и тяните: вершина дуги пойдет за курсором, чем дальше от прямой – тем выше. Двойной щелчок по линии вернет форму по умолчанию. Правая кнопка мыши – наклон и поворот карты.':
    'Tabela i mapa są obok siebie: granicę między nimi można przesuwać myszą. Chwyć linię w dowolnym miejscu i ciągnij: wierzchołek łuku podąży za kursorem, im dalej od prostej, tym wyżej. Podwójne kliknięcie linii przywraca domyślny kształt. Prawy przycisk myszy: pochylenie i obrót mapy.',
  'Высота дуги': 'Wysokość łuku', 'Положение карты': 'Położenie mapy',
  'Итоговая карта откроется с текущим видом:': 'Mapa końcowa otworzy się z bieżącym widokiem:',
  'Подложка': 'Podkład mapy', 'Толщина линий': 'Grubość linii', 'Размер кругов аэропортов': 'Rozmiar lotnisk',
'Новая строка ＋': 'Nowy wiersz ＋',
  'API ключ MapTiler для карты\nБесплатно: cloud.maptiler.com –> Account –> API keys': 'Klucz API MapTiler dla mapy\nZa darmo: cloud.maptiler.com –> Account –> API keys',
  'региональный (ATR, CRJ, E-Jet)': 'regionalny (ATR, CRJ, E-Jet)', 'среднемагистральный (A320, B737)': 'średniego zasięgu (A320, B737)',
  'дальнемагистральный узкий/широкий (A321LR, B767)': 'dalekiego zasięgu wąsko-/szerokokadłubowy (A321LR, B767)',
  'дальнемагистральный широкофюзеляжный (B787, A350, B777)': 'dalekiego zasięgu szerokokadłubowy (B787, A350, B777)',
  'ч': 'h', 'м': 'min', 'Маршрут': 'Trasa', 'Аэропорт': 'Lotnisko', 'рейс': 'lot', 'рейса': 'loty', 'рейсов': 'lotów',
  'а/к': 'linie', 'км': 'km', 'направл.': 'kier.', 'Дата': 'Data', 'А/к': 'Linia', 'Город': 'Miasto', 'Рейсов': 'Lotów',
  'Все': 'Wszystkie', 'Без года': 'Bez roku', '＋ Год': '＋ Rok', 'все годы': 'wszystkie lata', 'без года': 'bez roku',
  'полетов': 'lotów', 'км всего': 'km łącznie', 'в воздухе (≈)': 'w powietrzu (≈)', 'аэропортов': 'lotnisk',
  'авиакомпаний': 'linii lotniczych', 'вокруг Земли': 'okrążeń Ziemi',
  '● Есть несохраненные изменения': '● Niezapisane zmiany', 'ошибка': 'błąd', 'ошибки': 'błędy', 'ошибок': 'błędów',
  'Новый год': 'Nowy rok', 'Не удалось сохранить': 'Nie udało się zapisać', 'не найден': 'nie znaleziono', 'Удалить': 'Usuń',
  'ДАТА': 'DATA', 'ГОД': 'ROK', 'ВЫЛЕТ': 'WYLOT', 'ПРИЛЕТ': 'PRZYLOT', 'АВИАКОМПАНИЯ': 'LINIA LOTNICZA', 'ЦВЕТ': 'KOLOR',
  'Цвет аэропортов': 'Kolor lotnisk', 'стран': 'krajów', 'еще найдено в других годах': 'znaleziono też w innych latach', 'Слои': 'Warstwy', 'Подсветка посещенных стран': 'Podświetlenie odwiedzonych krajów', 'Рейсы и аэропорты': 'Loty i lotniska', 'Подсветка стран': 'Podświetlenie krajów', 'Прозрачность подсветки': 'Przezroczystość podświetlenia', 'Цвет подсветки': 'Kolor podświetlenia', 'Прозрачность': 'Przezroczystość', 'Размер зависит от числа рейсов': 'Rozmiar zależy od liczby lotów', 'Свой порядок': 'Własna kolejność', 'Дата ↑': 'Data ↑', 'Дата ↓': 'Data ↓', 'Перетащите, чтобы изменить порядок': 'Przeciągnij, aby zmienić kolejność', 'Поиск: аэропорт, город, а/к, год': 'Szukaj: lotnisko, miasto, linia, rok', 'КМ': 'KM', 'ВРЕМЯ ≈': 'CZAS ≈', 'Показано': 'Pokazano', 'из': 'z', 'Импортировано': 'Zaimportowano',
  "Язык интерфейса": "Język interfejsu",
  "Траектории рейсов": "Trasy lotów",
  "Кружки аэропортов": "Kółka lotnisk",
  "Размер": "Rozmiar",
  "дн": "d",
  "Цвет": "Kolor",
  "Показывать подсветку": "Pokazuj podświetlenie",
  "Таблица и карта стоят рядом: границу между ними можно двигать мышкой. Правая кнопка мыши – наклон и поворот карты.": "Tabela i mapa są obok siebie: granicę między nimi można przesuwać myszą. Prawy przycisk myszy: pochylenie i obrót mapy.",
  "Схватите линию в любом месте и тяните: вершина дуги пойдет за курсором, чем дальше от прямой – тем выше. Двойной щелчок по линии вернет форму по умолчанию.": "Chwyć linię w dowolnym miejscu i ciągnij: wierzchołek łuku podąży za kursorem, im dalej od prostej, tym wyżej. Podwójne kliknięcie linii przywraca domyślny kształt.",
  "Ошибка": "Błąd",
  "карта": "mapa",
  "панели": "panele",
  "панель": "panel",
  "таблица": "tabela",
  "настройки": "ustawienia",
  "данные": "dane",
  "загрузка": "ładowanie",
  "Щелкните, чтобы скрыть": "Kliknij, aby ukryć",
};
const APP_VERSION = 'v21 - 28.12.2026';
const EN = {
  "FlightMapper – карта полетов": "FlightMapper – flight map",
  "FlightMapper – редактор": "FlightMapper – editor",
  "Карта": "Map",
  "API ключ карты": "Map API key",
  "Редактор": "Editor",
  "Годы": "Years",
  "Статистика": "Statistics",
  "Проекция": "Projection",
  "Меркатор": "Mercator",
  "Глобус": "Globe",
  "Слои": "Layers",
  "Подсветка посещенных стран": "Highlight visited countries",
  "Рейсы и аэропорты": "Flights and airports",
  "Наведите на маршрут или аэропорт, чтобы увидеть сведения.": "Hover over a route or an airport to see details.",
  "Итоговая карта –>": "Final map –>",
  "‹ Скрыть панель": "‹ Hide panel",
  "✓ Сохранено": "✓ Saved",
  "Сохранить": "Save",
  "Ввод": "Input",
  "Введите код IATA, город или название аэропорта. Дата и авиакомпания – по желанию. Если даты нет, год можно указать отдельно.": "Type an IATA code, a city or an airport name. Date and airline are optional. Without a date you can set the year separately.",
  "Время полета считается приблизительно: по расстоянию и крейсерской скорости типа ВС для этой дальности, плюс 30 мин на взлет и посадку.": "Flight time is an estimate: distance and the cruise speed of a typical aircraft for that range, plus 30 min for taxi, takeoff and landing.",
  "Колонки: date, from, to, airline, year": "Columns: date, from, to, airline, year",
  "Импорт CSV": "Import CSV",
  "Экспорт CSV": "Export CSV",
  "Траектории": "Routes",
  "Таблица и карта стоят рядом: границу между ними можно двигать мышкой. Схватите линию в любом месте и тяните: вершина дуги пойдет за курсором, чем дальше от прямой – тем выше. Двойной щелчок по линии вернет форму по умолчанию. Правая кнопка мыши – наклон и поворот карты.": "The table and the map sit side by side; drag the border between them to resize. Grab a route anywhere and drag it: the top of the arc follows the cursor and rises higher the further you pull. Double-click a route to reset its shape. Right mouse button tilts and rotates the map.",
  "Высота дуги": "Arc height",
  "Положение карты": "Map position",
  "Итоговая карта откроется с текущим видом:": "The final map opens with the current view:",
  "Подложка": "Base map",
  "Толщина линий": "Line width",
  "Размер кругов аэропортов": "Airport size",
  "Размер зависит от числа рейсов": "Size depends on number of flights",
  "Цвет аэропортов": "Airport color",
  "Прозрачность": "Opacity",
  "Подсветка стран": "Country highlight",
  "Цвет подсветки": "Highlight color",
  "Прозрачность подсветки": "Highlight opacity",
  "Поиск: аэропорт, город, а/к, год": "Search: airport, city, airline, year",
  "Свой порядок": "Custom order",
  "Дата ↑": "Date ↑",
  "Дата ↓": "Date ↓",
  "Новая строка ＋": "New row ＋",
  "Язык интерфейса": "Interface language",
  "Траектории рейсов": "Flight routes",
  "Кружки аэропортов": "Airport circles",
  "Размер": "Size",
  "дн": "d",
  "Цвет": "Color",
  "Показывать подсветку": "Show highlight",
  "Таблица и карта стоят рядом: границу между ними можно двигать мышкой. Правая кнопка мыши – наклон и поворот карты.": "The table and the map sit side by side; drag the border between them to resize. Right mouse button tilts and rotates the map.",
  "Схватите линию в любом месте и тяните: вершина дуги пойдет за курсором, чем дальше от прямой – тем выше. Двойной щелчок по линии вернет форму по умолчанию.": "Grab a route anywhere and drag it: the top of the arc follows the cursor and rises higher the further you pull. Double-click a route to reset its shape.",
  "API ключ MapTiler для карты\nБесплатно: cloud.maptiler.com –> Account –> API keys": "MapTiler API key for the map\nFree: cloud.maptiler.com –> Account –> API keys",
  "региональный (ATR, CRJ, E-Jet)": "regional (ATR, CRJ, E-Jet)",
  "среднемагистральный (A320, B737)": "medium-haul (A320, B737)",
  "дальнемагистральный узкий/широкий (A321LR, B767)": "long-haul narrow/wide body (A321LR, B767)",
  "дальнемагистральный широкофюзеляжный (B787, A350, B777)": "long-haul wide body (B787, A350, B777)",
  "ч": "h",
  "м": "min",
  "Маршрут": "Route",
  "Аэропорт": "Airport",
  "рейс": "flight",
  "рейса": "flights",
  "рейсов": "flights",
  "а/к": "airlines",
  "км": "km",
  "направл.": "destinations",
  "Дата": "Date",
  "А/к": "Airline",
  "Город": "City",
  "Рейсов": "Flights",
  "Все": "All",
  "Без года": "No year",
  "＋ Год": "＋ Year",
  "все годы": "all years",
  "без года": "no year",
  "полетов": "flights",
  "км всего": "km in total",
  "в воздухе (≈)": "in the air (≈)",
  "аэропортов": "airports",
  "авиакомпаний": "airlines",
  "вокруг Земли": "times around the Earth",
  "стран": "countries",
  "● Есть несохраненные изменения": "● Unsaved changes",
  "ошибка": "error",
  "ошибки": "errors",
  "ошибок": "errors",
  "Новый год": "New year",
  "Не удалось сохранить": "Could not save",
  "не найден": "not found",
  "Удалить": "Delete",
  "ДАТА": "DATE",
  "ГОД": "YEAR",
  "ВЫЛЕТ": "FROM",
  "ПРИЛЕТ": "TO",
  "АВИАКОМПАНИЯ": "AIRLINE",
  "ЦВЕТ": "COLOR",
  "КМ": "KM",
  "ВРЕМЯ ≈": "TIME ≈",
  "Показано": "Showing",
  "из": "of",
  "Импортировано": "Imported",
  "Перетащите, чтобы изменить порядок": "Drag to reorder",
  "еще найдено в других годах": "also found in other years",
  "Ошибка": "Error",
  "карта": "map",
  "панели": "panels",
  "панель": "panel",
  "таблица": "table",
  "настройки": "settings",
  "данные": "data",
  "загрузка": "loading",
  "Щелкните, чтобы скрыть": "Click to hide",
};
// Язык интерфейса: en (по умолчанию), ru, pl. Меняется внизу панели редактора, хранится в ui.json (lang).
const LANGS = { en: EN, pl: PL };
const lang = () => (FM.UI && FM.UI.lang) || 'en';
const isPL = () => lang() === 'pl';
// ---- Ошибки показываем красной полосой вверху страницы (чтобы было видно, что сломалось)
function showErr(where, e) {
  console.error(where, e);
  let b = document.getElementById('errbar');
  if (!b) { b = document.createElement('div'); b.id = 'errbar'; b.title = t('Щелкните, чтобы скрыть'); b.onclick = () => b.remove(); document.body.prepend(b); }
  b.textContent += (b.textContent ? '  |  ' : t('Ошибка') + ': ') + `${t(where)}: ${e && e.message ? e.message : e}`;
}
function step(where, fn) { try { fn(); } catch (e) { showErr(where, e); } }
addEventListener('error', e => showErr('ошибка', e.error || e.message));
addEventListener('unhandledrejection', e => showErr('ошибка', e.reason));
const t = s => { const d = LANGS[lang()]; return d && d[s] != null ? d[s] : s; };
function translateDom() {
  document.documentElement.lang = lang();
  document.title = t(document.title);
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) { const k = n.nodeValue.trim(); if (k && PL[k] != null) n.nodeValue = n.nodeValue.replace(k, t(k)); }
  document.querySelectorAll('[placeholder],[title]').forEach(el => ['placeholder', 'title'].forEach(a => { const v = el.getAttribute(a); if (v) el.setAttribute(a, t(v)); }));
  const lg = document.querySelector('.logo small'); if (lg && !lg.dataset.v) { lg.dataset.v = 1; lg.textContent += ' - ' + APP_VERSION; }
  // переключатель языка в шапке: флаг и двухбуквенный код
  const lb = document.getElementById('langs');
  if (lb) {
    lb.innerHTML = [['en', '🇬🇧', 'EN', 'English'], ['ru', '🇷🇺', 'RU', 'Русский'], ['pl', '🇵🇱', 'PL', 'Polski']]
      .map(([k, f, code, name]) => `<button data-l="${k}" title="${name}" class="${k === lang() ? 'on' : ''}">${f} ${code}</button>`).join('');
    lb.onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.l !== lang()) setLang(b.dataset.l); };
  }
}
async function setLang(l) { FM.UI.lang = l; await saveUINow(); location.reload(); }

// Общие функции: загрузка, геометрия, время полета, карты (Mapbox GL + deck.gl), панели.
const FM = { AP: {}, APL: [], D: null, UI: null };
// apColor/apAlpha – цвет и непрозрачность аэропортов; apScale – размер зависит от числа рейсов
// cColor/cAlpha – цвет и непрозрачность подсветки посещенных стран
const DEF_SETTINGS = { base: 'light', thick: 1, radius: 3, apColor: '#c8f5d2', apAlpha: 0.6, apScale: true, cColor: '#4dabf7', cAlpha: 0.3 };
// Палитра цветов маршрутов в редакторе; первый – цвет по умолчанию (сине-фиолетовый по числу рейсов)
// Домашние аэропорты и число домашних стран – в файле home_airports.json (загружается при запуске)
let HOME_AIRPORTS = [], HOME_COUNTRIES = ['PL']; // коды ISO домашних стран: не подсвечиваются и не считаются
const ROUTE_COLORS = ['#748ffc', '#7a2ff0', '#e03131', '#f76707', '#fab005', '#37b24d', '#12b886', '#1c7ed6', '#e64980', '#495057'];
const hexArr = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const DEF_UI = { lang: 'en', key: '', sideW: 340, proj: 'globe', cols: {}, showCountries: true, showFlights: true };
const STYLE_IDS = { light: 'dataviz-light', voyager: 'streets-v2', dark: 'dataviz-dark' };
const styleUrl = b => `https://api.maptiler.com/maps/${STYLE_IDS[b] || STYLE_IDS.light}/style.json?key=${encodeURIComponent(FM.UI.key)}`;

async function fmLoad() {
  const j = u => fetch(u).then(r => r.json());
  const [a, d, ui, cn, home] = await Promise.all([j('airports.json'), j('/api/data'), j('/api/ui'),
    fetch('countries-level0.csv').then(r => (r.ok ? r.text() : '')).catch(() => ''),
    fetch('home_airports.json').then(r => (r.ok ? r.json() : {})).catch(() => ({}))]);
  HOME_AIRPORTS = (home.airports || []).map(x => String(x.code || x).toUpperCase());
  if (Array.isArray(home.homeCountries)) HOME_COUNTRIES = home.homeCountries.map(s => String(s).toUpperCase());
  initCountries(cn);
  FM.APL = a;
  for (const x of a) FM.AP[x[0]] = x; // [iata, name, city, country, lat, lon]
  FM.D = Object.assign({ flights: [], years: [], view: null }, d);
  if (!Array.isArray(FM.D.flights)) FM.D.flights = [];
  FM.D.flights = FM.D.flights.filter(f => f && typeof f === 'object');
  for (const f of FM.D.flights) for (const k of ['date', 'year', 'from', 'to', 'airline']) f[k] = f[k] == null ? '' : String(f[k]);
  FM.D.years = (Array.isArray(FM.D.years) ? FM.D.years : []).map(String);
  if (FM.D.view && !(Array.isArray(FM.D.view.c) && FM.D.view.c.every(Number.isFinite) && Number.isFinite(FM.D.view.z))) FM.D.view = null;
  FM.D.settings = Object.assign({}, DEF_SETTINGS, FM.D.settings || {});
  // цвет и траектория теперь у каждого рейса (f.color, f.curve); переносим старые настройки по паре
  for (const f of FM.D.flights) { const k = pairKey(f.from || '', f.to || ''); if (!f.color && FM.D.colors && FM.D.colors[k]) f.color = FM.D.colors[k]; }
  delete FM.D.colors; delete FM.D.curves;
  const ids = new Set();
  FM.D.flights.forEach((f, i) => {
    f.from = (f.from || '').trim().toUpperCase(); f.to = (f.to || '').trim().toUpperCase();
    if (!f.id || ids.has(f.id)) f.id = 'f' + Date.now().toString(36) + i;
    ids.add(f.id);
  });
  FM.UI = Object.assign({}, DEF_UI, ui);
  FM.UI.cols = FM.UI.cols || {};
  delete FM.UI.token; // старый ключ Mapbox больше не нужен
  translateDom();
  if (!FM.UI.key) await askToken();
  FM.tj = fetch(`https://api.maptiler.com/tiles/countries/tiles.json?key=${encodeURIComponent(FM.UI.key)}`)
    .then(r => (r.ok ? r.json() : null)).then(j => (j && j.tiles ? j : null)).catch(() => null);
}

// ui.json сохраняется сразу, без кнопки "Сохранить"
let uiTimer;
const saveUINow = () => fetch('/api/ui', { method: 'POST', body: JSON.stringify(FM.UI, null, 1) });
function saveUI() { clearTimeout(uiTimer); uiTimer = setTimeout(saveUINow, 300); }
async function askToken() {
  const v = prompt(t('API ключ MapTiler для карты\nБесплатно: cloud.maptiler.com –> Account –> API keys'), FM.UI.key || '');
  if (v !== null) { FM.UI.key = v.trim(); await saveUINow(); }
}
async function changeToken() { await askToken(); location.reload(); }

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const yearOf = f => f.year || (f.date || '').slice(0, 4);
const inYear = (f, sel) => sel === 'all' || (yearOf(f) || 'none') === sel;
const pairKey = (a, b) => (a < b ? a + '-' + b : b + '-' + a);
const valid = f => FM.AP[f.from] && FM.AP[f.to] && f.from !== f.to;
const fmtNum = n => Math.round(n).toLocaleString({ en: 'en-GB', pl: 'pl-PL', ru: 'ru-RU' }[lang()] || 'en-GB');
function plural(n, a, b, c) {
  [a, b, c] = [t(a), t(b), t(c)];
  const m = n % 100, k = n % 10;
  if (lang() === 'en') return n === 1 ? a : c;
  if (isPL()) return n === 1 ? a : k > 1 && k < 5 && !(m > 11 && m < 15) ? b : c;
  return m > 10 && m < 20 ? c : k === 1 ? a : k > 1 && k < 5 ? b : c;
}

function distKm(a, b) { // кратчайшее расстояние по большому кругу (haversine)
  const A = FM.AP[a], B = FM.AP[b]; if (!A || !B) return 0;
  const r = Math.PI / 180, dLat = (B[4] - A[4]) * r, dLon = (B[5] - A[5]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(A[4] * r) * Math.cos(B[4] * r) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371.0088 * Math.asin(Math.sqrt(h));
}

// Приблизительное время полета (от уборки до уборки колодок).
// Класс ВС по дальности -> средняя скорость с учетом набора/снижения; путь на 8% длиннее ортодромии;
// +30 мин на руление; ветер: на запад (против струйных течений) скорость -5%, на восток +5%.
// Пример: Варшава -> Нью-Йорк ~6850 км ≈ 9 ч 40 м, обратно ≈ 8 ч 50 м.
const AC_CLASSES = [
  [800, 500, 'региональный (ATR, CRJ, E-Jet)'],
  [3000, 800, 'среднемагистральный (A320, B737)'],
  [6000, 830, 'дальнемагистральный узкий/широкий (A321LR, B767)'],
  [Infinity, 850, 'дальнемагистральный широкофюзеляжный (B787, A350, B777)'],
];
const acClass = km => AC_CLASSES.find(c => km < c[0]);
const acName = km => t(acClass(km)[2]);
function flightHours(km, dir = 0) { // dir: -1 на запад, +1 на восток, 0 – среднее
  if (km <= 0) return 0;
  const wind = km > 1500 ? 1 + 0.05 * dir : 1;
  return 0.5 + (km * 1.08) / (acClass(km)[1] * wind);
}
function flDir(f) { let d = FM.AP[f.to][5] - FM.AP[f.from][5]; if (d > 180) d -= 360; if (d < -180) d += 360; return Math.sign(d); }
// Время для статистики: целые дни и часы, часы округляются по правилам арифметики (52,6 ч -> 53 ч -> 2 дн 5 ч)
const fmtDaysHours = h => { const H = Math.round(h), d = Math.floor(H / 24), r = H % 24;
  return d ? `${d} ${t('дн')} ${r} ${t('ч')}` : `${r} ${t('ч')}`; };
const fmtDur = h => { const m = Math.round(h * 60); return `${Math.floor(m / 60)} ${t('ч')} ${m % 60} ${t('м')}`; };
const flHours = f => (valid(f) ? flightHours(distKm(f.from, f.to), flDir(f)) : 0);

// Каждый рейс – своя траектория. f.curve = [lat, lng, высота] – вершина дуги (куда ее утянули) и множитель высоты.
// Рейсы между одними и теми же аэропортами (в любую сторону) по умолчанию разведены веером, чтобы не сливались.
function pairIndex() {
  const cnt = {}, idx = {};
  for (const f of FM.D.flights) if (valid(f)) { const k = pairKey(f.from, f.to); idx[f.id] = cnt[k] = (cnt[k] ?? -1) + 1; }
  FM.idx = idx;
}
function curve(f) {
  const key = pairKey(f.from, f.to), [A, B] = key.split('-').map(c => FM.AP[c]);
  const p0 = [A[4], A[5]], p2 = [B[4], B[5]];
  if (p2[1] - p0[1] > 180) p2[1] -= 360; else if (p2[1] - p0[1] < -180) p2[1] += 360;
  const m = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2];
  let perp = [p2[1] - p0[1], -(p2[0] - p0[0])];
  if (perp[0] < 0) perp = [-perp[0], -perp[1]];
  const i = (FM.idx && FM.idx[f.id]) || 0;
  const off = (i % 2 ? -1 : 1) * (0.06 + 0.08 * Math.floor(i / 2)); // небольшое отклонение в сторону, по очереди влево/вправо
  const s = f.curve;
  const mid = s ? [s[0], s[1]] : [m[0] + perp[0] * off, m[1] + perp[1] * off];
  const h = s && s[2] != null ? s[2] : 1 + 0.08 * i;
  const c = [2 * mid[0] - m[0], 2 * mid[1] - m[1]];
  const pts = [];
  for (let j = 0; j <= 48; j++) {
    const t = j / 48, u = 1 - t;
    pts.push([u * u * p0[0] + 2 * u * t * c[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p2[1]]);
  }
  return { pts, mid, h };
}
function path3d(f) {
  const { pts, h } = curve(f);
  const H = distKm(f.from, f.to) * 1000 * 0.15 * h;
  return pts.map((p, i) => [p[1], p[0], Math.sin((Math.PI * i) / 48) * H]);
}

function geo(flights) {
  const groups = {}, apg = {};
  for (const f of flights) {
    if (!valid(f)) continue;
    (groups[pairKey(f.from, f.to)] ||= []).push(f);
    (apg[f.from] ||= []).push(f); (apg[f.to] ||= []).push(f);
  }
  pairIndex();
  return { groups, apg, list: flights.filter(valid) };
}
const routeColor = (n, max) => { const t = max > 1 ? (n - 1) / (max - 1) : 0; return [116, 143, 252].map((v, i) => Math.round(v + ([122, 47, 240][i] - v) * t)); };
const routeW = n => Math.min(16, FM.D.settings.thick * (1.3 + 1.4 * (n - 1)));
const apR = n => FM.D.settings.radius * (1.2 + (FM.D.settings.apScale ? Math.sqrt(n) : 1.5));

// ---- Страны: заливка – точные границы MapTiler Countries (тот же поставщик, что и подложка).
// Какая страна/территория у аэропорта – по названию страны из базы аэропортов и рамкам территорий
// из списка MapTiler (countries-level0.csv; server.py скачивает его один раз).
// Так Французская Гвиана, Канары, Гренландия и т. п. подсвечиваются, только если туда был рейс.
// Возможные названия страны в списке MapTiler для названий из базы аэропортов (проверяются все варианты)
const C_ALIAS = { 'united states': ['united states of america'], 'czech republic': ['czechia'], 'macedonia': ['north macedonia'],
  'swaziland': ['eswatini'], 'burma': ['myanmar'], 'congo (kinshasa)': ['democratic republic of the congo', 'dr congo'],
  'congo (brazzaville)': ['republic of the congo', 'congo'], 'cote divoire': ["cote d'ivoire", 'ivory coast'], 'east timor': ['timor-leste'],
  'cape verde': ['cabo verde'], 'turkey': ['turkiye', 'türkiye'], 'russia': ['russian federation'], 'south korea': ['korea', 'republic of korea'],
  'north korea': ["democratic people's republic of korea"], 'vietnam': ['viet nam'], 'laos': ["lao people's democratic republic"],
  'iran': ['iran (islamic republic of)'], 'syria': ['syrian arab republic'], 'moldova': ['republic of moldova'], 'tanzania': ['united republic of tanzania'],
  'bolivia': ['bolivia (plurinational state of)'], 'venezuela': ['venezuela (bolivarian republic of)'], 'brunei': ['brunei darussalam'],
  'palestine': ['state of palestine', 'palestinian territories'], 'netherlands antilles': ['curacao', 'sint maarten'], 'reunion': ['réunion'] };
const normC = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '').replace(/\s+/g, ' ').trim();
function initCountries(csv) {
  FM.CT = []; FM.cc = {};
  const rows = String(csv || '').split(/\r?\n/).slice(1);
  for (const line of rows) {
    const f = []; let cur = '', q = false;
    for (const ch of line) { if (ch === '"') q = !q; else if (ch === ',' && !q) { f.push(cur); cur = ''; } else cur += ch; }
    f.push(cur);
    if (f.length < 6) continue;
    const bb = f[5].trim().split(/\s+/).map(Number);
    FM.CT.push({ iso: f[1], name: f[3], n: normC(f[3]).replace(/'/g, ''), bb, area: (bb[2] - bb[0]) * (bb[3] - bb[1]) });
  }
}
function countryOf(code) { // запись территории MapTiler { iso, name } или null
  if (code in FM.cc) return FM.cc[code];
  const a = FM.AP[code], x = a[5], y = a[4], m = 0.3;
  const cand = FM.CT.filter(r => x >= r.bb[0] - m && x <= r.bb[2] + m && y >= r.bb[1] - m && y <= r.bb[3] + m).sort((p, q) => p.area - q.area);
  const nm = normC(a[3]), wants = new Set([nm, ...(C_ALIAS[nm] || []).map(normC)]);
  const byName = FM.CT.find(r => wants.has(r.n));
  let r = null;
  if (byName) r = cand.find(c => c.iso === byName.iso) || byName; // одна страна, но нужная ее часть (Испания / Канары)
  else { // название не нашлось: берем территорию по рамке, только если вариант один (иначе не угадываем)
    const strict = cand.filter(t => x >= t.bb[0] && x <= t.bb[2] && y >= t.bb[1] && y <= t.bb[3]);
    r = strict.length === 1 ? strict[0] : null;
  }
  return (FM.cc[code] = r);
}
function visited(flights, withHome) { // withHome – подсвечивать и домашнюю страну (режим «Все годы») // { isos, excluded – части тех же стран без рейсов, count – число стран }
  const isos = new Set(), names = new Set(), keys = new Set(), cn = new Set();
  for (const f of flights) if (valid(f)) for (const c of [f.from, f.to]) {
    const r = countryOf(c), nm = FM.AP[c][3];
    const home = r && HOME_COUNTRIES.includes(r.iso); // домашняя страна никогда не входит в счетчик стран
    if (home && !withHome) continue;                    // и подсвечивается только в режиме «Все годы»
    cn.add(nm); (C_ALIAS[normC(nm)] || []).forEach(a => cn.add(a));
    if (r) { isos.add(r.iso); names.add(r.iso + '|' + r.name); if (!home) keys.add(r.iso); cn.add(r.name); } else keys.add('n' + nm);
  }
  const excluded = FM.CT.filter(r => isos.has(r.iso) && !names.has(r.iso + '|' + r.name)).map(r => r.name);
  return { isos: [...isos], excluded, count: keys.size, names: [...cn] };
}

// Цвет границ посещенных стран: оттенок серого от черного до белого, контрастный к видимому цвету заливки
// (заливка с учетом прозрачности поверх суши подложки: светлой у light/voyager, темной у dark)
function borderGray(hex, alpha, base) {
  const land = base === 'dark' ? [40, 42, 46] : [245, 245, 245];
  const rgb = hexArr(hex).map((v, i) => alpha * v + (1 - alpha) * land[i]);
  const L = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
  const g = L > 0.5 ? Math.round(255 * (L - 0.5) * 0.5) : Math.round(255 * (0.75 + (0.5 - L) * 0.5));
  return `rgb(${g},${g},${g})`;
}

// ---- подсказки
const apLine = c => { const a = FM.AP[c]; return `<div class="ap"><b>${c}</b> - ${esc(a[1])} <span>${esc(a[2])}, ${esc(a[3])}</span></div>`; };
function routeTip(key, g) {
  const [A, B] = key.split('-'), km = distKm(A, B);
  const airlines = new Set(g.map(f => f.airline).filter(Boolean));
  const rows = [...g].sort((x, y) => (y.date || '').localeCompare(x.date || '')).slice(0, 6)
    .map(f => `<tr><td>${f.from}-${f.to}</td><td>${esc(f.date || yearOf(f) || '–')}</td><td>${esc(f.airline || '–')}</td></tr>`).join('');
  return `<div class="h">${t('Маршрут')}</div>${apLine(A)}${apLine(B)}
    <div class="row"><div><b>${g.length}</b> ${plural(g.length, 'рейс', 'рейса', 'рейсов')}</div>
    <div><b>${airlines.size}</b> ${t('а/к')}</div><div><b>${fmtNum(km)}</b> ${t('км')}</div><div>≈ <b>${fmtDur(flightHours(km))}</b></div></div>
    <div class="h" style="padding-top:0">${acName(km)}</div>
    <table><tr><th>${t('Маршрут')}</th><th>${t('Дата')}</th><th>${t('А/к')}</th></tr>${rows}</table>`;
}
function apTip(code, g) {
  const cnt = {};
  for (const f of g) { const o = f.from === code ? f.to : f.from; cnt[o] = (cnt[o] || 0) + 1; }
  const km = g.reduce((s, f) => s + distKm(f.from, f.to), 0);
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 6)
    .map(([c, n]) => `<tr><td>${code}-${c}</td><td>${esc(FM.AP[c][2])}</td><td>${n}</td></tr>`).join('');
  return `<div class="h">${t('Аэропорт')}</div>${apLine(code)}
    <div class="row"><div><b>${g.length}</b> ${plural(g.length, 'рейс', 'рейса', 'рейсов')}</div>
    <div><b>${Object.keys(cnt).length}</b> ${t('направл.')}</div><div><b>${fmtNum(km)}</b> ${t('км')}</div></div>
    <table><tr><th>${t('Маршрут')}</th><th>${t('Город')}</th><th>${t('Рейсов')}</th></tr>${top}</table>`;
}
const viewCenter = () => (FM.D.view ? [FM.D.view.c[1], FM.D.view.c[0]] : [0, 35]);
const viewZoom = () => (FM.D.view ? FM.D.view.z : 1.5);

// Полусфера радиуса 1 (z вверх): аэропорт – шарик, наполовину погруженный в поверхность
const HEMI = (() => {
  const P = [], S = 24, R = 8;
  const pt = (i, j) => { const t = (i / S) * 2 * Math.PI, p = (j / R) * Math.PI / 2; return [Math.cos(p) * Math.cos(t), Math.cos(p) * Math.sin(t), Math.sin(p)]; };
  for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) {
    const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
    P.push(...a, ...b, ...c, ...a, ...c, ...d);
  }
  const v = new Float32Array(P);
  return { positions: { value: v, size: 3 }, normals: { value: v, size: 3 }, texCoords: { value: new Float32Array(v.length / 3 * 2), size: 2 } };
})();

// Хорда маршрута (с учетом перехода через 180°): середина и длина в градусах
function chord(f) {
  const [A, B] = pairKey(f.from, f.to).split('-').map(c => FM.AP[c]);
  let l2 = B[5]; if (l2 - A[5] > 180) l2 -= 360; else if (l2 - A[5] < -180) l2 += 360;
  return { m: [(A[4] + B[4]) / 2, (A[5] + l2) / 2], len: Math.hypot(B[4] - A[4], l2 - A[5]) || 1 };
}

// ---- Карта: MapLibre (глобус/Меркатор) + 3D-дуги deck.gl.
// opts: { editable, onChange, onMove, onSelect }
function FlightMap(el, opts = {}) {
  const map = new maplibregl.Map({ container: el, style: styleUrl(FM.D.settings.base), center: viewCenter(), zoom: viewZoom(),
    pitch: opts.editable ? 40 : 0, maxPitch: 85, doubleClickZoom: !opts.editable });
  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }));
  // карта всегда точно по размеру своего блока (до правого края окна), в том числе при перетаскивании панелей
  let rsz = 0;
  new ResizeObserver(() => { cancelAnimationFrame(rsz); rsz = requestAnimationFrame(() => map.resize()); }).observe(map.getContainer());
  let G = geo([]), sel = null, drag = null, cv = { isos: [], excluded: [], names: [] };
  // Любые изменения стиля карты – только когда стиль готов (иначе MapLibre: "Style is not done loading")
  const styleReady = () => !!(map.style && map.style._loaded);
  const whenReady = fn => { if (styleReady()) fn(); else map.once('style.load', fn); };
  map.on('style.load', () => { try { map.setProjection({ type: FM.UI.proj }); } catch (e) {} addCountries(); });
  map.on('styledata', () => addCountries()); // страховка: слои стран добавятся при первой возможности

  // Подсветка стран – векторные тайлы MapTiler Countries (точные границы на любом масштабе).
  // Заливка лежит под водой подложки: у берега совпадает с береговой линией самой карты.
  let tj = null, borderCountry = false;
  (FM.tj || Promise.resolve(null)).then(j => { tj = j; whenReady(addCountries); });
  function addCountries() {
    if (!tj || !styleReady() || map.getSource('mtc')) return;
    map.addSource('mtc', { type: 'vector', tiles: tj.tiles, minzoom: tj.minzoom || 0, maxzoom: tj.maxzoom || 14, attribution: tj.attribution });
    map.addSource('shared', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    const ls = map.getStyle().layers;
    const water = ls.find(l => l.type === 'fill' && /water|ocean|sea|lake/i.test(l.id + ' ' + (l['source-layer'] || '')));
    const before = (water || ls.find(l => l.type !== 'background' && l.type !== 'fill') || {}).id;
    const top = (ls.find(l => l.type === 'symbol') || {}).id;
    map.addLayer({ id: 'visited', type: 'fill', source: 'mtc', 'source-layer': 'administrative',
      filter: ['boolean', false], paint: { 'fill-color': '#000', 'fill-opacity': 0, 'fill-antialias': false } }, before);
    // Граница между двумя посещенными странами: если в подложке есть слой country_border с кодами стран
    // по обе стороны (admin_l/admin_r), берем его; иначе вычисляем общие участки из контуров MapTiler Countries.
    const cb = ls.find(l => l['source-layer'] === 'country_border');
    borderCountry = !!cb;
    const lineStyle = { layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: { 'line-color': '#000', 'line-width': ['interpolate', ['linear'], ['zoom'], 1, 0.8, 5, 1.4, 10, 2.2] } };
    map.addLayer(Object.assign(cb ? { id: 'visited-line', type: 'line', source: cb.source, 'source-layer': 'country_border', filter: ['boolean', false] }
      : { id: 'visited-line', type: 'line', source: 'shared' }, lineStyle), top);
    applyCountries();
  }
  function cFilter() {
    return ['all', ['==', ['get', 'level'], 0], ['in', ['get', 'iso_a2'], ['literal', cv.isos]],
      ['!', ['in', ['get', 'name'], ['literal', cv.excluded]]]];
  }
  function applyCountries() {
    if (!styleReady() || !map.getLayer('visited')) return;
    const S = FM.D.settings, vis = FM.UI.showCountries ? 'visible' : 'none';
    map.setFilter('visited', cFilter());
    map.setPaintProperty('visited', 'fill-color', S.cColor);
    map.setPaintProperty('visited', 'fill-opacity', S.cAlpha);
    map.setLayoutProperty('visited', 'visibility', vis);
    if (borderCountry) {
      const notSea = ['all', ['!=', ['to-string', ['get', 'maritime']], 'true'], ['!=', ['to-string', ['get', 'maritime']], '1']];
      map.setFilter('visited-line', ['all', ['in', ['coalesce', ['get', 'admin_l'], ''], ['literal', cv.isos]],
        ['in', ['coalesce', ['get', 'admin_r'], ''], ['literal', cv.isos]], notSea]);
    } else updateShared();
    map.setPaintProperty('visited-line', 'line-color', borderGray(S.cColor, S.cAlpha, S.base));
    map.setLayoutProperty('visited-line', 'visibility', vis);
  }
  // Общие участки границ: отрезки контура, которые встречаются у двух разных посещенных стран
  // (у соседних стран в тайлах общий участок границы состоит из одних и тех же точек)
  let shT = 0;
  function updateShared() { clearTimeout(shT); shT = setTimeout(computeShared, 120); }
  function computeShared() {
    if (borderCountry || !styleReady() || !map.getSource('shared')) return;
    const lines = [];
    if (FM.UI.showCountries && cv.isos.length > 1) {
      const R = v => Math.round(v * 1e6), seg = new Map();
      for (const f of map.querySourceFeatures('mtc', { sourceLayer: 'administrative', filter: cFilter() })) {
        const g = f.geometry, iso = f.properties.iso_a2;
        const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
        for (const p of polys) for (const ring of p) for (let i = 1; i < ring.length; i++) {
          const a = ring[i - 1], b = ring[i], ka = R(a[0]) + ',' + R(a[1]), kb = R(b[0]) + ',' + R(b[1]);
          if (ka === kb) continue;
          const k = ka < kb ? ka + '|' + kb : kb + '|' + ka;
          let s = seg.get(k); if (!s) seg.set(k, (s = { c: new Set(), a, b }));
          s.c.add(iso);
        }
      }
      for (const s of seg.values()) if (s.c.size > 1) lines.push([s.a, s.b]);
    }
    map.getSource('shared').setData({ type: 'FeatureCollection', features: lines.length ? [{ type: 'Feature', properties: {}, geometry: { type: 'MultiLineString', coordinates: lines } }] : [] });
  }
  map.on('sourcedata', e => { if (e.sourceId === 'mtc' && e.isSourceLoaded) updateShared(); });
  map.on('moveend', updateShared);
  const TIP_STYLE = { background: '#fff', color: '#2b2d31', padding: '0', borderRadius: '4px', boxShadow: '0 6px 24px rgba(0,0,0,.18)', maxWidth: 'none' };
  const overlay = new deck.MapboxOverlay({
    interleaved: false, layers: [],
    getTooltip: ({ object, layer }) => !drag && object && { className: 'fm-tip', style: TIP_STYLE,
      html: layer.id === 'aps' ? apTip(object.c, object.g) : routeTip(object.k, object.g) },
  });
  map.addControl(overlay);

  // Аэропорт на обратной стороне глобуса скрываем (видимая шапка: cos θ = R / (R + расстояние до камеры))
  function front(lng, lat) {
    if (FM.UI.proj !== 'globe') return true;
    const c = map.getCenter(), r = Math.PI / 180;
    const cos = Math.sin(lat * r) * Math.sin(c.lat * r) + Math.cos(lat * r) * Math.cos(c.lat * r) * Math.cos((lng - c.lng) * r);
    const R = (512 * 2 ** map.getZoom()) / (2 * Math.PI), H = 1.5 * map.getCanvas().clientHeight;
    return cos > R / (R + H) - 0.02;
  }
  // сколько метров в одном пикселе экрана в точке аэропорта (учитывает широту, глобус и наклон)
  function mpp(lng, lat) {
    const p = map.project([lng, lat]), e = map.project([lng + 0.01, lat]), n = map.project([lng, lat + 0.01]);
    const de = Math.hypot(e.x - p.x, e.y - p.y), dn = Math.hypot(n.x - p.x, n.y - p.y);
    const me = 1113.2 * Math.cos((lat * Math.PI) / 180), mn = 1105.4;
    return Math.min(de > 0 ? me / de : Infinity, dn > 0 ? mn / dn : Infinity, 1e7);
  }
  function layers() {
    const globe = FM.UI.proj === 'globe', showF = opts.editable || FM.UI.showFlights;
    const paths = !showF ? [] : G.list.map(f => { const k = pairKey(f.from, f.to);
      return { f, k, g: G.groups[k], path: path3d(f), w: routeW(1),
        color: f === sel ? [245, 159, 0] : f.color ? hexArr(f.color) : hexArr(ROUTE_COLORS[0]) }; });
    const aps = !showF ? [] : Object.entries(G.apg).filter(([c]) => front(FM.AP[c][5], FM.AP[c][4]))
      .map(([c, g]) => ({ c, g, p: [FM.AP[c][5], FM.AP[c][4]], r: apR(g.length) * mpp(FM.AP[c][5], FM.AP[c][4]) }));
    overlay.setProps({ layers: [
      // невидимая Земля: пишет только глубину и закрывает то, что за планетой
      globe && new deck.SolidPolygonLayer({ id: 'earth', data: [[[-180, 90], [0, 90], [180, 90], [180, -90], [0, -90], [-180, -90]]],
        getPolygon: d => d, getFillColor: [0, 0, 0, 0] }),
      // "прутики": billboard – одинаковая толщина при любом повороте
      new deck.PathLayer({ id: 'routes', data: paths, getPath: d => d.path, getColor: d => [...d.color, 235], getWidth: d => d.w,
        widthUnits: 'pixels', widthMinPixels: 1.5, billboard: true, capRounded: true, jointRounded: true, pickable: true,
        autoHighlight: !!opts.editable, highlightColor: [245, 159, 0, 255] }),
      // аэропорты: светлые полупрозрачные полусферы; размер в пикселях не зависит от масштаба
      new deck.SimpleMeshLayer({ id: 'aps', data: aps, mesh: HEMI, getPosition: d => d.p,
        getScale: d => [d.r, d.r, d.r], getColor: [...hexArr(FM.D.settings.apColor), Math.round(255 * FM.D.settings.apAlpha)],
        material: { ambient: 1, diffuse: 0, shininess: 0, specularColor: [0, 0, 0] }, pickable: true }),
    ].filter(Boolean) });
  }
  let raf = 0;
  map.on('move', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; layers(); }); });
  function select(f) { sel = f; layers(); opts.onSelect && opts.onSelect(f); }

  if (opts.editable) {
    // Тянем за любую точку линии: вершина дуги идет за курсором, чем дальше от прямой – тем выше дуга.
    const pick = p => overlay.pickObject({ x: p.x, y: p.y, radius: 6, layerIds: ['routes'] });
    map.on('mousedown', e => {
      const info = pick(e.point); if (!info) return;
      e.preventDefault();
      drag = { f: info.object.f, last: curve(info.object.f).mid[1], moved: false };
      select(drag.f);
    });
    map.on('mousemove', e => {
      if (!drag) { map.getCanvas().style.cursor = pick(e.point) ? 'grab' : ''; return; }
      map.getCanvas().style.cursor = 'grabbing';
      let lng = e.lngLat.lng, lat = e.lngLat.lat;
      while (lng - drag.last > 180) lng -= 360; while (lng - drag.last < -180) lng += 360;
      drag.last = lng; drag.moved = true;
      const c = chord(drag.f), off = Math.hypot(lat - c.m[0], lng - c.m[1]) / c.len;
      drag.f.curve = [+lat.toFixed(4), +lng.toFixed(4), +(0.6 + 3 * off).toFixed(2)];
      layers(); opts.onSelect && opts.onSelect(drag.f);
    });
    addEventListener('mouseup', () => { if (!drag) return; if (drag.moved && opts.onChange) opts.onChange(); drag = null; });
    map.on('click', e => { if (sel && !pick(e.point)) select(null); });
    map.on('dblclick', e => {
      const info = pick(e.point); if (!info) return;
      delete info.object.f.curve; opts.onChange && opts.onChange(); select(info.object.f);
    });
  }
  map.on('moveend', () => opts.onMove && opts.onMove(map));
  return {
    map,
    render(fl) { G = geo(fl); cv = visited(fl, FM.allYears); applyCountries(); if (sel && !G.list.includes(sel)) select(null); else layers(); },
    setBase(b) { map.setStyle(styleUrl(b)); }, // слои стран и проекция восстановятся по style.load
    setProjection(p) { FM.UI.proj = p; saveUI(); whenReady(() => { map.setProjection({ type: p }); layers(); }); layers(); },
    setHeight(f, v) { const c = curve(f); f.curve = [c.mid[0], c.mid[1], v]; layers(); },
  };
}

// ---- панели: переключатель годов, статистика, изменение ширины
function renderYears(el, sel, onPick, onAdd) {
  const cnt = {};
  for (const f of FM.D.flights) { const y = yearOf(f) || 'none'; cnt[y] = (cnt[y] || 0) + 1; }
  for (const y of FM.D.years) cnt[y] ||= 0;
  const keys = Object.keys(cnt).filter(k => k !== 'none').sort((a, b) => b - a);
  if (cnt.none) keys.push('none');
  el.innerHTML = [['all', t('Все'), FM.D.flights.length], ...keys.map(k => [k, k === 'none' ? t('Без года') : k, cnt[k]])]
    .map(([k, l, n]) => `<button data-y="${k}" class="${k === sel ? 'on' : ''}">${l}<small>${n}</small></button>`).join('')
    + (onAdd ? '<button data-add="1" class="add">' + t('＋ Год') + '</button>' : '');
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; b.dataset.add ? onAdd() : onPick(b.dataset.y); };
}

function renderStats(el, flights, sel, noCountries) {
  const el2 = document.getElementById('stTitle');
  if (el2) el2.textContent = t('Статистика') + ' - ' + (sel === 'all' ? t('все годы') : sel === 'none' ? t('без года') : isPL() ? 'rok ' + sel : lang() === 'en' ? sel : sel + ' год');
  const ok = flights.filter(valid);
  const km = ok.reduce((s, f) => s + distKm(f.from, f.to), 0);
  const hrs = ok.reduce((s, f) => s + flHours(f), 0);
  const aps = new Set(ok.flatMap(f => [f.from, f.to]).filter(c => !HOME_AIRPORTS.includes(c)));
  const al = new Set(ok.map(f => f.airline).filter(Boolean));
  el.innerHTML = [[ok.length, 'полетов'], [fmtNum(km), 'км всего'], [fmtDaysHours(hrs), 'в воздухе (≈)'], [aps.size, 'аэропортов'],
    [al.size, 'авиакомпаний'], ...(noCountries ? [] : [[visited(ok).count, 'стран']]), [(km / 40075).toFixed(2), 'вокруг Земли']]
    .map(([v, l]) => `<div class="stat"><b>${v}</b>${t(l)}</div>`).join('');
}

function dragX(e, move, done) {
  e.preventDefault(); e.stopPropagation();
  const x0 = e.clientX; document.body.classList.add('resizing');
  const mv = ev => move(ev.clientX - x0);
  const up = () => { removeEventListener('mousemove', mv); removeEventListener('mouseup', up); document.body.classList.remove('resizing'); done && done(); };
  addEventListener('mousemove', mv); addEventListener('mouseup', up);
}
// Перетаскиваемая граница справа от el; ширина сразу пишется в ui.json под именем key
function resizer(el, key, def, min, max, onResize) {
  el.style.width = (FM.UI[key] || def) + 'px';
  const h = document.createElement('div'); h.className = 'vres'; el.after(h);
  h.onmousedown = e => { const w0 = el.offsetWidth;
    dragX(e, dx => { const lim = innerWidth - el.getBoundingClientRect().left - 230; // карта справа не уходит за окно
      FM.UI[key] = Math.max(min, Math.min(max, lim, w0 + dx)); el.style.width = FM.UI[key] + 'px'; onResize && onResize(); }, saveUI); };
}
const sideResizer = (aside, onResize) => resizer(aside, 'sideW', 340, 200, 800, onResize);
