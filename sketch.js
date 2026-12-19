
function hashString(str) {
  let hash = 0;

  for (let i = 0; i < str.length; i++) {
    hash = Math.imul(31, hash) + str.charCodeAt(i) | 0;
  }

  return hash >>> 0;
}

function seededRNG(seed) {
  let state = hashString(seed);

  return function () {
    let t = state += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function randomInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

var canvasX = 400
var canvasY = 400
var rng = seededRNG(0);
var nome = undefined;

class Tile {
  constructor(number, x, y){
    this.value = number
    this.marked = false;
    this.x = x
    this.y = y
    this.sizeX = canvasX/5
    this.sizeY = canvasY/5
    this.hitbox = createDiv("");
  
    this.hitbox.position(this.x, this.y);
    this.hitbox.size(this.sizeX, this.sizeY);
    this.hitbox.style("position", "absolute");
    this.hitbox.style("background", "transparent");
  
    this.hitbox.mouseClicked(() => this.toggle());
  }
  render(){
    stroke(0)
    strokeWeight(2)
    fill(0,0,0,0)
    rect(this.x,this.y, this.sizeX, this.sizeY)
    textSize(32)
    noStroke()
    fill(100)
    textAlign(CENTER, CENTER)
    let t = text(this.value, this.x +this.sizeX/2, this.y+this.sizeY/2)
    if(this.marked) {
      strokeWeight(8)
      stroke(100,255,100,128)
      let padding = 10
      line(this.x + padding, 
           this.y + padding, 
           this.x+this.sizeX - padding,
           this.y+this.sizeY - padding)
      line(this.x+this.sizeX - padding,
           this.y + padding,
           this.x + padding,
           this.y+this.sizeY - padding)
    }

  }
  toggle() {
    this.marked = !this.marked
  }

}

function changeRng(){
  rng = seededRNG(nome?.value() ?? 0)

}

function criaCartela(){
  let bingoSize = 80
  let numeros = []
  for(let i = 1; i <= bingoSize; i+=1) numeros.push(i);
  
  cartela = []
  let tileSize = canvasX/5

  let intervaloColuna = 15
  let offset = 0
  for(let i = 0;i<5; i+=1){
    intervaloColuna = 15
    for(let j = 0; j<5; j+=1){
      let aux = randomInt(rng, 1, --intervaloColuna)
      cartela.push(new Tile(numeros[offset + aux], i*tileSize, j*tileSize))
      numeros.splice(offset+aux,1)
    }
    offset += intervaloColuna
  }
}
var cartela = []
function setup() {
  nome = createInput()
  nome.position(0,canvasY)
  let b2 = createButton("Definir nome")
  b2.position(160, canvasY)
  b2.mousePressed(changeRng)
  let b = createButton("Criar cartela")
  b.position(250, canvasY)
  b.mousePressed(criaCartela)
  createCanvas(400, 400);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
}



function draw() {
  background(240);
  for(let i = 0; i<cartela.length;i+=1) cartela[i].render();
}
