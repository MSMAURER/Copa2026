// --- Initial Data matching the image ---
const initialData = [
  // Left Column
  { code: "MEX", flag: "mx", numbers: [6, 16, 18], column: "left" },
  { code: "KOR", flag: "kr", numbers: [9, 14, 15], column: "left" },
  { code: "CZE", flag: "cz", numbers: [13, 16, 17, 18, 20], column: "left" },
  { code: "CAN", flag: "ca", numbers: [10, 11, 12, 15, 18, 23], column: "left" },
  { code: "BIH", flag: "ba", numbers: [2, 6, 9, 14, 19], column: "left" },
  { code: "QAT", flag: "qa", numbers: [1, 4, 7, 16, 18, 20], column: "left" },
  { code: "SUI", flag: "ch", numbers: [8, 10, 16, 18, 20], column: "left" },
  { code: "BRA", flag: "br", numbers: [1, 16, 19], column: "left" },
  { code: "MAR", flag: "ma", numbers: [7, 10, 12, 13], column: "left" },
  { code: "HAI", flag: "ht", numbers: [2, 3, 4, 7, 8, 9, 11, 12, 15, 16], column: "left" },
  // Dashed Separator will be rendered after HAI
  { code: "USA", flag: "us", numbers: [5, 17], column: "left" },
  { code: "PAR", flag: "py", numbers: [2, 3, 5, 6, 9, 10, 11, 16], column: "left" },
  { code: "AUS", flag: "au", numbers: [1, 3, 8, 18], column: "left" },
  { code: "TUR", flag: "tr", numbers: [1, 4, 5, 7, 8, 9, 15, 18], column: "left" },
  { code: "GER", flag: "de", numbers: [2, 6, 10, 11, 13, 16], column: "left" },
  { code: "CUW", flag: "cw", numbers: [1, 3, 4, 6, 8, 17], column: "left" },
  { code: "CIV", flag: "ci", numbers: [7, 9, 15, 16, 17, 19], column: "left" },
  { code: "ECU", flag: "ec", numbers: [13, 15, 16], column: "left" },
  { code: "NED", flag: "nl", numbers: [1, 7, 19], column: "left" },
  { code: "JPN", flag: "jp", numbers: [1, 8, 9, 10, 12, 13, 14, 15, 17, 18, 20], column: "left" },
  { code: "SWE", flag: "se", numbers: [9, 10, 14, 15, 17, 18, 19, 20], column: "left" },
  { code: "TUN", flag: "tn", numbers: [1, 3, 4, 6, 7, 20], column: "left" },
  { code: "BEL", flag: "be", numbers: [1, 2, 3, 8, 10, 14, 18], column: "left" },
  { code: "EGY", flag: "eg", numbers: [4, 7, 8, 10, 11, 20], column: "left" },
  { code: "IRN", flag: "ir", numbers: [9, 19], column: "left" },

  // Right Column
  { code: "NZL", flag: "nz", numbers: [4, 7, 8, 12], column: "right" },
  { code: "ESP", flag: "es", numbers: [1, 7, 11, 14, 15, 16, 19], column: "right" },
  { code: "CPV", flag: "cv", numbers: [1, 2, 5, 7, 10, 14, 19], column: "right" },
  { code: "KSA", flag: "sa", numbers: [1, 4, 5, 12, 14, 16], column: "right" },
  { code: "URU", flag: "uy", numbers: [5, 8, 15, 20], column: "right" },
  { code: "FRA", flag: "fr", numbers: [7, 8, 9, 13, 20], column: "right" },
  { code: "SEN", flag: "sn", numbers: [18], column: "right" },
  { code: "IRQ", flag: "iq", numbers: [1, 5, 8, 12, 13, 19], column: "right" },
  { code: "NOR", flag: "no", numbers: [3, 4, 8, 14, 17, 18], column: "right" },
  { code: "AAG", flag: "dz", numbers: [1, 7, 12, 17, 20], column: "right" },
  { code: "ALG", flag: "dz", numbers: [1, 6, 12, 17], column: "right" },
  { code: "AUT", flag: "at", numbers: [1, 7, 10, 15, 16, 20], column: "right" },
  { code: "JOR", flag: "jo", numbers: [3, 5, 14, 15, 16, 20], column: "right" },
  { code: "POR", flag: "pt", numbers: [3, 5, 8, 19], column: "right" },
  { code: "COD", flag: "cd", numbers: [8, 9, 10], column: "right" },
  { code: "UZB", flag: "uz", numbers: [3, 5, 7, 11], column: "right" },
  { code: "COL", flag: "co", numbers: [19, 20], column: "right" },
  { code: "ENG", flag: "gb-eng", numbers: [3, 5, 9, 14], column: "right" },
  { code: "CRO", flag: "hr", numbers: [5, 6, 7, 10, 18, 20], column: "right" },
  { code: "GHA", flag: "gh", numbers: [14, 20], column: "right" },
  { code: "PAN", flag: "pa", numbers: [4, 5, 7, 9, 11, 14, 16, 17], column: "right" },
  { code: "FNC", flag: "fnc", numbers: [11], column: "right" },
  { code: "CC", flag: "cc", numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], column: "right" }
];

// App State
let countriesData = [];

// Minimum number of sticker boxes to show per country
const MIN_BOXES = 6;

// Load initial data
function init() {
  const saved = localStorage.getItem('copa2026_stickers');
  if (saved) {
    try {
      countriesData = JSON.parse(saved);
    } catch (e) {
      console.error("Erro ao carregar dados do LocalStorage, usando valores padrão", e);
      countriesData = JSON.parse(JSON.stringify(initialData));
    }
  } else {
    countriesData = JSON.parse(JSON.stringify(initialData));
  }
  render();
}

// Generate Flag HTML based on flag type
function getFlagHtml(country) {
  if (country.flag === 'fnc') {
    return `
      <svg class="flag-fnc-svg" viewBox="0 0 24 16" alt="FNC">
        <rect width="24" height="16" fill="#0a2a5c"/>
        <path d="M12,2 C15,2 17,4 17,7 C17,11 12,14 12,14 C12,14 7,11 7,7 C7,4 9,2 12,2 Z" fill="#ffd700"/>
        <circle cx="12" cy="6" r="2.5" fill="#0a2a5c"/>
        <path d="M10.5,10 L13.5,10 L13,12 L11,12 Z" fill="#ffd700"/>
      </svg>
    `;
  }
  if (country.flag === 'cc') {
    return `
      <svg class="flag-cc-svg" viewBox="0 0 24 16" alt="CC">
        <rect width="24" height="16" fill="#d80f1a"/>
        <path d="M0,13 Q6,11 12,13 T24,13 L24,16 L0,16 Z" fill="#ffffff" opacity="0.3"/>
        <path d="M0,14 Q6,12 12,14 T24,14 L24,16 L0,16 Z" fill="#ffffff"/>
        <text x="12" y="8" fill="#ffffff" font-family="sans-serif" font-size="7" font-weight="900" text-anchor="middle" dominant-baseline="middle">CC</text>
      </svg>
    `;
  }
  return `<img class="country-flag" src="https://flagcdn.com/w40/${country.flag}.png" alt="${country.code}">`;
}

// Render the entire board
function render() {
  const leftContainer = document.getElementById('left-rows');
  const rightContainer = document.getElementById('right-rows');

  leftContainer.innerHTML = '';
  rightContainer.innerHTML = '';

  countriesData.forEach((country) => {
    const row = document.createElement('div');
    row.className = 'table-row';
    row.dataset.code = country.code;

    // Flag + Country Code Cell
    const countryCell = document.createElement('div');
    countryCell.className = 'row-country-cell';
    countryCell.innerHTML = `
      ${getFlagHtml(country)}
      <span class="country-code">${country.code}</span>
    `;
    row.appendChild(countryCell);

    // Stickers List Cell
    const stickersCell = document.createElement('div');
    stickersCell.className = 'row-stickers-cell';

    // We render at least MIN_BOXES, or more if the country has more missing stickers
    const boxesCount = Math.max(MIN_BOXES, country.numbers.length);

    // If CC, we render exactly the number of stickers it has or pad to 14
    const isCC = country.code === 'CC';
    const finalBoxesCount = isCC ? Math.max(14, country.numbers.length) : boxesCount;

    for (let i = 0; i < finalBoxesCount; i++) {
      const isFilled = i < country.numbers.length;
      const val = isFilled ? country.numbers[i] : '';

      const box = document.createElement('div');
      box.className = 'sticker-box';
      box.dataset.index = i;

      box.innerHTML = `
        <input type="number" class="sticker-input" value="${val}" min="1" max="999" placeholder="">
        ${isFilled ? `<button class="btn-delete-sticker" title="Remover"><i class="fa-solid fa-xmark"></i></button>` : ''}
      `;

      stickersCell.appendChild(box);
    }

    // Add "+" Button inside the row
    const addButton = document.createElement('button');
    addButton.className = 'btn-add-sticker';
    addButton.title = "Adicionar figurinha";
    addButton.innerHTML = `<i class="fa-solid fa-plus"></i>`;
    stickersCell.appendChild(addButton);

    row.appendChild(stickersCell);

    // Append to correct column
    if (country.column === 'left') {
      leftContainer.appendChild(row);
      // Specific design detail: Add dashed line separator after HAI (Haiti)
      if (country.code === 'HAI') {
        const sep = document.createElement('div');
        sep.className = 'row-separator';
        leftContainer.appendChild(sep);
      }
    } else {
      rightContainer.appendChild(row);
    }
  });

  setupEventListeners();
}

// Setup all dynamic event listeners (using delegation where possible)
function setupEventListeners() {
  // Inputs: update values on blur/change
  const inputs = document.querySelectorAll('.sticker-input');
  inputs.forEach(input => {
    input.addEventListener('blur', handleInputUpdate);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        input.blur(); // Triggers save and sort
      }
    });
  });

  // Delete sticker button clicks
  const deleteButtons = document.querySelectorAll('.btn-delete-sticker');
  deleteButtons.forEach(btn => {
    btn.addEventListener('click', handleDeleteSticker);
  });

  // Add sticker button clicks
  const addButtons = document.querySelectorAll('.btn-add-sticker');
  addButtons.forEach(btn => {
    btn.addEventListener('click', handleAddStickerBox);
  });
}

// Handle updates when user finishes typing a number
function handleInputUpdate(e) {
  const input = e.target;
  const row = input.closest('.table-row');
  const code = row.dataset.code;
  const box = input.closest('.sticker-box');
  const index = parseInt(box.dataset.index);
  
  const country = countriesData.find(c => c.code === code);
  if (!country) return;

  const rawValue = input.value.trim();

  if (rawValue === '') {
    // If user cleared the input, remove that sticker
    if (index < country.numbers.length) {
      country.numbers.splice(index, 1);
    }
  } else {
    const val = parseInt(rawValue);
    if (!isNaN(val) && val > 0) {
      if (index < country.numbers.length) {
        // Edit existing
        country.numbers[index] = val;
      } else {
        // Added into a previously empty box
        country.numbers.push(val);
      }
    }
  }

  // Sort numbers ascending
  country.numbers.sort((a, b) => a - b);

  saveState();
  render();
}

// Delete sticker on clicking the 'x'
function handleDeleteSticker(e) {
  const btn = e.currentTarget;
  const row = btn.closest('.table-row');
  const code = row.dataset.code;
  const box = btn.closest('.sticker-box');
  const index = parseInt(box.dataset.index);

  const country = countriesData.find(c => c.code === code);
  if (!country) return;

  // Remove the number
  country.numbers.splice(index, 1);

  saveState();
  render();
}

// Add an empty input box to a country row
function handleAddStickerBox(e) {
  const btn = e.currentTarget;
  const row = btn.closest('.table-row');
  const code = row.dataset.code;
  
  const country = countriesData.find(c => c.code === code);
  if (!country) return;

  // Render will automatically pad with empty boxes up to MIN_BOXES.
  // We only need to force render an extra box if the current boxes count is already equal or higher than current numbers.
  // We can temporarily push an empty slot or trigger focus on the first empty box.
  const boxes = row.querySelectorAll('.sticker-input');
  
  // Find if there is an empty input already available to focus
  let emptyInput = null;
  for (let input of boxes) {
    if (input.value === '') {
      emptyInput = input;
      break;
    }
  }

  if (emptyInput) {
    emptyInput.focus();
  } else {
    // No empty inputs left, add a temporary placeholder to the numbers to force a new box,
    // or we can just append a new sticker box in the DOM dynamically.
    // Let's create one dynamically, append it before the '+' button, and focus it.
    const stickersCell = row.querySelector('.row-stickers-cell');
    const newBox = document.createElement('div');
    newBox.className = 'sticker-box';
    newBox.dataset.index = country.numbers.length; // Next index
    newBox.innerHTML = `
      <input type="number" class="sticker-input" value="" min="1" max="999" placeholder="">
    `;
    
    // Insert before the add button
    stickersCell.insertBefore(newBox, btn);
    const newInput = newBox.querySelector('.sticker-input');
    newInput.focus();
    
    // Setup event listener for this new input
    newInput.addEventListener('blur', handleInputUpdate);
    newInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        newInput.blur();
      }
    });
  }
}

// Save current state to LocalStorage
function saveState() {
  localStorage.setItem('copa2026_stickers', JSON.stringify(countriesData));
}

// Toolbar Action: Save progress manually (shows success toast/alert)
document.getElementById('btn-save').addEventListener('click', () => {
  saveState();
  alert("Progresso salvo com sucesso!");
});

// Toolbar Action: Export to JSON
document.getElementById('btn-export').addEventListener('click', () => {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(countriesData, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "copa2026_figurinhas_faltantes.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
});

// Toolbar Action: Import JSON Trigger
const fileInput = document.getElementById('import-file');
document.getElementById('btn-import-trigger').addEventListener('click', () => {
  fileInput.click();
});

fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      const imported = JSON.parse(evt.target.result);
      if (Array.isArray(imported) && imported.length > 0 && imported[0].code) {
        // Validate and merge basic columns structure from initialData to prevent broken columns
        countriesData = imported.map(item => {
          const original = initialData.find(o => o.code === item.code);
          return {
            code: item.code,
            flag: original ? original.flag : 'br',
            column: original ? original.column : 'left',
            numbers: Array.isArray(item.numbers) ? item.numbers.filter(n => typeof n === 'number').sort((a,b) => a-b) : []
          };
        });
        saveState();
        render();
        alert("Dados importados com sucesso!");
      } else {
        alert("Formato de arquivo inválido!");
      }
    } catch (err) {
      alert("Erro ao ler o arquivo JSON!");
      console.error(err);
    }
  };
  reader.readAsText(file);
  // Reset input value to allow importing the same file again
  fileInput.value = '';
});

// Toolbar Action: Print
document.getElementById('btn-print').addEventListener('click', () => {
  window.print();
});

// Toolbar Action: Reset to initial data
document.getElementById('btn-reset').addEventListener('click', () => {
  const confirmReset = confirm("Tem certeza de que deseja resetar os números para os valores originais da foto?");
  if (confirmReset) {
    countriesData = JSON.parse(JSON.stringify(initialData));
    saveState();
    render();
  }
});

// Toolbar Action: Clear all numbers
document.getElementById('btn-clear').addEventListener('click', () => {
  const confirmClear = confirm("Deseja apagar TODAS as figurinhas faltantes da lista para começar do zero?");
  if (confirmClear) {
    countriesData = countriesData.map(c => {
      c.numbers = [];
      return c;
    });
    saveState();
    render();
  }
});

// Start the app
window.addEventListener('DOMContentLoaded', init);
