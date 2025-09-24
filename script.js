const qrText = document.getElementById('qr-text');
const sizes = document.getElementById('sizes');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const qrContainer = document.querySelector('.qr-body');

let size = sizes.value;
generateBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    isEmptyInput();
});

sizes.addEventListener('change', (e)=> {
    size = e.target.value;
    isEmptyInput();
});

downloadBtn.addEventListener('click', (e)=>{
    let canvas = document.querySelector('.qr-body canvas');
    if (canvas) {
        let imageData = canvas.toDataURL('image/png');
        downloadBtn.href = imageData;
    } else {
        // Fallback for browsers that don't support canvas or if the library
        // creates an image tag for some reason (less common now).
        let img = document.querySelector('.qr-body img');
        if (img) {
            let imgData = img.src;
            downloadBtn.href = imgData;
        } else {
            e.preventDefault(); // Prevent download if no image or canvas is found
            alert("No QR Code to download!");
        }
    }
});

function isEmptyInput(){
    if(qrText.value.length > 0){
        generateQRCode();
    } else {
        alert("Enter the text or URL to generate your QR Code");
    }
}

function generateQRCode(){
    qrContainer.innerHTML = "";
    new QRCode(qrContainer, {
        text: qrText.value,
        height: size,
        width: size,
        colorLight: "#fff",
        colorDark: "#000",
    });
}