// 設置當前日期時間
function setDateTime() {
    const now = new Date();
    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    
    document.getElementById('currentDateTime').textContent = 
        `今日：${now.toLocaleDateString('zh-TW', dateOptions)} ${now.toLocaleTimeString('zh-TW', timeOptions)}`;
}
setDateTime();
setInterval(setDateTime, 1000); // 每秒更新時間

// 加入日誌條目
function addLogEntry() {
    const project = document.getElementById('projectInput').value;
    const startTime = document.getElementById('startTimeInput').value;
    const endTime = document.getElementById('endTimeInput').value;
    
    if (!project) {
        alert("請輸入項目名稱！");
        return;
    }

    const tableBody = document.getElementById('logTableBody');
    const newRow = tableBody.insertRow();
    
    // 項目
    newRow.insertCell(0).textContent = project;
    // 開始時間
    newRow.insertCell(1).textContent = startTime;
    // 完成時間
    newRow.insertCell(2).textContent = endTime;
    // 勾核 (使用 checkbox 模擬勾核)
    const checkCell = newRow.insertCell(3);
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = false; // 預設未勾選
    checkCell.appendChild(checkbox);

    // 清空輸入框
    document.getElementById('projectInput').value = '';
}

// 匯出日誌為 Markdown 檔案
function exportLog() {
    const now = new Date();
    const dateString = now.toLocaleDateString('zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '-');
    
    let content = `# ⛩️ 花蓮聖地慈惠堂總堂 ${dateString} 工作日誌 ⛩️\n\n`;
    content += "## 📜 功課記錄清單\n\n";
    content += "| 項目 | 開始時間 | 完成時間 | 勾核完成 |\n";
    content += "| :--- | :--- | :--- | :---: |\n";
    
    const rows = document.getElementById('logTableBody').rows;
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const project = row.cells[0].textContent;
        const start = row.cells[1].textContent;
        const end = row.cells[2].textContent;
        // 檢查 checkbox 是否勾選
        const isChecked = row.cells[3].querySelector('input[type="checkbox"]').checked ? '✅ 已勾核' : '❌ 未完成';

        content += `| ${project} | ${start} | ${end} | ${isChecked} |\n`;
    }

    // 創建 Blob 和下載連結 (在打包成 EXE 後也能正常運行)
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${dateString}_Cihuei_Log.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert("日誌已匯出！請檢查下載目錄。");
}