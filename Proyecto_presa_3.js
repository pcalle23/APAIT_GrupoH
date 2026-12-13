/*
*
* GRUPO H
* Rotura de la presa de Nova Kajovka
* Script 3: Validación resultados
*
*/
//puntos Afectado y NoAfectado propuestos:
var puntosAfectado = /* color: #d63000 */ee.FeatureCollection(
        [ee.Feature(
            ee.Geometry.Point([33.319771728515505, 46.76413259051147]),
            {
              "system:index": "0"
            }),
        ee.Feature(
            ee.Geometry.Point([33.292305908203005, 46.78200309445934]),
            {
              "system:index": "1"
            }),
        ee.Feature(
            ee.Geometry.Point([33.24080749511707, 46.758958443160644]),
            {
              "system:index": "2"
            }),
        ee.Feature(
            ee.Geometry.Point([33.163216552734255, 46.765543635367095]),
            {
              "system:index": "3"
            }),
        ee.Feature(
            ee.Geometry.Point([33.19548889160144, 46.77871160508362]),
            {
              "system:index": "4"
            }),
        ee.Feature(
            ee.Geometry.Point([33.20372863769519, 46.78012226802658]),
            {
              "system:index": "5"
            }),
        ee.Feature(
            ee.Geometry.Point([33.21746154785144, 46.7838838551881]),
            {
              "system:index": "6"
            }),
        ee.Feature(
            ee.Geometry.Point([33.23806091308582, 46.78247329080127]),
            {
              "system:index": "7"
            }),
        ee.Feature(
            ee.Geometry.Point([33.111031494140505, 46.75425424163796]),
            {
              "system:index": "8"
            }),
        ee.Feature(
            ee.Geometry.Point([33.11789794921863, 46.76178076695222]),
            {
              "system:index": "9"
            }),
        ee.Feature(
            ee.Geometry.Point([33.13712402343738, 46.76742497101488]),
            {
              "system:index": "10"
            }),
        ee.Feature(
            ee.Geometry.Point([33.08013244628894, 46.749079145633715]),
            {
              "system:index": "11"
            }),
        ee.Feature(
            ee.Geometry.Point([33.078072509765505, 46.74013917300607]),
            {
              "system:index": "12"
            }),
        ee.Feature(
            ee.Geometry.Point([33.009407958984255, 46.72084260163957]),
            {
              "system:index": "13"
            }),
        ee.Feature(
            ee.Geometry.Point([33.01833435058582, 46.7288444568548]),
            {
              "system:index": "14"
            }),
        ee.Feature(
            ee.Geometry.Point([32.97713562011707, 46.716605844827185]),
            {
              "system:index": "15"
            }),
        ee.Feature(
            ee.Geometry.Point([32.98812194824207, 46.72319621167778]),
            {
              "system:index": "16"
            }),
        ee.Feature(
            ee.Geometry.Point([32.943489990234255, 46.71566429813562]),
            {
              "system:index": "17"
            }),
        ee.Feature(
            ee.Geometry.Point([32.95378967285144, 46.71707661201234]),
            {
              "system:index": "18"
            }),
        ee.Feature(
            ee.Geometry.Point([32.921517333984255, 46.714251947295146]),
            {
              "system:index": "19"
            }),
        ee.Feature(
            ee.Geometry.Point([32.927010498046755, 46.74108029257262]),
            {
              "system:index": "20"
            }),
        ee.Feature(
            ee.Geometry.Point([32.965462646484255, 46.744374081689706]),
            {
              "system:index": "21"
            }),
        ee.Feature(
            ee.Geometry.Point([32.88169189453113, 46.72319621167778]),
            {
              "system:index": "22"
            }),
        ee.Feature(
            ee.Geometry.Point([32.822640380859255, 46.658670159268596]),
            {
              "system:index": "23"
            }),
        ee.Feature(
            ee.Geometry.Point([32.68943115234363, 46.646415635488104]),
            {
              "system:index": "24"
            }),
        ee.Feature(
            ee.Geometry.Point([32.69286437988269, 46.66950838492222]),
            {
              "system:index": "25"
            }),
        ee.Feature(
            ee.Geometry.Point([32.78556152343738, 46.63085781802376]),
            {
              "system:index": "26"
            }),
        ee.Feature(
            ee.Geometry.Point([32.68119140624988, 46.57047001628991]),
            {
              "system:index": "27"
            }),
        ee.Feature(
            ee.Geometry.Point([32.66402526855457, 46.597369771878085]),
            {
              "system:index": "28"
            }),
        ee.Feature(
            ee.Geometry.Point([32.58506103515613, 46.56338891479942]),
            {
              "system:index": "29"
            }),
        ee.Feature(
            ee.Geometry.Point([32.53905578613269, 46.62897171799363]),
            {
              "system:index": "30"
            }),
        ee.Feature(
            ee.Geometry.Point([32.49511047363269, 46.59453884720395]),
            {
              "system:index": "31"
            }),
        ee.Feature(
            ee.Geometry.Point([32.51433654785144, 46.57755019341825]),
            {
              "system:index": "32"
            }),
        ee.Feature(
            ee.Geometry.Point([32.45528503417957, 46.55016838545848]),
            {
              "system:index": "33"
            }),
        ee.Feature(
            ee.Geometry.Point([32.39005371093738, 46.55630688893427]),
            {
              "system:index": "34"
            }),
        ee.Feature(
            ee.Geometry.Point([32.465584716796755, 46.50245328250222]),
            {
              "system:index": "35"
            }),
        ee.Feature(
            ee.Geometry.Point([32.55965515136707, 46.54875170913113]),
            {
              "system:index": "36"
            }),
        ee.Feature(
            ee.Geometry.Point([32.53493591308582, 46.543556912913154]),
            {
              "system:index": "37"
            }),
        ee.Feature(
            ee.Geometry.Point([32.48893066406238, 46.53505526496661]),
            {
              "system:index": "38"
            }),
        ee.Feature(
            ee.Geometry.Point([32.41820617675769, 46.49914474208473]),
            {
              "system:index": "39"
            }),
        ee.Feature(
            ee.Geometry.Point([32.36533447265613, 46.54166777285228]),
            {
              "system:index": "40"
            }),
        ee.Feature(
            ee.Geometry.Point([32.37975402832019, 46.518047975540036]),
            {
              "system:index": "41"
            }),
        ee.Feature(
            ee.Geometry.Point([32.40927978515613, 46.532221086503064]),
            {
              "system:index": "42"
            }),
        ee.Feature(
            ee.Geometry.Point([32.44155212402332, 46.520410417490545]),
            {
              "system:index": "43"
            }),
        ee.Feature(
            ee.Geometry.Point([32.46489807128894, 46.53033155202261]),
            {
              "system:index": "44"
            }),
        ee.Feature(
            ee.Geometry.Point([32.654382642614046, 46.61541624265527]),
            {
              "system:index": "45"
            }),
        ee.Feature(
            ee.Geometry.Point([32.64820283304373, 46.63475049328525]),
            {
              "system:index": "46"
            })]),
    puntosNoAfectado = /* color: #98ff00 */ee.FeatureCollection(
        [ee.Feature(
            ee.Geometry.Point([33.16112702737967, 46.75145329666948]),
            {
              "system:index": "0"
            }),
        ee.Feature(
            ee.Geometry.Point([33.13915437112967, 46.74392532881744]),
            {
              "system:index": "1"
            }),
        ee.Feature(
            ee.Geometry.Point([33.08902924905936, 46.72839557472698]),
            {
              "system:index": "2"
            }),
        ee.Feature(
            ee.Geometry.Point([33.05881684671561, 46.7218058430188]),
            {
              "system:index": "3"
            }),
        ee.Feature(
            ee.Geometry.Point([33.03753083597342, 46.713802943741605]),
            {
              "system:index": "4"
            }),
        ee.Feature(
            ee.Geometry.Point([33.003198560582796, 46.708153123735805]),
            {
              "system:index": "5"
            }),
        ee.Feature(
            ee.Geometry.Point([32.98259919534842, 46.704857122274355]),
            {
              "system:index": "6"
            }),
        ee.Feature(
            ee.Geometry.Point([32.94895356546561, 46.704386248494075]),
            {
              "system:index": "7"
            }),
        ee.Feature(
            ee.Geometry.Point([32.92698090921561, 46.70674057632384]),
            {
              "system:index": "8"
            }),
        ee.Feature(
            ee.Geometry.Point([32.90844148050467, 46.70014819964794]),
            {
              "system:index": "9"
            }),
        ee.Feature(
            ee.Geometry.Point([32.89745515237967, 46.68931611891296]),
            {
              "system:index": "10"
            }),
        ee.Feature(
            ee.Geometry.Point([32.88028901468436, 46.677539653729106]),
            {
              "system:index": "11"
            }),
        ee.Feature(
            ee.Geometry.Point([32.874109205114046, 46.66199078888985]),
            {
              "system:index": "12"
            }),
        ee.Feature(
            ee.Geometry.Point([32.8467576642616, 46.6496060493393]),
            {
              "system:index": "13"
            }),
        ee.Feature(
            ee.Geometry.Point([32.822725071488165, 46.635463597847234]),
            {
              "system:index": "14"
            }),
        ee.Feature(
            ee.Geometry.Point([32.73895431953504, 46.62320381611285]),
            {
              "system:index": "15"
            }),
        ee.Feature(
            ee.Geometry.Point([32.69706894355848, 46.61801614943462]),
            {
              "system:index": "16"
            }),
        ee.Feature(
            ee.Geometry.Point([32.773286594925665, 46.602450167046825]),
            {
              "system:index": "17"
            }),
        ee.Feature(
            ee.Geometry.Point([32.629957570774, 46.54369499821727]),
            {
              "system:index": "18"
            }),
        ee.Feature(
            ee.Geometry.Point([32.61828459714119, 46.5361380627769]),
            {
              "system:index": "19"
            }),
        ee.Feature(
            ee.Geometry.Point([32.51872099850838, 46.525273125395856]),
            {
              "system:index": "20"
            }),
        ee.Feature(
            ee.Geometry.Point([32.49743498776619, 46.50684500335325]),
            {
              "system:index": "21"
            }),
        ee.Feature(
            ee.Geometry.Point([32.474089040500566, 46.48935613628767]),
            {
              "system:index": "22"
            }),
        ee.Feature(
            ee.Geometry.Point([32.441130056125566, 46.47848184325378]),
            {
              "system:index": "23"
            }),
        ee.Feature(
            ee.Geometry.Point([32.34293974850838, 46.5658874135172]),
            {
              "system:index": "24"
            }),
        ee.Feature(
            ee.Geometry.Point([32.39581145260994, 46.57580024018706]),
            {
              "system:index": "25"
            }),
        ee.Feature(
            ee.Geometry.Point([32.43495024655525, 46.57721621038549]),
            {
              "system:index": "26"
            }),
        ee.Feature(
            ee.Geometry.Point([32.4596694848365, 46.587126966508144]),
            {
              "system:index": "27"
            }),
        ee.Feature(
            ee.Geometry.Point([32.48438872311775, 46.63335320772251]),
            {
              "system:index": "28"
            }),
        ee.Feature(
            ee.Geometry.Point([32.51734770749275, 46.636182104094665]),
            {
              "system:index": "29"
            }),
        ee.Feature(
            ee.Geometry.Point([32.570219411594316, 46.63335320772251]),
            {
              "system:index": "30"
            }),
        ee.Feature(
            ee.Geometry.Point([32.58875884030525, 46.6173200016379]),
            {
              "system:index": "31"
            }),
        ee.Feature(
            ee.Geometry.Point([32.61485136960213, 46.63099568111537]),
            {
              "system:index": "32"
            }),
        ee.Feature(
            ee.Geometry.Point([32.63476408932869, 46.647967580569016]),
            {
              "system:index": "33"
            }),
        ee.Feature(
            ee.Geometry.Point([32.662916555149, 46.66729020436287]),
            {
              "system:index": "34"
            }),
        ee.Feature(
            ee.Geometry.Point([32.72082247330035, 46.679565016650926]),
            {
              "system:index": "35"
            }),
        ee.Feature(
            ee.Geometry.Point([32.759961267245664, 46.67909392230627]),
            {
              "system:index": "36"
            }),
        ee.Feature(
            ee.Geometry.Point([32.79772677017535, 46.68710196756302]),
            {
              "system:index": "37"
            }),
        ee.Feature(
            ee.Geometry.Point([32.817639489901914, 46.69652167756827]),
            {
              "system:index": "38"
            }),
        ee.Feature(
            ee.Geometry.Point([32.84922518326129, 46.71771001828397]),
            {
              "system:index": "39"
            }),
        ee.Feature(
            ee.Geometry.Point([32.889050622714414, 46.74594820205341]),
            {
              "system:index": "40"
            }),
        ee.Feature(
            ee.Geometry.Point([32.91170992447223, 46.74877120726575]),
            {
              "system:index": "41"
            }),
        ee.Feature(
            ee.Geometry.Point([32.9872409303316, 46.75112359867248]),
            {
              "system:index": "42"
            }),
        ee.Feature(
            ee.Geometry.Point([33.02157320572223, 46.74924169376065]),
            {
              "system:index": "43"
            }),
        ee.Feature(
            ee.Geometry.Point([33.084057946933164, 46.770409335567635]),
            {
              "system:index": "44"
            }),
        ee.Feature(
            ee.Geometry.Point([33.32375230927032, 46.785268880953]),
            {
              "system:index": "45"
            }),
        ee.Feature(
            ee.Geometry.Point([33.262640859075006, 46.78855996945235]),
            {
              "system:index": "46"
            }),
        ee.Feature(
            ee.Geometry.Point([33.27019395966094, 46.74576012362057]),
            {
              "system:index": "47"
            }),
        ee.Feature(
            ee.Geometry.Point([33.31963243622344, 46.74858313868258]),
            {
              "system:index": "48"
            }),
        ee.Feature(
            ee.Geometry.Point([33.16033067841094, 46.754228725273556]),
            {
              "system:index": "49"
            }),
        ee.Feature(
            ee.Geometry.Point([33.213202382512506, 46.755640029519235]),
            {
              "system:index": "50"
            })]);

//script
var aoi = ee.Geometry.Polygon([[
  [32.25, 46.45], [33.42, 46.45], [33.42, 46.82], [32.25, 46.82]
]]);
var PRE  = ['2023-05-01', '2023-06-05'];   // antes de la rotura
var POST = ['2023-06-09', '2023-06-20'];   // dia 6 sale mitad
var ESCALA = 20;
var CAIDA_DB = 3; 
Map.centerObject(aoi, 11);
Map.addLayer(ee.Image().paint(aoi, 0, 2), {palette: ['yellow']}, '0. AOI');

// ===== 1. RESULTADO DEL SCRIPT 2 ============================================
var s1 = ee.ImageCollection('COPERNICUS/S1_GRD')
  .filterBounds(aoi)
  .filter(ee.Filter.eq('instrumentMode', 'IW'))
  .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VV'))
  .select('VV');

var primeraPost = ee.Image(s1.filterDate(POST[0], POST[1]).sort('system:time_start').first());
var orbita = primeraPost.get('relativeOrbitNumber_start');
var fechaPost = ee.Date(primeraPost.get('system:time_start'));
var s1Orb = s1.filter(ee.Filter.eq('relativeOrbitNumber_start', orbita));

// Pre: mediana de varias pasadas secas (reduce ruido)
var vvPre = s1Orb.filterDate(PRE[0], PRE[1]).median().clip(aoi);
// Post: mosaico de las escenas de ese día y esa órbita (el agua baja en días)
var vvPost = s1Orb.filterDate(fechaPost, fechaPost.advance(1, 'day')).mosaic().clip(aoi);

// ===== 2. FILTRO DEL SPECKLE ================================================
var suav = function (img) { return img.focalMedian(50, 'circle', 'meters'); };
var vvPreS  = suav(vvPre);
var vvPostS = suav(vvPost);
var cambio = vvPostS.subtract(vvPreS).rename('cambio');
Map.addLayer(cambio, {min: -8, max: 8, palette: ['0000ff', 'ffffff', 'ff0000']},
  '4. Cambio VV post − pre (dB; azul = baja la señal)');

// ===== 3. HISTOGRAMA Y UMBRAL DE OTSU SOBRE VV POST ==========================
function otsu(histograma) {
  histograma = ee.Dictionary(histograma);
  var cuentas = ee.Array(histograma.get('histogram'));
  var medias  = ee.Array(histograma.get('bucketMeans'));
  var n       = medias.length().get([0]);
  var total   = cuentas.reduce(ee.Reducer.sum(), [0]).get([0]);
  var suma    = medias.multiply(cuentas).reduce(ee.Reducer.sum(), [0]).get([0]);
  var media   = suma.divide(total);
  var varEntre = ee.List.sequence(1, n.subtract(1)).map(function (i) {
    var cA = cuentas.slice(0, 0, i);
    var nA = cA.reduce(ee.Reducer.sum(), [0]).get([0]);
    var mA = medias.slice(0, 0, i).multiply(cA)
      .reduce(ee.Reducer.sum(), [0]).get([0]).divide(nA);
    var nB = total.subtract(nA);
    var mB = suma.subtract(nA.multiply(mA)).divide(nB);
    return nA.multiply(mA.subtract(media).pow(2))
      .add(nB.multiply(mB.subtract(media).pow(2)));
  });
  return medias.slice(0, 0, n.subtract(1)).sort(varEntre).get([-1]);
}
var umbralVV = ee.Number(otsu(vvPostS.reduceRegion({
  reducer: ee.Reducer.histogram(255, 0.1),
  geometry: aoi, scale: ESCALA, maxPixels: 1e10, bestEffort: true
}).get('VV')));
print('5. Umbral de Otsu para VV post (dB):', umbralVV,
      '(orientativo en la bibliografía: −16 a −18 dB)');

var aguaPost = vvPostS.lt(umbralVV).rename('m');            // superficie lisa en post
var caida    = cambio.lt(-CAIDA_DB).rename('m');           // la señal bajó
var aguaPerm = ee.Image('JRC/GSW1_4/GlobalSurfaceWater').select('occurrence')
  .gt(80).unmask(0).clip(aoi);                             // ríos, balsas, lagunas
var pendiente = ee.Terrain.slope(ee.Image('USGS/SRTMGL1_003')).clip(aoi);
var llano = pendiente.lt(5);    

var inundado = aguaPost.and(caida).and(aguaPerm.not()).and(llano).rename('m');
// Limpieza: quitar grupos menores de 10 píxeles (0,4 ha a 20 m)
var tam = inundado.selfMask().connectedPixelCount({maxSize: 50, eightConnected: true});
var inundadoLimpio = inundado.updateMask(tam.gte(10)).unmask(0).clip(aoi).rename('m');
var pred = inundadoLimpio.rename('pred');
Map.addLayer(pred.selfMask(), {palette: ['0000ff']}, '1. Predicción inundación');

// ===== 2. PUNTOS DE VALIDACIÓN ==============================================
// Composites → dNBR → umbral de Otsu → limpieza → máscaras auxiliares.
var S2 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED');
var CS = ee.ImageCollection('GOOGLE/CLOUD_SCORE_PLUS/V1/S2_HARMONIZED');
var BANDAS = ['B2', 'B3', 'B4', 'B8', 'B11', 'B12'];

function mascaraS2(img) {
  return img.select(BANDAS).divide(10000)
    .updateMask(img.select('cs_cdf').gte(0.60))
    .set('system:time_start', img.get('system:time_start'));
}
var post = S2.filterBounds(aoi).filterDate('2023-06-07', '2023-06-18')
  .linkCollection(CS, ['cs_cdf']).map(mascaraS2).median().clip(aoi);
Map.addLayer(post, {bands: ['B8', 'B11', 'B4'], min: 0, max: 0.4}, '2a. Sentinel-2 POST (agua en oscuro)');
Map.addLayer(ee.Image.cat([vvPre, vvPost, vvPost]), {min: -25, max: 0}, '2b. Radar RGB pre/post/post (agua en rojo)', false);

// Puntos propuestos por muestreo estratificado sobre la predicción: sirven de
// guía para fotointerpretar (se revisan uno a uno con el Inspector)
var candidatos = pred.stratifiedSample({
  numPoints: 40, classBand: 'pred', region: aoi, scale: ESCALA,
  seed: 42, geometries: true, tileScale: 4
});
Map.addLayer(candidatos, {color: 'ffff00'}, '2d. Puntos propuestos para fotointerpretar', false);
var validacion;
if (typeof puntosAfectado !== 'undefined' && typeof puntosNoAfectado !== 'undefined') {
  validacion = ee.FeatureCollection(puntosAfectado).map(function (f) { return f.set('clase', 1); })
    .merge(ee.FeatureCollection(puntosNoAfectado).map(function (f) { return f.set('clase', 0); }));
  print('2. Validación con puntos DIBUJADOS (fotointerpretados).');
  print('2. Nº de puntos por clase:', validacion.aggregate_histogram('clase'));
  Map.addLayer(validacion.filter(ee.Filter.eq('clase', 1)), {color: 'ff0000'}, '2d. Puntos referencia: inundado');
  Map.addLayer(validacion.filter(ee.Filter.eq('clase', 0)), {color: '00ff00'}, '2e. Puntos referencia: no inundado');
var muestras = pred.sampleRegions({
  collection: validacion, properties: ['clase'], scale: ESCALA, geometries: true, tileScale: 4
});
//print('3. Muestras (clase = referencia, pred = mapa):', muestras.limit(10)); //excede memoria
// Aciertos y errores en el mapa
var iguales = ee.Filter.equals({leftField: 'clase', rightField: 'pred'});
Map.addLayer(muestras.filter(iguales),       {color: 'ffffff'}, '3a. Aciertos (blanco)');
Map.addLayer(muestras.filter(iguales.not()), {color: '000000'}, '3b. Errores (negro)');

// ===== 4. MATRIZ DE CONFUSIÓN Y MÉTRICAS ====================================
var matriz = muestras.errorMatrix('clase', 'pred');
print('4. Matriz de confusión (filas = referencia, columnas = mapa; 0 = no afectado, 1 = afectado):', matriz);
print('4. Exactitud global:', matriz.accuracy());
print('4. Kappa:', matriz.kappa());
print('4. Exactitud del productor por clase (1 − omisión):', matriz.producersAccuracy());
print('4. Exactitud del usuario por clase (1 − comisión):', matriz.consumersAccuracy());
}else {
  print('Falta puntosAfectado y puntosNoAfectado');
}


var ref = post.normalizedDifference(['B3', 'B11']).gt(0)
  .and(aguaPerm.not())
  .unmask(0).clip(aoi).rename('ref');
Map.addLayer(ref.selfMask(), {palette: ['0000ff']}, '5a. Referencia óptica Sentinel-2 (MNDWI > 0)', false);

// Mapa de acuerdo: 1 = solo referencia, 2 = solo nuestro mapa, 3 = ambos
var acuerdo = pred.multiply(2).add(ref).selfMask();
Map.addLayer(acuerdo, {min: 1, max: 3, palette: ['0000ff', 'ff0000', '800080']},
  '5b. Acuerdo (azul: solo Sentinel-2 · rojo: solo nuestro · morado: ambos)');

var HA = ee.Image.pixelArea().divide(1e4);
print('5. Superficie según nuestro mapa (ha):', pred.multiply(HA).reduceRegion({
  reducer: ee.Reducer.sum(), geometry: aoi, scale: ESCALA, maxPixels: 1e10, tileScale: 4
}).get('pred'));
print('5. Superficie según Sentinel-2:', ref.multiply(HA).reduceRegion({
  reducer: ee.Reducer.sum(), geometry: aoi, scale: ESCALA, maxPixels: 1e10, tileScale: 4
}).get('ref'));

// Acuerdo en superficie: hectáreas de cada combinación
var haAcuerdo = ee.List(HA.addBands(acuerdo.rename('acuerdo')).reduceRegion({
  reducer: ee.Reducer.sum().group({groupField: 1, groupName: 'acuerdo'}),
  geometry: aoi, scale: ESCALA, maxPixels: 1e10, tileScale: 4
}).get('groups'));
print('5. Hectáreas por combinación (1 solo Sentinel-2 · 2 solo nuestro · 3 ambos):', haAcuerdo);
