let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d"); // This gives you the drawing context, like a pencil

function drawGrass(context) {
pencil.fillStyle="#00b126ff";
pencil.fillRect(0, 300, 500, 100);
}

function drawSun(context) {
pencil.beginPath();
pencil.arc(350, 50, 40, 0, Math.PI * 2);
pencil.fillStyle = "#e5ff00ff";
pencil.fill();
pencil.closePath();
}

function drawBoulder(context) {
pencil.fillStyle = "brown";
        pencil.strokeStyle = "purple";
        pencil.lineWidth = 3;
        pencil.beginPath();
        pencil.moveTo(100, 260);
        pencil.lineTo(150, 230);
        pencil.lineTo(200, 300);
        pencil.lineTo(120, 350);
        pencil.lineTo(60, 320);
        pencil.closePath();
        pencil.fill();
        pencil.stroke();
}

document.getElementById('grass').addEventListener('click', function() {
    drawGrass(grass);
});

document.getElementById('sun').addEventListener('click', function() {
    drawSun(sun);
});

document.getElementById('boulder').addEventListener('click', function() {
    drawBoulder(boulder);
});