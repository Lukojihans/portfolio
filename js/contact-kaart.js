const kaart = L.map("kaart").setView([51.1614, 4.6705], 10);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const logo = L.icon({
  iconUrl: "assets/images/persoonlijke-logo.svg",
  iconSize: [48, 48],
  iconAnchor: [24, 24],
  popupAnchor: [0, -26]
});
L.marker([51.1614, 4.6705], { icon: logo, alt: "Gemeentehuis in Nijlen", title: "Gemeente Nijlen" })
  .addTo(kaart)
  .bindPopup("Gemeente Nijlen");