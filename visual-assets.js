/* =====================================================================
   ĐẤU TRƯỜNG LỚP HỌC — BỘ TÀI NGUYÊN HÌNH ẢNH 3D CHIBI (OFFLINE)
   - Không cần mạng, không cần fetch(), chạy trực tiếp bằng file://
   - Ưu tiên: (1) Ảnh tùy chỉnh trong IndexedDB -> (2) PNG 3D Chibi -> (3) SVG gốc
   ===================================================================== */
window.VISUAL_ASSETS = {
  backgrounds: {
    fishing:  './assets/backgrounds/fishing.png',
    racing:   './assets/backgrounds/racing.png',
    ufo:      './assets/backgrounds/ufo.png',
    magic:    './assets/backgrounds/magic.png',
    blindbag: './assets/backgrounds/blindbag.png'
  },
  sprites: {
    fisher: './assets/sprites/fisher.png',
    fishes: [
      { src: './assets/sprites/fish-0.png', faces: 'left'  }, // xanh dương
      { src: './assets/sprites/fish-1.png', faces: 'left'  }, // cam
      { src: './assets/sprites/fish-2.png', faces: 'left'  }, // hồng
      { src: './assets/sprites/fish-3.png', faces: 'left'  }, // xanh lá
      { src: './assets/sprites/fish-4.png', faces: 'right' }, // tím đuôi vàng
      { src: './assets/sprites/fish-5.png', faces: 'left'  }  // tím sọc
    ],
    cars: [
      './assets/sprites/car-0.png', // #1 đỏ
      './assets/sprites/car-1.png', // #2 xanh dương
      './assets/sprites/car-2.png', // #3 xanh lá
      './assets/sprites/car-3.png', // #4 hồng
      './assets/sprites/car-4.png', // #5 cam
      './assets/sprites/car-5.png', // #6 xanh ngọc
      './assets/sprites/car-6.png', // #7 tím
      './assets/sprites/car-7.png'  // #8 vàng
    ],
    ufo: './assets/sprites/ufo.png',
    students: [
      './assets/sprites/student-0.png',
      './assets/sprites/student-1.png',
      './assets/sprites/student-2.png',
      './assets/sprites/student-3.png',
      './assets/sprites/student-4.png',
      './assets/sprites/student-5.png'
    ],
    teacher: './assets/sprites/teacher.png',
    hat: './assets/sprites/hat.png',
    bags: [
      './assets/sprites/bag-0.png',
      './assets/sprites/bag-1.png',
      './assets/sprites/bag-2.png',
      './assets/sprites/bag-3.png',
      './assets/sprites/bag-4.png',
      './assets/sprites/bag-5.png',
      './assets/sprites/bag-6.png'
    ]
  },
  // Helper trả về <img> kèm thuộc tính fallback SVG an toàn
  imgTag(src, alt, extraStyle = '') {
    return `<img src="${src}" alt="${alt}" draggable="false" style="width:100%;height:100%;object-fit:contain;${extraStyle}">`;
  },
  previewForSlot(slotKey) {
    const s = this.sprites;
    const map = {
      fisher: s.fisher,
      fish: s.fishes[0].src,
      car: s.cars[0],
      ufo: s.ufo,
      student: s.students[0],
      teacher: s.teacher,
      hat: s.hat,
      bag: s.bags[0],
      babythree: null
    };
    return map[slotKey] || null;
  },
  installInto(ArtObj, SpritesObj) {
    if (!ArtObj || !SpritesObj) return;
    const self = this;
    const orig = {
      fisher: ArtObj.fisher.bind(ArtObj),
      fish: ArtObj.fish.bind(ArtObj),
      car: ArtObj.car.bind(ArtObj),
      ufo: ArtObj.ufo.bind(ArtObj),
      student: ArtObj.student.bind(ArtObj),
      teacher: ArtObj.teacher.bind(ArtObj),
      hat: ArtObj.hat.bind(ArtObj),
      bag: ArtObj.bag.bind(ArtObj)
    };

    ArtObj.fisher = (expr = 'idle') => {
      if (SpritesObj.get('fisher')) return orig.fisher(expr);
      const filter = expr === 'surprised'
        ? 'filter:saturate(1.2) drop-shadow(0 0 12px rgba(244,63,94,0.55));'
        : expr === 'happy'
        ? 'filter:brightness(1.06) drop-shadow(0 0 12px rgba(250,204,21,0.65));'
        : '';
      return self.imgTag(self.sprites.fisher, 'Bé câu cá 3D Chibi', filter);
    };

    ArtObj.fish = (palette = 0, expr = 'idle') => {
      if (SpritesObj.get('fish')) return orig.fish(palette, expr);
      const item = self.sprites.fishes[Math.abs(palette) % self.sprites.fishes.length];
      // Chuẩn hóa mọi con cá về hướng mặt BÊN TRÁI để logic bơi/lật nhất quán
      const normalize = item.faces === 'right' ? 'transform:scaleX(-1);' : '';
      const glow = expr === 'happy' ? 'filter:brightness(1.08) drop-shadow(0 0 12px rgba(250,204,21,0.75));' : '';
      return self.imgTag(item.src, 'Cá 3D Chibi', normalize + glow);
    };

    ArtObj.car = (palette = 0) => {
      if (SpritesObj.get('car')) return orig.car(palette);
      const src = self.sprites.cars[Math.abs(palette) % self.sprites.cars.length];
      return self.imgTag(src, `Xe đua #${(Math.abs(palette) % 8) + 1}`);
    };

    ArtObj.ufo = () => {
      if (SpritesObj.get('ufo')) return orig.ufo();
      return self.imgTag(self.sprites.ufo, 'Đĩa bay UFO 3D Chibi');
    };

    ArtObj.student = (idx = 0) => {
      if (SpritesObj.get('student')) return orig.student(idx);
      const src = self.sprites.students[Math.abs(idx) % self.sprites.students.length];
      return self.imgTag(src, 'Học sinh 3D Chibi');
    };

    ArtObj.teacher = () => {
      if (SpritesObj.get('teacher')) return orig.teacher();
      return self.imgTag(self.sprites.teacher, 'Cô giáo 3D Chibi');
    };

    ArtObj.hat = () => {
      if (SpritesObj.get('hat')) return orig.hat();
      return self.imgTag(self.sprites.hat, 'Mũ ảo thuật 3D Chibi');
    };

    ArtObj.bag = (palette = 0) => {
      if (SpritesObj.get('bag')) return orig.bag(palette);
      const src = self.sprites.bags[Math.abs(palette) % self.sprites.bags.length];
      return self.imgTag(src, 'Túi mù pastel 3D Chibi');
    };
  }
};
