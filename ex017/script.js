function generate() {
    let num = document.getElementById('initial-num')
    let tab = document.getElementById('tab-sel')
    let msg = document.querySelector('#final-res p')

    if(Number(num.value.length) == 0){
        alert('Erro: Por favor selecione um número!')
    }else{
        msg.innerHTML = 'Tabuada gerada!'
        let n = Number(num.value)
        let i = 1
        while(i <= 10){
            let opt = document.createElement('option')
            opt.text = `${n} * ${i} = ${n * i}`
            opt.value = `tab${i}`
            tab.appendChild(opt)
            i++
        }
    }
}

