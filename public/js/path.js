//locations for the map
const locations = [
  {
    name: "Pallet Town",
    x: 74,
    y: 22,
    completed: false, //red or green
    unlocked: true, //for progression
    visible: true, //for flying to locations
  },
  {
    name: "Route 1",
    x: 65.5,
    y: 15.5,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Viridian City",
    x: 60,
    y: 26,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 2",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Viridian Forest",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Pewter City",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 3",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Mt. Moon",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 4",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Cerulean City",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 24",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 25",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 5",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 6",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Vermilion City",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 11",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Diglett's Cave",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 9",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 10",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Rock Tunnel",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Lavender Town",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 8",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Celadon City",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 7",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Saffron City",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 12",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 13",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 14",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 15",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Fuchsia City",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 16",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 17",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 18",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 19",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Seafoam Islands",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 20",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Cinnabar Island",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 21",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 22",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Route 23",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Victory Road",
    x: 1,
    y: 1,
    completed: false,
    visible: false,
    unlocked: false,
  },
  {
    name: "Indigo Plateau",
    x: 1,
    y: 1,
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
    player.currentLocation = location;
    playerMarker.style.top = location.x + "%";
    playerMarker.style.left = location.y + "%";
  });

  return marker;
});

//if each location is locked make it hidden, if unlocked show it, if completed make it green, if not completed make it red
//✓ 
setInterval(() => {
  for (let i = 0; i < locations.length; i++) {
    const location = locations[i];
    const marker = markers[i];
    if (!location.unlocked) {
      marker.style.display = "none";
    } else {
      marker.style.display = "block";
    }
    if (location.completed) {
      marker.style.background = "green";
      marker.innerHTML = "✓";
      //next location unlocked
      if (i + 1 < locations.length) {
        locations[i + 1].unlocked = true;
        locations[i + 1].visible = true;
      }
    } else {
      marker.style.background = "red";
      marker.innerHTML = "!";
    }
  }
}, 200);

//completion key bind
document.addEventListener("keydown", (event) => {
  if (event.key === "c") {
    player.currentLocation.completed = true;
    console.log(player.currentLocation.name + " completed");
  }
});

//when you click on a location, it should move the player marker to that location
markers.forEach((marker, index) => {
  marker.addEventListener("click", () => {
    player.currentLocation = locations[index];
    playerMarker.style.top = locations[index].x + "%";
    playerMarker.style.left = locations[index].y + "%";
  });
});

//need to make sure you can only see nearby places

//other players markers, need sockets basically