document.querySelectorAll('.route-video').forEach((video) => {
  const setSpeed = () => { video.playbackRate = 0.6; };
  video.defaultPlaybackRate = 0.6;
  setSpeed();
  video.addEventListener('loadedmetadata', setSpeed, { once: true });
});

function maxContact(url) {
  return `<a href="${url}" target="_blank" rel="noopener" aria-label="Написать в MAX" title="MAX"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 2a10 10 0 1 1-4.3 19l-4.9 1 1.1-4.6A10 10 0 0 1 12 2Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z"/></svg></a>`;
}
function phoneMessengers(phone, maxLink) {
  return `<span class="phone-messengers"><a href="https://wa.me/${phone}" aria-label="WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19l1-4a8 8 0 1 1 3 3z" fill="none" stroke="currentColor" stroke-width="2"/><path fill="currentColor" d="M9 8c-3 2 3 8 6 7l1-2-3-1-1 1-2-2 1-1-1-2z"/></svg></a><a href="https://t.me/+${phone}" aria-label="Telegram" title="Telegram"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 11l18-7-4 16-6-5-3 3 1-5 8-6-10 6z"/></svg></a>${maxLink}</span>`;
}
// Укажите полные ссылки на рабочие аккаунты компании.
const contacts = { telegram: '', whatsapp: '' };
const phoneLinks = `<div class="contact-phones">
  <div><span>Андрей</span><a href="tel:+79025066141">+7 (902) 506-61-41</a>${phoneMessengers('79025066141', `
    <!-- Ссылка на профиль Андрея в MAX -->
    ${maxContact('https://max.ru')}`)}</div>
  <div><span>Алексей</span><a href="tel:+79140768425">+7 (914) 076-84-25</a>${phoneMessengers('79140768425', `
    <!-- Ссылка на профиль Алексея в MAX -->
    ${maxContact('https://max.ru')}`)}</div>
</div>`;
const officeAddress = 'Владивосток, ул. Нейбута, 99';
const officeDetails = `<address class="office-address"><strong>Авторынок «Зелёный угол»</strong><span>Приморский край<br>${officeAddress}</span><span class="office-parking">Стоянка № 2</span></address>`;
const mapQuery = encodeURIComponent(officeAddress);
const mapUrl = `https://yandex.ru/maps/?text=${mapQuery}`;
const page = document.body.dataset.page;
const nav = [['home','index.html','Главная'],['catalog','catalog.html','Каталог'],['order','order.html','Расчёт'],['steps','steps.html','Этапы']];
const channels = [['Telegram',contacts.telegram],['WhatsApp',contacts.whatsapp]].filter(([,url])=>url);
const messengers = `<span class="messengers">${channels.length ? channels.map(([label,url])=>`<a href="${url}">${label}</a>`).join('') : '<a href="tel:+79025066141">Позвонить</a>'}</span>`;
document.querySelector('#header').innerHTML = `<div class="wrap top"><a class="logo" href="index.html"><span>◈</span> Триазиум Авто</a><nav aria-label="Основное меню">${nav.map(([id,url,name])=>`<a ${page===id?'aria-current="page"':''} href="${url}">${name}</a>`).join('')}<a href="order.html#contacts">Контакты</a></nav>${messengers}<a class="button" href="order.html#order">Оставить заявку</a></div><div class="wrap rates" id="rates" aria-live="polite">Курс ЦБ РФ · USD — · JPY — · CNY — · KRW —</div>`;
document.querySelector('#footer').innerHTML = `
  <section class="wrap contacts-panel" id="contacts" aria-labelledby="contacts-title">
    <h2 id="contacts-title">Контакты</h2>
    <div class="contacts-grid">
      <div class="contacts-card"><h3>Авто под заказ</h3>${phoneLinks}</div>
      <div class="contacts-card contact-location">
        <div class="contact-location-info">
        <h3>Где нас найти</h3>
        ${officeDetails}
        <a class="contact-email" href="mailto:triaziumauto@mail.ru">triaziumauto@mail.ru</a>
        <a class="contact-map-link" href="${mapUrl}" target="_blank" rel="noopener noreferrer">Открыть в Яндекс Картах ↗</a>
        </div>
        <div class="contact-map-frame">
          <iframe class="mobile-2gis-map" src="https://www.openstreetmap.org/export/embed.html?bbox=131.953138%2C43.122624%2C131.965138%2C43.127624&amp;layer=mapnik&amp;marker=43.125124%2C131.959138" loading="lazy" title="OpenStreetMap: Владивосток, ул. Нейбута, 99"></iframe>
          <iframe class="desktop-map" src="https://yandex.ru/map-widget/v1/?ll=131.959138%2C43.125124&amp;z=17&amp;pt=131.959138,43.125124,pm2blm" loading="lazy" title="Яндекс Карты: Владивосток, ул. Нейбута, 99"></iframe>
        </div>
      </div>
    </div>
  </section>
  <div class="wrap foot">
    <span>© 2026 Триазиум Авто · Владивосток</span>
    <a href="privacy.html">Политика конфиденциальности</a>
  </div>`;

const mobileHeader = document.createElement('div');
mobileHeader.className = 'mobile-header';
const desktopTop = document.querySelector('#header .top');
mobileHeader.append(desktopTop.querySelector('.logo').cloneNode(true));
mobileHeader.insertAdjacentHTML('beforeend', `
  <div class="mobile-messengers">
    <!-- Если номер скрыт в настройках Telegram, замени на https://t.me -->
    <a class="mobile-telegram" href="https://t.me" target="_blank" rel="noopener" aria-label="Написать в Telegram">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/><path fill="currentColor" d="m6 11.5 11.7-4.6c.5-.2.8.1.7.6l-2 9.3c-.1.5-.5.7-.9.4l-3.2-2.3-1.5 1.5c-.2.2-.3.2-.5.2l.2-3.2 5.8-5.2-7.2 4.5-3-.9c-.4-.1-.4-.4-.1-.6Z"/></svg>
    </a>
    <!-- Вставь сюда свою прямую ссылку на чат из профиля в приложении MAX -->
    <a class="mobile-max" href="https://max.ru" target="_blank" rel="noopener" aria-label="Написать в MAX">
      <svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2.5a9.5 9.5 0 1 1-4.1 18l-4.7 1 1-4.4A9.5 9.5 0 0 1 12 2.5Z"/><circle cx="12" cy="12" r="4.6"/></g></svg>
    </a>
    <a class="mobile-whatsapp" href="https://wa.me" target="_blank" rel="noopener" aria-label="Написать в WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M21 11.5a9 9 0 0 1-13.4 7.9L3 21l1.5-4.6A9 9 0 1 1 21 11.5Z"/><path fill="currentColor" d="M8.7 6.8c-.5-.2-1.1.3-1.4.9-.9 1.7.6 4.2 2.4 6 1.8 1.7 4.3 2.9 5.8 2 .7-.4 1-1.2.8-1.6l-2.4-1.2c-.3-.1-.6.4-1.1 1-.9-.3-2.7-1.8-3.1-3 .4-.4.9-.8.7-1.2L9.3 7l-.6-.2Z"/></svg>
    </a>
  </div>
  <details class="mobile-menu">
    <summary aria-label="Основное меню"><span class="mobile-menu-icon" aria-hidden="true"><i></i><i></i><i></i></span></summary>
    <div class="mobile-menu-backdrop" aria-hidden="true"></div>
    <div class="mobile-menu-panel"></div>
  </details>`);
const mobileMenu = mobileHeader.querySelector('details');
const desktopActions = document.createElement('div');
desktopActions.className = 'desktop-header-actions';
const desktopMessengers = mobileHeader.querySelector('.mobile-messengers').cloneNode(true);
desktopMessengers.className = 'desktop-messengers';
const callLink = desktopTop.querySelector('.messengers');
callLink.after(desktopActions);
desktopActions.append(callLink, desktopMessengers, desktopTop.querySelector('.button'));
const mobileViewport = window.matchMedia('(max-width: 768px)');
const mobilePanel = mobileHeader.querySelector('.mobile-menu-panel');
mobilePanel.append(desktopTop.querySelector('nav').cloneNode(true), desktopTop.querySelector('.button').cloneNode(true));
document.querySelector('#header').prepend(mobileHeader);
const closeMobileMenu = () => {
  mobileMenu.open = false;
  mobileMenu.querySelector('summary').focus({preventScroll: true});
};
mobileMenu.querySelector('.mobile-menu-backdrop').addEventListener('click', closeMobileMenu);
mobilePanel.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMobileMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileViewport.matches && mobileMenu.open) closeMobileMenu();
});
mobileViewport.addEventListener('change', () => { mobileMenu.open = false; });
const rateBox = document.querySelector('#rates');
const currencyCodes = ['USD', 'JPY', 'CNY', 'KRW'];
const mobileRates = document.createElement('div');
mobileRates.className = 'rates mobile-rates';
mobileRates.tabIndex = 0;
mobileRates.setAttribute('role', 'region');
mobileRates.setAttribute('aria-label', 'Курсы валют ЦБ РФ');
mobileRates.setAttribute('aria-live', 'polite');
mobileRates.innerHTML = '<span class="rates-badge">ЦБ РФ</span>' + currencyCodes.map((code, index) =>
  `${index ? '<span aria-hidden="true" class="rates-separator">·</span>' : ''}<span class="rates-currency">${code} <strong>—</strong></span>`
).join('');
rateBox.parentElement.after(mobileRates);
mobileRates.before(rateBox);
const mobileValues = mobileRates.querySelectorAll('strong');
fetch('https://www.cbr-xml-daily.ru/daily_json.js').then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{
  const date = new Date(data.Date).toLocaleDateString('ru-RU');
  const rates = currencyCodes.map(code => data.Valute[code]);
  rateBox.textContent = `Курс ЦБ РФ на ${date} · ` + rates.map(({Value, Nominal}, index) =>
    `${currencyCodes[index]} ${Nominal} = ${Value.toLocaleString('ru-RU')} ₽`
  ).join(' · ');
  rates.forEach(({Value, Nominal}, index) => {
    mobileValues[index].textContent = `${Nominal === 1 ? '' : `${Nominal} = `}${Value.toFixed(2)} ₽`;
  });
}).catch(() => {
  rateBox.textContent = 'Курс ЦБ РФ недоступен · USD — · JPY — · CNY — · KRW —';
  mobileValues.forEach(value => { value.textContent = '—'; });
});

const cars = [
  ['Япония','Toyota Corolla Touring',1750000],['Корея','Hyundai Tucson',2550000],['Китай','Geely Monjaro',3250000],
  ['Япония','Mazda CX-5',2350000],['Корея','Kia Sportage',2490000],['Китай','Changan UNI-K',2890000],
  ['Япония','Honda Fit',1550000],['Корея','Kia Sorento',3200000],['Китай','Haval Jolion',2150000],
  ['Япония','Nissan X-Trail',2600000],['Корея','Hyundai Kona',2250000],['Китай','MG HS',2450000],
  ['Япония','Subaru Forester',2700000],['Корея','Genesis GV70',4250000],['Китай','GAC GS8',3650000],
  ['Япония','Toyota RAV4',2950000],['Корея','Hyundai Santa Fe',3450000],['Китай','Chery Tiggo 8',2650000],
  ['Япония','Honda Vezel',2050000],['Корея','Kia K5',2700000],['Китай','BYD Atto 3',2850000],
  ['Япония','Daihatsu Rocky',1650000],['Корея','Hyundai Creta',2050000],['Китай','Exeed VX',4300000],
  ['Япония','Daihatsu Thor',1450000],['Корея','Hyundai Elantra',2150000],['Китай','Geely Coolray',2100000],
  ['Япония','Honda Step Wagon',2400000],['Корея','Hyundai Sonata',2750000],['Китай','Tank 300',3950000],
  ['Япония','Mazda CX-3',1750000],['Корея','Kia Ceed',1950000],['Китай','Great Wall Poer',3150000],
  ['Япония','Mitsubishi Eclipse Cross',2250000],['Корея','Kia Rio',1650000],['Китай','Tank 500',5500000],
  ['Япония','Nissan March',1050000],['Китай','Zeekr 007',4400000],
  ['Япония','Suzuki Hustler',1200000],['Япония','Toyota Corolla Axio',1550000],['Япония','Toyota Yaris Cross',1950000],
  ['Япония','Suzuki Jimny',2000000],['Корея','Hyundai Palisade',4350000],['Китай','BYD Seal',3900000],
  ['Япония','Toyota Prius',2250000],['Корея','Kia Carnival',3850000],['Китай','Omoda C5',2250000],
  ['Япония','Mazda CX-30',2100000],['Корея','Kia Seltos',2200000]
];
const photoExtensions = {'Kia K5':'png','Omoda C5':'png','BYD Seal':'webp'};
const commonsPhotos = new Set(['BYD Atto 3','Suzuki Jimny','Hyundai Palisade','Toyota Prius','Kia Carnival','Omoda C5','Mazda CX-30','Kia Seltos']);
const money = new Intl.NumberFormat('ru-RU');
const list = document.querySelector('#cars');
const countries=new Map([['japan','Япония'],['korea','Корея'],['china','Китай']]);
let activeCountry=(page==='catalog' && countries.get(new URLSearchParams(location.search).get('country'))) || 'Все';
const search=document.querySelector('#model-search');
const budget=document.querySelector('#catalog-budget');
const count=document.querySelector('#catalog-count');
const mobileCatalog=page==='catalog' ? window.matchMedia('(max-width: 768px)') : null;
const desktopCatalog=mobileCatalog && window.matchMedia('(min-width: 769px)');
const moreCars=document.querySelector('#catalog-more');
const catalogPageSize=6;
document.querySelector('#catalog-pricing-link')?.addEventListener('click',event=>{
  if(!desktopCatalog?.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
  const pricing=document.querySelector('#catalog-pricing');
  event.preventDefault();
  pricing.focus({preventScroll:true});
  pricing.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
});
let visibleCars=catalogPageSize;
const back=document.querySelector('#catalog-back');
function render(appendFrom=0) {
  const query=(search?.value || '').toLowerCase().trim().replace(/[-\s]/g,'');
  const limit=Number(budget?.value || 0);
  const matches=cars.filter(([origin,model,price])=>
    (activeCountry==='Все' || origin===activeCountry) &&
    model.toLowerCase().replace(/[-\s]/g,'').includes(query) &&
    (!limit || (price && price<=limit)));
  const paginated=desktopCatalog?.matches;
  const selected=page==='home' ? [...countries.values()].map(country=>cars.find(([origin])=>origin===country)) :
    paginated ? matches.slice(appendFrom,visibleCars) : matches;
  if(count)count.textContent=`Найдено моделей: ${matches.length}`;
  const markup=selected.map(([origin,model,price])=>{
    const photo=model.toLowerCase().replaceAll(' ','-');
    const params=new URLSearchParams({model});
    if(price)params.set('budget',price);
    const visual=`<img src="images/${photo}.${photoExtensions[model] || 'jpg'}" alt="${model}" loading="lazy">${commonsPhotos.has(model) ? `<a class="photo-credit" href="images/${photo}.credit">Источник и лицензия фото</a>` : ''}`;
    return `<article class="card">${visual}<div class="card-body"><p class="eyebrow">${origin}</p><h3>${model}</h3><p>${price ? `От ${money.format(price)} ₽ под ключ` : 'Стоимость по запросу'}</p><a class="button" href="order.html?${params}#order">Уточнить стоимость</a></div></article>`;
  }).join('');
  if(appendFrom)list.insertAdjacentHTML('beforeend',markup);
  else list.innerHTML=markup || '<p>Ничего не найдено. Измените название модели, страну или бюджет.</p>';
  if(mobileCatalog && !appendFrom)list.scrollLeft=0;
  if(moreCars){
    const remaining=matches.length-visibleCars;
    moreCars.hidden=!paginated || remaining<=0;
    if(!moreCars.hidden)moreCars.textContent=`Показать ещё ${Math.min(catalogPageSize,remaining)} авто (осталось ${remaining})`;
  }
}
function resetCatalog(){visibleCars=catalogPageSize;render();}
desktopCatalog?.addEventListener('change',resetCatalog);
moreCars?.addEventListener('click',()=>{
  if(!desktopCatalog?.matches || moreCars.hidden)return;
  const previous=visibleCars;
  visibleCars+=catalogPageSize;
  render(previous);
  list.children[previous]?.querySelector('.button')?.focus();
});
if(list)list.addEventListener('error',event=>{
  if(event.target.tagName!=='IMG')return;
  const fallback=document.createElement('div');
  fallback.className='photo-unavailable';fallback.textContent='Фото недоступно';
  event.target.replaceWith(fallback);
},true);
if(list)render();
const filters=document.querySelector('#filters');
if(filters){for(const country of ['Все',...countries.values()]){
  const button=document.createElement('button');button.type='button';button.textContent=country;button.setAttribute('aria-pressed',country===activeCountry);filters.append(button);
  button.addEventListener('click',()=>{activeCountry=country;for(const item of filters.children)item.setAttribute('aria-pressed',item===button);resetCatalog();});
}}
search?.addEventListener('input',resetCatalog);
budget?.addEventListener('change',resetCatalog);
if(back && filters && mobileCatalog){
  const updateBack=()=>{back.hidden=!mobileCatalog.matches || filters.getBoundingClientRect().bottom>=0;};
  window.addEventListener('scroll',updateBack,{passive:true});
  window.addEventListener('resize',updateBack);
  back.addEventListener('click',()=>{
    filters.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
    filters.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });
  updateBack();
}
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const topButton=document.createElement('button');
topButton.type='button';
topButton.className='back-to-top';
topButton.setAttribute('aria-label','Наверх страницы');
topButton.textContent='↑';
document.body.append(topButton);
const updateTop=()=>topButton.classList.toggle('is-visible',window.scrollY>500);
window.addEventListener('scroll',updateTop,{passive:true});
window.addEventListener('pageshow',updateTop);
topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:reducedMotion.matches?'instant':'smooth'}));
updateTop();

const mobileSwipe=window.matchMedia('(max-width: 768px)');
for(const track of document.querySelectorAll('#cars,.perks,.route-overview')){
  const indicators=document.createElement('div');
  indicators.className='swipe-dots';
  indicators.setAttribute('aria-hidden','true');
  indicators.hidden=true;
  track.after(indicators);
  let frame=0;
  const update=()=>{
    if(frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      const slides=[...track.children].filter(child=>child.matches('article,li'));
      const max=track.scrollWidth-track.clientWidth;
      indicators.hidden=!mobileSwipe.matches || slides.length<2 || max<=1;
      if(indicators.hidden)return;
      if(indicators.childElementCount!==slides.length){
        indicators.replaceChildren(...slides.map(()=>document.createElement('span')));
      }
      const first=slides[0].getBoundingClientRect().left;
      let active=0;
      let nearest=Infinity;
      slides.forEach((slide,index)=>{
        const target=Math.min(max,slide.getBoundingClientRect().left-first);
        const distance=Math.abs(target-track.scrollLeft);
        if(distance<=nearest){nearest=distance;active=index;}
      });
      [...indicators.children].forEach((dot,index)=>dot.classList.toggle('is-active',index===active));
    });
  };
  track.addEventListener('scroll',update,{passive:true});
  mobileSwipe.addEventListener('change',update);
  new ResizeObserver(update).observe(track);
  new MutationObserver(update).observe(track,{childList:true});
  update();
}

const expertMessage='Здравствуйте! Хочу бесплатно проверить автомобиль по ссылке/лоту:';
for(const link of document.querySelectorAll('[data-expert]')){
  const isMax=link.dataset.expert==='MAX';
  const destination=new URL(isMax?document.querySelector('.mobile-max').href:link.href);
  destination.searchParams.set('text',expertMessage);
  link.href=destination.href;
  if(isMax)link.addEventListener('click',()=>{
    const status=document.querySelector('.expert-status');
    const fallback=()=>{status.textContent=`Скопируйте сообщение для MAX: ${expertMessage}`;};
    if(!navigator.clipboard){fallback();return;}
    navigator.clipboard.writeText(expertMessage).then(()=>{
      status.textContent='Текст скопирован — вставьте его в чат MAX.';
    },fallback);
  });
}

const form=document.querySelector('#order');
if(form){
  const status=form.querySelector('.order-toast');
  const destinations={WhatsApp:'https://wa.me/79025066141',Telegram:'https://t.me/+79025066141',MAX:document.querySelector('.mobile-max').href};
  let messenger='WhatsApp';
  const tabs=form.querySelectorAll('[data-messenger]');
  const submit=form.querySelector('[type="submit"]');
  for(const tab of tabs)tab.addEventListener('click',()=>{
    messenger=tab.dataset.messenger;
    for(const item of tabs)item.setAttribute('aria-pressed',String(item===tab));
    submit.textContent=`Отправить заявку в ${messenger}`;
    status.textContent='';
  });
  const params=new URLSearchParams(location.search);
  for(const key of ['model','budget'])if(params.has(key))form.elements[key].value=params.get(key);
  const budgetInput=form.elements.budget;
  const budgetDigits=value=>value.replace(/\D/g,'');
  const formatBudget=value=>budgetDigits(value).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  budgetInput.value=formatBudget(budgetInput.value);
  budgetInput.addEventListener('input',()=>{
    const before=budgetDigits(budgetInput.value.slice(0,budgetInput.selectionStart)).length;
    const formatted=formatBudget(budgetInput.value);
    if(formatted===budgetInput.value)return;
    budgetInput.value=formatted;
    let caret=0;
    for(let count=0;caret<formatted.length&&count<before;caret++)if(formatted[caret]!==' ')count++;
    budgetInput.setSelectionRange(caret,caret);
  });
  for(const button of form.querySelectorAll('[data-budget]')){
    button.addEventListener('click',()=>{
      budgetInput.value=button.dataset.budget;
      budgetInput.dispatchEvent(new Event('input',{bubbles:true}));
    });
  }
  const phone=form.elements.phone;
  phone.addEventListener('input',()=>phone.setCustomValidity(''));
  form.addEventListener('invalid',event=>event.target.setAttribute('aria-invalid','true'),true);
  form.addEventListener('input',event=>{
    if(event.target.validity?.valid)event.target.removeAttribute('aria-invalid');
    status.textContent='';
  });
  let openingMax=false;
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(openingMax)return;
    const data=new FormData(form);const digits=data.get('phone').replace(/\D/g,'').length;
    if(digits<7||digits>15){phone.setCustomValidity('Введите телефон с 7–15 цифрами.');phone.reportValidity();return;}
    const preferences=data.get('preferences')?.trim();
    const optional=preferences ? `\nПожелания: ${preferences}` : '';
    const message=`Здравствуйте! Хочу рассчитать стоимость авто:\nМодель: ${data.get('model').trim()}\nБюджет: ${data.get('budget')} ₽\nИмя: ${data.get('customer').trim()}\nТелефон: ${data.get('phone').trim()}${optional}`;
    const destination=new URL(destinations[messenger]);
    if(messenger!=='MAX'){
      destination.searchParams.set('text',message);
      location.assign(destination.href);
      return;
    }
    openingMax=true;
    try{
      await navigator.clipboard.writeText(message);
    }catch{
      openingMax=false;
      status.textContent='Не удалось скопировать текст. Разрешите доступ к буферу обмена или выберите другой мессенджер.';
      return;
    }
    status.textContent='Текст заявки скопирован — вставьте его в чат';
    setTimeout(()=>{
      location.assign(destination.href);
      openingMax=false;
      setTimeout(()=>{status.textContent='';},3000);
    },500);
  });
}