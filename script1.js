

//converter metro em cm 
let metroEntrada = Number(prompt('converta metros em centimetros '))
let condicao = prompt('deseja converter cm em mm (s)/(n)')
let cm =  convertMemCM(metroEntrada)

if(condicao === 's'){
    let mm = convertCMenMM(convertMemCM(cm))
    console.log(mm)
}
else{
    console.log('OK')
}
   
//

function convertMemCM(metro){ //isto e um procedimento ou função?
    let cmConvertido = metro * 100 //o que e essa constante 100?
    alert(metro+ 'em cm e = '+ cmConvertido)
    return cmConvertido
}

function convertCMenMM(cm){
    let mmConvertido = cm * 10
    console.log('a conversão do cemtimetro em melimetro foi de:', mmConvertido)
    return mmConvertido 
}