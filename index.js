const input = document.querySelector("input")
const taches = document.querySelector(".taches")
document.body.addEventListener("keyup", (e)=>{
    if (e.key=="Enter"){
        if (input.value==""){
            alert('Vous devez entrer une valeur')
        }else {
            const tache = document.createElement("div")
            tache.textContent = input.value;
            tache.classList.add('tache');
            const color = '0123456789abcdef';
            let c = '';
            let tab = [...color];
            for (let i = 0 ; i < 3 ; i++){
                let r = Math.floor(Math.random() * tab.length)
                c += tab[r]
            }
            tache.style.background = `#${c}`;
            taches.appendChild(tache)
        }

    }
})