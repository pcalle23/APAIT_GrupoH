/*
*
* GRUPO H
* Rotura de la presa de Nova Kajovka
* Script 1: Agua perdida
*
*/

var aoi = ee.Geometry.Polygon([[[33.30, 46.72], [35.35, 46.72], [35.35, 47.85], [33.30, 47.85]]]);
var INICIO = '2023-05-01';
var FIN = '2023-08-31';
var ESCALA_SERIE = 30;
var UMBRAL_MNDWI = 0;

Map.centerObject(aoi, 9);
Map.addLayer(ee.Image().paint(aoi, 0, 2), {palette: ['yellow']}, '0. AOI',false); 

// ===== 1. ZONA DEL EMBALSE A PARTIR DE JRC GLOBAL SURFACE WATER ==============
var extMax = ee.Image('JRC/GSW1_4/GlobalSurfaceWater').select('max_extent').clip(aoi);
var zona = extMax.selfMask().rename('zona');
Map.addLayer(extMax.selfMask(), {palette: ['0000ff']}, '1a. Extensión máxima histórica (JRC)');
Map.addLayer(zona, {palette: ['00ffff'], opacity: 0.4}, '1b. Zona de análisis', false);

print('1. Superficie máxima histórica JRC en el AOI (ha):',
  extMax.selfMask().multiply(ee.Image.pixelArea()).divide(1e4).reduceRegion({
    reducer: ee.Reducer.sum(), geometry: aoi, scale: ESCALA_SERIE, maxPixels: 1e10, tileScale: 4
  }).get('max_extent'));
  
  // ===== 2. COLECCIÓN SENTINEL-2 ENMASCARADA ===================================
var S2 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED');
var CS = ee.ImageCollection('GOOGLE/CLOUD_SCORE_PLUS/V1/S2_HARMONIZED');

var BANDAS = ['B2', 'B3', 'B4', 'B8', 'B11', 'B12'];

var s2col = S2.filterBounds(aoi).filterDate(INICIO, FIN)
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 85)); //descartar imagenes con nubes menor a 85%
var cscol = CS.filterBounds(aoi).filterDate(INICIO, FIN);
print('2. Nº de escenas Sentinel-2:', s2col.size());

function imagenDia(fecha) {
  var f = ee.Date.parse('YYYY-MM-dd', fecha);
  var s2 = s2col.filterDate(f, f.advance(1, 'day')).mosaic();
  var cs = cscol.filterDate(f, f.advance(1, 'day')).mosaic();
  return s2.select(BANDAS).divide(10000)
    .updateMask(cs.select('cs_cdf').gte(0.60))   // fuera nubes y sombras
    .clip(aoi)
    .set('system:time_start', f.millis())
    .set('fecha', fecha);
}

// Lista de días con imagen (solo metadatos)
function fechas(coleccion) {
  return coleccion.aggregate_array('system:time_start')
    .map(function (t) { return ee.Date(t).format('YYYY-MM-dd'); })
    .distinct();
}

var diasS2 = fechas(s2col);
var diasCS = fechas(cscol);
var dias = diasS2.filter(ee.Filter.inList('item', diasCS));
// Algunos días tienen escena Sentinel-2 pero no máscara Cloud Score+:
// sin ella el mosaico de nubes no tendría bandas, así que se descartan.
print('2. Días con Sentinel-2:', diasS2.length());
print('2. Días con Sentinel-2 y Cloud Score+ (mosaicos diarios):', dias.length());
var porDia = ee.ImageCollection.fromImages(dias.map(imagenDia));

// ===== 3. HISTOGRAMA ========================================================
var post = S2.filterBounds(aoi).filterDate('2023-06-20', '2023-07-31')
  .linkCollection(CS, ['cs_cdf']).map(function (img) {
    return img.select(BANDAS).divide(10000).updateMask(img.select('cs_cdf').gte(0.60));
  }).median().clip(aoi);
var mndwiEj = post.normalizedDifference(['B3', 'B11']).updateMask(zona).rename('MNDWI');
Map.addLayer(mndwiEj, {min: -0.6, max: 0.6, palette: ['ffffff', '00ffff', '0000ff']}, 'MNDWI' );
print(ui.Chart.image.histogram({
  image: mndwiEj, region: aoi, scale: ESCALA_SERIE, maxBuckets: 200, maxPixels: 1e9
}).setOptions({
  title: '3. Histograma de MNDWI (pico izquierdo = barro/seco; pico derecho = agua)',
  hAxis: {title: 'MNDWI'}, vAxis: {title: 'nº de píxeles'}, legend: {position: 'none'}
}), false);

// ===== 4. UMBRAL DE OTSU ====================================================
// Busca el valor que maximiza la varianza entre las dos clases del histograma.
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

var hist = mndwiEj.reduceRegion({
  reducer: ee.Reducer.histogram(255, 0.01),
  geometry: aoi, scale: ESCALA_SERIE, maxPixels: 1e10, bestEffort: true
}).get('MNDWI');
var umbralOtsu = ee.Number(otsu(hist));
print('3. Umbral de Otsu para MNDWI:', umbralOtsu);
print('3. Umbral de la bibliografía:', UMBRAL_MNDWI);
UMBRAL_MNDWI = umbralOtsu;

// ===== 4. SUPERFICIE DE AGUA Y FRACCIÓN VÁLIDA POR FECHA ======================
// Superficie total de la zona de análisis (se calcula una sola vez)
var zonaHa = ee.Number(zona.gt(0).multiply(ee.Image.pixelArea()).divide(1e4).reduceRegion({
  reducer: ee.Reducer.sum(), geometry: aoi, scale: ESCALA_SERIE, maxPixels: 1e10
}).get('zona'));
function superficieAgua(img) {
  var ha = ee.Image.pixelArea().divide(1e4);
  // Banda 1: hectáreas de agua (los píxeles con nube quedan enmascarados)
  var agua = img.normalizedDifference(['B3', 'B11']).gt(UMBRAL_MNDWI)
    .multiply(ha).rename('agua');
  // Banda 2: hectáreas con dato válido (sin nube y dentro de la escena)
  var valido = img.select('B3').mask().gt(0).multiply(ha).rename('valido');
  // Una sola reducción por fecha para las dos bandas (más rápido)
  // tileScale: 4 divide el cálculo en teselas más pequeñas: evita el error
  // "memory capacity exceeded" a cambio de tardar algo más.
  var suma = agua.addBands(valido).updateMask(zona).reduceRegion({
    reducer: ee.Reducer.sum(), geometry: aoi, scale: ESCALA_SERIE,
    maxPixels: 1e10, tileScale: 4
  });
    return ee.Feature(null, {
    'system:time_start': img.get('system:time_start'),
    fecha: img.get('fecha'),
    ha_agua: suma.get('agua'),
    fraccion_valida: ee.Number(suma.get('valido')).divide(zonaHa)
  });
}
var serieTodas = ee.FeatureCollection(porDia.map(superficieAgua));
var serieAgua  = serieTodas.filter(ee.Filter.gt('fraccion_valida', 0.85));
print('4. Fechas válidas (>85 % de la zona sin nubes):', serieAgua.size());

// ===== 5. GRÁFICOS: TODAS LAS FECHAS FRENTE A SOLO LAS VÁLIDAS ================
print(ui.Chart.feature.byFeature({
  features: serieTodas, xProperty: 'system:time_start', yProperties: ['ha_agua']
}).setChartType('ScatterChart').setOptions({
  title: '5a. Superficie de agua, todas las fechas (las nubes "quitan" agua)',
  vAxis: {title: 'ha'}, pointSize: 2, legend: {position: 'none'}, colors: ['999999']
}));

print(ui.Chart.feature.byFeature({
  features: serieAgua, xProperty: 'system:time_start', yProperties: ['ha_agua']
}).setChartType('LineChart').setOptions({
  title: '5b. Superficie de agua, solo fechas válidas',
  vAxis: {title: 'ha'}, pointSize: 3, lineWidth: 1, legend: {position: 'none'}, colors: ['0000ff']
}));

// ===== 6. MAPAS DE LAS FECHAS DE MÁXIMO Y MÍNIMO ==============================
// Las fechas extremas se piden UNA sola vez al servidor con evaluate().
// Con la fecha ya en el navegador, los mapas se construyen con imagenDia():
// si se construyeran desde serieAgua, cada tesela del mapa recalcularía
// la serie entera y GEE agotaría la memoria.
function mapaFecha(fecha, nombre, color) {
  var img = imagenDia(fecha);
  Map.addLayer(img, {bands: ['B8', 'B11', 'B4'], min: 0, max: 0.4}, nombre + ' · imagen', false);
  Map.addLayer(img.normalizedDifference(['B3', 'B11']).gt(UMBRAL_MNDWI)
    .updateMask(zona).selfMask(), {palette: [color]}, nombre, false);
}

var maximo = ee.Feature(serieAgua.sort('ha_agua', false).first());
var minimo = ee.Feature(serieAgua.sort('ha_agua').first());
ee.Dictionary({
  fechaMax: maximo.get('fecha'), haMax: maximo.get('ha_agua'),
  fechaMin: minimo.get('fecha'), haMin: minimo.get('ha_agua')
}).evaluate(function (e, error) {
  if (error) { print('6. Error al calcular las fechas extremas:', error); return; }
  print('6. Máximo: ' + e.fechaMax + ' · ' + Math.round(e.haMax) + ' ha');
  print('6. Mínimo: ' + e.fechaMin + ' · ' + Math.round(e.haMin) + ' ha');
  print('6. Superficie perdida (ha):', Math.round(e.haMax - e.haMin), ' ha');
  mapaFecha(e.fechaMax, '6a. Agua en la fecha de MÁXIMO (' + e.fechaMax + ')', '08306b');
  mapaFecha(e.fechaMin, '6b. Agua en la fecha de MÍNIMO (' + e.fechaMin + ')', 'ff0000');
});

// ===== 7. FRECUENCIA DE AGUA EN EL PERIODO ===================================
// % de observaciones válidas en las que el píxel tenía agua
// Se calcula escena a escena (no con los mosaicos diarios): es mucho más
// ligero para el mapa. Los píxeles con nube no cuentan.
var frecuencia = s2col.linkCollection(CS, ['cs_cdf']).map(function (img) {
  return img.normalizedDifference(['B3', 'B11']).gt(UMBRAL_MNDWI)
    .updateMask(img.select('cs_cdf').gte(0.60));
}).mean().multiply(100).updateMask(zona).clip(aoi);
Map.addLayer(frecuencia, {min: 0, max: 100, palette: ['ffffcc', '41b6c4', '081d58']},
  '7. Frecuencia de agua ' + INICIO.slice(0, 4) + '–' + FIN.slice(0, 4) + ' (%)',false);

// ===== 8. EXPORTAR LA SERIE (por si el gráfico tarda demasiado) ===============
Export.table.toDrive({
  collection: serieAgua, description: 'serie_agua_embalse',
  folder: 'APAIT', fileFormat: 'CSV',
  selectors: ['fecha', 'ha_agua', 'fraccion_valida']
});