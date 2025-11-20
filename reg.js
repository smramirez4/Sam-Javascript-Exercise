const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('paymentProof');
const browseBtn = document.getElementById('browseFiles');

browseBtn.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.backgroundColor = '#022E2C';
});

dropZone.addEventListener('dragleave', () => {
    dropZone.style.backgroundColor = '#011E1C';
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    fileInput.files = e.dataTransfer.files;
    dropZone.style.backgroundColor = '#011E1C';
});

// Open file browser
browseBtn.addEventListener("click", () => fileInput.click());

// Detect file changes
fileInput.addEventListener("change", handleFile);

// Drag & Drop Effects
dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.style.borderColor = "#FFD700";
});

dropZone.addEventListener("dragleave", () => {
    dropZone.style.borderColor = "#FFD700";
});

dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    fileInput.files = e.dataTransfer.files; 
    handleFile();
});

// Handle file + allow reselecting new one
function handleFile() {
    const file = fileInput.files[0];
    if (!file) return;

    const fileName = file.name;

    // Update drop-zone with filename + change button
    dropZone.innerHTML = `
        <p><strong>File Selected:</strong></p>
        <p>${fileName}</p>
        <button type="button" id="changeFileBtn" style="
            margin-top: 10px;
            padding: 8px 12px;
            background-color: transparent;
            border: 1px solid #FFD700;
            color: #FFD700;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
        ">Change File</button>
    `;

    // Re-activate “Change File” button
    document.getElementById("changeFileBtn").addEventListener("click", () => {
        fileInput.click();
    });

    // Your JSON with filename only
    const jsonData = {
        paymentProof: fileName
    };

    console.log("JSON:", jsonData);
}
