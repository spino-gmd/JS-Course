function count() {

let beg = document.getElementById('txt-b')
    let end = document.getElementById('txt-e')
    let step = document.getElementById('txt-s')
    let res = document.getElementById('final-res')

    if(beg.value.length == 0 || end.value.length == 0 || step.value.length == 0){
        res.innerHTML = 'Impossível contar!'
        alert('Erro: Faltam dados!')
    }else{
        res.innerHTML = 'Contando: <br>'
        let b = Number(beg.value)
        let e = Number(end.value)
        let s = Number(step.value)

        if(s <= 0){
            alert('Erro: Passo inválido! Convertido em 1 por vez.')
            s = 1
        }

        if(b < e){
        for(let i = b; i <= e;i += s){
            res.innerHTML += `${i} \u{1F449}`
        }
        res.innerHTML += `\u{1F3C1}`

        }else{
            for(let i = b; i >= e;i -= s){
            res.innerHTML += `${i} \u{1F449}`
        }
            res.innerHTML += `\u{1F3C1}`
        }
    }

}

