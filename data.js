const CONFIG = {
  // Clave secreta para entrar con ?admin=tuclave
  adminSecret: "oscar24",
  // Tu teléfono con prefijo de España (34) sin signos
  whatsappPhone: "34637677856",
  // Ruta del hilo musical de fondo en local
  bgmSrc: "audio/hilo_musical.mp3",
  // Año y mes del calendario (11 = Diciembre en JS porque Enero es 0)
  year: 2026,
  month: 11
};

const DAYS_DATA = [
  {
    day: 1,
    type: "letter",
    icon: "💌",
    title: "Empieza diciembre contigo",
    text: "Arranca diciembre y ya me hace ilusión que este mes tenga el detalle de tenerte a ti cerca. Cada día de este calendario es una excusa para recordarte lo importante que eres para mí y lo bien que sienta compartir este tiempo contigo. Hoy empieza el mes, y contigo ya arranca con ventaja. Te amo muchísimo, mi niña."
  },
  {
    day: 2,
    type: "song",
    icon: "🎵",
    title: "Me basta con mirarte (Remix)",
    artist: "Deco Mdz, Blake GC & EZVIT 810",
    audioSrc: "audio/dia02.mp3",
    text: "Este remix tiene esa vibra directa en la que todo lo de fuera parece quedarse en segundo plano cuando tienes delante a quien te importa. Me gusta ese punto de calma instantánea que transmite, sin necesidad de artificios. Contigo siento algo muy parecido: basta con mirarte para que el día cambie de color por completo. Te amo con locura."
  },
  {
    day: 3,
    type: "scratch",
    icon: "🎟️",
    title: "Vale sorpresa #1",
    prize: "Vale por elegir tú la peli o serie de esta noche sin que yo ponga ni una pega ni proponga otra alternativa.",
    text: "Hoy mando cero yo en el mando. Elige lo que te apetezca y disfrútalo, que te lo has ganado."
  },
  {
    day: 4,
    type: "letter",
    icon: "📚",
    title: "Orgullo de estudiante",
    text: "Qué orgullo ver cómo te lanzas a este curso de administración de un mes y pico sabiendo que luego viene el de un año entero. Tienes cabeza, ganas y capacidad de sobra para sacarlo adelante, aunque a veces te cueste creértelo. Aquí estoy a tu lado para animarte en cada paso. Te amo muchísimo."
  },
  {
    day: 5,
    type: "letter",
    icon: "👑",
    title: "Privilegios oficiales",
    text: "Desde que lo nuestro es oficial este 14 de octubre, hay ciertos privilegios que ya vienen de serie contigo. Me encanta este juego que tenemos y lo natural que sale todo entre nosotros. Sigue disfrutando de tus ventajas, que para mí es un placer cumplirlas. Te amo, preciosa."
  },
  {
    day: 6,
    type: "letter",
    icon: "✨",
    title: "Prohibido ponerse pegas",
    text: "A veces te pones a buscarte pegas donde de verdad no hay nada que criticar. Eres preciosa tal y como eres, con tus cosas buenas y con esa forma tan tuya de ser. Ojalá pudieras verte un segundo como te veo yo cuando estás a mi lado. Te amo con el alma."
  },
  {
    day: 7,
    type: "song",
    icon: "🎶",
    title: "Inevitable",
    artist: "Antonio José",
    audioSrc: "audio/dia07.mp3",
    text: "Hay temas que hablan de esa sensación de que las cosas toman su propio rumbo sin que puedas frenarlas, y este tiene mucho de eso. Me gusta cómo retrata ese punto en el que ya no hay vuelta atrás porque el sentimiento pesa más que cualquier duda. Así me ha pasado contigo, sin avisar y para quedarme. Te amo muchísimo."
  },
  {
    day: 8,
    type: "scratch",
    icon: "💆‍♀️",
    title: "Vale sorpresa #2",
    prize: "Vale por un masaje de espalda o cuello sin reloj ni prisas cuando llegues cansada.",
    text: "Cuando notes la carga encima, me avisas y te dedico un rato largo para soltar tensiones."
  },
  {
    day: 9,
    type: "quiz",
    icon: "🎯",
    title: "Mini-reto vuestro",
    question: "¿Qué día de octubre se hizo oficial lo nuestro?",
    acceptedAnswers: ["14 de octubre", "14 octubre", "14/10", "14-10", "14"],
    secretMessage: "¡Booooom, acertaste! Ya me extrañaba que fallaras en esta. Hoy te has ganado un aplauso y un 'te quiero' extra por lista. Ahora en serio, qué bien sienta tenerte así de cerca, preciosa. Te amo con locura."
  },
  {
    day: 10,
    type: "song",
    icon: "🎧",
    title: "Muero X esa carita",
    artist: "Ceaxe",
    audioSrc: "audio/dia10.mp3",
    text: "La canción tiene ese punto pegadizo y directo que capta el efecto que causa una expresión o un gesto cuando te pilla desprevenido. Me gusta la chispa que tiene y lo fácil que es quedarse pensando en ese detalle. A mí me pasa exactamente eso con esa carita tuya y tu mirada. Te amo muchísimo."
  },
  {
    day: 11,
    type: "letter",
    icon: "🌿",
    title: "Respira hondo hoy",
    text: "Si hoy notas la cabeza saturada entre clases, apuntes o cualquier lío del día, respira hondo. No tienes que cargarlo todo a la vez ni demostrarle nada a nadie. Haz lo que puedas hoy y déjame arrimar el hombro cuando te haga falta. Te amo, mi niña."
  },
  {
    day: 12,
    type: "scratch",
    icon: "🏆",
    title: "Vale sorpresa #3",
    prize: "Vale por tener razón hoy sí o sí en cualquier debate o pique que tengamos.",
    text: "Hoy firmo la rendición anticipada si entramos en cualquier pique. Disfruta tu día de ventaja."
  },
  {
    day: 13,
    type: "letter",
    icon: "👀",
    title: "Tu sonrisa y tu mirada",
    text: "Tu sonrisa y tu mirada tienen algo especial que no pasa desapercibido. Basta con que me mires un momento o sueltes una sonrisa de las tuyas para que me cambie el gesto al instante. Son dos cosas tuyas que me encantan de verdad. Te amo con locura."
  },
  {
    day: 14,
    type: "letter",
    icon: "💙",
    title: "Dos meses oficiales",
    text: "Hoy se cumplen dos meses desde aquel 14 de octubre en el que dimos el paso oficial, y la verdad es que me hace muchísima ilusión pararme a pensarlo. Parece que fue ayer y, a la vez, se siente tan natural y tan de verdad que encaja a la perfección en mi día a día. Me encanta cómo hemos ido construyendo esto con calma, compartiendo charlas, planes, risas y esos momentos en los que simplemente estamos bien el uno con el otro. Gracias por estos dos meses, por tu forma de ser, por dejarme estar cerca de ti y por hacer que merezca tanto la pena. Esto es solo el principio y me apetece muchísimo seguir sumando días a tu lado. Te amo con locura, mi vida."
  },
  {
    day: 15,
    type: "song",
    icon: "🎸",
    title: "Tu jardín con enanitos",
    artist: "Melendi",
    audioSrc: "audio/dia15.mp3",
    text: "Melendi siempre tiene esa forma tan cercana de hablar de cuidar lo que importa con calma, sin prisas y poniendo cariño en los pequeños detalles. Me gusta esa idea de ir regando lo bonito día a día para que crezca sano. Eso es justo lo que quiero cuidar contigo. Te amo."
  },
  {
    day: 16,
    type: "scratch",
    icon: "🌙",
    title: "Vale sorpresa #4",
    prize: "Vale por un paseo tranquilo juntos o una charla larga sin prisas cuando te apetezca desconectar.",
    text: "Cuando quieras airearte y hablar de lo que sea sin mirar el reloj, aquí me tienes."
  },
  {
    day: 17,
    type: "letter",
    icon: "🚀",
    title: "Vas a llegar lejos",
    text: "Cada día que sigues avanzando en tu curso de administración me das un motivo más para estar orgulloso de ti. No es fácil compaginar todo y mantener el ritmo, pero tú ahí estás, tirando para adelante. Vas a llegar muy lejos, créetelo. Te amo muchísimo."
  },
  {
    day: 18,
    type: "letter",
    icon: "🪞",
    title: "Ojalá te vieras como yo",
    text: "Sé que a veces te miras y te comparas o dudas de ti misma, pero ojalá pudieras ver lo preciosa que eres para mí. No es un cumplido por quedar bien: es lo que siento de verdad cada vez que te tengo cerca. Eres guapísima, mi niña. Te amo con el alma."
  },
  {
    day: 19,
    type: "song",
    icon: "🔥",
    title: "Si Supieras",
    artist: "Daddy Yankee, Wisin y Yandel",
    audioSrc: "audio/dia19.mp3",
    text: "Si supieras lo que me cambia el día cuando hablo contigo o cuando te tengo cerca, no dudarías ni un segundo de lo que significas para mí. Tiene ese punto de ritmo y de química que engancha desde el primer segundo, y a mí me pasa algo muy parecido contigo: me encantas, me gusta estar a tu lado y quiero que lo tengas clarísimo. Te amo muchísimo, mi niña."
  },
  {
    day: 20,
    type: "scratch",
    icon: "🫂",
    title: "Vale sorpresa #5",
    prize: "Vale por un abrazo largo y sin soltarte o un rato de atención total a tu gusto.",
    text: "Hoy tienes vía libre para pedirme ese abrazo largo o un rato tranquilo solo para ti."
  },
  {
    day: 21,
    type: "letter",
    icon: "😉",
    title: "Aviso oficial del día",
    text: "Aviso oficial del día: sigues teniendo prohibido pasarte el día poniéndote pegas y tienes aprobado con nota el título de novia oficial. Si hoy te sale la vena ansiosa o protestona, aquí estoy para aguantarte con una sonrisa. Te amo, preciosa."
  },
  {
    day: 22,
    type: "letter",
    icon: "🏡",
    title: "Qué calma contigo",
    text: "Qué bien sienta tener esa complicidad contigo en la que no hace falta forzar nada para estar a gusto. Hablar contigo, reírnos o simplemente estar juntos me da una calma que valoro muchísimo. Gracias por ser un sitio tan bonito al que volver. Te amo."
  },
  {
    day: 23,
    type: "letter",
    icon: "⭐",
    title: "Víspera de Nochebuena",
    text: "Ya estamos en la víspera de Nochebuena y la recta final del calendario está a un paso. Antes de que lleguen las prisas y las fiestas, quería recordarte que eres uno de los mejores regalos que me ha dado este año. Te amo muchísimo, mi niña."
  },
  {
    day: 24,
    type: "letter",
    icon: "🎄",
    title: "Feliz Nochebuena, mi vida",
    text: "Llegamos al día 24 y se cierra este calendario, pero lo nuestro sigue escribiéndose cada día. Gracias por dejarme acompañarte este mes, por tu forma de ser, por tu sonrisa y por cada momento compartido. Que pases una Nochebuena preciosa; yo sigo aquí, a tu lado, queriéndote cada día más. Te amo con todo mi corazón."
  }
];