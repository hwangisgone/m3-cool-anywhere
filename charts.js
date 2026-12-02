// Chart data for the slides, drawn with ECharts (loaded online in index.html, no install).
// In slides.md:  <div class="chart" data-chart="cooling"></div>
// To change a number, edit it here, save, press F5.
(function () {
  const BLUE = '#1b72cf', BLUE_D = '#155ca8', NAVY = '#0f2440', MINT = '#8ee6da', PALE = '#cfe4fb', MUTED = '#4a5f7a', GREY = '#7f93ab', GRID = '#e3ecf6';
  const text = (size, extra) => Object.assign({ fontFamily: 'Rethink Sans, sans-serif', fontSize: size, color: NAVY }, extra);

  const CHARTS = {
    // 04: water temperature (°C) by minute
    cooling: () => ({
      grid: { left: 90, right: 40, top: 90, bottom: 90 },
      legend: { top: 20, left: 24, itemWidth: 40, itemGap: 22, textStyle: text(22), data: ['Swirled (T1)', 'Not swirled (T2)', 'Model, swirled'] },
      tooltip: { trigger: 'item', formatter: p => p.seriesName + ': ' + p.value[1] + ' °C at ' + p.value[0] + ' min' },
      xAxis: { type: 'value', min: 0, max: 35, interval: 5, name: 'minutes in the jacket', nameLocation: 'middle', nameGap: 48, nameTextStyle: text(25, { color: MUTED }), axisLabel: text(25, { color: MUTED }), splitLine: { show: false }, axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false } },
      yAxis: { type: 'value', min: 5, max: 30, interval: 5, axisLabel: text(25, { color: MUTED, formatter: '{value} °C' }), splitLine: { lineStyle: { color: GRID, width: 2 } } },
      series: [
        { name: 'Model, swirled', type: 'line', data: [[0, 30], [5, 25], [10, 21.2], [15, 18.3], [20, 16], [23, 15]], symbol: 'none', lineStyle: { color: GREY, width: 4, type: 'dashed' }, itemStyle: { color: GREY } },
        { name: 'Swirled (T1)', type: 'line', symbol: 'circle', symbolSize: 18, lineStyle: { color: BLUE, width: 7 }, itemStyle: { color: BLUE, borderColor: '#fff', borderWidth: 3 },
          data: [[0, 28.6], [5, 24.5], [10, 20.3], { value: [15, 14.3], label: { show: true, position: [-130, 16], formatter: '14.3 °C\nat 15 min', ...text(27, { fontWeight: 700 }) } }, [20, 10.4], { value: [25, 7], label: { show: true, position: 'right', distance: 12, formatter: '7 °C', ...text(27, { fontWeight: 700 }) } }],
          markLine: { silent: true, symbol: 'none', lineStyle: { color: BLUE_D, width: 3, type: 'solid' }, data: [{ yAxis: 15 }], label: { position: 'insideStartTop', formatter: 'Target 15 °C', ...text(25, { color: BLUE_D, fontWeight: 700 }) } } },
        // T2 has only its end reading; the dotted line joins it to T1's start (no readings in between)
        { name: 'Not swirled (T2)', type: 'line', symbol: 'none', lineStyle: { color: NAVY, width: 5, type: 'dotted' }, itemStyle: { color: NAVY }, data: [[0, 28.6], { value: [30, 15.5], symbol: 'circle', symbolSize: 18, label: { show: true, position: 'right', distance: -10, offset: [-20, -44], formatter: '15.5 °C\nat 30 min', ...text(25, { fontWeight: 700 }) } }] },
      ],
    }),

    // 04: long test (T10), [hours since 8:00, water °C, body °C]
    hold: () => {
      const d = [[0, 28, 28], [1.4, 4.7, 4.5], [2.4, 4.5, 4.6], [3.45, 3.9, 3.6], [6.517, 5, 4.5], [8.517, 7.8, 9]];
      const at = (h, k) => { let i = 0; while (d[i + 1][0] < h) i++; const a = d[i], b = d[i + 1]; return a[k] + (b[k] - a[k]) * (h - a[0]) / (b[0] - a[0]); };
      const hourly = k => [1, 2, 3, 4, 5, 6, 7, 8].map(h => [h, +at(h, k).toFixed(1)]);
      const line = (name, k, color, width, type, extra) => ({ name, type: 'line', symbol: 'circle', symbolSize: 17, lineStyle: { color, width, type }, itemStyle: { color, borderColor: '#fff', borderWidth: 3 }, data: d.map(r => [r[0], r[k]]), ...extra });
      const open = (k, color) => ({ name: 'Every hour (interpolated)', type: 'scatter', z: 5, symbolSize: 11, itemStyle: { color: '#fff', borderColor: color, borderWidth: 3 }, data: hourly(k) });
      const water = line('Water', 1, BLUE, 7, 'solid', { z: 4, markLine: { silent: true, symbol: 'none', lineStyle: { color: BLUE_D, width: 3, type: 'solid' }, data: [{ yAxis: 15 }], label: { position: 'insideEndTop', formatter: 'Target 15 °C', ...text(25, { color: BLUE_D, fontWeight: 700 }) } } });
      water.data[5] = { value: water.data[5], label: { show: true, position: 'bottom', distance: 12, formatter: '7.8 °C', ...text(27, { fontWeight: 700 }) } };
      return {
        grid: { left: 90, right: 50, top: 90, bottom: 90 },
        legend: { top: 20, left: 24, itemWidth: 40, itemGap: 22, textStyle: text(22) },
        tooltip: { trigger: 'item', formatter: p => p.seriesName + ': ' + p.value[1] + ' °C at ' + p.value[0].toFixed(1) + ' h' },
        xAxis: { type: 'value', min: 0, max: 9, interval: 1, name: 'hours in the jacket', nameLocation: 'middle', nameGap: 48, nameTextStyle: text(25, { color: MUTED }), axisLabel: text(25, { color: MUTED }), splitLine: { show: false }, axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false } },
        yAxis: { type: 'value', min: 0, max: 30, interval: 5, axisLabel: text(25, { color: MUTED, formatter: '{value} °C' }), splitLine: { lineStyle: { color: GRID, width: 2 } } },
        series: [line('Body', 2, NAVY, 4, 'dashed', { z: 3 }), water, open(2, NAVY), open(1, BLUE)],
      };
    },

    // 10: jacket unit cost (S$)
    cost: () => {
      const parts = [
        ['PLA', 'shell, top, clips', 4.53, BLUE], ['PETG', 'cartridges, plugs', 3.92, NAVY], ['Foam', '44 × 30 cm', 0.57, MINT],
        ['Packaging', 'estimate', 1.00, GREY], ['Scrap', '5% of prints', 0.42, PALE], ['Gel powder', '2 packs', 0.14, MUTED]];
      return {
        tooltip: { formatter: p => p.name + ': S$' + p.value.toFixed(2) },
        title: { text: 'S$11.00', subtext: 'jacket unit cost', left: 'center', top: '42%', itemGap: 4, textStyle: text(50, { fontWeight: 800, fontFamily: 'Bricolage Grotesque, sans-serif' }), subtextStyle: text(25, { color: MUTED }) },
        series: [{
          type: 'pie', radius: ['33%', '54%'], center: ['50%', '50%'], startAngle: 90, itemStyle: { borderColor: '#fff', borderWidth: 4 },
          label: { formatter: p => '{n|' + p.name + ' S$' + p.value.toFixed(2) + '}\n{s|' + p.data.sub + '}', rich: { n: text(25, { fontWeight: 700, lineHeight: 27 }), s: text(23, { color: MUTED, lineHeight: 25 }) } },
          labelLine: { length: 36, length2: 16 }, minShowLabelAngle: 0,
          data: parts.map(([name, sub, value, color]) => ({ name, sub, value, itemStyle: { color } })),
        }],
      };
    },

    // 09 and A4: plan to the Gala, dates in December (start, end)
    gantt: () => {
      const rows = [
        ['Order parts', 2, 4, 'Shopee 2–5 days, gel in stock', false], ['Redesign', 2, 4, 'joints, leak, frozen fit, while parts ship', false], ['Print 4–5 jackets', 4, 14, 'two printers, about 3 a week: the critical path', true],
        ['Assemble, check, deliver', 7, 14, 'hand-over in person', false], ['Gala', 14, 19, '14–18 Dec', false]];
      return {
        grid: { left: 350, right: 40, top: 46, bottom: 10 },
        xAxis: { type: 'value', position: 'top', min: 2, max: 19, interval: 2, axisLabel: text(25, { color: MUTED, formatter: v => v > 18 ? '' : v + ' Dec' }), splitLine: { lineStyle: { color: GRID, width: 2 } }, axisLine: { show: false }, axisTick: { show: false } },
        yAxis: { type: 'category', inverse: true, data: rows.map(r => r[0]), axisLabel: text(26, { fontWeight: 700 }), axisLine: { show: false }, axisTick: { show: false } },
        series: [
          { type: 'bar', stack: 'a', silent: true, itemStyle: { color: 'transparent' }, data: rows.map(r => r[1]) },
          { type: 'bar', stack: 'a', barWidth: 38, data: rows.map(r => ({ value: r[2] - r[1], itemStyle: { color: r[4] ? BLUE : PALE, borderRadius: 6 },
            label: { show: true, position: r[2] - r[1] > 3 ? 'insideLeft' : 'right', distance: 14, formatter: r[3], ...text(25, { color: r[4] ? '#fff' : NAVY }) } })) },
        ],
      };
    },
  };

  // Draw a chart as soon as its slide has a size (reveal hides far-away slides), and redraw if the size changes.
  window.setupCharts = function () {
    if (!window.echarts) return;
    document.querySelectorAll('.chart[data-chart]').forEach(el => {
      const make = CHARTS[el.dataset.chart];
      if (!make) return;
      let chart;
      new ResizeObserver(() => {
        if (!el.clientWidth || !el.clientHeight) return;
        if (chart) { chart.resize(); return; }
        chart = echarts.init(el, null, { renderer: 'canvas', devicePixelRatio: 2 });
        chart.setOption(Object.assign({ animation: false, backgroundColor: '#fff' }, make()));
        document.fonts.ready.then(() => chart.setOption(Object.assign({ animation: false }, make())));
      }).observe(el);
    });
  };
})();
