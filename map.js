let map = L.map('map').setView([0, 0], 16);
let marker = null;
let path = [];
let polyline = L.polyline([], { color: 'red' }).addTo(map);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19
}).addTo(map);

function updateMap(lat, lon) {
  if (!marker) {
    marker = L.marker([lat, lon]).addTo(map);
  } else {
    marker.setLatLng([lat, lon]);
  }

  path.push([lat, lon]);
  polyline.setLatLngs(path);
  map.setView([lat, lon]);
}
