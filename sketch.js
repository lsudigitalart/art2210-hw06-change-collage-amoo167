// Amyla Moore
let img
let img2
let img3
let img4
let img5
let img6
let img7
let img8


function setup(){
    createCanvas(1400, 1400)
    background(230)
    textFont("BBH Sans Bogle")

    let stemAlbums = ['Hold the Girl', 'Fancy Some More', 
        'TLM Soundtrack']
    
    let leafLAlbums = ['Treasure: Epi.', 'Imaginal Disk']

    let leafRAlbums = ['Short n Sweet', 'isolation']

        
    let choice = random(stemAlbums)
    let choiceL = random(leafLAlbums)
    let choiceR = random(leafRAlbums)

    textSize(70)
    
    fill(162, 138, 209)
    text(choiceL, 300, 1100)
    text(choiceR, 750, 1250)
  
    fill(97, 127, 56)
    textAlign(CENTER)
    translate(785, 1135)
    rotate(PI + HALF_PI)
    text(choice, -50, -50)
}


function preload() {
    img7 = loadImage('blueFlower/sns.jpeg')
    img8 = loadImage('blueFlower/disk.png')
    img = loadImage('blueFlower/mymy.jpeg')
    img2 = loadImage('blueFlower/treasure.jpeg')
    img3 = loadImage('blueFlower/fancysomemore.jpeg')
    img4 = loadImage('blueFlower/isolation.jpeg')
    img5 = loadImage('blueFlower/littlemermaid.jpeg')
    img6 = loadImage('blueFlower/holdthegirl.jpeg')
}


function draw() {
    image(img7, 380, 200)
    image(img8, 700, 200)
    image(img, 540, 360)
    image(img2, 540, 80)
    image(img3, 250, 360)
    image(img4, 380, 650)
    image(img6, 830, 360)
    image(img5, 700, 650)
}
