function interact() {

var msg = document.querySelector('#hour-message span')
var pic = document.querySelector('#time-photo img')
var time = new Date()
var hour = time.getHours()

msg.innerHTML = `Agora são ${hour} horas`

if(hour >= 5 && hour < 12) {
    pic.src = 'assets/day-photo.jpeg'
} else if(hour >= 12 && hour < 18){
    pic.src = 'assets/evening-photo.jpeg'
} else {
    pic.src = 'assets/night-photo.jpeg'
}

}

