let id = {name: 'Davi', weight: 63,
gain_weight(p){
console.log('Gained weight')
this.weight += p
console.log(`${this.weight} kg`)
}
}

id.gain_weight(2)