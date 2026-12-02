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
      legend: { top: 20, left: 90, itemWidth: 50, itemGap: 36, textStyle: text(25), data: ['Measured, swirled (T1)', 'Model, swirled'] },
      tooltip: { trigger: 'item', formatter: p => p.seriesName + ': ' + p.value[1] + ' °C at ' + p.value[0] + ' min' },
      xAxis: { type: 'value', min: 0, max: 35, interval: 5, name: 'minutes in the jacket', nameLocation: 'middle', nameGap: 48, nameTextStyle: text(25, { color: MUTED }), axisLabel: text(25, { color: MUTED }), splitLine: { show: false }, axisLine: { lineStyle: { color: GRID } }, axisTick: { show: false } },
      yAxis: { type: 'value', min: 10, max: 30, interval: 5, axisLabel: text(25, { color: MUTED, formatter: '{value} °C' }), splitLine: { lineStyle: { color: GRID, width: 2 } } },
      series: [
        { name: 'Model, swirled', type: 'line', data: [[0, 30], [5, 25], [10, 21.2], [15, 18.3], [20, 16], [23, 15]], symbol: 'none', lineStyle: { color: GREY, width: 4, type: 'dashed' }, itemStyle: { color: GREY } },
        { name: 'Measured, swirled (T1)', type: 'line', symbol: 'circle', symbolSize: 18, lineStyle: { color: BLUE, width: 7 }, itemStyle: { color: BLUE, borderColor: '#fff', borderWidth: 3 },
          data: [[0, 28.6], [5, 24.5], [10, 22.5], { value: [15, 14.3], label: { show: true, position: 'bottom', distance: 14, formatter: '14.3 °C at 15 min', ...text(27, { fontWeight: 700 }) } }],
          markLine: { silent: true, symbol: 'none', lineStyle: { color: BLUE_D, width: 3, type: 'solid' }, data: [{ yAxis: 15 }], label: { position: 'insideStartTop', formatter: 'Target 15 °C', ...text(25, { color: BLUE_D, fontWeight: 700 }) } } },
        { name: 'Not swirled (T2)', type: 'scatter', z: 10, symbolSize: 20, itemStyle: { color: NAVY, opacity: 1, borderColor: '#fff', borderWidth: 3 }, data: [[30, 15]], label: { show: true, position: 'bottom', distance: 14, formatter: 'not swirled (T2):\nabout 30 min', ...text(25, { fontWeight: 700 }) } },
      ],
    }),

    // 10: jacket unit cost (S$)
    cost: () => {
      const parts = [
        ['PLA', 'shell, top, clips', 4.53, BLUE], ['PETG', 'cartridges, plugs', 3.92, NAVY], ['Foam', '44 × 30 cm', 0.57, MINT],
        ['Packaging', 'estimate', 1.00, GREY], ['Scrap', '10% of prints', 0.84, PALE], ['Gel powder', '2 packs', 0.14, MUTED]];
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
