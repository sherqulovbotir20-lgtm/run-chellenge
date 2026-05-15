// Xaritani Jizzax koordinatalarida ochish
const map = L.map('map').setView([40.103, 67.823], 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

let myMarker;
let pathCoords = []; // Yugurilgan yo'l koordinatalari ro'yxati
let totalDistance = 0; // Umumiy masofa

// Yugurilgan yo'lni xaritada chizish uchun qizil chiziq
let polyline = L.polyline([], {color: 'red', weight: 5}).addTo(map);

function startGame() {
    if (!navigator.geolocation) {
        alert("GPS brauzeringizda ishlamaydi");
        return;
    }

    navigator.geolocation.watchPosition((pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const currentPos = [lat, lon];

        // 1. Yangi nuqtani ro'yxatga qo'shish
        pathCoords.push(currentPos);
        
        // 2. Chiziqni yangilash
        polyline.setLatLngs(pathCoords);

        // 3. Masofani hisoblash (agar kamida 2 ta nuqta bo'lsa)
        if (pathCoords.length > 1) {
            let lastPos = L.latLng(pathCoords[pathCoords.length - 2]);
            let newPos = L.latLng(currentPos);
            totalDistance += lastPos.distanceTo(newPos); // Metrda hisoblaydi
        }

        // 4. Markerni siljitish
        if (myMarker) map.removeLayer(myMarker);
        myMarker = L.marker(currentPos).addTo(map);
        
        map.setView(currentPos, 16);

        // 5. Statusni yangilash
        document.getElementById('status').innerText = `Masofa: ${totalDistance.toFixed(1)} metr`;
        
    }, (err) => {
        document.getElementById('status').innerText = "GPS xatosi!";
    }, { 
        enableHighAccuracy: true, // GPS-ni eng aniq rejimda ishlatish
        distanceFilter: 1 // Har 1 metr yurganda yangilash
    });
}