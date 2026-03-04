{
contador = 0;
cores = [' rgb(248, 226, 237)',  'rgb(253, 193, 223)', 'rgb(255, 196, 225)', 'rgb(240, 208, 224)','rgb(236, 236, 236)'];

function Cores() {
    document.body.style.backgroundColor = cores[contador];
    contador= (contador+ 1) % cores.length;
}
}

const minhaLista = document.getElementById("minhaLista");