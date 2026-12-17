// Figure data lives in the accessible HTML table. Each mark is one session.
// The two columns are separate distributions of the same test set.
(() => {
  'use strict';
  const figure = document.querySelector('.distribution');
  const table = figure.querySelector('table');
  const rows = Array.from(table.tBodies[0].rows);
  const colors = ['#178475', '#4b6db9', '#bf713d', '#955c87', '#62a2b3', '#a39246'];
  const headings = Array.from(table.tHead.rows[0].cells, cell => cell.textContent).slice(1);
  const counts = headings.map((_, i) => rows.map(row => Number(row.cells[i + 1].textContent)));
  const totals = counts.map(values => values.reduce((sum, n) => sum + n, 0));
  const formatter = new Intl.NumberFormat('en-US');
  const percent = (n, total) => (100 * n / total).toFixed(1) + '%';
  const svgNS = 'http://www.w3.org/2000/svg';
  const lanes = 8;
  const guide = figure.querySelector('.chart-guide');
  const link = figure.querySelector('.example-link');
  let pinned = -1;

  function svgNode(parent, name, attributes) {
    const node = document.createElementNS(svgNS, name);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    parent.append(node);
    return node;
  }

  function draw(dial, index) {
    const values = counts[index];
    const total = totals[index];
    const columns = Math.ceil(total / lanes);
    function point(fraction, radius) {
      const angle = fraction * Math.PI * 2;
      return (radius * Math.sin(angle)).toFixed(2) + ' ' + (-radius * Math.cos(angle)).toFixed(2);
    }
    function arc(start, end, radius) {
      return 'M' + point(start, radius) + ' A' + radius + ' ' + radius + ' 0 ' +
        (end - start > .5 ? 1 : 0) + ' 1 ' + point(end, radius);
    }

    const svg = svgNode(dial, 'svg', {viewBox: '-180 -180 360 360', focusable: 'false'});
    let offset = 0;
    const groups = values.map((amount, i) => {
      const group = svgNode(svg, 'g', {stroke: colors[i], 'data-index': i});
      const start = offset / total;
      const end = (offset + amount) / total;
      // Batch one lane of dots per path so the page needs only a few SVG nodes.
      const paths = Array(lanes).fill('');
      for (let n = offset; n < offset + amount; n++) {
        const lane = n % lanes;
        const angle = (Math.floor(n / lanes) + .5) / columns;
        paths[lane] += 'M' + point(angle, 109 + lane * 7.55) + 'h.01';
      }
      paths.forEach((d, lane) => svgNode(group, 'path', {d, 'stroke-width': 4.15 + lane * .19}));
      svgNode(group, 'path', {d: arc(start + .003, end - .003, 175), class: 'rim'});
      // The continuous target also covers the gaps between individual dots.
      svgNode(group, 'path', {
        d: arc(start, end, 139), class: 'hit', stroke: 'transparent',
        'stroke-width': 80, 'stroke-linecap': 'butt'
      });
      offset += amount;
      return group;
    });
    const center = document.createElement('div');
    center.className = 'dial-center';
    center.innerHTML = '<span></span><strong></strong><small></small>';
    const [label, number, share] = center.children;
    label.textContent = headings[index];
    dial.append(center);
    dial.hidden = false;
    return {
      groups,
      show(i) {
        const current = i < 0 ? total : values[i];
        number.textContent = formatter.format(current);
        share.textContent = i < 0 ? 'sessions' : percent(current, total);
        groups.forEach((group, n) => group.classList.toggle('dim', i >= 0 && i !== n));
      }
    };
  }

  const dials = Array.from(figure.querySelectorAll('.dial'), draw);
  const buttons = rows.map((row, i) => {
    row.style.setProperty('--task-color', colors[i]);
    const header = row.cells[0];
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = header.textContent;
    button.setAttribute('aria-label', button.textContent + ', ' + headings.map((heading, col) =>
      heading + ' ' + percent(counts[col][i], totals[col])).join(', '));
    header.replaceChildren(button);
    return button;
  });

  function show(i) {
    dials.forEach(dial => dial.show(i));
    rows.forEach((row, n) => {
      row.classList.toggle('current', n === i);
      buttons[n].setAttribute('aria-pressed', String(n === pinned));
    });
  }

  function pin(i) {
    pinned = i;
    guide.hidden = pinned !== -1;
    link.hidden = pinned === -1;
    if (pinned !== -1) {
      link.dataset.group = rows[pinned].dataset.group;
      link.querySelector('span').textContent = 'Watch ' + buttons[pinned].textContent.toLowerCase() + ' examples';
    }
    show(pinned);
  }

  rows.forEach((row, i) => {
    for (const target of [row, ...dials.map(dial => dial.groups[i])]) {
      target.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(i); });
      target.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') show(pinned); });
      target.addEventListener('click', () => pin(pinned === i ? -1 : i));
    }
    buttons[i].addEventListener('focus', () => show(i));
    buttons[i].addEventListener('blur', () => show(pinned));
  });
  figure.addEventListener('keydown', event => {
    if (event.key === 'Escape') pin(-1);
  });
  figure.classList.add('interactive');
  pin(-1);
})();
