(() => {
  const {themes,cards}=window.GAME_DATA;
  const HISTORY_KEY='lpcg-seen-v1', FAV_KEY='lpcg-favorites-v1';
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
  let seen=read(HISTORY_KEY,[]), favorites=read(FAV_KEY,[]), activeTheme='all', showingFavorites=false, current=null;
  const $=id=>document.getElementById(id);
  const stage=$('card-stage'), themesNav=$('themes'), toastEl=$('toast');
  const write=()=>{localStorage.setItem(HISTORY_KEY,JSON.stringify(seen));localStorage.setItem(FAV_KEY,JSON.stringify(favorites))};
  let toastTimer;
  let switchingCard=false;
  function toast(message){toastEl.textContent=message;toastEl.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('show'),1900)}
  function deck(){let list=cards;if(activeTheme!=='all')list=list.filter(c=>c.theme===activeTheme);if(showingFavorites)list=list.filter(c=>favorites.includes(c.id));return list}
  function renderThemes(){
    themesNav.innerHTML='';
    const options=[{id:'all',name:'Tous les thèmes',emoji:'✦',color:'#f6cb45'},...themes];
    options.forEach(t=>{const b=document.createElement('button');b.className=`theme ${activeTheme===t.id?'active':''}`;b.style.setProperty('--theme',t.color);b.innerHTML=`<span class="emoji">${t.emoji}</span>${t.name}`;b.onclick=()=>{activeTheme=t.id;showingFavorites=false;$('favorites-toggle').classList.remove('selected');renderThemes();nextCard()};themesNav.appendChild(b)});
  }
  function nextCard(direction='left'){
    if(switchingCard)return;
    const visibleCard=stage.querySelector('.card');
    if(visibleCard&&!switchingCard){
      switchingCard=true;
      visibleCard.classList.add(direction==='right'?'leaving-right':'leaving-left');
      setTimeout(showNextCard,240);
      return;
    }
    showNextCard();
  }
  function showNextCard(){
    const pool=deck();
    $('deck-label').textContent=showingFavorites?'Mes favoris':activeTheme==='all'?'Toutes les questions':themes.find(t=>t.id===activeTheme).name;
    $('progress-label').textContent=`${pool.length.toLocaleString('fr-FR')} cartes`;
    if(!pool.length){current=null;stage.innerHTML='<div class="empty"><b>Aucune carte ici pour le moment.</b><span>Choisis un autre thème ou ajoute des favoris.</span></div>';updateSave();switchingCard=false;return}
    const available=pool.filter(c=>!seen.includes(c.factId));
    if(!available.length){seen=seen.filter(id=>!pool.some(c=>c.factId===id));write();toast('Le paquet est mélangé à nouveau !')}
    const choices=available.length?available:pool;
    current=choices[Math.floor(Math.random()*choices.length)];
    seen.push(current.factId);seen=seen.slice(-120);write();renderCard();updateSave();switchingCard=false;
  }
  function renderCard(){
    const c=current;
    stage.innerHTML=`<article class="card" id="question-card" role="button" tabindex="0" aria-label="Carte question. Appuyer pour révéler la réponse" style="--theme:${c.color}">
      <div class="card-face card-front"><span class="category-pill">${c.emoji} ${c.themeName}</span><div class="card-symbol">${c.emoji}</div><h2>${c.question}</h2><p class="estimate-hint">À toi d’estimer…</p><span class="card-number">LE PLUS PROCHE GAGNE</span><span class="flip-hint">Toucher pour révéler ↗</span></div>
      <div class="card-face card-back"><span class="answer-label">LA RÉPONSE</span><div class="answer-value">${c.answer}</div><p class="fact">${c.fact}</p><span class="flip-hint">Toucher pour revenir ↗</span></div>
    </article>`;
    const card=$('question-card');card.classList.add('card-entering');requestAnimationFrame(()=>card.classList.remove('card-entering'));let startX=0,startY=0,dragged=false;
    card.onclick=()=>{if(!dragged)card.classList.toggle('flipped');dragged=false};
    card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.classList.toggle('flipped')}};
    card.onpointerdown=e=>{if(e.pointerType==='mouse'){startX=e.clientX;startY=e.clientY;dragged=false}};
    card.onpointerup=e=>{if(e.pointerType!=='mouse')return;const dx=e.clientX-startX,dy=e.clientY-startY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)){dragged=true;nextCard(dx<0?'left':'right')}};
    card.ontouchstart=e=>{startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY};
    card.ontouchend=e=>{const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)){dragged=true;nextCard(dx<0?'left':'right')}};
  }
  function updateSave(){const saved=current&&favorites.includes(current.id);$('save-icon').textContent=saved?'♥':'♡';$('save-label').textContent=saved?'Dans les favoris':'Ajouter aux favoris';$('favorite-count').textContent=favorites.length}
  $('skip-button').onclick=nextCard;
  $('save-button').onclick=()=>{if(!current)return;if(favorites.includes(current.id)){favorites=favorites.filter(id=>id!==current.id);toast('Retirée des favoris')}else{favorites.push(current.id);toast('Ajoutée aux favoris')}write();updateSave();if(showingFavorites&&!favorites.includes(current.id))nextCard()};
  $('favorites-toggle').onclick=()=>{showingFavorites=!showingFavorites;$('favorites-toggle').classList.toggle('selected',showingFavorites);nextCard()};
  $('reset-history').onclick=()=>{seen=[];write();toast('Les questions vues ont été réinitialisées');nextCard()};
  renderThemes();nextCard();
})();
