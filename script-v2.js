// Hizmet kartındaki "Detayları İncele" bağlantısına tıklanınca çalışır
function hizmetDetayGoster(baslik, sure, aciklama) {
    const detayPaneli = document.getElementById("detayPaneli");
    detayPaneli.innerHTML = `
        <div class="alert alert-secondary d-flex justify-content-between align-items-center">
            <div>
                <h6 class="fw-bold mb-1">${baslik} (${sure})</h6>
                <p class="mb-0 small">${aciklama}</p>
            </div>
            <button type="button" class="btn-close" aria-label="Kapat" onclick="this.parentElement.remove()"></button>
        </div>
    `;
}

// Gece / Gündüz tema geçişi
const temaButonu = document.getElementById("btnTema");

temaButonu.addEventListener("click", function () {
    const mevcutTema = document.documentElement.getAttribute("data-bs-theme");
    if (mevcutTema === "dark") {
        document.documentElement.setAttribute("data-bs-theme", "light");
        temaButonu.textContent = "Gece Modu";
    } else {
        document.documentElement.setAttribute("data-bs-theme", "dark");
        temaButonu.textContent = "Gündüz Modu";
    }
});

// Ana başlık ve görsel güncelleme
const baslikButonu = document.getElementById("btnBaslikDegistir");
const anaBaslik = document.getElementById("anaBaslik");

baslikButonu.addEventListener("click", function () {
    anaBaslik.textContent = "Markanız İçin Modern ve Güvenilir Web Arayüzleri";
    anaBaslik.classList.add("text-primary");
});

const gorselButonu = document.getElementById("btnGorselDegistir");
const heroGorsel = document.getElementById("heroGorsel");

gorselButonu.addEventListener("click", function () {
    heroGorsel.setAttribute("src", "https://placehold.co/600x400/e9ecef/212529?text=AjansKod+Yeni+Proje");
});

// Referans listesine yeni firma ekleme ve son ekleneni silme
const referansEkleButonu = document.getElementById("btnReferansEkle");
const sonSilButonu = document.getElementById("btnSonSil");
const referansListesi = document.getElementById("referansListesi");
const referansSayaci = document.getElementById("referansSayaci");

referansEkleButonu.addEventListener("click", function () {
    const firmaAdi = prompt("Referans olarak eklenecek firma adını giriniz:");
    if (!firmaAdi || firmaAdi.trim() === "") return;

    const yeniMadde = document.createElement("li");
    yeniMadde.className = "list-group-item d-flex justify-content-between align-items-center";
    yeniMadde.innerHTML = `<span>${firmaAdi.trim()} - Web Projesi</span><span class="badge text-bg-success">Yeni</span>`;
    referansListesi.appendChild(yeniMadde);
    referansSayaci.textContent = referansListesi.children.length;
});

sonSilButonu.addEventListener("click", function () {
    const sonMadde = referansListesi.lastElementChild;
    if (sonMadde) {
        sonMadde.remove();
        referansSayaci.textContent = referansListesi.children.length;
    }
});

// Teklif formu elemanları
const teklifFormu = document.getElementById("teklifFormu");
const adSoyadInput = document.getElementById("adSoyad");
const epostaInput = document.getElementById("eposta");
const hizmetSelect = document.getElementById("hizmetSecimi");
const sayfaInput = document.getElementById("sayfaSayisi");
const kvkkCheckbox = document.getElementById("kvkkOnay");

const talepListesi = document.getElementById("talepListesi");
const talepSayaci = document.getElementById("talepSayaci");
const bosMesaj = document.getElementById("bosMesaj");

// Alanların geçerli veya hatalı görünümünü ayarlar
function durumGoster(eleman, gecerliMi) {
    if (gecerliMi) {
        eleman.classList.remove("is-invalid");
        eleman.classList.add("is-valid");
    } else {
        eleman.classList.remove("is-valid");
        eleman.classList.add("is-invalid");
    }
}

// Form gönderildiğinde doğrulama yap ve yeni kart oluştur
teklifFormu.addEventListener("submit", function (olay) {
    olay.preventDefault();

    const adSoyadDegeri = adSoyadInput.value.trim();
    const epostaDegeri = epostaInput.value.trim();
    const hizmetDegeri = hizmetSelect.value;
    const sayfaDegeri = Number(sayfaInput.value);
    const kvkkOnayliMi = kvkkCheckbox.checked;

    let formGecerli = true;

    if (adSoyadDegeri.length < 3) {
        durumGoster(adSoyadInput, false);
        formGecerli = false;
    } else {
        durumGoster(adSoyadInput, true);
    }

    if (epostaDegeri === "" || !epostaDegeri.includes("@") || !epostaDegeri.includes(".")) {
        durumGoster(epostaInput, false);
        formGecerli = false;
    } else {
        durumGoster(epostaInput, true);
    }

    if (hizmetDegeri === "") {
        durumGoster(hizmetSelect, false);
        formGecerli = false;
    } else {
        durumGoster(hizmetSelect, true);
    }

    if (isNaN(sayfaDegeri) || sayfaDegeri < 1) {
        durumGoster(sayfaInput, false);
        formGecerli = false;
    } else {
        durumGoster(sayfaInput, true);
    }

    if (!kvkkOnayliMi) {
        durumGoster(kvkkCheckbox, false);
        formGecerli = false;
    } else {
        durumGoster(kvkkCheckbox, true);
    }

    if (!formGecerli) return;

    // Sayfa sayısına göre tahmini tutar hesabı (5 ve üzeri sayfada %15 indirim)
    let tutar = sayfaDegeri * 2500;
    let indirimMetni = "";
    if (sayfaDegeri >= 5) {
        tutar *= 0.85;
        indirimMetni = "(%15 İndirimli)";
    }

    if (bosMesaj) bosMesaj.classList.add("d-none");

    const yeniKart = document.createElement("div");
    yeniKart.className = "card";
    yeniKart.innerHTML = `
        <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-2">
                <div>
                    <h6 class="fw-bold mb-0">${adSoyadDegeri}</h6>
                    <small class="text-secondary">${epostaDegeri}</small>
                </div>
                <span class="badge text-bg-primary">${tutar} TL ${indirimMetni}</span>
            </div>
            <p class="small text-secondary mb-3">
                Hizmet: ${hizmetDegeri} | Kapsam: ${sayfaDegeri} Sayfa
            </p>
            <button type="button" class="btn btn-sm btn-outline-danger btn-talep-sil">Talebi Sil</button>
        </div>
    `;

    talepListesi.prepend(yeniKart);
    talepSayaci.textContent = talepListesi.children.length;

    teklifFormu.reset();
    [adSoyadInput, epostaInput, hizmetSelect, sayfaInput, kvkkCheckbox].forEach(el => {
        el.classList.remove("is-valid");
    });
});

// Oluşturulan talep kartını listeden kaldırma
talepListesi.addEventListener("click", function (olay) {
    if (olay.target.classList.contains("btn-talep-sil")) {
        olay.target.closest(".card").remove();
        const kalanSayi = talepListesi.children.length;
        talepSayaci.textContent = kalanSayi;
        if (kalanSayi === 0 && bosMesaj) {
            bosMesaj.classList.remove("d-none");
        }
    }
});
