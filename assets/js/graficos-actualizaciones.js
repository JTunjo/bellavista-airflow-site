/* Gráficos de la página "Actualizaciones Sep–Dic". Se suman a window.GRAFICOS (graficos.js) sin
   tocar los de las demás páginas. Cada número sale textual del repo de análisis:
   track_c/out/dec_line5_coffee_rise.csv y track_c/out/dec_morning_night_windows.csv
   (resumen en docs/update_post_sep12.md). Si esos archivos cambian, actualizar aquí a mano. */
(() => {
  const AZUL = "#0570DE", CEREZA = "#DF1B41";
  const t = (cab, filas) =>
    `<div class="tabla-wrap"><table><thead><tr>${cab.map((h, i) => `<th${i ? ' class="n"' : ""}>${h}</th>`).join("")}</tr></thead><tbody>${
      filas.map(f => `<tr>${f.map((c, i) => `<td${i ? ' class="n"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  window.GRAFICOS = Object.assign(window.GRAFICOS || {}, {
    // track_c/out/dec_line5_coffee_rise.csv, columna A3 (control 325+327+329, 25→28 ago, hora por hora)
    "act-cafe-distancia": {
      titulo: "Cuánto subió la humedad con el café, según la distancia",
      sub: "Puntos de humedad relativa por encima de la línea 5, del 25 al 28 de agosto (los días con los tres sensores de control funcionando). Barra = promedio de la línea; bigote = de su sensor más bajo al más alto.",
      unidad: "puntos de HR",
      series: [{ k: "v", nombre: "Subida", color: AZUL }],
      dominio: [-1, 2], ticks: [-1, -0.5, 0, 0.5, 1, 1.5, 2], decTicks: 1, dec: 1, signo: true, anchoEtiqueta: 230,
      filas: [
        { etiqueta: "Línea 1, junto al café (0,8–1,6 m)", v: 1.47, bigote: [1.10, 1.70] },
        { etiqueta: "Línea 2 (3,4–3,7 m)", v: 0.70, bigote: [0.37, 1.08] },
        { etiqueta: "Línea 3 (6 m)", v: 0.42, bigote: [0.28, 0.63] },
        { etiqueta: "Línea 4 (9 m) · −0,2", v: -0.15, bigote: [-0.71, 0.18], textoValor: "" },
      ],
      tabla: t(["Sensor", "Distancia al café (m)", "Subida (puntos de HR)"], [
        ["305 · línea 1", "0,8", "+1,70"], ["303 · línea 1", "0,9", "+1,10"], ["301 · línea 1", "1,6", "+1,61"],
        ["309 · línea 2", "3,4", "+1,08"], ["311 · línea 2", "3,4", "+0,37"], ["307 · línea 2", "3,7", "+0,66"],
        ["317 · línea 3", "6,0", "+0,36"], ["315 · línea 3", "6,0", "+0,28"], ["313 · línea 3", "6,2", "+0,63"],
        ["321 · línea 4", "9,0", "+0,18"], ["323 · línea 4", "9,0", "−0,71"], ["319 · línea 4", "9,1", "+0,08"],
      ]),
    },

    // track_c/out/dec_morning_night_windows.csv, filas "all"
    "act-manana-noche": {
      titulo: "Adentro menos afuera: el agua de más en la mañana y de menos en la noche, mes a mes",
      sub: "Gramos de agua por metro cúbico. Mañana = lo que el aire de adentro gana de más que el de afuera entre las 6 y las 9. Noche = la diferencia acumulada de 6 de la tarde a 6 de la mañana.",
      unidad: "g/m³",
      series: [{ k: "m", nombre: "Mañana (6–9 h)", color: AZUL }, { k: "n", nombre: "Noche (18–6 h)", color: CEREZA }],
      dominio: [-2, 1.2], ticks: [-2, -1.5, -1, -0.5, 0, 0.5, 1], decTicks: 1, dec: 2, signo: true, anchoEtiqueta: 150,
      filas: [
        { etiqueta: "24 ago – 12 sep", valores: { m: 0.97, n: -1.37 } },
        { etiqueta: "12 – 30 sep", valores: { m: 0.77, n: -1.27 } },
        { etiqueta: "Octubre", valores: { m: 0.85, n: -1.24 } },
        { etiqueta: "Noviembre", valores: { m: 0.85, n: -1.48 } },
        { etiqueta: "1 – 15 dic", valores: { m: 0.67, n: -0.83 } },
      ],
      tabla: t(["Período", "Mañana (g/m³)", "Intervalo 95 %", "Mañanas en que adentro ganó más", "Noche (g/m³)", "Intervalo 95 %", "Noches en que adentro ganó menos"], [
        ["24 ago – 12 sep", "+0,97", "+0,57 a +1,34", "11 de 11", "−1,37", "−1,71 a −1,07", "7 de 7"],
        ["12 – 30 sep", "+0,77", "+0,41 a +1,11", "12 de 14", "−1,27", "−1,60 a −0,96", "11 de 11"],
        ["Octubre", "+0,85", "+0,51 a +1,19", "21 de 27", "−1,24", "−1,54 a −0,95", "26 de 28"],
        ["Noviembre", "+0,85", "+0,25 a +1,36", "22 de 27", "−1,48", "−1,84 a −1,14", "21 de 21"],
        ["1 – 15 dic", "+0,67", "+0,39 a +0,99", "15 de 15", "−0,83", "−1,35 a −0,29", "11 de 14"],
      ]),
    },
  });
})();
