let ants = [];
//review mants' use
// let mants = 88;
let mants = 5;
let r = 15; //size of the ants
let distTarget = r; //distance target
let ant;
let cx = 200;
let cy = 300;
let spdX = 1;
let spdY = 1;
let target;
let startx = 485;
let starty = 150;
let stsizex = 120;
let stsizey = 50;
//images
let img;
//replace or remove start image
let stimg;
let crimg;
//Layers
let front;
//GUI
let gui;
//game state variables
let start = 0;
//title colors
let hu = 360;

async function setup() {
  createCanvas(1050, 700);
  textFont("Georgia");

  front = createGraphics(1050, 700);
  front.clear();
  gui = createGraphics(1050, 700);

  for (let i = 0; i < mants; i += 1) {
    let x = random(width);
    let y = random(height);
    ants.push(new Ant(x, y, r, distTarget));
  }

  //add new start screen at some point?
  stimg = await loadImage("StartScreen.png");
  img = await loadImage("snow-text.jpg");
  crimg = await loadImage("creature3.PNG");
}

function draw() {
  gui.textFont("Georgia");

  if (start < 1) {
    //background(stimg);
    background(80);
    textAlign(CENTER);
    push();
    colorMode(HSB, 360, 100, 100);
    if (hu < 1) {
      hu = 360;
    } else {
      hu -= 1;
    }
    stroke(0);
    fill(hu, 100, 100);
    textSize(83);
    text("Project 3", 390, 95);
    fill(95);
    stroke(hu, 100, 100);
    rectMode(CENTER);
    rect(startx, starty, stsizex, stsizey);
    fill(hu, 100, 100);
    noStroke();
    textSize(30);
    text("Start!", 485, 160);
    pop();
  } else {
    background(img);
    //gui currently unused, but should probably be used for smth else.
    gui.clear();

    //This goes BEFORE the moving ants. Idk why that fixes it but it does I guess???
    image(front, 0, 0);


    //draws/moves ants
    for (let i = 0; i < ants.length; i += 1) {
      ants[i].show();
      ants[i].move(ants[i].target.x, ants[i].target.y, 0.03);
      ants[i].hungry();
      ants[i].sleepy();
      ants[i].nest();

      if (ants[i].contains()) {
        ants.splice(i, 1);
      }


    }


    console.log("Ant 1 In or out of hole: " + ants[0].n + " insleep: " + ants[0].insleep);
    console.log("Ant 2 In or out of hole: " + ants[1].n + " insleep: " + ants[1].insleep);
    console.log("Ant 3 In or out of hole: " + ants[2].n + " insleep: " + ants[2].insleep);
    console.log("Ant 4 In or out of hole: " + ants[3].n + " insleep: " + ants[3].insleep);
    console.log("Ant 5 In or out of hole: " + ants[4].n + " insleep: " + ants[4].insleep);


    noStroke();
    fill(120, 110, 100);
    ellipse(500, 400, 40);

    image(gui, 0, 0);
  }


}

function mousePressed() {
  if (start < 1) {
    if (
      mouseX > startx - stsizex / 2 &&
      mouseX < startx + stsizex / 2 &&
      mouseY > starty - stsizey / 2 &&
      mouseY < starty + stsizey / 2
    ) {
      start += 1;
    }
  }
  //no mouse function to create more ants, but will use this later when I want more to generate at some point or another
  //   else{
  //   mants += 1;
  //   ants.push(new Ant(mouseX, mouseY, 15, distTarget));
  //  }
}

class Ant {
  constructor(x, y, r, distTarget) {
    this.x = random(495, 505);
    this.y = random(395, 405);
    this.r = r;
    this.distTarget = distTarget;
    this.a = 0;
    this.w = 1;
    this.wanderx = this.x;
    this.wandery = this.y;
    this.wanderTime = random(10, 60);
    this.hunger = random(400, 800);
    this.sleep = random(400, 800);
    this.n = 0;
    this.outsleep = 100;
    this.insleep = 0;
    // this.timery = random(10,500);

    this.target = createVector(this.x, this.y);
  }

  show() {
    push();
    translate(this.x, this.y);
    rotate(this.a);

    //ants
    fill(0);
    imageMode(CENTER);
    image(crimg, 0, 0, this.r + 1, this.r);
    stroke(255);
    pop();

    //target
    // fill(255, 0, 0);
    // ellipse(this.target.x, this.target.y, 20);
  }

  nest() {
    this.outsleep = this.outsleep - 1;

    if (this.x > 480 && this.x < 520 && this.y > 380 && this.y < 420 && this.outsleep < 0) {
      this.n = 1
      this.insleep = 100;
      console.log("sleep")
    } else {
      this.n = 0
    }
  }

  hungry() {
    // this.hunger = this.hunger - 1;
  }

  sleepy() {
    // this.sleep = this.sleep - 1;
  }

  contains() {

    if (this.hunger < 0 || this.sleep < 0) {
      return true;
      // console.log("NEED FOOD");
    } else {
      return false;

    }
  }

  move(x, y, speed) {
    if (this.n == 1) {
      this.x = 500;
      this.y = 400;
      this.sleep = random(400, 800);
      if (this.insleep < 0) {
        this.n = 0;
        this.outsleep = 100;
      } else {
        this.insleep = this.insleep - 1;
      }
    } else {
      let dx = x - this.x;
      let dy = y - this.y;
      this.a = atan2(dy, dx);

      let distBtw = dist(x, y, this.x, this.y);
      if (distBtw > this.r / 2) {
        let distTravel = distBtw - this.distTarget;
        this.x += speed * distTravel * cos(this.a);
        this.y += speed * distTravel * sin(this.a);
      }

      let distWander = dist(
        this.target.x,
        this.target.y,
        this.wanderx,
        this.wandery,
      );

      if (distWander > this.w) {
        this.target.x = lerp(this.target.x, this.wanderx, 0.03);
        this.target.y = lerp(this.target.y, this.wandery, 0.03);
      }

      if (this.wanderTime < 0) {
        this.wanderTime = random(20, 1060);
        this.wanderx = random(0, width);
        this.wandery = random(0, height);
      } else {
        this.wanderTime = this.wanderTime - 1;
      }
    }
  }
}
