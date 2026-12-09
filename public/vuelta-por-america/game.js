/* ============================================================
   SIGMET — un juego de Aviacionline (v1.0 · Phaser 4)
   50 niveles por Latinoamérica, con meteorología, misiones especiales,
   vidas y tres idiomas (español, inglés, portugués).
   Mantener presionado = subir · soltar = bajar
   ============================================================ */
(() => {
'use strict';
const A = window.TormentaArt, LM = window.TormentaMarks;
const KEY = 'aviacionline_vpa_horas', SAVE = 'aviacionline_vpa_viaje', LANGKEY = 'aviacionline_sigmet_lang';
const DPR = Math.min(window.devicePixelRatio || 1, 2);
const GROUND = 14, M = 6, PW = 512, TAU = Math.PI * 2, MAX_LIVES = 3;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const rand = (a, b) => a + Math.random() * (b - a);
const ease = t => t * t * (3 - 2 * t);
const sfx = (name, vol, rate) => { if (typeof SFX !== 'undefined') SFX.play(name, vol, rate); };

const toInt = c => ((clamp(c[0], 0, 1) * 255) << 16) | ((clamp(c[1], 0, 1) * 255) << 8) | (clamp(c[2], 0, 1) * 255 | 0);
const hexF = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

// ---------- idiomas ----------
const STR = {
  es: {tag: 'DE BUENOS AIRES A ISLA DE PASCUA', start: 'TOCÁ PARA DESPEGAR', resume: 'TOCÁ PARA SEGUIR VIAJE', controls: 'Mantené presionado para subir · Soltá para bajar',
    next: 'Próximo destino: {c}', best: 'RÉCORD {n} H', newtrip: 'Empezar de nuevo desde Buenos Aires', hold: 'Mantené presionado para subir',
    pause: 'PAUSA', tapresume: 'Tocá para seguir', home: '< AVIACIONLINE.COM', quit: 'VOLVER AL MENÚ PRINCIPAL', quitAsk: '¿VOLVER AL MENÚ PRINCIPAL?', quitSub: 'Abandonar el tramo te suma un expediente ({n}/3)', quitLast: 'Es tu último expediente: se suspende la licencia y el viaje vuelve a empezar', yes: 'SÍ', no: 'NO', welcome: 'BIENVENIDO A', points: 'HORAS DE VUELO: {n}', record: '¡NUEVO RÉCORD!',
    retry: 'TOCÁ PARA REINTENTAR EL TRAMO', lives: 'EXPEDIENTES: {n}/3', gameover: 'LICENCIA SUSPENDIDA', file: 'EXPEDIENTE N° {n}', hrs: 'HORAS DE VUELO', tomenu: 'TOCÁ PARA VOLVER AL MENÚ', lifeup: '-1 EXPEDIENTE',
    divert: 'DESVÍO A {c}', goback: 'REGRESO A {c}', emer_ok: 'EMERGENCIA RESUELTA +100', div_land: 'ATERRIZAJE EN',
    d_hypoxia: '¡HIPOXIA!', depress: '¡DESPRESURIZACIÓN!', depress_sub: 'BAJÁ DE 10.000 FT', ft10: '10.000 FT', n_depress: '¡DESPRESURIZACIÓN!', b_depress: 'VOLÁ POR DEBAJO DE 10.000 FT', o2: 'O2',
    L_hypoxia: 'A MAS DE 10.000 PIES FALTA OXIGENO: ANTE UNA DESPRESURIZACION CAEN LAS MASCARAS Y EL AVION DESCIENDE DE EMERGENCIA.',
    d_bolt: '¡RAYO!', d_coll: '¡COLISIÓN!', d_ground: '¡AL SUELO!', d_stall: '¡SIN POTENCIA!', d_overrun: 'RUNWAY OVERRUN!', d_hard: '¡ATERRIZAJE DURO!',
    d_short: '¡ATERRIZAJE CORTO!', d_long: '¡TE PASASTE DE LA PISTA!', d_ditch: '¡AL AGUA!', nearmiss: '¡CASI! +20', butter: '¡UNA MANTECA!',
    firm: 'TOMA DURA, TOMA SEGURA', accel: 'ACELERANDO... ESPERÁ V1', v1hold: 'V1: MANTENÉ PRESIONADO PARA DESPEGAR', slow: '¡SIN VELOCIDAD!',
    land: 'Aterrizá suave en la pista', maptitle: 'RUTA AVIACIONLINE POR AMÉRICA', level: 'NIVEL {n}', wx: 'METEO: {w}',
    wxCavok: 'CAVOK', wxRain: 'LLUVIA LEVE (-RA)', wxStorm: 'TORMENTA SEVERA (+TSRA)', night: 'NOCHE',
    b_night: 'MISIÓN NOCTURNA: GUIATE POR LOS RAYOS', b_radar: 'RADAR INOP: SIN ALERTAS DE TRÁFICO', b_ra: 'SEGUÍ LAS ÓRDENES DEL TCAS',
    b_final: 'SIN LUCES SOBRE EL PACÍFICO', n_final: 'ÚLTIMO VUELO', climb: 'CLIMB, CLIMB', descend: 'DESCEND, DESCEND',
    shop: 'TIENDA', shoptitle: 'TIENDA AVIACIONLINE', back: 'VOLVER AL MAPA', paid: 'PAGO DEL VUELO', bought: 'ACTIVO', nofunds: 'SIN FONDOS',
    i_autoland: 'AUTOLAND', d_autoland: 'ATERRIZA SOLO, SUAVE COMO MANTECA', i_radar: 'RADAR METEOROLOGICO', d_radar: 'AVISA ANTES EL TRANSITO, AUN CON RADAR INOP',
    i_god: 'MODO SULLY 20 S', d_god: 'INVENCIBLE LOS PRIMEROS 20 SEGUNDOS DE VUELO', i_insure: 'SEGURO AERONAUTICO', d_insure: 'EL PRIMER ERROR NO ABRE EXPEDIENTE',
    i_x2: 'HORAS DOBLES', d_x2: 'CADA OBSTACULO SUMA 20 HORAS', i_bribe: 'GESTORIA EXPRESS', d_bribe: 'BORRA UN EXPEDIENTE. SIN PREGUNTAS ;)', nofiles: 'SIN EXPEDIENTES',
    i_myplane: 'MIO EL AVION, PIBE', d_myplane: 'EL COMANDANTE VUELA EL PROXIMO TRAMO POR VOS', cmte: 'CMTE.', cmteLines: ["MIO EL AVION, PIBE. MIRA Y APRENDE.", "NO TOQUES NADA. NI MIRES LOS INSTRUMENTOS.", "15.000 HORAS DE VUELO. EL MANUAL LO ESCRIBI YO.", "EL PILOTO AUTOMATICO ME PIDE CONSEJOS A MI.", "CUANDO YO EMPECE, EL GPS ERA UN MAPA Y UNA BRUJULA.", "TORRE, NO HACE FALTA QUE REPITAS. YA SE.", "¿CHECKLIST? ME LA SE DE MEMORIA DESDE EL 98.", "LOS ANTEOJOS NO SON POR EL SOL. ES POR MI FUTURO.", "ESTO LO HAGO CON LOS OJOS CERRADOS. NO ME TIENTES.", "ANOTA, PIBE: ASI SE VUELA."], cm_v1: "V1, ROTATE. ¿VISTE? NI TRANSPIRE.", cm_storm: "¿TORMENTA? VOLE POR COSAS PEORES CON UN SOLO MOTOR.", cm_traffic: "TRAFICO A LAS DOCE. QUE ESQUIVE EL.", cm_land: "MANTECA. COMO SIEMPRE.", cm_app: "PISTA A LA VISTA. APLAUSOS, POR FAVOR.",
    learn: '¿SABIAS QUE?', more: 'LEER MAS >', hh_tag: 'HOT / HIGH', hh_elev: '{c} · {m} M DE ALTURA', hh_hot: '{c} · CALOR EXTREMO', hh_txt: 'EL AIRE FINO RESTA POTENCIA: CORRE MAS PARA DESPEGAR Y CUESTA GANAR ALTITUD.', hh_pop: 'HOT/HIGH: MENOS POTENCIA', L_v1: 'V1 ES LA VELOCIDAD DE DECISION: PASADA V1, EL DESPEGUE NO SE ABORTA SALVO FALLA GRAVISIMA.', L_sigmet: 'UN SIGMET AVISA FENOMENOS PELIGROSOS EN RUTA, COMO TORMENTAS SEVERAS. LOS PILOTOS LAS RODEAN.', L_tcas: 'EL TCAS DETECTA TRANSITO Y ORDENA SUBIR O BAJAR. SU ORDEN TIENE PRIORIDAD SOBRE EL CONTROL.', L_radar: 'SIN RADAR METEOROLOGICO, LA TRIPULACION DEPENDE DE LOS AVISOS DEL CONTROL Y DE SU VISTA.', L_night: 'DE NOCHE CASI NO HAY REFERENCIAS VISUALES: LAS LUCES DE PISTA Y EL ILS GUIAN LA APROXIMACION.', L_rain: 'CON PISTA MOJADA EL AVION NECESITA MAS DISTANCIA PARA FRENAR. POR ESO SE CALCULA ANTES.', L_etops: 'ETOPS FIJA CUANTO PUEDE ALEJARSE UN BIMOTOR DE UN AEROPUERTO ALTERNATIVO. ISLA DE PASCUA ES UN CASO EXTREMO.', L_toncontin: 'TONCONTIN, EN TEGUCIGALPA, TIENE UNA DE LAS APROXIMACIONES MAS DESAFIANTES DE AMERICA: CERROS Y PISTA CORTA.', L_rayo: 'LOS AVIONES RECIBEN RAYOS SEGUIDO Y ESTAN PREPARADOS: EL FUSELAJE FUNCIONA COMO UNA JAULA DE FARADAY.', L_overrun: 'UNA EXCURSION DE PISTA ES UNO DE LOS INCIDENTES MAS COMUNES. LAS ZONAS DE SEGURIDAD AL FINAL AYUDAN.', L_hard: 'FIRME ESTA BIEN; DURO, NO: UN ATERRIZAJE DURO OBLIGA A INSPECCIONAR EL TREN Y LA ESTRUCTURA ANTES DE VOLVER A VOLAR.', L_stall: 'SI SE ROTA ANTES DE TIEMPO, EL ALA NO GENERA SUSTENTACION SUFICIENTE: POR ESO SE ESPERA VR.', L_cfit: 'CFIT ES CHOCAR CONTRA EL TERRENO CON EL AVION BAJO CONTROL. EL EGPWS AVISA "TERRAIN, PULL UP".', L_ditch: 'EN 2009, SULLENBERGER AMERIZO UN A320 EN EL RIO HUDSON SIN VICTIMAS FATALES: EL "MILAGRO DEL HUDSON".', L_approach: 'UNA APROXIMACION ESTABILIZADA ES CLAVE: SI NO LO ESTA A CIERTA ALTURA, SE HACE MOTOR Y AL AIRE.',
    news: 'NOTICIAS', newsHome: 'LAS ULTIMAS NOTICIAS DE AVIACION, EN AVIACIONLINE.COM >', t1: 'VUELTA POR', t2: 'AMÉRICA', doc: 'Vuelta por América', vol: 'VOLUMEN', v_master: 'GENERAL', v_music: 'MUSICA', v_sfx: 'EFECTOS', done: 'LISTO', peek: '¿GESTORIA?', g_title: 'GESTORIA EXPRESS', g_line: 'TE BORRO UN EXPEDIENTE. SIN PREGUNTAS.', g_pay: 'PAGAR', g_no: 'NO, GRACIAS', g_bye: 'COMO QUIERAS... ', bribed: 'EXPEDIENTE ARCHIVADO', insured: 'EL SEGURO CUBRIO EL INCIDENTE', godt: 'MODO SULLY {n}', perleg: 'VALE HASTA COMPLETAR EL TRAMO',
    won: '¡RUTA COMPLETA!', god: 'MODO SULLY', music: 'SONIDO', godon: 'MODO SULLY ON', godoff: 'MODO SULLY OFF', ra_ok: 'RA OK +10'},
  en: {tag: 'FROM BUENOS AIRES TO EASTER ISLAND', start: 'TAP TO TAKE OFF', resume: 'TAP TO CONTINUE YOUR TRIP', controls: 'Hold to climb · Release to descend',
    next: 'Next destination: {c}', best: 'BEST {n} H', newtrip: 'Start over from Buenos Aires', hold: 'Hold to climb',
    pause: 'PAUSE', tapresume: 'Tap to resume', home: '< AVIACIONLINE.COM', quit: 'BACK TO MAIN MENU', quitAsk: 'BACK TO THE MAIN MENU?', quitSub: 'Abandoning the leg adds an incident file ({n}/3)', quitLast: 'This is your last incident file: your license is suspended and the trip starts over', yes: 'YES', no: 'NO', welcome: 'WELCOME TO', points: 'FLIGHT HOURS: {n}', record: 'NEW RECORD!',
    retry: 'TAP TO RETRY THE LEG', lives: 'INCIDENT FILES: {n}/3', gameover: 'LICENSE SUSPENDED', file: 'INCIDENT FILE #{n}', hrs: 'FLIGHT HOURS', tomenu: 'TAP TO RETURN TO MENU', lifeup: '-1 INCIDENT FILE',
    divert: 'DIVERTING TO {c}', goback: 'RETURNING TO {c}', emer_ok: 'EMERGENCY HANDLED +100', div_land: 'LANDED IN',
    d_hypoxia: 'HYPOXIA!', depress: 'DEPRESSURIZATION!', depress_sub: 'DESCEND BELOW 10,000 FT', ft10: '10,000 FT', n_depress: 'DEPRESSURIZATION!', b_depress: 'STAY BELOW 10,000 FT', o2: 'O2',
    L_hypoxia: 'ABOVE 10,000 FT THERE IS NOT ENOUGH OXYGEN: IN A DEPRESSURIZATION THE MASKS DROP AND THE AIRCRAFT MAKES AN EMERGENCY DESCENT.',
    d_bolt: 'LIGHTNING STRIKE!', d_coll: 'MID-AIR COLLISION!', d_ground: 'TERRAIN!', d_stall: 'STALL!', d_overrun: 'RUNWAY OVERRUN!', d_hard: 'HARD LANDING!',
    d_short: 'UNDERSHOOT!', d_long: 'LONG LANDING!', d_ditch: 'DITCHING!', nearmiss: 'NEAR MISS! +20', butter: 'BUTTER!',
    firm: 'FIRM LANDING, SAFE LANDING', accel: 'ACCELERATING... WAIT FOR V1', v1hold: 'V1: HOLD TO ROTATE', slow: 'TOO SLOW!',
    land: 'Land softly on the runway', maptitle: 'AVIACIONLINE ROUTE ACROSS THE AMERICAS', level: 'LEVEL {n}', wx: 'WEATHER: {w}',
    wxCavok: 'CAVOK', wxRain: 'LIGHT RAIN (-RA)', wxStorm: 'SEVERE THUNDERSTORM (+TSRA)', night: 'NIGHT',
    b_night: 'NIGHT MISSION: FOLLOW THE LIGHTNING', b_radar: 'RADAR INOP: NO TRAFFIC ALERTS', b_ra: 'FOLLOW THE TCAS COMMANDS',
    b_final: 'NO LIGHTS OVER THE PACIFIC', n_final: 'FINAL FLIGHT', climb: 'CLIMB, CLIMB', descend: 'DESCEND, DESCEND',
    shop: 'SHOP', shoptitle: 'AVIACIONLINE SHOP', back: 'BACK TO MAP', paid: 'FLIGHT PAY', bought: 'ACTIVE', nofunds: 'NO FUNDS',
    i_autoland: 'AUTOLAND', d_autoland: 'LANDS BY ITSELF, BUTTER SMOOTH', i_radar: 'WEATHER RADAR', d_radar: 'EARLIER TRAFFIC WARNINGS, EVEN WITH RADAR INOP',
    i_god: 'SULLY MODE 20 S', d_god: 'INVINCIBLE FOR THE FIRST 20 SECONDS AIRBORNE', i_insure: 'AVIATION INSURANCE', d_insure: 'YOUR FIRST MISTAKE OPENS NO FILE',
    i_x2: 'DOUBLE HOURS', d_x2: 'EACH OBSTACLE IS WORTH 20 HOURS', i_bribe: 'EXPRESS FIXER', d_bribe: 'MAKES ONE FILE DISAPPEAR. NO QUESTIONS ;)', nofiles: 'NO FILES',
    i_myplane: 'MY AIRCRAFT', d_myplane: 'THE CAPTAIN FLIES THE NEXT LEG FOR YOU', cmte: 'CAPT.', cmteLines: ["MY AIRCRAFT, KID. WATCH AND LEARN.", "DON'T TOUCH ANYTHING. DON'T EVEN LOOK.", "15,000 HOURS. I WROTE THE MANUAL.", "THE AUTOPILOT ASKS ME FOR ADVICE.", "WHEN I STARTED, GPS WAS A MAP AND A COMPASS.", "TOWER, NO NEED TO REPEAT. I KNOW.", "CHECKLIST? I KNOW IT BY HEART SINCE '98.", "THE SUNGLASSES AREN'T FOR THE SUN. THEY'RE FOR MY FUTURE.", "I DO THIS WITH MY EYES CLOSED. DON'T TEMPT ME.", "TAKE NOTES, KID: THAT'S HOW YOU FLY."], cm_v1: "V1, ROTATE. SEE? NOT EVEN SWEATING.", cm_storm: "STORM? I'VE FLOWN WORSE ON ONE ENGINE.", cm_traffic: "TRAFFIC, TWELVE O'CLOCK. HE CAN MOVE.", cm_land: "BUTTER. AS ALWAYS.", cm_app: "RUNWAY IN SIGHT. APPLAUSE, PLEASE.",
    learn: 'DID YOU KNOW?', more: 'READ MORE >', hh_tag: 'HOT / HIGH', hh_elev: '{c} · {m} M ELEVATION', hh_hot: '{c} · EXTREME HEAT', hh_txt: 'THIN AIR MEANS LESS THRUST: LONGER TAKEOFF ROLL AND IT IS HARD TO GAIN ALTITUDE.', hh_pop: 'HOT/HIGH: LESS THRUST', L_v1: 'V1 IS THE DECISION SPEED: PAST V1, THE TAKEOFF IS NOT REJECTED UNLESS THERE IS A CATASTROPHIC FAILURE.', L_sigmet: 'A SIGMET WARNS OF HAZARDOUS EN-ROUTE WEATHER, LIKE SEVERE STORMS. PILOTS GO AROUND THEM.', L_tcas: 'TCAS SPOTS TRAFFIC AND COMMANDS CLIMB OR DESCEND. ITS ADVISORY OVERRIDES ATC.', L_radar: 'WITHOUT WEATHER RADAR, THE CREW RELIES ON ATC REPORTS AND THEIR OWN EYES.', L_night: 'AT NIGHT THERE ARE FEW VISUAL CUES: RUNWAY LIGHTS AND THE ILS GUIDE THE APPROACH.', L_rain: 'ON A WET RUNWAY THE AIRCRAFT NEEDS MORE DISTANCE TO STOP. IT IS PLANNED IN ADVANCE.', L_etops: 'ETOPS SETS HOW FAR A TWIN-ENGINE JET MAY FLY FROM A DIVERSION AIRPORT. EASTER ISLAND IS AN EXTREME CASE.', L_toncontin: 'TONCONTIN, IN TEGUCIGALPA, HAS ONE OF THE MOST CHALLENGING APPROACHES IN THE AMERICAS: HILLS AND A SHORT RUNWAY.', L_rayo: 'AIRLINERS ARE STRUCK BY LIGHTNING OFTEN AND ARE BUILT FOR IT: THE FUSELAGE ACTS AS A FARADAY CAGE.', L_overrun: 'RUNWAY EXCURSIONS ARE AMONG THE MOST COMMON INCIDENTS. SAFETY AREAS AT THE END HELP.', L_hard: 'FIRM IS FINE; HARD IS NOT: A HARD LANDING MEANS INSPECTING THE GEAR AND STRUCTURE BEFORE FLYING AGAIN.', L_stall: 'ROTATE TOO EARLY AND THE WING CANNOT MAKE ENOUGH LIFT: THAT IS WHY YOU WAIT FOR VR.', L_cfit: 'CFIT IS FLYING A CONTROLLABLE AIRCRAFT INTO TERRAIN. EGPWS WARNS "TERRAIN, PULL UP".', L_ditch: 'IN 2009, SULLENBERGER DITCHED AN A320 ON THE HUDSON RIVER WITH NO FATALITIES: THE "MIRACLE ON THE HUDSON".', L_approach: 'A STABILIZED APPROACH IS KEY: IF NOT STABLE BY A SET HEIGHT, PILOTS GO AROUND.',
    news: 'NEWS', newsHome: 'THE LATEST AVIATION NEWS AT AVIACIONLINE.COM >', t1: 'AROUND THE', t2: 'AMERICAS', doc: 'Around the Americas', vol: 'VOLUME', v_master: 'MASTER', v_music: 'MUSIC', v_sfx: 'EFFECTS', done: 'DONE', peek: 'NEED A FIXER?', g_title: 'EXPRESS FIXER', g_line: 'I MAKE ONE FILE DISAPPEAR. NO QUESTIONS.', g_pay: 'PAY', g_no: 'NO, THANKS', g_bye: 'SUIT YOURSELF... ', bribed: 'FILE CLOSED', insured: 'INSURANCE COVERED IT', godt: 'SULLY MODE {n}', perleg: 'LASTS UNTIL THE LEG IS COMPLETE',
    won: 'ROUTE COMPLETE!', god: 'SULLY MODE', music: 'SOUND', godon: 'SULLY MODE ON', godoff: 'SULLY MODE OFF', ra_ok: 'RA OK +10'},
  pt: {tag: 'DE BUENOS AIRES À ILHA DE PÁSCOA', start: 'TOQUE PARA DECOLAR', resume: 'TOQUE PARA CONTINUAR A VIAGEM', controls: 'Segure para subir · Solte para descer',
    next: 'Próximo destino: {c}', best: 'RECORDE {n} H', newtrip: 'Recomeçar de Buenos Aires', hold: 'Segure para subir',
    pause: 'PAUSA', tapresume: 'Toque para continuar', home: '< AVIACIONLINE.COM', quit: 'VOLTAR AO MENU PRINCIPAL', quitAsk: 'VOLTAR AO MENU PRINCIPAL?', quitSub: 'Abandonar o trecho soma um processo ({n}/3)', quitLast: 'É o seu último processo: a licença é suspensa e a viagem recomeça', yes: 'SIM', no: 'NÃO', welcome: 'BEM-VINDO A', points: 'HORAS DE VOO: {n}', record: 'NOVO RECORDE!',
    retry: 'TOQUE PARA TENTAR DE NOVO', lives: 'PROCESSOS: {n}/3', gameover: 'LICENÇA SUSPENSA', file: 'PROCESSO N° {n}', hrs: 'HORAS DE VOO', tomenu: 'TOQUE PARA VOLTAR AO MENU', lifeup: '-1 PROCESSO',
    divert: 'DESVIO PARA {c}', goback: 'RETORNO A {c}', emer_ok: 'EMERGENCIA RESOLVIDA +100', div_land: 'POUSO EM',
    d_hypoxia: 'HIPÓXIA!', depress: 'DESPRESSURIZAÇÃO!', depress_sub: 'DESÇA ABAIXO DE 10.000 FT', ft10: '10.000 FT', n_depress: 'DESPRESSURIZAÇÃO!', b_depress: 'VOE ABAIXO DE 10.000 FT', o2: 'O2',
    L_hypoxia: 'ACIMA DE 10.000 PES FALTA OXIGENIO: NUMA DESPRESSURIZACAO AS MASCARAS CAEM E O AVIAO FAZ UMA DESCIDA DE EMERGENCIA.',
    d_bolt: 'RAIO!', d_coll: 'COLISÃO NO AR!', d_ground: 'NO CHÃO!', d_stall: 'SEM POTÊNCIA!', d_overrun: 'RUNWAY OVERRUN!', d_hard: 'POUSO DURO!',
    d_short: 'POUSO CURTO!', d_long: 'PASSOU DA PISTA!', d_ditch: 'NA ÁGUA!', nearmiss: 'QUASE! +20', butter: 'MANTEIGA!',
    firm: 'POUSO FIRME, POUSO SEGURO', accel: 'ACELERANDO... AGUARDE V1', v1hold: 'V1: SEGURE PARA DECOLAR', slow: 'SEM VELOCIDADE!',
    land: 'Pouse suave na pista', maptitle: 'ROTA AVIACIONLINE PELA AMÉRICA', level: 'NÍVEL {n}', wx: 'METEO: {w}',
    wxCavok: 'CAVOK', wxRain: 'CHUVA FRACA (-RA)', wxStorm: 'TEMPESTADE SEVERA (+TSRA)', night: 'NOITE',
    b_night: 'MISSÃO NOTURNA: GUIE-SE PELOS RAIOS', b_radar: 'RADAR INOP: SEM ALERTAS DE TRÁFEGO', b_ra: 'SIGA AS ORDENS DO TCAS',
    b_final: 'SEM LUZES SOBRE O PACÍFICO', n_final: 'ÚLTIMO VOO', climb: 'CLIMB, CLIMB', descend: 'DESCEND, DESCEND',
    shop: 'LOJA', shoptitle: 'LOJA AVIACIONLINE', back: 'VOLTAR AO MAPA', paid: 'PAGAMENTO DO VOO', bought: 'ATIVO', nofunds: 'SEM SALDO',
    i_autoland: 'AUTOLAND', d_autoland: 'POUSA SOZINHO, MACIO COMO MANTEIGA', i_radar: 'RADAR METEOROLOGICO', d_radar: 'AVISA ANTES O TRAFEGO, MESMO COM RADAR INOP',
    i_god: 'MODO SULLY 20 S', d_god: 'INVENCIVEL NOS PRIMEIROS 20 SEGUNDOS DE VOO', i_insure: 'SEGURO AERONAUTICO', d_insure: 'O PRIMEIRO ERRO NAO ABRE PROCESSO',
    i_x2: 'HORAS EM DOBRO', d_x2: 'CADA OBSTACULO VALE 20 HORAS', i_bribe: 'DESPACHANTE EXPRESSO', d_bribe: 'SOME COM UM PROCESSO. SEM PERGUNTAS ;)', nofiles: 'SEM PROCESSOS',
    i_myplane: 'MEU AVIAO, RAPAZ', d_myplane: 'O COMANDANTE VOA O PROXIMO TRECHO POR VOCE', cmte: 'CMTE.', cmteLines: ["MEU AVIAO, RAPAZ. OLHA E APRENDE.", "NAO TOQUE EM NADA. NEM OLHE OS INSTRUMENTOS.", "15.000 HORAS DE VOO. O MANUAL FUI EU QUE ESCREVI.", "O PILOTO AUTOMATICO ME PEDE CONSELHOS.", "QUANDO EU COMECEI, GPS ERA UM MAPA E UMA BUSSOLA.", "TORRE, NAO PRECISA REPETIR. EU SEI.", "CHECKLIST? SEI DE COR DESDE 98.", "OS OCULOS NAO SAO PELO SOL. SAO PELO MEU FUTURO.", "FACO ISSO DE OLHOS FECHADOS. NAO ME TENTE.", "ANOTA, RAPAZ: E ASSIM QUE SE VOA."], cm_v1: "V1, ROTATE. VIU? NEM SUEI.", cm_storm: "TEMPESTADE? JA VOEI EM PIOR COM UM MOTOR SO.", cm_traffic: "TRAFEGO AS DOZE. ELE QUE DESVIE.", cm_land: "MANTEIGA. COMO SEMPRE.", cm_app: "PISTA A VISTA. APLAUSOS, POR FAVOR.",
    learn: 'VOCE SABIA?', more: 'LEIA MAIS >', hh_tag: 'HOT / HIGH', hh_elev: '{c} · {m} M DE ALTITUDE', hh_hot: '{c} · CALOR EXTREMO', hh_txt: 'O AR RAREFEITO TIRA POTENCIA: CORRIDA MAIS LONGA E CUSTA GANHAR ALTITUDE.', hh_pop: 'HOT/HIGH: MENOS POTENCIA', L_v1: 'V1 E A VELOCIDADE DE DECISAO: PASSADA A V1, A DECOLAGEM NAO E ABORTADA SALVO FALHA GRAVISSIMA.', L_sigmet: 'UM SIGMET AVISA FENOMENOS PERIGOSOS EM ROTA, COMO TEMPESTADES SEVERAS. OS PILOTOS DESVIAM.', L_tcas: 'O TCAS DETECTA TRAFEGO E ORDENA SUBIR OU DESCER. SUA ORDEM TEM PRIORIDADE SOBRE O CONTROLE.', L_radar: 'SEM RADAR METEOROLOGICO, A TRIPULACAO DEPENDE DOS AVISOS DO CONTROLE E DA PROPRIA VISTA.', L_night: 'A NOITE QUASE NAO HA REFERENCIAS VISUAIS: AS LUZES DA PISTA E O ILS GUIAM A APROXIMACAO.', L_rain: 'COM PISTA MOLHADA O AVIAO PRECISA DE MAIS DISTANCIA PARA FREAR. POR ISSO SE CALCULA ANTES.', L_etops: 'O ETOPS DEFINE QUANTO UM BIMOTOR PODE SE AFASTAR DE UM AEROPORTO ALTERNATIVO. A ILHA DE PASCOA E UM CASO EXTREMO.', L_toncontin: 'TONCONTIN, EM TEGUCIGALPA, TEM UMA DAS APROXIMACOES MAIS DESAFIADORAS DAS AMERICAS: MORROS E PISTA CURTA.', L_rayo: 'AVIOES SAO ATINGIDOS POR RAIOS COM FREQUENCIA E ESTAO PREPARADOS: A FUSELAGEM FUNCIONA COMO UMA GAIOLA DE FARADAY.', L_overrun: 'A EXCURSAO DE PISTA E UM DOS INCIDENTES MAIS COMUNS. AS AREAS DE SEGURANCA NO FINAL AJUDAM.', L_hard: 'FIRME TUDO BEM; DURO, NAO: UM POUSO DURO EXIGE INSPECIONAR O TREM E A ESTRUTURA ANTES DE VOAR DE NOVO.', L_stall: 'SE ROTAR CEDO DEMAIS, A ASA NAO GERA SUSTENTACAO SUFICIENTE: POR ISSO SE ESPERA A VR.', L_cfit: 'CFIT E COLIDIR COM O TERRENO COM O AVIAO SOB CONTROLE. O EGPWS AVISA "TERRAIN, PULL UP".', L_ditch: 'EM 2009, SULLENBERGER POUSOU UM A320 NO RIO HUDSON SEM VITIMAS FATAIS: O "MILAGRE DO HUDSON".', L_approach: 'UMA APROXIMACAO ESTABILIZADA E CHAVE: SE NAO ESTIVER ESTAVEL A CERTA ALTURA, ARREMETE.',
    news: 'NOTICIAS', newsHome: 'AS ULTIMAS NOTICIAS DE AVIACAO, EM AVIACIONLINE.COM >', t1: 'VOLTA PELA', t2: 'AMÉRICA', doc: 'Volta pela América', vol: 'VOLUME', v_master: 'GERAL', v_music: 'MUSICA', v_sfx: 'EFEITOS', done: 'PRONTO', peek: 'DESPACHANTE?', g_title: 'DESPACHANTE EXPRESSO', g_line: 'SUMO COM UM PROCESSO. SEM PERGUNTAS.', g_pay: 'PAGAR', g_no: 'NAO, OBRIGADO', g_bye: 'COMO QUISER... ', bribed: 'PROCESSO ARQUIVADO', insured: 'O SEGURO COBRIU O INCIDENTE', godt: 'MODO SULLY {n}', perleg: 'VALE ATE COMPLETAR O TRECHO',
    won: 'ROTA COMPLETA!', god: 'MODO SULLY', music: 'SOM', godon: 'MODO SULLY ON', godoff: 'MODO SULLY OFF', ra_ok: 'RA OK +10'},
};
const LANGS = ['es', 'en', 'pt'];
let LANG = (() => { try { const l = localStorage.getItem(LANGKEY); if (LANGS.includes(l)) return l; } catch (e) {}
  const n = (navigator.language || 'es').toLowerCase(); return n.startsWith('pt') ? 'pt' : n.startsWith('en') ? 'en' : 'es'; })();
// la fuente arcade desalinea las mayúsculas acentuadas: se muestran sin tilde (se conserva la Ñ)
const plain = str => String(str).toUpperCase().replace(/Ñ/g, '\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0001/g, 'Ñ');
const T = (k, v = {}) => (STR[LANG][k] || STR.es[k] || k).replace(/\{(\w+)\}/g, (_, x) => v[x]);

// ---------- ambientes ----------
const SKIES = [
  {sky: ['#2f66d6', '#4f88e8', '#86b6f4', '#c4e2fc', '#eaf6ff'], amb: [0.84, 0.86, 0.92], sun: {x: 0.8, y: 0.16, col: '#fff2d8', int: 0.6, size: 16}, win: 0},
  {sky: ['#1e2260', '#5a3a8e', '#c45a80', '#f49068', '#ffd080'], amb: [0.6, 0.44, 0.56], sun: {x: 0.68, y: 0.7, col: '#ff9a50', int: 1.5, size: 28}, win: 0.75},
  {sky: ['#02040f', '#06102c', '#0e1a46', '#1a2a5c', '#2c3e78'], amb: [0.2, 0.24, 0.42], sun: {x: 0.8, y: 0.16, col: '#9ab0ff', int: 0.45, size: 12, moon: true}, win: 1, stars: true},
  {sky: ['#30347a', '#6a5aa8', '#d890a8', '#fcc4a0', '#fff2c8'], amb: [0.74, 0.64, 0.72], sun: {x: 0.22, y: 0.7, col: '#ffc080', int: 1.1, size: 22}, win: 0.25},
  {sky: ['#000000', '#010208', '#02040c', '#030612', '#050916'], amb: [0.025, 0.03, 0.05], sun: {x: 0.8, y: 0.16, col: '#000000', int: 0, size: 0.01, none: true}, win: 1},
  // lluvia: cielo gris plomo, luz difusa
  {sky: ['#4a5260', '#5e6674', '#747c8a', '#8a92a0', '#a2aab6'], amb: [0.6, 0.62, 0.68], sun: {x: 0.5, y: 0.1, col: '#9aa4b4', int: 0.25, size: 0.01, none: true}, win: 0.35},
  // tormenta: gris oscuro, casi sin luz
  {sky: ['#1c2028', '#262b35', '#323844', '#404754', '#4e5562'], amb: [0.36, 0.38, 0.44], sun: {x: 0.5, y: 0.1, col: '#6a7484', int: 0.15, size: 0.01, none: true}, win: 0.8},
];
const ENV_NIGHT = 2, ENV_BLACK = 4, ENV_RAIN = 5, ENV_STORM = 6;

// ---------- ciudades e itinerario de 50 tramos ----------
const CITIES = [
  {name: 'Buenos Aires', code: 'BUE', side: 'b', lon: -58.38, lat: -34.60, env: 0, mark: 'obelisco'},
  {name: 'Montevideo', code: 'MVD', side: 'r', lon: -56.16, lat: -34.90, env: 0, mark: 'salvo'},
  {name: {es: 'Brasilia', en: 'Brasília', pt: 'Brasília'}, code: 'BSB', side: 'r', lon: -47.88, lat: -15.79, env: 1, mark: 'congreso'},
  {name: {es: 'Asunción', en: 'Asunción', pt: 'Assunção'}, code: 'ASU', side: 'r', lon: -57.58, lat: -25.26, env: 3, mark: 'lopez'},
  {name: 'Santiago', code: 'SCL', side: 'l', lon: -70.67, lat: -33.45, env: 3, mark: 'costanera'},
  {name: 'La Paz', code: 'LPB', side: 'r', lon: -68.15, lat: -16.50, env: 0, mark: 'illimani'},
  {name: 'Lima', code: 'LIM', side: 'l', lon: -77.04, lat: -12.05, env: 1, mark: 'catedral'},
  {name: 'Quito', code: 'UIO', side: 'l', lon: -78.47, lat: -0.18, env: 0, mark: 'basilica'},
  {name: 'Bogotá', code: 'BOG', side: 'r', lon: -74.07, lat: 4.71, env: 3, mark: 'colpatria'},
  {name: 'Caracas', code: 'CCS', side: 'r', lon: -66.90, lat: 10.48, env: 0, mark: 'parquecentral'},
  {name: {es: 'Panamá', en: 'Panama City', pt: 'Cidade do Panamá'}, code: 'PTY', side: 'l', lon: -79.52, lat: 8.98, env: 1, mark: 'puente'},
  {name: {es: 'Ciudad de México', en: 'Mexico City', pt: 'Cidade do México'}, code: 'MEX', side: 'l', lon: -99.13, lat: 19.43, env: 3, mark: 'angel'},
  {name: {es: 'La Habana', en: 'Havana', pt: 'Havana'}, code: 'HAV', side: 'r', lon: -82.38, lat: 23.13, env: 1, mark: 'capitolio'},
  {name: {es: 'Isla de Pascua', en: 'Easter Island', pt: 'Ilha de Páscoa'}, code: 'IPC', side: 'r', lon: -109.43, lat: -27.15, env: 2, mark: 'moai'},
  // Centro y Norteamérica (índices 14 en adelante)
  {name: 'Miami', code: 'MIA', side: 'r', lon: -80.19, lat: 25.76, env: 0, mark: 'miami'},
  {name: 'Washington', code: 'WAS', side: 'r', lon: -77.04, lat: 38.90, env: 1, mark: 'washington'},
  {name: {es: 'Nueva York', en: 'New York', pt: 'Nova York'}, code: 'NYC', side: 'r', lon: -74.01, lat: 40.71, env: 3, mark: 'libertad'},
  {name: 'Ottawa', code: 'YOW', side: 'r', lon: -75.70, lat: 45.42, env: 0, mark: 'ottawa'},
  {name: 'Toronto', code: 'YYZ', side: 'l', lon: -79.38, lat: 43.65, env: 1, mark: 'cntower'},
  {name: 'Chicago', code: 'ORD', side: 'l', lon: -87.63, lat: 41.88, env: 3, mark: 'chicago'},
  {name: 'Seattle', code: 'SEA', side: 'r', lon: -122.33, lat: 47.61, env: 0, mark: 'spaceneedle'},
  {name: 'San Francisco', code: 'SFO', side: 'r', lon: -122.42, lat: 37.77, env: 1, mark: 'goldengate'},
  {name: {es: 'Los Ángeles', en: 'Los Angeles', pt: 'Los Angeles'}, code: 'LAX', side: 'r', lon: -118.24, lat: 34.05, env: 3, mark: 'lax'},
  {name: 'Dallas', code: 'DFW', side: 'r', lon: -96.80, lat: 32.78, env: 0, mark: 'dallas'},
  {name: 'Monterrey', code: 'MTY', side: 'l', lon: -100.32, lat: 25.69, env: 1, mark: 'silla'},
  {name: 'Cancún', code: 'CUN', side: 'r', lon: -86.85, lat: 21.16, env: 0, mark: 'piramide'},
  {name: {es: 'Guatemala', en: 'Guatemala City', pt: 'Cidade da Guatemala'}, code: 'GUA', side: 'l', lon: -90.51, lat: 14.63, env: 3, mark: 'guatemala'},
  {name: 'San Salvador', code: 'SAL', side: 'l', lon: -89.22, lat: 13.69, env: 0, mark: 'salvador'},
  {name: 'Tegucigalpa', code: 'TGU', side: 'r', lon: -87.19, lat: 14.07, env: 1, mark: 'picacho'},
  {name: 'Managua', code: 'MGA', side: 'l', lon: -86.24, lat: 12.11, env: 3, mark: 'arboles'},
  {name: 'San José', code: 'SJO', side: 'l', lon: -84.08, lat: 9.93, env: 0, mark: 'teatro'},
  {name: 'Kingston', code: 'KIN', side: 'r', lon: -76.79, lat: 17.97, env: 1, mark: 'kingston'},
  {name: 'Santo Domingo', code: 'SDQ', side: 'r', lon: -69.93, lat: 18.49, env: 3, mark: 'faro'},
  {name: 'San Juan', code: 'SJU', side: 'r', lon: -66.11, lat: 18.47, env: 0, mark: 'morro'},
  {name: 'Nassau', code: 'NAS', side: 'r', lon: -77.35, lat: 25.05, env: 1, mark: 'nassau'},
];
const CI = Object.fromEntries(CITIES.map((c, i) => [c.code, i]));
// aeropuertos "hot & high": elevación (m) y rendimiento de motores disponible (1 = normal)
const HOTHIGH = {
  LPB: {elev: 4061, perf: 0.6}, UIO: {elev: 2400, perf: 0.68}, BOG: {elev: 2548, perf: 0.7}, MEX: {elev: 2230, perf: 0.72},
  GUA: {elev: 1509, perf: 0.82}, ASU: {hot: 1, perf: 0.86}, PTY: {hot: 1, perf: 0.86}, MGA: {hot: 1, perf: 0.86}, DFW: {hot: 1, perf: 0.86}, CUN: {hot: 1, perf: 0.86},
};
// notas de Aviacionline para aprender más: completar con la URL de cada nota cuando esté publicada
// (también se pueden pasar desde la página con window.VPA_NOTAS = {hothigh: 'https://...'})
const NOTAS = {
  hothigh: 'https://www.aviacionline.com/espanol/fabricantes-mro/estados-unidos/el-mayor-avion-bimotor-del-mundo-llego-a-sudamerica_a6ae9dd0cbcf08930c4112800',
  v1: 'https://www.aviacionline.com/documento-dejar-la-mano-en-un-comando-causo-un-despegue-abortado-y-el-incendio-de-un-boeing-777-en-gatwick',
  sigmet: 'https://www.aviacionline.com/desde-el-cockpit-el-vuelo-en-areas-de-tormentas',
  tcas: 'https://www.aviacionline.com/espanol/accidentes-e-incidentes/tcas-ii-el-sistema-que-salvo-un-vuelo-de-united-en-california_a69c99a1feaf19cfd27fbda35',
  radar: 'https://www.aviacionline.com/espanol/accidentes-e-incidentes/-le-di-ganancia-al-maximo-y-no-veo-nada-el-boeing-777-de-singapore-airlines-que-volaba-a-ciegas-ante-la-tormenta_a6a0db4430a3ce39269852938',
  night: 'https://www.aviacionline.com/densa-niebla-sobre-buenos-aires-genero-cancelaciones-y-desvios-en-aeroparque-y-ezeiza',
  rain: 'https://www.aviacionline.com/espanol/accidentes-e-incidentes/la-ntsb-presiona-a-la-faa-para-que-modifique-la-normativa-sobre-aterrizajes-bajo-lluvia-intensa_a6a15fbed03d1047930e92b6a',
  etops: '',   // la nota "ETOPS, o el culpable del fin de los cuatrimotores" solo existe con dirección vieja: cargar la nueva cuando esté
  toncontin: 'https://www.aviacionline.com/copa-airlines-trasladara-sus-vuelos-de-toncontin-a-palmerola',
  rayo: 'https://www.aviacionline.com/un-video-capto-el-momento-en-que-un-rayo-golea-un-avion-en-el-aeropuerto-de-guarulhos',
  overrun: 'https://www.aviacionline.com/espanol/accidentes-e-incidentes/-parecia-seca---el-error-de-percepcion-que-llevo-a-un-boeing-737-al-pasto_a695855587a89b44e0044ad24',
  hard: 'https://www.aviacionline.com/suma-de-errores-asi-fue-la-peligrosa-maniobra-que-termino-en-tailstrike-de-un-a321neo-en-praga',
  stall: 'https://www.aviacionline.com/espanol/accidentes-e-incidentes/informe-final-un-boeing-737-max-8-casi-no-despega-porque-la-tripulacion-no-actualizo-el-fms_a6a4fc13c2d57206f26c0547a',
  cfit: 'https://www.aviacionline.com/espanol/accidentes-e-incidentes/600-metros-de-error--la-confusion-con-los-altimetros-que-mato-a-48-personas-en-rusia_a6995daa11e7e6768e89ce51c',
  ditch: 'https://www.aviacionline.com/a-14-anos-del-milagro-en-el-hudson-us-airways-1549-el-accidente-que-no-fue',
  hypoxia: 'https://www.aviacionline.com/desde-el-cockpit-despresurizacion-colocarse-las-mascaras',
  approach: 'https://www.aviacionline.com/espanol/accidentes-e-incidentes/punto-sordo-en-marsella--un--go-around---un-ultraliviano-fantasma-y-el-silencio-de-radio-que-casi-provoca-una-tragedia_a6924820b9bea001b62b6156d',
};
// versiones en inglés, cuando existen (si no, se usa la nota en español)
const NOTAS_EN = {
  stall: 'https://www.aviacionline.com/english/accidents-and-incidents/final-report-boeing-737-max-8-nearly-failed-to-take-off-after-crew-failed-to-update-fms_a6a4fcc2e2d57206f26c1cd5e',
  hothigh: 'https://www.aviacionline.com/airbus-a330-900-completes-hot-high-tests-in-mexico-and-bolivia',
  rayo: 'https://www.aviacionline.com/british-airways-airbus-a350-struck-by-lightning-at-sao-paulo-airport',
  overrun: 'https://www.aviacionline.com/english/manufacturers-mro/easa-certifies-embraer-s-roaas-runway-overrun-prevention-system-for-e-jet-e2-family_a6a5a2031a61ae4381d1b94ff',
  hard: 'https://www.aviacionline.com/hard-landing-by-united-airlines-boeing-767-ntsb-points-to-pilot-error',
  ditch: 'https://www.aviacionline.com/miracle-on-the-hudson-a320-finds-new-home-at-sullenberger-aviation-museum',
};
// carteles con frases (a la vera del camino). Las frases de una misma lista salen en el mismo tramo, una detrás de otra.
const CARTELES = {
  es: [
    ['También conocidos como "Aviación Online".', 'A esta altura, decinos como quieras.'],
    ['¿Se dice avioneta o avión de pequeño porte?', 'Es mejor la segunda, pero tampoco es para andar peleándose.'],
    ['Tal vez sea un buen espacio para tu marca.', 'Evidencia: vos, de movida, estás leyendo.', 'Contactanos.'],
    ['El medio de noticias de aviación en español más leído del mundo.', 'Y el primero que te arma un jueguito.', 'Tenelo en cuenta.'],
    ['Este cartel no figura en la carta de aproximación.', 'Tampoco en los NOTAM.', 'Mirá para adelante.'],
    ['Si llegás a leer esto, estás volando muy bajo.', 'Subí.'],
    ['Los pasajeros aplauden cuando aterrizás.', 'Nosotros, cuando publicamos.'],
    ['Spotter: sacale una foto a este cartel.', 'Y mandánosla.'],
    ['Noticias de aviación sin turbulencia.', 'Bueno, casi.']
  ],
  en: [
    ['Maybe this is a good spot for your brand.', "Proof: you're already reading it.", 'Contact us.'],
    ['The most-read Spanish-language aviation news site in the world.', 'And the first one to make you a little game.', 'Keep that in mind.'],
    ['Is it "Aviacionline" or "Aviation Online"?', 'At this point, call us whatever you like.'],
    ['Plane or aeroplane?', "Aircraft. Let's not fight about it."],
    ['Yes, we write in Spanish.', 'Aviation is the universal language.'],
    ['This sign is not on the approach chart.', 'Not in the NOTAMs either.', 'Eyes forward.'],
    ["If you can read this, you're flying too low.", 'Climb.'],
    ['Passengers clap when you land.', 'We clap when we publish.'],
    ['Spotters: take a picture of this sign.', 'Then send it to us.'],
    ['Aviation news with no turbulence.', 'Well, almost.']
  ],
  pt: [
    ['Talvez seja um bom espaço para a sua marca.', 'Prova: você já está lendo.', 'Fale com a gente.'],
    ['O site de notícias de aviação em espanhol mais lido do mundo.', 'E o primeiro que fez um joguinho pra você.', 'Pensa nisso.'],
    ['Também conhecidos como "Aviação Online".', 'A esta altura, chama a gente como quiser.'],
    ['Teco-teco ou avião de pequeno porte?', 'Os dois servem. Não vamos brigar por isso.'],
    ['Sim, escrevemos em espanhol.', 'Aviação é a língua universal.'],
    ['Esta placa não aparece na carta de aproximação.', 'Nem no NOTAM.', 'Olhe para frente.'],
    ['Se você consegue ler isto, está voando baixo demais.', 'Suba.'],
    ['Os passageiros aplaudem no pouso.', 'Nós, quando publicamos.'],
    ['Spotter: tire uma foto desta placa.', 'E manda pra gente.'],
    ['Notícias de aviação sem turbulência.', 'Bom, quase.']
  ]
};
const CARTEL_KEY = 'aviacionline_vpa_carteles';
const notaUrl = k => (window.VPA_NOTAS && window.VPA_NOTAS[k]) || (LANG === 'en' && NOTAS_EN[k]) || NOTAS[k] || '';
// tema para aprender en el mapa antes de cada tramo
const learnTopic = (cfg, fromCode, toCode) => {
  if (HOTHIGH[fromCode]) return 'hothigh';
  if (cfg.special === 'pacific') return 'etops';
  if (cfg.special === 'ra') return 'tcas';
  if (cfg.special === 'radar') return 'radar';
  if (toCode === 'TGU') return 'toncontin';
  if (cfg.n === 1) return 'v1';
  if (cfg.time === 'night' || cfg.time === 'black') return 'night';
  if (cfg.weather === 'rain' || cfg.weather === 'stormrain') return 'rain';
  if (cfg.weather === 'storm') return 'sigmet';
  return null;
};
const HOME_URL = 'https://www.aviacionline.com/';
// atajos de prueba por la dirección (#nivel-N, #despresurizacion, #gestoria): solo fuera de aviacionline.com (vistas previas y local)
const DEV_HASH = (() => { try { return !/(^|\.)aviacionline\.com$/.test(location.hostname); } catch (e) { return false; } })();
const DEATH_TOPIC = {d_hypoxia: 'hypoxia', d_bolt: 'rayo', d_coll: 'tcas', d_overrun: 'overrun', d_hard: 'hard', d_stall: 'stall', d_ground: 'cfit', d_ditch: 'ditch', d_short: 'approach', d_long: 'overrun'};
const cname = c => typeof c.name === 'string' ? c.name : c.name[LANG];
// ida por las 13 capitales sudamericanas, vuelta de 25 tramos por Centro y Norteamérica (de La Habana a La Habana),
// regreso, otra ida y vuelta, y cierre: Buenos Aires → Santiago → Isla de Pascua
const FWD = [...Array(13).keys()], REV = FWD.slice().reverse();
const NORTE = ['MIA', 'WAS', 'NYC', 'YOW', 'YYZ', 'ORD', 'SEA', 'SFO', 'LAX', 'DFW', 'MTY', 'MEX', 'CUN', 'GUA', 'SAL', 'TGU', 'MGA', 'SJO', 'PTY', 'KIN', 'SDQ', 'SJU', 'NAS', 'MIA', 'HAV'].map(c => CI[c]);
const ITIN = [...FWD, ...NORTE, ...REV.slice(1), ...FWD.slice(1), ...REV.slice(1), 4, 13];
const LEGS = ITIN.length - 1;   // 75
const CITY = i => CITIES[ITIN[i]];

// ---------- diseño de niveles ----------
function levelCfg(n){
  const c = {n, weather: 'storm', time: 'auto', special: null};
  if (n === 10){ c.weather = 'cavok'; c.special = 'radar'; }
  else if (n === 20){ c.weather = 'rain'; }
  else if (n === 25){ c.weather = 'cavok'; c.special = 'ra'; }
  else if (n === 30){ c.weather = 'cavok'; c.time = 'night'; }
  else if (n === 40){ c.weather = 'stormrain'; c.time = 'night'; }
  else if (n === 45){ c.weather = 'cavok'; c.special = 'radar'; }
  else if (n === 50){ c.weather = 'cavok'; c.special = 'ra'; }
  else if (n === 60){ c.weather = 'stormrain'; }
  else if (n === 70){ c.weather = 'stormrain'; c.time = 'night'; }
  else if (n === LEGS){ c.weather = 'storm'; c.time = 'black'; c.special = 'pacific'; }
  else if (n % 5 === 0){ c.time = 'black'; c.special = 'nightmission'; }
  else {
    const m = n % 4;
    c.weather = m === 3 ? 'rain' : (m === 0 && n > 2) ? 'cavok' : 'storm';
    if (c.weather === 'storm' && n >= 31 && n % 2 === 1) c.weather = 'stormrain';
  }
  return c;
}
const levelName = c => c.special === 'radar' ? 'RADAR INOP!' : c.special === 'ra' ? 'RESOLUTION ADVISORY' : c.special === 'pacific' ? T('n_final') : '';
const wxLabel = c => T('wx', {w: T(c.weather === 'cavok' ? 'wxCavok' : c.weather === 'rain' ? 'wxRain' : 'wxStorm')}) + (c.time === 'auto' ? '' : ' · ' + T('night'));
const briefing = c => c.special === 'radar' ? T('b_radar') : c.special === 'ra' ? T('b_ra') : c.special === 'pacific' ? T('b_final') : c.special === 'nightmission' ? T('b_night') : '';

const SOFT_VS = 42, HARD_VS = 72;   // velocidad vertical en la toma: manteca ≤ 42 < toma dura ≤ 72 < accidente
const STORM_SIZES = []; for (let i = 0; i < 10; i++) STORM_SIZES.push([36 + (i * 7) % 30, 22 + (i * 5) % 13]);
const HIT = [[13, 0.6], [9, -1.2], [0, -1.5], [-8, -1.2], [-12, -4.5], [-12, 0.5], [-4, 2.6], [6, 2.6], [-2.5, 4.8], [1.5, 4.2]];
const FONT = '"Arcade", "Courier New", monospace';
const GOLD = ['#fff45a', '#ff4a10', 'rgba(255,90,20,0.9)'], WHITE = ['#ffffff', '#7ec4ff', 'rgba(60,120,255,0.7)'], RED = ['#ffe84a', '#ff1414', 'rgba(170,0,0,0.75)'];
const GREEN = ['#e8ffd8', '#2ad05a', 'rgba(0,110,40,0.7)'], ORANGE = ['#ffffff', '#ffb01a', 'rgba(200,90,0,0.6)'], STEEL = ['#e8eeff', '#8aa4ff', 'rgba(40,60,160,0.6)'];
const CASHKEY = 'aviacionline_vpa_caja';
const money = n => 'US$ ' + Math.round(n).toLocaleString(LANG === 'en' ? 'en-US' : 'es-AR');
// pago por tramo: base + nivel + bonus por aterrizaje
const legPay = (n, bonus) => 350 + n * 12 + (bonus >= 100 ? 200 : bonus >= 30 ? 60 : 0);
const SHOP = [
  {id: 'radar', price: 400}, {id: 'x2', price: 600}, {id: 'autoland', price: 800},
  {id: 'insure', price: 1000}, {id: 'god', price: 1500}, {id: 'myplane', price: 2500},
];
const BRIBE = {id: 'bribe', price: 3000};
const newTrip = () => ({leg: 0, score: 0, files: 0, mark: 0, buys: {}});   // files: expedientes abiertos por la autoridad aeronáutica

// ---------- banda de sonido (se activa con el primer toque, como exige iOS) ----------
// ---------- medición en GA4 ----------
// usa el gtag del sitio (o el de la página que contiene al juego); si no hay, prueba con dataLayer (Tag Manager)
const track = (name, params = {}) => {
  const p = Object.assign({game_name: 'vuelta_por_america', game_lang: LANG}, params);
  try {
    if (typeof window.gtag === 'function') return window.gtag('event', name, p);
    if (window.parent !== window && typeof window.parent.gtag === 'function') return window.parent.gtag('event', name, p);
    if (Array.isArray(window.dataLayer)) window.dataLayer.push(Object.assign({event: name}, p));
  } catch (e) {}
};
// carga gtag.js solo si el juego se publica en una página sin GA4 y se indica el ID en <meta name="vpa-ga4" content="G-XXXX">
(() => {
  try {
    const m = document.querySelector('meta[name="vpa-ga4"]'), id = m && m.content;
    if (!id || typeof window.gtag === 'function' || !/^G-/.test(id)) return;
    window.dataLayer = window.dataLayer || []; window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', id);
    const sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + id; document.head.appendChild(sc);
  } catch (e) {}
})();

// ---------- titulares de Aviacionline para mostrar en el mapa ----------
// orden: lista que inyecte la página (window.VPA_TITULARES), feed indicado en <meta name="vpa-noticias">,
// o la portada del propio sitio (mismo dominio) leyendo los enlaces a notas.
const NEWS = (() => {
  const HOME = 'https://www.aviacionline.com/';
  let items = [], loading = false, loadedLang = null;
  const ok = t => t && t.length >= 25 && t.length <= 160;
  const fromHtml = (html, base, lang) => {
    const doc = new DOMParser().parseFromString(html, 'text/html'), seen = new Set(), out = [];
    const want = lang === 'en' ? /\/english\// : /\/espanol\//;
    for (const a of doc.querySelectorAll('a[href]')){
      let href; try { href = new URL(a.getAttribute('href'), base).href; } catch (e) { continue; }
      if (!/_a[0-9a-f]{16,}\/?$/.test(href) || !want.test(href) || seen.has(href)) continue;
      const t = (a.getAttribute('title') || a.textContent || '').replace(/\s+/g, ' ').trim();
      if (!ok(t)) continue;
      seen.add(href); out.push({t, url: href});
      if (out.length >= 10) break;
    }
    return out;
  };
  const fromFeed = (txt, base) => {
    try { const j = JSON.parse(txt); const arr = Array.isArray(j) ? j : j.items || j.posts || []; return arr.map(x => ({t: (x.title && x.title.rendered) || x.title || x.t, url: x.link || x.url})).filter(x => ok(x.t) && x.url).slice(0, 10); } catch (e) {}
    const doc = new DOMParser().parseFromString(txt, 'text/xml');
    return [...doc.querySelectorAll('item, entry')].map(it => ({t: (it.querySelector('title') || {}).textContent, url: ((it.querySelector('link') || {}).textContent || (it.querySelector('link') || {getAttribute: () => ''}).getAttribute('href') || '').trim()}))
      .filter(x => ok(x.t) && x.url).slice(0, 10);
  };
  const get = (url, ms = 5000) => Promise.race([fetch(url, {credentials: 'same-origin'}).then(r => { if (!r.ok) throw 0; return r.text(); }), new Promise((_, no) => setTimeout(() => no(0), ms))]);
  return {
    get items(){ return items; },
    home(lang){ return HOME + (lang === 'en' ? 'english' : ''); },
    load(lang){
      if (loading || loadedLang === lang) return; loading = true;
      const key = 'vpa_titulares_' + lang;
      try { const c = JSON.parse(sessionStorage.getItem(key) || 'null'); if (c && Date.now() - c.at < 15 * 60e3 && c.items.length){ items = c.items; loadedLang = lang; loading = false; return; } } catch (e) {}
      const done = list => { loading = false; loadedLang = lang; if (list && list.length){ items = list; try { sessionStorage.setItem(key, JSON.stringify({at: Date.now(), items})); } catch (e) {} } };
      if (Array.isArray(window.VPA_TITULARES) && window.VPA_TITULARES.length) return done(window.VPA_TITULARES.filter(x => x.t && x.url));
      const meta = document.querySelector('meta[name="vpa-noticias"]');
      const page = lang === 'en' ? '/english' : '/';
      // 1) feed indicado en la página; 2) /api/titulares del propio Worker/Pages (lee la portada del lado del servidor);
      // 3) portada del mismo dominio; 4) portada de aviacionline.com (solo funciona si el navegador lo permite)
      (meta && meta.content ? get(meta.content).then(txt => fromFeed(txt, meta.content)) : Promise.reject(0))
        .catch(() => location.protocol.startsWith('http') ? get('/api/titulares?lang=' + lang).then(txt => { const l = fromFeed(txt, location.href); if (!l.length) throw 0; return l; }) : Promise.reject(0))
        .catch(() => get(page).then(html => fromHtml(html, location.href, lang)))
        .catch(() => get(HOME + page.slice(1)).then(html => fromHtml(html, HOME, lang)))
        .then(done, () => done(null));
    },
  };
})();

// volúmenes (0 a 10): general, música y efectos
const VOL = (() => {
  const K = 'aviacionline_vpa_volumen';
  let v = {master: 8, music: 6, sfx: 8};
  try { const s = JSON.parse(localStorage.getItem(K) || 'null'); if (s) v = Object.assign(v, s); else if (localStorage.getItem('aviacionline_sigmet_musica') === 'off') v.master = 0; } catch (e) {}
  return {
    get(k){ return v[k]; },
    set(k, n){ v[k] = Math.max(0, Math.min(10, Math.round(n))); try { localStorage.setItem(K, JSON.stringify(v)); } catch (e) {} MUSIC.sync(); SFX.sync(); },
    music: () => (v.master / 10) * (v.music / 10),
    sfx: () => (v.master / 10) * (v.sfx / 10),
  };
})();
const MUSIC = (() => {
  let on = true, lastMaster = 8;
  // temas que se van alternando; cada sesión arranca por el siguiente
  const TRACKS = ['musica.mp4', 'musica2.mp4', 'musica3.mp4'], TANGO = 'tango.mp4';
  let ti = 0; try { ti = (+localStorage.getItem('aviacionline_vpa_tema') || 0) % TRACKS.length; localStorage.setItem('aviacionline_vpa_tema', String(ti + 1)); } catch (e) {}
  // la música va más baja que los efectos: el control MUSICA en 10 equivale a este nivel
  const TRIM = 0.45;
  // en iPhone/iPad el volumen de un <audio> es de solo lectura: solo ahí la música pasa por una ganancia de Web Audio
  // (el mismo contexto de los efectos) para que respondan los controles; en el resto se usa el volumen del <audio>
  const VOL_FIXED = (() => { try { const t = new Audio(); t.volume = 0.5; return Math.abs(t.volume - 0.5) > 0.01; } catch (e) { return false; } })();
  let mg = VOL_FIXED ? null : false;
  // un <audio> por tema y nunca se le cambia la fuente: en iPhone, cambiarle la fuente a un <audio>
  // conectado a Web Audio lo deja mudo (así se perdía el tango de "mío el avión" y el cambio de tema)
  const els = {};
  const hook = e => { try { if (mg && !e._vpa){ e._vpa = mg.context.createMediaElementSource(e); e._vpa.connect(mg); e.volume = 1; } } catch (x) {} };
  const el = src => {
    if (!els[src]){ const e = new Audio(); e.preload = src === TRACKS[ti] ? 'auto' : 'metadata'; e.loop = false; e.src = src; e.addEventListener('ended', () => ended(src)); els[src] = e; hook(e); }
    return els[src];
  };
  const route = () => {
    if (mg) return true; if (mg === false) return false;
    const c = SFX.ctx; if (!c) return false;
    try { mg = c.createGain(); mg.gain.value = 0; mg.connect(c.destination); Object.values(els).forEach(hook); }
    catch (e) { mg = false; }
    return !!mg;
  };
  let special = null;   // tema especial (el tango del comandante) que reemplaza a la lista mientras dura
  const now = () => el(special || TRACKS[ti]);
  const quiet = keep => Object.values(els).forEach(e => { if (e !== keep && !e.paused) e.pause(); });
  let unlocked = false, target = 0.5, cur = 0.5;
  const play = () => {
    const e = now(); quiet(e);
    if (!on || document.hidden || VOL.music() <= 0) return;
    if (mg) SFX.resume(); const p = e.play(); if (p && p.catch) p.catch(() => {});
  };
  const ended = src => {
    if (src !== (special || TRACKS[ti])) return;
    if (!special){ ti = (ti + 1) % TRACKS.length; }
    try { now().currentTime = 0; } catch (e) {}
    play();
  };
  // el primer gesto habilita el audio: en iPhone se arma la ruta, se habilitan todos los temas (en silencio)
  // para poder cambiarlos después sin otro toque, y recién ahí suena el actual
  const unlock = () => {
    unlocked = true;
    if (mg !== false){
      SFX.ensure(); route();
      // se reintenta en cada toque hasta que cada tema quede habilitado (en iPhone el primer evento puede no contar)
      if (mg) [...TRACKS, TANGO].forEach(src => { const e = el(src); if (e._ok || e._priming || e === now()) return; e._priming = true; e.muted = true;
        const back = ok => () => { e._priming = false; if (ok) e._ok = true; if (e !== now()) e.pause(); e.muted = false; };
        const p = e.play(); if (p && p.then) p.then(back(true), back(false)); else back(true)(); });
    }
    play();
  };
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => window.addEventListener(ev, unlock, {passive: true}));
  document.addEventListener('visibilitychange', () => { if (document.hidden) quiet(null); else if (unlocked){ SFX.resume(); play(); } });
  el(TRACKS[ti]);
  return {
    get on(){ return VOL.get('master') > 0; }, get el(){ return now(); },
    // la tecla M silencia o restaura el volumen general
    toggle(){ if (VOL.get('master') > 0){ lastMaster = VOL.get('master'); VOL.set('master', 0); } else VOL.set('master', lastMaster || 8); },
    sync(){ if (VOL.music() <= 0) quiet(null); else if (unlocked && now().paused) play(); },
    level(v){ target = v; },
    // pone un tema especial (o vuelve a la lista con null)
    special(src){
      if (src === special) return;
      special = src;
      if (!src) ti = (ti + 1) % TRACKS.length;
      try { now().currentTime = 0; } catch (e) {}
      if (unlocked) play(); else quiet(now());
    },
    tick(dt){
      cur = clamp(cur + clamp(target - cur, -dt * 0.6, dt * 0.6), 0, 1);
      // el tango del comandante ("mío el avión") va 3 dB más arriba que el resto de la música
      const v = clamp(cur * 2 * VOL.music() * TRIM * (special ? 1.413 : 1), 0, 1);
      if (route()) mg.gain.setTargetAtTime(v, mg.context.currentTime, 0.04); else now().volume = v;
    },
  };
})();

// ---------- avisos de voz del TCAS (Web Audio: se pueden disparar en cualquier momento tras el primer toque) ----------
const SFX = (() => {
  let ctx = null, out = null, eng = null; const bufs = {}, last = {};
  const data = window.SIGMET_SFX || {};
  const unlock = () => {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!ctx){
      ctx = new AC(); out = ctx.createGain(); out.gain.value = VOL.sfx() * 1.25; out.connect(ctx.destination);
      for (const [k, uri] of Object.entries(data)){
        try { const bin = atob(uri.split(',')[1]), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
          ctx.decodeAudioData(u.buffer, b => { bufs[k] = b; }, () => {}); } catch (e) {}
      }
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    if (!unlock.pre){ unlock.pre = true; setTimeout(() => { for (const k of Object.keys(SYN)) synth(k); }, 50); }
  };
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => window.addEventListener(ev, unlock, {passive: true}));
  // ---------- efectos arcade sintetizados en el propio juego (sin archivos) ----------
  const SYN = (() => {
    const TAU = Math.PI * 2;
    let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
    const sq = ph => ((ph % 1) + 1) % 1 < 0.5 ? 1 : -1, tri = ph => { const f = ((ph % 1) + 1) % 1; return f < 0.5 ? f * 4 - 1 : 3 - f * 4; };
    const saw = ph => (((ph % 1) + 1) % 1) * 2 - 1;
    // genera la muestra con un callback por instante; lp: filtro pasabajos opcional variable
    const gen = (sr, dur, f) => { const n = Math.floor(sr * dur), d = new Float32Array(n), st = {}; for (let i = 0; i < n; i++) d[i] = f(i / sr, st, i); return d; };
    const lpA = (sr, fc) => 1 - Math.exp(-TAU * fc / sr);
    const notes = (sr, list, wave, vol, gap = 0) => { let t0 = 0; const segs = list.map(([fq, d]) => { const s0 = t0; t0 += d + gap; return [fq, s0, d]; });
      return gen(sr, t0 + 0.05, (t, st) => { let v = 0; for (const [fq, s0, d] of segs){ const u = t - s0; if (u >= 0 && u < d){ st[s0] = (st[s0] || 0) + fq / sr; v += wave(st[s0]) * Math.min(1, u * 200) * Math.min(1, (d - u) * 60); } } return v * vol; }); };
    // reduce a 6 bits y retiene cada muestra 3 veces: el sonido queda "de consola" sin perder el carácter del motor
    const crush = (sr, d) => { let pk = 0; for (const v of d) pk = Math.max(pk, Math.abs(v)); const g = pk ? 1 / pk : 1, q = 32;
      const src = d.slice(); for (let i = 0; i < d.length; i++){ const h = i - (i % 3); d[i] = Math.round(src[h] * g * q) / q; } return d; };
    return {
      point: sr => gen(sr, 0.12, (t, st) => { st.p = (st.p || 0) + (t < 0.045 ? 988 : 1319) / sr; return sq(st.p) * 0.16 * Math.exp(-t * 14); }),
      tap: sr => gen(sr, 0.05, (t, st) => { st.p = (st.p || 0) + 1500 / sr; return sq(st.p) * 0.13 * Math.exp(-t * 60); }),
      buy: sr => notes(sr, [[1319, 0.06], [1760, 0.16]], sq, 0.17),
      life: sr => notes(sr, [[523, 0.07], [659, 0.07], [784, 0.07], [1047, 0.22]], sq, 0.16),
      deny: sr => notes(sr, [[150, 0.08], [110, 0.14]], saw, 0.3, 0.04),
      v1: sr => notes(sr, [[880, 0.12], [1175, 0.25]], tri, 0.35),
      arrive: sr => notes(sr, [[784, 0.09], [1047, 0.09], [1319, 0.09], [1568, 0.14], [1319, 0.08], [1568, 0.4]], sq, 0.15),
      gameover: sr => notes(sr, [[392, 0.18], [349, 0.18], [330, 0.18], [262, 0.6]], tri, 0.4, 0.02),
      casi: sr => gen(sr, 0.35, (t, st) => { const fc = 500 + 3500 * Math.min(1, t / 0.25); const a = lpA(sr, fc); st.y = (st.y || 0) + a * (rnd() - (st.y || 0)); st.p = (st.p || 0) + 1568 / sr;
        return st.y * 0.9 * Math.sin(Math.PI * Math.min(1, t / 0.35)) + (t > 0.12 ? sq(st.p) * 0.08 * Math.exp(-(t - 0.12) * 12) : 0); }),
      whoosh: sr => gen(sr, 0.55, (t, st) => { const k = t / 0.55, fc = 300 + 1800 * Math.sin(Math.PI * k); st.y = (st.y || 0) + lpA(sr, fc) * (rnd() - (st.y || 0)); return st.y * 1.1 * Math.sin(Math.PI * k) ** 2; }),
      peek: sr => gen(sr, 0.5, (t, st) => { const x = rnd(); st.y = (st.y || 0) + lpA(sr, 2500) * (x - (st.y || 0)); const env = Math.min(1, t / 0.04) * (t < 0.3 ? 1 : Math.exp(-(t - 0.3) * 18)); return (x - st.y) * 0.22 * env; }),
      // motor turbofán: silbido del fan que sube, rugido de aire filtrado y retumbo grave, pasado a "8 bits"
      start: sr => crush(sr, gen(sr, 2.8, (t, st) => {
        // puesta en marcha más larga y grave: el fan acelera despacio
        const k = Math.min(1, t / 2.3), ks = k * k * (3 - 2 * k), f = 150 + 1250 * ks;
        st.p = (st.p || 0) + f / sr; st.q = (st.q || 0) + (38 + 14 * ks) / sr;
        const x = rnd(); st.y = (st.y || 0) + lpA(sr, 120 + 1000 * ks) * (x - (st.y || 0)); st.z = (st.z || 0) + lpA(sr, 60) * (x - (st.z || 0));
        const whine = (Math.sin(TAU * st.p) * 0.6 + Math.sin(TAU * st.p * 2.03) * 0.2) * (0.12 + 0.3 * ks);
        const roar = (st.y - st.z) * (0.5 + 1.5 * ks), rumble = Math.sin(TAU * st.q) * 0.3 * (0.3 + 0.7 * ks);
        return (whine * 0.32 + roar + rumble) * Math.min(1, t * 3) * (t > 2.5 ? Math.max(0, 1 - (t - 2.5) * 3.3) : 1);
      })),
      // motor en crucero: lazo continuo de 4 s (fan, aire y retumbo), con los extremos fundidos para que no se note el corte
      engine: sr => { const L = 4, X = 0.5, d = gen(sr, L + X, (t, st) => {
          st.p = (st.p || 0) + 1450 / sr; st.q = (st.q || 0) + 50 / sr;
          const x = rnd(); st.y = (st.y || 0) + lpA(sr, 900) * (x - (st.y || 0)); st.z = (st.z || 0) + lpA(sr, 80) * (x - (st.z || 0));
          return (st.y - st.z) * 1.2 + st.z * 1.6 + Math.sin(TAU * st.p) * 0.04 + Math.sin(TAU * st.q) * 0.16 * (1 + 0.15 * Math.sin(t * 2.1));
        }), n = Math.floor(sr * L), m = Math.floor(sr * X), out = d.slice(0, n);
        for (let i = 0; i < m; i++){ const w = i / m; out[i] = out[i] * w + d[n + i] * (1 - w); }
        return crush(sr, out); },
      despegue: sr => crush(sr, gen(sr, 2.4, (t, st) => {
        // empuje de despegue: rugido ancho, zumbido "buzzsaw" de las puntas del fan y silbido agudo
        st.p = (st.p || 0) + (118 - 8 * t) / sr; st.w = (st.w || 0) + 2650 / sr;
        const x = rnd(); st.y = (st.y || 0) + lpA(sr, 2200) * (x - (st.y || 0)); st.z = (st.z || 0) + lpA(sr, 160) * (x - (st.z || 0)); st.r = (st.r || 0) + lpA(sr, 70) * (x - (st.r || 0));
        const buzz = saw(st.p) * 0.22 + saw(st.p * 2) * 0.1 + saw(st.p * 3.01) * 0.06;
        const env = Math.min(1, t / 0.35) * (t > 1.5 ? Math.exp(-(t - 1.5) * 2.4) : 1);
        return ((st.y - st.z) * 1.4 + st.r * 2.2 + buzz + Math.sin(TAU * st.w) * 0.05) * env;
      })),
      stall: sr => gen(sr, 0.7, (t, st) => { st.p = (st.p || 0) + (110 - 60 * t) / sr; const gate = Math.sin(t * TAU * 11) > -0.2 && ((t * 11) | 0) % 3 !== 2 ? 1 : 0.1;
        st.y = (st.y || 0) + lpA(sr, 700) * ((saw(st.p) * 0.7 + rnd() * 0.3) - (st.y || 0)); return st.y * 0.55 * gate * Math.exp(-t * 2); }),
      touchdown: sr => gen(sr, 0.35, (t, st) => { let v = 0; for (const t0 of [0, 0.09]){ const u = t - t0; if (u >= 0){ const x = rnd(); st['y' + t0] = (st['y' + t0] || 0) + lpA(sr, 3000) * (x - (st['y' + t0] || 0)); v += (x - st['y' + t0]) * 0.5 * Math.exp(-u * 45); } }
        return v + Math.sin(TAU * 70 * t) * 0.35 * Math.exp(-t * 14); }),
      crash: sr => gen(sr, 1.4, (t, st) => { st.y = (st.y || 0) + lpA(sr, 200 + 2800 * Math.exp(-t * 3)) * (rnd() - (st.y || 0)); st.p = (st.p || 0) + (60 * Math.exp(-t * 1.5)) / sr;
        return st.y * 1.2 * Math.exp(-t * 2.4) + Math.sin(TAU * st.p) * 0.5 * Math.exp(-t * 5); }),
      // rayo que golpea al avión: descarga con chisporroteo, chasquido fuerte y el trueno encima
      bolt: sr => gen(sr, 2.2, (t, st) => { const x = rnd(); st.y = (st.y || 0) + lpA(sr, 600) * (x - (st.y || 0)); st.z = (st.z || 0) + lpA(sr, 80) * (x - (st.z || 0)); st.h = (st.h || 0) + lpA(sr, 5000) * (x - (st.h || 0));
        if (Math.random() < (t < 0.4 ? 0.01 : 0)) st.k = 1; st.k = (st.k || 0) * 0.94;
        const crack = t < 0.12 ? (st.h - st.y) * 1.3 * (1 - t / 0.12) : 0, sizzle = (st.h - st.y) * 0.35 * Math.exp(-t * 5) + st.k * (x > 0 ? 0.8 : -0.8) * Math.exp(-t * 4);
        st.p = (st.p || 0) + (65 + 180 * Math.exp(-t * 9)) / sr;
        return crack + sizzle + ((st.y - st.z) * 2.2 + st.z * 1.5) * Math.min(1, t * 10) * Math.exp(-t * 1.5) * (0.7 + 0.3 * Math.sin(t * 19)) + Math.sin(TAU * st.p) * 0.4 * Math.exp(-t * 6); }),
      // truenos: el retumbo vive en la banda media (80-600 Hz) para que se oiga también en el parlante del celular;
      // "thunder" es el lejano (solo retumbo) y "thunderNear" el cercano (chasquido seco y después el retumbo)
      thunder: sr => gen(sr, 3.2, (t, st) => {
        const x = rnd(); st.b = (st.b || 0) + lpA(sr, 600) * (x - (st.b || 0)); st.c = (st.c || 0) + lpA(sr, 80) * (x - (st.c || 0));
        if (!st.n || t > st.n){ st.n = t + 0.15 + Math.random() * 0.35; st.g = 0.35 + Math.random() * 0.65; }
        st.e = (st.e ?? 0.4) + (st.g - (st.e ?? 0.4)) * 0.0006;
        return ((st.b - st.c) * 2.4 * st.e + st.c * 1.6) * Math.min(1, t * 2.2) * Math.exp(-t * 1.05);
      }),
      thunderNear: sr => gen(sr, 3.4, (t, st) => {
        const x = rnd(); st.a = (st.a || 0) + lpA(sr, 3200) * (x - (st.a || 0)); st.b = (st.b || 0) + lpA(sr, 700) * (x - (st.b || 0)); st.c = (st.c || 0) + lpA(sr, 80) * (x - (st.c || 0));
        if (!st.n || t > st.n){ st.n = t + 0.08 + Math.random() * 0.22; st.g = 0.4 + Math.random() * 0.6; }
        st.e = (st.e ?? 0.8) + (st.g - (st.e ?? 0.8)) * 0.0008;
        const crack = t < 0.3 ? (st.a - st.b) * 2.4 * Math.exp(-t * 16) * (0.6 + 0.4 * Math.sin(t * 190)) : 0;
        return crack + ((st.b - st.c) * 2.2 * st.e + st.c * 1.8) * Math.min(1, t * 9) * Math.exp(-t * 1.25);
      }),
      cabin: sr => gen(sr, 0.6, (t, st) => { st.p = (st.p || 0) + 740 / sr; const on = ((t / 0.1) | 0) % 2 === 0 ? 1 : 0; return sq(st.p) * 0.22 * on * Math.min(1, (0.6 - t) * 20); }),
      // rayo en una nube: chisporroteo eléctrico (chasquidos sueltos) con un siseo que se apaga y un golpe seco al final
      zap: sr => gen(sr, 0.32, (t, st) => { const x = rnd(); st.h = (st.h || 0) + lpA(sr, 5000) * (x - (st.h || 0)); st.l = (st.l || 0) + lpA(sr, 900) * (x - (st.l || 0));
        if (Math.random() < (t < 0.12 ? 0.012 : 0.003)) st.k = 1; st.k = (st.k || 0) * 0.93;
        const sizzle = (st.h - st.l) * 0.5 * Math.exp(-t * 11), click = st.k * (x > 0 ? 1 : -1) * 0.9 * Math.exp(-t * 6);
        st.p = (st.p || 0) + (420 - 900 * t) / sr; return sizzle + click + Math.sin(TAU * st.p) * 0.25 * Math.exp(-t * 28); }),
      stamp: sr => gen(sr, 0.3, (t, st) => { st.y = (st.y || 0) + lpA(sr, 1200) * (rnd() - (st.y || 0)); st.p = (st.p || 0) + (95 - 140 * t) / sr; return Math.sin(TAU * st.p) * 0.7 * Math.exp(-t * 16) + st.y * 0.8 * Math.exp(-t * 40); }),
      scribble: sr => gen(sr, 0.09, (t, st) => { const x = rnd(); st.y = (st.y || 0) + lpA(sr, 2500) * (x - (st.y || 0)); return (x - st.y) * 0.16 * (0.5 + 0.5 * Math.sin(t * TAU * 55)) * Math.sin(Math.PI * t / 0.09); }),
    };
  })();
  // avisos de voz del TCAS: 8 dB más arriba que el resto de los efectos (los archivos tienen margen: picos en -12 dB)
  const VOICE = {traffic: 2.512, climb: 2.512, descend: 2.512, clear: 2.512};
  const GAP = {traffic: 1.3, climb: 1.3, descend: 1.3, clear: 1.3, point: 0.05, scribble: 0.08, zap: 0.35, thunder: 2.2, thunderNear: 2.5, whoosh: 0.25};
  // nivel de cada efecto (pico), para que ninguno tape a los demás
  const LEVEL = {engine: 0.6, start: 0.6, tap: 0.3, point: 0.3, scribble: 0.25, zap: 0.35, thunder: 0.6, thunderNear: 0.85, whoosh: 0.45, buy: 0.4, life: 0.4, deny: 0.4, arrive: 0.45, gameover: 0.5, crash: 0.8, bolt: 0.75, stamp: 0.7, peek: 0.45};
  const synth = k => { if (bufs[k] || !SYN[k]) return; const d = SYN[k](ctx.sampleRate); let pk = 0; for (const x of d) pk = Math.max(pk, Math.abs(x)); const g = pk ? (LEVEL[k] ?? 0.55) / pk : 1; for (let i = 0; i < d.length; i++) d[i] *= g; const b = ctx.createBuffer(1, d.length, ctx.sampleRate); b.getChannelData(0).set(d); bufs[k] = b; };
  // caja registradora sintetizada: dos golpes del cajón y la campanita
  const makeCaja = () => {
    const sr = ctx.sampleRate, n = Math.floor(sr * 1.4), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
    for (let i = 0; i < n; i++){
      const t = i / sr; let v = 0;
      for (const t0 of [0, 0.07]){ const u = t - t0; if (u >= 0 && u < 0.05) v += rnd() * Math.exp(-u * 90) * 0.55 + Math.sin(u * 2 * Math.PI * 180) * Math.exp(-u * 60) * 0.3; }
      const u = t - 0.16;
      if (u >= 0){ const e = Math.exp(-u * 3.2); v += (Math.sin(u * 2 * Math.PI * 2093) * 0.35 + Math.sin(u * 2 * Math.PI * 2637) * 0.25 + Math.sin(u * 2 * Math.PI * 5420) * 0.12 * Math.exp(-u * 8) + Math.sin(u * 2 * Math.PI * 4186) * 0.1) * e; }
      d[i] = Math.max(-1, Math.min(1, v * 0.8));
    }
    return b;
  };
  return {
    caja(vol = 0.9){
      if (!ctx || VOL.sfx() <= 0) return;
      if (!bufs.caja) bufs.caja = makeCaja();
      const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = bufs.caja; g.gain.value = vol;
      src.connect(g); g.connect(out); src.start();
    },
    sync(){ if (out) out.gain.setTargetAtTime(VOL.sfx() * 1.25, ctx.currentTime, 0.02); },
    get ctx(){ return ctx; }, ensure(){ unlock(); },
    resume(){ if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); },
    // ruido de motor continuo durante el vuelo (nivel 0 = apagado)
    engine(level){
      if (!ctx) return;
      if (!eng){
        synth('engine'); if (!bufs.engine) return;
        const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = bufs.engine; src.loop = true; g.gain.value = 0;
        src.connect(g); g.connect(out); src.start(); eng = {src, g};
      }
      eng.g.gain.setTargetAtTime(level, ctx.currentTime, level > 0 ? 0.6 : 0.25);
    },
    // pitido corto para probar el volumen de efectos
    beep(){
      if (!ctx || VOL.sfx() <= 0) return;
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = 'square'; o.frequency.setValueAtTime(880, t); o.frequency.setValueAtTime(1320, t + 0.06);
      g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.17);
    },
    get loaded(){ return Object.keys(bufs); },
    data(k){ if (ctx && !bufs[k]) synth(k); return bufs[k] ? Array.from(bufs[k].getChannelData(0)) : null; },
    play(k, vol = 1, rate = 1){
      if (!ctx || VOL.sfx() <= 0) return;
      if (!bufs[k]) synth(k);
      if (!bufs[k]) return;
      const now = ctx.currentTime; if (last[k] && now - last[k] < (GAP[k] ?? 0.1)) return; last[k] = now;
      const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = bufs[k]; g.gain.value = vol * (VOICE[k] || 1); src.playbackRate.value = rate;
      src.connect(g); g.connect(out); src.start();
    },
  };
})();

class Sigmet extends Phaser.Scene {
  constructor(){ super('sigmet'); }
  preload(){ for (const [k, im] of Object.entries(LOGOS)) if (im && !this.textures.exists(k)) this.textures.addImage(k, im); }

  // ---------- armado ----------
  create(){
    const GW = this.scale.width, GH = this.scale.height;
    const U = this.U = Math.min(6.5, Math.max(Math.min(GW, GH) / 180, GW / 480, GH / 480));
    const W = this.W = GW / U, H = this.H = GH / U, gy = this.gy = H - GROUND;
    this.uiS = Math.min(GW, GH) / 360;
    const cam = this.cameras.main;
    cam.setOrigin(0, 0).setZoom(U).setScroll(0, 0).setBackgroundColor('#0b1026');
    this.uiCam = this.cameras.add(0, 0, GW, GH);
    this.world = this.add.layer(); this.ui = this.add.layer();
    cam.ignore(this.ui); this.uiCam.ignore(this.world);
    this.buildTextures();
    this.lights.enable();
    const L = this.world, img = (k, x, y, d) => { const o = this.add.image(x, y, k).setDepth(d); L.add(o); return o; };
    this.img = img;

    this.skies = SKIES.map((s, i) => {
      const sky = img('sky' + i, 0, 0, 0).setOrigin(0).setDisplaySize(W, H);
      const sx = s.sun.x * W, sy = s.sun.y * gy * 0.92;
      const glow = img('glow', sx, sy, 1).setBlendMode(Phaser.BlendModes.ADD).setTint(Phaser.Display.Color.HexStringToColor(s.sun.col).color).setDisplaySize(s.sun.size * 9, s.sun.size * 9);
      const disc = s.sun.moon ? img('moon', sx, sy, 1).setDisplaySize(s.sun.size * 1.4, s.sun.size * 1.4)
                              : img('glow', sx, sy, 1).setDisplaySize(s.sun.size * 2.2, s.sun.size * 2.2).setBlendMode(Phaser.BlendModes.ADD);
      const set = s.sun.none ? [sky] : [sky, glow, disc];
      if (s.sun.none){ glow.setVisible(false); disc.setVisible(false); }
      set.forEach(o => o.setAlpha(i === 0 ? 1 : 0));
      return set;
    });
    this.far = [];
    for (let i = 0; i < Math.ceil(W / 80) + 2; i++){
      const k = i % 4, o = img('cu' + k, rand(0, W + 120), rand(10, gy * 0.6), 2).setLighting(true).setAlpha(0.95);
      o.setDisplaySize(this.cuSize[k][0], this.cuSize[k][1]); o.sp = rand(0.08, 0.22); this.far.push(o);
    }
    const strip = (k, depth, h, f, lit, extra) => {
      const arr = [];
      for (let i = 0; i < Math.ceil(W / PW) + 1; i++){
        const o = img(k, i * PW, gy, depth).setOrigin(0, 1).setDisplaySize(PW, h);
        if (lit) o.setLighting(true); if (extra) extra(o); arr.push(o);
      }
      return {arr, f};
    };
    this.strips = [
      strip('mtn', 3, this.hMtn, 0.08, true),
      strip('city', 4, this.hCity, 0.2, true),
      strip('win', 5, this.hCity, 0.2, false, o => o.setBlendMode(Phaser.BlendModes.ADD).setAlpha(0)),
      strip('hills', 6, this.hHills, 0.45, true),
    ];
    const gnd = []; for (let i = 0; i < Math.ceil(W / PW) + 1; i++) gnd.push(img('ground', i * PW, gy, 7).setOrigin(0, 0).setDisplaySize(PW, GROUND + 1).setLighting(true));
    this.strips.push({arr: gnd, f: 1});
    this.winStrip = this.strips[2]; this.groundStrip = this.strips[4];

    this.markFrom = img('lm_obelisco', -999, gy + 1, 5.5).setOrigin(0.5, 1).setLighting(true);
    this.markTo = img('lm_salvo', -999, gy + 1, 5.5).setOrigin(0.5, 1).setLighting(true);
    // carteles de Aviacionline (en tierra) o barcos con cartel (sobre el Pacífico)
    // van por delante de las nubes (profundidad 10) para que una nube baja nunca los tape
    const BOARD_D = 10.5;
    this.boards = []; this.boardsN = []; this.boardsG = []; this.ships = []; this.shipLights = [];
    for (let i = 0; i < 3; i++){
      this.ships.push(img('ship', -999, gy + 6, 6.45).setOrigin(0.5, 1).setDisplaySize(...this.shipSize).setLighting(true).setVisible(false));
      this.shipLights.push(img('glow', -999, 0, 6.53).setBlendMode(Phaser.BlendModes.ADD).setTint(0x40ff70).setDisplaySize(4, 4).setVisible(false));
      this.boards.push(img('billboard', -999, gy + 1.5, BOARD_D).setOrigin(0.5, 1).setDisplaySize(...this.bbSize).setLighting(true));
      this.boardsN.push(img('billboardLit', -999, gy + 1.5, BOARD_D + 0.01).setOrigin(0.5, 1).setDisplaySize(...this.bbSize).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0));
      this.boardsG.push(img('glow', -999, 0, BOARD_D + 0.02).setBlendMode(Phaser.BlendModes.ADD).setTint(0xfff0c8).setAlpha(0));
    }
    // cartel con frase (uno por vez; ancho variable)
    this.tbImg = img('billboard', -9999, gy + 1.5, BOARD_D).setOrigin(0.5, 1).setLighting(true);
    this.tbLit = img('billboard', -9999, gy + 1.5, BOARD_D + 0.01).setOrigin(0.5, 1).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    this.tbGlow = img('glow', -9999, 0, BOARD_D + 0.02).setBlendMode(Phaser.BlendModes.ADD).setTint(0xfff0c8).setAlpha(0);
    this.tbPlan = null;
    this.airports = [0, 1].map(() => ({
      b: img('airport', -999, gy + 0.5, 6.6).setOrigin(0, 1).setDisplaySize(...this.apSize).setLighting(true),
      l: img('airportL', -999, gy + 0.5, 6.7).setOrigin(0, 1).setDisplaySize(...this.apSize).setBlendMode(Phaser.BlendModes.ADD),
    }));
    this.rwG = this.add.graphics().setDepth(7.5); L.add(this.rwG);
    this.rwGlow = this.add.graphics().setDepth(7.6).setBlendMode(Phaser.BlendModes.ADD); L.add(this.rwGlow);
    this.beamHit = img('glow', 0, 0, 15.6).setBlendMode(Phaser.BlendModes.ADD).setTint(0xfff4dc).setAlpha(0);
    this.beam = img('glow', 0, 0, 15.5).setBlendMode(Phaser.BlendModes.ADD).setOrigin(0.06, 0.5).setDisplaySize(70, 16).setTint(0xfff2d0).setAlpha(0);
    this.shadow = img('glow', 0, gy + 2, 8).setTint(0x000018).setAlpha(0.3);
    this.bolts = this.add.graphics().setDepth(12).setBlendMode(Phaser.BlendModes.ADD); L.add(this.bolts);
    this.warnG = this.add.graphics().setDepth(18); L.add(this.warnG);
    this.gearG = this.add.graphics().setDepth(15.9); L.add(this.gearG);
    this.player = img('plane', 0, 0, 16).setDisplaySize(30, 12.5).setOrigin(0.485, 0.535).setLighting(true);
    this.strobe = img('glow', 0, 0, 17).setBlendMode(Phaser.BlendModes.ADD).setDisplaySize(10, 10).setAlpha(0);
    this.navLight = img('glow', 0, 0, 17).setBlendMode(Phaser.BlendModes.ADD).setDisplaySize(3, 3).setTint(0xff3030);

    this.trail = this.add.particles(0, 0, 'puff', {lifespan: 700, frequency: 14, speedX: {onEmit: () => -this.speed}, speedY: {min: -2, max: 2},
      scale: {start: 0.045, end: 0.1}, alpha: {start: 0.5, end: 0}, emitting: false}).setDepth(15); L.add(this.trail);
    this.fire = this.add.particles(0, 0, 'puff', {lifespan: {min: 350, max: 1100}, speed: {min: 20, max: 130}, scale: {start: 0.16, end: 0}, gravityY: 70,
      tint: [0xffffff, 0xfff3a0, 0xffc040, 0xff7a2a, 0xe8401a], blendMode: 'ADD', emitting: false}).setDepth(17); L.add(this.fire);
    this.smoke = this.add.particles(0, 0, 'puff', {lifespan: {min: 900, max: 1900}, speed: {min: 5, max: 40}, scale: {start: 0.1, end: 0.4}, gravityY: -12,
      tint: 0x3a3a46, alpha: {start: 0.7, end: 0}, emitting: false}).setDepth(16); L.add(this.smoke);
    // lluvia: gotas que caen en diagonal según la velocidad del avión
    const rainAng = () => Phaser.Math.RadToDeg(Math.atan2(this.speed * 0.7 + 50, 270));
    this.rain = this.add.particles(0, 0, 'drop', {x: {min: -30, max: W + 220}, y: {min: -30, max: -6}, speedY: {min: 240, max: 300},
      speedX: {onEmit: () => -(this.speed * 0.7 + 50)}, rotate: {onEmit: () => rainAng()}, lifespan: Math.ceil((H + 40) / 240 * 1000),
      scaleX: 0.2, scaleY: {min: 0.1, max: 0.16}, alpha: {min: 0.25, max: 0.5}, tint: 0xc8d6ee, frequency: 12, quantity: 1, emitting: false}).setDepth(19); L.add(this.rain);
    this.rainVeil = this.add.rectangle(0, 0, W, H, 0x8a94a4).setOrigin(0).setDepth(18.5).setAlpha(0); L.add(this.rainVeil);

    const s0 = SKIES[0];
    this.sunLight = this.lights.addLight(s0.sun.x * W, s0.sun.y * gy, Math.max(W, H) * 2.2, 0xffffff, s0.sun.int, Math.max(W, H) * 0.5);
    this.boltLights = []; for (let i = 0; i < 6; i++) this.boltLights.push(Object.assign(this.lights.addLight(0, 0, 60, 0xc8d4ff, 0, 18), {life: 0, ref: null}));
    this.planeLights = []; for (let i = 0; i < 3; i++) this.planeLights.push(this.lights.addLight(-100, 0, 50, 0xfff0c8, 0, 10));
    this.noseLight = this.lights.addLight(-100, 0, 75, 0xfff0d0, 0, 10);
    this.selfLight = this.lights.addLight(-100, 0, 36, 0xc8d4ff, 0, 16);
    this.dark = 0; this.phase = 'air'; this.rwA = {s: -9999, len: 0}; this.rwB = {s: -9999, len: 0};
    this.flashRect = this.add.rectangle(0, 0, W, H, 0xe8eeff).setOrigin(0).setDepth(30).setAlpha(0).setBlendMode(Phaser.BlendModes.ADD); L.add(this.flashRect);

    this.best = 0; try { this.best = +localStorage.getItem(KEY) || 0; } catch (e) {}
    this.trip = newTrip();
    try { const s = JSON.parse(localStorage.getItem(SAVE) || 'null'); if (s && s.leg >= 0 && s.leg < LEGS && s.files < MAX_LIVES) this.trip = Object.assign(newTrip(), s); } catch (e) {}
    try { this.cash = +localStorage.getItem(CASHKEY) || 0; } catch (e) { this.cash = 0; }
    this.cfg = levelCfg(this.trip.leg + 1);

    this.buildUI();
    this.buildMap();
    this.P = {x: Math.round(W * 0.24), y: gy * 0.5, vy: 0, ang: 0, alive: true};
    this.columns = []; this.warns = []; this.planes = []; this.pops = [];
    this.goTitle();
    const h = (location.hash || '').toLowerCase();
    if (h.includes('dios') || h.includes('god') || h.includes('sully')) this.toggleGod(true);
    const m = h.match(/nivel-?(\d+)|level-?(\d+)/);
    if (m && DEV_HASH){ const n = clamp(+(m[1] || m[2]), 1, LEGS); this.trip.leg = n - 1; this.setMarks(this.trip.leg); }

    this.input.on('pointerdown', p => this.press(p));
    this.input.on('pointerup', () => this.release());
    this.input.on('pointerupoutside', () => this.release());
    const kb = this.input.keyboard;
    ['SPACE', 'UP', 'W', 'ENTER'].forEach(k => { kb.on('keydown-' + k, e => { if (!e.repeat) this.press(); }); kb.on('keyup-' + k, () => this.release()); });
    // si el celular pasa a segundo plano (llamada, notificación, cambio de app), el juego se pausa
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.pause(); });
    window.addEventListener('blur', () => this.pause());
    kb.on('keydown-P', () => this.pause()); kb.on('keydown-ESC', () => this.pause()); kb.on('keydown-M', () => MUSIC.toggle());
    this.game.events.on(Phaser.Core.Events.BLUR, this.pause, this);
    this.game.events.on(Phaser.Core.Events.HIDDEN, this.pause, this);
    this.events.once('shutdown', () => { this.game.events.off(Phaser.Core.Events.BLUR, this.pause, this); this.game.events.off(Phaser.Core.Events.HIDDEN, this.pause, this); });
    const loading = document.getElementById('loading'); if (loading) loading.remove();
    window.__tormenta = this;
  }

  buildTextures(){
    const U = this.U, W = this.W, H = this.H, Tx = this.textures;
    const add = (k, c, n) => { if (Tx.exists(k)) Tx.remove(k); const t = Tx.addCanvas(k, c); if (n) t.setDataSource(n); return t; };
    SKIES.forEach((s, i) => add('sky' + i, A.sky(Math.ceil(W * U / 2), Math.ceil(H * U / 2), s.sky, s.stars, 7 + i)));
    add('glow', A.glowTex(128)); add('puff', A.puff(64)); add('moon', A.moonTex(Math.ceil(20 * U))); add('drop', LM.drop());
    this.hMtn = Math.min(78, H * 0.26); this.hCity = Math.min(46, H * 0.15) + 10; this.hHills = Math.min(30, H * 0.1) + 8;
    add('mtn', A.mountains(U, PW, this.hMtn));
    const city = A.city(U, PW, this.hCity - 10); add('city', city.col); add('win', city.win);
    add('hills', A.hills(U, PW, this.hHills - 8));
    add('ground', A.ground(U, PW, GROUND + 1));
    add('ocean', LM.ocean(U, PW, GROUND + 1));
    this.stormTex = STORM_SIZES.map(([w, h], i) => {
      const c = A.cloud(w, h, U, 1000 + i * 77, {top: [176, 180, 198], bottom: [34, 36, 52], towers: 2, normal: 0.9});
      add('storm' + i, c.col, c.nrm); return {key: 'storm' + i, w, h, dw: c.wU, dh: c.hU};
    });
    this.cuSize = [];
    for (let k = 0; k < 4; k++){
      const w = 30 + k * 14, h = 12 + k * 4, c = A.cloud(w, h, U * 0.7, 50 + k, {top: [255, 255, 255], bottom: [196, 210, 232], towers: 1, bumps: 14, normal: 0.8});
      add('cu' + k, c.col, c.nrm); this.cuSize.push([c.wU, c.hU]);
    }
    const pc = {top: '#ffffff', mid: '#eef1f6', bot: '#b4bccb', belly: '#8a94a8', livery: '#1f62d6', liveryD: '#0d3a8a',
      tail: '#2a72ea', tailD: '#0f3a8a', logo: '#ffd23a', glass: '#141c34', wing: '#d4dae4', wingD: '#8e98ac'};
    const ec = {top: '#fffaf4', mid: '#f2ebe2', bot: '#c4b8ac', belly: '#998c84', livery: '#d82a3a', liveryD: '#7a1020',
      tail: '#e43444', tailD: '#7a1020', logo: '#ffffff', glass: '#2a1418', wing: '#e0d8d0', wingD: '#a09088'};
    const p = A.airliner(U, pc); add('plane', p.col, p.nrm);
    const e = A.airliner(U, ec); add('enemy', e.col, e.nrm);
    this.markScale = clamp(H / 240, 0.75, 1.15); this.markSize = {};
    for (const k of LM.KINDS){ const m = LM.landmark(k, U * this.markScale); add('lm_' + k, m.col); this.markSize[k] = [m.wU * this.markScale, m.hU * this.markScale]; }
    const logo = this.textures.exists('logoLight') ? this.textures.get('logoLight').getSourceImage() : null;
    const bb = LM.billboard(U, logo); add('billboard', bb.col); add('billboardLit', bb.lit); this.bbSize = [bb.wU, bb.hU];
    const ap = LM.airport(U); add('airport', ap.col); add('airportL', ap.lights); this.apSize = [ap.wU, ap.hU];
    const sh = LM.ship(U); add('ship', sh.col); this.shipSize = [sh.wU, sh.hU];
    add('planeTop', LM.planeTop(Math.round(26 * this.uiS)));
    // inspector y carpetas de expediente
    const TI = window.TormentaInspector, GW = this.scale.width, GH = this.scale.height, portrait = GH > GW;
    const CH = window.TormentaChars;
    this.inspH = portrait ? Math.min(GH * 0.36, GW * 0.78 * 1.375) : GH * 0.64; this.inspK = Math.max(1, Math.round(this.inspH / CH.GH));
    add('chA', CH.sprite('A', this.inspK)); add('chB', CH.sprite('B', this.inspK));
    add('handA', CH.hand(this.inspK, 'A')); add('handB', CH.hand(this.inspK, 'B'));
    const kd = Math.max(1, Math.round(Math.min(GH * 0.3, GW * 0.55) / CH.GH)), kg = Math.max(1, Math.round((portrait ? GH * 0.34 : GH * 0.8) / CH.GH));
    add('audN', CH.sprite('D', kd)); add('audBigN', CH.sprite('D', kg)); add('audBigS', CH.sprite('D', kg, true));
    window.TormentaIcons.keys.forEach(k => add('ic_' + k, window.TormentaIcons.canvas(k, Math.round(16 * Math.max(2, Math.round(2 * this.uiS))))));
    if (LOGOS.pilot){ const pk = Math.max(1, Math.round(56 * this.uiS / 96 * 2) / 2), c = document.createElement('canvas'); c.width = c.height = Math.round(96 * pk); const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(LOGOS.pilot, 0, 0, c.width, c.height); add('pilotPx', c); }
    { const A = window.TormentaAttendant, ka = Math.max(1, Math.round(this.uiS * 1.4));
      A.P_STEPS.forEach((p, i) => A.H_STEPS.forEach((h, j) => { if (j === 0 || i === A.P_STEPS.length - 1) add(`fa_${i}_${j}`, A.frame(p, h, ka)); })); }
    add('folderOn', TI.folder(Math.round(18 * this.uiS), true)); add('folderOff', TI.folder(Math.round(18 * this.uiS), false));
  }

  // ---------- interfaz ----------
  buildUI(){
    const s = this.uiS, GW = this.scale.width, GH = this.scale.height, L = this.ui;
    this.mkText = (size, cols, stroke = 0.16, layer = L) => {
      const px = Math.round(size * s * 0.62);
      const t = this.add.text(0, 0, '', {fontFamily: FONT, fontSize: px + 'px', color: '#ffffff', align: 'center', padding: {x: 4, y: 4}});
      t.setStroke('#0a0c22', Math.max(2, px * (size > 30 ? 0.1 : 0.16))).setShadow(Math.max(1, px * 0.06), Math.max(2, px * 0.12), cols === RED ? '#5a0010' : '#1830c8', 0, true, true);
      t.cols = cols; t.fsz = px; t.setOrigin(0.5, 0); layer.add(t); return t;
    };
    this.applyGrad = t => {
      if (!t.cols) return;
      const h = Math.max(4, Math.ceil(t.height)), cell = Math.max(3, Math.round((t.fsz || 12) / 5)), pc = document.createElement('canvas');
      pc.width = cell * 2; pc.height = h; const x = pc.getContext('2d');
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0.25, t.cols[0]); g.addColorStop(0.8, t.cols[1]);
      x.fillStyle = g; x.fillRect(0, 0, pc.width, h);
      x.fillStyle = t.cols[2] || 'rgba(255,255,255,0.3)';
      for (let yy = cell / 2, r = 0; yy < h; yy += cell, r++) for (let xx = (r % 2) * cell / 2 + cell / 4; xx < pc.width; xx += cell){
        const rad = cell * 0.42 * clamp((yy / h - 0.25) * 1.6, 0, 1); if (rad > 0.2){ x.beginPath(); x.arc(xx, yy, rad, 0, TAU); x.fill(); } }
      t.setFill(t.context.createPattern(pc, 'repeat-x'));
    };
    const txt = this.mkText;
    this.dim = this.add.rectangle(0, 0, GW, GH, 0x060820).setOrigin(0).setAlpha(0); L.add(this.dim);
    this.tScore = txt(40, WHITE); this.tBest = txt(13, GOLD);
    this.hud = this.add.graphics(); L.add(this.hud);
    this.tFromC = txt(12, WHITE, 0.25).setOrigin(1, 0.5); this.tToC = txt(12, GOLD, 0.25).setOrigin(0, 0.5);
    this.hudPlane = this.add.image(0, 0, 'planeTop').setScale(0.6); L.add(this.hudPlane);
    this.livesIcons = [0, 1, 2].map(i => { const o = this.add.image(0, 0, 'folderOff'); L.add(o); return o; });
    this.tHrs = txt(8.5, GOLD, 0.25);
    this.tTop = txt(12, WHITE); this.tLogoA = txt(22, WHITE, 0.14); this.tTitle = txt(46, GOLD, 0.12); this.tTitle2 = txt(64, RED, 0.12);
    this.tCta = txt(22, GOLD); this.tSub = txt(12, WHITE, 0.22);
    this.tTip = txt(8.5, STEEL, 0.25); this.tTipMore = txt(9, GOLD, 0.25); this.tMid = txt(40, RED); this.tPts = txt(24, WHITE); this.tRec = txt(14, GOLD); this.tInfo = txt(14, WHITE, 0.22); this.tLives = txt(16, GOLD, 0.18);
    this.tNew = txt(13, WHITE, 0.22);
    // pausa: volver al menú principal (con confirmación)
    this.quitG = this.add.graphics(); L.add(this.quitG);
    this.tQuit = txt(14, GOLD, 0.2); this.tHome = txt(11, WHITE, 0.22); this.tAsk = txt(20, WHITE, 0.18); this.tAskSub = txt(12, WHITE, 0.22); this.tYes = txt(20, GREEN, 0.18); this.tNo = txt(20, RED, 0.18);
    this.tArrive = txt(15, WHITE, 0.2); this.tPay = txt(14, GREEN, 0.2); this.tCashHud = txt(11, GREEN, 0.25); this.tArriveCity = txt(38, GOLD);
    this.tVS = txt(12, WHITE, 0.25); this.tLand = txt(24, GOLD, 0.14); this.tLandPts = txt(16, WHITE, 0.2);
    this.tRA = txt(30, RED, 0.12); this.tLevelName = txt(16, GOLD, 0.18);
    this.iasG = this.add.graphics(); L.add(this.iasG); this.tV1 = txt(12, GOLD, 0.25); this.tIAS = txt(12, WHITE, 0.25);
    this.tLang = LANGS.map(l => txt(14, WHITE, 0.2));
    this.tGod = txt(11, GREEN, 0.25);
    // inspector de la autoridad aeronáutica: aparece cuando el jugador se equivoca
    this.insp = this.add.container(0, 0).setVisible(false); L.add(this.insp);
    this.inspBody = this.add.image(0, 0, 'chA').setOrigin(0); this.inspInk = this.add.graphics();
    this.inspHand = this.add.image(0, 0, 'handA').setOrigin(0.5 / 12, 11.5 / 12);
    this.insp.add([this.inspBody, this.inspInk, this.inspHand]);
    this.tStamp = txt(22, RED, 0.12); this.tStamp.setVisible(false); this.tMusic = txt(12, WHITE, 0.22);
    this.sndBtn = this.add.image(0, 0, 'ic_sound').setOrigin(1, 0).setVisible(false); L.add(this.sndBtn);
    this.pauseBtn = this.add.graphics().setVisible(false); L.add(this.pauseBtn);
    // despresurización: línea de 10.000 ft, azafata y medidor de oxígeno
    this.depG = this.add.graphics(); L.add(this.depG);
    this.faImg = this.add.image(0, 0, 'fa_0_0').setOrigin(0).setVisible(false); L.add(this.faImg);
    this.tFt = this.mkText(9, RED, 0.25); this.tO2 = this.mkText(10, WHITE, 0.25); this.tDep = this.mkText(20, RED, 0.12); this.tDepSub = this.mkText(11, WHITE, 0.2);
    // retrato del comandante y globo de diálogo
    this.pilotG = this.add.graphics(); L.add(this.pilotG);
    this.pilotImg = this.add.image(0, 0, this.textures.exists('pilotPx') ? 'pilotPx' : '__WHITE').setOrigin(0).setVisible(false); L.add(this.pilotImg);
    this.tBubble = this.mkText(9, WHITE, 0.25); this.tBubble.setVisible(false); this.tCmte = this.mkText(8, GOLD, 0.25); this.tCmte.setVisible(false);
    // panel de volumen
    const vc = this.volC = this.add.container(0, 0); L.add(vc);
    vc.add(this.add.rectangle(0, 0, this.scale.width, this.scale.height, 0x04061a).setOrigin(0).setAlpha(0.97));
    this.volG = this.add.graphics(); vc.add(this.volG);
    this.tVolTitle = this.mkText(20, GOLD, 0.16, vc); this.tVolDone = this.mkText(16, WHITE, 0.2, vc);
    this.volRows = ['master', 'music', 'sfx'].map(k => ({k, label: this.mkText(13, WHITE, 0.2, vc), minus: this.mkText(20, GOLD, 0.2, vc), plus: this.mkText(20, GOLD, 0.2, vc), val: this.mkText(13, GREEN, 0.2, vc)}));
    vc.setVisible(false); this.volOpen = false;
  }
  setT(t, str, x, y, cols){
    if (str === '' || str == null){ t.setVisible(false); return; }
    t.setVisible(true);
    if (t._s !== str || (cols && t.cols !== cols)){ if (cols) t.cols = cols; t.setText(plain(str)); this.applyGrad(t); t._s = str; }
    if (x !== undefined) t.setPosition(x, y);
    const max = this.scale.width * 0.92; t.setScale(t.width > max ? max / t.width : 1);
  }

  // ---------- mapa de ruta ----------
  buildMap(){
    const GW = this.scale.width, GH = this.scale.height, s = this.uiS, portrait = GH > GW;
    const mc = this.mapC = this.add.container(0, 0); this.ui.add(mc);
    mc.add(this.add.rectangle(0, 0, GW, GH, 0x070b24).setOrigin(0).setAlpha(0.94));
    const top = portrait ? 92 * s : 14 * s, bottom = portrait ? 176 * s : 14 * s;
    const bw = Math.round(GW * (portrait ? 0.94 : 0.5)), bh = Math.round(GH - top - bottom);
    const tex = LM.mapTexture(bw, bh, s);
    if (this.textures.exists('map')) this.textures.remove('map');
    this.textures.addCanvas('map', tex.col);
    const mx = Math.round(portrait ? (GW - bw) / 2 : GW * 0.47), my = Math.round(top);
    mc.add(this.add.image(mx, my, 'map').setOrigin(0));
    this.mapPts = CITIES.map(c => { const [x, y] = tex.proj.p(c.lon, c.lat); return [mx + x, my + y]; });
    this.mapProj = (lon, lat) => { const [x, y] = tex.proj.p(lon, lat); return [mx + x, my + y]; };
    this.mapG = this.add.graphics(); mc.add(this.mapG);
    this.mapCodes = CITIES.map(() => { const t = this.mkText(9.5, WHITE, 0.3, mc); t.setOrigin(0, 0.5); return t; });
    this.mapPlane = this.add.image(0, 0, 'planeTop'); mc.add(this.mapPlane);
    this.tMapTitle = this.mkText(14, WHITE, 0.22, mc); this.tMapLevel = this.mkText(24, GOLD, 0.14, mc);
    this.tMapLeg = this.mkText(15, WHITE, 0.2, mc); this.tMapCta = this.mkText(20, GOLD, 0.16, mc);
    this.tMapWx = this.mkText(12.5, GREEN, 0.22, mc); this.tMapBrief = this.mkText(12, STEEL, 0.22, mc);
    this.mapLayout = {mx, my, bw, bh, top, bottom, portrait};
    // botón de tienda y caja
    this.shopBtn = this.add.graphics(); mc.add(this.shopBtn);
    this.tShopBtn = this.mkText(15, GOLD, 0.2, mc); this.tCash = this.mkText(14, GREEN, 0.2, mc);
    // titular de Aviacionline al pie del mapa
    this.newsG = this.add.graphics(); mc.add(this.newsG);
    this.tNewsTag = this.mkText(8.5, GOLD, 0.25, mc); this.tNews = this.mkText(9.5, WHITE, 0.25, mc);
    this.newsI = 0; this.newsT = 0;
    // recuadro para aprender (sobre el Pacífico, que en el mapa queda libre)
    this.learnG = this.add.graphics(); mc.add(this.learnG);
    this.tLearnTag = this.mkText(9.5, ORANGE, 0.25, mc); this.tLearnHead = this.mkText(9, WHITE, 0.25, mc);
    this.tLearn = this.mkText(8, WHITE, 0.25, mc); this.tLearnMore = this.mkText(8.5, GOLD, 0.25, mc);
    mc.setVisible(false);
    this.mapAnim = 1; this.mapFrom = 0;
    this.buildShop();
  }
  // ---------- "Mío el avión, pibe": el comandante vuela el tramo ----------
  autoFly(dt, gy){
    const P = this.P, GY = gy - 6.7, VR = this.cruise * 0.7, pf = this.perf || 1, hi = GY - 12;
    const lo = this.depOn ? gy * 2 / 3 + 12 : Math.max(12, (pf < 320 / 430 ? (320 / 430 - pf) / (1 - pf) : 0) * GY + 14);
    if (this.phase === 'ground'){ this.hold = this.speed >= VR + 2; if (this.hold) this.say('v1'); return; }
    if (this.phase !== 'air' || this.approach){ this.hold = false; if (this.approach) this.say('app'); return; }
    // espacios libres en la próxima columna de nubes
    let free = [[lo, hi]], storm = false;
    const ahead = this.columns.filter(c => c.cl.some(k => c.x + k.dx + k.rx > P.x - 6) && c.x - 60 < P.x + 190).sort((a, b) => a.x - b.x);
    for (const col of ahead.slice(0, 1)){
      storm = true;
      const occ = col.cl.map(k => [k.y - k.ry - 5, k.y + k.ry + 5]).sort((a, b) => a[0] - b[0]);
      const f = []; let cur = lo;
      for (const o of occ){ if (o[0] > cur) f.push([cur, Math.min(o[0], hi)]); cur = Math.max(cur, o[1]); }
      if (cur < hi) f.push([cur, hi]);
      if (f.length) free = f;
    }
    // tránsito que viene (aviones y avisos todavía sin avión)
    const traffic = [];
    for (const p of this.planes){ const dx = p.dir < 0 ? p.x - P.x : P.x - p.x; if (dx > -16 && dx < 170) traffic.push(p.y); }
    for (const w of this.warns) if (w.t < 1.1) traffic.push(w.y);
    if (traffic.length) this.say('traffic');
    let cand = [];
    for (const [a, b] of free){
      let segs = [[a, b]];
      for (const ty of traffic){ const n = []; for (const [x0, x1] of segs){ if (ty - 20 > x0) n.push([x0, Math.min(x1, ty - 20)]); if (ty + 20 < x1) n.push([Math.max(x0, ty + 20), x1]); } segs = n; }
      cand.push(...segs.filter(([x0, x1]) => x1 - x0 >= 10));
    }
    if (!cand.length) cand = free;
    let best = null, bd = 1e9;
    for (const [a, b] of cand){ const c = clamp(P.y, a + 8, Math.max(a + 8, b - 8)), d = Math.abs(c - P.y) - (b - a) * 0.05; if (d < bd){ bd = d; best = c; } }
    const target = best == null ? (lo + hi) / 2 : (storm ? best : lerp(best, gy * 0.45, 0.02));
    this.hold = P.y + P.vy * 0.2 > target;
    if (storm && ahead[0] && Math.abs(ahead[0].x - P.x) < 120) this.say('storm');
  }
  // frases del comandante: algunas según la situación, el resto al azar
  say(k){ const c = this.cmte; if (!c || c.said[k] || (c.msg && c.msg.t > 1.6)) return; c.said[k] = true; c.msg = {s: T('cm_' + k), t: 3.6}; }
  renderPilot(dt, GW, GH, show){
    const s = this.uiS, c = this.cmte;
    if (!show || !c || !this.textures.exists('pilotPx')){ this.pilotImg.setVisible(false); this.pilotG.clear(); this.tBubble.setVisible(false); this.tCmte.setVisible(false); return; }
    const lines = STR[LANG].cmteLines || STR.es.cmteLines;
    if (c.msg){ if ((c.msg.t -= dt) <= 0){ c.msg = null; c.t = rand(1.2, 2.4); } }
    else if ((c.t -= dt) <= 0){ c.msg = {s: lines[c.i++ % lines.length], t: 4.2}; }
    if (this.landMsg && this.landMsg.soft && !c.said.land){ c.said.land = true; c.msg = {s: T('cm_land'), t: 4}; }
    const sz = this.pilotImg.width, x = GW - 10 * s - sz, y = 48 * s;
    this.pilotImg.setVisible(true).setPosition(x, y);
    const g = this.pilotG; g.clear();
    g.fillStyle(0x0b1026, 1); g.fillRect(x - 3 * s, y - 3 * s, sz + 6 * s, sz + 6 * s);
    g.lineStyle(2 * s, 0xF2BD19, 1); g.strokeRect(x - 3 * s, y - 3 * s, sz + 6 * s, sz + 6 * s);
    this.setT(this.tCmte, T('cmte'), x + sz / 2, y + sz + 10 * s, GOLD);
    if (c.msg){
      const maxW = Math.min(GW - sz - 40 * s, 300 * s), key = c.msg.s + '|' + Math.round(maxW);
      if (this._bubKey !== key){
        this._bubKey = key; const words = plain(c.msg.s).split(' '), L = [''];
        for (const w of words){ const tr = L[L.length - 1] ? L[L.length - 1] + ' ' + w : w; this.tBubble.setText(tr); if (this.tBubble.width <= maxW - 16 * s || !L[L.length - 1]) L[L.length - 1] = tr; else L.push(w); }
        this._bubTxt = L.join('\n');
      }
      this.setT(this.tBubble, this._bubTxt, 0, 0, WHITE); this.tBubble.setAlign('left').setLineSpacing(3 * s).setOrigin(1, 0);
      const bw = this.tBubble.displayWidth + 16 * s, bh = this.tBubble.displayHeight + 12 * s, bx = x - 12 * s - bw, by = y + 4 * s;
      this.tBubble.setPosition(x - 12 * s - 8 * s, by + 6 * s).setAlpha(Math.min(1, c.msg.t * 4));
      g.fillStyle(0x0b1026, 0.94); g.fillRoundedRect(bx, by, bw, bh, 8 * s);
      g.fillTriangle(bx + bw - 1 * s, by + 10 * s, bx + bw - 1 * s, by + 22 * s, bx + bw + 10 * s, by + 14 * s);
      g.lineStyle(2 * s, 0xF2BD19, 1); g.strokeRoundedRect(bx, by, bw, bh, 8 * s);
    } else this.tBubble.setVisible(false);
  }
  // parte un texto en líneas que entren en maxW (con caché)
  wrapTo(o, str, maxW){
    const key = str + '|' + Math.round(maxW); if (o._wk === key) return o._wt;
    const words = plain(str).split(' '), L = [''];
    for (const w of words){ const tr = L[L.length - 1] ? L[L.length - 1] + ' ' + w : w; o.setText(tr); if (o.width <= maxW || !L[L.length - 1]) L[L.length - 1] = tr; else L.push(w); }
    o._wk = key; o._wt = L.join('\n'); return o._wt;
  }
  // recuadro de aprendizaje en el mapa: Hot/High u otro tema del tramo, con enlace a una nota si existe
  renderLearn(L, done, cfg){
    const g = this.learnG, s = this.uiS, objs = [this.tLearnTag, this.tLearnHead, this.tLearn, this.tLearnMore];
    g.clear(); this.learnBox = null;
    const from = CITY(this.trip.leg), to = CITY(this.trip.leg + 1), topic = done && this.mapT > 0.3 ? learnTopic(cfg, from.code, to.code) : null;
    if (!topic){ objs.forEach(o => o.setVisible(false)); return; }
    // vertical: sobre el Pacífico del mapa; horizontal: en la columna izquierda, entre la tienda y las noticias
    let [x0, y1] = this.mapProj(-126, -55), [x1] = this.mapProj(-84, -55);
    if (!L.portrait){ const GW = this.scale.width, GH = this.scale.height; x0 = GW * 0.235 - GW * 0.22; x1 = GW * 0.235 + GW * 0.22; y1 = GH - 50 * s; }
    const w = Math.max(x1 - x0, 112 * s), pad = 7 * s, maxW = w - pad * 2, hh = topic === 'hothigh';
    let y = 0; const lay = [];
    const tag = hh ? T('hh_tag') : T('learn');
    const head = hh ? (this.hh_c = HOTHIGH[from.code], HOTHIGH[from.code].elev ? T('hh_elev', {c: cname(from), m: HOTHIGH[from.code].elev.toLocaleString(LANG === 'en' ? 'en-US' : 'es-AR')}) : T('hh_hot', {c: cname(from)})) : '';
    const body = hh ? T('hh_txt') : T('L_' + topic), url = notaUrl(topic);
    const items = [[this.tLearnTag, tag, hh ? ORANGE : GOLD], [this.tLearnHead, head, WHITE], [this.tLearn, body, STEEL], [this.tLearnMore, url ? T('more') : '', GOLD]];
    for (const [o, txt0, col] of items){
      if (!txt0){ o.setVisible(false); continue; }
      const t2 = o === this.tLearn || o === this.tLearnHead ? this.wrapTo(o, txt0, maxW) : txt0;
      this.setT(o, t2, 0, 0, col); o.setAlign('left').setOrigin(0, 0);
      if (o.displayWidth > maxW) o.setScale(o.scaleX * maxW / o.displayWidth);
      lay.push([o, y]); y += o.displayHeight + 3 * s;
    }
    const h = y + pad * 2 - 3 * s, bx = x0, by = y1 - h;
    const pulse = 0.65 + 0.35 * Math.sin(this.titleT * 3);
    g.fillStyle(0x0b1026, 0.93); g.fillRoundedRect(bx, by, w, h, 6 * s);
    g.lineStyle(2 * s, hh ? 0xff9a20 : 0xF2BD19, hh ? pulse : 0.8); g.strokeRoundedRect(bx, by, w, h, 6 * s);
    for (const [o, oy] of lay) o.setPosition(bx + pad, by + pad + oy);
    if (url) this.learnBox = {x: bx, y: by, w, h, url, topic};
  }
  learnPress(p){
    const B = this.learnBox; if (!p || !B || p.x < B.x || p.x > B.x + B.w || p.y < B.y || p.y > B.y + B.h) return false;
    sfx('tap'); track('vpa_learn_click', {topic: B.topic, link_url: B.url, level: this.trip.leg + 1});
    try { window.open(B.url, '_blank', 'noopener'); } catch (e) {}
    return true;
  }
  // ---------- titulares ----------
  renderNews(dt, L, done){
    const GW = this.scale.width, GH = this.scale.height, s = this.uiS, g = this.newsG;
    g.clear(); NEWS.load(LANG);
    const list = NEWS.items, show = done && this.mapT > 0.4;
    if (!show){ this.tNews.setVisible(false); this.tNewsTag.setVisible(false); this.newsBox = null; return; }
    if ((this.newsT += dt) > 6.5){ this.newsT = 0; this.newsI++; }
    const it = list.length ? list[this.newsI % list.length] : {t: T('newsHome'), url: NEWS.home(LANG), home: true};
    const w = L.portrait ? GW * 0.94 : GW * 0.44, x = L.portrait ? (GW - w) / 2 : GW * 0.235 - w / 2, h = 38 * s, y = GH - h - 6 * s;
    const a = Math.min(1, this.newsT * 4, (6.5 - this.newsT) * 4);
    g.fillStyle(0x0b1026, 0.92); g.fillRoundedRect(x, y, w, h, 6 * s);
    g.lineStyle(1.5 * s, 0xF2BD19, 0.75); g.strokeRoundedRect(x, y, w, h, 6 * s);
    g.fillStyle(0xF2BD19, 1); g.fillRect(x + 6 * s, y + 6 * s, 3 * s, h - 12 * s);
    this.setT(this.tNewsTag, T('news') + (list.length > 1 ? `  ${(this.newsI % list.length) + 1}/${list.length}` : ''), x + 14 * s, y + 9 * s, GOLD); this.tNewsTag.setOrigin(0, 0.5);
    // el titular en hasta dos líneas, cortado con "..." si no entra
    const maxW = w - 24 * s, key = it.t + '|' + Math.round(maxW);
    if (this._newsKey !== key){
      this._newsKey = key;
      const words = plain(it.t).split(' '), lines = ['', ''];
      let li = 0;
      for (const wd of words){
        const tryL = lines[li] ? lines[li] + ' ' + wd : wd;
        this.tNews.setText(tryL); if (this.tNews.width * (this.tNews.scaleX || 1) <= maxW || !lines[li]){ lines[li] = tryL; continue; }
        if (li === 1){ lines[1] += '...'; break; }
        li = 1; lines[1] = wd;
      }
      this._newsTxt = lines.filter(Boolean).join('\n');
    }
    this.setT(this.tNews, this._newsTxt, x + 14 * s, y + 24 * s, WHITE); this.tNews.setOrigin(0, 0.5).setAlpha(a); if (this.tNews.style && this.tNews.style.align !== 'left') this.tNews.setAlign('left').setLineSpacing(3 * s);
    if (this.tNews.displayWidth > maxW) this.tNews.setScale(this.tNews.scaleX * maxW / this.tNews.displayWidth);
    this.newsBox = {x, y, w, h, it};
  }
  newsPress(p){
    const B = this.newsBox; if (!p || !B || p.x < B.x || p.x > B.x + B.w || p.y < B.y || p.y > B.y + B.h) return false;
    sfx('tap'); track('vpa_headline_click', {headline: B.it.t.slice(0, 100), link_url: B.it.url, level: this.trip.leg + 1});
    try { window.open(B.it.url, '_blank', 'noopener'); } catch (e) {}
    return true;
  }
  // ---------- tienda ----------
  buildShop(){
    const GW = this.scale.width, GH = this.scale.height, s = this.uiS;
    const sc = this.shopC = this.add.container(0, 0); this.ui.add(sc);
    sc.add(this.add.rectangle(0, 0, GW, GH, 0x04061a).setOrigin(0).setAlpha(1));
    this.shopG = this.add.graphics(); sc.add(this.shopG);
    this.tShopTitle = this.mkText(18, GOLD, 0.16, sc); this.tShopCash = this.mkText(15, GREEN, 0.2, sc); this.tShopNote = this.mkText(9.5, STEEL, 0.25, sc);
    this.shopRows = SHOP.map(it => { const r = {it, name: this.mkText(13, WHITE, 0.2, sc), desc: this.mkText(8.5, STEEL, 0.25, sc), price: this.mkText(13, GOLD, 0.2, sc)}; r.icon = this.add.image(0, 0, 'ic_' + it.id).setOrigin(0, 0.5); sc.add(r.icon); return r; });
    this.tShopBack = this.mkText(15, WHITE, 0.2, sc);
    sc.setVisible(false); this.shopOpen = false;
    // easter egg: el inspector asoma por una esquina del mapa (guiño a los cameos de los fichines de pelea)
    this.peekImg = this.add.image(0, 0, 'audN').setOrigin(0.5, 1).setVisible(false); this.ui.add(this.peekImg);
    this.tPeek = this.mkText(16, GOLD, 0.16); this.tPeek.setVisible(false);
    const gc = this.gestC = this.add.container(0, 0); this.ui.add(gc);
    gc.add(this.add.rectangle(0, 0, GW, GH, 0x1a0a02).setOrigin(0).setAlpha(1));
    this.gestG = this.add.graphics(); gc.add(this.gestG);
    this.gestInsp = this.add.image(0, 0, 'audBigN').setOrigin(0.5, 1); gc.add(this.gestInsp);
    this.tG = ['g_title', 'g_line', 'price', 'g_pay', 'g_no', 'files'].reduce((o, k, i) => (o[k] = this.mkText([22, 11, 22, 18, 13, 12][i], [ORANGE, WHITE, GOLD, GREEN, WHITE, GOLD][i], 0.2, gc), o), {});
    gc.setVisible(false); this.gestOpen = false; this.peek = null;
  }
  openShop(){ this.shopOpen = true; this.shopC.setVisible(true); sfx('tap'); }
  // ---------- gestoría (oculta) ----------
  armPeek(){
    let force = false; try { force = DEV_HASH && /toasty|gestoria/.test(location.hash); } catch (e) {}
    this.peek = null;
    if (this.trip.files > 0 && (force || Math.random() < 0.4)) this.peekAt = force ? 1 : rand(2, 7); else this.peekAt = -1;
  }
  tickPeek(dt){
    const GW = this.scale.width, GH = this.scale.height, s = this.uiS;
    if (this.gestOpen){ this.renderGest(); return; }
    if (this.peekAt > 0 && (this.state === 'over' || this.mapAnim >= 1) && !this.shopOpen && (this.peekAt -= dt) <= 0){ this.peek = {t: 0}; this.peekAt = -1; sfx('peek'); try { this.ui.bringToTop(this.peekImg); this.ui.bringToTop(this.tPeek); } catch (e) {} }
    const P = this.peek;
    if (!P){ this.peekImg.setVisible(false); this.tPeek.setVisible(false); return; }
    P.t += dt;
    const IN = 0.18, HOLD = this.state === 'over' ? 2.2 : 1.0, OUT = 0.22, tt = P.t;
    const k = tt < IN ? tt / IN : tt < IN + HOLD ? 1 : 1 - (tt - IN - HOLD) / OUT;
    if (k <= 0 && tt > IN){ this.peek = null; return this.tickPeek(0); }
    const h = this.peekImg.displayHeight;
    // entra en diagonal desde la esquina inferior derecha, inclinado
    this.peekImg.setVisible(true).setRotation(-0.42).setPosition(GW + h * 0.05 - k * h * 0.42, GH + h * 0.2 - k * h * 0.62);
    this.setT(this.tPeek, k > 0.8 ? T('peek') : '', GW - h * 0.62, GH - h * 0.98, GOLD); this.tPeek.setOrigin(1, 0.5).setRotation(-0.12);
  }
  peekHit(p){
    if (!this.peek || !p) return false;
    const b = this.peekImg.getBounds();
    if (p.x > b.x - 20 && p.y > b.y - 20){ this.peek = null; this.peekImg.setVisible(false); this.tPeek.setVisible(false); track('vpa_fixer_found', {level: this.trip.leg + 1}); try { this.ui.bringToTop(this.gestC); } catch (e) {} this.gestOpen = true; this.gestC.setVisible(true); this.gestMsg = null; this.gestPaid = false; this.gestInsp.setTexture('audBigN'); sfx('life'); return true; }
    return false;
  }
  renderGest(){
    const GW = this.scale.width, GH = this.scale.height, s = this.uiS, g = this.gestG, t = this.titleT, portrait = GH > GW, G = this.tG;
    const can = this.cash >= BRIBE.price && this.trip.files > 0;
    g.clear();
    const ih = portrait ? GH * 0.34 : GH * 0.8, cx = portrait ? GW / 2 : GW * 0.38;
    this.gestInsp.setPosition(Math.round(portrait ? GW / 2 : GW * 0.8), Math.round(portrait ? GH * 0.48 : GH * 0.95) + (this.gestPaid ? Math.round(Math.abs(Math.sin(t * 9)) * -4 * s) : 0)).setScale(1);
    const y0 = portrait ? GH * 0.55 : GH * 0.16, fit = (o, m) => o.setScale(o.width > m ? m / o.width : 1), mw = portrait ? GW * 0.9 : GW * 0.6;
    this.setT(G.g_title, T('g_title'), cx, portrait ? GH * 0.08 : y0, ORANGE); fit(G.g_title, mw);
    this.setT(G.g_line, this.gestMsg || T('g_line'), cx, y0 + (portrait ? 0 : 40 * s)); fit(G.g_line, mw);
    this.setT(G.files, T('lives', {n: this.trip.files}) + '   ' + money(this.cash), cx, y0 + (portrait ? 26 : 66) * s); fit(G.files, mw);
    this.setT(G.price, money(BRIBE.price), cx, y0 + (portrait ? 60 : 104) * s); fit(G.price, mw);
    const btn = (o, label, y, col, on) => {
      this.setT(o, label, cx, y, col); fit(o, mw);
      const b = o.getBounds(), pad = 12 * s, B = {x: b.x - pad, y: b.y - pad * 0.7, w: b.width + pad * 2, h: b.height + pad * 1.4};
      g.fillStyle(on ? 0x2a1a06 : 0x1a1a1a, 1); g.fillRoundedRect(B.x, B.y, B.w, B.h, 8 * s);
      g.lineStyle(2 * s, on ? 0xff9a20 : 0x555555, on ? 0.6 + 0.4 * Math.sin(t * 5) : 1); g.strokeRoundedRect(B.x, B.y, B.w, B.h, 8 * s);
      o.setAlpha(on ? 1 : 0.5); return B;
    };
    this.gBtnPay = btn(G.g_pay, can || this.trip.files <= 0 ? T('g_pay') : T('nofunds'), y0 + (portrait ? 104 : 150) * s, can ? GREEN : RED, can);
    this.gBtnNo = btn(G.g_no, T('g_no'), y0 + (portrait ? 150 : 196) * s, WHITE, true);
    // los textos quedan sobre los botones
    Object.values(G).forEach(o => gc_top(o));
    function gc_top(o){ o.parentContainer && o.parentContainer.bringToTop(o); }
  }
  gestPress(p){
    if (!p) return;
    const inB = B => B && p.x > B.x && p.x < B.x + B.w && p.y > B.y && p.y < B.y + B.h;
    if (inB(this.gBtnPay) && this.cash >= BRIBE.price && this.trip.files > 0){
      this.cash -= BRIBE.price; this.trip.files--; this.fileNo = this.trip.files; this.saveCash(); this.saveTrip();
      // el auditor sonríe y suena la caja registradora
      this.gestPaid = true; this.gestInsp.setTexture('audBigS'); SFX.caja(); track('vpa_fixer_paid', {level: this.trip.leg + 1});
      this.gestMsg = T('bribed'); this.time.delayedCall(2200, () => { this.gestOpen = false; this.gestC.setVisible(false); this.gestPaid = false; });
    } else if (inB(this.gBtnNo)){ this.gestOpen = false; this.gestC.setVisible(false); }
  }
  closeShop(){ sfx('tap'); this.shopOpen = false; this.shopC.setVisible(false); this.mapT = 0.3; }
  saveCash(){ try { localStorage.setItem(CASHKEY, String(Math.round(this.cash))); } catch (e) {} }
  shopPress(p){
    if (!p) return;
    const hitT = t => t.visible && t.getBounds().contains(p.x, p.y);
    for (const r of this.shopRows){
      if (!r.box || !r.vis) continue;
      const b = r.box; if (p.x < b.x || p.x > b.x + b.w || p.y < b.y || p.y > b.y + b.h) continue;
      const it = r.it, buys = this.trip.buys = this.trip.buys || {};
      if (buys[it.id] || this.cash < it.price){ sfx('deny'); return; }
      this.cash -= it.price; buys[it.id] = 1; sfx('buy'); track('vpa_purchase', {item: it.id, price: it.price, level: this.trip.leg + 1});
      this.saveCash(); this.saveTrip(); return;
    }
    if (hitT(this.tShopBack) || p.y > this.shopBackY - 20 * this.uiS) this.closeShop();
  }
  renderShop(dt){
    const GW = this.scale.width, GH = this.scale.height, s = this.uiS, g = this.shopG, t = this.titleT;
    const buys = this.trip.buys || {};
    const pw = Math.min(GW * 0.94, 520 * s), px = (GW - pw) / 2;
    const rows = this.shopRows;
    const head = Math.min(96 * s, GH * 0.2), foot = 56 * s;
    const rh = Math.min(60 * s, (GH - head - foot - 16 * s) / 6), gap = rh * 0.12;
    const y0 = head + 8 * s;
    g.clear();
    const fit = (tt, max) => { tt.setScale(tt.width > max ? max / tt.width : 1); };
    this.setT(this.tShopTitle, T('shoptitle'), px + 4 * s, head * 0.28); this.tShopTitle.setOrigin(0, 0.5); fit(this.tShopTitle, pw * 0.72);
    this.setT(this.tShopCash, money(this.cash), px + 4 * s, head * 0.6, GREEN); this.tShopCash.setOrigin(0, 0.5); fit(this.tShopCash, pw * 0.6);
    this.setT(this.tShopNote, this.shopFlash ? this.shopFlash.s : T('perleg'), px + 4 * s, head * 0.86, this.shopFlash ? GOLD : STEEL); this.tShopNote.setOrigin(0, 0.5); fit(this.tShopNote, pw * 0.72);
    if (this.shopFlash && (this.shopFlash.t -= dt) <= 0) this.shopFlash = null;

    rows.forEach((r, i) => {
      const it = r.it, y = y0 + i * rh, h = rh - gap, bribe = false;
      const owned = buys[it.id], can = this.cash >= it.price;
      const isz = Math.round(h * 0.72); r.icon.setDisplaySize(isz, isz).setPosition(px + 8 * s, y + h / 2).setAlpha(owned || can ? 1 : 0.5);
      const tx = px + 16 * s + isz;
      r.vis = true; r.box = {x: px, y, w: pw, h};
      g.fillStyle(bribe ? 0x2a1606 : owned ? 0x0c2a16 : 0x101638, 0.95); g.fillRoundedRect(px, y, pw, h, 6 * s);
      g.lineStyle(1.5 * s, bribe ? 0xff9a20 : owned ? 0x2ad05a : can ? 0xF2BD19 : 0x3a4270, bribe ? 0.6 + 0.4 * Math.sin(t * 5) : 1); g.strokeRoundedRect(px, y, pw, h, 6 * s);
      this.setT(r.name, T('i_' + it.id), tx, y + h * 0.34, WHITE); r.name.setOrigin(0, 0.5); fit(r.name, pw * 0.5);
      this.setT(r.desc, T('d_' + it.id), tx, y + h * 0.72); r.desc.setOrigin(0, 0.5); fit(r.desc, px + pw - 10 * s - tx);
      const pl = owned ? T('bought') : money(it.price);
      this.setT(r.price, pl, px + pw - 10 * s, y + h * 0.34, owned ? GREEN : can ? GOLD : RED); r.price.setOrigin(1, 0.5); fit(r.price, pw * 0.36);
      r.name.setAlpha(owned || can ? 1 : 0.55); r.desc.setAlpha(owned || can ? 1 : 0.55);
    });
    this.shopBackY = GH - foot / 2;
    this.setT(this.tShopBack, (t * 1.5) % 1 < 0.7 ? '< ' + T('back') : T('back'), GW / 2, this.shopBackY); fit(this.tShopBack, GW * 0.9);
  }
  arc(ca, cb, t){
    const [x0, y0] = this.mapPts[ca], [x1, y1] = this.mapPts[cb];
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1, bow = Math.min(60 * this.uiS, len * 0.22);
    let nx = dy / len, ny = -dx / len; if (ny > 0){ nx = -nx; ny = -ny; }
    const cx = (x0 + x1) / 2 + nx * bow, cy = (y0 + y1) / 2 + ny * bow, u = 1 - t;
    return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1];
  }
  legArc(i, t){ return this.arc(ITIN[i], ITIN[i + 1], t); }
  openMap(animFrom){
    this.state = 'map'; this.mapT = 0;
    this.mapFrom = animFrom == null ? this.trip.leg : animFrom;
    this.mapAnim = animFrom == null ? 1 : 0;
    this.mapC.setVisible(true); this.trail.emitting = false; this.rain.emitting = false;
    this.armPeek();
  }
  renderMap(dt){
    const g = this.mapG, s = this.uiS, GW = this.scale.width, GH = this.scale.height, L = this.mapLayout, t = this.titleT;
    const leg = this.trip.leg, done = this.mapAnim >= 1, cfg = levelCfg(leg + 1);
    if (!done) this.mapAnim = Math.min(1, this.mapAnim + dt / 1.8);
    g.clear();
    const steps = 26;
    const stroke = (i, upto, w, col, a) => { g.lineStyle(w, col, a); g.beginPath(); for (let k = 0; k <= steps; k++){ const [x, y] = this.legArc(i, upto * k / steps); k ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokePath(); };
    for (let i = 0; i < leg; i++) if (done || i !== this.mapFrom) stroke(i, 1, 2.2 * s, 0xF2BD19, 0.55);
    if (!done) stroke(this.mapFrom, ease(this.mapAnim), 3 * s, 0xF2BD19, 1);
    else {
      const a = 0.6 + 0.4 * Math.sin(t * 5);
      for (let k = 0; k < steps; k += 2){ const [x0, y0] = this.legArc(leg, k / steps), [x1, y1] = this.legArc(leg, (k + 1) / steps); g.lineStyle(2.8 * s, 0xffffff, a); g.lineBetween(x0, y0, x1, y1); }
      if (cfg.time !== 'auto'){ const [mx2, my2] = this.legArc(leg, 0.5); g.fillStyle(0xe8eeff, 1); g.fillCircle(mx2, my2 - 9 * s, 5 * s); g.fillStyle(0x0a2048, 1); g.fillCircle(mx2 + 2.4 * s, my2 - 10.4 * s, 4.4 * s); }
    }
    const visited = new Set(ITIN.slice(0, leg + 1)), orig = ITIN[leg], dest = ITIN[leg + 1];
    CITIES.forEach((c, i) => {
      const [x, y] = this.mapPts[i], reached = visited.has(i), isNext = i === dest && done, final = i === 13;
      if (isNext){ const pr = (t * 1.2) % 1; g.lineStyle(2 * s, 0xF2BD19, 1 - pr); g.strokeCircle(x, y, (5 + pr * 14) * s); }
      g.fillStyle(0x0a0c22, 1); g.fillCircle(x, y, 5.2 * s);
      g.fillStyle(reached ? 0xF2BD19 : i === dest ? 0xffffff : final ? 0xff6a3a : 0x8a98c8, 1); g.fillCircle(x, y, (reached || i === dest || final ? 3.8 : 2.8) * s);
      const lab = this.mapCodes[i], ls = plain(i === orig || i === dest ? cname(c) : c.code);
      if (lab._l !== ls || lab._c !== reached){ lab.setText(ls); lab.cols = reached ? GOLD : WHITE; this.applyGrad(lab); lab._l = ls; lab._c = reached; }
      const left = c.side === 'l', below = c.side === 'b', show = reached || i === dest;
      // con 35 ciudades el mapa se satura: solo se rotulan origen, destino y el final
      lab.setVisible(i === orig || i === dest || i === 13);
      if (below) lab.setAlpha(show ? 1 : 0.55).setPosition(x, y + 7 * s).setOrigin(0.5, 0);
      else lab.setAlpha(show ? 1 : 0.55).setPosition(x + (left ? -7 : 7) * s, y).setOrigin(left ? 1 : 0, 0.5);
    });
    let p, q;
    if (!done){ const e = ease(this.mapAnim); p = this.legArc(this.mapFrom, e); q = this.legArc(this.mapFrom, Math.min(1, e + 0.02)); }
    else { p = this.mapPts[orig]; q = this.legArc(leg, 0.05); }
    this.mapPlane.setPosition(p[0], p[1]).setRotation(Math.atan2(q[1] - p[1], q[0] - p[0])).setScale(done ? 1 + 0.06 * Math.sin(t * 4) : 1.1);
    const cx = L.portrait ? GW / 2 : GW * 0.235;
    const yT = L.portrait ? L.top - 52 * s : GH * 0.15, yL = L.portrait ? L.top - 34 * s : GH * 0.15 + 20 * s;
    const y0 = L.portrait ? L.my + L.bh + 10 * s : GH * 0.15 + 56 * s;
    const fit = t2 => { const max = L.portrait ? GW * 0.92 : GW * 0.42; t2.setScale(t2.width > max ? max / t2.width : 1); };
    const nm = levelName(cfg);
    this.setT(this.tMapTitle, T('maptitle'), cx, yT); fit(this.tMapTitle);
    this.setT(this.tMapLevel, (this.god ? '< ' : '') + T('level', {n: leg + 1}) + (nm ? ' · ' + nm : '') + (this.god ? ' >' : ''), cx, yL); fit(this.tMapLevel);
    this.setT(this.tMapLeg, `${cname(CITY(leg))} > ${cname(CITY(leg + 1))}`, cx, y0); fit(this.tMapLeg);
    this.setT(this.tMapWx, wxLabel(cfg), cx, y0 + 24 * s, cfg.weather === 'cavok' ? GREEN : cfg.weather === 'rain' ? ORANGE : RED); fit(this.tMapWx);
    this.setT(this.tMapBrief, briefing(cfg), cx, y0 + 44 * s); fit(this.tMapBrief);
    const yC = y0 + (briefing(cfg) ? 70 : 60) * s;
    this.setT(this.tMapCta, done && this.mapT > 0.5 && (t * 1.5) % 1 < 0.62 ? T('start') : '', cx, yC); fit(this.tMapCta);
    // tienda: al principio de cada vuelo
    const bg = this.shopBtn; bg.clear();
    const nBuys = Object.keys(this.trip.buys || {}).length;
    this.setT(this.tShopBtn, done ? T('shop') + (nBuys ? ` (${nBuys})` : '') : '', cx, yC + 34 * s, GOLD);
    this.setT(this.tCash, money(this.cash), L.portrait ? 12 * s : cx, L.portrait ? 14 * s : yT - 26 * s, GREEN); this.tCash.setOrigin(L.portrait ? 0 : 0.5, 0.5);
    if (done){
      const b = this.tShopBtn.getBounds(), padX = 14 * s, padY = 8 * s;
      this.shopBtnBox = {x: b.x - padX, y: b.y - padY, w: b.width + padX * 2, h: b.height + padY * 2};
      const B = this.shopBtnBox;
      bg.fillStyle(0x1a1f4a, 0.95); bg.fillRoundedRect(B.x, B.y, B.w, B.h, 8 * s);
      bg.lineStyle(2 * s, 0xF2BD19, 0.6 + 0.4 * Math.sin(t * 4)); bg.strokeRoundedRect(B.x, B.y, B.w, B.h, 8 * s);
    } else this.shopBtnBox = null;
    this.renderNews(dt, L, done);
    this.renderLearn(L, done, cfg);
    if (this.shopOpen) this.renderShop(dt);
    this.tickPeek(dt);
    this.mapT += dt;
  }

  // ---------- control ----------
  toggleGod(on){
    this.god = on === undefined ? !this.god : on;
    // modo Sully (pruebas): arranca con US$ 100.000 y 15.000 horas de vuelo
    if (this.god){
      this.cash = Math.max(this.cash || 0, 100000); this.saveCash();
      if ((this.trip.score || 0) < 15000){ this.trip.score = 15000; this.trip.mark = 15; if (this.state !== 'play') this.score = 15000; this.saveTrip(); }
    }
    this.pops.push({x: this.W / 2, y: this.H * 0.5, t: 2, s: T(this.god ? 'godon' : 'godoff')});
  }
  press(p){
    const st = this.state;
    if (this.volOpen) return this.volPress(p);
    if (p && st === 'play' && this.pauseBox){ const B = this.pauseBox; if (p.x > B.x && p.x < B.x + B.w && p.y > B.y && p.y < B.y + B.h){ sfx('tap'); this.pause(); return; } }
    if (p && this.sndBtn.visible){ const b = this.sndBtn.getBounds(), m = 10 * this.uiS; if (p.x > b.x - m && p.x < b.right + m && p.y > b.y - m && p.y < b.bottom + m){ this.openVol(); return; } }
    if (st === 'title'){
      // vuelta al home de Aviacionline (sale del juego, también si está embebido en el sitio)
      if (p && this.bHome && p.x > this.bHome.x && p.x < this.bHome.x + this.bHome.w && p.y > this.bHome.y && p.y < this.bHome.y + this.bHome.h){
        sfx('tap'); track('vpa_home_click', {link_url: HOME_URL});
        try { window.open(HOME_URL, '_top'); } catch (e) { location.href = HOME_URL; }
        return;
      }
      if (p && this.tLogoA.visible && this.tLogoA.getBounds().contains(p.x, p.y)){
        // 5 toques seguidos sobre "AVIACIONLINE" activan el modo dios
        const now = this.titleT; this.godTaps = (this.godTaps || []).filter(x => now - x < 3); this.godTaps.push(now);
        if (this.godTaps.length >= 5){ this.godTaps = []; this.toggleGod(); }
        return;
      }
      if (p){
        if (this.tMusic.visible && this.tMusic.getBounds().contains(p.x, p.y)){ this.openVol(); return; }
        const hit = LANGS.findIndex((l, i) => this.tLang[i].visible && this.tLang[i].getBounds().contains(p.x, p.y));
        if (hit >= 0){ LANG = LANGS[hit]; track('vpa_language', {language: LANG}); try { localStorage.setItem(LANGKEY, LANG); } catch (e) {} return; }
        if (this.tNew.visible && this.tNew.getBounds().contains(p.x, p.y)){ this.trip = newTrip(); this.saveTrip(); this.setMarks(0); }
      }
      this.score = this.trip.score; sfx('tap'); track('vpa_game_start', {level: this.trip.leg + 1}); this.openMap(null); return;
    }
    if (st === 'map'){
      if (this.gestOpen) return this.gestPress(p);
      if (this.peekHit(p)) return;
      if (this.shopOpen) return this.shopPress(p);
      const B = this.shopBtnBox;
      if (p && B && p.x > B.x - 6 && p.x < B.x + B.w + 6 && p.y > B.y - 6 && p.y < B.y + B.h + 6){ this.openShop(); return; }
      if (this.newsPress(p)) return;
      if (this.learnPress(p)) return;
      // en modo dios, tocar a los costados del número de nivel cambia de nivel
      if (this.god && p && this.mapAnim >= 1){
        const b = this.tMapLevel.getBounds();
        if (p.y > b.y - 20 * this.uiS && p.y < b.bottom + 20 * this.uiS){
          const dir = p.x < b.centerX ? -1 : 1;
          this.trip.leg = clamp(this.trip.leg + dir, 0, LEGS - 1); this.setMarks(this.trip.leg); this.mapT = 0.5; return;
        }
      }
      if (this.mapAnim >= 1 && this.mapT > 0.5){ this.mapC.setVisible(false); this.shopC.setVisible(false); this.peek = null; this.peekImg.setVisible(false); this.tPeek.setVisible(false); this.startLeg(); }
      return;
    }
    // la gestoría (y el auditor que espía) tienen prioridad sobre el enlace de la nota, que queda debajo
    if (st === 'over' && this.gestOpen) return this.gestPress(p);
    if (st === 'over' && this.peekHit(p)) return;
    if (p && this.tipBox && (st === 'over' || st === 'gameover')){ const B = this.tipBox; if (p.x > B.x && p.x < B.x + B.w && p.y > B.y && p.y < B.y + B.h){ sfx('tap'); track('vpa_learn_click', {topic: B.topic, link_url: B.url, level: this.trip.leg + 1}); try { window.open(B.url, '_blank', 'noopener'); } catch (e) {} return; } }
    if (st === 'over'){ if (this.overT > 0.7) this.startLeg(); return; }
    if (st === 'gameover' || st === 'won'){ if (this.overT > 0.9) this.goTitle(); return; }
    if (st === 'pause'){
      const inB = B => p && B && p.x > B.x && p.x < B.x + B.w && p.y > B.y && p.y < B.y + B.h;
      if (this.quitAsk){
        if (inB(this.bYes)){
          // abandonar el tramo cuesta un expediente; con el último se suspende la licencia y el viaje empieza de cero
          sfx('deny'); this.quitAsk = false; this.trip.files++;
          track('vpa_quit_to_menu', {level: this.trip.leg + 1, files: this.trip.files});
          if (this.trip.files >= MAX_LIVES){ track('vpa_license_suspended', {level: this.trip.leg + 1, flight_hours: this.score, cause: 'quit'}); this.trip = newTrip(); }
          this.saveTrip(); this.goTitle();
        }
        else if (inB(this.bNo)){ sfx('tap'); this.quitAsk = false; }
        return;
      }
      if (inB(this.bQuit)){ sfx('tap'); this.quitAsk = true; return; }
      this.state = 'play';
    }
    else if (st === 'arrive') return;
    this.hold = true;
  }
  release(){ this.hold = false; }
  // ---------- volumen ----------
  openVol(){ sfx('tap'); this.volOpen = true; this.volC.setVisible(true); this.hold = false; try { this.ui.bringToTop(this.volC); } catch (e) {} }
  closeVol(){ this.volOpen = false; this.volC.setVisible(false); this.mapT = Math.min(this.mapT || 0, 0.3); }
  volPress(p){
    if (!p) return;
    const inB = B => B && p.x > B.x && p.x < B.x + B.w && p.y > B.y && p.y < B.y + B.h;
    for (const r of this.volRows){
      const k = r.k, v = VOL.get(k);
      if (inB(r.bMinus)) VOL.set(k, v - 1);
      else if (inB(r.bPlus)) VOL.set(k, v + 1);
      else if (inB(r.bBar)) VOL.set(k, Math.ceil((p.x - r.bBar.x) / r.bBar.w * 10));
      else continue;
      if (k !== 'music') SFX.beep();
      return;
    }
    if (inB(this.bVolDone)){ sfx('tap'); this.closeVol(); }
  }
  renderVol(){
    const GW = this.scale.width, GH = this.scale.height, s = this.uiS, g = this.volG, t = this.titleT;
    const pw = Math.min(GW * 0.92, 460 * s), px = (GW - pw) / 2, rh = Math.min(74 * s, GH * 0.2), y0 = GH / 2 - rh * 1.5 + 6 * s;
    g.clear();
    this.setT(this.tVolTitle, T('vol'), GW / 2, y0 - 36 * s);
    this.volRows.forEach((r, i) => {
      const y = y0 + i * rh, v = VOL.get(r.k);
      this.setT(r.label, T('v_' + r.k), px + 4 * s, y + 10 * s); r.label.setOrigin(0, 0.5);
      this.setT(r.val, String(v), px + pw - 4 * s, y + 10 * s, v ? GREEN : RED); r.val.setOrigin(1, 0.5);
      // barra de 10 bloques estilo arcade
      const bh = 22 * s, by = y + 26 * s, bw = 36 * s, bx0 = px + bw + 8 * s, barW = pw - (bw + 8 * s) * 2, cw = barW / 10;
      for (let j = 0; j < 10; j++){
        const on = j < v, col = j < 6 ? 0x2ad05a : j < 8 ? 0xF2BD19 : 0xe8342a;
        g.fillStyle(on ? col : 0x1a2048, 1); g.fillRect(bx0 + j * cw + 1.5 * s, by + bh * (1 - (0.45 + j * 0.055)), cw - 3 * s, bh * (0.45 + j * 0.055));
      }
      r.bBar = {x: bx0, y: by - 6 * s, w: barW, h: bh + 12 * s};
      const btn = (o, ch, x) => {
        this.setT(o, ch, x + bw / 2, by + bh / 2); o.setOrigin(0.5, 0.5);
        g.lineStyle(2 * s, 0xF2BD19, 0.9); g.strokeRoundedRect(x, by - 2 * s, bw, bh + 4 * s, 6 * s);
        return {x: x - 6 * s, y: by - 10 * s, w: bw + 12 * s, h: bh + 20 * s};
      };
      r.bMinus = btn(r.minus, '-', px); r.bPlus = btn(r.plus, '+', px + pw - bw);
    });
    const yd = y0 + 3 * rh + 18 * s;
    this.setT(this.tVolDone, T('done'), GW / 2, yd);
    const b = this.tVolDone.getBounds(), pad = 14 * s;
    this.bVolDone = {x: b.x - pad, y: b.y - pad * 0.7, w: b.width + pad * 2, h: b.height + pad * 1.4};
    g.lineStyle(2 * s, 0xffffff, 0.6 + 0.4 * Math.sin(t * 4)); g.strokeRoundedRect(this.bVolDone.x, this.bVolDone.y, this.bVolDone.w, this.bVolDone.h, 8 * s);
  }
  pause(){ if (this.state === 'play'){ this.state = 'pause'; this.quitAsk = false; this.hold = false; this.trail.emitting = false; } }
  saveTrip(){ try { localStorage.setItem(SAVE, JSON.stringify(this.trip)); } catch (e) {} }

  goTitle(){
    this.clearWorld(); this.insp && this.hideInspector(); this.state = 'title'; this.titleT = this.titleT || 0; this.scroll = this.scroll || 0; this.speed = 30;
    this.score = this.trip.score; this.dist = 0; this.legDist = 1; this.hold = false;
    this.mapC && this.mapC.setVisible(false);
    this.setScenery(false); this.rain.emitting = false; this.rainVeil.setAlpha(0);
    this.setMarks(this.trip.leg); this.markFrom.setVisible(true);
    const e0 = CITY(this.trip.leg).env; this.envA = e0; this.envB = e0; this.applyEnv(e0, e0, 1);
    this.markFrom.x = this.W * 0.62;
    Object.assign(this.P, {alive: true}); this.player.setVisible(true);
    this.spawnTitleCloud();
  }
  startInspector(final){
    // a veces el inspector, a veces la inspectora
    const who = Math.random() < 0.5 ? 'A' : 'B';
    this.inspBody.setTexture('ch' + who); this.inspHand.setTexture('hand' + who);
    this.inspT = 0; this.inspFinal = final; this.insp.setVisible(true); this.tStamp.setVisible(false); this.inspInk.clear();
  }
  hideInspector(){ this.insp.setVisible(false); this.tStamp.setVisible(false); }
  // animación: anota el expediente en la libreta, píxel a píxel, y lo sella
  renderInspector(dt, GW, GH){
    const CH = window.TormentaChars, k = this.inspK, PG = CH.PAGE, portrait = GH > GW;
    const w = CH.GW * k, h = CH.GH * k;
    const x0 = Math.round(portrait ? GW / 2 - w / 2 : GW * 0.76 - w / 2), y0 = Math.round(portrait ? GH * 0.92 - h - 40 * this.uiS : GH * 0.5 - h / 2 + 10 * this.uiS);
    this.inspT += dt;
    const show = Math.min(1, this.inspT / 0.35);
    this.insp.setPosition(x0, Math.round(y0 + (1 - show) * 30 * this.uiS)).setAlpha(show);
    const lines = PG.lines, dur = 2.4, p = clamp((this.inspT - 0.4) / dur, 0, 1), cur = p * lines;
    const g = this.inspInk; g.clear(); g.fillStyle(0x1a2a7a, 1);
    if (p > 0 && p < 1 && (this.inspT * 12 | 0) % 2) sfx('scribble', 0.8);
    let hx = PG.x0, hy = PG.y0;
    for (let i = 0; i < lines && i < cur; i++){
      const len = i === lines - 1 ? 14 : PG.x1 - PG.x0, frac = Math.min(1, cur - i), n = Math.floor(len * frac);
      for (let j = 0; j <= n; j++){
        const gx = PG.x0 + j, gy = PG.y0 + i * PG.gap + ((j * 7 + i * 3) % 5 === 0 ? -1 : 0);
        if (gx === PG.x0 + 13 || gx === PG.x0 + 14) continue;   // el lomo de la libreta
        g.fillRect(gx * k, gy * k, k, k); hx = gx; hy = gy;
      }
    }
    const lift = p >= 1 ? Math.min(1, (this.inspT - 0.4 - dur) * 3) : 0, jig = p < 1 && (this.inspT * 14 | 0) % 2 ? k : 0;
    this.inspHand.setPosition((hx + 1) * k + lift * 6 * k, (hy + 1) * k - lift * 8 * k - jig);
    // sello
    if (p >= 1){
      const st = clamp((this.inspT - 0.4 - dur) * 4, 0, 1);
      const label = this.inspFinal ? T('gameover') : T('file', {n: this.fileNo});
      this.setT(this.tStamp, label, x0 + (PG.x0 + PG.x1) / 2 * k, y0 + (PG.y0 + 5) * k, RED);
      this.tStamp.setOrigin(0.5, 0.5).setRotation(-0.16).setScale(this.tStamp.scaleX * (1.6 - 0.6 * st)).setAlpha(st);
      if (this.tStamp.displayWidth > GW * 0.92) this.tStamp.setScale(GW * 0.92 / this.tStamp.width);
      if (st > 0 && !this.stamped){ this.stamped = true; this.cameras.main.shake(120, 0.004); sfx('stamp'); }
    } else { this.tStamp.setVisible(false); this.stamped = false; }
  }
  setMarks(leg){
    const a = CITY(leg).mark, b = CITY(leg + 1).mark;
    this.markFrom.setTexture('lm_' + a).setDisplaySize(...this.markSize[a]);
    this.markTo.setTexture('lm_' + b).setDisplaySize(...this.markSize[b]);
  }
  // escenario del Pacífico: sin cordillera, ciudad ni lomas; agua en lugar de campo
  setScenery(pacific){
    this.pacific = pacific;
    for (const k of [0, 1, 2, 3]) this.strips[k].arr.forEach(o => o.setVisible(!pacific));
    this.groundStrip.arr.forEach(o => o.setTexture(pacific ? 'ocean' : 'ground').setDisplaySize(PW, GROUND + 1));
  }

  startLeg(){
    this.clearWorld(); this.hideInspector(); this.peek = null; this.peekAt = -1; this.gestOpen = false; this.gestC.setVisible(false); this.peekImg.setVisible(false); this.tPeek.setVisible(false);
    const leg = this.trip.leg, n = leg + 1, cfg = this.cfg = levelCfg(n);
    this.state = 'play'; this.T = 0; this.overT = 0; this.newBest = false;
    this.score = this.trip.score;
    this.d0 = clamp((n - 1) / 70, 0, 1);
    const cols = 9 + Math.min(16, Math.floor(n * 0.32));
    this.cruise = lerp(58, 125, this.d0);
    this.legDist = cols * lerp(150, 92, this.d0) + this.W + 900;
    this.dist = 0; this.nextBoard = rand(520, 700);
    this.planBoards(cfg);
    this.lastGaps = [[0, this.H]]; this.nextCol = 0; this.planeT = 2.5; this.speed = 0;
    this.hh = HOTHIGH[CITY(leg).code] || null; this.perf = this.hh ? this.hh.perf : 1;
    this.rwA = {s: -70, len: Math.round(330 / Math.sqrt(this.perf))}; this.rwB = {s: this.legDist - 270, len: 320};
    this.dep = null; this.o2 = 100; this.airT = 0; this.depOn = false; this.altCity = null;
    // falla de presurización: puede pasar en cualquier tramo (salvo los primeros y el final),
    // pero no se repite dentro de los 4 tramos siguientes a la última (ni al reintentar ese mismo tramo)
    { let force = false; try { force = DEV_HASH && /despresuriz|depress/.test(location.hash); } catch (e) {}
      const ld = this.trip.lastDep, rested = ld == null || n < ld || n - ld >= 4;
      this.depPlan = force || (rested && n >= 4 && n !== LEGS && cfg.special !== 'ra' && Math.random() < 0.18) ? {at: force ? 0.3 : rand(0.22, 0.6)} : null; } this.autoPilot = !!(this.trip.buys || {}).myplane; this.cmte = {t: 0.8, i: 0, said: {}, msg: null}; this.godT = (this.trip.buys || {}).god ? 20 : 0; this.godArmed = false; this.phase = 'ground'; this.landBonus = 0; this.landMsg = null; this.gear = 1; this.v1Called = false; this.hold = false; this.ra = null;
    Object.assign(this.P, {y: this.gy - 6.7, vy: 0, ang: 0, alive: true});
    this.player.setVisible(true);
    this.setScenery(cfg.special === 'pacific');
    // con lluvia o tormenta: cielo gris (más claro o más oscuro según la intensidad) y lluvia variable
    const wet = this.wet = cfg.weather !== 'cavok';
    this.wetMix = wet && cfg.time === 'auto';
    this.rainBase = (cfg.weather === 'rain' ? 0.45 : cfg.weather === 'storm' ? 0.75 : 1.0) + this.d0 * 0.25;
    this.rainPhase = rand(0, 10); this.rainTick = 0; this.rainI = this.rainBase;
    if (cfg.time === 'black'){ this.envA = this.envB = ENV_BLACK; }
    else if (cfg.time === 'night'){ this.envA = this.envB = ENV_NIGHT; }
    else if (wet){ this.envA = ENV_RAIN; this.envB = ENV_STORM; }
    else { this.envA = CITY(leg).env; this.envB = CITY(leg + 1).env; }
    this.applyEnv(this.envA, this.envB, this.wetMix ? this.rainBase * 0.8 : 0);
    this.rain.emitting = wet; this.setRain(this.rainBase);
    this.setMarks(leg);
    this.trail.emitting = false;
    this.legName = levelName(cfg); this.legNameT = this.legName ? 3.5 : 0;
    sfx('start');
    track('vpa_level_start', {level: n, route: CITY(this.trip.leg).code + '-' + CITY(this.trip.leg + 1).code});
  }
  setRain(I){
    this.rainI = I;
    this.rain.setFrequency(clamp(22 / (I * 2.2), 3, 40), I > 1.05 ? 2 : 1);
    const night = this.cfg && this.cfg.time !== 'auto';
    this.rainVeil.setAlpha(this.wet ? (night ? 0.02 + 0.04 * I : 0.03 + 0.1 * I) : 0);
  }
  clearWorld(){
    for (const col of this.columns) for (const c of col.cl) c.img.destroy();
    for (const p of this.planes) p.img.destroy();
    this.columns = []; this.planes = []; this.warns = []; this.pops = [];
    if (this.titleCloud){ this.titleCloud.img.destroy(); this.titleCloud = null; }
    for (const l of this.boltLights){ l.setIntensity(0); l.life = 0; l.ref = null; }
    for (const b of this.boards) b.x = -999;
    if (this.tbImg){ this.tbImg.x = -9999; this.tbPlan = null; }
  }
  // elige la tanda de carteles del tramo, dibuja sus texturas y, si hace falta, alarga el tramo para que entren todos
  planBoards(cfg){
    this.tbPlan = null;
    if (cfg.special === 'pacific'){ this.tbImg.x = -9999; return; }
    const list = CARTELES[LANG] || CARTELES.es;
    let i = 0; try { i = (parseInt(localStorage.getItem(CARTEL_KEY), 10) || 0) % list.length; localStorage.setItem(CARTEL_KEY, String((i + 1) % list.length)); } catch (e) { i = Math.floor(Math.random() * list.length); }
    const seq = list[i], Tx = this.textures, U = this.U;
    const logo = Tx.exists('logoLight') ? Tx.get('logoLight').getSourceImage() : null;
    // primero se sueltan las texturas del tramo anterior (el cartel no puede quedar apuntando a una textura borrada)
    this.tbImg.setTexture('billboard').x = -9999; this.tbLit.setTexture('billboard');
    for (const key of this.tbKeys || []) if (Tx.exists(key)) Tx.remove(key);
    this.tbKeys = [];
    const sizes = seq.map((txt, k) => {
      const b = LM.textBoard(U, plain(txt), logo, FONT);
      for (const [key, cv] of [['tb' + k, b.col], ['tbL' + k, b.lit]]){ if (Tx.exists(key)) Tx.remove(key); Tx.addCanvas(key, cv); this.tbKeys.push(key); }
      return [b.wU, b.hU];
    });
    const start = 560, sp = 0.95, gap = 8 * this.cruise;
    let need = start;
    sizes.forEach((sz, k) => { if (k < sizes.length - 1) need += (this.W + 50 + sz[0]) / sp + gap; });
    const lastSpawn = this.legDist - 270 - this.W - 100;
    if (need > lastSpawn) this.legDist += Math.ceil(need - lastSpawn + 60);
    this.tbPlan = {seq, sizes, k: 0, on: false, wait: 0, start, idx: i};
  }
  spawnTitleCloud(){ const s = this.stormTex[7], c = this.makeCloud(s, this.gy * 0.56); this.titleCloud = c; c.x = this.W * 0.74; }
  makeCloud(s, y){
    const c = {s, y, rx: s.w / 2 * 0.88 + M, ry: s.h / 2 * 0.85 + M, dx: 0, bolts: [], fl: 0, x: 0};
    c.img = this.img(s.key, 0, y, 10).setDisplaySize(s.dw, s.dh).setLighting(true);
    return c;
  }
  die(key){
    const P = this.P; if (!P.alive) return;
    // con el comandante a los mandos no hay errores: si algo roza, sigue de largo sin que se note
    if (this.autoPilot && !/^d_(ground|ditch|short|long|hard|overrun|stall)$/.test(key)) return;
    if (this.god || this.autoPilot || (this.godArmed && this.godT > 0)){
      // modo dios: nada te derriba, el juego te "corrige" y seguís volando
      this.flash(0.25);
      if (this.phase === 'ground' || this.phase === 'stall'){ this.phase = 'air'; P.vy = -50; this.trail.emitting = true; }
      else if (key === 'd_long' || key === 'd_hard' || (key === 'd_short' && this.dist > this.rwB.s - 40)){
        this.phase = 'roll'; P.y = this.gy - 6.7; P.vy = 0; this.trail.emitting = false; this.warns = []; this.ra = null;
        this.landBonus = 30; this.landMsg = {t: 3.2, k: 'firm', pts: '+30', soft: false};
        if (key === 'd_long') this.dist = this.rwB.s + 40;
      }
      else if (key === 'd_ground' || key === 'd_ditch' || key === 'd_short'){ P.y = this.gy - 14; P.vy = -70; }
      return;
    }
    P.alive = false; this.overT = 0; this.deathKey = key;
    track('vpa_level_fail', {level: this.cfg.n, cause: key.replace('d_', ''), files: this.trip.files + 1});
    this.player.setVisible(false); this.trail.emitting = false; this.ra = null;
    this.fire.explode(70, P.x, P.y); this.smoke.explode(22, P.x, P.y);
    this.cameras.main.shake(380, 0.012); this.flash(0.5);
    const l = this.boltLights[0]; l.setPosition(P.x, P.y).setColor(0xff9a40).setRadius(90).setIntensity(3); l.life = 0.6; l.ref = null; l.max = 0.6;
    if (this.score > this.best){ this.best = this.score; this.newBest = true; try { localStorage.setItem(KEY, this.best); } catch (e) {} }
    const buys = this.trip.buys || {};
    this.insured = false;
    if (buys.insure){ delete buys.insure; this.insured = true; this.state = 'over'; this.fileNo = this.trip.files; this.saveTrip(); sfx('crash'); if (this.deathKey === 'd_bolt') sfx('bolt'); this.time.delayedCall(700, () => sfx('life')); return; }
    this.trip.files++; this.fileNo = this.trip.files;
    if (this.trip.files >= MAX_LIVES){ track('vpa_license_suspended', {level: this.cfg.n, flight_hours: this.score}); this.state = 'gameover'; this.trip = newTrip(); }
    else this.state = 'over';
    this.startInspector(this.state === 'gameover');
    // segundo expediente y plata para pagar: el auditor asoma por la esquina después del sello
    this.peek = null; this.gestOpen = false; this.gestC && this.gestC.setVisible(false);
    this.peekAt = this.state === 'over' && this.trip.files === MAX_LIVES - 1 && this.cash >= BRIBE.price ? 3.6 : -1;
    this.saveTrip();
    sfx('crash'); if (this.deathKey === 'd_bolt') sfx('bolt');
    if (this.state === 'gameover') this.time.delayedCall(900, () => sfx('gameover'));
  }
  arrive(){
    this.state = 'arrive'; this.arriveT = 0; this.trail.emitting = false;
    this.addScore(this.landBonus || 50);
    if (this.depOn){ this.addScore(100); this.pops.push({x: this.P.x, y: this.P.y - 30, t: 2.4, s: T('emer_ok')}); }
    track('vpa_level_complete', {level: this.cfg.n, landing: this.landBonus >= 100 ? 'butter' : this.landBonus >= 30 ? 'firm' : 'ok', flight_hours: this.score});
    this.legPaid = legPay(this.cfg.n, this.landBonus || 50); this.cash += this.legPaid; this.saveCash(); this.trip.buys = {};
    if (this.score > this.best){ this.best = this.score; try { localStorage.setItem(KEY, this.best); } catch (e) {} }
    sfx('arrive');
  }
  flash(a){ this.flashRect.setAlpha(Math.max(this.flashRect.alpha, a)); }
  // horas de vuelo: cada 1000 se borra un expediente (si hay), sin poder "farmear" reintentando
  addScore(n){
    if ((this.trip.buys || {}).x2 && this.state === 'play' && n <= 20) n *= 2;
    this.score += n; sfx('point');
    const mark = Math.floor(this.score / 1000);
    if (mark > (this.trip.mark || 0)){
      this.trip.mark = mark;
      if (this.trip.files > 0){ this.trip.files--; this.pops.push({x: this.P.x, y: this.P.y - 22, t: 1.8, s: T('lifeup')}); sfx('life'); }
    }
  }

  // ---------- ambientes ----------
  applyEnv(a, b, t){
    const e = ease(clamp(t, 0, 1)), A0 = SKIES[a], B0 = SKIES[b];
    this.skies.forEach((set, i) => { const al = a === b ? (i === a ? 1 : 0) : i === b ? e : i === a ? 1 - e : 0; set.forEach(o => o.setAlpha(al)); });
    // un solo astro: el sol (o la luna) de ambos cielos se dibuja en la misma posición, que se desplaza durante la transición
    const SA = A0.sun, SB = B0.sun, k = SA.none ? 1 : SB.none ? 0 : e;
    const sx = lerp(SA.x, SB.x, k) * this.W, sy = lerp(SA.y, SB.y, k) * this.gy * 0.92;
    for (const i of [a, b]){ const set = this.skies[i]; if (set.length > 1){ set[1].setPosition(sx, sy); set[2].setPosition(sx, sy); } }
    const amb = mix3(A0.amb, B0.amb, e); this.amb = amb; this.dark = clamp(1 - (amb[0] + amb[1] + amb[2]) / 2.2, 0, 1);
    this.lights.setAmbientColor(toInt(amb));
    this.sunLight.setColor(toInt(mix3(hexF(A0.sun.col), hexF(B0.sun.col), e))).setIntensity(lerp(A0.sun.int, B0.sun.int, e));
    this.sunLight.x = lerp(A0.sun.x, B0.sun.x, e) * this.W; this.sunLight.y = lerp(A0.sun.y, B0.sun.y, e) * this.gy;
    const wa = this.pacific ? 0 : lerp(A0.win, B0.win, e); this.winStrip.arr.forEach(o => o.setAlpha(wa));
  }

  // ---------- obstáculos ----------
  spawnColumn(d){
    const pf = this.perf || 1, ceilF = pf < 320 / 430 ? (320 / 430 - pf) / (1 - pf) : 0;
    const Hp = this.gy, top = this.depOn ? Hp * 2 / 3 + 6 : 6 + (ceilF ? ceilF * Hp + 8 : 0), bot = Hp - 4, rainy = this.cfg.weather === 'rain';
    const gap = lerp(66, 44, d) + (rainy ? 12 : 0), spacing = lerp(150, 92, d), reach = 115 * (spacing / this.speed) * 0.75;
    let kmax = Math.max(1, Math.floor((bot - top - gap) / 44));
    kmax = Math.min(kmax, 1 + Math.floor(d * 2.5) + (Hp > 260 ? 1 : 0) - (rainy ? 1 : 0));
    kmax = Math.max(1, kmax);
    for (let tries = 0; tries < 50; tries++){
      const k = 1 + Math.floor(Math.random() * kmax), cl = [];
      for (let i = 0; i < k; i++){
        const s = this.stormTex[(Math.random() * this.stormTex.length) | 0];
        cl.push({s, y: rand(top, bot), rx: s.w / 2 * 0.88 + M, ry: s.h / 2 * 0.85 + M, dx: rand(-14, 14)});
      }
      const occ = cl.map(c => [c.y - c.ry, c.y + c.ry]).sort((a, b) => a[0] - b[0]);
      const free = []; let cur = top;
      for (const o of occ){ if (o[0] - cur >= gap) free.push([cur, o[0]]); cur = Math.max(cur, o[1]); }
      if (bot - cur >= gap) free.push([cur, bot]);
      if (!free.length) continue;
      if (!free.some(f => this.lastGaps.some(g => f[0] - reach < g[1] && f[1] + reach > g[0]))) continue;
      this.lastGaps = free;
      this.columns.push({x: this.W + 44, passed: false, cl: cl.map(c => Object.assign(this.makeCloud(c.s, c.y), {dx: c.dx}))});
      return;
    }
  }
  newBolt(c){
    const a = rand(0, TAU), segs = 5, pts = [], r0x = c.rx - M - 6, r0y = c.ry - M - 6;
    for (let i = 0; i <= segs; i++){
      const t = i / segs, rx = lerp(r0x, c.rx + 1, t), ry = lerp(r0y, c.ry + 1, t), j = (i > 0 && i < segs) ? rand(-3.2, 3.2) : 0;
      pts.push([Math.cos(a) * rx - Math.sin(a) * j, Math.sin(a) * ry + Math.cos(a) * j]);
    }
    const br = Math.random() < 0.6 ? [pts[2], [pts[2][0] + rand(-6, 6), pts[2][1] + rand(-6, 6)], [pts[2][0] + rand(-9, 9), pts[2][1] + rand(-9, 9)]] : null;
    c.bolts.push({p: pts, br, life: rand(0.07, 0.16)});
    // en la portada la nube de tormenta solo se ve: ahí suena únicamente la música
    if (this.state === 'play' && Math.abs(c.x - this.P.x) < this.W * 0.6){ sfx('zap', 0.5); if (Math.random() < 0.45) this.time.delayedCall(rand(90, 320), () => this.state === 'play' && sfx('thunderNear', 0.9, rand(0.85, 1.1))); }
    if (Math.random() < 0.55){
      const l = this.boltLights.find(l => l.life <= 0) || this.boltLights[(Math.random() * this.boltLights.length) | 0];
      l.ref = c; l.ox = pts[1][0] * 0.6; l.oy = pts[1][1] * 0.6; l.life = l.max = rand(0.08, 0.18);
      l.setColor(0xc8d4ff).setRadius(c.rx * 3.2); l.z = 14; c.fl = 0.08;
    }
  }

  // ---------- bucle ----------
  update(time, delta){
    const dt = Math.min(1 / 30, delta / 1000), P = this.P, gy = this.gy;
    this.titleT += dt;
    this.flashRect.setAlpha(Math.max(0, this.flashRect.alpha - dt * 4));
    for (const p of this.pops){ p.y -= 14 * dt; p.t -= dt; }
    this.pops = this.pops.filter(p => p.t > 0);
    if (this.legNameT > 0) this.legNameT -= dt;
    const st = this.state;
    if (st === 'title' || st === 'map'){
      this.scroll += 30 * dt;
      P.y = gy * 0.52 + Math.sin(this.titleT * 2) * 6; P.ang = Math.cos(this.titleT * 2) * -0.08;
      const c = this.titleCloud; if (c) this.tickCloud(c, c.x, dt, 6);
      if (st === 'map') this.renderMap(dt);
    } else if (st === 'play'){
      this.T += dt;
      const prog = clamp(this.dist / this.legDist, 0, 1), d = Math.min(1, this.d0 + 0.08 * prog);
      this.approach = this.phase === 'air' && this.dist > this.rwB.s - this.W * 0.95;
      this.cruise = lerp(58, 125, d);
      if (this.phase === 'ground') this.speed = Math.min(this.cruise, this.speed + 30 * Math.sqrt(this.perf || 1) * dt);
      else if (this.phase === 'roll') this.speed = Math.max(0, this.speed - 55 * dt);
      else this.speed = lerp(this.speed, this.approach ? this.cruise * 0.72 : this.cruise, Math.min(1, dt * 1.5));
      this.scroll += this.speed * dt; this.dist += this.speed * dt;
      if (this.wet){
        // la intensidad de la lluvia sube y baja durante el tramo
        const I = clamp(this.rainBase * (0.62 + 0.3 * Math.sin(this.T * 0.42 + this.rainPhase) + 0.18 * Math.sin(this.T * 1.17 + this.rainPhase * 2)), 0.12, 1.5);
        if ((this.rainTick -= dt) <= 0){ this.rainTick = 0.35; this.setRain(I); }
        if (this.wetMix) this.applyEnv(this.envA, this.envB, clamp(I * 0.85, 0, 1)); else this.applyEnv(this.envA, this.envB, 1);
      } else this.applyEnv(this.envA, this.envB, (prog - 0.15) / 0.7);
      // relámpagos lejanos en las tormentas
      if (this.cfg.weather !== 'cavok' && this.cfg.weather !== 'rain' && Math.random() < dt * 0.12){ this.flash(this.cfg.time === 'auto' ? 0.12 : 0.22); this.time.delayedCall(rand(400, 1600), () => this.state === 'play' && sfx('thunder', 0.9, rand(0.85, 1.1))); }
      if (this.autoPilot) this.autoFly(dt, gy);
      this.tickFlight(dt, gy);
      if (this.state === 'play') this.tickPlay(dt, d);
    } else if (st === 'arrive'){
      this.arriveT += dt;
      this.speed = 0; P.vy = 0; P.ang = lerp(P.ang, 0, dt * 4);
      // final en Isla de Pascua: amanece sobre los moáis
      if (this.pacific){ this.applyEnv(ENV_BLACK, 3, clamp((this.arriveT - 0.5) / 3, 0, 1)); this.rain.emitting = false; this.rainVeil.setAlpha(0); }
      if (this.arriveT > (this.pacific ? 6 : 2.8)){
        const from = this.trip.leg;
        // si volvió al origen, el tramo queda pendiente; si desvió, los pasajeros siguen viaje
        if (this.altKind !== 'goback' || !this.depOn) this.trip.leg++;
        this.trip.score = this.score;
        if (this.trip.leg >= LEGS){ track('vpa_route_complete', {flight_hours: this.score}); this.state = 'won'; this.overT = 0; this.wonScore = this.score; this.trip = newTrip(); this.saveTrip(); this.rain.emitting = false; }
        else {
          this.saveTrip(); this.rain.emitting = false; this.rainVeil.setAlpha(0);
          this.openMap(from); this.setMarks(this.trip.leg); this.markFrom.x = this.W * 0.62;
        }
      }
    } else if (st === 'over' || st === 'gameover' || st === 'won') this.overT += dt;
    this.render(dt);
  }

  // despegue, vuelo, aproximación y aterrizaje
  tickFlight(dt, gy){
    const P = this.P, GY = gy - 6.7, VR = this.cruise * 0.7, rwA = this.rwA, rwB = this.rwB;
    // el tren se guarda apenas el avión deja el suelo y vuelve a salir en la aproximación
    const gearDown = (this.phase !== 'air') || this.approach;
    this.gear = clamp((this.gear || 0) + (gearDown ? dt * 1.2 : -dt * 2.2), 0, 1);
    if (this.phase === 'ground'){
      P.y = GY; P.vy = 0;
      if (!this.v1Called && this.speed >= VR){ this.v1Called = true; this.pops.push({x: P.x + 4, y: P.y - 16, t: 1.1, s: 'V1'}); sfx('v1'); }
      const tryRot = this.hold && this.T > 0.3;
      P.ang += ((tryRot ? -0.14 : 0) - P.ang) * Math.min(1, dt * 8);
      if (tryRot && this.speed >= VR){ this.phase = 'air'; P.vy = -48 * Math.sqrt(this.perf || 1); this.trail.emitting = true; sfx('despegue'); if (this.hh) this.pops.push({x: P.x + 10, y: P.y - 20, t: 2.2, s: T('hh_pop')}); if (this.godT > 0) this.godArmed = true; }
      else if (tryRot){ this.phase = 'stall'; P.vy = -26; sfx('stall'); }
      else if (this.dist > rwA.s + rwA.len - 12) return this.die('d_overrun');
      return;
    }
    if (this.phase === 'stall'){
      P.vy += 150 * dt; P.y += P.vy * dt; P.ang += (-0.28 - P.ang) * Math.min(1, dt * 4);
      if (P.y >= GY) return this.die('d_stall');
      return;
    }
    if (this.phase === 'roll'){
      P.y = GY; P.vy = 0; P.ang += (0 - P.ang) * Math.min(1, dt * 6);
      if (this.speed <= 0.5) this.arrive();
      return;
    }
    const ap = this.approach;
    if (this.godArmed && this.godT > 0) this.godT = Math.max(0, this.godT - dt);
    if (ap && ((this.trip.buys || {}).autoland || this.autoPilot)){
      // autoland: senda directa al primer cuarto de la pista, enderezando cerca del suelo
      const tgt = rwB.s + rwB.len * 0.25, tt = (tgt - this.dist) / Math.max(20, this.speed), h = GY - P.y;
      let want = tt > 0.25 ? h / tt : 26;
      want = clamp(want, -60, h < 14 ? 26 : 85);
      P.vy = lerp(P.vy, want, Math.min(1, dt * 5));
    } else if (this.hold){
      // hot & high: el empuje disponible cae a medida que se sube
      const pf = this.perf || 1, climbF = pf + (1 - pf) * clamp(P.y / GY, 0, 1);
      P.vy -= (ap ? 300 : 430 * climbF) * dt;
    } else P.vy += (ap ? 210 : 320) * dt;
    P.vy = clamp(P.vy, ap ? -90 : -125, ap ? 110 : 150); P.y += P.vy * dt;
    if (P.y < 8){ P.y = 8; if (P.vy < 0) P.vy = 0; }
    P.ang += (clamp(P.vy / 150 * 0.4, -0.4, 0.4) - P.ang) * Math.min(1, dt * 12);
    if (ap && this.dist > rwB.s + rwB.len - 30) return this.die('d_long');
    if (P.y >= GY){
      const onA = this.dist > rwA.s + 5 && this.dist < rwA.s + rwA.len - 14;
      const onB = this.dist > rwB.s + 6 && this.dist < rwB.s + rwB.len - 30;
      if (onB){
        if (P.vy > HARD_VS) return this.die('d_hard');
        this.phase = 'roll'; this.trail.emitting = false; this.warns = []; this.ra = null;
        const soft = P.vy <= SOFT_VS; this.landBonus = soft ? 100 : 30;
        this.landMsg = {t: 3.2, k: soft ? 'butter' : 'firm', pts: soft ? '+100' : '+30', soft};
        this.smoke.explode(10, P.x - 1, gy - 0.5);
        P.y = GY; P.vy = 0; sfx('touchdown');
      } else if (onA && P.vy < 90){ this.phase = 'ground'; P.y = GY; P.vy = 0; this.trail.emitting = false; }
      else return this.die(this.dist > rwB.s - 260 ? 'd_short' : this.pacific ? 'd_ditch' : 'd_ground');
    }
  }

  tickCloud(c, cx, dt, rate){
    c.fl -= dt;
    for (const b of c.bolts) b.life -= dt;
    c.bolts = c.bolts.filter(b => b.life > 0);
    if (Math.random() < dt * rate) this.newBolt(c);
    c.img.setPosition(cx, c.y);
  }

  // despresurización: después del despegue caen las máscaras; arriba de 10.000 ft el oxígeno baja
  // dispara la despresurización: alarga el tramo 30 s y desvía o vuelve al origen
  startDepress(){
    this.depOn = true; this.depT0 = 0; this.trip.lastDep = this.trip.leg + 1; this.saveTrip();
    const ext = this.cruise * 30, leg = this.trip.leg, from = CITY(leg), to = CITY(leg + 1);
    this.legDist += ext; this.rwB.s += ext;
    // temprano en el vuelo: regreso al origen; más tarde: desvío al aeropuerto más cercano al destino
    if (this.depPlan.at < 0.38){ this.altCity = from; this.altKind = 'goback'; }
    else {
      let best = null, bd = 1e9;
      CITIES.forEach((c, i) => { if (c === from || c === to || i === 13) return; const d = Math.hypot(c.lon - to.lon, c.lat - to.lat); if (d < bd){ bd = d; best = c; } });
      this.altCity = best || from; this.altKind = best ? 'divert' : 'goback';
    }
    this.markTo.setTexture('lm_' + this.altCity.mark).setDisplaySize(...this.markSize[this.altCity.mark]);
    // las columnas que todavía no entraron en pantalla se descartan: las nuevas vienen en el tercio de abajo
    this.columns = this.columns.filter(col => { if (col.x < this.W + 10) return true; col.cl.forEach(c => c.img.destroy()); return false; });
    sfx('whoosh'); sfx('cabin'); this.flash(0.2); this.cameras.main.shake(250, 0.006);
    track('vpa_depressurization', {level: this.cfg.n, outcome: this.altKind, airport: this.altCity.code});
  }
  tickDepress(dt){
    if (this.depPlan && !this.depOn && this.phase === 'air' && !this.approach && this.dist > this.legDist * this.depPlan.at) this.startDepress();
    if (!this.depOn || !this.P.alive) return;
    this.depT0 += dt;
    const P = this.P, line = this.gy * 2 / 3;
    // las máscaras caen recién cuando el avión pasa los 10.000 ft: abajo de esa altura no hacen falta
    if (!this.dep){ if (this.phase === 'air' && P.y < line){ this.dep = {t: 0}; sfx('cabin'); this.time.delayedCall(700, () => this.state === 'play' && sfx('cabin')); } return; }
    this.dep.t += dt;
    const safe = this.god || this.autoPilot || (this.godArmed && this.godT > 0);
    if (this.phase === 'air' && P.y < line){ this.o2 = Math.max(safe ? 30 : 0, this.o2 - 20 * dt); if ((this.dep.beep = (this.dep.beep || 0) - dt) <= 0){ this.dep.beep = 0.9; sfx('cabin', 0.5); } }
    else this.o2 = Math.min(100, this.o2 + 7 * dt);
    // sin oxígeno: la azafata se pone violeta un instante y se abre el expediente
    if (this.o2 <= 0){ if (this.dep.out == null){ this.dep.out = 1.1; this.flash(0.25); } else if ((this.dep.out -= dt) <= 0) this.die('d_hypoxia'); }
    else this.dep.out = null;
  }
  renderDepress(GW, GH, st){
    const s = this.uiS, g = this.depG, show = this.depOn && (st === 'play' || st === 'pause');
    g.clear();
    if (!show){ [this.faImg, this.tFt, this.tO2, this.tDep, this.tDepSub].forEach(o => o.setVisible(false)); return; }
    const t = this.dep ? this.dep.t : this.depT0, U = this.U, ly = this.gy * 2 / 3 * U, above = this.P.y < this.gy * 2 / 3 && st === 'play';
    // línea de 10.000 ft
    const col = above && this.dep ? 0xff2a2a : 0xffb01a, a = above && this.dep ? 0.6 + 0.4 * Math.sin(t * 12) : 0.7;
    g.lineStyle(2 * s, col, a);
    for (let x = 0; x < GW; x += 16 * s){ g.beginPath(); g.moveTo(x, ly); g.lineTo(x + 9 * s, ly); g.strokePath(); }
    this.setT(this.tFt, T('ft10'), GW - 8 * s, ly - 9 * s, above ? RED : ORANGE); this.tFt.setOrigin(1, 0.5);
    const emer = T(this.altKind, {c: cname(this.altCity).toUpperCase()});
    if (!this.dep){
      [this.faImg, this.tO2].forEach(o => o.setVisible(false));
      this.setT(this.tDep, st === 'play' && this.depT0 < 3.2 && (this.depT0 * 4 | 0) % 2 === 0 ? T('depress') : '', GW / 2, GH * 0.3, RED);
      this.setT(this.tDepSub, st === 'play' && this.depT0 < 5 ? emer : '', GW / 2, GH * 0.3 + 26 * s, WHITE);
      return;
    }
    // azafata con la máscara y medidor de O2
    const A = window.TormentaAttendant, pi = Math.min(A.P_STEPS.length - 1, Math.floor(clamp(t / 2.2, 0, 1) * (A.P_STEPS.length - 1) + 0.0001));
    const hyp = clamp((40 - this.o2) / 40, 0, 1), hj = pi === A.P_STEPS.length - 1 ? Math.round(hyp * (A.H_STEPS.length - 1)) : 0;
    const fx = 10 * s, fy = 92 * s;
    this.faImg.setVisible(true).setTexture(`fa_${pi}_${hj}`).setPosition(fx, fy);
    const fw = this.faImg.width, fh = this.faImg.height;
    g.fillStyle(0x0b1026, 0.9); g.fillRect(fx - 3 * s, fy - 3 * s, fw + 6 * s, fh + 6 * s);
    const dying = this.dep.out != null; g.lineStyle((dying ? 3 : 2) * s, dying ? 0xb060ff : 0x5ad0ff, dying ? 0.6 + 0.4 * Math.sin(t * 20) : 1); g.strokeRect(fx - 3 * s, fy - 3 * s, fw + 6 * s, fh + 6 * s);
    // barra de oxígeno vertical, con segmentos de colores
    const bx = fx + fw + 8 * s, bw = 12 * s, by = fy + 14 * s, bh = fh - 14 * s, segs = 10;
    g.fillStyle(0x0b1026, 0.9); g.fillRect(bx - 2 * s, by - 2 * s, bw + 4 * s, bh + 4 * s);
    for (let i = 0; i < segs; i++){
      const on = this.o2 > i * 100 / segs + 1, c2 = i < 3 ? 0xe8342a : i < 6 ? 0xF2BD19 : 0x2ad05a;
      const sy = by + bh - (i + 1) * bh / segs;
      g.fillStyle(on ? c2 : 0x1a2048, on && i < 3 && above ? 0.5 + 0.5 * Math.sin(t * 14) : 1); g.fillRect(bx, sy + 1 * s, bw, bh / segs - 2 * s);
    }
    this.setT(this.tO2, T('o2') + ' ' + Math.ceil(this.o2), bx - 2 * s, fy + 4 * s, this.o2 < 30 ? RED : WHITE); this.tO2.setOrigin(0, 0.5);
    // cartel de alerta los primeros segundos
    const te = this.depT0, alertOn = st === 'play' && te < 3.2 && (te * 4 | 0) % 2 === 0;
    this.setT(this.tDep, alertOn ? T('depress') : '', GW / 2, GH * 0.3, RED);
    this.setT(this.tDepSub, st === 'play' ? (above ? T('depress_sub') : te < 5 ? emer : '') : '', GW / 2, GH * 0.3 + 26 * s, WHITE);
  }
  tickPlay(dt, d){
    this.tickDepress(dt);
    const P = this.P, cfg = this.cfg, n = cfg.n;
    const spawning = this.dist > 420 && this.dist < this.rwB.s - this.W - 140;
    if (cfg.weather !== 'cavok' && spawning && (this.nextCol -= this.speed * dt) <= 0){ this.spawnColumn(d); this.nextCol = lerp(150, 92, d) * rand(0.85, 1.15); }
    const ca = Math.cos(P.ang), sa = Math.sin(P.ang);
    const pts = HIT.map(([x, y]) => [P.x + x * ca - y * sa, P.y + x * sa + y * ca]);
    for (const col of this.columns){
      col.x -= this.speed * dt;
      for (const c of col.cl){
        const cx = col.x + c.dx;
        this.tickCloud(c, cx, dt, 10);
        if (Math.abs(cx - P.x) < c.rx + 16 && pts.some(([px, py]) => { const a = (px - cx) / c.rx, b = (py - c.y) / c.ry; return a * a + b * b < 1; })) return this.die('d_bolt');
      }
      if (!col.passed && col.x + 46 < P.x){ col.passed = true; this.addScore(10); }
    }
    this.columns = this.columns.filter(col => { if (col.x > -90) return true; col.cl.forEach(c => c.img.destroy()); return false; });

    // tráfico: más denso con cielo despejado; desde el nivel 5 también por detrás
    if (n >= 2 && spawning && this.dist > 600 && (this.planeT -= dt) <= 0){
      const k = cfg.special === 'radar' ? 0.36 : cfg.special === 'ra' ? 0.62 : cfg.weather === 'cavok' ? 0.55 : 1;
      this.planeT = lerp(9, 3.2, d) * k * rand(0.8, 1.2);
      const dir = n >= 5 && Math.random() < lerp(0.3, 0.5, d) ? 1 : -1;
      const w = {y: clamp(P.y + rand(-8, 8), this.depOn ? this.gy * 2 / 3 + 10 : 12, this.gy - 12), t: lerp(1.3, 0.85, d), dir, hidden: cfg.special === 'radar' && !(this.trip.buys || {}).radar};
      if ((this.trip.buys || {}).radar) w.t += 0.5;
      if (cfg.special === 'ra'){
        w.cmd = P.y > this.gy * 0.5 ? 'climb' : 'descend';
        w.y = clamp(P.y + (w.cmd === 'climb' ? 5 : -5), 12, this.gy - 12); w.t = 1.6; w.y0 = P.y;
        this.ra = w;
        // TCAS: primero el aviso de tránsito, después la orden de resolución
        sfx('traffic'); this.time.delayedCall(1100, () => { if (this.ra === w && this.state === 'play') sfx(w.cmd); });
      } else if (!w.hidden) sfx('traffic', 0.85);
      this.warns.push(w);
    }
    for (const w of this.warns) if ((w.t -= dt) <= 0){
      const pl = {x: w.dir < 0 ? this.W + 18 : -18, y: w.y, dir: w.dir, passed: false, ra: w.cmd ? w : null,
        img: this.img('enemy', 0, 0, 13).setDisplaySize(30, 12.5).setFlipX(w.dir < 0).setOrigin(w.dir < 0 ? 0.515 : 0.485, 0.535).setLighting(true)};
      this.planes.push(pl);
    }
    this.warns = this.warns.filter(w => w.t > 0);
    const rel = cfg.special === 'radar' || cfg.special === 'ra' ? 2.0 : 2.3;
    for (const p of this.planes){
      p.x += (p.dir < 0 ? -this.speed * rel : this.speed * 1.35) * dt;
      if (!p.wh && Math.abs(p.x - P.x) < 80){ p.wh = true; sfx('whoosh', 0.7); }
      if (pts.some(([px, py]) => px > p.x - 13 && px < p.x + 13 && py > p.y - 2.5 && py < p.y + 4)) return this.die('d_coll');
      const gone = p.dir < 0 ? p.x < P.x - 14 : p.x > P.x + 14;
      if (!p.passed && gone){
        p.passed = true;
        if (Math.abs(p.y - P.y) < 16){ this.addScore(20); this.pops.push({x: P.x, y: P.y - 14, t: 0.9, s: T('nearmiss')}); sfx('casi'); }
        else this.addScore(10);
        if (p.ra){
          const ok = p.ra.cmd === 'climb' ? P.y < p.ra.y0 - 10 : P.y > p.ra.y0 + 10;
          if (ok){ this.addScore(10); this.pops.push({x: P.x, y: P.y + 14, t: 0.9, s: T('ra_ok')}); }
          if (this.ra === p.ra){ this.ra = null; sfx('clear'); }
        }
      }
    }
    this.planes = this.planes.filter(p => { if (p.x > -40 && p.x < this.W + 40) return true; p.img.destroy(); return false; });
    const tb = this.tbPlan, early = this.dist < this.rwB.s - this.W - 100;
    if (tb && !tb.on && tb.k < tb.seq.length){
      if (tb.wait > 0) tb.wait -= dt;
      else if (early && this.dist >= tb.start && this.boards.every(b => b.x < this.W - 10)){
        const [w, h] = tb.sizes[tb.k];
        this.tbImg.setTexture('tb' + tb.k).setDisplaySize(w, h).x = this.W + 40 + w / 2;
        this.tbLit.setTexture('tbL' + tb.k).setDisplaySize(w, h);
        tb.on = true; this.nextBoard = Math.max(this.nextBoard, 200);
      }
    }
    if (early && !(tb && tb.on) && (this.nextBoard -= this.speed * dt) <= 0){
      const b = this.boards.find(b => b.x < -40); if (b) b.x = this.W + 40;
      this.nextBoard = rand(380, 620);
    }
  }

  // ---------- dibujo ----------
  render(dt){
    const P = this.P, W = this.W, gy = this.gy, t = this.titleT, st = this.state;
    for (const s of this.strips){ const off = ((this.scroll * s.f) % PW + PW) % PW; s.arr.forEach((o, i) => o.x = i * PW - off); }
    const moving = st === 'play' || st === 'arrive' ? this.speed : 30;
    for (const o of this.far){ o.x -= moving * o.sp * dt; if (o.x < -60){ o.x = W + 60; o.y = rand(10, gy * 0.6); } }
    const inLeg = st === 'play' || st === 'arrive' || st === 'over' || st === 'pause' || st === 'gameover';
    if (inLeg){
      this.markFrom.x = W * 0.62 - this.dist * 0.25;
      const mt = W * 0.62 + Math.max(-60, this.legDist - this.dist) * 0.25, kk = clamp((this.dist - this.rwB.s) / 80, 0, 1);
      this.markTo.x = lerp(mt, Math.min(mt, W - this.markTo.displayWidth / 2 - 6), kk);   // al llegar, el ícono queda entero en pantalla
      this.markTo.setVisible(this.markTo.x < W + 80);
    } else this.markTo.setVisible(false);
    this.markFrom.setVisible(this.markFrom.x > -80 && !(this.pacific && inLeg));
    // carteles: en tierra a la vera del camino; en el Pacífico, sobre barcos
    const pac = this.pacific && inLeg;
    this.boards.forEach((b, i) => {
      if (b.x > -40) b.x -= moving * 0.95 * dt;
      const by = pac ? gy - 4 : gy + 1.5;
      b.y = by;
      const n = this.boardsN[i], gl = this.boardsG[i], a = clamp(this.dark * 1.3 - 0.15, 0, 1);
      n.x = b.x; n.y = by; n.setAlpha(a);
      gl.setPosition(b.x, by - this.bbSize[1] + 10).setDisplaySize(this.bbSize[0] * 1.5, 26).setAlpha(a * 0.35);
      const sh = this.ships[i]; sh.setVisible(pac).setPosition(b.x + 6, gy + 6 + Math.sin(t * 1.5 + i) * 0.4);
      this.shipLights[i].setVisible(pac).setPosition(b.x + 6 + 33, gy - 5.5).setAlpha(0.6 + 0.4 * Math.sin(t * 3 + i));
    });
    { const tb = this.tbPlan, ti = this.tbImg, w = ti.displayWidth;
      if (ti.x > -w / 2 - 20) ti.x -= moving * 0.95 * dt;
      if (tb && tb.on && ti.x < -w / 2 - 10){ tb.on = false; tb.k++; tb.wait = rand(5, 8); ti.x = -9999; }
      const a = clamp(this.dark * 1.3 - 0.15, 0, 1), vis = !!tb && ti.x > -w / 2 - 10;
      ti.setVisible(vis); this.tbLit.setVisible(vis).setPosition(ti.x, ti.y).setAlpha(a);
      this.tbGlow.setVisible(vis).setPosition(ti.x, ti.y - ti.displayHeight + 10).setDisplaySize(w * 1.2, 26).setAlpha(a * 0.35); }
    this.drawAirfield(inLeg, t);

    const px = st === 'title' || st === 'map' ? W * 0.3 : P.x;
    this.player.setPosition(px, P.y).setRotation(P.ang);
    const ca = Math.cos(P.ang), sa = Math.sin(P.ang), at = (lx, ly) => [px + lx * ca - ly * sa, P.y + lx * sa + ly * ca];
    const [ex, ey] = at(-5, 3.6); this.trail.setPosition(ex, ey);
    const [sx, sy] = at(-13.5, -5.4); this.strobe.setPosition(sx, sy).setAlpha(P.alive && (t * 1.1) % 1 < 0.06 ? 1 : 0);
    // luz roja de navegación en la punta del ala cercana (izquierda)
    const [nx, ny] = at(-6.4, 2.9); this.navLight.setPosition(nx, ny).setAlpha(P.alive ? 0.55 + 0.35 * Math.sin(t * 9) : 0);
    // faro de aterrizaje: apagado con cielo CAVOK; con mal tiempo se enciende y, si da contra una nube, la ilumina con un reflejo
    const lightsOn = P.alive && inLeg, beamOn = lightsOn && this.cfg && this.cfg.weather !== 'cavok', dk = this.dark;
    const [bx, by2] = at(14, 1.2); this.beam.setPosition(bx, by2).setRotation(P.ang).setAlpha(beamOn ? 0.15 + 0.5 * dk : 0);
    const [lx, ly] = at(34, 3); this.noseLight.setPosition(lx, ly).setIntensity(beamOn ? 0.3 + 1.6 * dk : 0);
    let hit = null;
    if (beamOn){
      const dx = Math.cos(P.ang), dy = Math.sin(P.ang);
      for (let d = 6; d <= 72 && !hit; d += 3){
        const rx0 = bx + dx * d, ry0 = by2 + dy * d;
        for (const col of this.columns){ for (const c of col.cl){
          const cx = col.x + c.dx, a = (rx0 - cx) / c.rx, b = (ry0 - c.y) / c.ry;
          if (a * a + b * b < 1){ hit = {x: rx0, y: ry0, d, c}; break; }
        } if (hit) break; }
      }
    }
    if (hit){
      const k = 1 - hit.d / 80, s2 = hit.c.ry * (1.1 + 0.4 * k);
      this.beamHit.setPosition(hit.x, hit.y).setDisplaySize(s2 * 1.5, s2).setAlpha((0.35 + 0.45 * dk) * k * (0.9 + 0.1 * Math.sin(t * 30)));
      this.noseLight.setPosition(hit.x - 4, hit.y).setIntensity(0.8 + 2.4 * dk * k).setRadius(hit.c.rx * 2.2);
    } else { this.beamHit.setAlpha(0); this.noseLight.setRadius(75); }
    this.selfLight.setPosition(px - 2, P.y - 9).setIntensity(lightsOn ? 1.5 * dk : 0);
    const gg = this.gearG; gg.clear();
    const gk = (st === 'title' || st === 'map') ? 0 : (this.gear || 0);
    if (P.alive && gk > 0.02){
      const strut = (lx2, y0, len) => { const [a1, b1] = at(lx2, y0), [a2, b2] = at(lx2, y0 + len * gk); gg.lineStyle(0.7, 0x9aa0aa, 1); gg.lineBetween(a1, b1, a2, b2); return [a2, b2]; };
      const [mx, my] = strut(-0.5, 2.0, 3.6), [nx2, ny2] = strut(10, 2.0, 3.2);
      gg.fillStyle(0x1a1c22, 1); gg.fillCircle(mx - 0.7, my, 1.15 * gk); gg.fillCircle(mx + 0.7, my, 1.15 * gk); gg.fillCircle(nx2, ny2, 0.85 * gk);
      gg.fillStyle(0x8a8e98, 1); gg.fillCircle(mx - 0.7, my, 0.45 * gk); gg.fillCircle(mx + 0.7, my, 0.45 * gk); gg.fillCircle(nx2, ny2, 0.32 * gk);
    }
    const alt = clamp((gy - P.y) / gy, 0, 1);
    this.shadow.setPosition(px, gy + 2).setDisplaySize(34 * (1 - alt * 0.5), 4).setAlpha(P.alive ? 0.45 * (1 - alt * 0.8) : 0);

    const g = this.bolts; g.clear();
    const allClouds = [];
    if (this.titleCloud) allClouds.push([this.titleCloud, this.titleCloud.x]);
    for (const col of this.columns) for (const c of col.cl) allClouds.push([c, col.x + c.dx]);
    for (const [c, cx] of allClouds){
      c.img.x = cx;
      for (const b of c.bolts) this.drawBolt(g, cx, c.y, b);
      for (let i = 0; i < 7; i++) if (Math.random() < 0.55){
        const a = rand(0, TAU); g.fillStyle(Math.random() < 0.5 ? 0xfff0a0 : 0xb0c4ff, 0.9); g.fillCircle(cx + Math.cos(a) * c.rx, c.y + Math.sin(a) * c.ry, 0.45);
      }
    }
    for (const l of this.boltLights){
      if (l.life > 0){
        l.life -= dt;
        if (l.ref){ const cx = l.ref === this.titleCloud ? l.ref.x : l.ref.img.x; l.setPosition(cx + l.ox, l.ref.y + l.oy); if (!l.ref.img.active) l.life = 0; }
        l.setIntensity((l.ref ? 2.8 : 3) * Math.max(0, l.life / l.max) * (0.7 + Math.random() * 0.3));
      } else l.setIntensity(0);
    }
    this.planes.forEach((p, i) => {
      p.img.setPosition(p.x, p.y);
      const l = this.planeLights[i]; if (l) l.setPosition(p.x + p.dir * 16, p.y + 1).setIntensity(1.4 + 0.4 * Math.sin(t * 20));
    });
    for (let i = this.planes.length; i < this.planeLights.length; i++) this.planeLights[i].setIntensity(0);
    for (const p of this.planes){
      const lx2 = p.x + p.dir * 14.6;
      g.fillStyle(0xfff6d8, 0.35 + 0.25 * Math.sin(t * 20)); g.fillCircle(lx2, p.y + 0.9, 3.2);
      g.fillStyle(0xffffff, 0.9); g.fillCircle(lx2, p.y + 0.9, 0.9);
    }
    // avisos de tráfico (no hay con el radar inoperativo)
    const wg = this.warnG; wg.clear();
    for (const w of this.warns){
      if (w.hidden) continue;
      const pulse = 0.5 + 0.5 * Math.sin(w.t * 30), sd = w.dir < 0 ? 1 : -1, x = w.dir < 0 ? W - 10 : 10, y = w.y;
      wg.fillStyle(0xff2020, 0.18 * pulse); wg.fillCircle(x, y - 5, 13);
      if (pulse > 0.3){
        wg.fillStyle(0xff2a2a, 1); wg.fillTriangle(x - 7 * sd, y, x + 2 * sd, y - 5, x + 2 * sd, y + 5);
        wg.fillCircle(x + sd, y - 12, 5.4); wg.fillStyle(0xffffff, 1);
        wg.fillRect(x + sd - 0.7, y - 15.6, 1.4, 4.4); wg.fillCircle(x + sd, y - 9.4, 0.8);
      }
    }
    if ((st === 'title' || st === 'map') && Math.random() < dt * 0.4) this.flash(0.18);
    this.uiDt = dt; this.renderUI();
  }

  drawAirfield(inLeg, t){
    const g = this.rwG, gl = this.rwGlow, P = this.P, gy = this.gy, W = this.W, k = this.amb ? Math.min(1, (this.amb[0] + this.amb[1] + this.amb[2]) / 2.4) : 1;
    g.clear(); gl.clear();
    const sh = (hex, f = k) => { const r = (hex >> 16) & 255, gg = (hex >> 8) & 255, b = hex & 255; return ((r * f) << 16) | ((gg * f) << 8) | (b * f | 0); };
    const rws = inLeg ? [this.rwA, this.rwB] : [];
    this.airports.forEach((a, i) => {
      const rw = rws[i], x = rw ? P.x + (rw.s + (i === 0 ? 10 : rw.len - 60) - this.dist) : -999;
      a.b.x = a.l.x = x; a.l.setAlpha(0.25 + 0.75 * this.dark);
    });
    for (const [i, rw] of rws.entries()){
      const x0 = P.x + (rw.s - this.dist), x1 = x0 + rw.len;
      if (x1 < -120 || x0 > W + 160) continue;
      // en el Pacífico, la pista está en una franja de tierra
      if (this.pacific){ g.fillStyle(sh(0x4e7a3e), 1); g.fillRect(x0 - (i ? 90 : 120), gy - 0.6, rw.len + 210, GROUND + 2); g.fillStyle(sh(0x6a9a52), 1); g.fillRect(x0 - (i ? 90 : 120), gy - 0.6, rw.len + 210, 0.6); }
      if (x1 < -20 || x0 > W + 60) continue;
      g.fillStyle(sh(0x34373e), 1); g.fillRect(x0, gy - 0.3, rw.len, 4);
      g.fillStyle(sh(0x5a5e66), 1); g.fillRect(x0, gy - 0.3, rw.len, 0.5);
      g.fillStyle(sh(0xe8eaee), 1);
      for (let xx = x0 + 14; xx < x1 - 14; xx += 9) g.fillRect(xx, gy + 1.6, 4.5, 0.45);
      for (const e of [x0 + 2, x1 - 10]) for (let k2 = 0; k2 < 4; k2++) g.fillRect(e, gy + 0.4 + k2 * 0.8, 8, 0.4);
      const a = 0.35 + 0.65 * this.dark;
      for (let xx = x0 + 4; xx < x1; xx += 10){ gl.fillStyle(0xfff4d8, a); gl.fillCircle(xx, gy - 0.6, 0.55 + this.dark * 0.6); }
      for (let k2 = 0; k2 < 3; k2++){ gl.fillStyle(0x3aff6a, a); gl.fillCircle(x0 + 0.8, gy - 0.6, 0.9 + this.dark); gl.fillStyle(0xff3030, a); gl.fillCircle(x1 - 0.8, gy - 0.6, 0.9 + this.dark); }
      if (i === 1){
        const seq = Math.floor((t * 8) % 7);
        for (let k2 = 1; k2 <= 6; k2++){
          const xx = x0 - k2 * 9; g.fillStyle(sh(0x4a4e56), 1); g.fillRect(xx - 0.2, gy - 3, 0.4, 3);
          gl.fillStyle(0xffffff, (6 - k2 === seq ? 1 : 0.35) * a); gl.fillCircle(xx, gy - 3, 0.7 + this.dark * (6 - k2 === seq ? 2.2 : 0.6));
        }
      }
    }
  }

  drawBolt(g, cx, cy, b){
    const line = (pts, w, col, a) => { g.lineStyle(w, col, a); g.beginPath(); g.moveTo(cx + pts[0][0], cy + pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(cx + pts[i][0], cy + pts[i][1]); g.strokePath(); };
    for (const [w, col, a] of [[4, 0x6a80ff, 0.25], [2, 0xffe680, 0.75], [0.7, 0xffffff, 1]]){ line(b.p, w, col, a); if (b.br) line(b.br, w * 0.7, col, a); }
  }

  renderUI(){
    const GW = this.scale.width, GH = this.scale.height, s = this.uiS, st = this.state, t = this.titleT;
    const blink = r => (t * r) % 1 < 0.62;
    const inLeg = st === 'play' || st === 'pause' || st === 'over' || st === 'arrive';
    this.setT(this.tScore, inLeg ? String(this.score) : '', GW / 2, 6 * s);
    this.setT(this.tHrs, inLeg ? T('hrs') : '', GW / 2, 6 * s + this.tScore.displayHeight - 2 * s);
    this.setT(this.tBest, inLeg ? T('best', {n: this.best}) : '', GW - 12 * s, 12 * s); this.tBest.setOrigin(1, 0);
    this.setT(this.tCashHud, inLeg ? money(this.cash) : '', GW - 12 * s, 12 * s + this.tBest.displayHeight + 4 * s, GREEN); this.tCashHud.setOrigin(1, 0);
    const godTemp = !this.god && this.godArmed && this.godT > 0 && st === 'play';
    this.setT(this.tGod, (this.god && (inLeg || st === 'title' || st === 'map')) || godTemp ? (godTemp ? T('godt', {n: Math.ceil(this.godT)}) : T('god')) : '', st === 'title' ? GW / 2 : 70 * s, st === 'title' ? GH * 0.02 : 30 * s, GREEN);
    // vidas
    this.livesIcons.forEach((o, i) => { o.setVisible(inLeg).setPosition(16 * s + i * 20 * s, 18 * s).setTexture(i < this.trip.files || (st === 'over' && i < this.fileNo) ? 'folderOn' : 'folderOff'); });
    // barra de ruta
    const hg = this.hud; hg.clear();
    const leg = this.trip.leg;
    this.hudPlane.setVisible(inLeg);
    if (inLeg){
      const x0 = GW * 0.3, x1 = GW * 0.7, y = 72 * s, pr = clamp(this.dist / this.legDist, 0, 1);
      hg.fillStyle(0x0a0c22, 0.55); hg.fillRoundedRect(x0 - 4 * s, y - 4 * s, x1 - x0 + 8 * s, 8 * s, 4 * s);
      hg.fillStyle(0xF2BD19, 1); hg.fillRoundedRect(x0, y - 1.6 * s, Math.max(3 * s, (x1 - x0) * pr), 3.2 * s, 1.6 * s);
      hg.fillStyle(0xffffff, 0.45); for (let xx = x0 + (x1 - x0) * pr + 6 * s; xx < x1; xx += 7 * s) hg.fillCircle(xx, y, 1 * s);
      this.hudPlane.setPosition(x0 + (x1 - x0) * pr, y);
      this.setT(this.tFromC, CITY(leg).code, x0 - 9 * s, y); this.tFromC.setOrigin(1, 0.5);
      this.setT(this.tToC, (this.altCity || CITY(leg + 1)).code, x1 + 9 * s, y, this.altCity ? ORANGE : WHITE); this.tToC.setOrigin(0, 0.5);
    } else { this.tFromC.setVisible(false); this.tToC.setVisible(false); }

    let dim = 0, top = '', title = '', cta = '', sub = '', mid = '', midCols = RED, pts = '', rec = '', info = '', nw = '', arrA = '', arrC = '', lives = '';
    if (st === 'title'){
      dim = 0.15; top = T('tag'); title = T('t1');
      const resume = this.trip.leg > 0;
      cta = blink(1.5) ? (resume ? T('resume') : T('start')) : '';
      sub = resume ? T('next', {c: cname(CITY(this.trip.leg + 1))}) : T('controls');
      info = this.best ? T('best', {n: this.best}) : '';
      nw = resume ? T('newtrip') : '';
    } else if (st === 'play'){
      if (this.phase === 'ground') sub = this.speed >= this.cruise * 0.7 ? (blink(3) ? T('v1hold') : '') : T('accel');
      else if (this.phase === 'stall') sub = T('slow');
      else if (this.approach) sub = (this.trip.buys || {}).autoland || this.autoPilot ? T('i_autoland') : T('land');
      else if (this.dist < 700 && leg === 0 && blink(2)) sub = T('hold');
    } else if (st === 'pause'){
      dim = this.quitAsk ? 0.7 : 0.55; mid = this.quitAsk ? '' : T('pause'); midCols = WHITE; cta = this.quitAsk ? '' : T('tapresume');
    } else if (st === 'arrive'){
      if (this.arriveT > 0.4){ arrA = this.altCity ? T('div_land') : T('welcome'); arrC = cname(this.altCity || CITY(leg + 1)).toUpperCase(); }
    } else if (st === 'over' && this.overT > 0.35){
      dim = 0.5; mid = T(this.deathKey); pts = T('points', {n: this.score});
      rec = this.newBest ? (blink(3) ? T('record') : '') : '';
      lives = this.insured ? T('insured') : T('lives', {n: this.trip.files});
      info = `${cname(CITY(leg))} > ${cname(CITY(leg + 1))}`;
      cta = this.overT > 0.7 && blink(1.5) ? T('retry') : '';
    } else if (st === 'gameover' && this.overT > 0.35){
      dim = 0.65; mid = T('gameover'); pts = T('points', {n: this.score}); rec = this.newBest ? T('record') : '';
      info = T(this.deathKey); cta = this.overT > 0.9 && blink(1.5) ? T('tomenu') : '';
    } else if (st === 'won'){
      dim = 0.55; mid = T('won'); midCols = GOLD; pts = T('points', {n: this.wonScore}); cta = this.overT > 0.9 && blink(1.5) ? T('tomenu') : '';
    }
    this.dim.setAlpha(dim);
    this.setT(this.tLogoA, st === 'title' ? 'AVIACIONLINE' : '', GW / 2, GH * 0.07 + 18 * s);
    const ty = GH * 0.07 + 50 * s + Math.sin(t * 2) * 3 * s;
    this.setT(this.tTitle, title, GW / 2, ty);
    this.setT(this.tTitle2, title ? T('t2') : '', GW / 2, ty + this.tTitle.displayHeight - 4 * s);
    this.setT(this.tTop, top, GW / 2, ty + this.tTitle.displayHeight + this.tTitle2.displayHeight + 4 * s);
    const fault = st === 'over' || st === 'gameover', portraitUI = GH > GW;
    const cxF = fault && !portraitUI ? GW * 0.34 : GW / 2, yM = fault ? GH * 0.14 : GH * 0.24, yP = fault ? GH * 0.14 + 46 * s : GH * 0.38;
    this.setT(this.tMid, mid, cxF, yM, midCols);
    this.setT(this.tPts, pts, cxF, yP);
    this.setT(this.tRec, rec, cxF, yP + 28 * s);
    this.setT(this.tLives, lives, cxF, yP + 46 * s);
    this.setT(this.tInfo, info, cxF, st === 'title' ? GH * 0.84 : yP + 66 * s);
    // ¿sabías que? según el error, con enlace a la nota si existe
    const tk = fault && this.overT > 0.6 ? DEATH_TOPIC[this.deathKey] : null, tUrl = tk ? notaUrl(tk) : '';
    if (tk){
      const tw = portraitUI ? GW * 0.88 : GW * 0.56;
      this.setT(this.tTip, this.wrapTo(this.tTip, T('learn') + ' ' + T('L_' + tk), tw), cxF, yP + 84 * s, STEEL); this.tTip.setAlign('center');
      this.setT(this.tTipMore, tUrl ? T('more') : '', cxF, yP + 88 * s + this.tTip.displayHeight, GOLD);
      this.tipBox = tUrl ? (() => { const b = this.tTip.getBounds(), c = this.tTipMore.getBounds(); return {x: Math.min(b.x, c.x), y: b.y, w: Math.max(b.width, c.width), h: c.bottom - b.y, url: tUrl, topic: tk}; })() : null;
    } else { this.tTip.setVisible(false); this.tTipMore.setVisible(false); this.tipBox = null; }
    this.setT(this.tCta, cta, cxF, st === 'title' ? GH * 0.64 : fault ? (portraitUI ? GH * 0.94 : GH * 0.8) : GH * 0.64);
    if (st === 'over') this.tickPeek(this.uiDt || 1 / 60);
    else if (st !== 'map' && !this.gestOpen){ this.peekImg.setVisible(false); this.tPeek.setVisible(false); }
    if (fault && this.insp.visible){ const now = performance.now(); const dtI = Math.min(0.1, (now - (this.inspLast || now)) / 1000); this.inspLast = now; this.renderInspector(dtI, GW, GH); } else this.inspLast = 0;
    this.setT(this.tSub, sub, GW / 2, st === 'title' ? GH * 0.64 + 32 * s : GH * 0.3);
    this.setT(this.tNew, nw, GW / 2, GH * 0.64 + 58 * s);
    // pausa: botón para volver al menú principal y su confirmación
    { const qg = this.quitG; qg.clear(); this.bQuit = this.bYes = this.bNo = null;
      const box = (o, col, minW = 0) => { const b = o.getBounds(), pad = 12 * s, w = Math.max(b.width + pad * 2, minW), B = {x: b.centerX - w / 2, y: b.y - pad * 0.6, w, h: b.height + pad * 1.2};
        qg.lineStyle(2 * s, col, 0.85); qg.strokeRoundedRect(B.x, B.y, B.w, B.h, 8 * s); return B; };
      const ask = st === 'pause' && this.quitAsk;
      if (st === 'pause' && !ask){ this.setT(this.tQuit, T('quit'), GW / 2, GH * 0.64 + 70 * s, GOLD); this.bQuit = box(this.tQuit, 0xF2BD19); } else this.tQuit.setVisible(false);
      if (ask){
        const tw = Math.min(GW * 0.9, 420 * s);
        this.setT(this.tAsk, this.wrapTo(this.tAsk, T('quitAsk'), tw), GW / 2, GH * 0.3); this.tAsk.setAlign('center');
        const nf = this.trip.files + 1;
        this.setT(this.tAskSub, this.wrapTo(this.tAskSub, nf >= MAX_LIVES ? T('quitLast') : T('quitSub', {n: nf}), tw), GW / 2, GH * 0.3 + this.tAsk.displayHeight + 10 * s, nf >= MAX_LIVES ? ORANGE : WHITE); this.tAskSub.setAlign('center');
        const yb = GH * 0.3 + this.tAsk.displayHeight + this.tAskSub.displayHeight + 44 * s, gap = Math.min(GW * 0.16, 90 * s);
        this.setT(this.tYes, T('yes'), GW / 2 - gap, yb); this.setT(this.tNo, T('no'), GW / 2 + gap, yb);
        this.bYes = box(this.tYes, 0x2ad05a, 96 * s); this.bNo = box(this.tNo, 0xe8342a, 96 * s);
      } else { this.tAsk.setVisible(false); this.tAskSub.setVisible(false); this.tYes.setVisible(false); this.tNo.setVisible(false); }
      // portada: botón para volver al home de Aviacionline, arriba a la izquierda
      this.bHome = null;
      if (st === 'title' && !this.volOpen){
        this.setT(this.tHome, T('home'), 0, 0, WHITE); this.tHome.setOrigin(0, 0).setPosition(16 * s, 14 * s);
        const b = this.tHome.getBounds(), pad = 8 * s; this.bHome = {x: b.x - pad, y: b.y - pad * 0.6, w: b.width + pad * 2, h: b.height + pad * 1.2};
        qg.fillStyle(0x0a0c22, 0.45); qg.fillRoundedRect(this.bHome.x, this.bHome.y, this.bHome.w, this.bHome.h, 6 * s);
        qg.lineStyle(1.5 * s, 0xffffff, 0.75); qg.strokeRoundedRect(this.bHome.x, this.bHome.y, this.bHome.w, this.bHome.h, 6 * s);
      } else this.tHome.setVisible(false);
    }
    this.setT(this.tArrive, arrA, GW / 2, GH * 0.2);
    this.setT(this.tArriveCity, arrC, GW / 2, GH * 0.2 + 20 * s);
    this.setT(this.tPay, st === 'arrive' && this.arriveT > 0.6 ? T('paid') + ' +' + money(this.legPaid) : '', GW / 2, GH * 0.2 + 20 * s + this.tArriveCity.displayHeight + 8 * s, GREEN);
    if (arrC) this.tArriveCity.setAlpha(Math.min(1, (this.arriveT - 0.4) * 3));
    if (document.title.indexOf(T('doc')) !== 0) document.title = T('doc') + ' · Aviacionline';
    // selector de idioma
    this.tLang.forEach((tt, i) => {
      if (st !== 'title'){ tt.setVisible(false); return; }
      const on = LANGS[i] === LANG;
      this.setT(tt, LANGS[i].toUpperCase(), GW / 2 + (i - 1) * 64 * s, GH * 0.905, on ? GOLD : WHITE); tt.setAlpha(on ? 1 : 0.55);
    });
    // música: interruptor en la portada y volumen según la pantalla
    this.setT(this.tMusic, st === 'title' && !this.volOpen ? `${T('music')}: ${VOL.get('master')}/10` : '', GW / 2, GH * 0.955, MUSIC.on ? GOLD : WHITE);
    if (st === 'title') this.tMusic.setAlpha(MUSIC.on ? 1 : 0.55);
    // botón de parlante en el mapa y en la pausa
    const sb = (st === 'map' && !this.shopOpen && !this.gestOpen) || st === 'pause', bs = Math.round(28 * s);
    this.sndBtn.setVisible(sb && !this.volOpen).setDisplaySize(bs, bs).setPosition(GW - 12 * s, st === 'pause' ? 54 * s : 10 * s).setAlpha(MUSIC.on ? 1 : 0.45);
    this.renderDepress(GW, GH, st);
    this.renderPilot(this.uiDt || 1 / 60, GW, GH, this.autoPilot && (st === 'play' || st === 'arrive'));
    // botón de pausa durante el vuelo, al lado de los expedientes
    const pb = this.pauseBtn; pb.clear();
    if (st === 'play'){
      const bx = 16 * s + 3 * 20 * s + 2 * s, by = 9 * s, bw = 20 * s, bh = 18 * s;
      pb.setVisible(true).fillStyle(0x0b1026, 0.55).fillRoundedRect(bx, by, bw, bh, 4 * s).lineStyle(1.5 * s, 0xffffff, 0.8).strokeRoundedRect(bx, by, bw, bh, 4 * s);
      pb.fillStyle(0xffffff, 0.95).fillRect(bx + 6 * s, by + 4 * s, 3 * s, bh - 8 * s).fillRect(bx + bw - 9 * s, by + 4 * s, 3 * s, bh - 8 * s);
      this.pauseBox = {x: bx - 10 * s, y: 0, w: bw + 20 * s, h: by + bh + 10 * s};
    } else { pb.setVisible(false); this.pauseBox = null; }
    if (sb && this.ui.getIndex && this.ui.getIndex(this.sndBtn) < this.ui.length - 1) this.ui.bringToTop(this.sndBtn);
    if (this.volOpen){ this.volC.setVisible(true); this.renderVol(); }
    { const P = this.P, ph = this.phase, lv = st === 'play' && P && P.alive ? (ph === 'ground' ? 0.16 : ph === 'air' ? 0.22 : 0.12) : st === 'arrive' ? 0.05 : 0;
      if (lv !== this._eng){ this._eng = lv; SFX.engine(lv); } }
    MUSIC.special(this.autoPilot && (st === 'play' || st === 'arrive' || st === 'pause') ? 'tango.mp4' : null);
    MUSIC.level(st === 'pause' ? 0.15 : st === 'play' || st === 'arrive' ? 0.5 : st === 'gameover' ? 0.25 : 0.38);
    MUSIC.tick(1 / 60);
    // nombre del nivel especial al despegar
    this.setT(this.tLevelName, st === 'play' && this.legNameT > 0 ? this.legName : '', GW / 2, GH * 0.2, GOLD);
    if (this.legNameT > 0) this.tLevelName.setAlpha(Math.min(1, this.legNameT));
    // indicador de velocidad con V1
    const ig = this.iasG; ig.clear();
    if (st === 'play' && (this.phase === 'ground' || this.phase === 'stall')){
      const V1 = this.cruise * 0.7, frac = clamp(this.speed / (V1 * 1.3), 0, 1), bw = Math.min(GW * 0.6, 300 * s), bx = GW / 2 - bw / 2, by = GH * 0.3 + 34 * s, bh = 9 * s;
      ig.fillStyle(0x0a0c22, 0.7); ig.fillRect(bx - 3 * s, by - 3 * s, bw + 6 * s, bh + 6 * s);
      ig.fillStyle(this.speed >= V1 ? 0x3ad06a : 0xff8a1a, 1); ig.fillRect(bx, by, bw * frac, bh);
      for (let k = 1; k < 13; k++){ ig.fillStyle(0x0a0c22, 0.6); ig.fillRect(bx + bw * k / 13, by, 1.2 * s, bh); }
      const vx = bx + bw / 1.3; ig.fillStyle(0xffffff, 1); ig.fillRect(vx - 1.5 * s, by - 6 * s, 3 * s, bh + 12 * s);
      this.setT(this.tV1, 'V1', vx, by - 22 * s);
      this.setT(this.tIAS, `IAS ${Math.round(this.speed / V1 * 140)} KT`, GW / 2, by + bh + 8 * s);
    } else { this.tV1.setVisible(false); this.tIAS.setVisible(false); }
    // orden TCAS (Resolution Advisory)
    const ra = this.ra;
    this.setT(this.tRA, st === 'play' && ra ? T(ra.cmd) : '', GW / 2, GH * 0.42, ra && ra.cmd === 'climb' ? GREEN : RED);
    if (ra) this.tRA.setAlpha(0.55 + 0.45 * Math.abs(Math.sin(t * 6)));
    // veredicto de la toma
    const lm = this.landMsg;
    if (lm && lm.t > 0 && (st === 'play' || st === 'arrive')){
      lm.t -= 1 / 60;
      this.setT(this.tLand, T(lm.k), GW / 2, GH * 0.34, lm.soft ? GOLD : ORANGE);
      this.setT(this.tLandPts, lm.pts, GW / 2, GH * 0.34 + this.tLand.displayHeight + 6 * s);
      const a = Math.min(1, lm.t * 2); this.tLand.setAlpha(a); this.tLandPts.setAlpha(a);
    } else { this.tLand.setVisible(false); this.tLandPts.setVisible(false); }
    if (st === 'play' && this.approach){
      const fpm = Math.round(this.P.vy * 9) * 10, vy = this.P.vy;
      this.setT(this.tVS, `V/S ${fpm > 0 ? '-' : '+'}${Math.abs(fpm)} FPM`, this.P.x * this.U, (this.P.y - 20) * this.U, vy <= SOFT_VS ? GREEN : vy <= HARD_VS ? ORANGE : RED);
    } else this.tVS.setVisible(false);
    this.popTexts = this.popTexts || [];
    while (this.popTexts.length < this.pops.length){ const tt = this.add.text(0, 0, '', {fontFamily: FONT, fontSize: Math.round(10 * s) + 'px', color: '#ffe14a', padding: {x: 3, y: 3}}).setOrigin(0.5).setStroke('#0a0c22', 3 * s).setShadow(1, 2, '#1830c8', 0, true, true); this.ui.add(tt); this.popTexts.push(tt); }
    this.popTexts.forEach((tt, i) => { const p = this.pops[i]; if (!p){ tt.setVisible(false); return; } tt.setVisible(true).setText(plain(p.s)).setPosition(clamp(p.x * this.U, tt.width / 2 + 4, GW - tt.width / 2 - 4), p.y * this.U).setAlpha(Math.min(1, p.t * 2)); });
  }
}

// ---------- arranque ----------
function size(){ return [Math.max(200, window.innerWidth || 360), Math.max(200, window.innerHeight || 640)]; }
let game;
const LOGOS = {};
const loadImg = (src) => new Promise(r => { if (!src) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const boot = () => {
  const [cw, ch] = size();
  game = new Phaser.Game({
    type: Phaser.WEBGL, parent: 'game', backgroundColor: '#0b1026',
    scale: {mode: Phaser.Scale.NONE, width: Math.round(cw * DPR), height: Math.round(ch * DPR), zoom: 1 / DPR},
    render: {antialias: true, maxLights: 14}, input: {activePointers: 2}, banner: false, scene: [Sigmet],
  });
};
const L0 = window.TORMENTA_LOGOS || {};
Promise.all([
  document.fonts && document.fonts.load ? Promise.race([document.fonts.load('16px "Arcade"'), new Promise(r => setTimeout(r, 2500))]).catch(() => 0) : 0,
  loadImg(L0.light).then(i => { LOGOS.logoLight = i; }), loadImg(L0.dark).then(i => { LOGOS.logoDark = i; }),
  loadImg(window.TormentaPilot).then(i => { LOGOS.pilot = i; }).catch(() => 0),
]).then(boot, boot);
let rt;
window.addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(() => {
    const [w, h] = size();
    if (!game || Math.abs(w * DPR - game.scale.width) < 2 && Math.abs(h * DPR - game.scale.height) < 2) return;
    game.scale.resize(Math.round(w * DPR), Math.round(h * DPR)); game.scale.setZoom(1 / DPR);
    game.scene.getScene('sigmet').scene.restart();
  }, 250);
});
window.__SIGMET = {levelCfg, ITIN, LEGS, MUSIC, SFX};
})();
