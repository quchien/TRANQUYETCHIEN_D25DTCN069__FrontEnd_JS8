const players = [
    "Messi - ronado - 25",
    "Rona - ronado - 30",
    "Neymar - ronado - 18",
    "De gea - quanghai - 8",
    "Kante - quanghai - 2",
    "Van - De gear - 5",
    "Alesando - lindan - 0"
];
function getReversedNames(players) {
  return players
    .map(function(player) {
      return player.split(" - ")[0];
    })
    .reverse();
}
const result = getReversedNames(players);
console.log(result);