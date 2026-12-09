/*
*
* GRUPO H
* Rotura de la presa de Nova Kajovka
* Script 3: Validación resultados
*
*/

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
// Es la misma cadena de los scripts S2_3 y S2_4a, condensada.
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
  print('AVISO: Aún no habéis dibujado `puntosAfectado` y `puntosNoAfectado`.');
  print('Usad la herramienta de marcador de GEE (arriba a la izquierda del mapa), cread dos capas tipo FeatureCollection con esos nombres exactos (30-50 puntos cada una) y pulsad Run.');
}

// ==========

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