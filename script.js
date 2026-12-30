'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add('js-loaded');

// Header and section navigation
const menu=$('#mainNav');
$('#menuToggle').addEventListener('click',()=>{const open=menu.classList.toggle('open');$('#menuToggle').setAttribute('aria-expanded',String(open));});
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false');}));
if('IntersectionObserver' in window){
 const enter=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');enter.unobserve(e.target);}}),{threshold:.08,rootMargin:'0px 0px 50px 0px'});
 $$('.reveal').forEach(e=>enter.observe(e));
 const sectionWatch=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){$$('#mainNav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));}}),{rootMargin:'-18% 0px -70% 0px'});
 $$('main>section[id]').forEach(s=>sectionWatch.observe(s));
}else{$$('.reveal').forEach(e=>e.classList.add('in-view'));}

// Shared image viewer. Do not fetch or regenerate user artwork.
const lightbox=$('#lightbox'), lightboxImage=$('#lightboxImage'), lightboxCaption=$('#lightboxCaption');
function openImage(src,alt){lightboxImage.src=src;lightboxImage.alt=alt||'Ilustración ampliada';lightboxCaption.textContent=alt||'';if(!lightbox.open)lightbox.showModal();}
$('#lightboxClose').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});
document.addEventListener('click',e=>{const el=e.target.closest('[data-lightbox]');if(el){openImage(el.currentSrc||el.src,el.alt);}});

const episodes={
  1:{name:'El origen de la humanidad',description:'En este primer relato, Prometeo modela al ser humano a partir del barro y Atenea le insufla la vida. Audata nos guía desde los primeros bocetos hasta el despertar del hombre y el nacimiento de la civilización.',extra:'El episodio utiliza un storyboard y fichas de personaje para coordinar a Audata, Prometeo, Atenea y el humano. Aquí puedes examinar algunos de esos materiales.',file:'video/episodio-01-final.mp4',poster:'assets/humano-paisaje.webp',notice:'Episodio completo · Versión final con narración y audio (optimizada para web).',gallery:[['assets/storyboard.webp','Storyboard de ocho viñetas'],['assets/ficha-prometeo.webp','Ficha de Prometeo'],['assets/ficha-atenea.webp','Ficha de Atenea'],['assets/ficha-humano.webp','Ficha del ser humano'],['assets/audata-ficha-1.webp','Ficha de Audata']]},
  2:{name:'Las edades de la humanidad',description:'El segundo relato recorre las edades descritas por Hesíodo: Oro, Plata, Bronce, Héroes y Hierro. La cenefa, las transiciones y las figuras rojas de cerámica crean un desplazamiento visual hasta el trabajador contemporáneo.',extra:'La narrativa se desarrolló en Magnific Spaces encadenando fotogramas de inicio y final. Las figuras de cada edad se integraron mediante una plantilla reutilizable de animación.',file:'video/episodio-02-final.mp4',poster:'assets/vasija-inicio.webp',notice:'Episodio completo · Versión final con narración y audio (optimizada para web).',gallery:[['assets/vasija-inicio.webp','Vasija de apertura'],['assets/hero-composicion.webp','La línea del relato'],['assets/heroes.webp','Héroes reunidos'],['assets/constelaciones.webp','Constelaciones'],['assets/vasija-final.webp','Vasija de cierre']]}
};
function showEpisode(id){const e=episodes[id];if(!e)return;const panel=$('#episodePanel');$('#episodeKicker').textContent='Episodio 0'+id;$('#episodeHeading').textContent=e.name;$('#episodeDescription').textContent=e.description;$('#episodeExtraCopy').textContent=e.extra;const video=$('#episodeVideo');video.pause();video.src=e.file;video.poster=e.poster;video.load();$('#videoNotice').textContent=e.notice;const g=$('#episodeMiniGallery');g.replaceChildren();e.gallery.forEach(([src,alt])=>{const btn=document.createElement('button');btn.type='button';btn.setAttribute('aria-label','Ampliar '+alt);const img=document.createElement('img');img.src=src;img.alt=alt;img.loading='lazy';btn.append(img);btn.addEventListener('click',()=>openImage(src,alt));g.append(btn);});panel.hidden=false;panel.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});}
$$('[data-episode]').forEach(b=>b.addEventListener('click',()=>showEpisode(b.dataset.episode)));
$('#closeEpisode').addEventListener('click',()=>{$('#episodeVideo').pause();$('#episodePanel').hidden=true;});

const ages={
 oro:{order:'Primera edad',title:'La Edad de Oro',image:'assets/oro.webp',alt:'Figura original de la Edad de Oro con corona de laurel',text:'Una existencia idealizada bajo el gobierno de Crono: la tierra daba sustento y la humanidad vivía sin las fatigas del trabajo.',scene:'En el episodio, la figura desaparece suavemente en pequeñas partículas de terracota.'},
 plata:{order:'Segunda edad',title:'La Edad de Plata',image:'assets/plata.webp',alt:'Figura original de la Edad de Plata con vestido claro y un brazo alzado',text:'Una generación que tarda en madurar y no honra adecuadamente a los dioses; Zeus acaba con ella.',scene:'La escena del vídeo representa su destrucción mediante una tormenta y el rayo de Zeus.'},
 bronce:{order:'Tercera edad',title:'La Edad de Bronce',image:'assets/bronce.webp',alt:'Guerrero de Bronce con casco, lanza y espada',text:'Una estirpe de seres violentos, dominados por la guerra y las armas de bronce, que termina destruyéndose a sí misma.',scene:'En la animación se multiplica el guerrero y los combatientes se enfrentan.'},
 heroes:{order:'Cuarta edad',title:'La Edad de los Héroes',image:'assets/heracles.webp',alt:'Heracles con piel de león y maza',text:'Una generación de héroes y semidioses, vinculada a las grandes hazañas y guerras del mundo mítico.',scene:'Heracles, Perseo y Aquiles aparecen juntos y se transforman en constelaciones: una licencia simbólica del proyecto, no una afirmación del texto de Hesíodo.'},
 hierro:{order:'Quinta edad',title:'La Edad de Hierro',image:'assets/hierro.webp',alt:'Hombre agotado de la Edad de Hierro apoyado en un bastón',text:'La edad del esfuerzo, el conflicto y el sufrimiento humano. En el poema de Hesíodo, es el tiempo al que pertenece el propio poeta.',scene:'El trabajador antiguo se transforma en un trabajador contemporáneo: la continuidad con nuestro presente es una interpretación audiovisual, no una sexta edad descrita por Hesíodo.'}
};
function showAge(key){const a=ages[key];if(!a)return;$('#ageOrder').textContent=a.order;$('#ageTitle').textContent=a.title;$('#ageText').textContent=a.text;$('#ageScene').textContent=a.scene;const img=$('#ageImage');img.src=a.image;img.alt=a.alt;$('#ageMore').onclick=()=>openImage(a.image,a.alt);$$('.age-tab').forEach(b=>{const active=b.dataset.age===key;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});}
$$('.age-tab').forEach(b=>b.addEventListener('click',()=>showAge(b.dataset.age)));
showAge('oro');

const phases={
 concepto:{one:{title:'Storyboard y relato',text:'Se estructura el episodio de Prometeo y Atenea en ocho viñetas: presentación de Audata, recorrido por las vasijas, modelado del humano, intervención de Atenea y despertar.',img:'assets/storyboard.webp',alt:'Storyboard de ocho viñetas'},two:{title:'Las cinco edades como estructura',text:'La secuencia del segundo episodio parte del texto de Hesíodo. Cada edad tiene una identidad narrativa y una acción concreta; el paso del tiempo organiza la continuidad.',img:'assets/edades-referente.webp',alt:'Estudio visual de figuras inspiradas en la cerámica griega'}},
 personajes:{one:{title:'Fichas y poses',text:'Se crean hojas de referencia de Audata, Prometeo, Atenea y el humano para fijar vestimenta, silueta, expresiones y continuidad entre planos.',img:'assets/ficha-atenea.webp',alt:'Ficha original de Atenea'},two:{title:'Un lenguaje de cerámica',text:'Se diseñan figuras de Oro, Plata, Bronce, Héroes e Hierro. La prioridad es que todos compartan la estética de figuras rojas, a pesar de sus distintas acciones.',img:'assets/heracles.webp',alt:'Heracles, personaje individual diseñado para la Edad de los Héroes'}},
 spaces:{one:{title:'Referencias y escenas',text:'Las referencias de personajes, los bocetos y las composiciones se utilizan para guiar las generaciones de imagen y vídeo en Magnific Spaces.',img:'assets/boceto-vasija.webp',alt:'Primer boceto de la vasija'},two:{title:'Primer y último fotograma',text:'Las escenas se organizan enlazando una imagen inicial con otra final. Una plantilla de animación ayuda a repetir criterios de formato y encuadre y a reducir las incoherencias entre edades.',img:'assets/vasija-inicio.webp',alt:'Vasija y cenefa que organizan la animación'}},
 animacion:{one:{title:'Dar vida al barro',text:'El movimiento y las expresiones convierten el storyboard en una narración audiovisual. El primer episodio necesita animar gestos, miradas, personajes y cambios de plano.',img:'assets/humano-paisaje.webp',video:'video/escena-polis-proceso.mp4',alt:'El humano contempla el desarrollo de una polis'},two:{title:'Encadenar transformaciones',text:'La cenefa conduce al espectador entre las edades. Las transiciones integran disoluciones, luchas, constelaciones y el paso del trabajador antiguo al actual.',img:'assets/constelaciones.webp',alt:'Constelaciones que enlazan héroes y estrellas'}},
 montaje:{one:{title:'Unir planos y narración',text:'Las distintas secuencias se integran en montaje, incorporando música, voz y subtítulos y revisando la coherencia del relato.',img:'assets/pasillo.webp',alt:'Escenario del pasillo de vasijas'},two:{title:'Ritmo y continuidad',text:'Se revisan la sucesión de edades, el ritmo musical, los títulos y los subtítulos. Se detectan cierres inesperados de Adobe Express durante el trabajo con subtítulos.',img:'assets/vasija-final.webp',alt:'Vasija final del episodio'}},
};
function showPhase(key){const f=phases[key];if(!f)return;const holder=$('#labColumns');holder.dataset.phase=key;holder.replaceChildren();[['EPISODIO 01 · PROMETEO',f.one],['EPISODIO 02 · LAS CINCO EDADES',f.two]].forEach(([label,data])=>{const card=document.createElement('article');card.className='lab-card';const imageHolder=document.createElement('div');imageHolder.className='lab-photo';if(data.video){const vid=document.createElement('video');vid.src=data.video;vid.poster=data.img;vid.controls=true;vid.playsInline=true;vid.preload='none';vid.setAttribute('aria-label','Secuencia de proceso: construcción de la polis griega');imageHolder.append(vid);}else{const img=document.createElement('img');img.src=data.img;img.alt=data.alt;img.loading='lazy';img.dataset.lightbox='';imageHolder.append(img);}const info=document.createElement('div');info.className='lab-content';const tag=document.createElement('p');tag.className='eyebrow';tag.textContent=label;const h=document.createElement('h4');h.textContent=data.title;const p=document.createElement('p');p.textContent=data.text;info.append(tag,h,p);card.append(imageHolder,info);holder.append(card);});$$('.lab-tab').forEach(b=>{const a=b.dataset.phase===key;b.classList.toggle('active',a);b.setAttribute('aria-selected',String(a));});}
$$('.lab-tab').forEach(b=>b.addEventListener('click',()=>showPhase(b.dataset.phase)));
showPhase('concepto');

const characters=[
 {name:'Audata',src:'assets/audata-ficha-1.webp',ep:'ep1',alt:'Diseño original de Audata: poses y vestimenta'},
 {name:'Prometeo',src:'assets/ficha-prometeo.webp',ep:'ep1',alt:'Ficha original de Prometeo'},
 {name:'Atenea',src:'assets/ficha-atenea.webp',ep:'ep1',alt:'Ficha original de Atenea'},
 {name:'El primer humano',src:'assets/ficha-humano.webp',ep:'ep1',alt:'Ficha original del primer humano'},
 {name:'Oro',src:'assets/oro.webp',ep:'ep2',alt:'Figura de la Edad de Oro'},
 {name:'Plata',src:'assets/plata.webp',ep:'ep2',alt:'Figura de la Edad de Plata'},
 {name:'Bronce',src:'assets/bronce.webp',ep:'ep2',alt:'Guerrero de la Edad de Bronce'},
 {name:'Heracles',src:'assets/heracles.webp',ep:'ep2',alt:'Heracles con piel de león y maza'},
 {name:'Perseo',src:'assets/perseo.webp',ep:'ep2',alt:'Perseo con escudo de Medusa'},
 {name:'Aquiles',src:'assets/aquiles.webp',ep:'ep2',alt:'Aquiles con casco, lanza y escudo'},
 {name:'Hierro antiguo',src:'assets/hierro.webp',ep:'ep2',alt:'Personaje agotado de la Edad de Hierro'},
 {name:'Hierro contemporáneo',src:'assets/hierro-moderno.webp',ep:'ep2',alt:'Trabajador contemporáneo de la Edad de Hierro'}
];
function showCharacters(filter){const el=$('#characterGallery');el.replaceChildren();characters.filter(c=>filter==='all'||c.ep===filter).forEach(c=>{const btn=document.createElement('button');btn.type='button';btn.className='character-tile '+c.ep;btn.setAttribute('aria-label','Abrir ficha de '+c.name);const thumb=document.createElement('div');thumb.className='tile-image';const img=document.createElement('img');img.loading='lazy';img.src=c.src;img.alt=c.alt;const span=document.createElement('span');span.textContent=c.name;thumb.append(img);btn.append(thumb,span);btn.addEventListener('click',()=>openImage(c.src,c.alt));el.append(btn);});$$('.filter-btn').forEach(b=>b.classList.toggle('active',b.dataset.filter===filter));}
$$('.filter-btn').forEach(b=>b.addEventListener('click',()=>showCharacters(b.dataset.filter)));
showCharacters('all');

// Comparación del storyboard con la escena coloreada. En dispositivos táctiles se alterna con un toque.
const comparePasillo=$('#pasilloCompare');
if(comparePasillo){comparePasillo.addEventListener('click',()=>{const active=comparePasillo.dataset.state!=='after';comparePasillo.dataset.state=active?'after':'before';comparePasillo.classList.toggle('show-after',active);comparePasillo.setAttribute('aria-pressed',String(active));});}
