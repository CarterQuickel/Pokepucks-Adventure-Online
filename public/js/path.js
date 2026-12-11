//locations for the map
const locations = [
  {
    name: "Pallet Town",
    x: 73.3,
    y: 17.1,
    completed: false, //red or green
    unlocked: true, //for progression
    visible: true, //for if the player can see it on the map
  },
  {
    name: "Route 1",
    x: 64.1,
    y: 17.1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Viridian City",
    x: 55.5,
    y: 16.9,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 2",
    x: 46.6,
    y: 17.1,
    completed: false,
    visible: false,
    unlocked: false,
    //cut to Pewter city
  },
  {
    name: "Viridian Forest",
    x: 37.5,
    y: 17.1,
    completed: false,
    visible: false,
    unlocked: false,
    //dig to diglets cave, then vermillion city
  },
  {
    name: "Pewter City",
    x: 28.8,
    y: 17,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 3",
    x: 25.8,
    y: 30.9,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Mt. Moon",
    x: 15.9,
    y: 40.3,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 4",
    x: 20,
    y: 51.6,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Cerulean City",
    x: 21.6,
    y: 61,
    completed: false,
    visible: false,
    unlocked: false,
    //shows route 5, 9, and 24
    connection: [
      { to: "Route 5", after: "Saffron City" },
      { to: "Route 9",  after: "Route 10" },
      { to: "Route 24", after: "Route 25" },
      //players previous location is before and afters will just be connecters
      //make connections
    ]
  },
  {
    name: "Route 24",
    x: 12,
    y: 66.3,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 25",
    x: 9.2,
    y: 69,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 5",
    x: 29.7,
    y: 64.1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 6",
    x: 50.3,
    y: 64.1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Vermilion City",
    x: 59.4,
    y: 64,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 11",
    x: 60.9,
    y: 76.1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 9",
    x: 20,
    y: 78,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 10",
    x: 20,
    y: 81,
    completed: false,
    visible: false,
    unlocked: false,
    //rocktunnel
  },
  {
    name: "Rock Tunnel",
    x: 25,
    y: 87.5,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Lavender Town",
    x: 38.8,
    y: 87.6,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 8",
    x: 38.8,
    y: 55.3,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Celadon City",
    x: 38.8,
    y: 45.9,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 7",
    x: 38.8,
    y: 76,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Saffron City",
    x: 38.6,
    y: 64.1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 12",
    x: 51.7,
    y: 87.4,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 13",
    x: 76.8,
    y: 68,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 14",
    x: 78.8,
    y: 70,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 15",
    x: 80.7,
    y: 72,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Fuchsia City",
    x: 83.6,
    y: 52.1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 16",
    x: 38.6,
    y: 28.8,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 17",
    x: 74,
    y: 27.2,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 18",
    x: 76.8,
    y: 30,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 19",
    x: 96.2,
    y: 52.1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Seafoam Islands",
    x: 91.3,
    y: 32.8,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 20",
    x: 96.4,
    y: 38.5,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Cinnabar Island",
    x: 95.6,
    y: 17,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 21",
    x: 84.7,
    y: 17,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 22",
    x: 54,
    y: 5.8,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 23",
    x: 56,
    y: 5.8,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Victory Road",
    x: 37,
    y: 5.7,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Indigo Plateau",
    x: 19.4,
    y: 5.7,
    completed: false,
    visible: false,
    unlocked: false,
  },
];

//player object
let player = {
  currentLocation: locations[0],
};

const playerMarker = document.getElementById("player");
playerMarker.style.top = player.currentLocation.x + "%";
playerMarker.style.left = player.currentLocation.y + "%";


//markers for each location
const markers = locations.map((location, index) => {
  const markerId = `map-marker-${index + 1}`;
  let marker = document.getElementById(markerId);

  if (!marker) {
    marker = document.createElement("button");
    marker.className = "map-marker";
    marker.id = markerId;
    document.getElementById("map").appendChild(marker);
  }

  marker.style.top = location.x + "%";
  marker.style.left = location.y + "%";
  marker.addEventListener("click", () => {
    console.log(location.name + " clicked");
    if (location.unlocked) {
      player.currentLocation = location;
      playerMarker.style.top = location.x + "%";
      playerMarker.style.left = location.y + "%";
    }
    else {
      return
    }

  });

  return marker;
});

//loop through locations and update their visibility and marker styles based on the player's current location
function updateMap() {
  const currentIndex = locations.indexOf(player.currentLocation);

  for (let i = 0; i < locations.length; i++) {
    const location = locations[i];
    const marker = markers[i];
    const nearby = Math.abs(i - currentIndex) <= 1;

    location.visible = nearby;
    marker.style.display = nearby ? "block" : "none";

    if (location.completed) {
      marker.style.background = "green";
      marker.innerHTML = "✓";

      if (i + 1 < locations.length) {
        locations[i + 1].unlocked = true;
      }
    } else {
      marker.style.background = "red";
      marker.innerHTML = "!";
    }
  }
}

//click event listeners for markers
markers.forEach((marker, index) => {
  marker.addEventListener("click", () => {
    //if the current player location is not completed, do not allow them to move to the next location
    
    if (!locations[index].unlocked) {
      alert("This location is not unlocked yet.");
      return;
    }

    player.currentLocation = locations[index];
    playerMarker.style.top = locations[index].x + "%";
    playerMarker.style.left = locations[index].y + "%";
    document.getElementById("location-title").innerHTML = `<h2>${locations[index].name}</h2>`;
    updateMap();
  });
});

//completion 
document.addEventListener("keydown", (event) => {
  if (event.key === "c") {
    player.currentLocation.completed = true;
    updateMap();
  }
});

updateMap();