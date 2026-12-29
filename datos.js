/* Datos de la web. Contrastados el 29 de diciembre de 2026.
   Para actualizar una convocatoria: cambia sus fechas en "a" (apertura y cierre) y la ventana de tesis en "w".
   g: ámbito (uma, est, sal, eur, fun, aut, emp). e: etapa (r recién doctor, m intermedia, s consolidada).
   a: [apertura, cierre] en AAAA-MM-DD. Si solo se conoce el mes, el plazo se escribe en "pz" y ap vale 1.
   w: [tesis desde, tesis hasta]. wd: tesis desde, con discapacidad. m: [meses fuera en total, meses fuera tras la tesis].
   sh: 1 si la ventana de tesis se mueve cada año. nd: 1 si no se ha podido contrastar el detalle. */
const FECYT = "https://www.fecyt.es/system/files/2026-04/Career%20Path%20in%20Spain%20at%20a%20glance_9th.pdf";
const LOSU = "https://www.boe.es/buscar/act.php?id=BOE-A-2023-7500";
const CIENCIA = "https://www.boe.es/buscar/act.php?id=BOE-A-2011-9617";
const LUPA = "https://www.boe.es/buscar/act.php?id=BOE-A-2026-6643";
const ACRED = "https://www.boe.es/buscar/act.php?id=BOE-A-2023-19027";
const ACREDPPL = "https://www.boe.es/buscar/act.php?id=BOE-A-2026-24315";
const TABLAS = "https://personal.uca.es/wp-content/uploads/2026/01/Retribuciones-PDI-Laboral-2026.pdf";
const AES = "https://www.boe.es/diario_boe/txt.php?id=BOE-B-2026-42360";
const UMAINV = "https://www.uma.es/servicio-de-investigacion/info/135776/a-incorporacion-y-formacion-de-personal-investigador/";

const CONV = [
/* UMA y Andalucía */
{id:"junta",n:"Contratos posdoctorales de la Junta de Andalucía",o:"Junta de Andalucía",g:"uma",e:"r",a:["2027-01-11","2027-02-03"],hora:"18:00",w:["2022-02-03","2027-02-03"],wd:"2020-02-03",sh:1,m:[12,9],
 q:"65 contratos de tres años en grupos de investigación andaluces. Las universidades públicas se comprometen a convocar después una plaza de ayudante doctor.",
 d:"46.215 € al año, cuota patronal incluida. Sueldo mínimo: el de ayudante doctor del convenio andaluz.",
 r:["Cinco años como máximo desde la lectura de la tesis (siete con discapacidad). Se descuentan cuidados y bajas de tres meses o más.","Doce meses de estancias o trabajo en países distintos al del doctorado, nueve de ellos después de la tesis y cada una de tres meses como mínimo. No se exige con discapacidad.","Reparto por áreas: TEP 10, TIC 10, RNM 9, FQM 7, AGR 7, CTS 7, BIO 7, SEJ 4 y HUM 4."],
 u:"https://www.juntadeandalucia.es/boja/2026/522/1.html",f:1},
{id:"emergia",n:"Emergia",o:"Junta de Andalucía",g:"uma",e:"m",pz:"Sin convocatoria publicada para 2026-2027",
 q:"Capta investigadores con capacidad de liderazgo para trabajar en Andalucía durante cuatro años.",
 d:"Contrato y hasta 120.000 € para proyecto y equipo.",r:["Entre 5 y 12 años desde el doctorado cuando se publique la convocatoria.","Cualquier nacionalidad."],
 u:"https://www.juntadeandalucia.es/organismos/universidadindustriaenergiaeinnovacion/areas/investigacion-desarrollo/programas-subvenciones/programa-formacion.html"},
{id:"umapost",n:"Contratos posdoctorales UMA (A.3.2)",o:"Universidad de Málaga",g:"uma",e:"r",a:["2026-06-29","2026-07-17"],w:["2023-01-01","2026-07-17"],sh:1,uma:1,
 q:"Seis contratos de tres años del II Plan Propio para doctores por la UMA.",d:"2.200 € al mes, 12 pagas.",
 r:["Doctorado por la UMA, con título posterior al 1 de enero de 2023.","Mínimo de 60 puntos: currículum hasta 70, grupo hasta 20 y proyecto hasta 10."],nx:"junio o julio de 2027",u:UMAINV,f:1},
{id:"umapuente",n:"Contratos puente UMA (A.3.1)",o:"Universidad de Málaga",g:"uma",e:"r",pz:"Se pide en los dos meses anteriores al fin del contrato predoctoral",
 q:"Cubre el hueco entre el final del contrato predoctoral y el siguiente puesto.",d:"1.200 € brutos al mes.",
 r:["Para predoctorales de la UMA con ayudas FPU, FPI, Junta de Andalucía o Plan Propio."],u:UMAINV},
{id:"umapop",n:"Orientación posdoctoral UMA (A.3.3)",o:"Universidad de Málaga",g:"uma",e:"r",pz:"Suspendida temporalmente por revisión administrativa, según la página de la UMA",
 q:"Seis meses de contrato para predoctorales de cuarto año que leen la tesis.",d:"1.697 € al mes. Hasta 30 contratos.",
 r:["Convocatoria publicada en el BOUMA de 6 de octubre de 2026."],u:UMAINV},
{id:"umaa4",n:"Incorporación de doctores UMA (A.4)",o:"Universidad de Málaga",g:"uma",e:"m",a:["2026-05-19","2026-06-08"],nd:1,
 q:"Línea del II Plan Propio para incorporar personal investigador doctor.",d:"Consulta las bases.",r:["La edición de 2026 se resolvió el 18 de diciembre de 2026."],nx:"mayo o junio de 2027",u:UMAINV},
{id:"uja",n:"UJA Atracción y Retención de Talento",o:"Universidad de Jaén",g:"uma",e:"r",ap:1,a:["2026-07-10","2026-07-30"],pz:"Julio de 2026, 15 días hábiles",
 q:"Repesca a quien se quedó cerca: pide haber sacado al menos el 70 % de la nota en una gran convocatoria sin conseguir el contrato.",
 d:"El sueldo de ayudante doctor de la UJA. Tres años.",r:["Haber concurrido a Ramón y Cajal, Juan de la Cierva, Beatriz Galindo, Emergia o Marie Curie.","No más de dos años desde aquella resolución.","Tres contratos en 2026."],
 nx:"verano de 2027",u:"https://www.juntadeandalucia.es/boja/2026/131/BOJA26-131-00011-9131-01_00340364.pdf"},
/* Estado */
{id:"jdc",n:"Juan de la Cierva",o:"Agencia Estatal de Investigación",g:"est",e:"r",a:["2026-11-12","2026-12-03"],w:["2024-01-01","2026-12-31"],wd:"2023-01-01",sh:1,
 q:"La gran puerta de entrada: 500 contratos de tres años para quien acaba de leer la tesis.",d:"Sueldo mínimo de 31.200 € brutos al año y 15.000 € para movilidad e investigación.",
 r:["Tesis defendida entre el 1 de enero de 2024 y el 31 de diciembre de 2026 (desde 2023 con discapacidad).","Un centro distinto al de la tesis.","La ventana se amplía, entre otros casos, un año por cada hijo o hija.","Hasta 100 horas de clase al año. No puedes pedir Ramón y Cajal en la misma edición."],
 nx:"otoño de 2027",u:"https://www.aei.gob.es/en/announcements/announcements-finder/ayudas-contratos-juan-cierva-2026",f:1},
{id:"ryc",n:"Ramón y Cajal",o:"Agencia Estatal de Investigación",g:"est",e:"m",a:["2026-11-10","2026-12-10"],w:["2016-01-01","2024-12-31"],wd:"2013-01-01",sh:1,
 q:"Cinco años para dirigir tu propia línea, con incentivo para que el centro te estabilice.",d:"Sueldo mínimo de 40.000 € brutos al año y al menos 200.000 € para tu proyecto.",
 r:["Doctorado entre 2016 y 2024 (desde 2013 con discapacidad).","Hay entrevista.","Da el certificado R3 si acreditas tres años de experiencia posdoctoral.","Si tienes un Juan de la Cierva, necesitas haber disfrutado al menos un año."],
 nx:"otoño de 2027",u:"https://www.aei.gob.es/en/announcements/announcements-finder/ayudas-contratos-ramon-cajal-ryc-2026",f:1},
{id:"bgj",n:"Beatriz Galindo júnior",o:"Ministerio de Ciencia, Innovación y Universidades",g:"est",e:"m",a:["2026-01-14","2026-02-12"],fuera:1,
 q:"Hasta 60 contratos de profesorado distinguido para volver desde el extranjero. Cuatro años en una universidad pública.",d:"35.000 € al año del Ministerio y al menos 15.000 € de la universidad, cuota patronal incluida.",
 r:["Menos de siete años de docencia o investigación en el extranjero desde el doctorado.","Trabajar fuera de España cuando se publica la convocatoria.","Al menos 80 puntos la persona candidata y 70 el proyecto de la universidad.","Cada universidad presenta cinco candidaturas como máximo: habla antes con el departamento."],
 nx:"enero de 2027, si repite calendario",u:"https://www.boe.es/diario_boe/txt.php?id=BOE-B-2026-678",f:1},
{id:"bgs",n:"Beatriz Galindo sénior",o:"Ministerio de Ciencia, Innovación y Universidades",g:"est",e:"s",a:["2026-01-14","2026-02-12"],fuera:1,
 q:"La versión para trayectorias largas fuera: hasta 40 contratos de cuatro años.",d:"65.000 € al año del Ministerio y al menos 25.000 € de la universidad, cuota patronal incluida.",
 r:["Siete años o más de docencia o investigación en el extranjero desde el doctorado.","Trabajar fuera de España cuando se publica la convocatoria.","Al menos 80 puntos la persona candidata y 80 el proyecto."],
 nx:"enero de 2027, si repite calendario",u:"https://www.boe.es/diario_boe/txt.php?id=BOE-B-2026-678"},
{id:"castillejo",n:"José Castillejo",o:"Ministerio de Ciencia, Innovación y Universidades",g:"est",e:"r",a:["2026-01-29","2026-02-27"],w:["2014-01-01","2026-02-27"],sh:0,cont:1,
 q:"Estancias de tres a seis meses en el extranjero para jóvenes doctores que ya tienen contrato.",d:"Entre 2.150 y 3.100 € al mes, según el país, con viaje e instalación aparte.",
 r:["Doctorado desde el 1 de enero de 2014.","Contrato docente o investigador a tiempo completo que termine después de la estancia.","No haber sumado más de seis meses fuera en los cuatro años anteriores."],
 nx:"enero o febrero de 2027, si repite calendario",u:"https://www.ual.es/universidad/serviciosgenerales/sgi/convocatorias-1/movilidad/estancias-para-pdi-senior-modalidad-y-para-jovenes-doctores-jose-castillejo-2025",f:1},
{id:"fulmin",n:"Fulbright con el Ministerio",o:"Comisión Fulbright y Ministerio",g:"est",e:"r",a:["2026-01-29","2026-02-27"],cont:1,
 q:"Estancias de tres a seis meses en Estados Unidos: 30 para jóvenes doctores y 70 para sénior.",d:"2.676 € al mes, hasta 2.000 € de instalación y hasta 1.200 € de viaje.",
 r:["Joven doctor: título posterior al 1 de enero de 2014.","Se tramita con la convocatoria de estancias del Ministerio."],nx:"enero de 2027, según Fulbright",
 u:"https://fulbright.es/programas-y-becas/convocatorias/programa-con-el-ministerio-de-ciencia-innovacion-y-universidades-doctores/2027/1969/"},
{id:"pid",n:"Proyectos de Generación de Conocimiento, tipo A",o:"Agencia Estatal de Investigación",g:"est",e:"m",a:["2026-11-03","2026-11-24"],w:["2016-01-01","2024-12-31"],sh:1,cont:1,
 q:"Tu primer proyecto como investigador o investigadora principal.",d:"Financia el proyecto, no tu sueldo.",r:["Doctorado entre 2016 y 2024.","No haber dirigido antes un proyecto de más de un año.","Vinculación con la entidad que lo pide."],
 nx:"otoño de 2027",u:"https://www.uma.es/media/files/Convocatoria_ProyectosGeneraci%C3%B3nConocimiento_PID2026.pdf",f:1},
{id:"atrae",n:"ATRAE",o:"Agencia Estatal de Investigación",g:"est",e:"s",pz:"Edición 2026 en resolución",fuera:1,
 q:"Atrae a investigadores consolidados que trabajan fuera. Es una meta a largo plazo, no un primer contrato.",d:"Hasta un millón de euros por ayuda. Sueldo mínimo de 80.000 €.",
 r:["Doctorado anterior a 2019.","Al menos cinco años vinculado a organismos extranjeros desde 2020."],u:"https://www.aei.gob.es/"},
{id:"csic",n:"Científico titular de los organismos públicos de investigación",o:"CSIC, CIEMAT, ISCIII, IAC y otros",g:"est",e:"m",pz:"Proceso de 2025 en marcha, plazo cerrado",
 q:"Plaza fija de funcionario para investigar, sin obligación de dar clase. 545 plazas de turno libre en la última convocatoria.",d:"Retribución de funcionario del grupo A1.",
 r:["Título de doctor.","Concurso basado en el currículum.","El 25 % de las plazas de estos organismos se reserva a quien tiene el certificado R3."],
 u:"https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-27154"},
{id:"momentum",n:"Momentum CSIC",o:"CSIC",g:"est",e:"r",nd:1,pz:"Consulta si hay edición abierta",q:"Programa del CSIC para incorporar talento en áreas digitales y tecnológicas.",d:"Consulta las bases.",r:[],u:"https://momentum.csic.es/"},
/* Empresa */
{id:"ptq",n:"Torres Quevedo",o:"Agencia Estatal de Investigación",g:"emp",e:"r",a:["2026-10-08","2026-10-29"],libre:1,
 q:"Contrato en una empresa, un centro tecnológico o un parque científico. Lo pide la entidad, así que empieza por convencerla.",d:"Sueldo mínimo de 29.650 € al año. Ayuda de tres años.",
 r:["Título de doctor, sin límite de años.","También suma como experiencia fuera de tu universidad para acreditarte."],nx:"otoño de 2027",
 u:"https://www.aei.gob.es/convocatorias/buscador-convocatorias/ayudas-contratos-torres-quevedo-ptq-2026",f:1},
/* Salud */
{id:"sb",n:"Sara Borrell",o:"Instituto de Salud Carlos III",g:"sal",e:"r",a:["2027-02-09","2027-03-04"],hora:"15:00",w:["2023-01-02","2027-03-04"],sh:1,salud:1,
 q:"El Juan de la Cierva de la salud: hasta tres años en un centro asistencial o instituto sanitario.",d:"32.500 € brutos los dos primeros años y 35.000 € el tercero.",
 r:["Tesis leída después del 1 de enero de 2023, con las ampliaciones de la convocatoria.","Grupo y centro distintos a los de la tesis, salvo que acredites un año seguido de posdoc en el extranjero.","Cada instituto presenta un máximo de diez: tienen plazos internos antes."],
 u:AES,u2:"https://www.idival.org/wp-content/uploads/2026/12/Contratos-Sara-Borrell-27.pdf",f:1},
{id:"ms",n:"Miguel Servet",o:"Instituto de Salud Carlos III",g:"sal",e:"m",a:["2027-02-10","2027-03-03"],hora:"15:00",w:["2015-01-01","2022-12-31"],sh:1,salud:1,
 q:"El Ramón y Cajal de la salud: cinco años para abrir tu propia línea.",d:"43.000 € brutos al año, 40.000 € para investigar y 66.100 € si te estabilizan.",
 r:["Doctorado entre 2015 y 2022.","También se accede desde un Río Hortega o el tercer año de un Sara Borrell."],
 u:AES,u2:"https://www.idival.org/wp-content/uploads/2026/12/Contratos-Miguel-Servet-27.pdf",f:1},
{id:"jr",n:"Juan Rodés",o:"Instituto de Salud Carlos III",g:"sal",e:"m",a:["2027-02-10","2027-03-03"],hora:"15:00",
 q:"Cuatro años para especialistas con doctorado que combinan clínica e investigación.",d:"47.500 € brutos al año.",
 r:["Especialista con título de doctor.","Haber completado un Río Hortega, o dos años seguidos de posdoc en un país distinto al del doctorado."],
 u:AES,u2:"https://www.idival.org/wp-content/uploads/2026/12/Contratos-Juan-Rodes-27.pdf"},
{id:"aeccp",n:"Posdoctoral AECC",o:"Fundación Científica AECC",g:"sal",e:"r",a:["2026-09-15","2026-10-15"],w:["2022-09-15","2026-09-15"],sh:1,salud:1,
 q:"Cuatro años de investigación en cáncer.",d:"46.000 € al año, Seguridad Social incluida, y hasta 8.000 € de movilidad.",r:["Cuatro años como máximo desde el doctorado.","Dos artículos de primer cuartil con primera autoría."],nx:"septiembre de 2027",
 u:"https://www.asociacion.contraelcancer.es/es/area-investigador/ayudas/talento/postdoctoral-aecc-2027",f:1},
{id:"aecci",n:"Investigador AECC",o:"Fundación Científica AECC",g:"sal",e:"m",a:["2026-09-15","2026-10-15"],w:["2014-09-15","2022-09-14"],sh:1,salud:1,
 q:"El siguiente escalón en cáncer, para quien ya tiene un posdoc hecho.",d:"57.500 € brutos al año durante cuatro años y 8.000 € de movilidad.",r:["Entre 4 y 12 años desde el doctorado.","Al menos un posdoctorado previo."],nx:"septiembre de 2027",
 u:"https://www.iislafe.es/en/research/calls/1036/investigador-aecc-2027",f:1},
/* Europa y mundo */
{id:"msca",n:"Marie Skłodowska-Curie Postdoctoral Fellowships",o:"Comisión Europea",g:"eur",e:"r",a:["2027-04-07","2027-09-08"],ap:1,pz:"Previsto del 7 de abril al 8 de septiembre de 2027 (puede cambiar)",w:["2019-09-08","2027-09-08"],sh:1,otro:1,
 q:"Uno o dos años en otro país europeo, o hasta tres si pasas por un país de fuera de Europa y vuelves.",d:"6.350 € al mes de asignación base, corregida por país y con cuota patronal incluida, más movilidad y familia.",
 r:["Tesis defendida al cierre del plazo.","Ocho años como máximo de experiencia investigadora.","No haber vivido más de 12 de los últimos 36 meses en el país de destino.","Con un 85 % de nota recibes el Sello de Excelencia, que abre otras puertas."],
 u:"https://marie-sklodowska-curie-actions.ec.europa.eu/actions/postdoctoral-fellowships",f:1},
{id:"erc",n:"ERC Starting Grant",o:"Consejo Europeo de Investigación",g:"eur",e:"m",ap:1,a:["2026-07-01","2026-10-14"],pz:"Cerró el 14 de octubre de 2026",w:["2017-01-01","2026-12-31"],sh:1,
 q:"Un proyecto propio y ambicioso durante cinco años.",d:"Hasta 1,5 millones de euros, y un millón más en ciertos casos.",r:["Doctorado de menos de diez años.","Conseguirla da excelencia automática en investigación en la acreditación de ANECA."],nx:"otoño de 2027",u:"https://erc.europa.eu/apply-grant/starting-grant",f:1},
{id:"erccog",n:"ERC Consolidator Grant",o:"Consejo Europeo de Investigación",g:"eur",e:"s",ap:1,a:["2026-09-24","2027-01-12"],pz:"Cierra el 12 de enero de 2027",
 q:"La siguiente liga, para consolidar un equipo.",d:"Hasta 2 millones de euros.",r:["Doctorado entre 2012 y 2021."],u:"https://erc.europa.eu/apply-grant/consolidator-grant"},
{id:"humboldt",n:"Humboldt",o:"Fundación Alexander von Humboldt",g:"eur",e:"r",ap:1,a:["2027-03-15","2027-03-31"],pz:"La próxima llamada se abre el 15 de marzo de 2027 y puede agotarse pronto",w:["2023-03-15","2027-03-15"],sh:1,otro:1,
 q:"Entre 6 y 24 meses de investigación en Alemania.",d:"3.000 € al mes.",r:["Cuatro años como máximo desde el doctorado.","Necesitas que te acoja un grupo alemán.","No haber pasado más de 90 días en Alemania en los 18 meses anteriores.","La fundación cambia el sistema: publicará los detalles en febrero de 2027."],u:"https://www.humboldt-foundation.de/en/apply/sponsorship-programmes/humboldt-research-fellowship",f:1},
{id:"embo",n:"EMBO Postdoctoral Fellowships",o:"EMBO",g:"eur",e:"r",ap:1,a:["2026-12-01","2027-01-22"],hora:"14:00",pz:"Próxima fecha: 22 de enero de 2027, 14:00",w:["2025-01-22","2027-01-22"],sh:1,otro:1,stem:1,
 q:"Hasta dos años de biología en otro país.",d:"Consulta la tabla por país.",r:["Dos años como máximo desde el doctorado.","Al menos un artículo con primera autoría; vale una prepublicación revisada.","Cambiar de país.","Desde otoño de 2027 no se podrá repetir solicitud: preséntala cuando esté madura."],u:"https://www.embo.org/funding/fellowships-grants-and-career-support/postdoctoral-fellowships/",f:1},
{id:"hfsp",n:"HFSP Postdoctoral Fellowships",o:"Human Frontier Science Program",g:"eur",e:"r",a:["2027-03-10","2027-05-11"],w:["2024-09-21","2027-09-21"],sh:1,otro:1,stem:1,
 q:"Tres años para cambiar de país y de tema en ciencias de la vida.",d:"Consulta la tabla por país.",r:["Tres años como máximo desde el doctorado.","No puedes ir al país de tu nacionalidad ni a uno donde hayas pasado más de 12 meses.","La solicitud se inicia antes del 4 de mayo; la carta de intenciones cierra el 11 de mayo."],u:"https://www.hfsp.org/funding/hfsp-funding/postdoctoral-fellowships",f:1},
{id:"jsps",n:"JSPS Standard (Japón)",o:"Japan Society for the Promotion of Science",g:"eur",e:"r",ap:1,a:["2026-08-01","2026-08-28"],pz:"Cerró el 28 de agosto de 2026",w:["2021-04-02","2026-08-28"],sh:1,otro:1,
 q:"Entre 12 y 24 meses en una universidad o centro japonés.",d:"Consulta las bases.",r:["Doctorado desde el 2 de abril de 2021.","La solicitud la presenta el centro japonés."],nx:"primavera y verano de 2027",u:"https://www.jsps.go.jp/english/e-fellow/",f:1},
{id:"fulext",n:"Fulbright con comunidades y universidades",o:"Comisión Fulbright",g:"eur",e:"r",a:["2026-04-13","2026-06-19"],
 q:"Fulbright publica convocatorias posdoctorales con Extremadura, Fundación Séneca (Murcia), CSIC, Florida Polytechnic, SAAS y Ruth Lee Kennedy.",d:"Con Extremadura: 3.200 € al mes de 6 a 12 meses, viaje y seguro.",
 r:["Cada una tiene requisitos propios. Las fechas mostradas son las de Extremadura."],nx:"CSIC en febrero; Extremadura, Séneca y Florida en abril; SAAS y Kennedy en septiembre de 2027",u:"https://fulbright.es/programas-y-becas/becas-para-espanoles/investigacion-postdoctoral/"},
{id:"euraxess",n:"EURAXESS y contratos con cargo a proyecto",o:"Comisión Europea",g:"eur",e:"r",pz:"Abierto todo el año",
 q:"El portal europeo donde universidades y centros publican sus contratos de investigación. Muchos posdocs no salen de una beca, sino de aquí.",d:"Según cada oferta.",r:[],u:"https://euraxess.ec.europa.eu/jobs"},
/* Fundaciones */
{id:"caixa",n:"Junior Leader de la Fundación la Caixa",o:"Fundación la Caixa",g:"fun",e:"m",ap:1,a:["2026-07-01","2026-09-23"],pz:"Cerró el 23 de septiembre de 2026",w:["2019-09-23","2024-09-23"],sh:1,stem:1,
 q:"40 contratos de tres años en España o Portugal para ganar independencia.",d:"Sueldo mínimo de 47.000 € brutos. Hasta 320.100 € por ayuda.",
 r:["Entre dos y siete años desde el doctorado.","Ciencias de la vida, tecnología, física, ingeniería y matemáticas.","Incoming: 12 meses como máximo en el país en los últimos tres años. Retaining: más de 12 meses y una estancia internacional de seis."],nx:"septiembre de 2027",u:"https://lacaixafoundation.org/en/postdoctoral-junior-leader-fellowships-retaining-call",f:1},
{id:"areces",n:"Ramón Areces en el extranjero",o:"Fundación Ramón Areces",g:"fun",e:"r",a:["2026-01-21","2026-02-23"],w:["2022-01-01","2026-12-31"],sh:1,stem:1,otro:1,
 q:"Un año prorrogable a dos en un centro extranjero.",d:"2.800 € netos al mes.",r:["Nacionalidad española.","Doctorado de los últimos cinco años, de forma preferente.","Que sea tu primera estancia larga fuera.","Biomedicina, física y matemáticas, biosfera o química."],nx:"enero o febrero de 2027, si repite calendario",
 u:"https://www.boe.es/diario_boe/txt.php?id=BOE-B-2026-1428",f:1},
{id:"leonardo",n:"Becas Leonardo",o:"Fundación BBVA",g:"fun",e:"m",a:["2026-01-20","2026-03-20"],
 q:"Para desarrollar un proyecto personal en ciencia o cultura.",d:"Hasta 50.000 € para 12 a 18 meses.",r:["Entre 30 y 45 años."],nx:"principios de 2027, si repite calendario",u:"https://www.redleonardo.es/"},
{id:"cris",n:"CRIS, Daniel y Nina Carasso, Tatiana Pérez de Guzmán",o:"Otras fundaciones",g:"fun",e:"m",nd:1,pz:"Consulta cada fundación",q:"Otras fundaciones con ayudas para doctores, recogidas en la guía de FECYT.",d:"Según programa.",r:[],u:FECYT},
/* Comunidades */
{id:"nombela",n:"César Nombela",o:"Comunidad de Madrid",g:"aut",e:"m",a:["2026-06-26","2026-07-09"],w:["2016-01-01","2023-12-31"],sh:1,m:[24,0],
 q:"Cinco años para volver o llegar a Madrid.",d:"45.000 € brutos como mínimo los tres primeros años y 50.000 € los dos últimos.",r:["Doctorado entre 2016 y 2023.","Dos años de contratos o becas retribuidas en el extranjero en los últimos cinco, antes o después del doctorado."],nx:"junio de 2027",u:"https://www.bocm.es/boletin/CM_Orden_BOCM/2026/06/25/BOCM-20260625-24.PDF",f:1},
{id:"morreale",n:"Gabriella Morreale",o:"Comunidad de Madrid",g:"aut",e:"s",ap:1,a:["2026-12-01","2027-01-22"],pz:"Hasta el 22 de enero de 2027",
 q:"Atracción de talento para trayectorias largas.",d:"Consulta las bases.",r:["Más de diez años de trayectoria posdoctoral."],u:"https://investigacion.ugr.es/informacion/convocatorias/en-vigor-rrhh"},
{id:"bp",n:"Beatriu de Pinós",o:"Generalitat de Catalunya",g:"aut",e:"m",ap:1,a:["2025-12-15","2026-02-04"],pz:"Cerró el 4 de febrero de 2026",w:["2018-01-01","2023-12-31"],wd:"2016-01-01",sh:1,m:[24,24],
 q:"Tres años en el sistema catalán.",d:"37.392 € brutos al año como mínimo.",r:["Doctorado entre 2018 y 2023.","Dos años de experiencia posdoctoral fuera de España.","No haber vivido ni trabajado en España más de 12 de los últimos 36 meses.","La ventana se abre hasta 2016 por nacimiento, cuidados, enfermedad grave o discapacidad, entre otros."],nx:"invierno de 2027",u:"https://tramits.gencat.cat/es/tramits/tramits-temes/Ajuts-postdoctorals-Beatriu-de-Pinos-BP-2025",f:1},
{id:"serra",n:"Serra Húnter e ICREA",o:"Generalitat de Catalunya",g:"aut",e:"m",nd:1,pz:"Consulta cada programa",q:"Serra Húnter ofrece plazas de profesorado en universidades catalanas. ICREA contrata investigadores consolidados.",d:"Según programa.",r:[],u:"https://serrahunter.gencat.cat/"},
{id:"ciapos",n:"CIAPOS",o:"Generalitat Valenciana",g:"aut",e:"r",a:["2026-11-02","2026-11-20"],w:["2022-01-01","2026-11-20"],sh:1,
 q:"Entre 18 y 24 meses. Si eres doctor de fuera de la Comunitat Valenciana, vas allí; si eres de allí, sales.",d:"35.000 € brutos al año.",r:["Doctorado posterior al 1 de enero de 2022, o a punto de obtenerlo."],nx:"noviembre de 2027",u:"https://sgi.umh.es/files/2026/07/IV-CIAPOS-2027_-Resumen-SGI.pdf",f:1},
{id:"eigent",n:"EIGENT, del plan GenT",o:"Generalitat Valenciana",g:"aut",e:"m",a:["2026-09-28","2026-10-27"],w:["2020-10-27","2026-10-27"],sh:1,m:[24,0],
 q:"Hasta cuatro años, prorrogables dos más, para montar grupo propio. El plan incluye DEGENT y JIGENT para etapas posteriores.",d:"42.000 € brutos al año como mínimo y hasta 30.000 € anuales para el proyecto.",
 r:["Menos de seis años desde el doctorado.","Dos años de estancias fuera de la Comunitat Valenciana."],nx:"otoño de 2027",u:"https://www.uv.es/serinves/convocatories/2026/PLA%20GENT2_2027/EIGENT/Ficha_EIGENT_2027_cs.pdf",f:1},
{id:"berri",n:"Posdoc Berri",o:"Gobierno Vasco",g:"aut",e:"r",ap:1,a:["2026-06-16","2026-07-15"],pz:"Verano de 2026",q:"Dos años en el extranjero y vuelta al País Vasco.",d:"Consulta las bases.",r:["Doctorado desde el 1 de enero de 2023.","Residencia en el País Vasco desde el 1 de enero de 2022."],nx:"verano de 2027",u:"https://www.euskadi.eus/ayuda_subvencion/2026/posdoc_renov_general/web01-tramite/es/"},
{id:"iker",n:"Ikerbasque Research Fellows",o:"Ikerbasque",g:"aut",e:"m",pz:"Consulta la próxima edición",q:"15 puestos de cinco años en 2026 en centros vascos.",d:"Consulta las bases.",r:["Doctorado entre 2015 y 2023."],u:"https://www.ikerbasque.net/"},
{id:"gal",n:"Etapa posdoctoral de la Xunta (ED481B)",o:"Xunta de Galicia",g:"aut",e:"r",a:["2026-01-28","2026-02-27"],q:"Primera fase en el extranjero y segunda en Galicia, con línea propia (ED481D).",d:"Consulta las bases.",r:["Tesis desde el 1 de enero de 2021 en la edición de 2026."],nx:"enero o febrero de 2027, si repite calendario",u:"https://sede.xunta.gal/detalle-procedemento?codtram=ED481B"},
{id:"ast",n:"Margarita Salas Asturias",o:"Principado de Asturias",g:"aut",e:"r",ap:1,a:["2026-07-01","2026-07-31"],pz:"Hasta el 31 de julio de 2026",q:"Tres años: una modalidad para atraer talento y otra para formarse fuera de Asturias.",d:"Consulta las bases.",r:["Modalidad A: diez años como máximo desde el doctorado y 24 meses en el extranjero."],nx:"julio de 2027",u:"https://www.ficyt.es/"},
{id:"rioja",n:"Contratos posdoctorales de La Rioja",o:"Gobierno de La Rioja",g:"aut",e:"r",ap:1,a:["2026-03-27","2026-04-30"],pz:"Primavera de 2026",q:"Doce contratos de hasta tres años: seis en centros sin ánimo de lucro y seis en empresas.",d:"Hasta 50.500 € al año por contrato para la entidad.",r:["Título de doctor. La entidad riojana presenta la solicitud."],nx:"primavera de 2027",u:"https://www.larioja.org/innovacion/es/noticias/noticia-innovacion/gobierno-rioja-dota-1-6-millones-euros-convocatoria-doce-ay"},
{id:"cyl",n:"Andrés Laguna",o:"Junta de Castilla y León",g:"aut",e:"m",a:["2026-01-12","2026-01-30"],q:"15 contratos de tres años para perfiles con evaluación previa en programas de excelencia.",d:"Hasta 150.000 € por contrato en total.",r:["La edición de 2026 se vinculó a la evaluación del certificado R3. Comprueba las bases."],nx:"enero de 2027, si repite calendario",u:FECYT},
{id:"clm",n:"Contratos posdoctorales de la UCLM",o:"Universidad de Castilla-La Mancha",g:"aut",e:"r",a:["2026-09-01","2026-09-20"],q:"30 contratos de dos años en 2026. La Junta de Castilla-La Mancha tiene además su propia línea.",d:"Consulta las bases.",r:[],nx:"septiembre de 2027",u:"https://www.uclm.es/"},
{id:"ull",n:"Catalina Ruiz y Viera y Clavijo",o:"Universidad de La Laguna",g:"aut",e:"r",ap:1,a:["2026-06-10","2026-06-22"],pz:"Hasta el 18 y el 22 de junio de 2026",q:"Catalina Ruiz: dos años fuera y uno en La Laguna. Viera y Clavijo: tres años para quien rozó el Ramón y Cajal.",d:"Consulta las bases.",
 r:["Catalina Ruiz: tesis en la ULL después del 1 de septiembre de 2023.","Viera y Clavijo: 75 puntos o más en Ramón y Cajal 2022, 2023 o 2024."],nx:"junio de 2027",u:"https://www.ull.es/portal/noticias/2026/la-ull-lanza-dos-nuevas-convocatorias-de-contratos-postdoctorales-dentro-de-los-programas-catalina-ruiz-y-viera-y-clavijo/"},
{id:"ara",n:"ARAID y Odón de Buen",o:"Gobierno de Aragón",g:"aut",e:"m",nd:1,pz:"Convocatoria Odón de Buen 2027-2029 pendiente de plazo",q:"ARAID contrata investigadores estables. Odón de Buen financia contratos posdoctorales.",d:"Consulta las bases.",r:[],u:"https://www.araid.es/"},
{id:"bal",n:"Vicenç Mut, Margalida Comas y Felip Bauçà",o:"Govern de les Illes Balears",g:"aut",e:"r",nd:1,pz:"Consulta la próxima edición",q:"Tres líneas para incorporar doctores en Baleares.",d:"Consulta las bases.",r:[],u:"https://www.caib.es/sites/ajutsrecerca/es/post_doc/"},
{id:"ext",n:"Contratos posdoctorales y Talent4Iberia",o:"Junta de Extremadura",g:"aut",e:"r",nd:1,pz:"Consulta la próxima edición",q:"Contratos posdoctorales, línea de emergentes y Talent4Iberia.",d:"Consulta las bases.",r:[],u:FECYT},
{id:"nav",n:"Talento Senior Andía",o:"Gobierno de Navarra",g:"aut",e:"s",nd:1,pz:"Consulta la próxima edición",q:"Atracción de investigadores con trayectoria.",d:"Consulta las bases.",r:[],u:FECYT}
];

const AMB = {uma:"UMA y Andalucía",est:"Estatales",sal:"Salud",eur:"Europa y mundo",fun:"Fundaciones",aut:"Otras comunidades",emp:"Empresa"};

/* Plano de rutas */
const RUTAS = [
{n:"Universidad",p:[
 ["Sustituto o asociado","Primeras clases, con contrato parcial o temporal","El sustituto cubre una necesidad temporal y solo da clase. El asociado es indefinido y a tiempo parcial, con un máximo de 120 horas, y exige una actividad principal fuera de la universidad. Sirven para reunir docencia, no como destino.",LOSU,"LOSU, artículos 79 y 80"],
 ["Ayudante doctor","Seis años a tiempo completo, sin acreditación previa","Es la entrada natural a la carrera docente. Un máximo de 180 horas de clase al año, un curso de formación docente el primer año y una evaluación orientativa a los tres. Las bajas y los cuidados paran el reloj.",LOSU,"LOSU, artículo 78"],
 ["Titular o permanente laboral","Plaza fija, con acreditación","Dos caminos con los mismos requisitos: funcionario (titular) o contrato indefinido (permanente laboral). Necesitas acreditación y haber pasado nueve meses fuera de la institución donde leíste la tesis.",ACREDPPL,"Real Decreto 1024/2026"],
 ["Cátedra","El último escalón","Pide además méritos de liderazgo. Se llega desde titular o permanente laboral, y en algunos casos con ocho años de doctorado.",ACRED,"Real Decreto 678/2023, artículo 5"]]},
{n:"Contratos posdoctorales",p:[
 ["Contrato puente","Del final del predoc al siguiente contrato","Si lees la tesis antes de agotar los cuatro años, el contrato predoctoral puede seguir hasta 12 meses como orientación posdoctoral, dentro de ese máximo. La UMA tiene además contratos puente propios.",CIENCIA,"Ley de la Ciencia, artículo 21"],
 ["Juan de la Cierva o Junta","Tres años para despegar","Juan de la Cierva mira la fecha de tesis; la Junta de Andalucía exige además un año fuera. Son la primera gran cita tras la tesis.","#convocatorias","Ver en el catálogo"],
 ["Ramón y Cajal","Cinco años con línea propia","Sueldo mínimo de 40.000 €, dinero para tu proyecto y un incentivo para que el centro te haga fijo.","#convocatorias","Ver en el catálogo"],
 ["Certificado R3","La llave de las plazas reservadas","Acredita una trayectoria sólida. Las universidades reservan al menos el 15 % de sus plazas a quien lo tiene, y los organismos públicos de investigación el 25 %.",CIENCIA,"Ley de la Ciencia, artículo 22 bis"]]},
{n:"Extranjero, ida y vuelta",p:[
 ["Primera estancia","Castillejo, Fulbright, Areces","De tres meses a dos años. Cuenta para los nueve meses fuera que pide la acreditación y para las ayudas de la Junta.","#convocatorias","Ver en el catálogo"],
 ["Marie Curie, Humboldt, EMBO","De uno a tres años en otro país","Las más conocidas de Europa. Casi todas exigen cambiar de país y una carta del grupo que te recibe.","#convocatorias","Ver en el catálogo"],
 ["Beatriz Galindo","Volver a una universidad pública","Contrato de profesorado distinguido de cuatro años. Hay modalidad júnior y sénior, y tienes que estar trabajando fuera cuando se publica.","#convocatorias","Ver en el catálogo"],
 ["ERC Starting Grant","Tu equipo, tu proyecto","Hasta 1,5 millones de euros en cinco años. La puedes disfrutar en España y vale como excelencia en investigación para acreditarte.","#convocatorias","Ver en el catálogo"]]},
{n:"Salud",p:[
 ["Sara Borrell","Hasta tres años en un centro sanitario","Para tesis recientes, en un grupo distinto al de la tesis. El plazo de 2027 se abre el 9 de febrero.",AES,"Extracto en el BOE"],
 ["Juan Rodés","Clínica e investigación","Cuatro años para especialistas con doctorado.",AES,"Extracto en el BOE"],
 ["Miguel Servet","Línea propia durante cinco años","El equivalente sanitario de Ramón y Cajal, con incentivo para estabilizar la plaza.",AES,"Extracto en el BOE"],
 ["Plaza estable","En universidad, hospital u organismo público","Con el R3 y la acreditación puedes competir por las plazas reservadas.",CIENCIA,"Ley de la Ciencia"]]},
{n:"CSIC y centros públicos",p:[
 ["Contrato por proyecto","Indefinido, ligado a una línea","El contrato de actividades científico-técnicas es indefinido y no consume oferta de empleo público. Lee bien a qué financiación está ligado.",CIENCIA,"Ley de la Ciencia, artículo 23 bis"],
 ["Científico titular","Funcionario sin obligación de dar clase","Se entra por concurso, con el currículum. La última convocatoria sacó 545 plazas de turno libre.","https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-27154","Convocatoria en el BOE"],
 ["Investigador científico","Segunda escala","Promoción o acceso libre, según la convocatoria.",CIENCIA,"Ley de la Ciencia, artículo 25"],
 ["Profesor de investigación","La escala más alta","Equivale, en investigación, a lo que la cátedra es en la universidad.",CIENCIA,"Ley de la Ciencia, artículo 25"]]},
{n:"Empresa y otras salidas",p:[
 ["Torres Quevedo","Investigar en una empresa","Ayuda de tres años que pide la empresa. Vale también como experiencia fuera de tu universidad.","#convocatorias","Ver en el catálogo"],
 ["Contrato con bonificación","Un argumento para negociar","La empresa que te contrata como indefinido y te dedica solo a I+D+i se ahorra el 40 % de la cuota por contingencias comunes, con un 5 % más si eres mujer y otro 5 % si tienes menos de 30 años. Desde noviembre de 2026, durante cinco años como máximo.","https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24437","Real Decreto-ley 40/2026"],
 ["Institutos","La tesis puntúa","En las oposiciones de secundaria el doctorado suma un punto en el baremo y el premio extraordinario otro medio. Comprueba en cada convocatoria qué formación pedagógica te piden.","https://www.boe.es/buscar/act.php?id=BOE-A-2007-4372","Real Decreto 276/2007"],
 ["Spin-off, gestión, divulgación","Lo que nadie te cuenta","Gestión de proyectos europeos, transferencia, evaluación, política científica, comunicación o tu propia empresa. EURAXESS y la oficina de transferencia de tu universidad son buen punto de partida.","https://euraxess.ec.europa.eu/jobs","Ofertas en EURAXESS"]]}
];

/* Figuras: comparador */
const FIG = [
["Sustituto","Temporal, mientras dure la causa","No","La de quien sustituye, solo docencia","24.180 € a tiempo completo"],
["Asociado","Indefinido a tiempo parcial","No, pero sí otra actividad principal","120 horas","De 4.030 a 12.090 €"],
["Ayudante doctor","6 años (8 con discapacidad)","No","180 horas","36.270 €"],
["Contrato de acceso (posdoc)","De 3 a 6 años (8 con discapacidad)","No","100 horas","El de cada convocatoria"],
["Distinguido (Beatriz Galindo)","4 años en este programa","No","180 horas","El de la convocatoria"],
["Permanente laboral","Indefinido","Sí","Comparable a la del funcionariado","40.300 €"],
["Titular de universidad","Funcionario de carrera","Sí","De 120 a 240 horas","Tabla oficial de funcionarios"],
["Cátedra","Funcionario de carrera","Sí","De 120 a 240 horas","Tabla oficial de funcionarios"]
];

const SUELDOS = [["Posdoctoral UMA",26400],["Torres Quevedo",29650],["Juan de la Cierva",31200],["Sara Borrell",32500],["CIAPOS",35000],["Ayudante doctor",36270,1],["Beatriu de Pinós",37392],["Ramón y Cajal",40000],["Permanente laboral",40300,1],["EIGENT",42000],["Miguel Servet",43000],["César Nombela",45000],["Junior Leader la Caixa",47000],["Juan Rodés",47500]];

const QUIZ = [
["Para ser ayudante doctor necesitas acreditarte antes.",0,"Desde la LOSU no hace falta. La acreditación antigua solo vale como mérito preferente, y de forma transitoria.",LOSU],
["Si leo la tesis antes de tiempo, pierdo lo que queda de contrato predoctoral.",0,"Puede seguir como orientación posdoctoral hasta 12 meses, siempre dentro del máximo de cuatro años.",CIENCIA],
["Un contrato en una empresa puede servir para los nueve meses fuera que pide la acreditación.",1,"ANECA admite, entre otros, un Torres Quevedo en una empresa privada, un contrato en el CSIC o en otra universidad.",ACRED],
["Si ANECA no contesta en seis meses, estoy acreditado.",0,"Al revés: el silencio es negativo. Puedes reclamar.",ACRED],
["El permiso por nacimiento detiene el reloj del contrato de ayudante doctor.",1,"También lo paran, entre otros, la baja médica y los cuidados.",LOSU],
["La Beatriz Galindo se puede pedir desde un piso en Málaga mientras buscas trabajo.",0,"Tienes que estar trabajando en el extranjero cuando se publica la convocatoria.","https://www.boe.es/diario_boe/txt.php?id=BOE-B-2026-678"],
["Cuando acaba un contrato predoctoral hay indemnización.",1,"La Ley de la Ciencia la reconoce, igual que la del final de un contrato temporal: 12 días por año trabajado.",CIENCIA],
["Quedarse cerca en Ramón y Cajal o Juan de la Cierva no sirve de nada.",0,"Hay universidades, como Jaén o La Laguna, con contratos solo para quien sacó buena nota y se quedó sin plaza.","https://www.juntadeandalucia.es/boja/2026/131/BOJA26-131-00011-9131-01_00340364.pdf"],
["El certificado R3 te da una plaza fija.",0,"No da plaza, pero abre las reservadas: al menos el 15 % en las universidades y el 25 % en los organismos públicos de investigación.",CIENCIA],
["Con contrato laboral no puedo pedir el sexenio que evalúa la convocatoria estatal de 2026.",1,"Es verdad: va dirigida a personal funcionario. UGT reclama que se abra a todo el personal docente e investigador.","https://www.aneca.es/sexenios-de-investigacion-2026"]
];

const TAREAS = [
["Pide la certificación de doctor","Muchas convocatorias cuentan desde la lectura y aprobación de la tesis, no desde que llega el título."],
["Mira si te queda contrato predoctoral","Si no has agotado los cuatro años, pregunta por el periodo de orientación posdoctoral."],
["Revisa el finiquito","Comprueba la indemnización por fin de contrato y las vacaciones pendientes antes de firmar."],
["Solicita el paro a tiempo","Hazlo en los 15 días siguientes al fin del contrato. Si te retrasas, pierdes días de prestación."],
["Pon al día tu CVN y tu ORCID","Prepara también el currículum abreviado narrativo: lo piden ANECA y la Agencia Estatal."],
["Guarda certificados de todo","Clases con horas, estancias con fechas, tribunales, congresos y proyectos."],
["Elige grupo de acogida con meses de margen","Los centros cierran sus plazos internos antes que la convocatoria."],
["Busca tus nueve meses fuera","Sin ellos no hay acreditación, salvo dispensa por discapacidad, enfermedad, cuidados o violencia de género."]
];
