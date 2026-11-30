var day = new Date()
var day_week = day.getDay()

switch(day_week) {
    case 0:
    console.log(`It's sunday!`)
    break

    case 1:
    console.log(`It's monday!`)
    break

    case 2:
    console.log(`It's tuesday!`)
    break

    case 3:
    console.log(`It's wednesday!`)
    break

    case 4:
    console.log(`It's thursday!`)
    break

    case 5:
    console.log(`It's friday!`)
    break

    case 6:
    console.log(`It's saturday!`)
    break

    default:
    console.log(`Error, your day couldn't be identified`)

    
}