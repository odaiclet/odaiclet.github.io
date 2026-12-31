// The MAPA carousel and reel, shown on the Learn tab (#mapa): 5 sites and 2 prompts, in es and en.
window.MAPA = {
sites:[
 {n:"Designed to Scale",u:"https://designed-to-scale.vercel.app",d:{es:"40 lecciones con dibujos que se mueven. Comienza por «Cómo viaja una petición», que dura 10 minutos. La hizo @DilumSanjaya.",en:"40 lessons with moving diagrams. Start with \"How a Request Travels\", which takes 10 minutes. Made by @DilumSanjaya."},w:{es:"En español: cámbialo arriba, donde dice EN.",en:"In English and 21 other languages."}},
 {n:"How DNS Works",u:{es:"https://dnsimple.com/comics/how-dns-works/es/",en:"https://dnsimple.com/comics/how-dns-works/"},d:{es:"Un cómic sobre cómo tu navegador encuentra una página.",en:"A comic about how your browser finds a page."},w:{es:"En español.",en:"In English and other languages."}},
 {n:"roadmap.sh",u:"https://roadmap.sh/system-design",d:{es:"El mapa de lo que hay que aprender, en orden.",en:"A map of what to learn, in order."},w:{es:"En inglés. No necesitas cuenta para ver el mapa.",en:"In English. You don't need an account to see the map."}},
 {n:"samwho.dev",u:"https://samwho.dev",d:{es:"Artículos con animaciones que puedes tocar.",en:"Articles with animations you can play with."},w:{es:"En inglés.",en:"In English."}},
 {n:"System Design Simulator",u:"https://system-design-sandbox.vercel.app",d:{es:"Arma tu sistema y mira si aguanta. Trae un tutorial de unos 2 minutos.",en:"Build a system and see if it holds up. It has a tutorial of about 2 minutes."},w:{es:"En inglés.",en:"In English."}}],
prompts:[
 {n:{es:"Prompt 1: pide el plano",en:"Prompt 1: ask for the blueprint"},d:{es:"Antes de que la IA escriba código. Cambia lo que está entre corchetes.",en:"Before the AI writes any code. Change what's in brackets."},
 t:{es:`Quiero hacer [tu app]. No escribas código todavía.

Dibújame el mapa: frontend, backend, base de datos, login y hosting.

Explícame cada pieza como si yo estuviera empezando, qué otra opción había y por qué escogiste esa.

Pregúntame lo que falte y espera mi OK.`,en:`I want to make [your app]. Don't write any code yet.

Draw me the map: frontend, backend, database, login and hosting.

Explain each part as if I were just starting out, what other option there was and why you chose that one.

Ask me about anything that's missing and wait for my OK.`}},
 {n:{es:"Prompt 2: que te tome la lección",en:"Prompt 2: get quizzed"},d:{es:"Cada vez que la IA termine una parte.",en:"Every time the AI finishes a part."},
 t:{es:`Explícame lo que acabas de hacer sin palabras raras:

1. Qué hace cada archivo
2. Con qué piezas del mapa se conecta
3. Qué se daña si lo borro

Después hazme 3 preguntas, una por una, para ver si entendí. Si fallo, explícamelo con otro ejemplo.`,en:`Explain what you just did without jargon:

1. What each file does
2. Which parts of the map it connects to
3. What breaks if I delete it

Then ask me 3 questions, one at a time, to see if I understood. If I get one wrong, explain it with a different example.`}}]
};
