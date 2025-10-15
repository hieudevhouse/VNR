const map = L.map('map').setView([20, 100], 4);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18,
  attribution: '© OpenStreetMap'
}).addTo(map);

// Thêm markers
const pathCoords = [];

locations.forEach((loc, index) => {
  pathCoords.push([loc.lat, loc.lon]);
  const popup = `
    <div class="info-popup">
      <img src="${loc.img}" alt="${loc.name}">
      <strong>${loc.name}</strong><br>
      <b>Thời gian:</b> ${loc.year}<br>
      <b>Phương tiện:</b> ${loc.vehicle}<br>
      <b>Gặp gỡ:</b> ${loc.people}<br><br>
      ${loc.desc}
    </div>
  `;
  const marker = L.marker([loc.lat, loc.lon]).addTo(map).bindPopup(popup);
  marker.bindTooltip(`${index + 1}. ${loc.name}`, { permanent: false });
});

// Nối đường hành trình
const routeLine = L.polyline(pathCoords, {
  color: '#d63384',
  weight: 4,
  opacity: 0.8,
  dashArray: '8,6'
}).addTo(map);

// Thêm mũi tên hướng đi
L.polylineDecorator(routeLine, {
  patterns: [{ offset: 25, repeat: 70, symbol: L.Symbol.arrowHead({ pixelSize: 12, pathOptions: { fillOpacity: 1, color: '#d63384' } }) }]
}).addTo(map);

// Nút quay lại
document.getElementById("backBtn").addEventListener("click", () => {
  map.flyTo([16.5, 107], 6, { duration: 2 });
});
