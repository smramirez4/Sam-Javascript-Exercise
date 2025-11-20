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
