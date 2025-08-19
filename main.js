const myCanvas= document.getElementById('my-canvas');
const ctx = myCanvas.getContext('2d');

myCanvas.height = window.innerHeight;
myCanvas.width = window.innerWidth;

let drawing = false;
let posX = 0;
let posY = 0;

function loadCanvas() {
    const savedDrawing = localStorage.getItem('canvasDrawing');
    if (savedDrawing) {
        const img = new Image();
        img.src = savedDrawing;
        img.onload = () => {
            ctx.drawImage(img, 0, 0);
        };
    }
}

function saveCanvas() {
    localStorage.setItem('canvasDrawing', myCanvas.toDataURL());
}

myCanvas.addEventListener("mousedown", (e) => {
    init(e);
    drawing = true;
});

myCanvas.addEventListener("mouseup", () => {
    drawing = false;
    saveCanvas();
});

myCanvas.addEventListener("mousemove", (e) => {
    if (drawing) { 
        draw(e); 
    }
});

function init(e) {
    posX = e.offsetX;
    posY = e.offsetY;
}

function draw(e) {
    if (!drawing) return;
    ctx.beginPath();
    ctx.moveTo(posX, posY);
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
    posX = e.offsetX;
    posY = e.offsetY;
}

const blackBtn = document.getElementById('black-btn');
const redBtn = document.getElementById('red-btn');
const blueBtn = document.getElementById('blue-btn');
const greenBtn = document.getElementById('green-btn');
const clearBtn = document.getElementById('clear-btn');
const colorPicker = document.getElementById('color-picker-btn');
const sizeSlider = document.getElementById('size-slider');

clearBtn.addEventListener('click', () => {
    ctx.clearRect(0, 0, myCanvas.width, myCanvas.height);
    localStorage.removeItem('canvasDrawing');
});

blackBtn.addEventListener('click', () => {
    ctx.strokeStyle = '#000000';
    colorPicker.value = '#000000';
});
redBtn.addEventListener('click', () => {
    ctx.strokeStyle = '#FF0000';
    colorPicker.value = '#FF0000';
});
blueBtn.addEventListener('click', () => {
    ctx.strokeStyle = '#0000FF';
    colorPicker.value = '#0000FF';
});
greenBtn.addEventListener('click', () => {
    ctx.strokeStyle = '#00FF00';
    colorPicker.value = '#00FF00';
});
colorPicker.addEventListener('change', (e) => {
    ctx.strokeStyle = e.target.value;
});

sizeSlider.addEventListener('change', (e) => {
    ctx.lineWidth = e.target.value;
});

loadCanvas();
//