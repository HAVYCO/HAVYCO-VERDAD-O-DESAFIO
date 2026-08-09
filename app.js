const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const K={players:'hvt_players',hist:'hvt_hist',lic:'hvt_lic',age:'hvt_age',settings:'hvt_settings'};
const st={players:JSON.parse(localStorage.getItem(K.players)||'[]'),hist:JSON.parse(localStorage.getItem(K.hist)||'[]'),lic:JSON.parse(localStorage.getItem(K.lic)||'null'),level:'suave',turn:0,passes:0,index:0,prompt:null};
const content={
 suave:{
  truth:["¿Cuál fue tu primera impresión de la persona a tu derecha?","¿Qué hábito tuyo te gustaría cambiar?","¿Cuál ha sido tu cita más divertida?","¿Qué canción te sabes de memoria y te da vergüenza admitirlo?","¿Cuál es tu mayor talento oculto?","¿A quién del grupo llamarías primero si necesitaras ayuda?","¿Cuál es el mensaje más gracioso que has enviado por error?","¿Qué pequeño detalle te alegra el día?","¿Qué película puedes ver una y otra vez?","¿Qué cosa nunca compartirías en redes sociales?"],
  dare:["Imita a un famoso durante 15 segundos.","Haz un mini baile de 10 segundos.","Di tres cumplidos sinceros a personas del grupo.","Habla con acento diferente hasta tu próximo turno.","Haz tu mejor pose para una foto imaginaria.","Cuenta un chiste, aunque sea malo.","Canta el coro de una canción que todos conozcan.","Haz una expresión dramática y mantenla 5 segundos.","Describe a alguien del grupo usando solo tres palabras positivas.","Deja que el grupo elija una palabra que debes incluir en tu próxima respuesta."]
 },
 atrevido:{
  truth:["¿Quién del grupo te parece más carismático?","¿Cuál ha sido tu peor cita?","¿Alguna vez fingiste que te gustaba un regalo?","¿Qué cumplido recuerdas todavía?","¿Con quién del grupo crees que harías buen equipo en un viaje?","¿Qué tipo de persona te conquista más rápido?","¿Qué es lo más impulsivo que has hecho por alguien?","¿Has enviado alguna vez un mensaje y luego te arrepentiste?","¿Qué rasgo de personalidad encuentras irresistible?","¿Cuál sería tu cita ideal?"],
  dare:["Mantén contacto visual con alguien del grupo durante 15 segundos.","Haz un cumplido coqueto y respetuoso a alguien del grupo.","Baila durante 15 segundos como si estuvieras en una fiesta.","Deja que otro jugador elija tu foto de perfil imaginaria.","Susurra un cumplido al oído de alguien que acepte.","Representa cómo coqueteas sin decir ninguna palabra.","Elige a alguien y hagan una pose de portada de revista.","Di una frase de conquista exageradamente dramática.","Haz una pasarela improvisada durante 10 segundos.","Envía un emoji divertido a un contacto elegido por ti."]
 },
 hot:{
  truth:["¿Qué detalle romántico te parece más atractivo?","¿Qué tipo de mirada te pone nervioso/a?","¿Cuál es el cumplido más atrevido que te han hecho?","¿Prefieres una cita tranquila o una noche de fiesta?","¿Qué canción pondrías para crear un ambiente romántico?","¿Qué característica física notas primero en alguien?","¿Qué situación romántica de película te gustaría vivir?","¿Has sentido química inmediata con alguien?","¿Qué gesto de cariño te gusta más recibir?","¿Cuál ha sido tu momento de coqueteo más memorable?"],
  dare:["Haz una mirada coqueta a cámara durante 10 segundos.","Dedica una frase romántica improvisada a otro jugador que acepte.","Baila lentamente durante 15 segundos.","Elige a alguien y mantengan las manos juntas 10 segundos si ambos aceptan.","Haz un brindis imaginario dedicado a la persona más encantadora del grupo.","Di tres cosas que hacen atractiva a una persona.","Recrea una escena romántica de película sin contacto físico.","Haz tu mejor sonrisa coqueta durante 10 segundos.","Deja que el grupo elija una canción y haz una entrada dramática.","Di un cumplido atrevido pero respetuoso a otro jugador."]
 },
 picante:{
  truth:["¿Cuál es tu idea de una noche romántica perfecta?","¿Qué hace que una conversación se vuelva irresistible para ti?","¿Alguna vez te has enamorado de alguien inesperado?","¿Qué gesto de coqueteo te funciona mejor?","¿Qué tipo de cita te parece más emocionante?","¿Cuál ha sido el beso de película que más recuerdas haber visto?","¿Qué cualidad hace que pierdas la noción del tiempo hablando con alguien?","¿Qué es más importante para ti: química, humor o confianza?","¿Qué situación te parece más romántica: playa, ciudad o montaña?","¿Qué haría alguien para impresionarte en una primera cita?"],
  dare:["Haz un cumplido especialmente coqueto a alguien que acepte.","Mantén contacto visual con otro jugador durante 20 segundos.","Improvisa una invitación a una cita como si fuera una película.","Baila 20 segundos con una canción imaginaria lenta.","Describe una cita perfecta en 15 segundos sin detenerte.","Haz una voz seductora diciendo una frase completamente inocente.","Elige a alguien y hagan una escena de telenovela romántica durante 20 segundos.","Di cuál sería tu plan ideal para sorprender románticamente a alguien.","Haz un corazón con las manos mirando a la persona que elijas.","Interpreta una declaración romántica exagerada."]
 },
 extremo:{
  truth:["¿Qué es lo más atrevido que harías en una cita sin dejar de sentirte cómodo/a?","¿Qué confesión romántica nunca te has atrevido a decir?","¿Qué situación te haría sentir mariposas inmediatamente?","¿Qué característica de alguien podría hacerte cambiar todos tus planes?","¿Qué recuerdo romántico te gustaría repetir?","¿Qué significa para ti tener química con alguien?","¿Qué riesgo emocional has tomado por alguien?","¿Qué sería una señal inmediata de conexión para ti?","¿Qué tipo de sorpresa romántica nunca olvidarías?","¿Qué límite personal consideras importante respetar siempre en una relación?"],
  dare:["Mira fijamente a alguien que acepte durante 30 segundos sin hablar.","Improvisa una declaración romántica de 20 segundos a la persona que elijas.","Haz una escena de película romántica con otro jugador, sin contacto físico obligatorio.","Deja que el grupo elija una canción y realiza un baile dramático de 20 segundos.","Di cinco cumplidos seguidos a alguien que acepte.","Interpreta una propuesta de cita extremadamente creativa.","Haz una pasarela y termina con una pose coqueta.","Actúa como protagonista de una comedia romántica durante 30 segundos.","Cuenta una historia romántica inventada usando los nombres de dos jugadores.","Elige a alguien y compitan por quién mantiene una mirada seria por más tiempo."]
 }
};
function save(){localStorage.setItem(K.players,JSON.stringify(st.players));localStorage.setItem(K.hist,JSON.stringify(st.hist));localStorage.setItem(K.lic,JSON.stringify(st.lic))}
function pro(){return !!(st.lic&&st.lic.plan==='PRO'&&(!st.lic.expires||new Date(st.lic.expires+'T23:59:59')>=new Date()))}
function show(id){$$('.view').forEach(v=>v.classList.toggle('active',v.id===id));$$('.tab').forEach(v=>v.classList.toggle('active',v.dataset.view===id))}
$$('[data-view]').forEach(b=>b.onclick=()=>show(b.dataset.view));
function current(){return st.players.length?st.players[st.index%st.players.length]:'Agrega jugadores'}
function render(){
 $('#currentPlayer').textContent=current();$('#playerCount').textContent=st.players.length;$('#turnCount').textContent=st.turn;$('#passCount').textContent=st.passes;$('#turnCounter').textContent=`Turno ${st.turn}`;$('#progressBar').style.width=Math.min(100,(st.turn%20)*5)+'%';
 $('#levelBadge').textContent=st.level.toUpperCase();$('#playerList').innerHTML=st.players.length?st.players.map((p,i)=>`<div class="row"><b>${i+1}. ${p}</b><button data-del="${i}">Eliminar</button></div>`).join(''):'<div class="note">Agrega al menos 2 jugadores.</div>';
 $$('[data-del]').forEach(b=>b.onclick=()=>{st.players.splice(Number(b.dataset.del),1);st.index=0;save();render()});
 $('#historyList').innerHTML=st.hist.length?st.hist.slice().reverse().map(x=>`<div class="row"><div><b>${x.player} · ${x.type}</b><br><small>${x.level.toUpperCase()} · ${x.text}</small></div><small>${new Date(x.date).toLocaleTimeString()}</small></div>`).join(''):'<div class="note">Todavía no hay jugadas.</div>';
 $('#licenseStatus').textContent=pro()?`Plan actual: PRO${st.lic.expires?' · vence '+st.lic.expires:''}`:'Plan actual: GRATIS';
}
function chooseLevel(l){if(['hot','picante','extremo'].includes(l)&&!pro()){alert('Este nivel pertenece a HAVYCO PRO.');show('pro');return}st.level=l;$$('.level').forEach(b=>b.classList.toggle('active',b.dataset.level===l));render()}
$$('.level').forEach(b=>b.onclick=()=>chooseLevel(b.dataset.level));
function play(type){
 if(st.players.length<2){alert('Agrega al menos 2 jugadores para comenzar.');show('jugadores');return}
 const arr=content[st.level][type],text=arr[Math.floor(Math.random()*arr.length)];
 $('#challengeType').textContent=type==='truth'?'💚 VERDAD':'❤️ RETO';$('#challengeText').textContent=text;
 st.turn++;st.hist.push({player:current(),type:type==='truth'?'VERDAD':'RETO',level:st.level,text,date:new Date().toISOString()});save();fx();render()
}
function fx(){if($('#soundToggle').checked){try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.frequency.value=560;g.gain.value=.05;o.connect(g);g.connect(c.destination);o.start();setTimeout(()=>{o.stop();c.close()},100)}catch(e){}}if($('#vibrateToggle').checked)navigator.vibrate?.(80)}
$('#truthBtn').onclick=()=>play('truth');$('#dareBtn').onclick=()=>play('dare');$('#randomBtn').onclick=()=>play(Math.random()<.5?'truth':'dare');
$('#nextBtn').onclick=()=>{if(st.players.length){st.index=(st.index+1)%st.players.length;$('#challengeType').textContent='¿VERDAD O RETO?';$('#challengeText').textContent='Elige una opción para continuar.';render()}};
$('#passBtn').onclick=()=>{st.passes++;st.index=st.players.length?(st.index+1)%st.players.length:0;render()};
$('#addPlayerBtn').onclick=()=>{let n=$('#playerInput').value.trim();if(!n)return;if(!pro()&&st.players.length>=6){alert('El plan Gratis permite hasta 6 jugadores.');return}st.players.push(n);$('#playerInput').value='';save();render()};
$('#shufflePlayersBtn').onclick=()=>{st.players.sort(()=>Math.random()-.5);st.index=0;save();render()};
$('#clearHistoryBtn').onclick=()=>{if(confirm('¿Borrar historial?')){st.hist=[];save();render()}};
$('#resetGameBtn').onclick=()=>{if(confirm('¿Reiniciar la partida?')){st.hist=[];st.turn=0;st.passes=0;st.index=0;save();render();show('jugar')}};
$('#buyProBtn').onclick=()=>window.open('https://wa.me/593984423035?text='+encodeURIComponent('Hola, deseo adquirir HAVYCO Verdad o Reto PRO. Por favor, envíeme los datos para realizar el depósito y activar mi licencia.'),'_blank');
$('#activateLicenseBtn').onclick=async()=>{try{let o=await verifyHVT($('#licenseCode').value);st.lic={plan:'PRO',client:o.client||'',expires:o.expires||null,id:o.id||'',code:$('#licenseCode').value.replace(/\s+/g,'')};save();render();alert('HAVYCO PRO activado correctamente.')}catch(e){alert(e.message||'Licencia inválida.')}};
$('#enterBtn').onclick=()=>{if(!$('#ageCheck').checked)return alert('Debes confirmar que eres mayor de 18 años.');localStorage.setItem(K.age,'1');$('#ageGate').classList.add('hidden')};
if(localStorage.getItem(K.age)==='1')$('#ageGate').classList.add('hidden');
function online(){offlineBadge.classList.toggle('hidden',navigator.onLine)}addEventListener('online',online);addEventListener('offline',online);online();
function ios(){return /iPhone|iPad|iPod/.test(navigator.userAgent)}addEventListener('beforeinstallprompt',e=>{e.preventDefault();st.prompt=e;$('#installBtn').classList.remove('hidden')});
$('#installBtn').onclick=async()=>{if(ios()){return $('#iosInstallModal').classList.remove('hidden')}if(st.prompt){st.prompt.prompt();await st.prompt.userChoice;st.prompt=null;$('#installBtn').classList.add('hidden')}else alert('Usa el menú del navegador para instalar la aplicación.')};
if(ios())$('#installBtn').classList.remove('hidden');$('#closeIosInstall').onclick=()=>$('#iosInstallModal').classList.add('hidden');
render();if('serviceWorker'in navigator)navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
