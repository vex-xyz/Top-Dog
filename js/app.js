(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var T={
demo:["Concept demo: not the official site yet","Demo de concepto: aún no es el sitio oficial"],
tag:["Grooming, training & boarding","Estética, entrenamiento y hospedaje"],
call:["Call","Llamar"],callShop:["Call us","Llámanos"],callNum:["Call (832) 498-1440","Llamar al (832) 498-1440"],
tHome:["Home","Inicio"],tSvc:["Services","Servicios"],tBook:["Book","Reservar"],tVisit:["Visit","Visitar"],
rating:["4.5 stars, about 57 Google reviews","4.5 estrellas, unas 57 reseñas en Google"],
heroAlt:["A freshly groomed dog","Un perro recién arreglado"],
heroH:["Clean dog. Happy dog. Right here in Magnolia.","Perro limpio. Perro feliz. Aquí mismo en Magnolia."],
heroP:["Grooming, training and boarding on FM 2978. Open seven days a week.","Estética, entrenamiento y hospedaje en FM 2978. Abierto los siete días."],
bookVisit:["Book now","Reservar"],
spec:["Full grooming special for small dogs. Bath, cut, nails & more.","Especial de estética completa para perros pequeños. Baño, corte, uñas y más."],
specBtn:["Grab this special","Aprovechar el especial"],
q1:["How much is grooming?","¿Cuánto cuesta la estética?"],q1s:["Small-dog specials from $39.99","Especiales para perros pequeños desde $39.99"],
q2:["Are you open today?","¿Están abiertos hoy?"],q3:["Where are you located?","¿Dónde están ubicados?"],
svcH:["What we do","Lo que hacemos"],
svcSub:["Drop off for a groom, stay for training, or board with people your dog already knows.","Déjalo para su estética, quédate para entrenamiento, o hospédalo con gente que tu perro ya conoce."],
s1:["Full grooming","Estética completa"],s2:["Training","Entrenamiento"],s3:["Boarding","Hospedaje"],
a1:["A dog after a full groom","Un perro después de la estética completa"],a2:["A dog in training","Un perro en entrenamiento"],a3:["Dogs at boarding","Perros en hospedaje"],
s1d:["Bath, cut, nails, ears, teeth, the works. Your dog goes home clean, comfy and looking sharp.","Baño, corte, uñas, oídos, dientes, todo. Tu perro vuelve limpio, cómodo y guapo."],
s2d:["Better manners, calmer walks, and a dog who actually listens. Training built around your dog, not a script.","Mejores modales, paseos más tranquilos y un perro que sí escucha. Entrenamiento pensado para tu perro."],
s3d:["Going out of town? Your dog stays with familiar faces, playtime, and a fresh groom before pickup if you want one.","¿Sales de viaje? Tu perro se queda con caras conocidas, tiempo de juego y, si quieres, estética antes de recogerlo."],
n1:["Bath","Baño"],n2:["Haircut","Corte"],n3:["Nail trim","Corte de uñas"],n4:["Ear cleaning","Limpieza de oídos"],n5:["Teeth","Dientes"],n6:["Glands","Glándulas"],
fromS:["Small dogs from","Perros pequeños desde"],pricing:["Pricing","Precio"],callUs:["Call us","Llámanos"],book:["Book","Reservar"],ask:["Ask us","Pregúntanos"],
costH:["What will it cost?","¿Cuánto va a costar?"],
costSub:["Tap your dog’s size for a starting price. The shop confirms the final price before they start.","Toca el tamaño de tu perro para ver un precio inicial. El negocio confirma el precio final antes de empezar."],
sm:["Small","Pequeño"],md:["Medium","Mediano"],lg:["Large","Grande"],
confirm:["Confirm my price","Confirmar mi precio"],bookThis:["Book grooming","Reservar estética"],
estNote:["Demo pricing for this concept. The shop sets and confirms final prices.","Precios de demostración. El negocio fija y confirma los precios finales."],
reqH:["Request a booking","Solicitar una reserva"],
reqSub:["Tell us about your dog and the day you’d like. In the real site this goes straight to the shop. In this demo it just shows a preview.","Cuéntanos de tu perro y el día que prefieres. En el sitio real esto llega directo al negocio. En esta demo solo muestra una vista previa."],
lName:["Your name","Tu nombre"],phName:["e.g. Maria Lopez","ej. María López"],eName:["Please add your name.","Por favor escribe tu nombre."],
lPhone:["Phone number","Número de teléfono"],ePhone:["Please add a phone number we can call.","Por favor escribe un teléfono al que podamos llamar."],
lPet:["Dog’s breed & size","Raza y tamaño de tu perro"],phPet:["e.g. Shih Tzu, 12 lb","ej. Shih Tzu, 12 lb"],ePet:["Please tell us your dog’s breed and size.","Por favor dinos la raza y el tamaño de tu perro."],
lSvc:["Service","Servicio"],oBath:["Bath & tidy","Baño y arreglo"],oOther:["Something else","Otra cosa"],
lDay:["Preferred day","Día preferido"],lNotes:["Anything we should know? (optional)","¿Algo que debamos saber? (opcional)"],phNotes:["Nervous, matted coat, allergies…","Nervioso, pelaje enredado, alergias…"],
send:["Send booking request","Enviar solicitud de reserva"],
formNote:["Demo form, nothing is sent yet. To book today, call (832) 498-1440.","Formulario de demostración, aún no se envía nada. Para reservar hoy, llama al (832) 498-1440."],
thanks:["Thanks, {n}!","¡Gracias, {n}!"],
sum:["Here’s how your request would look: {s} for {p}{d}. Nothing was sent in this demo. To book today, call (832) 498-1440.","Así se vería tu solicitud: {s} para {p}{d}. En esta demo no se envió nada. Para reservar hoy, llama al (832) 498-1440."],
on:[", on {x}",", el {x}"],edit:["Edit request","Editar solicitud"],
visH:["Visit us","Visítanos"],visSub:["Long hours, seven days a week, including Friday and Saturday nights.","Horario amplio, los siete días de la semana, incluyendo viernes y sábado por la noche."],
hrs:["Opening hours","Horario"],find:["Find us","Encuéntranos"],dir:["Get directions","Cómo llegar"],
espNote:["Se habla español. Call or tap ES at the top.","Se habla español. Llama o toca ES arriba."],
faqH:["Quick questions","Preguntas rápidas"],
f1:["How much does grooming cost?","¿Cuánto cuesta la estética?"],
f1a:["Small dogs are on special at $39.99–$49.99 for the full groom. Bigger dogs and heavy coats are priced by breed and condition. Call (832) 498-1440 and the shop will quote you before you commit.","Los perros pequeños están en especial a $39.99–$49.99 por la estética completa. Perros más grandes y pelajes densos se cotizan según la raza y condición. Llama al (832) 498-1440 y el negocio te da el precio antes de comprometerte."],
f2:["Do I need an appointment?","¿Necesito una cita?"],
f2a:["Appointments are the surest way to get the day and time you want, especially on weekends. Call ahead or send a booking request and the shop will confirm.","Las citas son la forma más segura de conseguir el día y la hora que quieres, sobre todo los fines de semana. Llama antes o envía una solicitud y el negocio te confirma."],
f3:["What’s included in a full groom?","¿Qué incluye la estética completa?"],
f3a:["Bath, haircut, nail trim, ear cleaning, teeth, and gland expression. The whole works in one visit.","Baño, corte, corte de uñas, limpieza de oídos, dientes y glándulas. Todo en una sola visita."],
f4:["Do you speak Spanish?","¿Hablan español?"],
f4a:["¡Sí! Se habla español. Call (832) 498-1440, or tap ES at the top of this page to read everything in Spanish.","¡Sí! Se habla español. Llama al (832) 498-1440 o toca ES arriba en esta página para leer todo en español."],
legal:["Concept demo built to show what the shop’s own website could look like. Not the official site. Hours and prices to be confirmed by the shop.","Demo de concepto para mostrar cómo podría verse el sitio web del negocio. No es el sitio oficial. Horario y precios por confirmar por el negocio."],
days:[["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"]],
open:["Open now · closes {t}","Abierto ahora · cierra {t}"],opens:["Opens today at {t}","Abre hoy a las {t}"],closed:["Closed · opens tomorrow {t}","Cerrado · abre mañana {t}"]
};
var EST={small:["$39.99–$49.99","Full grooming special for small dogs. Bath, haircut, nails, ears, teeth & glands included.","Especial de estética completa para perros pequeños. Baño, corte, uñas, oídos, dientes y glándulas incluidos."],
medium:["$59.99+","Demo starting price for a medium dog’s full groom. Final quote depends on breed and coat. Call to confirm.","Precio inicial de demostración para la estética completa de un perro mediano. La cotización final depende de la raza y el pelaje. Llama para confirmar."],
large:["$74.99+","Demo starting price for a large dog’s full groom. Heavy or matted coats take longer. Call for an exact quote.","Precio inicial de demostración para la estética completa de un perro grande. Pelajes densos o enredados toman más tiempo. Llama para una cotización exacta."]};
var HOURS=[[9,18],[7.5,19.5],[7.5,19.5],[7.5,19.5],[7.5,19.5],[7.5,21],[7.5,21]];
var L=((navigator.language||"").slice(0,2)==="es"?"es":"en"),size="small";
function i(k){return T[k][L==="es"?1:0]}
function fill(s,o){return s.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
function fmt(h){var hr=Math.floor(h),ap=hr>=12?"PM":"AM",d=hr%12||12;return d+":"+(h%1?"30":"00")+" "+ap}
function now(){var p={};new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",weekday:"short",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
return{day:{Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[p.weekday],h:(parseInt(p.hour,10)%24)+parseInt(p.minute,10)/60}}
function status(){var n=now(),t=HOURS[n.day],o=n.h>=t[0]&&n.h<t[1],m;
if(o)m=fill(i("open"),{t:fmt(t[1])});else if(n.h<t[0])m=fill(i("opens"),{t:fmt(t[0])});else m=fill(i("closed"),{t:fmt(HOURS[(n.day+1)%7][0])});
$$(".status").forEach(function(e){e.innerHTML='<span class="dot'+(o?"":" x")+'"></span>';e.appendChild(document.createTextNode(m))});
$$("#hours li").forEach(function(li){li.classList.toggle("today",+li.dataset.d===n.day)})}
function hours(){var o=[1,2,3,4,5,6,0].map(function(d){return'<li data-d="'+d+'"><span>'+T.days[L==="es"?1:0][d]+"</span><span>"+fmt(HOURS[d][0])+" – "+fmt(HOURS[d][1])+"</span></li>"}).join("");$("#hours").innerHTML=o}
function est(){var e=EST[size];$("#e-price").textContent=e[0];$("#e-text").textContent=e[L==="es"?2:1]}
function apply(){var es=L==="es";document.documentElement.lang=L;document.title="Top Dog Grooming | "+(es?"Estética para perros":"Dog Grooming");
$$("[data-i]").forEach(function(e){e.textContent=i(e.dataset.i)});
$$("[data-ph]").forEach(function(e){e.placeholder=i(e.dataset.ph)});
$$("[data-al]").forEach(function(e){e.alt=i(e.dataset.al)});
$("#l-en").setAttribute("aria-pressed",!es);$("#l-es").setAttribute("aria-pressed",es);
hours();est();status();if(!$("#done").hidden)showDone()}
function setLang(l){L=l;apply()}
$("#l-en").onclick=function(){setLang("en")};$("#l-es").onclick=function(){setLang("es")};
$$(".seg button").forEach(function(b){b.onclick=function(){$$(".seg button").forEach(function(x){x.setAttribute("aria-pressed","false")});b.setAttribute("aria-pressed","true");size=b.dataset.size;est()}});
/* navigation (hash views) */
var V=["home","services","book","visit"];
function route(){var h=location.hash.slice(1);if(V.indexOf(h)<0)h="home";
V.forEach(function(v){$("#v-"+v).hidden=v!==h});
$$(".tab").forEach(function(t){if(t.dataset.go===h)t.setAttribute("aria-current","page");else t.removeAttribute("aria-current")});
window.scrollTo(0,0);$("#v-"+h).focus({preventScroll:true})}
window.addEventListener("hashchange",route);
$$("[data-book]").forEach(function(a){a.addEventListener("click",function(){$("#f-svc").value=a.dataset.book;$("#done").hidden=true;f.hidden=false;$("#f-day").min=today()})});
/* booking form */
var f=$("#form");
function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
$("#f-day").min=today();
function check(id){var el=$("#"+id),v=el.value.trim(),bad=!v||(id==="f-phone"&&v.replace(/\D/g,"").length<10);el.classList.toggle("bad",bad);el.parentNode.querySelector(".err").classList.toggle("show",bad);return!bad}
["f-name","f-phone","f-pet"].forEach(function(id){$("#"+id).addEventListener("input",function(){if($("#"+id).classList.contains("bad"))check(id)})});
function showDone(){var s=$("#f-svc"),d=$("#f-day").value,x="";
if(d)x=fill(i("on"),{x:new Date(d+"T12:00:00").toLocaleDateString(L==="es"?"es-US":"en-US",{weekday:"long",month:"long",day:"numeric"})});
$("#done-h").textContent=fill(i("thanks"),{n:$("#f-name").value.trim()});
$("#done-p").textContent=fill(i("sum"),{s:s.options[s.selectedIndex].textContent,p:$("#f-pet").value.trim(),d:x})}
f.addEventListener("submit",function(e){e.preventDefault();
var ok=["f-name","f-phone","f-pet"].map(check).every(Boolean);
if(!ok){f.querySelector(".bad").focus();return}
showDone();f.hidden=true;$("#done").hidden=false;window.scrollTo(0,0)});
$("#edit").onclick=function(){$("#done").hidden=true;f.hidden=false;window.scrollTo(0,0)};
apply();route();setInterval(status,60000);
})();
