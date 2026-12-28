'use strict';

// Angles are in degrees, clockwise from the pointer at the top.
// Segment i covers i * size to (i + 1) * size when the wheel is at rotation 0.
const RADIUS = 245;
const HUB_RADIUS = 40;
const LABEL_EDGE = RADIUS - 12;
const SVG_NS = 'http://www.w3.org/2000/svg';

function drawWheel(svg, names) {
    const size = 360 / names.length;

    svg.replaceChildren(...names.map((name, i) => {
        const group = svgElement('g', { 'data-index': i });

        const title = svgElement('title');
        title.textContent = name;

        const fill = colorOf(i, names.length);
        const segment = names.length === 1
            ? svgElement('circle', { r: RADIUS, fill })
            : svgElement('path', { d: segmentPath(i * size, (i + 1) * size), fill });

        const arcLength = size * Math.PI / 180 * LABEL_EDGE;
        const fontSize = Math.min(Math.max(arcLength * 0.6, 3), 20);
        const maxLength = Math.floor((LABEL_EDGE - HUB_RADIUS - 8) / (fontSize * 0.6));
        const label = svgElement('text', {
            x: LABEL_EDGE,
            'font-size': fontSize,
            transform: `rotate(${(i + 0.5) * size - 90})`,
        });
        label.textContent = shorten(name, maxLength);

        group.append(title, segment, label);
        return group;
    }));
}

// Returns the rotation, always forward from `current`, that stops segment `index` under the pointer.
function rotationFor(index, count, current, fullTurns) {
    // Land anywhere in the middle 80% so the pointer never rests on a dividing line.
    const position = 0.1 + Math.random() * 0.8;
    // Turning the wheel clockwise by R brings the point at angle 360 - R to the top.
    const target = 360 - (index + position) * (360 / count);
    const forward = ((target - current) % 360 + 360) % 360;
    return current + fullTurns * 360 + forward;
}

function segmentPath(start, end) {
    const point = angle => {
        const radians = angle * Math.PI / 180;
        return `${(RADIUS * Math.sin(radians)).toFixed(3)} ${(-RADIUS * Math.cos(radians)).toFixed(3)}`;
    };
    return `M0 0 L${point(start)} A${RADIUS} ${RADIUS} 0 0 1 ${point(end)} Z`;
}

// Red and blue alternate; an odd count needs a third color where the last segment meets the first.
function colorOf(i, count) {
    if (i > 0 && i === count - 1 && i % 2 === 0) return '#2e8b57';
    return i % 2 === 0 ? '#d62828' : '#1d4ed8';
}

// Counts visible characters, so Thai vowels and tone marks stay with their consonant.
function shorten(text, maxLength) {
    const characters = Array.from(new Intl.Segmenter('th').segment(text), part => part.segment);
    return characters.length <= maxLength ? text : characters.slice(0, maxLength - 1).join('') + '…';
}

function svgElement(tag, attributes = {}) {
    const element = document.createElementNS(SVG_NS, tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    return element;
}
