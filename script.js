let menyu = [
  { nomi: "Burger", narxi: 35000 },
  { nomi: "Pitssa", narxi: 60000 },
  { nomi: "Lavash", narxi: 30000 },
];

console.log("--- Dastlabki menyu ---");
menyu.forEach((taom, indeks) => {
  console.log(`${indeks + 1}. ${taom.nomi} - ${taom.narxi} so'm`);
});

let taomQoshishTasdigi = confirm("Menyoga yangi taom qo'shmoqchimisiz?");
if (taomQoshishTasdigi) {
  let taomNomi = prompt("Taom nomini kiriting:");
  let taomNarxi = Number(prompt("Taom narxini kiriting:"));

  if (taomNomi && !isNaN(taomNarxi)) {
    menyu.push({ nomi: taomNomi, narxi: taomNarxi });
    alert(`${taomNomi} menyuga qo'shildi!`);
  } else {
    alert("Noto'g'ri ma'lumot kiritildi!");
  }
}

let birinchiniOchirishTasdigi = confirm("Birinchi taomni o'chirmoqchimisiz?");
if (birinchiniOchirishTasdigi) {
  let ochirilganTaom = menyu.shift();
  alert(
    `${ochirilganTaom ? ochirilganTaom.nomi : "Taom"} menyudan o'chirildi.`,
  );
} else {
  alert("Birinchi taomni o'chirish bekor qilindi.");
}

let oshQoshishTasdigi = confirm("Menyu boshiga osh qo'shmoqchimisiz?");
if (oshQoshishTasdigi) {
  menyu.unshift({ nomi: "Osh", narxi: 45000 });
  alert("Osh menyu boshiga qo'shildi.");
}

let oxirgisiniOchirishTasdigi = confirm(
  "Oxirgi qo'shilgan taomni o'chirmoqchimisiz?",
);
if (oxirgisiniOchirishTasdigi) {
  let oxirgiOchirilgan = menyu.pop();
  alert(
    `${oxirgiOchirilgan ? oxirgiOchirilgan.nomi : "Taom"} menyudan o'chirildi.`,
  );
} else {
  alert("O'chirish bekor qilindi.");
}

console.log("\n--- Yakuniy menyu ---");
menyu.forEach((taom, indeks) => {
  console.log(`${indeks + 1}. ${taom.nomi} - ${taom.narxi} so'm`);
});

alert(
  "Jarayon yakunlandi! Yakuniy menyuni brauzer konsolida ko'rishingiz mumkin.",
);
