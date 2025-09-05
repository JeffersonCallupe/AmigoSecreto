// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = []; 

function agregarAmigo(){
    let nombre = document.querySelector('#amigo').value;
    
    if(!nombre.trim()){
        alert('Por favor, inserte un nombre.')
    }else{
        amigos.push(nombre);
        document.querySelector('#amigo').value = ''; 
        actualizarAmigo()
    }
}



function actualizarAmigo(){
    let lista = document.querySelector('#listaAmigos')
    lista.innerHTML = " ";
    amigos.forEach(amigo => {
        let li = document.createElement('li');
        li.textContent = amigo; 
        lista.appendChild(li)
    });
}


function sortearAmigo(){
    let resultado = document.querySelector('#resultado');
    let lista = document.querySelector('#listaAmigos')
    lista.innerHTML = " ";
    let sorteado = Math.floor( Math.random() * amigos.length )  ; 
    resultado.innerHTML = `El amigo secreto es: ${amigos[sorteado]}`
}







