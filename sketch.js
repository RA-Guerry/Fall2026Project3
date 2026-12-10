let ants = [];
let mants = 2;
let r = 15; //size of the ants
let distTarget = r; //distance target
let ant;
let hunt = [];
let hunted = 0;
let s = 15; //size of the prey
let prey;
let cx = 200;
let cy = 300;
let spdX = 1;
let spdY = 1;
let target;
let startx = 500;
let starty = 230;
let stsizex = 120;
let stsizey = 50;
//images
let img;
//replace or remove start image
let stimg;
let crimg;
//GUI
let gui;
//game state variables
let start = 0;
let gameover = 0;
//title colors
let hu = 360;
let clack = false;
let sending = false;
let foodStore = 5;
let babyTimer = 800;
let preyTimer = 100;

async function setup() {
  createCanvas(1050, 700);
  textFont("Georgia");
  
  gui = createGraphics(1050, 700);

  for (let i = 0; i < mants; i += 1) {
    let x = random(width);
    let y = random(height);
    ants.push(new Ant(x, y, r, distTarget));
  }

  for (let i = 0; i < hunted; i += 1) {
    let x = -15;
    let y = random(height);
    hunt.push(new Prey(x, y, s));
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
    noStroke();
    fill(0, 250, 200);
    textSize(83);
    text("Winter Survival Game", 500, 150);
    fill(95);
    stroke(0, 250, 200);
    rectMode(CENTER);
    rect(startx, starty, stsizex, stsizey);
    fill(0, 250, 200);
    noStroke();
    textSize(30);
    text("Start!", 500, 240);
    text("Instructions:", 500, 320);
    text("Click on a critter to get them to follow your mouse", 500, 360);
    text("Click again to get them to stop following", 500, 400);
    text("Help the critters hunt food", 500, 440);
    text("But make sure they go back home before they pass out", 500, 480);
    text("Disclaimer: this is the version with the bug, hopefully I will find a fix", 500, 530);
    text("only one critter can sucessfully hunt, also the game breaks sometimes", 500, 570);
    pop();
  } else {
    if (ants.length < 1){
       gameover = 1;
       fill(80);
       rect(0,0,width,height);
       noStroke();
       fill(0, 250, 200);
       textSize(83);
       text("Game Over!", 500, 150);
       fill(95);
       stroke(0, 250, 200);
       rectMode(CENTER);
       rect(startx, starty, stsizex, stsizey);
       fill(0, 250, 200);
       noStroke();
       textSize(30);
       text("Restart", 500, 240);
    } else{
    background(img);

    // gui.fill(150,240,220);
    // gui.rect(-5,-5,380,60);
    gui.textSize(32);
    gui.fill(50);
    gui.text("Food:" + foodStore,20,35);
    gui.text("Critters:" + ants.length,185,35);


    //draws/moves ants
    for (let a = 0; a < ants.length; a += 1) {
      ants[a].show();
      ants[a].move(ants[a].target.x, ants[a].target.y, 0.03);
      ants[a].select();
      ants[a].hungry();
      ants[a].sleepy();
      ants[a].nest();

      if (ants[a].contains()) {
        ants.splice(a, 1);

        gui.clear();
        gui.text("Food:" + foodStore,20,35);
        gui.text("Critters:" + ants.length,185,35);
      }

    }

    for (let i = 0; i < hunt.length; i += 1) {
      hunt[i].show();
      hunt[i].move();
      hunt[i].touch();

      if (hunt[i].eated()) {
        hunt.splice(i, 1);
        foodStore = foodStore + 1;
        gui.clear();
        gui.text("Food:" + foodStore,20,35);
        gui.text("Critters:" + ants.length,185,35);
      }

      //THIS is the problem area but I do not know how to fix it. Seems to only be checking distance to one critter at a time, but it's hard to figure out how to get it to check all of them at once. 
      for (let a = 0; a < ants.length; a += 1) {
       if (hunt.length > 0){
        hunt[i].distAnts = dist(ants[a].x, ants[a].y, hunt[i].prx, hunt[i].pry);
       } else{}
      }

      // console.log(ants[1].x);

    }

    

     if (babyTimer < 0){
      if (foodStore > ants.length * 1.49){
      babyTimer = 800;
      foodStore = foodStore - 1;
      mants += 1;
      ants.push(new Ant(500, 400, r, distTarget));
      gui.clear();
      gui.text("Food:" + foodStore,20,35);
      gui.text("Critters:" + ants.length,185,35);
      } else {
      babyTimer = 800;
      }
      
    } else {
      babyTimer = babyTimer - 1;
    }

     if (preyTimer < 0){
      preyTimer = random(300,600);
      hunted += 1;
      hunt.push(new Prey(random(-300,-20), random(0,700), s));
    } else {
      preyTimer = preyTimer - 1;
    }

    noStroke();
    fill(120, 110, 100);
    ellipse(500, 400, 40);


    image(gui, 0, 0);
   }
  }

// console.log(babyTimer);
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
  } else if (gameover > 0){
      if (
      mouseX > startx - stsizex / 2 &&
      mouseX < startx + stsizex / 2 &&
      mouseY > starty - stsizey / 2 &&
      mouseY < starty + stsizey / 2
    ) {
      start -= 1;
      gameover = 0;

      gui.clear();
      mants = 2;
      foodStore = 5;
      babyTimer = 800;
      preyTimer = 100;
      for (let i = 0; i < mants; i += 1) {
      let x = random(width);
      let y = random(height);
      ants.push(new Ant(x, y, r, distTarget));
      }
     }
    }

  clack = true;
  
// else{
//   mants += 1;
//   ants.push(new Ant(500, 400, r, distTarget));
//  }
}

function mouseReleased() {
  clack = false;
}


class Ant {
  constructor(x, y, r, distTarget,distAnt) {
    this.x = random(495, 505);
    this.y = random(395, 405);
    this.r = r;
    this.distTarget = distTarget;
    this.a = 0;
    this.w = 1;
    this.wanderx = this.x;
    this.wandery = this.y;
    this.wanderTime = random(10, 60);
    this.hunger = 3;
    this.starve = random(50,900);
    this.sleep = random(800, 1300);
    this.totalSleep = this.sleep;
    this.n = 0;
    this.outsleep = 100;
    this.insleep = 0;
    this.colr = 255;
    this.colg = 255;
    this.colb = 255;
    this.clicked = false;
    this.gogo = false;
    this.distAnts = distAnt;
    // this.timery = random(10,500);

    this.target = createVector(this.x, this.y);
  }

  show() {
    push();
    translate(this.x, this.y);
    rotate(this.a);

    fill(this.colr,this.colg,this.colb);
    noStroke();
    ellipse(0, 0, this.r, this.r);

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

  select(){
    let distMouse = dist(this.x, this.y, mouseX, mouseY);
    if (distMouse < this.r){
      this.clicked = true;
    } else {
      this.clicked = false;
    }
    
    if (clack == true && this.clicked == true && sending == false){
      this.gogo = true;
      sending = true;
    } 

  }


  nest() {
    this.outsleep--;

    if (this.x > 480 && this.x < 520 && this.y > 380 && this.y < 420 && this.outsleep < 0) {
        if (this.n == 0) {
            this.insleep = 100;
            if (foodStore < 1){
              foodStore = 0;
              this.hunger = this.hunger - 1;
            } else{
              foodStore = foodStore - 1;
              this.starve = random(50,900);
              gui.clear();
              gui.text("Food:" + foodStore,20,35);
              gui.text("Critters:" + ants.length,185,35);
            }
            
        }

        this.n = 1;
    } else {
        this.n = 0;
    }
}

  hungry() {
    if (foodStore > 0 && this.n == 0){
      this.hunger = 3;
    }

    if (this.hunger < 1){
     this.starve = this.starve - 1;
    } else {}
  }

  sleepy() {

     this.sleep = this.sleep - 1;
    
    if (this.clicked == true || this.gogo == true){
      if (this.sleep/this.totalSleep * 100 < 20){
      this.colr = 0;
      this.colg = 0;
      this.colb = 255;
    } else if (this.sleep/this.totalSleep * 100 < 40){
      this.colr = 60;
      this.colg = 60;
      this.colb = 255;
    } else if (this.sleep/this.totalSleep * 100 < 60){
      this.colr = 115;
      this.colg = 115;
      this.colb = 255;
    } else if (this.sleep/this.totalSleep * 100 < 80){
      this.colr = 155;
      this.colg = 155;
      this.colb = 255;
    } else {
      this.colr = 205;
      this.colg = 205;
      this.colb = 255;
    }
    } else if (this.hunger < 3) {
      if (this.hunger < 1){
      this.colr = 255;
      this.colg = 0;
      this.colb = 255;
    } else if (this.hunger < 2){
      this.colr = 255;
      this.colg = 100;
      this.colb = 255;
    } else{
      this.colr = 255;
      this.colg = 200;
      this.colb = 255;
    } 
    }else {
      if (this.sleep/this.totalSleep * 100 < 20){
      this.colr = 255;
      this.colg = 51;
      this.colb = 51;
    } else if (this.sleep/this.totalSleep * 100 < 40){
      this.colr = 255;
      this.colg = 102;
      this.colb = 102;
    } else if (this.sleep/this.totalSleep * 100 < 60){
      this.colr = 255;
      this.colg = 153;
      this.colb = 153;
    } else if (this.sleep/this.totalSleep * 100 < 80){
      this.colr = 255;
      this.colg = 204;
      this.colb = 204;
    } else {
      this.colr = 255;
      this.colg = 255;
      this.colb = 255;
    }
   }
  }

  contains() {

    if (this.starve < 0 || this.sleep < 0) {
      sending = false;
      return true;
    } else {
      return false;

    }
  }

  move(x, y, speed) {
    if (this.n == 1) {
      this.gogo = false;
      sending = false;
      this.x = 500;
      this.y = 400;
      this.sleep = random(700, 2000);
      this.totalSleep = this.sleep;
  
      this.insleep--;
  
      if (this.insleep <= 0) {
          this.n = 0;
          this.outsleep = 100;
      }
  } else if (this.gogo == true){

    if (clack == true){
      this.gogo = false;
      sending = false;

      this.wanderx = mouseX;
      this.wandery = mouseY;
    } else{
    let dx = x - this.x;
    let dy = y - this.y;
    this.a = atan2(dy, dx);

    let distBtw = dist(x, y, this.x, this.y);
    if (distBtw > this.r / 4) {
      let distTravel = distBtw - this.distTarget;
      this.x += speed * distTravel * cos(this.a);
      this.y += speed * distTravel * sin(this.a);
    }

    this.target.x = lerp(this.target.x, mouseX, 0.04);
    this.target.y = lerp(this.target.y, mouseY, 0.04);
    }

  } else if (this.sleep/this.totalSleep * 100 < 30){
    let dx = x - this.x;
    let dy = y - this.y;
    this.a = atan2(dy, dx);

    let distBtw = dist(x, y, this.x, this.y);
    if (distBtw > this.r / 2) {
      let distTravel = distBtw - this.distTarget;
      this.x += speed * distTravel * cos(this.a);
      this.y += speed * distTravel * sin(this.a);
    }

    this.target.x = lerp(this.target.x, 500, 0.04);
    this.target.y = lerp(this.target.y, 400, 0.04);
    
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

class Prey {
  constructor(x, y, s,distAnts) {
    this.side = floor(random(2));
    this.prx = random(-300,-20);
    this.pry = random(0, 700);
    this.s = s;
    this.pspeed = random(0.3,1.5);
    this.distAnts = distAnts;

    if (this.side == 1){
      this.prx = this.prx + 1400;
    }
  }

  show() {
  
    if (this.side == 0){
      noStroke();
      fill(90);
      ellipse(this.prx, this.pry, this.s);
      ellipse(this.prx + 8, this.pry, this.s/1.5,this.s/1.5);
      fill(255,80,100);
      ellipse(this.prx + 9, this.pry, this.s/3.5,this.s/3.5);
    } else if (this.side == 1){
      noStroke();
      fill(90);
      ellipse(this.prx, this.pry, this.s);
      ellipse(this.prx - 8, this.pry, this.s/1.5,this.s/1.5);
      fill(255,80,100);
      ellipse(this.prx - 9, this.pry, this.s/3.5,this.s/3.5);
    }

    //target
    // fill(255, 0, 0);
    // ellipse(this.target.x, this.target.y, 20);
  }

   move(x, y, speed) {
    if (this.side == 0){
      if (this.prx > width + 50){
        this.prx = random(-300,-20);
        this.pspeed = random(0.3,1.5);
      } else {
        this.prx = this.prx + this.pspeed;
      }
    } else if (this.side == 1){
      if (this.prx < -50){
        this.prx = random(1100,1400);
        this.pspeed = random(0.3,1.5);
      } else {
        this.prx = this.prx - this.pspeed;
      }
    }
   }

   touch(){
      if (this.distAnts < this.s*2) {
        this.pspeed = 3;
      } else if (this.distAnts > this.s*5){
        this.pspeed = random(0.3,1.5);
      }
   }

   eated(){
    if (this.distAnts < this.s/2) {
        return true;
      } else {
        return false;
      }
   }
}