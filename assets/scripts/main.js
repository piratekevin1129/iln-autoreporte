function getE(idname){
    return document.getElementById(idname)
}

function overBtn(){
    over_mp3.play()
}

var total_cartas = 4
var actual_carta = 1;
var animating_carta = false;
var animacion_carta = null;

var global_audio = null;

function clickSiguiente(){
    if(!animating_carta){
        intro_mp3.pause()
        if(global_audio!=null){
            global_audio.pause()
        }

        animating_carta = true;
        var next_carta = (actual_carta+1)

        getE('carta-'+actual_carta).style.zIndex = 3
        getE('carta-'+next_carta).style.zIndex = 2
        for(var i = 1;i<=total_cartas;i++){
            if(i!=next_carta&&i!=actual_carta){
                getE('carta-'+i).style.zIndex = 1
                getE('carta-'+i).className = 'carta-container carta-hidden'
            }
        }

        getE('cartas-container').className = 'cartas-out'
    
        getE('carta-'+actual_carta).className = 'carta-container carta1-off'
        getE('carta-'+next_carta).className = 'carta-container carta2-off'
        animacion_carta = setTimeout(function(){
            clearTimeout(animacion_carta)
            animacion_carta = null;
            
            getE('carta-'+actual_carta).style.zIndex = 2
            getE('carta-'+next_carta).style.zIndex = 3
            
            getE('carta-'+actual_carta).className = 'carta-container carta1-on'
            getE('carta-'+next_carta).className = 'carta-container carta2-on'
    
            getE('cartas-container').className = 'cartas-in'
            
            animacion_carta = setTimeout(function(){
                clearTimeout(animacion_carta)
                animacion_carta = null;
    
                for(i = 1;i<=total_cartas;i++){
                    getE('carta-'+i).className = 'carta-container'
                }

                animating_carta = false;
                actual_carta = next_carta

                updatePasos()
            },300)
        },300)

        
        carta_mp3.currentTime = 0
        carta_mp3.play()
    }
}

function clickAnterior(){
    if(!animating_carta){
        intro_mp3.pause()
        if(global_audio!=null){
            global_audio.pause()
        }
        animating_carta = true;
        var prev_carta = (actual_carta-1)

        getE('carta-'+actual_carta).style.zIndex = 3
        getE('carta-'+prev_carta).style.zIndex = 2
        for(var i = 1;i<=total_cartas;i++){
            if(i!=prev_carta&&i!=actual_carta){
                getE('carta-'+i).style.zIndex = 1
                getE('carta-'+i).className = 'carta-container carta-hidden'
            }
        }

        getE('cartas-container').className = 'cartas-out'
    
        getE('carta-'+actual_carta).className = 'carta-container carta2-off'
        getE('carta-'+prev_carta).className = 'carta-container carta1-off'
        animacion_carta = setTimeout(function(){
            clearTimeout(animacion_carta)
            animacion_carta = null;
            
            getE('carta-'+actual_carta).style.zIndex = 2
            getE('carta-'+prev_carta).style.zIndex = 3
            
            getE('carta-'+actual_carta).className = 'carta-container carta2-on'
            getE('carta-'+prev_carta).className = 'carta-container carta1-on'
    
            getE('cartas-container').className = 'cartas-in'
            
            animacion_carta = setTimeout(function(){
                clearTimeout(animacion_carta)
                animacion_carta = null;
    
                for(i = 1;i<=total_cartas;i++){
                    getE('carta-'+i).className = 'carta-container'
                }
                animating_carta = false;
                actual_carta = prev_carta

                updatePasos()
            },300)
        },300)

        carta_mp3.currentTime = 0
        carta_mp3.play()
    }
}

function updatePasos(){
    //pasos
    for(i = 1;i<=total_cartas;i++){
        getE('paso-'+i).className = 'paso'
    }
    getE('paso-'+actual_carta).className = 'paso active'
    for(i = 1;i<actual_carta;i++){
        getE('paso-'+i).className = 'paso visited'
    }
    var percent = parseInt(100/(total_cartas-1))
    getE('paso-line').style.width = percent+'%'
    getE('paso-line').style.width = 'calc('+percent+'% * '+(actual_carta-1)+')'
    getE('paso-line').style.width = '-moz-calc('+percent+'% * '+(actual_carta-1)+')'

    console.log(audios_data)
    console.log(actual_carta-1)
    global_audio = audios_data[actual_carta-1]
    global_audio.currentTime = 0
    global_audio.play()
}