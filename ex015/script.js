function verify() {
    var data = new Date()
    var year = data.getFullYear()
    var u_year = document.getElementById('birth-year')
    var res = document.getElementById('final-res')

    if (u_year.value.length == 0 || Number(u_year.value) <= 0 || Number(u_year.value) > year){
        alert('Erro: Dados inválidos! Tente novamente.')
    } else {

        var gender = document.getElementsByName('gender')
        var age = year - Number(u_year.value)

        var u_gender = ''
        var img = document.createElement('img')
        if(gender[0].checked){
        
        u_gender = 'Homem'
        if(age < 11){
            img.setAttribute('src','assets/child-m.jpg')
        }else if(age < 19){
            img.setAttribute('src','assets/teen-m.jpg')
        }else if(age < 50){
            img.setAttribute('src','assets/adult-m.jpg')
        }else{
            img.setAttribute('src','assets/elder-m.jpg')
        }

        }else{
            u_gender = 'Mulher'
        if(age < 11){
            img.setAttribute('src','assets/child-f.jpg')
        }else if(age < 19){
            img.setAttribute('src','assets/teen-f.jpg')
        }else if(age < 50){
            img.setAttribute('src','assets/adult-f.jpg')
        }else{
            img.setAttribute('src','assets/elder-f.jpg')
        }

        }

        res.innerHTML = `Detectamos ${u_gender} com ${age} anos.`
        res.appendChild(img)

    }

}