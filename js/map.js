(function () {
  const mapFrame = document.querySelector('[data-map]');
  if (!mapFrame) return;
  const location = mapFrame.getAttribute('data-location') || 'Karen, Nairobi';
  const url = `https://maps.google.com/maps?q=${encodeURIComponent(location)}&z=14&output=embed`;
  mapFrame.src = url;
})();
