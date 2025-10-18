const form = document.getElementById("formKegiatan");
const input = document.getElementById("inputKegiatan");
const pesanError = document.getElementById("pesanError");
const daftar = document.getElementById("daftarKegiatan");

document.addEventListener("DOMContentLoaded", tampilkanDariStorage);

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let teksKegiatan = input.value.trim();

    if (teksKegiatan === "") {
        pesanError.textContent = "Field tidak boleh kosong";
        input.classList.add("invalid");
        input.classList.remove("valid");
        return;
    } else {
        pesanError.textContent = "";
        input.classList.remove("invalid");
        input.classList.add("valid");
    }

    tambahItem(teksKegiatan);
    simpanKeStorage(teksKegiatan);
    input.value = "";
});

function tambahItem(teksKegiatan) {
    let itemBaru = document.createElement("li");
    itemBaru.textContent = teksKegiatan;

    let tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";
    tombolHapus.classList.add("tombol-hapus");
    itemBaru.appendChild(tombolHapus);

    itemBaru.addEventListener("click", function() {
        itemBaru.classList.toggle("selesai");
        updateStorage();
    });

    tombolHapus.addEventListener("click", function(e) {
        e.stopPropagation();
        itemBaru.remove();
        updateStorage();
    });

    daftar.appendChild(itemBaru);
}

function simpanKeStorage(teksKegiatan) {
    let kegiatan = ambilDariStorage();
    kegiatan.push({ teks: teksKegiatan, selesai: false });
    localStorage.setItem("daftarKegiatan", JSON.stringify(kegiatan));
}

function ambilDariStorage() {
    let data = localStorage.getItem("daftarKegiatan");
    return data ? JSON.parse(data) : [];
}

function tampilkanDariStorage() {
    let kegiatan = ambilDariStorage();
    kegiatan.forEach(item => {
        let itemBaru = document.createElement("li");
        itemBaru.textContent = item.teks;
        if (item.selesai) itemBaru.classList.add("selesai");

        let tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";
        tombolHapus.classList.add("tombol-hapus");
        itemBaru.appendChild(tombolHapus);

        itemBaru.addEventListener("click", function() {
            itemBaru.classList.toggle("selesai");
            updateStorage();
        });

        tombolHapus.addEventListener("click", function(e) {
            e.stopPropagation();
            itemBaru.remove();
            updateStorage();
        });

        daftar.appendChild(itemBaru);
    });
}

function updateStorage() {
    let items = daftar.querySelectorAll("li");
    let kegiatanBaru = [];
    items.forEach(li => {
        kegiatanBaru.push({
            teks: li.firstChild.textContent,
            selesai: li.classList.contains("selesai")
        });
    });
    localStorage.setItem("daftarKegiatan", JSON.stringify(kegiatanBaru));
}
