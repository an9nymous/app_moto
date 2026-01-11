let watchId = null;
let recording = false;
let trackData = [];

document.getElementById("startBtn").onclick = () => {
  if (recording) return;
  recording = true;

  watchId = navigator.geolocation.watchPosition(
    pos => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      const speed = pos.coords.speed
        ? Math.round(pos.coords.speed * 3.6)
        : 0;

      updateMap(lat, lon);
      updateGraph(speed);

      trackData.push({
        lat,
        lon,
        speed,
        time: Date.now()
      });
    },
    err => alert("Errore GPS"),
    {
      enableHighAccuracy: true,
      maximumAge: 500
    }
  );
};

document.getElementById("stopBtn").onclick = () => {
  if (!recording) return;

  navigator.geolocation.clearWatch(watchId);
  recording = false;

  localStorage.setItem("lastTrack", JSON.stringify(trackData));
  alert("Percorso salvato");
};
