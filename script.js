const rowsDiv = document.getElementById('rows');
const saveBtn = document.getElementById('saveBtn');

function updateInnerRowNumbers(innerRowsGroup) {
    const innerRows = innerRowsGroup.querySelectorAll('.innerRow');
    innerRows.forEach((row, index) => {
        row.childNodes[0].textContent = `${index + 1}. `;
    });
}

function addInnerRow(innerRowsGroup) {
    const innerRow = document.createElement('div');
    innerRow.classList.add('innerRow');
    const count = innerRowsGroup.querySelectorAll('.innerRow').length + 1;
    innerRow.innerHTML = `
        ${count}. <input type="text" placeholder="Ism" />
        <input type="number" placeholder="Most" max="999" />
        <input type="number" placeholder="Koronka" max="999" />
        <input type="number" placeholder="Edinissa" max="999" />
        <input type="checkbox" />
        <input type="number" placeholder="Qolgan pul" />
        <button class="deleteBtn">O'chirish</button>
    `;
    innerRowsGroup.appendChild(innerRow);

    innerRow.querySelector('.deleteBtn').addEventListener('click', () => {
        innerRow.remove();
        updateInnerRowNumbers(innerRowsGroup);
    });
}

function addRow(isFirst = false) {
    const row = document.createElement('div');
    row.classList.add('row');
    row.innerHTML = `
        <select>
            <option value="Titan">Titan</option>
            <option value="Limon">Limon</option>
        </select>
        <button class="addOuterBtn">+</button>
        <input type="date" />
        <button class="addInnerBtn">+</button>
        ${isFirst ? '' : '<button class="deleteBtn">O\'chirish</button>'}
    `;
    rowsDiv.appendChild(row);

    const innerRowsGroup = document.createElement('div');
    innerRowsGroup.classList.add('innerRowGroup');
    row.after(innerRowsGroup);

    row.querySelector('.addInnerBtn').addEventListener('click', () => addInnerRow(innerRowsGroup));
    row.querySelector('.addOuterBtn').addEventListener('click', () => addRow());

    const deleteBtn = row.querySelector('.deleteBtn');
    if(deleteBtn) {
        deleteBtn.addEventListener('click', () => {
            innerRowsGroup.remove();
            row.remove();
        });
    }
}

addRow(true);

// Yuklash va JPG yaratish
saveBtn.addEventListener('click', () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    // O'lchamlar
    const width = 1000;
    const lineHeight = 30;
    let height = 50; // boshlang'ich
    const allRows = [];
    document.querySelectorAll('#rows .row').forEach(row => {
        const select = row.querySelector('select').value;
        const date = row.querySelector('input[type=date]').value;
        allRows.push(`${select} | ${date}`);
        const innerRowsGroup = row.nextElementSibling;
        innerRowsGroup.querySelectorAll('.innerRow').forEach(inner => {
            let values = [];
            inner.querySelectorAll('input').forEach(input => {
                if(input.type === 'checkbox') values.push(input.checked ? '✔' : '');
                else values.push(input.value);
            });
            allRows.push(values.join(' | '));
        });
    });
    height += allRows.length * lineHeight;
    canvas.width = width;
    canvas.height = height;

    // Fon
    ctx.fillStyle = "#004d40";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Matn
    ctx.fillStyle = "#ffffff";
    ctx.font = "18px Arial";
    allRows.forEach((text, index) => {
        ctx.fillText(text, 20, 30 + index * lineHeight);
    });
});
