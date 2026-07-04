/**
 * =========================================================================
 * PRODUCTS_DATA_IDENTIFIER
 * This is the main data repository for Eclusion's handmade products.
 * You can add, edit, or remove products below. All images are imported
 * from the local asset folder to ensure correct bundling in production.
 * =========================================================================
 */

// @ts-ignore
import imgToteGreen from './assets/images/tote_bag_green_checkered_1783140188726.jpg';
// @ts-ignore
import imgKeychainPink from './assets/images/pink_bunny_keychain_1783140203231.jpg';
// @ts-ignore
import imgHatYellow from './assets/images/yellow_cap_1783140216090.jpg';
// @ts-ignore
import imgSocksPink from './assets/images/pink_socks_1783140231930.jpg';
// @ts-ignore
import imgToteBlueWhite from './assets/images/tote_bag_blue_white_1783140246193.jpg';
// @ts-ignore
import imgArtistAvatar from './assets/images/child_artist_avatar_1783140260726.jpg';

export interface Artist {
  name: string;
  avatar: string;
  age: number;
  bio: string;
  story: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  artist: Artist;
}

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'tote-1',
    name: 'Tote Bag Kotak Hijau',
    price: 74000,
    category: 'Tote Bag',
    image: imgToteGreen,
    description: 'Tas jinjing kanvas buatan tangan dengan motif kotak-kotak hijau pastel yang segar. Sangat kuat untuk membawa buku, tablet, atau barang belanjaan Anda sehari-hari, sekaligus menyebarkan pesan inklusi yang hangat.',
    artist: {
      name: 'Ayu',
      avatar: imgArtistAvatar,
      age: 12,
      bio: 'Ayu sangat menyukai warna hijau karena mengingatkannya pada kebun neneknya yang sejuk.',
      story: 'Ayu menggambar motif kotak-kotak ini dengan sabar menggunakan krayon kesayangannya. Baginya, setiap garis mewakili jembatan persahabatan tanpa batas.'
    }
  },
  {
    id: 'key-1',
    name: 'Gantungan Kunci Kelinci Merah Muda',
    price: 29000,
    category: 'Key Chain',
    image: imgKeychainPink,
    description: 'Gantungan kunci akrilik berbentuk kelinci pink ceria yang sedang melompat gembira. Memberikan energi positif dan keceriaan instan untuk kunci rumah, kunci mobil, atau ransel sekolah Anda.',
    artist: {
      name: 'Budi',
      avatar: imgArtistAvatar,
      age: 10,
      bio: 'Budi menyukai hewan kecil dan bercita-cita menjadi seorang pelukis hewan profesional.',
      story: 'Budi menggambar kelinci ini saat merayakan hari ulang tahunnya yang ke-10. Baginya, kelinci pink melambangkan harapan baru yang selalu melompat riang.'
    }
  },
  {
    id: 'tote-2',
    name: 'Tote Bag Garis Pantai',
    price: 74000,
    category: 'Tote Bag',
    image: imgToteBlueWhite,
    description: 'Tote bag kanvas bertema liburan musim panas dengan motif garis biru-teal dan putih layaknya deburan ombak pantai. Cocok untuk menemani perjalanan piknik atau jalan-jalan sore Anda.',
    artist: {
      name: 'Candra',
      avatar: imgArtistAvatar,
      age: 14,
      bio: 'Candra memiliki bakat luar biasa dalam memadukan warna-warna alam, terutama warna laut.',
      story: 'Candra terinspirasi dari impiannya untuk pergi melihat pantai Bali suatu hari nanti. Garis biru ini dilukis dengan penuh semangat untuk menghadirkan ketenangan ombak kepada Anda.'
    }
  },
  {
    id: 'hat-1',
    name: 'Topi Kuning Ceria',
    price: 55000,
    category: 'Hat',
    image: imgHatYellow,
    description: 'Topi baseball berwarna kuning pastel cerah dengan bahan katun premium yang lembut dan adem. Melindungi kepala dari sinar matahari musim panas sekaligus mengekspresikan kreativitas tanpa batas.',
    artist: {
      name: 'Dina',
      avatar: imgArtistAvatar,
      age: 11,
      bio: 'Dina senang menari dan menggambar benda-benda berwarna kuning matahari yang melambangkan kegembiraan.',
      story: 'Dina menggambar topi ini dengan detail lipatan kain yang lucu. Dia berharap siapa pun yang memakainya akan selalu merasa hangat seperti dipeluk matahari pagi.'
    }
  },
  {
    id: 'socks-1',
    name: 'Kaos Kaki Pink Lembut',
    price: 37000,
    category: 'Socks',
    image: imgSocksPink,
    description: 'Kaos kaki rajut tebal berwarna pink pastel dengan tekstur berusuk yang sangat nyaman. Menjaga kaki tetap hangat dan nyaman dalam aktivitas santai Anda di rumah maupun saat berjalan-jalan.',
    artist: {
      name: 'Edo',
      avatar: imgArtistAvatar,
      age: 13,
      bio: 'Edo adalah seorang anak penyayang yang senang membuat kerajinan tangan dari benang wol.',
      story: 'Kaos kaki ini didekorasi dengan cinta oleh Edo. Menurutnya, warna merah muda yang lembut melambangkan kasih sayang dari anak-anak disabilitas kepada seluruh dunia.'
    }
  }
];

// Founders and Collaborators
export const FOUNDERS = [
  { name: 'Naura', role: 'Founder & Creative Director', avatar: imgArtistAvatar, bio: 'Memiliki visi untuk menyebarkan kebaikan melalui karya seni anak-anak berkebutuhan khusus.' },
  { name: 'Nadia', role: 'Co-Founder & Operations', avatar: imgArtistAvatar, bio: 'Mengelola operasional harian dan memastikan setiap karya anak-anak dikemas dengan penuh kasih sayang.' },
  { name: 'Samudra', role: 'Marketing & Community', avatar: imgArtistAvatar, bio: 'Menjembatani komunitas inklusi dan menjalin kolaborasi dengan berbagai mitra lokal.' }
];

export const COLLABORATORS = [
  { name: 'Ayu', description: 'Pelukis Motif Hijau', avatar: imgArtistAvatar },
  { name: 'Budi', description: 'Ilustrator Kelinci Pink', avatar: imgArtistAvatar },
  { name: 'Candra', description: 'Desainer Garis Pantai', avatar: imgArtistAvatar },
  { name: 'Dina', description: 'Pembuat Topi Kuning', avatar: imgArtistAvatar },
  { name: 'Edo', description: 'Desainer Kaos Kaki Rajut', avatar: imgArtistAvatar }
];
