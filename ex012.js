var now = new Date()
var hour = now.getHours() // pega a hora do dispositivo
console.log(`Now it's ${hour} o'clock`)

if(hour < 12){
    console.log(`Good Morning!`)
}else if(hour < 18){
    console.log(`Good Evening!`)
}else{
    console.log(`Good Night!`)
}