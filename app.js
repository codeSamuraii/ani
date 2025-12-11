import { routes, bars } from './data.js';

// Route colors - matching Ani.tech theme
const ROUTE_COLOR = '#4c5df7';  // Primary blue - pops on light map

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    renderRoutes();
    renderBars();
});

function renderRoutes() {
    const container = document.getElementById('routes-container');

    routes.forEach((route, index) => {
        const mapId = `map-${index}`;

        const card = document.createElement('div');
        card.className = 'route-card';
        card.innerHTML = `
            <div id="${mapId}" class="route-map"></div>
            <div class="route-info">
                <div class="route-header">
                    <h3 class="route-name">${route.name}</h3>
                    <span class="route-distance">${route.distance}</span>
                </div>
                <p class="route-description">${route.description}</p>
                <button class="route-download" data-index="${index}" title="Download GPX">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="7 10 12 15 17 10"/>
                        <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                </button>
            </div>
        `;
        container.appendChild(card);

        // Initialize Leaflet map
        const map = L.map(mapId, {
            scrollWheelZoom: false
        });

        // Add map tiles (CartoDB Voyager - lighter, shows city details)
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);

        // Draw the route polyline
        const polyline = L.polyline(route.coordinates, {
            color: ROUTE_COLOR,
            weight: 4,
            opacity: 0.9,
            lineJoin: 'round'
        }).addTo(map);

        // Add start marker
        L.circleMarker(route.coordinates[0], {
            radius: 8,
            fillColor: ROUTE_COLOR,
            color: '#fff',
            weight: 2,
            fillOpacity: 1
        }).addTo(map).bindPopup('Start');

        // Fit map to route bounds
        map.fitBounds(polyline.getBounds(), { padding: [30, 30] });

        // Download button handler
        card.querySelector('.route-download').addEventListener('click', () => {
            downloadGPX(route);
        });
    });
}

function downloadGPX(route) {
    const gpx = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="AniInParis"
    xmlns="http://www.topografix.com/GPX/1/1"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
    <metadata>
        <name>${escapeXml(route.name)}</name>
        <desc>${escapeXml(route.description.replace(/\n/g, ' '))}</desc>
    </metadata>
    <trk>
        <name>${escapeXml(route.name)}</name>
        <trkseg>
${route.coordinates.map(([lat, lon]) => `            <trkpt lat="${lat}" lon="${lon}"></trkpt>`).join('\n')}
        </trkseg>
    </trk>
</gpx>`;

    const blob = new Blob([gpx], { type: 'application/gpx+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${route.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.gpx`;
    a.click();
    URL.revokeObjectURL(url);
}

function escapeXml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderBars() {
    const container = document.getElementById('bars-container');

    bars.forEach(bar => {
        const card = document.createElement('div');
        card.className = 'bar-card';
        card.innerHTML = `
            <img src="${bar.image}" alt="${bar.name}" class="bar-image" loading="lazy">
            <div class="bar-info">
                <h3 class="bar-name">${bar.name}</h3>
                <p class="bar-address">${bar.address}</p>
                <p class="bar-description">${bar.description}</p>
            </div>
        `;
        container.appendChild(card);
    });
}
