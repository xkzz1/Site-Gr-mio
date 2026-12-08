document.addEventListener("DOMContentLoaded", () => {

    function atualizarRelogio(){
        const agora = new Date();
        const horas = String(agora.getHours()).padStart(2, "0");
        const minutos = String(agora.getMinutes()).padStart(2, "0");
        const segundos = String(agora.getSeconds()).padStart(2, "0");
        const relogio = document.getElementById("relogio");
        if (relogio) {
            relogio.textContent = `${horas}:${minutos}:${segundos}`;
        }
    }
    setInterval(atualizarRelogio, 1000); // 1 segundo
    atualizarRelogio();
    //fim do relogio

    //inicio da alteração do tema
    const btnTema = document.getElementById("btnTema");
    const temaSalvo = localStorage.getItem('tema');

    if (temaSalvo === 'escuro'){
        document.body.classList.add('tema-escuro');
        if (btnTema)
            btnTema.innerHTML = '<i class="bi bi-sun-fill"></i> Tema';
    }

    if(btnTema){
        btnTema.addEventListener("click", ()=>{
            document.body.classList.toggle("tema-escuro");
            const estaEscuro = document.body.classList.contains("tema-escuro");

            if(estaEscuro){
                btnTema.innerHTML = '<i class="bi bi-sun-fill"></i> Tema';
                localStorage.setItem('tema', 'escuro');
            }
            else {
                btnTema.innerHTML = '<i class="bi bi-moon-stars-fill"></i> Tema';
                localStorage.setItem('tema', 'claro');
            }
        });
    }
    //fim da alteração do tema

    //inicio contador
    let contador = 0;
    const displayContador = document.getElementById("contador");
    const btnContar = document.getElementById("btnContar");
    const btnReiniciar = document.getElementById("btnReiniciar");

    //botão gol
    if(btnContar){
        btnContar.addEventListener('click', ()=>{
            contador++;
            if(displayContador){
                displayContador.textContent = contador;
                displayContador.classList.add('contador-animado');
                setTimeout(()=>{
                    displayContador.classList.remove('contador-animado');
                },300);
            }
        });
    }

    if(btnReiniciar){
        btnReiniciar.addEventListener('click', ()=>{
            contador = 0;
            if(displayContador){
                displayContador.textContent = contador;
                displayContador.classList.add('contador-animado');
                setTimeout(()=>{
                    displayContador.classList.remove('contador-animado');
                },300);
            }
        });
    }

    //inicio formulario
    const form = document.getElementById("formContato");
    const alertaSucesso = document.getElementById("alertaSucesso");

    if(form){
        form.addEventListener('submit', (e)=>{
            e.preventDefault(); //impede o envio e a recarga da pagina
            e.stopPropagation(); //impede que o evento "suba"

            if(!form.checkValidity()){
                form.classList.add('was-validated');
                return;
            }

            form.classList.remove('was-validated');
            if(alertaSucesso){
                alertaSucesso.classList.remove('d-none');
            }
            form.reset();

            setTimeout(()=>{
                if(alertaSucesso){
                    alertaSucesso.classList.add('d-none');
                }
            }, 3000);
        });
    }

});
