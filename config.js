/* config.template.js - FILE TEMPLATE
   App Electron sẽ replace 
*/
const WEDDING_CONFIG = {
  groomName: "Bùi Kiên",
  brideName: "Phương Thảo",

  weddingDate: "2026-01-24 15:00",
  location: "877V+3P7, Trực Ninh, Nam Định, Việt Nam",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/JyZn7DB46e4voqNCA",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5252.022090781755!2d106.2917219764641!3d20.312662481163436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x313609589e19c627%3A0xa5016b053b3435b5!2zODc3ViszUDcsIFRy4buxYyBOaW5oLCBOYW0gxJDhu4tuaCwgVmnhu4d0IE5hbQ!5e1!3m2!1svi!2s!4v1768327352652!5m2!1svi!2s",

  heroImage: "assets/hero.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/kuMbSDrQC3k",

  gallery: [
    { src: "assets/g1.jpg" },
    { src: "assets/g2.jpg" },
    { src: "assets/g3.jpg" },
    { src: "assets/g4.jpg" },
    { src: "assets/g5.jpg" },
    { src: "assets/g6.jpg" },
    { src: "assets/g7.jpg" },
    { src: "assets/g8.jpg" },
    { src: "assets/g9.jpg" },
    { src: "assets/g10.jpg" }
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Bùi Kiên",
      parents: "Bố: Bùi Văn Thủy<br>Mẹ: Vũ Thị Chí",
      address: "Xóm 16 - khu 3, thôn Cự Trữ  - Ninh Giang - Ninh Bình"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Phương Thảo",
      parents: "Bố: Hoàng Trọng Nguyên<br>Mẹ: Nguyễn Thị Thu Ngân",
      address: "Khu 1 - xã hiền Lương -  Tỉnh Phú Thọ"
    }
  },

  qr: [
    {
      src: "assets/QR01.jpg",
      title: "BUI VAN KIEN",
      info: "Xin chân thành cảm ơn",
    },
    {
      src: "assets/QR02.jpg",
      title: "HOANG THI PHUONG THAO",
      info: "Xin chân thành cảm ơn"
    }
  ]
};
