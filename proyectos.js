// Todo lo que muestra la web sale de este archivo. Para sumar un proyecto, copiá un bloque y cambiá los datos.

const SITIO = "https://vjaeden.github.io";
const GITHUB = "https://github.com/vjaeden";
const DISCORD = "https://discord.com/users/713277832582922242";

// Pegá acá tus enlaces para donar, por ejemplo: { nombre: "Cafecito", url: "https://cafecito.app/tu-usuario" }
const DONACIONES = [];

// "capturas" son archivos de img/capturas con su descripción. "avances" son novedades de un proyecto que todavía no tiene versiones.
// "repo" es el repositorio público con las descargas: la web lee de ahí las versiones nuevas sola.
// "versiones" es la copia que se muestra si GitHub no responde. Sus notas reemplazan a las de GitHub para esa versión.
// "recorrido" son las regiones que se ven al bajar en su página: un clip y su primer cuadro por cada una, en img/regiones y en minúscula.
// Cada proyecto usa también img/tarjetas/<id>.jpg (1200x675), img/clips/<id>.mp4 (el clip corto de la tarjeta) y un ícono cuadrado de img/iconos.
// El orden importa: el primero es la tarjeta grande y el segundo, la alta.
// Después de sumar o renombrar un proyecto, corré "node compartir.mjs" para crear su vista previa al compartir.
const PROYECTOS = [
  {
    id: "azhrak",
    icono: "azhrak.png",
    tipo: "Juego",
    nombre: "Azhrak",
    lema: "Juego de aventura 2D",
    estado: "Disponible",
    texto: "Un joven dragón despierta en un mundo cubierto de ceniza. Explorá sus regiones salvajes y desafiá a cada guardián.",
    detalles: ["Doce regiones en pixel art, cada una con su guardián", "Zarpazos, rayos y rugidos", "Esencias que hacen más fuerte a tu dragón", "El avance se guarda solo"],
    capturas: [
      ["azhrak-1", "Coralis, la costa de corales"],
      ["azhrak-2", "Prismar, entre cristales"],
      ["azhrak-3", "Pelea en Ignar, la región volcánica"],
      ["azhrak-4", "Rugido en el desierto de Dunor"],
      ["azhrak-5", "Verdal, con la vida, la energía y el minimapa"],
    ],
    recorrido: ["Verdal", "Ambral", "Coralis", "Nevrak", "Umbrar", "Shiran", "Prismar", "Dunor", "Eldrak", "Solfar", "Lodrim", "Ignar"],
    controles: [["Moverse", "W A S D o las flechas"], ["Correr", "Shift"], ["Zarpazo", "J"], ["Rugido", "K"], ["Rayo", "L"], ["Endurecerse", "Espacio"], ["Pausa", "P"], ["Mapa", "M"]],
    aviso: "Para Windows de 64 bits con teclado, en español. Descomprimí el archivo y abrí Azhrak.exe. Como no está firmado, Windows puede mostrar un aviso. Los gráficos, los textos y el código se hicieron con ayuda de IA.",
    repo: "azhrak-releases",
    versiones: [
      {
        v: "1.0.0", fecha: "2026-12-25", archivo: "Azhrak-1.0.0-windows.zip", bytes: 36521590,
        notas: "Primera versión pública.\nDoce regiones en pixel art, cada una con su guardián.\nEl avance se guarda solo.",
      },
    ],
  },
  {
    id: "hellblossom",
    icono: "hellblossom.png",
    tipo: "Juego",
    nombre: "Hellblossom",
    lema: "Juego de pelea 2D",
    estado: "En desarrollo",
    texto: "Pixel art con el ritmo de los clásicos de los 90, combos largos y súper ataques. Recién empieza, así que falta bastante.",
    detalles: ["Golpes, efectos y súper propios para cada personaje", "Dos escenarios animados: el templo y la azotea", "Un jugador contra la máquina"],
    capturas: [
      ["hellblossom-templo", "Pelea en el templo"],
      ["hellblossom-azotea", "La azotea bajo la lluvia"],
      ["hellblossom-super", "El súper de Akane"],
      ["hellblossom-luna", "El súper de Sumire"],
      ["hellblossom-loto", "La flor de loto de Sumire"],
    ],
    aviso: "El arte y las animaciones todavía pueden cambiar.",
  },
  {
    id: "dau-house",
    icono: "dau-house.png",
    tipo: "Juego",
    nombre: "Dau House",
    lema: "Terror en primera persona",
    estado: "Disponible",
    texto: "Una noche de birras con amigos, en una casa con gráficos de los 90. Cuanto más tomás, más cosas raras pasan.",
    detalles: ["Una casa entera para recorrer, con patio y pileta", "Ocho amigos y un perro, con charlas que cambian durante la noche", "Minijuegos y acertijos entre birra y birra", "Lo paranormal aumenta con cada birra"],
    capturas: [
      ["dau-house-1", "El comedor, con la noche recién empezada"],
      ["dau-house-2", "Las birras de la cocina"],
      ["dau-house-3", "El patio, con la parrilla y la pileta"],
      ["dau-house-4", "La pieza de las compus"],
      ["dau-house-5", "El pasillo que lleva al baño"],
    ],
    controles: [["Moverse", "W A S D"], ["Mirar", "Mouse"], ["Usar, hablar y seguir", "E"], ["Señalar a alguien", "F"], ["Botones de los minijuegos", "1 2 3 4"], ["Pantalla completa", "F11"], ["Soltar el mouse", "Esc"]],
    aviso: "Para Windows de 64 bits con teclado y mouse, en español. Tiene sustos, muertes, alcohol y otras drogas, así que no es para chicos. Descomprimí toda la carpeta y abrí DauHouse.exe. Como no está firmado, Windows puede mostrar un aviso. No guarda la partida: se juega de una sentada. Los gráficos, los textos y el código se hicieron con ayuda de IA.",
    repo: "dau-house-releases",
    versiones: [
      {
        v: "1.0.0", fecha: "2026-12-26T22:30", archivo: "DauHouse-1.0.0-windows.zip", bytes: 86314148,
        notas: "Primera versión pública.\nMejor de noche y con auriculares.",
      },
    ],
  },
  {
    id: "velyra",
    icono: "velyra.svg",
    tipo: "Programa",
    nombre: "Velyra",
    lema: "Antivirus",
    estado: "Disponible",
    texto: "Muestra cómo está protegida tu PC, analiza archivos, limpia los que sobran y controla qué programas arrancan con Windows.",
    detalles: [
      "Puntaje de seguridad con lecturas reales de Windows y Microsoft Defender",
      "Análisis rápido, completo, por carpeta o por archivo",
      "Cuarentena cifrada, con opción de restaurar",
      "Monitor de procesador, memoria, discos, red y procesos",
      "Se actualiza solo",
    ],
    capturas: [
      ["velyra-inicio", "Resumen con el puntaje de seguridad"],
      ["velyra-antivirus", "Los distintos tipos de análisis"],
      ["velyra-monitor", "Monitor del sistema en vivo"],
    ],
    aviso: "Para Windows 10 y 11 de 64 bits. Complementa a Microsoft Defender, no lo reemplaza: no bloquea amenazas en tiempo real. Como no está firmado, Windows puede mostrar un aviso al instalarlo.",
    repo: "velyra-releases",
    versiones: [
      {
        v: "0.1.5", fecha: "2026-12-26T10:09", archivo: "Velyra_0.1.5_x64-setup.exe", bytes: 6964625,
        notas: "Busca versiones nuevas también mientras está abierta, no sólo al arrancar.\nEspera a que no la estés usando antes de actualizarse.\nGuarda en tu PC un registro de errores, que no se envía a ningún lado.",
      },
      {
        v: "0.1.4", fecha: "2026-12-26T09:46", archivo: "Velyra_0.1.4_x64-setup.exe", bytes: 6955288,
        notas: "Un solo botón revisa toda la PC: amenazas, protección, programas viejos, archivos que sobran, inicio y privacidad.\nProtección contra ransomware, se prende y se apaga desde la app.",
      },
      {
        v: "0.1.3", fecha: "2026-12-26T08:59", archivo: "Velyra_0.1.3_x64-setup.exe", bytes: 6940723,
        notas: "Actualiza los programas que tenés instalados.\nMuestra el espacio de todos los discos.\nBusca controladores nuevos en Windows Update.\nInterruptores para funciones de Windows, como la captura de juegos y las transparencias.",
      },
      {
        v: "0.1.2", fecha: "2026-12-14", archivo: "Velyra_0.1.2_x64-setup.exe", bytes: 6917190,
        notas: "Las actualizaciones se instalan en silencio: el instalador ya no pregunta el idioma.",
      },
      {
        v: "0.1.1", fecha: "2026-12-14", archivo: "Velyra_0.1.1_x64-setup.exe", bytes: 6920383,
        notas: "Primera versión pública, con nombre y logo nuevos.\nDesinstalar programas y cambiar ajustes de privacidad desde la app.\nActualizaciones automáticas firmadas.",
      },
    ],
  },
  {
    id: "dreamash",
    icono: "dreamash.png",
    tipo: "Página",
    nombre: "DreamAsh",
    lema: "Anime y manga",
    estado: "En línea",
    texto: "Registrá lo que ves y leés, puntuá, escribí reseñas y descubrí qué mira la comunidad.",
    detalles: ["Listas de anime y manga", "Puntajes y reseñas", "Perfiles para seguir a otras personas"],
    capturas: [
      ["dreamash-inicio", "La portada"],
      ["dreamash-funciones", "Lo que podés hacer con tu lista"],
    ],
    aviso: "Funciona en el navegador, no hay que instalar nada.",
    web: "https://dreamash.app",
  },
  {
    id: "dibuneko",
    icono: "dibuneko.svg",
    tipo: "Programa",
    nombre: "Dibuneko",
    lema: "Práctica de dibujo",
    estado: "Disponible",
    texto: "Un lienzo para practicar dibujo: seguís las guías trazo por trazo y la app te puntúa los ejercicios.",
    detalles: [
      "Ocho lecciones con estilo manhwa, de la cabeza a la mano",
      "Ejercicios con puntaje y progreso guardado",
      "Poses con cronómetro",
      "Seis pinceles, estabilizador de trazo y simetría",
      "Capas, lazo, licuar y ajustes de color",
      "Imagen de referencia para calcar o copiar",
    ],
    capturas: [
      ["dibuneko-terminado", "Un retrato hecho en Dibuneko"],
      ["dibuneko-hair", "Lección de pelo"],
      ["dibuneko-eye", "Lección de ojo"],
      ["dibuneko-head", "Lección de cabeza de frente"],
      ["dibuneko-circle", "Ejercicio de círculos"],
    ],
    aviso: "Es una versión temprana, para Windows con Microsoft Edge. Descomprimí el archivo y abrí Dibuneko.exe. Como no está firmado, Windows puede mostrar un aviso. El dibujo se guarda solo y se puede exportar como PNG. Para actualizar, reemplazá la carpeta anterior.",
    repo: "dibuneko-releases",
    versiones: [
      {
        v: "0.2.0", fecha: "2026-12-26T09:58", archivo: "Dibuneko-0.2.0-windows.zip", bytes: 88693,
        notas: "Cinco lecciones nuevas: nariz, boca, cabeza en 3/4, cuerpo y mano.\nCuatro ejercicios nuevos, progreso guardado y poses con cronómetro.\nLazo para mover, girar y escalar, y licuar para corregir formas.\nRehacer, duplicar y combinar capas, y lienzos de distintos tamaños.\nCopias de seguridad con todas las capas y video del proceso.\nCorregido: empezar un ejercicio ya no borra la capa activa.",
      },
      { v: "0.1.0", fecha: "2026-12-26T03:26", archivo: "Dibuneko-0.1.0-windows.zip", bytes: 60491, notas: "Primera versión pública, todavía muy temprana.\nTres lecciones paso a paso: cabeza, pelo y ojo.\nEjercicios de líneas, círculos y elipses con puntaje." },
    ],
  },
  {
    id: "emite",
    icono: "emite.svg",
    tipo: "Programa",
    nombre: "Emite",
    lema: "Streaming en vivo",
    estado: "En desarrollo",
    texto: "Una alternativa liviana a OBS para Windows: codifica una sola vez y envía el directo a todas tus plataformas.",
    detalles: ["Twitch, YouTube, Kick y cualquier destino RTMP", "Escenas con cámara, ventanas, imágenes, texto y chat", "Los chats de tus plataformas, juntos", "Formato vertical para TikTok, Shorts e Instagram"],
    capturas: [
      ["emite-principal", "Pantalla principal, con una imagen de Azhrak de ejemplo"],
      ["emite-ajustes", "Ajustes de captura"],
      ["emite-compacto", "Ventana chica con el mezclador compacto"],
    ],
    avances: [
      { fecha: "2026-12-21", notas: "Formato vertical para TikTok, Shorts e Instagram.\nSe puede codificar con el procesador además de la placa de video." },
      { fecha: "2026-12-20", notas: "Escenas armadas con una lista de fuentes que se mueven, giran y recortan.\nLas fuentes se pegan a los bordes y al centro.\nEl chat de Kick se lee en la app, y una fuente nueva muestra los mensajes en el directo.\nMotor de video propio, que se activa desde Ajustes." },
    ],
    aviso: "Based on Midulive by midudev (https://github.com/midudev/midulive). Licencia GPL-3.0.",
  },
  {
    id: "asset-monitor",
    icono: "asset-monitor.png",
    tipo: "Programa",
    nombre: "Asset Monitor",
    lema: "Control de marcas",
    estado: "Uso privado",
    texto: "Mirá varias transmisiones a la vez, capturá cada publicidad cuando aparece y llevá la planilla al día.",
    detalles: [
      "YouTube, Twitch, Huya y Douyu en un mismo panel",
      "Recupera cualquier cuadro de los últimos 10 segundos",
      "Clips con sonido de hasta 10 minutos",
      "Copia el avance directo a Google Sheets",
      "Chat y canales para el equipo",
    ],
    capturas: [
      ["asset-monitor-1", "Varias transmisiones a la vez"],
      ["asset-monitor-2", "Elegir un cuadro de los últimos 10 segundos"],
      ["asset-monitor-3", "Un stream ampliado y los demás abajo"],
    ],
    aviso: "Es una herramienta interna de una empresa, por eso no se puede descargar.",
  },
];
