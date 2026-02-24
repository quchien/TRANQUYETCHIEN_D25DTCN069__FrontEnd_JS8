const players = [
  "Messi - ronado",
  "Rona - ronado",
  "Neymar - ronado",
  "De gea - quanghai",
  "Kante - quanghai",
  "Van - De gear",
  "Alesando - lindan"
];
function filterPlayersByPosition(position, players) {
  return players.filter(function(player) {
    const playerPosition = player.split(" - ")[1];
    return playerPosition === position;
  });
}
console.log(filterPlayersByPosition("Midfielder", players));
console.log(filterPlayersByPosition("Forward", players));