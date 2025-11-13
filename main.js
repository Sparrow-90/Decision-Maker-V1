const showAdvaice = document.querySelector('.showAdvice');
const showOptions = document.querySelector('.showOptions'); 
const add = document.querySelector('.add');
const clean = document.querySelector('.clean');
const h1 = document.querySelector('h1');
let responds = []
const input = document.querySelector('input')
const options = document.querySelector('.options');
const audio = document.getElementById('robot')

// Toast notification function
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}


const addRespond = (e)=>{
    if (e) e.preventDefault();
    
    const value = input.value.trim();
    
    // Walidacja - sprawdzenie czy nie jest puste
    if (!value) {
        showToast('Nie można dodać pustej opcji!', 'error');
        return;
    }
    
    // Walidacja - sprawdzenie duplikatów
    if (responds.includes(value)) {
        showToast('Ta opcja już istnieje!', 'error');
        input.value = "";
        return;
    }
    
    // Dodanie opcji
    responds.push(value);
    const li = document.createElement('li');
    li.textContent = value;
    options.appendChild(li);
    
    showToast(`Dodano: ${value}`, 'success');
    input.value = "";
}


add.addEventListener('click', addRespond)

// Obsługa klawiatury - Enter dodaje opcję
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addRespond(e);
    }
});

// Obsługa klawiatury - Escape czyści input
input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        input.value = "";
        input.blur();
    }
});

clean.addEventListener('click', ()=>{
    responds = [];
    options.innerHTML = '';
    showToast('Lista opcji została wyczyszczona', 'info');
})



const bars = () =>{
    const tl = new TimelineMax({ onComplete: bars });
    const scale = ()=>{
        return Math.random() * 2;
    }
    const color = ()=>{
        const colors = ['#f3edbb', '#e64661', '#f7b942']
        return colors[Math.floor(Math.random()*3)]
    }
    const voiceBars = document.querySelectorAll('#elements >*')
    tl.set(voiceBars, {transformOrigin: '50% 50%', repeat: 1})
    tl.staggerTo(voiceBars, .5, {scaleY: scale, yoyo: true, fill: color, ease: Elastic.easeIn}, .05)
    return tl;
}
const blink = () =>{
    const tl = new TimelineMax({repeat: -1, repeatDelay: 5, delay: 3});
    const eyes = document.querySelectorAll('#eye-left, #eye-right');
    tl
      .set(eyes, {transformOrigin: '50% 50%'})
      .to(eyes, .1,{scaleY: 0, fill:'#55bf9b'})
      .to(eyes, .05,{scaleY: 1, fill:'#f3edbb'})
      .to(eyes, .1,{scaleY: 0, fill:'#55bf9b'}, "+=.5")
      .to(eyes, .1,{scaleY: 1, fill:'#f3edbb'})
    return tl;
}
const move = () =>{
    const tl = new TimelineMax({onComplete: move});
    const legs = document.querySelectorAll('#leg-right, #leg-left')
    tl.staggerTo(legs, .2, {y: -20, yoyo: true, repeat: 1}, .1 )
    return tl;
}




const master = new TimelineMax();
master.add(blink(), "start")

showAdvaice.addEventListener('click', ()=>{
    audio.play()
    master.add(bars(),"start")
    master.add(move(-1),"start")
    setTimeout(show, 2000)
    console.log('klik')
})

const show = ()=>{
   if (responds.length === 0) {
       showToast('Najpierw dodaj opcje!', 'error');
       return;
   }
   
   const indexText = Math.floor(Math.random() * responds.length);
   h1.style.transition = 'opacity 0.3s ease-in-out, transform 0.3s ease';
   h1.style.opacity = 0;
   h1.style.transform = 'scale(0.8)';
   
   setTimeout(() => {
    h1.textContent = responds[indexText];
    h1.style.opacity = 1;
    h1.style.transform = 'scale(1)';
    document.body.style.cursor = 'default';
    master.remove(bars());
    master.remove(move());
    showToast(`Wybrano: ${responds[indexText]}`, 'success');
    
    setTimeout(() => {
      clean.click(); // Wywołanie akcji przycisku clean
    }, 5000)
  }, 2000);
}