/*
*
* GRUPO H
* Rotura de la presa de Nova Kajovka
* Script 4: Mapa
*
*/

// ===== 0. ZONA DE ESTUDIO Y PARÁMETROS ======================================
var aoi = ee.Geometry.Polygon([[
  [32.25, 46.45], [35.35, 46.45], [35.35, 47.85], [32.25, 47.85]
]]);

var aoiEmbalse = ee.Geometry.Polygon([[
  [33.30, 46.72], [35.35, 46.72], [35.35, 47.85], [33.30, 47.85]
]]);
var aoiRio = ee.Geometry.Polygon([[
  [32.25, 46.45], [33.42, 46.45], [33.42, 46.82], [32.25, 46.82]
]]);

var FECHA_MAX = '2023-05-24';
var FECHA_MIN = '2023-07-13';
var UMBRAL_MNDWI = 0.0;
var ESCALA_SERIE = 30;

var PRE  = ['2023-05-01', '2023-06-05'];
var POST = ['2023-06-09', '2023-06-20'];
var ESCALA = 20;
var CAIDA_DB = 3;

// ===== 1. RESULTADO ZONA 1: EMBALSE DE KAJOVKA (Script 1) ===================
var S2 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED');
var CS = ee.ImageCollection('GOOGLE/CLOUD_SCORE_PLUS/V1/S2_HARMONIZED');
var BANDAS = ['B2', 'B3', 'B4', 'B8', 'B11', 'B12'];

function imagenDia(fecha) {
  var f = ee.Date.parse('YYYY-MM-dd', fecha);
  var s2 = S2.filterBounds(aoiEmbalse).filterDate(f, f.advance(1, 'day')).mosaic();
  var cs = CS.filterBounds(aoiEmbalse).filterDate(f, f.advance(1, 'day')).mosaic();
  return s2.select(BANDAS).divide(10000)
    .updateMask(cs.select('cs_cdf').gte(0.60))
    .clip(aoiEmbalse);
}

var jrc = ee.Image('JRC/GSW1_4/GlobalSurfaceWater');
var zona = jrc.select('max_extent').clip(aoiEmbalse).selfMask();

var aguaMax = imagenDia(FECHA_MAX).normalizedDifference(['B3', 'B11']).gt(UMBRAL_MNDWI)
  .updateMask(zona).unmask(0);
var aguaMin = imagenDia(FECHA_MIN).normalizedDifference(['B3', 'B11']).gt(UMBRAL_MNDWI)
  .updateMask(zona).unmask(0);

var aguaRemanente = aguaMin.clip(aoiEmbalse).rename('m');
var aguaPerdida   = aguaMax.and(aguaMin.not()).clip(aoiEmbalse).rename('m');

// ===== 2. RESULTADO ZONA 2: INUNDACIÓN BAJO DNIÉPER (Script 2) ==============
var s1 = ee.ImageCollection('COPERNICUS/S1_GRD')
  .filterBounds(aoiRio)
  .filter(ee.Filter.eq('instrumentMode', 'IW'))
  .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VV'))
  .select('VV');

var primeraPost = ee.Image(s1.filterDate(POST[0], POST[1]).sort('system:time_start').first());
var orbita = primeraPost.get('relativeOrbitNumber_start');
var fechaPost = ee.Date(primeraPost.get('system:time_start'));
var s1Orb = s1.filter(ee.Filter.eq('relativeOrbitNumber_start', orbita));

var vvPre  = s1Orb.filterDate(PRE[0], PRE[1]).median().clip(aoiRio);
var vvPost = s1Orb.filterDate(fechaPost, fechaPost.advance(1, 'day')).mosaic().clip(aoiRio);

var suav = function (img) { return img.focalMedian(50, 'circle', 'meters'); };
var vvPreS  = suav(vvPre);
var vvPostS = suav(vvPost);
var cambio  = vvPostS.subtract(vvPreS).rename('cambio');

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
  geometry: aoiRio, scale: ESCALA, maxPixels: 1e10, bestEffort: true
}).get('VV')));

var aguaPost  = vvPostS.lt(umbralVV).rename('m');
var caida     = cambio.lt(-CAIDA_DB).rename('m');
var aguaPerm  = jrc.select('occurrence').gt(80).unmask(0).clip(aoiRio);
var pendiente = ee.Terrain.slope(ee.Image('USGS/SRTMGL1_003')).clip(aoiRio);
var llano     = pendiente.lt(5);

var inundado = aguaPost.and(caida).and(aguaPerm.not()).and(llano).rename('m');
var tam = inundado.selfMask().connectedPixelCount({maxSize: 50, eightConnected: true});
var inundadoLimpio = inundado.updateMask(tam.gte(10)).unmask(0).clip(aoiRio).rename('m');

// ===== 3. MAPA LIMPIO PARA PRESENTAR (Ejercicio_3d) =========================
Map.layers().reset();
Map.setOptions('SATELLITE');
Map.centerObject(aoi, 8);

Map.addLayer(aguaRemanente.selfMask(),  {palette: ['08306b']}, '1. Agua remanente embalse (S2)');
Map.addLayer(aguaPerdida.selfMask(),    {palette: ['fdae61']}, '2. Agua perdida / lecho embalse (S2)');
Map.addLayer(inundadoLimpio.selfMask(), {palette: ['00ffff']}, '3. Llanura inundada aguas abajo (S1)');
Map.addLayer(ee.Image().paint(aoi, 0, 2), {palette: ['ffff00']}, '4. AOI', false);

// ===== 4. LEYENDA (Ejercicio_3d) ============================================
var leyenda = ui.Panel({style: {position: 'bottom-left', padding: '8px 12px'}});
leyenda.add(ui.Label('Rotura presa Nova Kajovka (06/06/2023)', {fontWeight: 'bold', margin: '0 0 6px 0'}));

var itemsLeyenda = [
  {color: '08306b', nombre: 'Agua remanente embalse (Sentinel-2)'},
  {color: 'fdae61', nombre: 'Superficie perdida embalse (Sentinel-2)'},
  {color: '00ffff', nombre: 'Área inundada aguas abajo (Sentinel-1)'}
];
itemsLeyenda.forEach(function (it) {
  leyenda.add(ui.Panel([
    ui.Label('', {backgroundColor: '#' + it.color, padding: '8px', margin: '0 6px 4px 0'}),
    ui.Label(it.nombre, {margin: '0 0 4px 0'})
  ], ui.Panel.Layout.flow('horizontal')));
});
Map.add(leyenda);
// ===== 5. PANEL LATERAL CON TÍTULO, DATOS, CIFRA Y GRÁFICO (Ejercicio_3d) ===
var HA = ee.Image.pixelArea().divide(1e4);
var panel = ui.Panel({style: {width: '340px', padding: '10px'}});
panel.add(ui.Label('Rotura de la presa de Nova Kajovka',
  {fontSize: '18px', fontWeight: 'bold'}));
panel.add(ui.Label('6 de junio de 2023 · Cuenca baja del Dniéper (Ucrania)'));
panel.add(ui.Label('Sensores: Sentinel-2 L2A (embalse, 30 m) y Sentinel-1 GRD VV (aguas abajo, 20 m).',
  {fontSize: '12px', color: '555555'}));

var etiquetaPerdida = ui.Label('Calculando agua perdida en embalse...', {fontSize: '15px', color: 'd95f02', fontWeight: 'bold'});
var etiquetaInund   = ui.Label('Calculando inundación aguas abajo...', {fontSize: '15px', color: '0077b6', fontWeight: 'bold'});
panel.add(etiquetaPerdida);
panel.add(etiquetaInund);

var numPerdida = aguaPerdida.multiply(HA).rename('ha').reduceRegion({
  reducer: ee.Reducer.sum(), geometry: aoiEmbalse, scale: ESCALA_SERIE, maxPixels: 1e10, tileScale: 4
}).get('ha');

var numInund = inundadoLimpio.multiply(HA).rename('ha').reduceRegion({
  reducer: ee.Reducer.sum(), geometry: aoiRio, scale: ESCALA, maxPixels: 1e10, tileScale: 4
}).get('ha');

numPerdida.evaluate(function (v, error) {
  etiquetaPerdida.setValue(error ? 'Error: ' + error
    : 'Agua perdida embalse: ' + Math.round(v).toLocaleString('es-ES') + ' ha');
});

numInund.evaluate(function (v, error) {
  etiquetaInund.setValue(error ? 'Error: ' + error
    : 'Superficie inundada: ' + Math.round(v).toLocaleString('es-ES') + ' ha');
});

// Gráfico resumen comparando ambas zonas en el panel lateral
var tablaResumen = ee.FeatureCollection([
  ee.Feature(null, {zona: 'Agua perdida (embalse)', ha: ee.Number(numPerdida).round()}),
  ee.Feature(null, {zona: 'Inundado (aguas abajo)', ha: ee.Number(numInund).round()})
]);
panel.add(ui.Chart.feature.byFeature({features: tablaResumen, xProperty: 'zona', yProperties: ['ha']})
  .setChartType('ColumnChart')
  .setOptions({title: 'Balance espacial del evento (ha)', legend: {position: 'none'}, colors: ['0077b6']}));

panel.add(ui.Label('APAIT Grupo H', {fontSize: '11px', color: '888888'}));
ui.root.insert(0, panel);

// ===== 6. EXPORTACIONES (Ejercicio_3d) ======================================
var CRS = 'EPSG:32636'; // tiene que ser en metros para que los pixeles sean cuadrados ya os explico

Export.image.toDrive({
  image: aguaPerdida.toByte(), description: 'embalse_agua_perdida', folder: 'APAIT',
  region: aoiEmbalse, scale: ESCALA_SERIE, crs: CRS, maxPixels: 1e10
});

Export.image.toDrive({
  image: inundadoLimpio.toByte(), description: 'dnieper_zona_inundada', folder: 'APAIT',
  region: aoiRio, scale: ESCALA, crs: CRS, maxPixels: 1e10
});