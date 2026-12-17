const SAQLASH_KALITI = 'reja_uz_malumot';

const SHABLONLAR = [
  {
    nomi: 'Veb-sayt loyihasi',
    izoh: 'Oddiy sayt yaratish bosqichlari va vazifalari.',
    ustunlar: ['Rejada', 'Jarayonda', 'Tekshiruvda', 'Bajarildi'],
    vazifalar: [
      { ustun: 0, sarlavha: 'Bosh sahifa tuzilmasini chizish', izoh: 'Asosiy bloklar va menyu joylashuvini aniqlash.', ustuvorlik: 'Yuqori', kategoriya: 'Dizayn', muddat: '2026-12-20' },
      { ustun: 1, sarlavha: 'Mobil ko‘rinishni moslash', izoh: 'Telefon va planshet ekranlarida to‘g‘ri ishlashini tekshirish.', ustuvorlik: "O'rta", kategoriya: 'Frontend', muddat: '2026-12-22' },
      { ustun: 2, sarlavha: 'Formalarni sinovdan o‘tkazish', izoh: 'Ma’lumot kiritish va xatoliklarni tekshirish.', ustuvorlik: 'Past', kategoriya: 'Test', muddat: '2026-12-24' },
      { ustun: 3, sarlavha: 'Loyiha fayllarini tayyorlash', izoh: 'Boshlang‘ich papkalar va shriftlarni ulash.', ustuvorlik: 'Past', kategoriya: 'Reja', muddat: '2026-12-16' }
    ]
  },
  {
    nomi: 'Shaxsiy ishlar',
    izoh: 'Kunlik va haftalik vazifalarni tartibga solish.',
    ustunlar: ['Rejada', 'Jarayonda', 'Tekshiruvda', 'Bajarildi'],
    vazifalar: [
      { ustun: 0, sarlavha: 'Haftalik reja yozish', izoh: 'Kelasi hafta uchun asosiy maqsadlarni belgilash.', ustuvorlik: "O'rta", kategoriya: 'Reja', muddat: '2026-12-19' },
      { ustun: 1, sarlavha: 'Ingliz tili mashqlarini bajarish', izoh: 'Lug‘at yodlash va matn o‘qish.', ustuvorlik: 'Yuqori', kategoriya: 'O‘qish', muddat: '2026-12-18' },
      { ustun: 3, sarlavha: 'Kitobdan eslatmalar ko‘chirish', izoh: 'Muhim fikrlarni daftarga yozib qo‘yish.', ustuvorlik: 'Past', kategoriya: 'O‘qish', muddat: '2026-12-17' }
    ]
  }
];

function boshlangichHolat() {
  return {
    mavzu: 'light',
    profil: {
      ism: 'Muhammadjon',
      lavozim: 'Dasturchi'
    },
    doskaNomi: 'Loyiha doskasi',
    ustunlar: [
      { id: 'u-rejada', nomi: 'Rejada' },
      { id: 'u-jarayonda', nomi: 'Jarayonda' },
      { id: 'u-tekshiruvda', nomi: 'Tekshiruvda' },
      { id: 'u-bajarildi', nomi: 'Bajarildi' }
    ],
    vazifalar: [
      {
        id: 'v-bir',
        ustunId: 'u-rejada',
        sarlavha: 'Bosh sahifa matnlarini tayyorlash',
        izoh: 'Sayt bo‘limlari uchun qisqa va tushunarli matnlar yozish.',
        ustuvorlik: 'Yuqori',
        kategoriya: 'Kontent',
        muddat: '2026-12-20'
      },
      {
        id: 'v-ikki',
        ustunId: 'u-rejada',
        sarlavha: 'Ro‘yxatdan o‘tish oynasini tekshirish',
        izoh: 'Parol va elektron pochta maydonlaridagi xatoliklarni ko‘rib chiqish.',
        ustuvorlik: "O'rta",
        kategoriya: 'Test',
        muddat: '2026-12-21'
      },
      {
        id: 'v-uch',
        ustunId: 'u-jarayonda',
        sarlavha: 'Ranglar va shriftlarni moslash',
        izoh: 'Yorug‘ va tungi rejimda matnlar yaxshi o‘qilishini ta’minlash.',
        ustuvorlik: "O'rta",
        kategoriya: 'Dizayn',
        muddat: '2026-12-19'
      },
      {
        id: 'v-tort',
        ustunId: 'u-tekshiruvda',
        sarlavha: 'Vazifalarni sudrab o‘tkazishni sinash',
        izoh: 'Ustundan ustunga o‘tkazilganda tartib saqlanishini tekshirish.',
        ustuvorlik: 'Yuqori',
        kategoriya: 'Frontend',
        muddat: '2026-12-18'
      },
      {
        id: 'v-besh',
        ustunId: 'u-bajarildi',
        sarlavha: 'Loyiha tuzilmasini yaratish',
        izoh: 'Barcha asosiy bo‘limlar va ma’lumotlar saqlash tizimini tayyorlash.',
        ustuvorlik: 'Past',
        kategoriya: 'Reja',
        muddat: '2026-12-16'
      }
    ]
  };
}

let holat = holatniYuklash();
let faolBolim = 'doskalar';
let qidiruvMatni = '';
let ustuvorlikFiltri = 'barchasi';
let sudralayotganId = null;
let tasdiqAmali = null;

function holatniYuklash() {
  try {
    const saqlangan = localStorage.getItem(SAQLASH_KALITI);
    if (saqlangan) {
      const parsed = JSON.parse(saqlangan);
      if (parsed && Array.isArray(parsed.ustunlar) && parsed.ustunlar.length > 0 && Array.isArray(parsed.vazifalar)) {
        if (!parsed.profil) {
          parsed.profil = { ism: 'Muhammadjon', lavozim: 'Dasturchi' };
        }
        return parsed;
      }
    }
  } catch (e) {}
  return boshlangichHolat();
}

function holatniSaqlash() {
  try {
    localStorage.setItem(SAQLASH_KALITI, JSON.stringify(holat));
  } catch (e) {}
}

function idYaratish(prefiks) {
  return prefiks + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
}

function xavfsizMatn(matn) {
  const el = document.createElement('div');
  el.textContent = matn || '';
  return el.innerHTML;
}

function xabarKorsatish(matn) {
  const quti = document.getElementById('xabarnomaQutisi');
  if (!quti) return;
  const el = document.createElement('div');
  el.className = 'xabarnoma';
  el.textContent = matn;
  quti.appendChild(el);
  setTimeout(function () {
    if (el.parentNode) el.parentNode.removeChild(el);
  }, 2200);
}

function oynaOchish(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('ochiq');
}

function oynaYopish(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('ochiq');
}

function tasdiqSorash(sarlavha, matn, bajarishFn) {
  const sarlavhaEl = document.getElementById('tasdiqSarlavha');
  const matnEl = document.getElementById('tasdiqMatn');
  if (sarlavhaEl) sarlavhaEl.textContent = sarlavha;
  if (matnEl) matnEl.textContent = matn;
  tasdiqAmali = bajarishFn;
  oynaOchish('tasdiqOynasi');
}

function mavzuQollash() {
  document.body.classList.toggle('tungi-mavzu', holat.mavzu === 'dark');
}

function profilYangilash() {
  const ism = (holat.profil && holat.profil.ism) ? holat.profil.ism : 'Muhammadjon';
  const ismEl = document.getElementById('yonProfilIsm');
  const harfEl = document.getElementById('yonProfilHarf');
  if (ismEl) ismEl.textContent = ism;
  if (harfEl) harfEl.textContent = ism.charAt(0).toUpperCase();
}

function mobilYopish() {
  const panel = document.getElementById('yonPanel');
  const parda = document.getElementById('mobilParda');
  if (panel) panel.classList.remove('ochiq');
  if (parda) parda.classList.remove('faol');
}

function ustuvorlikKlassi(ustuvorlik) {
  if (ustuvorlik === 'Yuqori') return 'ustuvorlik-yuqori';
  if (ustuvorlik === "O'rta") return 'ustuvorlik-orta';
  return 'ustuvorlik-past';
}

function menyuHolatiniYangilash() {
  document.querySelectorAll('.menyu-bandi').forEach(function (tugma) {
    tugma.classList.toggle('faol', tugma.dataset.bolim === faolBolim);
  });
  const amallar = document.getElementById('doskaAmallari');
  if (amallar) {
    amallar.style.display = faolBolim === 'doskalar' ? 'flex' : 'none';
  }
}

function sahifaSarlavhasiniTahrirlash() {
  if (faolBolim !== 'doskalar') return;
  const sarlavhaEl = document.getElementById('sahifaSarlavhasi');
  if (!sarlavhaEl) return;

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'sarlavha-kiritish';
  input.value = holat.doskaNomi || 'Loyiha doskasi';

  sarlavhaEl.replaceWith(input);
  input.focus();
  input.select();

  function tugatish(saqlash) {
    if (saqlash && input.value.trim()) {
      holat.doskaNomi = input.value.trim();
      holatniSaqlash();
      xabarKorsatish('Doska nomi yangilandi');
    }
    const yangiH1 = document.createElement('h1');
    yangiH1.className = 'bosh-sarlavha';
    yangiH1.id = 'sahifaSarlavhasi';
    yangiH1.title = 'Tahrirlash uchun bosing';
    yangiH1.textContent = holat.doskaNomi || 'Loyiha doskasi';
    yangiH1.addEventListener('click', sahifaSarlavhasiniTahrirlash);
    input.replaceWith(yangiH1);
  }

  input.addEventListener('blur', function () {
    tugatish(true);
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      input.blur();
    } else if (e.key === 'Escape') {
      tugatish(false);
    }
  });
}

function sahifaniChizish() {
  menyuHolatiniYangilash();
  profilYangilash();
  const kontent = document.getElementById('asosiyKontent');
  if (!kontent) return;
  kontent.innerHTML = '';

  const sarlavhaEl = document.getElementById('sahifaSarlavhasi');
  if (faolBolim === 'doskalar') {
    if (sarlavhaEl) sarlavhaEl.textContent = holat.doskaNomi || 'Loyiha doskasi';
    doskaKorinishiniChizish(kontent);
  } else if (faolBolim === 'shablonlar') {
    if (sarlavhaEl) sarlavhaEl.textContent = 'Shablonlar';
    shablonlarKorinishiniChizish(kontent);
  } else if (faolBolim === 'sozlamalar') {
    if (sarlavhaEl) sarlavhaEl.textContent = 'Sozlamalar';
    sozlamalarKorinishiniChizish(kontent);
  } else if (faolBolim === 'profil') {
    if (sarlavhaEl) sarlavhaEl.textContent = 'Profil';
    profilKorinishiniChizish(kontent);
  }
}

function filtrlanganVazifalar(ustunId) {
  const q = qidiruvMatni.trim().toLowerCase();
  return holat.vazifalar.filter(function (v) {
    if (v.ustunId !== ustunId) return false;
    if (ustuvorlikFiltri !== 'barchasi' && v.ustuvorlik !== ustuvorlikFiltri) return false;
    if (q) {
      const matn = (v.sarlavha + ' ' + (v.izoh || '') + ' ' + (v.kategoriya || '')).toLowerCase();
      return matn.indexOf(q) !== -1;
    }
    return true;
  });
}

function vazifaOynasiniOchish(vazifaId, standartUstunId) {
  const select = document.getElementById('vazifaUstun');
  if (!select) return;
  select.innerHTML = '';
  holat.ustunlar.forEach(function (u) {
    const opt = document.createElement('option');
    opt.value = u.id;
    opt.textContent = u.nomi;
    select.appendChild(opt);
  });

  const forma = document.getElementById('vazifaFormasi');
  if (forma) forma.reset();

  if (vazifaId) {
    const topilgan = holat.vazifalar.find(function (v) { return v.id === vazifaId; });
    if (!topilgan) return;
    document.getElementById('vazifaOynaSarlavha').textContent = 'Vazifani tahrirlash';
    document.getElementById('vazifaId').value = topilgan.id;
    document.getElementById('vazifaNomi').value = topilgan.sarlavha;
    document.getElementById('vazifaIzoh').value = topilgan.izoh || '';
    document.getElementById('vazifaUstun').value = topilgan.ustunId;
    document.getElementById('vazifaUstuvorlik').value = topilgan.ustuvorlik || "O'rta";
    document.getElementById('vazifaKategoriya').value = topilgan.kategoriya || '';
    document.getElementById('vazifaMuddat').value = topilgan.muddat || '';
  } else {
    document.getElementById('vazifaOynaSarlavha').textContent = 'Yangi vazifa';
    document.getElementById('vazifaId').value = '';
    if (standartUstunId) {
      select.value = standartUstunId;
    } else if (holat.ustunlar[0]) {
      select.value = holat.ustunlar[0].id;
    }
  }
  oynaOchish('vazifaOynasi');
}

function ustunNominiTahrirlash(ustun, nomiEl) {
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'ustun-nomi-kiritish';
  input.value = ustun.nomi;
  nomiEl.replaceWith(input);
  input.focus();
  input.select();

  function saqlash(tasdiq) {
    if (tasdiq && input.value.trim()) {
      ustun.nomi = input.value.trim();
      holatniSaqlash();
      xabarKorsatish('Ustun nomi yangilandi');
    }
    sahifaniChizish();
  }

  input.addEventListener('blur', function () { saqlash(true); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') input.blur();
    if (e.key === 'Escape') saqlash(false);
  });
}

function doskaKorinishiniChizish(kontent) {
  const jami = holat.vazifalar.length;
  const oxirgiUstun = holat.ustunlar[holat.ustunlar.length - 1];
  const bajarilgan = oxirgiUstun
    ? holat.vazifalar.filter(function (v) { return v.ustunId === oxirgiUstun.id; }).length
    : 0;
  const foiz = jami === 0 ? 0 : Math.round((bajarilgan / jami) * 100);

  const statistika = document.createElement('div');
  statistika.className = 'statistika-bolimi';
  statistika.innerHTML =
    '<div class="statistika-matn">Jami: <strong>' + jami + '</strong> ta vazifa · Bajarildi: <strong>' + bajarilgan + '</strong> ta</div>' +
    '<div class="taraqqiyot-qismi">' +
   
    '</div>';
  kontent.appendChild(statistika);

  const filtrQatori = document.createElement('div');
  filtrQatori.className = 'filtr-qatori';

  const qidiruvQuti = document.createElement('div');
  qidiruvQuti.className = 'qidiruv-qutisi';
  qidiruvQuti.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i>';
  const qidiruvInput = document.createElement('input');
  qidiruvInput.type = 'text';
  qidiruvInput.className = 'qidiruv-maydoni';
  qidiruvInput.placeholder = 'Vazifa qidirish...';
  qidiruvInput.value = qidiruvMatni;
  qidiruvInput.addEventListener('input', function (e) {
    qidiruvMatni = e.target.value;
    ustunlarniYangilash(doskaMaydoni);
  });
  qidiruvQuti.appendChild(qidiruvInput);

  const filtrTugmalar = document.createElement('div');
  filtrTugmalar.className = 'ustuvorlik-filtrlari';
  const variantlar = [
    { qiymat: 'barchasi', yorliq: 'Barchasi' },
    { qiymat: 'Yuqori', yorliq: 'Yuqori' },
    { qiymat: "O'rta", yorliq: "O'rta" },
    { qiymat: 'Past', yorliq: 'Past' }
  ];
  variantlar.forEach(function (item) {
    const btn = document.createElement('button');
    btn.className = 'filtr-tugmasi' + (ustuvorlikFiltri === item.qiymat ? ' faol' : '');
    btn.textContent = item.yorliq;
    btn.addEventListener('click', function () {
      ustuvorlikFiltri = item.qiymat;
      sahifaniChizish();
    });
    filtrTugmalar.appendChild(btn);
  });

  filtrQatori.appendChild(qidiruvQuti);
  filtrQatori.appendChild(filtrTugmalar);
  kontent.appendChild(filtrQatori);

  const doskaMaydoni = document.createElement('div');
  doskaMaydoni.className = 'doska-maydoni';
  kontent.appendChild(doskaMaydoni);

  ustunlarniYangilash(doskaMaydoni);
}

function ustunlarniYangilash(doskaMaydoni) {
  doskaMaydoni.innerHTML = '';

  holat.ustunlar.forEach(function (ustun) {
    const ustunEl = document.createElement('section');
    ustunEl.className = 'vazifa-ustuni';
    ustunEl.dataset.ustunId = ustun.id;

    const royxat = filtrlanganVazifalar(ustun.id);

    const sarlavha = document.createElement('div');
    sarlavha.className = 'ustun-sarlavhasi';

    const chap = document.createElement('div');
    chap.className = 'ustun-chap';

    const nomiEl = document.createElement('h2');
    nomiEl.className = 'ustun-nomi';
    nomiEl.textContent = ustun.nomi;
    nomiEl.title = 'Tahrirlash uchun bosing';
    nomiEl.addEventListener('click', function () {
      ustunNominiTahrirlash(ustun, nomiEl);
    });

    const soniEl = document.createElement('span');
    soniEl.className = 'ustun-soni';
    soniEl.textContent = String(royxat.length);

    chap.appendChild(nomiEl);
    chap.appendChild(soniEl);

    const tugmalar = document.createElement('div');
    tugmalar.className = 'ustun-tugmalari';

    const qoshishBtn = document.createElement('button');
    qoshishBtn.className = 'belgi-tugma';
    qoshishBtn.title = 'Vazifa qo‘shish';
    qoshishBtn.innerHTML = '<i class="fa-solid fa-plus"></i>';
    qoshishBtn.addEventListener('click', function () {
      vazifaOynasiniOchish(null, ustun.id);
    });

    const tahrirBtn = document.createElement('button');
    tahrirBtn.className = 'belgi-tugma';
    tahrirBtn.title = 'Nomini o‘zgartirish';
    tahrirBtn.innerHTML = '<i class="fa-regular fa-pen-to-square"></i>';
    tahrirBtn.addEventListener('click', function () {
      ustunNominiTahrirlash(ustun, nomiEl);
    });

    const ochirishBtn = document.createElement('button');
    ochirishBtn.className = 'belgi-tugma ochirish';
    ochirishBtn.title = 'Ustunni o‘chirish';
    ochirishBtn.innerHTML = '<i class="fa-regular fa-trash-can"></i>';
    ochirishBtn.addEventListener('click', function () {
      if (holat.ustunlar.length <= 1) {
        xabarKorsatish('Kamida bitta ustun qolishi kerak');
        return;
      }
      tasdiqSorash(
        'Ustunni o‘chirish',
        '«' + ustun.nomi + '» ustuni va undagi vazifalar o‘chiriladi. Davom etasizmi?',
        function () {
          holat.ustunlar = holat.ustunlar.filter(function (u) { return u.id !== ustun.id; });
          holat.vazifalar = holat.vazifalar.filter(function (v) { return v.ustunId !== ustun.id; });
          holatniSaqlash();
          sahifaniChizish();
          xabarKorsatish('Ustun o‘chirildi');
        }
      );
    });

    tugmalar.appendChild(qoshishBtn);
    tugmalar.appendChild(tahrirBtn);
    tugmalar.appendChild(ochirishBtn);

    sarlavha.appendChild(chap);
    sarlavha.appendChild(tugmalar);
    ustunEl.appendChild(sarlavha);

    const vazifalarQutisi = document.createElement('div');
    vazifalarQutisi.className = 'vazifalar-royxati';

    if (royxat.length === 0) {
      const bosh = document.createElement('div');
      bosh.className = 'bosh-holat';
      bosh.textContent = 'Bu ustunda vazifa yo‘q.';
      vazifalarQutisi.appendChild(bosh);
    } else {
      royxat.forEach(function (vazifa) {
        const karta = document.createElement('article');
        karta.className = 'vazifa-kartasi';
        karta.draggable = true;
        karta.dataset.vazifaId = vazifa.id;

        const yuqori = document.createElement('div');
        yuqori.className = 'karta-yuqori';

        const sarlavhaMatn = document.createElement('h3');
        sarlavhaMatn.className = 'vazifa-sarlavha';
        sarlavhaMatn.textContent = vazifa.sarlavha;

        const amallar = document.createElement('div');
        amallar.className = 'karta-amallari';

        const vTahrir = document.createElement('button');
        vTahrir.className = 'belgi-tugma';
        vTahrir.title = 'Tahrirlash';
        vTahrir.innerHTML = '<i class="fa-regular fa-pen-to-square"></i>';
        vTahrir.addEventListener('click', function () {
          vazifaOynasiniOchish(vazifa.id, null);
        });

        const vOchirish = document.createElement('button');
        vOchirish.className = 'belgi-tugma ochirish';
        vOchirish.title = 'O‘chirish';
        vOchirish.innerHTML = '<i class="fa-regular fa-trash-can"></i>';
        vOchirish.addEventListener('click', function () {
          tasdiqSorash(
            'Vazifani o‘chirish',
            '«' + vazifa.sarlavha + '» vazifasini o‘chirishni tasdiqlaysizmi?',
            function () {
              holat.vazifalar = holat.vazifalar.filter(function (v) { return v.id !== vazifa.id; });
              holatniSaqlash();
              sahifaniChizish();
              xabarKorsatish('Vazifa o‘chirildi');
            }
          );
        });

        amallar.appendChild(vTahrir);
        amallar.appendChild(vOchirish);
        yuqori.appendChild(sarlavhaMatn);
        yuqori.appendChild(amallar);
        karta.appendChild(yuqori);

        if (vazifa.izoh) {
          const izohEl = document.createElement('p');
          izohEl.className = 'vazifa-izoh';
          izohEl.textContent = vazifa.izoh;
          karta.appendChild(izohEl);
        }

        const pastki = document.createElement('div');
        pastki.className = 'karta-pastki';

        const ustuvorlikEl = document.createElement('span');
        ustuvorlikEl.className = 'ustuvorlik-belgisi ' + ustuvorlikKlassi(vazifa.ustuvorlik);
        ustuvorlikEl.textContent = vazifa.ustuvorlik || "O'rta";
        pastki.appendChild(ustuvorlikEl);

        if (vazifa.kategoriya) {
          const katEl = document.createElement('span');
          katEl.className = 'kategoriya-belgisi';
          katEl.textContent = vazifa.kategoriya;
          pastki.appendChild(katEl);
        }

        if (vazifa.muddat) {
          const muddatEl = document.createElement('span');
          muddatEl.className = 'muddat-matni';
          muddatEl.innerHTML = '<i class="fa-regular fa-calendar"></i> ' + xavfsizMatn(vazifa.muddat);
          pastki.appendChild(muddatEl);
        }

        karta.appendChild(pastki);

        karta.addEventListener('dragstart', function (e) {
          sudralayotganId = vazifa.id;
          karta.classList.add('sudralmoqda');
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', vazifa.id);
          }
        });

        karta.addEventListener('dragend', function () {
          karta.classList.remove('sudralmoqda');
          sudralayotganId = null;
          document.querySelectorAll('.vazifa-ustuni').forEach(function (el) {
            el.classList.remove('tashlash-ustida');
          });
          document.querySelectorAll('.tashlash-joyi').forEach(function (el) {
            el.remove();
          });
        });

        vazifalarQutisi.appendChild(karta);
      });
    }

    ustunEl.appendChild(vazifalarQutisi);

    ustunEl.addEventListener('dragover', function (e) {
      e.preventDefault();
      if (!sudralayotganId)
         return;
      ustunEl.classList.add('tashlash-ustida');
      if (!vazifalarQutisi.querySelector('.tashlash-joyi')) {
        const joy = document.createElement('div');
        joy.className = 'tashlash-joyi';
        joy.textContent = 'Shu yerga tashlang';
        vazifalarQutisi.appendChild(joy);
      }
    });

    ustunEl.addEventListener('dragleave', function (e) {
      if (!ustunEl.contains(e.relatedTarget)) {
        ustunEl.classList.remove('tashlash-ustida');
        const joy = vazifalarQutisi.querySelector('.tashlash-joyi');
        if (joy) joy.remove();
      }
    });

    ustunEl.addEventListener('drop', function (e) {
      e.preventDefault();
      ustunEl.classList.remove('tashlash-ustida');
      const joy = vazifalarQutisi.querySelector('.tashlash-joyi');
      if (joy) joy.remove();

      const id = sudralayotganId || (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '');
      if (!id) return;
      const vazifa = holat.vazifalar.find(function (v) { return v.id === id; });
      if (vazifa && vazifa.ustunId !== ustun.id) {
        vazifa.ustunId = ustun.id;
        holatniSaqlash();
        sahifaniChizish();
        xabarKorsatish('Vazifa «' + ustun.nomi + '» ustuniga ko‘chirildi');
      }
    });

    doskaMaydoni.appendChild(ustunEl);
  });
}

function shablonlarKorinishiniChizish(kontent) {
  const karta = document.createElement('div');
  karta.className = 'sahifa-kartasi';

  SHABLONLAR.forEach(function (sh) {
    const qator = document.createElement('div');
    qator.className = 'shablon-qatori';

    const matn = document.createElement('div');
    matn.innerHTML =
      '<div class="shablon-nomi">' + xavfsizMatn(sh.nomi) + '</div>' +
      '<div class="shablon-izoh">' + xavfsizMatn(sh.izoh) + '</div>';

    const btn = document.createElement('button');
    btn.className = 'qoshish-tugmasi';
    btn.textContent = 'Qo‘llash';
    btn.addEventListener('click', function () {
      const yangiUstunlar = sh.ustunlar.map(function (nom) {
        return { id: idYaratish('u'), nomi: nom };
      });
      const yangiVazifalar = sh.vazifalar.map(function (v) {
        return {
          id: idYaratish('v'),
          ustunId: yangiUstunlar[v.ustun].id,
          sarlavha: v.sarlavha,
          izoh: v.izoh,
          ustuvorlik: v.ustuvorlik,
          kategoriya: v.kategoriya,
          muddat: v.muddat
        };
      });
      holat.doskaNomi = sh.nomi;
      holat.ustunlar = yangiUstunlar;
      holat.vazifalar = yangiVazifalar;
      holatniSaqlash();
      faolBolim = 'doskalar';
      sahifaniChizish();
      xabarKorsatish('«' + sh.nomi + '» shabloni yuklandi');
    });

    qator.appendChild(matn);
    qator.appendChild(btn);
    karta.appendChild(qator);
  });

  kontent.appendChild(karta);
}

function sozlamalarKorinishiniChizish(kontent) {
  const karta = document.createElement('div');
  karta.className = 'sahifa-kartasi';

  const mavzuQatori = document.createElement('div');
  mavzuQatori.className = 'sozlama-qatori';
  
  const mavzuBtn = document.createElement('button');

 
  mavzuBtn.addEventListener('click', function () {
  
    mavzuQollash();
    holatniSaqlash();
    sahifaniChizish();
  });
  mavzuQatori.appendChild(mavzuBtn);

  const tozalashQatori = document.createElement('div');
  tozalashQatori.className = 'sozlama-qatori';
  tozalashQatori.innerHTML =
    '<div><div class="sozlama-nomi">Ma’lumotlarni tiklash</div><div class="sozlama-izoh">Barcha o‘zgarishlarni o‘chirib, boshlang‘ich holatga qaytarish.</div></div>';

  const tozalashBtn = document.createElement('button');
  tozalashBtn.className = 'xavf-tugmasi';
  tozalashBtn.textContent = 'Tozalash';
  tozalashBtn.addEventListener('click', function () {
    tasdiqSorash(
      
      function () {
        holat = boshlangichHolat();
        mavzuQollash();
        holatniSaqlash();
        faolBolim = 'doskalar';
        sahifaniChizish();
        xabarKorsatish('Ma’lumotlar tozalandi');
      }
    );
  });
  tozalashQatori.appendChild(tozalashBtn);

  karta.appendChild(mavzuQatori);
  karta.appendChild(tozalashQatori);
  kontent.appendChild(karta);
}

function profilKorinishiniChizish(kontent) {
  const karta = document.createElement('div');
  karta.className = 'sahifa-kartasi';

  const ism = (holat.profil && holat.profil.ism) ? holat.profil.ism : 'Muhammadjon';
  const lavozim = (holat.profil && holat.profil.lavozim) ? holat.profil.lavozim : 'Dasturchi';

  const boshi = document.createElement('div');
  boshi.className = 'profil-boshi';
  boshi.innerHTML =
    '<div class="profil-katta-harf">' + xavfsizMatn(ism.charAt(0).toUpperCase()) + '</div>' +
    '<div><div class="sozlama-nomi">' + xavfsizMatn(ism) + '</div><div class="sozlama-izoh">' + xavfsizMatn(lavozim) + '</div></div>';
  karta.appendChild(boshi);

  const forma = document.createElement('form');
  forma.className = 'oyna-forma';
  forma.style.maxWidth = '380px';
  forma.innerHTML =
    '<div class="forma-guruh"><label class="forma-yorliq" for="profilIsmInput">Ism</label>' +
    '<input type="text" class="forma-kiritish" id="profilIsmInput" value="' + xavfsizMatn(ism) + '" required></div>' +
    '<div class="forma-guruh"><label class="forma-yorliq" for="profilLavozimInput">Lavozim</label>' +
    '<input type="text" class="forma-kiritish" id="profilLavozimInput" value="' + xavfsizMatn(lavozim) + '"></div>' +
    '<div><button type="submit" class="qoshish-tugmasi">Saqlash</button></div>';

  forma.addEventListener('submit', function (e) {
    e.preventDefault();
    const yangiIsm = document.getElementById('profilIsmInput').value.trim();
    const yangiLavozim = document.getElementById('profilLavozimInput').value.trim();
    if (!yangiIsm) return;
    holat.profil = { ism: yangiIsm, lavozim: yangiLavozim || 'Foydalanuvchi' };
    holatniSaqlash();
    sahifaniChizish();
    xabarKorsatish('Profil saqlandi');
  });

  karta.appendChild(forma);
  kontent.appendChild(karta);
}

function hodisalarniUlash() {
  document.getElementById('mobilMenyuOchish').addEventListener('click', function () {
    document.getElementById('yonPanel').classList.add('ochiq');
    document.getElementById('mobilParda').classList.add('faol');
  });

  document.getElementById('panelYopish').addEventListener('click', mobilYopish);
  document.getElementById('mobilParda').addEventListener('click', mobilYopish);

  document.getElementById('brendHavola').addEventListener('click', function (e) {
    e.preventDefault();
    faolBolim = 'doskalar';
    mobilYopish();
    sahifaniChizish();
  });

  document.getElementById('profilHavola').addEventListener('click', function () {
    faolBolim = 'profil';
    mobilYopish();
    sahifaniChizish();
  });

  document.querySelectorAll('.menyu-bandi').forEach(function (tugma) {
    tugma.addEventListener('click', function () {
      faolBolim = tugma.dataset.bolim;
      mobilYopish();
      sahifaniChizish();
    });
  });

  document.getElementById('sahifaSarlavhasi').addEventListener('click', sahifaSarlavhasiniTahrirlash);

  document.getElementById('saqlashTugmasi').addEventListener('click', function () {
    holatniSaqlash();
    xabarKorsatish('Doska saqlandi');
  });

  document.getElementById('ustunQoshishTugmasi').addEventListener('click', function () {
    document.getElementById('yangiUstunNomi').value = '';
    oynaOchish('ustunOynasi');
  });

  document.getElementById('vazifaQoshishTugmasi').addEventListener('click', function () {
    vazifaOynasiniOchish(null, null);
  });

  document.querySelectorAll('[data-yopish]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      oynaYopish(btn.dataset.yopish);
    });
  });

  document.querySelectorAll('.oyna-parda').forEach(function (parda) {
    parda.addEventListener('click', function (e) {
      if (e.target === parda) {
        parda.classList.remove('ochiq');
      }
    });
  });

  document.getElementById('tasdiqTugmasi').addEventListener('click', function () {
    if (typeof tasdiqAmali === 'function') {
      const fn = tasdiqAmali;
      tasdiqAmali = null;
      oynaYopish('tasdiqOynasi');
      fn();
    }
  });

  document.getElementById('ustunFormasi').addEventListener('submit', function (e) {
    e.preventDefault();
    const nom = document.getElementById('yangiUstunNomi').value.trim();
    if (!nom) return;
    holat.ustunlar.push({ id: idYaratish('u'), nomi: nom });
    holatniSaqlash();
    oynaYopish('ustunOynasi');
    sahifaniChizish();
    xabarKorsatish('Yangi ustun qo‘shildi');
  });

  document.getElementById('vazifaFormasi').addEventListener('submit', function (e) {
    e.preventDefault();
    const id = document.getElementById('vazifaId').value;
    const sarlavha = document.getElementById('vazifaNomi').value.trim();
    if (!sarlavha) return;

    const malumot = {
      ustunId: document.getElementById('vazifaUstun').value,
      sarlavha: sarlavha,
      izoh: document.getElementById('vazifaIzoh').value.trim(),
      ustuvorlik: document.getElementById('vazifaUstuvorlik').value,
      kategoriya: document.getElementById('vazifaKategoriya').value.trim(),
      muddat: document.getElementById('vazifaMuddat').value
    };

    if (id) {
      const index = holat.vazifalar.findIndex(function (v) { return v.id === id; });
      if (index !== -1) {
        holat.vazifalar[index] = Object.assign({ id: id }, malumot);
        xabarKorsatish('Vazifa yangilandi');
      }
    } else {
      holat.vazifalar.push(Object.assign({ id: idYaratish('v') }, malumot));
      xabarKorsatish('Vazifa qo‘shildi');
    }

    holatniSaqlash();
    oynaYopish('vazifaOynasi');
    sahifaniChizish();
  });
}

mavzuQollash();
hodisalarniUlash();
sahifaniChizish();