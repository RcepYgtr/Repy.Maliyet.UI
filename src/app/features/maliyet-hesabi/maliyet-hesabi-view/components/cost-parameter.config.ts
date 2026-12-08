import { DimensionOption, DynamicColumn, ProductGroup } from "../../../../../libs/core/models/maliyet.model";





////////////////////////////////////////////////////////////////////////////////////////////////////////
//       Ürün grupları, kapasiteler, ölçüler ve dropdown seçeneklerini burada tutacağız.          //////
////////////////////////////////////////////////////////////////////////////////////////////////////////


export const groups: ProductGroup[] = [
  'Kabin', 'Süspansiyon', 'Kasnak', 'Makine Şasesi', 'Motor',
  'Poliüretan Tampon', 'Tekerlekli Paten', 'Regülatör',
  'Ağırlık Şasesi', 'Fren', 'Buton', 'Kapı'
];

export const capacities = [320, 400,480, 630, 800, 1000, 1250, 1400, 1600];

export const dimensions: DimensionOption[] = [
  { id: '900  x 1000 x 2380', capacity: 400, width: 900, depth: 900, height: 2380 },
  { id: '940  x 1170 x 2380', capacity: 400, width: 940, depth: 1170, height: 2380 },
  { id: '1190 x 1090 x 2380', capacity: 400, width: 1190, depth: 1090, height: 2380 },
  { id: '1100 x 1200 x 2380', capacity: 480, width: 1100, depth: 1200, height: 2380 },
  { id: '1100 x 1400 x 2380', capacity: 630, width: 1100, depth: 1400, height: 2380 },
  { id: '1120 x 1370 x 2380', capacity: 630, width: 1120, depth: 1370, height: 2380 },
  { id: '1400 x 1400 x 2380', capacity: 800, width: 1400, depth: 1400, height: 2380 },
  { id: '1290 x 1620 x 2380', capacity: 800, width: 1290, depth: 1620, height: 2380 },
  { id: '1340 x 1520 x 2380', capacity: 800, width: 1340, depth: 1520, height: 2380 },
  { id: '1600 x 1400 x 2380', capacity: 1000, width: 1600, depth: 1400, height: 2380 },
  { id: '1200 x 2300 x 2380', capacity: 1250, width: 1200, depth: 2300, height: 2380 },
  { id: '1400 x 2400 x 2380', capacity: 1600, width: 1400, depth: 2400, height: 2380 },
  { id: '1500 x 2700 x 2380', capacity: 2000, width: 1500, depth: 2700, height: 2380 },

];

export const floorCounts = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20];

export const kasnakKonums = ['Altta', 'Üstte'];

export const doorDimensions = [
  '600 x 2000',
  '600 x 2100',
  '600 x 2200',
  '600 x 2500',
  '700 x 2000',
  '700 x 2100',
  '700 x 2200',
  '700 x 2500',
  '800 x 2000',
  '800 x 2100',
  '800 x 2200',
  '800 x 2500',
  '900 x 2000',
  '900 x 2100',
  '900 x 2200',
  '900 x 2500',
  '1000 x 2000',
  '1000 x 2100',
  '1000 x 2200',
  '1000 x 2500',
  '1100 x 2000',
  '1100 x 2100',
  '1100 x 2200',
  '1100 x 2500',
  '1300 x 2000',
  '1300 x 2100',
  '1300 x 2200',
  '1300 x 2500',
];

export const brands: string[] = [];

export const series: string[] = [];

export const groupColumns: Record<ProductGroup, DynamicColumn[]> = {

  'Kabin': [], 'Süspansiyon': [], 'Kasnak': [], 'Makine Şasesi': [],

  'Motor': [], 'Poliüretan Tampon': [], 'Tekerlekli Paten': [],

  'Regülatör': [], 'Ağırlık Şasesi': [], 'Fren': [], 'Buton': [],

  'Kapı': []

};

export const kasnakTypes = [
  { value: 'Kabin', label: 'Kabin Kasnağı' },
  { value: 'Ağırlık', label: 'Ağırlık Kasnağı' }
];

export const kasnakCaps = [
  { value: 240, label: '240' },
  { value: 320, label: '320' },
  { value: 400, label: '400' }
];

export const kasnakSayilari = [
  { value: 'TEK', label: 'TEK' },
  { value: 'CIFT', label: 'ÇİFT' }
];

export const makineDaires = ['VAR', 'YOK'];
