const header = ["No.", "Nama", "NIM", "Fakultas", "Prodi"];
const thead = document.getElementById("tabel-head");

const trHead = document.createElement("tr");
header.forEach((judul) => {
  const th = document.createElement("th");
  th.textContent = judul;
  trHead.appendChild(th);
});
thead.appendChild(trHead);

const dataMahasiswa = [
  {
    nama: "Budi Santoso",
    nim: "202601001",
    fakultas: "Fakultas Ilmu Komputer",
    prodi: "Sistem Informasi",
  },
  {
    nama: "Siti Rahma",
    nim: "202601002",
    fakultas: "Fakultas Ilmu Komputer",
    prodi: "Sistem Informasi",
  },
  {
    nama: "Rizky Pratama",
    nim: "202601003",
    fakultas: "Fakultas Ilmu Komputer",
    prodi: "Sistem Informasi",
  },
];

const tbody = document.getElementById("tabel-body");

dataMahasiswa.forEach((mhs, index) => {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${index + 1}</td>
    <td>${mhs.nama}</td>
    <td>${mhs.nim}</td>
    <td>${mhs.fakultas}</td>
    <td>${mhs.prodi}</td>
    `;
  tbody.appendChild(tr);
});
