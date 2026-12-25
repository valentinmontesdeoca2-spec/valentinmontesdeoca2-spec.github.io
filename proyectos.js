// Todo lo que muestra la web sale de este archivo. Para sumar un proyecto, copiá un bloque y cambiá los datos.

const GITHUB = "https://github.com/valentinmontesdeoca2-spec";

// Pegá acá tus enlaces para donar, por ejemplo: { nombre: "Cafecito", url: "https://cafecito.app/tu-usuario" }
const DONACIONES = [];

// "repo" es el repositorio público con las descargas: la web lee de ahí las versiones nuevas sola.
// "versiones" es la copia que se muestra si GitHub no responde. Sus notas reemplazan a las de GitHub para esa versión.
const PROYECTOS = [
  {
    id: "azhrak",
    nombre: "Azhrak",
    lema: "El dragón de cristal",
    estado: "Disponible",
    imagen: "img/azhrak.jpg",
    texto: "Un joven dragón despierta en un mundo cubierto de ceniza. Explorá sus regiones salvajes y desafiá a cada guardián.",
    detalles: ["Doce regiones en pixel art, cada una con su guardián", "Zarpazos, rayos y rugidos", "Esencias que hacen más fuerte a tu dragón", "El avance se guarda solo"],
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
    id: "velyra",
    nombre: "Velyra",
    lema: "Centro de seguridad y optimizador para Windows",
    estado: "Disponible",
    imagen: "img/velyra.svg",
    ajuste: "logo",
    texto: "Muestra cómo está protegida tu PC, analiza archivos, limpia los que sobran y controla qué programas arrancan con Windows.",
    detalles: [
      "Puntaje de seguridad con lecturas reales de Windows y Microsoft Defender",
      "Análisis rápido, completo, por carpeta o por archivo",
      "Cuarentena cifrada, con opción de restaurar",
      "Monitor de procesador, memoria, discos, red y procesos",
      "Se actualiza solo",
    ],
    aviso: "Para Windows 10 y 11 de 64 bits. Complementa a Microsoft Defender, no lo reemplaza: no bloquea amenazas en tiempo real. Como no está firmado, Windows puede mostrar un aviso al instalarlo.",
    repo: "velyra-releases",
    versiones: [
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
    nombre: "DreamAsh",
    lema: "Tu universo de anime y manga, en comunidad",
    estado: "En línea",
    imagen: "img/dreamash.jpg",
    texto: "Registrá lo que ves y leés, puntuá, escribí reseñas y descubrí qué mira la comunidad.",
    detalles: ["Listas de anime y manga", "Puntajes y reseñas", "Perfiles para seguir a otras personas"],
    aviso: "Funciona en el navegador, no hay que instalar nada.",
    web: "https://dreamash.app",
  },
  {
    id: "dibuneko",
    nombre: "Dibuneko",
    lema: "Dibujo guiado, paso a paso",
    estado: "Próximamente",
    imagen: "img/dibuneko.jpg",
    icono: "img/dibuneko.svg",
    texto: "Un lienzo para practicar dibujo: seguís las guías trazo por trazo y la app te puntúa los ejercicios.",
    detalles: [
      "Lecciones de cabeza, pelo y ojos con estilo manhwa",
      "Ejercicios de líneas, círculos y elipses con puntaje",
      "Seis pinceles, estabilizador de trazo y simetría",
      "Capas y ajustes de color",
      "Imagen de referencia para calcar o copiar",
    ],
    aviso: "Para PC. El dibujo se guarda solo y se puede exportar como PNG.",
  },
  {
    id: "hellblossom",
    nombre: "Hellblossom",
    lema: "Pelea uno contra uno en pixel art",
    estado: "En desarrollo",
    imagen: "img/azotea.png",
    logo: "img/hellblossom.png",
    texto: "Akane contra Sumire. Un juego de pelea con el ritmo de los clásicos de los 90, con combos largos y súper ataques propios.",
    detalles: ["Dos luchadoras con golpes, efectos y súper propios", "Dos escenarios animados: el templo y la azotea", "Un jugador contra la máquina"],
    aviso: "El arte y las animaciones todavía pueden cambiar.",
  },
  {
    id: "emite",
    nombre: "Emite",
    lema: "Transmití a varias plataformas a la vez",
    estado: "En desarrollo",
    imagen: "img/emite.jpg",
    texto: "Una alternativa liviana a OBS para Windows: codifica una sola vez y envía el directo a todas tus plataformas.",
    detalles: ["Twitch, YouTube, Kick y cualquier destino RTMP", "Escenas con cámara, ventanas, imágenes, texto y chat", "Los chats de tus plataformas, juntos", "Formato vertical para TikTok, Shorts e Instagram"],
    aviso: "Based on Midulive by midudev (https://github.com/midudev/midulive). Licencia GPL-3.0.",
  },
  {
    id: "asset-monitor",
    nombre: "Asset Monitor",
    lema: "Control de marcas en transmisiones en vivo",
    estado: "Uso privado",
    imagen: "img/asset-monitor.jpg",
    texto: "Mirá varias transmisiones a la vez, capturá cada publicidad cuando aparece y llevá la planilla al día.",
    detalles: [
      "YouTube, Twitch, Huya y Douyu en un mismo panel",
      "Recupera cualquier cuadro de los últimos 10 segundos",
      "Clips con sonido de hasta 10 minutos",
      "Copia el avance directo a Google Sheets",
      "Chat y canales para el equipo",
    ],
    aviso: "Es una herramienta interna de una empresa, por eso no se puede descargar.",
  },
];
