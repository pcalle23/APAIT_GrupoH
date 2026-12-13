# Rotura de la presa de Nova Kajovka (6 de junio de 2023) 
**Grupo:** Grupo H  

---

## Integrantes del grupo

| Nombre y Apellidos | GitHub id |
| :--- | :--- |
| **ALVARO BLAY GONZALEZ** | @alvarobg12 |
| **PABLO CALLE TERCERO** | @pcalle23 |
| **ALEJANDRO DE HERMENEGILDO SORDO** | @Alex-Herme |

---

## Descripción y objetivos del proyecto

El 6 de junio de 2023 se produjo la rotura de la presa Nova Kajovka (óblast de Jersón, Ucrania), provocando el vaciado del embalse y una inundación masiva en la llanura del bajo Dniéper hasta su desembocadura.

El análisis se divide en **dos objetivos espaciales y físicos diferenciados**:
1. **Aguas arriba (Embalse de Kajovka):** Cuantificar la evolución y la superficie total neta de agua perdida entre mayo y agosto de 2023, sin tener en cuenta el agua remanente del barro húmedo del lecho mediante umbralización automática de Otsu.
2. **Aguas abajo (Bajo Dniéper hasta Jersón):** Mostrar la extensión máxima de la inundación tras la rotura mediante teledetección radar (SAR) y desglosar el impacto por cobertura del suelo.

---

## Estructura del repositorio y orden de ejecución

Los scripts están diseñados para ejecutarse secuencialmente en el **Code Editor de Google Earth Engine (GEE)**:

| Orden | Archivo | Zona de estudio | Sensor y resolución | Salidas principales (figuras y cifras) |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `Proyecto_presa_1.js` | Embalse de Kajovka (`33.30°E–35.35°E`) | Sentinel-2 L2A (`30 m`) | Serie temporal de superficie hídrica (mayo–agosto 2023), histograma MNDWI, umbral de Otsu (`0,065`), mapas de máximo (`2023-05-06`) y mínimo (`2023-07-25`) en superficie de agua, frecuencia de agua y exportación. |
| **2** | `Proyecto_presa_2.js` | Bajo Dniéper hasta Jersón (`32.25°E–33.42°E`) | Sentinel-1 GRD VV (`20 m`) | Detección de cambio (`post − pre`), umbral de Otsu (`-13,80 dB`), superficie total inundada (`30.815 ha`), análisis urbano, desglose por cobertura (WorldCover) y distrito (GAUL), y exportación. |
| **3** | `Proyecto_presa_3.js` | Bajo Dniéper hasta Jersón (`32.25°E–33.42°E`) | Sentinel-1 GRD + Sentinel-2 L2A (`20 m`) | Matriz de confusión con puntos independientes fotointerpretados (`puntosAfectado` / `puntosNoAfectado`), exactitud global, índice Kappa,  y mapa de acuerdo frente a referencia óptica MNDWI. |
| **4** | `Proyecto_presa_4.js` | Cuenca baja completa (`32.25°E–35.35°E`) | Sentinel-2 (`30 m`) + Sentinel-1 (`20 m`) | Mapa integrado limpio sobre imagen satélite, leyenda, panel lateral interactivo con métricas, gráfico resumen y exportación en UTM (`EPSG:32636`). |

---

## Fuentes de datos utilizadas

* **Sentinel-2 MSI Level-2A (`COPERNICUS/S2_SR_HARMONIZED`):** Índice espectral MNDWI (`B3`, `B11`) para el seguimiento del embalse y apoyo óptico en validación.
* **Cloud Score+ (`GOOGLE/CLOUD_SCORE_PLUS/V1/S2_HARMONIZED`):** Enmascarado de nubes y sombras (`cs_cdf >= 0.60`).
* **Sentinel-1 SAR GRD (`COPERNICUS/S1_GRD`):** Polarización VV en modo IW (misma órbita relativa en `PRE` y `POST`) para cartografiar la inundación bajo nubosidad.
* **JRC Global Surface Water v1.4 (`JRC/GSW1_4/GlobalSurfaceWater`):** Máscara `max_extent` para delimitar el vaso del embalse y `occurrence > 80 %` para excluir el cauce permanente del río.
* **SRTM Digital Elevation (`USGS/SRTMGL1_003`):** Pendiente del terreno (`< 5°`) para descartar sombras radar en laderas.
* **ESA WorldCover v200 (`ESA/WorldCover/v200`) y FAO GAUL (`FAO/GAUL/2015/level2`):** Desglose de superficie afectada por uso del suelo y unidad administrativa.

---

## Instrucciones de reproducción

1. Abrir [Google Earth Engine Code Editor](https://code.earthengine.google.com/).
2. Copiar el contenido de cada archivo `.js` en un script nuevo y pulsar **Run**.
3. En `Proyecto_presa_3.js`, las colecciones de puntos de validación (`puntosAfectado` y `puntosNoAfectado`) están incluidas en la cabecera del script para reproducir directamente la matriz de confusión.
4. Las exportaciones (`Export.table.toDrive` y `Export.image.toDrive`) se generan en la pestaña **Tasks** proyectadas en **WGS 84 / UTM zone 36N (`EPSG:32636`)**.
