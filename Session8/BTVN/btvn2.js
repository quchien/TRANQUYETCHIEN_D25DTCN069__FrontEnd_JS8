const playerNames = [
  "Messi",
  "Ronaldo",
  "Neymar",
  "De Bruyne",
  "Kante",
  "Van Dijk",
  "Alisson"
];

function getUpperNames(players) {
  return players.map(function(name) {
    return name.toUpperCase();
  });
}

const result = getUpperNames(playerNames);
console.log(result);