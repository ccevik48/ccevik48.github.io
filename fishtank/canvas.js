
const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')

canvas.width = innerWidth - 4
canvas.height = innerHeight - 4

const mouse = {
  x: innerWidth / 2,
  y: innerHeight / 2
}

// Event Listeners
addEventListener('mousemove', (event) => {
  mouse.x = event.clientX
  mouse.y = event.clientY
})

addEventListener('resize', () => {
  canvas.width = innerWidth - 4
  canvas.height = innerHeight - 4
})

// Fish image locations
var imgLoc = [
  'fish/green.png',
  'fish/orange.png',
  'fish/carp.png',
  'fish/angel.png',
  'fish/bass.png',
  'fish/catf.png',
  'fish/coel.png',
  'fish/dace.png',
  'fish/eel.png',
  'fish/killif.png',
  'fish/knife.png',
  'fish/salmon.png',
  'fish/smelt.png',
  'fish/snapper.png',
  'fish/steel.png',
  'fish/string.png',
  'fish/sweet.png',
  'fish/trout.png',
  'fish/arapaima.png',
  'fish/bluegill.png',
  'fish/char.png',
  'fish/cherry.png',
  'fish/goby.png',
  'fish/goldfish.png',
  'fish/guppy.png',
  'fish/herabuna.png',
  'fish/koi.png',
  'fish/loach.png',
  'fish/palechub.png',
  'fish/piranha.png',
  'fish/snakehead.png'
]

// Load fish images
var fishPics = new Array()

for (var j = 0; j < imgLoc.length; j++) {
  fishPics[j] = new Image()
  fishPics[j].src = imgLoc[j]
}

console.log(fishPics)

class Fish {
  constructor(imgsrc) {
    // Initial position
    this.x = (canvas.width * 1.5) * Math.random() - canvas.width / 2.5
    this.y = (canvas.height * 1.5) * Math.random() - canvas.height / 2.5

    // Initial destination
    this.newX = (canvas.width * 1.5) * Math.random() - canvas.width / 2.5
    this.newY = (canvas.height * 1.5) * Math.random() - canvas.height / 2.5

    this.imgsrc = imgsrc
    this.flipped = false

    // Weighted random fish size
    const chance = Math.random()

    if (chance < 0.30) {
      // Small fish: 30% chance
      this.size = 50 + Math.random() * 50

    } else if (chance < 0.80) {
      // Medium fish: 50% chance
      this.size = 100 + Math.random() * 75

    } else if (chance < 0.95) {
      // Large fish: 15% chance
      this.size = 175 + Math.random() * 100

    } else {
      // Giant fish: 5% chance
      this.size = 275 + Math.random() * 125
    }

    // Horizontal and vertical velocity
    this.vx = 0
    this.vy = 0

    // Random swimming speed influenced by fish size
    // Smaller fish generally swim faster
    this.speed = (0.5 + Math.random() * 1.5)
                 * Math.pow(155 / this.size, 0.5)

    // Random phase for vertical drifting
    this.phase = Math.random() * Math.PI * 2

    // Start independent destination timer
    this.scheduleNextPoint()
  }

  draw() {
    drawImage1(
      this.imgsrc,
      this.x - this.size / 2,
      this.y - this.size / 2,
      this.size,
      this.size,
      0,
      this.flipped
    )
  }

  swim() {
    const dx = this.newX - this.x
    const dy = this.newY - this.y

    const distance = Math.hypot(dx, dy)

    // Slow down when approaching the destination
    const targetSpeed = Math.min(
      this.speed,
      distance * 0.05
    )

    // Calculate desired velocity
    const targetVX = distance > 0
      ? (dx / distance) * targetSpeed
      : 0

    const targetVY = distance > 0
      ? (dy / distance) * targetSpeed
      : 0

    // Gradually adjust velocity for smooth movement
    this.vx += (targetVX - this.vx) * 0.02
    this.vy += (targetVY - this.vy) * 0.02

    // Move the fish
    this.x += this.vx
    this.y += this.vy

    // Gentle sinusoidal vertical drifting
    this.y += Math.sin(
      performance.now() * 0.002 + this.phase
    ) * 0.15

    // Face the direction of movement
    if (Math.abs(this.vx) > 0.1) {
      this.flipped = this.vx > 0
    }
  }

  goToPoint() {
    // Choose a new random destination
    this.newX = (canvas.width * 3) * Math.random() - canvas.width
    this.newY = (canvas.height * 3) * Math.random() - canvas.height
  }

  scheduleNextPoint() {
    // Random delay between 2 and 8 seconds
    const delay = 2000 + Math.random() * 6000

    setTimeout(() => {
      this.goToPoint()
      this.scheduleNextPoint()
    }, delay)
  }

  update() {
    this.swim()
    this.draw()
  }
}

// Create fish
var fishArr2 = new Array()

for (var j = 0; j < imgLoc.length; j++) {
  fishArr2[j] = new Fish(fishPics[j])
}

console.log(fishArr2)

// Animation Loop
function animate() {
  requestAnimationFrame(animate)

  c.clearRect(0, 0, canvas.width, canvas.height)

  // Aquarium background
  c.fillStyle = "#0066FF"
  c.fillRect(0, 0, canvas.width, canvas.height)

  // Update all fish
  fishArr2.forEach(f => {
    f.update()
  })
}

animate()

// https://nookipedia.com/wiki/Category:Animal_Crossing_fish_sprites_upscaled

function drawImage1(img, x, y, width, height, deg, flip, flop, center) {
  c.save()

  if (typeof width === "undefined") width = img.width
  if (typeof height === "undefined") height = img.height
  if (typeof center === "undefined") center = false

  // Set rotation point to center of image
  if (center) {
    x -= width / 2
    y -= height / 2
  }

  // Set the origin to the center of the image
  c.translate(x + width / 2, y + height / 2)

  // Rotate the canvas around the origin
  var rad = 2 * Math.PI - deg * Math.PI / 180
  c.rotate(rad)

  // Flip/flop the canvas
  var flipScale = flip ? -1 : 1
  var flopScale = flop ? -1 : 1

  c.scale(flipScale, flopScale)

  // Draw the image
  c.drawImage(img, -width / 2, -height / 2, width, height)

  c.restore()
}


/*

Setting	Current value	Effect
Minimum swimming speed	0.5	Speed of the slowest fish
Maximum swimming speed	2.0	Speed of the fastest fish
Steering strength	0.02	How quickly fish change direction
Deceleration strength	0.05	How fish slow down near destinations
Vertical drifting strength	0.15	How much fish bob up and down
Vertical drifting frequency	0.002	How frequently fish bob
Minimum destination delay	2000	2 seconds
Maximum destination delay	8000	8 seconds

*/
