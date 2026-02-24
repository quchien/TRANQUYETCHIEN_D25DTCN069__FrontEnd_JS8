const players = [
    "Messi - ronado - 25 - 15 - 36",
    "Rona - ronado - 30 - 10 - 34",
    "Neymar - ronado - 18 - 20 - 34",
    "De gea - quanghai - 8 - 25 - 35",
    "Kante - quanghai - 2 - 5 - 33",
    "Van - De gear - 5 - 3 - 38",  
];
function reportByPosition(players) {
  const grouped = players
    .map(p => {
      const [name, position, goals, assists, matches] = p.split(" - ");
      return {
        name,
        position,
        goals: +goals,
        assists: +assists,
        matches: +matches
      };
    })
    .reduce((acc, player) => {
      if (!acc[player.position]) {
        acc[player.position] = {
          count: 0,
          totalGoals: 0,
          totalAssists: 0,
          totalMatches: 0
        };
      }
      acc[player.position].count += 1;
      acc[player.position].totalGoals += player.goals;
      acc[player.position].totalAssists += player.assists;
      acc[player.position].totalMatches += player.matches;
      return acc;
    }, {});
  console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ\n");
  Object.keys(grouped).forEach(position => {
    const data = grouped[position];
    const avg = (
      (data.totalGoals + data.totalAssists) /
      data.totalMatches
    ).toFixed(2);
    console.log(`${position}:\n`);
    console.log(`- Số cầu thủ: ${data.count}\n`);
    console.log(`- Tổng bàn thắng: ${data.totalGoals}\n`);
    console.log(`- Tổng kiến tạo: ${data.totalAssists}\n`);
    console.log(`- Tổng số trận: ${data.totalMatches}\n`);
    console.log(`- Trung bình hiệu suất/trận: ${avg}\n`);
  });
  const totalTeamGoals = Object.values(grouped)
    .reduce((sum, pos) => sum + pos.totalGoals, 0);
  console.log("------------------------\n");
  console.log(`Tổng bàn thắng toàn đội : ${totalTeamGoals}`);
}
reportByPosition(players);