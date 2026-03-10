function carregar() {
    var msg = window.document.getElementById('msg')
    var img = window.document.querySelector('#foto img') //diz ao JavaScript: "Pegue a imagem que está dentro do elemento com ID foto".
    
    var data = new Date()
    var hora = data.getHours()
    var minuto = data.getMinutes()

 

    msg.innerHTML = `Agora são ${hora} horas e ${minuto} minutos.`
    if (hora >= 0 && hora < 12) {
        //BOM DIA!
        img.src = 'imagens/fotodemanha.png'
        document.body.style.background= '#c6d7e9'
    } else if (hora >= 12 && hora < 18) {
        //BOA TARDE!
        img.src = 'imagens/fotodetarde.png'
        document.body.style.background = '#fa7d3b'
    } else if (hora >= 18 && hora <= 23){
        //BOA NOITE!
        img.src = 'imagens/fotodenoite.png'
        document.body.style.background = '#000c2c'
    }
}


