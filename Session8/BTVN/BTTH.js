const squad = [
  ["Nguyen Van A", 10, "FW"],
  ["Tran Van B", 5, "MF"],
  ["Le Van C", 2, "DF"],
  ["Pham Van D", 12, "FW"],
  ["Hoang Van E", 0, "GK"],
  ["Dang Van F", 7, "MF"]
];

function showMenu() {
  return prompt(
    "--- QUAN LY DOI BONG ---\n\n" +
    "1. Xem danh sach\n" +
    "2. Tim kiem (Find)\n" +
    "3. Loc vi tri (Filter)\n" +
    "4. Tong ban thang (Reduce)\n" +
    "5. Kiem tra hieu suat (Some/Every)\n" +
    "0. Thoat\n\n" +
    "Ban chon:"
  );
}

function xemDanhSach() {
  console.log("=== DANH SACH DOI BONG ===");
  squad.forEach(player => {
    console.log(player[0] + " (" + player[2] + "): " + player[1] + " ban thang");
  });
}

function timKiem() {
  let name = prompt("Nhap ten cau thu can tim:");
  let player = squad.find(p => p[0].toLowerCase() === name.toLowerCase());

  if (player) {
    console.log("Tim thay:");
    console.log("Ten: " + player[0]);
    console.log("Ban thang: " + player[1]);
    console.log("Vi tri: " + player[2]);
  } else {
    console.log("Khong tim thay cau thu!");
  }
}

function locViTri() {
  let position = prompt("Nhap vi tri muon loc (FW/MF/DF/GK):");
  let result = squad.filter(p => p[2].toUpperCase() === position.toUpperCase());

  if (result.length > 0) {
    console.log("=> KET QUA LOC:");
    result.forEach(p => {
      console.log("- " + p[0] + " (" + p[1] + " ban)");
    });
  } else {
    console.log("Khong co cau thu o vi tri nay!");
  }
}

function tongBanThang() {
  let total = squad.reduce((sum, p) => sum + p[1], 0);
  console.log("=> Tong so ban thang toan doi: " + total + " ban");
}

function kiemTraHieuSuat() {
  let chuaGhiBan = squad.some(p => p[1] === 0);
  let tatCaDaGhiBan = squad.every(p => p[1] > 0);

  if (chuaGhiBan) {
    console.log("Co cau thu chua ghi ban");
  } else {
    console.log("Khong co cau thu nao chua ghi ban");
  }

  if (tatCaDaGhiBan) {
    console.log("Tat ca cau thu deu da ghi ban");
  } else {
    console.log("Khong phai tat ca cau thu deu da ghi ban");
  }
}

let choice;

do {
  choice = showMenu();

  switch (choice) {
    case "1":
      xemDanhSach();
      break;
    case "2":
      timKiem();
      break;
    case "3":
      locViTri();
      break;
    case "4":
      tongBanThang();
      break;
    case "5":
      kiemTraHieuSuat();
      break;
    case "0":
      console.log("=> Hen gap lai!");
      break;
    default:
      console.log("Lua chon khong hop le!");
  }

} while (choice !== "0");