const horas = document.getElementById('horas');
const minutos = document.getElementById('minutos');
const segundos = document.getElementById('segundos');

const relogio = setInterval(function time() {
    let dateToday = new Date();
    let hr = dateToday.getHours();
    let mn = dateToday.getMinutes();
    let sg = dateToday.getSeconds();

   
    hr = hr < 10 ? '0' + hr : hr;
    mn = mn < 10 ? '0' + mn : mn;
    sg = sg < 10 ? '0' + sg : sg;

    horas.textContent = hr;
    minutos.textContent = mn;
    segundos.textContent = sg;
}, 1000); 