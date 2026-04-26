export const STATIONS = [
  { id: 1, name: "Queens Students Union", eBikes: 2, bikes: 6, walk: "0.3 km", x: 40, y: 50 },
  { id: 2, name: "Queens University / Botanic", eBikes: 5, bikes: 11, walk: "0.4 km", x: 55, y: 35 },
  { id: 3, name: "Belfast City Hospital", eBikes: 1, bikes: 9, walk: "0.6 km", x: 25, y: 35 },
  { id: 4, name: "Bradbury Place", eBikes: 1, bikes: 3, walk: "0.7 km", x: 50, y: 20 },
  { id: 5, name: "Elms Village", eBikes: 0, bikes: 1, walk: "0.7 km", x: 20, y: 65 },
  { id: 6, name: "Stranmillis", eBikes: 1, bikes: 6, walk: "0.8 km", x: 70, y: 75 },
  { id: 7, name: "Botanic Gardens", eBikes: 3, bikes: 9, walk: "0.5 km", x: 65, y: 55 },
];

export const STRAY_BIKE = { id: 99, name: "Abandoned Bike", bikes: 1, walk: "3 mins", x: 45, y: 45, isStray: true };

export const ACTIVITIES = [
  { id: 1, date: "Today, 14:30", start: "Bradbury Place", end: "Botanic Gardens", reward: "+10 mins", status: "Completed" },
  { id: 2, date: "24 Apr, 09:15", start: "Elms Village", end: "Queens Students Union", reward: "+5 mins", status: "Completed" },
  { id: 3, date: "22 Apr, 18:00", start: "Belfast City Hospital", end: "Stranmillis", reward: "+15 mins", status: "Completed" },
];
