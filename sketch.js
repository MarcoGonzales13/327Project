let dog ;
let trashcan;
let bone;
let bark;
let ending;
let keepPlaying = false;

function preload() {
  ending = loadImage('ending.png');
  dog = loadImage('dog.png');
  trashcan = loadImage('trashcan.png');
  bone = loadImage('bone.png');
  bark = loadSound('bark.mp3');
}

function setup() {
  createCanvas(800, 800);
}



function draw() {
  background('lightblue');
  if (keepPlaying === true) {
    image(ending, 0, 0, 800, 800);
  } else {
    image(dog, 280, 135, 298, 300);
    image(trashcan, 280, 390, 320, 350);
    image(bone, mouseX, mouseY, 50, 50);
  }
}

function mousePressed() {
  if (dist(mouseX, mouseY, 430, 300) < 75) {
    bark.play();
    alert("Yum! I love bones!");
    keepPlaying = true;
  }
}
