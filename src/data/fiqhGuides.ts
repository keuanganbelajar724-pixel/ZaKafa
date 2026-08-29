import { FiqhGuideInfo, ZakatCategory } from '../types';

export const FIQH_GUIDES: Record<ZakatCategory, FiqhGuideInfo> = {
  penghasilan: {
    title: 'Zakat Penghasilan / Profesi',
    desc: 'Zakat yang dikeluarkan dari penghasilan rutin (gaji, honorarium, komisi, bonus) saat menerima pendapatan.',
    syarat: 'Pendapatan rutin melebihi nisab bulanan (neto/bruto).',
    nisab: 'Setara 85 Gram Emas / Tahun (~Rp 8.5 Juta/Bulan)',
    kadar: '2.5%',
    dalil: {
      text: 'Wahai orang-orang yang beriman, infakkanlah sebagian dari hasil usahamu yang baik-baik...',
      source: 'QS. Al-Baqarah: 267'
    },
    notes: [
      'Fatwa MUI No. 3 Tahun 2003 membolehkan zakat profesi dibayar bulanan.',
      'Perhitungan dapat menggunakan metode Bruto (penghasilan kotor) atau Neto (dikurangi kebutuhan pokok/hutang jatuh tempo).'
    ]
  },
  mal: {
    title: 'Zakat Mal (Harta Simpanan)',
    desc: 'Zakat atas harta likuid seperti uang tunai, saldo tabungan, deposito, serta nilai logam mulia yang dimiliki secara penuh.',
    syarat: 'Mencapai nisab & mengendap selama 1 tahun Hijriah (Haul).',
    nisab: 'Setara 85 Gram Emas',
    kadar: '2.5%',
    dalil: {
      text: 'Ambillah zakat dari sebagian harta mereka, dengan zakat itu kamu membersihkan dan menyucikan mereka...',
      source: 'QS. At-Taubah: 103'
    },
    notes: [
      'Merupakan pokok modul zakat harta.',
      'Semua tabungan di bank, investasi likuid, dan emas/perak simpanan dijumlahkan.'
    ]
  },
  emas: {
    title: 'Zakat Emas & Perak',
    desc: 'Zakat kepemilikan emas dan perak murni yang disimpan sebagai aset investasi, tabungan, atau perhiasan yang tidak dipakai sehari-hari.',
    syarat: 'Bebas dari hutang, dimiliki sempurna, & genap 1 tahun (Haul).',
    nisab: 'Emas: 85 Gram | Perak: 595 Gram',
    kadar: '2.5%',
    dalil: {
      text: 'Dan orang-orang yang menyimpan emas dan perak dan tidak menafkahkannya pada jalan Allah, maka beritahukanlah kepada mereka, (bahwa mereka akan mendapat) siksa yang pedih.',
      source: 'QS. At-Taubah: 34'
    },
    notes: [
      'Perhiasan emas yang dipakai sehari-hari secara wajar oleh wanita tidak dikenakan zakat menurut pendapat mayoritas ulama.'
    ]
  },
  perdagangan: {
    title: 'Zakat Perdagangan / Usaha',
    desc: 'Zakat yang dikeluarkan dari aset lancar kegiatan perniagaan/usaha setelah dikurangi hutang lancar pada akhir tahun pembukuan.',
    syarat: 'Usaha berjalan 1 tahun (Haul) & modal + keuntungan mencapai nisab.',
    nisab: 'Setara 85 Gram Emas',
    kadar: '2.5%',
    dalil: {
      text: 'Rasulullah SAW memerintahkan kami untuk mengeluarkan zakat dari barang-barang yang kami sediakan untuk dijual.',
      source: 'HR. Abu Dawud'
    },
    notes: [
      'Rumus: (Nilai Barang Dagangan + Uang Kas/Bank + Piutang Lancar) - Hutang Jatuh Tempo.'
    ]
  },
  pertanian: {
    title: 'Zakat Pertanian & Hasil Bumi',
    desc: 'Zakat atas panen tanaman makanan pokok (padi, gandum, jagung, kurma, dll) yang dikeluarkan saat panen tiba.',
    syarat: 'Dikeluarkan setiap kali panen (tanpa menunggu 1 tahun haul).',
    nisab: '5 Wasaq (~653 Kg Gabah / Beras)',
    kadar: '10% (Tadah Hujan/Alami) | 5% (Irigasi Berbayar)',
    dalil: {
      text: 'Dan berikanlah haknya (zakatnya) pada hari memetik hasilnya (panen)...',
      source: 'QS. Al-An\'am: 141'
    },
    notes: [
      'Jika menggunakan sistem pengairan campuran (sebagian alami, sebagian berbayar), kadarnya 7.5%.'
    ]
  },
  peternakan: {
    title: 'Zakat Peternakan (An\'am)',
    desc: 'Zakat hewan ternak (Kambing/Domba & Sapi/Kerbau) yang digembalakan di padang rumput bebas (Saa\'imah).',
    syarat: 'Digembalakan, tidak dipakai untuk kerja (membajak), genap 1 tahun.',
    nisab: 'Kambing: Min. 40 Ekor | Sapi: Min. 30 Ekor',
    kadar: 'Sesuai Tabel Syariah (e.g., 40-120 kambing = 1 ekor kambing)',
    dalil: {
      text: 'Pada setiap 40 ekor kambing yang digembalakan, zakatnya adalah 1 ekor kambing...',
      source: 'HR. Bukhari'
    },
    notes: [
      'Jika ternak diternakkan secara komersial dalam kandang dengan pakan beli, dihitung menggunakan zakat perdagangan.'
    ]
  },
  fitrah: {
    title: 'Zakat Fitrah',
    desc: 'Zakat jiwa yang wajib dikeluarkan oleh setiap muslim di bulan Ramadhan sebelum shalat Idul Fitri.',
    syarat: 'Muslim, hidup di bulan Ramadhan, & memiliki kelebihan makanan.',
    nisab: 'Setiap Jiwa / Orang',
    kadar: '1 Sha\' (~2.5 Kg atau 3.5 Liter Beras/Makanan Pokok)',
    dalil: {
      text: 'Rasulullah SAW mewajibkan Zakat Fitrah sebagai pembersih bagi orang yang berpuasa dari perbuatan sia-sia...',
      source: 'HR. Abu Dawud & Ibn Majah'
    },
    notes: [
      'Dapat dibayarkan dalam bentuk uang tunai setara harga 2.5 kg beras kualitas baik.'
    ]
  }
};
