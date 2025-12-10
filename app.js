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
    });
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
