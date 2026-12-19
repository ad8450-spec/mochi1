// my little dancing mochi!! took inspo from prof moon's dancer code for the class structure and update/display functions
let dancer;

function setup() {
  createCanvas(windowWidth, windowHeight);
  dancer = new AluaDancer(width / 2, height / 2);
}

function draw() {
  background(0);
  drawFloor();
  dancer.update();
  dancer.display();
}

class AluaDancer{
  constructor(startX,startY){
    this.x = startX;
    this.y = startY;
    this.t = 0;
    this.bounce = 0;
    this.swing = 0;
    this.stretch = 0;
  }
  update(){
    this.t += 0.07;
    // wanted my mochi to be a little squishy when dancing instead of just moving up and down, used sin for all 3 movements but with diff values so its not too exaggerated
    this.bounce = sin(this.t)*12;
    this.swing = sin(this.t)*0.15;
    this.stretch = sin(this.t)*0.06;
  }
  display(){
    push();
    translate(this.x,this.y + this.bounce);
    rotate(this.swing);
    scale(1+this.stretch,1-this.stretch);
    noStroke();
    // used the same layering technique as in my previous sketches bc i wanted the mochi to have soft edges and look fluffy rather than just being a pink circle
    for(let i = 160; i > 130; i-=2){
      fill(255,162,199,30);
      ellipse(0,0,i,i);
    }
    fill(255,162,199);
    ellipse(0,0,130,130);
    // little blush on both sides, thought it would make him look even more adorable especially with the happy eyes
    for(let i = 24; i > 10; i-=2){
      fill(225,107,152,40);
      ellipse(-21,12,i,i*0.8);
      ellipse(21,12,i,i*0.8);
    }
    noFill();
    stroke(138,73,45);
    strokeWeight(4);
    strokeCap(ROUND);
    arc(-20,0,16,12,PI,TWO_PI);
    arc(20,0,16,12,PI,TWO_PI);
    arc(0,10,9,10,0,PI);
    // arms, using push and pop again like in my creature prototype so i can rotate each arm individually, negative sin for the other arm so they swing in opposite directions
    push();
    translate(-39,17);
    rotate(sin(this.t)*0.5);
    arc(-8,-5,20,20,HALF_PI,PI);
    noStroke();
    fill(138,73,45);
    circle(-18,-5,7);
    pop();
    push();
    translate(39,17);
    rotate(-sin(this.t)*0.5);
    arc(8,5,20,20,PI+HALF_PI,TWO_PI);
    noStroke();
    fill(138,73,45);
    circle(18,5,7);
    pop();
    // маленькие ножки!! probably my fav part of the mochi, wanted them to be disproportionately small compared to his body and move back and forth like hes doing a little dance
    push();
    translate(-15,35);
    rotate(sin(this.t)*0.4);
    stroke(138,73,45);
    strokeWeight(4);
    line(0,0,-5,20);
    noStroke();
    fill(138,73,45);
    ellipse(-5,20,10,7);
    pop();
    push();
    translate(15,35);
    rotate(-sin(this.t)*0.4);
    stroke(138,73,45);
    strokeWeight(4);
    line(0,0,5,20);
    noStroke();
    fill(138,73,45);
    ellipse(5,20,10,7);
    pop();
    pop();
  }
}
