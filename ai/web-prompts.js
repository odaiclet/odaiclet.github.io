// Prompts of the "make your website with Claude" reels (es, en). "hash" is the link to each card.
window.WEB_PROMPTS=[
{id:"webtype",sec:"web",hash:"tipo",works:{es:["Claude","ChatGPT","Gemini"],en:["Claude","ChatGPT","Gemini"]},short:{es:"Qué página necesito",en:"Which page I need"},title:{es:"Escoge qué página necesitas",en:"Choose which page you need"},why:{es:"Antes de gastar tus tokens con locura desenfrenada, averigua si te conviene Wix, Shopify o hacerla con Claude. Te hace unas preguntas y te dice cuál y cuánto cuesta.",en:"Before you go wild and burn through your tokens, find out whether you need Wix, Shopify or a page made with Claude. It asks you a few questions, then tells you which one and what it costs."},uses:{es:["Video 1","Cualquier chat"],en:["Video 1","Any chat"]},
note:{es:"Activa la búsqueda web en tu chat para que los precios sean los de hoy.",en:"Turn on web search in your chat so the prices are today's."},
text:{es:`Ayúdame a escoger qué página web necesito.

Pregúntame esto, una pregunta a la vez:
1) Quién la va a visitar.
2) Si viene a usar algo, a leer o a comprar.
3) Si vendo yo o venden otras personas.
4) Cuánto puedo pagar al mes.
5) Quién la va a mantener.

Después dime:
- Qué tipo de página me conviene.
- Si la hago con Wix, con Shopify o con Claude Code, y por qué.
- Cuánto cuesta hoy, con el link del precio.

Si hay una opción más fácil, dímela.
Al final dame la lista de secciones y qué va primero en el teléfono.
No inventes datos míos.`,
en:`Help me choose which kind of website I need.

Ask me this, one question at a time:
1) Who is going to visit it.
2) Whether they come to use something, to read or to buy.
3) Whether I'm the one selling or other people are.
4) How much I can pay per month.
5) Who is going to maintain it.

Then tell me:
- What type of page suits me.
- Whether to make it with Wix, Shopify or Claude Code, and why.
- What it costs today, with the link to the price.

If there's an easier option, tell me.
At the end, give me the list of sections and what goes first on a phone.
Don't make up information about me.`}},
{id:"webskills",sec:"web",hash:"web",works:{es:["Claude Code","Codex"],en:["Claude Code","Codex"]},short:{es:"Skills de diseño",en:"Design skills"},title:{es:"Diseño, paso 1: instala las skills",en:"Design, step 1: install the skills"},why:{es:"Son cuatro skills gratis para que tu página no salga igualita a todas las que hace la IA: Taste, Impeccable, la de Emil Kowalski y Humanizer.",en:"Four free skills so your page doesn't come out looking like every other AI page: Taste, Impeccable, Emil Kowalski's and Humanizer."},uses:{es:["Video 2","Se instala 1 vez"],en:["Video 2","Install once"]},
note:{es:"Crea una carpeta vacía en tu computadora, ábrela en Claude Code o Codex y pega el prompt. Claude Code necesita mínimo el plan Pro. Cuando te avise, reinicia y sigue con el paso 2.",en:"Make an empty folder on your computer, open it in Claude Code or Codex and paste the prompt. Claude Code needs at least the Pro plan. When it tells you to, restart and go on to step 2."},
text:{es:`Instala estas skills gratis en este proyecto:

npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
npx impeccable install
npx skills add emilkowalski/skills
npx skills add blader/humanizer

Si me falta Node.js, guíame para instalarlo.
Dime cuándo reiniciar.`,
en:`Install these free skills in this project:

npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
npx impeccable install
npx skills add emilkowalski/skills
npx skills add blader/humanizer

If I don't have Node.js, guide me through installing it.
Tell me when to restart.`}},
{id:"webmake",sec:"web",hash:"disena",works:{es:["Claude Code","Codex"],en:["Claude Code","Codex"]},short:{es:"Diseña tu página",en:"Design your page"},title:{es:"Diseño, paso 2: haz tu página",en:"Design, step 2: make your page"},why:{es:"Usa las skills una por una y te pide tu OK en cada paso, porque tampoco es que quieres que tu página parezca una discoteca.",en:"It uses the skills one by one and asks for your OK at each step, because you don't want your page to look like a nightclub either."},uses:{es:["Video 2","Después del paso 1"],en:["Video 2","After step 1"]},
note:{es:"Cambia lo que está entre [corchetes]. Pégalo en la misma carpeta del paso 1, después de reiniciar.",en:"Change what's in [brackets]. Paste it in the same folder as step 1, after you restart."},
text:{es:`Hazme una página web. Es para [quién] y quiero que [acción].
Pregúntame lo que falte, una pregunta a la vez.

Usa Taste para la primera versión y enséñamela.

Después, un paso a la vez y con mi OK:
1) Impeccable typeset, para las letras.
2) Impeccable layout, para los espacios y el orden.
3) Impeccable colorize, para los colores.
4) emil-design-eng, para el movimiento.
5) Humanizer, para los textos, sin cambiar el idioma.
6) Impeccable polish, para el repaso final.

No inventes datos ni testimonios.`,
en:`Make me a website. It's for [who] and I want them to [action].
Ask me for anything that's missing, one question at a time.

Use Taste for the first version and show it to me.

Then, one step at a time and with my OK:
1) Impeccable typeset, for the fonts.
2) Impeccable layout, for the spacing and order.
3) Impeccable colorize, for the colors.
4) emil-design-eng, for the motion.
5) Humanizer, for the text, without changing the language.
6) Impeccable polish, for the final pass.

Don't make up facts or testimonials.`}},
{id:"weblaunch",sec:"web",hash:"lanzar",works:{es:["Claude Code","Codex"],en:["Claude Code","Codex"]},short:{es:"Lanza tu página",en:"Launch your page"},title:{es:"Pon tu página en internet",en:"Put your page online"},why:{es:"Si tu página se queda en tu computadora, la única visita vas a ser tú. Con esto la subes a GitHub y a Cloudflare y te queda un link para mandárselo a tu mamá, a tus amigos o a tus clientes.",en:"If your page stays on your computer, your only visitor is going to be you. This puts it on GitHub and Cloudflare, and you get a link to send to your mom, your friends or your clients."},uses:{es:["Video 3","GitHub + Cloudflare"],en:["Video 3","GitHub + Cloudflare"]},
note:{es:"Primero crea tus cuentas gratis en github.com y cloudflare.com, y abre la carpeta de tu página en Claude Code o Codex. El dominio cómpralo tú, y ojo con el precio de renovación.",en:"First create your free accounts at github.com and cloudflare.com, and open your page's folder in Claude Code or Codex. Buy the domain yourself, and watch out for the renewal price."},
text:{es:`Ayúdame a poner esta página en internet. No sé programar, así que guíame un paso a la vez y espera mi OK.

1) Revisa que no haya claves ni datos privados en el código.
2) Súbela a un repositorio privado en mi GitHub.
3) Prepárala para Cloudflare Workers y dime qué botones tocar para conectar mi GitHub.
4) Cuando el link gratis funcione, ayúdame a conectar mi dominio.
5) Pruébala en teléfono y en computadora.

No compres nada ni cambies mi dominio sin preguntarme.`,
en:`Help me put this page online. I don't know how to code, so guide me one step at a time and wait for my OK.

1) Check that there are no keys or private data in the code.
2) Upload it to a private repository in my GitHub.
3) Get it ready for Cloudflare Workers and tell me which buttons to press to connect my GitHub.
4) When the free link works, help me connect my domain.
5) Test it on a phone and on a computer.

Don't buy anything or change my domain without asking me.`}},
{id:"webaudit",sec:"web",hash:"auto",works:{es:["Claude Code · Rutinas","ChatGPT · Tarea programada con Codex"],en:["Claude Code · Routines","ChatGPT · Scheduled task with Codex"]},short:{es:"Revisión automática",en:"Automatic check-up"},title:{es:"Que tu página se revise solita",en:"Let your page check itself"},why:{es:"Es como cuando te miras en el espejo antes de salir de la casa, pero para tu página y todos los lunes. Arregla lo pequeño, te cuenta lo grande y tú decides qué se publica.",en:"It's like checking the mirror before you leave the house, but for your page and every Monday. It fixes the small things, tells you about the big ones and you decide what gets published."},uses:{es:["Video 4","Tarea programada"],en:["Video 4","Scheduled task"]},
note:{es:"Tu página tiene que estar en GitHub. Con Claude Pro o superior, entra en claude.ai/code/routines, crea una tarea nueva, escoge tu repositorio, pega el prompt y ponla los lunes.",en:"Your page has to be on GitHub. With Claude Pro or higher, go to claude.ai/code/routines, create a new task, choose your repository, paste the prompt and set it for Mondays."},
text:{es:`Revisa mi página: [tu link].

Busca:
- Links o imágenes rotas.
- Errores de texto y fechas viejas.
- Cosas que se vean mal en el teléfono.
- Páginas lentas.
- Problemas de accesibilidad.
- Claves o datos privados en el código.

Arregla lo pequeño en un solo pull request. Lo grande solo cuéntamelo.
No publiques, no borres y no hagas merge: eso lo apruebo yo.

Termina con un resumen de 5 líneas: qué encontraste, qué arreglaste y qué necesitas de mí.
Si no pudiste revisar algo, dilo.`,
en:`Check my page: [your link].

Look for:
- Broken links or images.
- Text errors and old dates.
- Things that look wrong on a phone.
- Slow pages.
- Accessibility problems.
- Keys or private data in the code.

Fix the small things in a single pull request. Just tell me about the big ones.
Don't publish, delete or merge anything: I approve that.

End with a 5-line summary: what you found, what you fixed and what you need from me.
If you couldn't check something, say so.`}}
];
