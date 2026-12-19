/// <reference types="vite/client" />

export const brands = [
  ['Toyota', 'toyota', 'Japan'], ['Mitsubishi', 'mitsubishi', 'Japan'], ['Mazda', 'mazda', 'Japan'],
  ['Porsche', 'porsche', 'Germany'], ['Lamborghini', 'lamborghini', 'Italy'], ['Ferrari', 'ferrari', 'Italy'],
  ['Nissan', 'nissan', 'Japan'], ['Ford', 'ford', 'USA'], ['Dodge', '', 'USA'], ['Chevrolet Corvette', 'chevrolet', 'USA'],
] as const

type Brand = typeof brands[number][0]
type Metric = 'power' | 'torque' | 'quarter' | 'speed' | 'price'
type Source = { name: string; url: string; type: string }
export type Vehicle = Record<Metric, number | null> & {
  id: string; manufacturer: Brand; model: string; generation: string; year: number; variant: string;
  image: string | null; displacement: string | null; engine: string | null; drivetrain: 'AWD' | 'RWD' | 'FWD' | null;
  sources: Source[]; verified: string | null; speedLowerBound?: boolean; priceRange?: [number, number];
}
type Entry = [string, string, number, string, Partial<Vehicle>?]
const cd = { name: 'Car and Driver road test', url: 'https://www.caranddriver.com/reviews/a27440454/2020-toyota-supra-by-the-numbers/', type: 'Independent quarter-mile test, published engine specs and editorial estimate of governed top speed' }
const roadTest = (slug: string): Source[] => [{ name: 'Car and Driver specifications and road tests', url: `https://www.caranddriver.com/${slug}`, type: 'Published engine specs, independent quarter-mile test and manufacturer-claimed top speed' }]
const published = (slug: string, type = 'Published vehicle specifications'): Source[] => [{ name: 'Car and Driver', url: `https://www.caranddriver.com/${slug}`, type }]
const ferrari = (slug: string): Source[] => [{ name: 'Ferrari model archive', url: `https://www.ferrari.com/en-EN/auto/${slug}`, type: 'Manufacturer figures; metric horsepower rounded to mechanical HP' }]
const lambo: Source[] = [{ name: 'Lamborghini Revuelto technical data', url: 'https://www.lamborghini.com/en-en/models/revuelto-models/revuelto', type: 'Manufacturer figures; metric horsepower rounded to mechanical HP' }]
const catalog: Record<Brand, Entry[]> = {
  Toyota: [
    ['GR Supra', 'A90', 2020, '3.0 Premium', { image: 'supra', displacement: '2,998 cc', engine: 'Turbocharged inline-six', power: 335, torque: 495, drivetrain:'RWD', quarter: 12.3, speed: 257, sources: [cd], verified: '2026-12-17' }],
    ['Supra', 'A80', 1993, 'Turbo', { image: 'catalog/toyota-supra-1993-turbo' }], ['2000GT', 'MF10', 1967, '2.0'], ['Celica GT-Four', 'ST205', 1994, 'WRC Edition', { image: 'catalog/toyota-celica-gt-four-1994-wrc-edition' }],
    ['Sprinter Trueno', 'AE86', 1985, 'GT Apex', { image: 'catalog/toyota-sprinter-trueno-1985-gt-apex' }], ['MR2', 'SW20', 1991, 'Turbo', { image: 'catalog/toyota-mr2-1991-turbo' }], ['GR Yaris', 'XP210', 2021, 'Circuit Pack', { image: 'catalog/toyota-gr-yaris-2021-circuit-pack' }],
    ['GR Corolla', 'E210', 2023, 'Morizo Edition', { image: 'catalog/toyota-gr-corolla-2023-morizo-edition' }], ['GR86', 'ZN8', 2022, 'Premium', { image: 'catalog/toyota-gr86-2022-premium' }], ['Celica Supra', 'A60', 1985, 'Performance Type', { image: 'catalog/toyota-celica-supra-1985-performance-type' }],
  ],
  Mitsubishi: [
    ['Lancer Evolution VI', 'CP9A', 2000, 'Tommi Mäkinen Edition', { image: 'catalog/mitsubishi-lancer-evolution-vi-2000-tommi-makinen-edition' }], ['Lancer Evolution IX', 'CT9A', 2006, 'MR', { image: 'catalog/mitsubishi-lancer-evolution-ix-2006-mr' }],
    ['Lancer Evolution X', 'CZ4A', 2015, 'Final Edition', { image: 'catalog/mitsubishi-lancer-evolution-x-2015-final-edition', engine: 'Turbocharged 2.0 L inline-four', power: 303, drivetrain: 'AWD', sources: published('mitsubishi/lancer-evolution'), verified: '2026-12-17' }], ['Lancer Evolution III', 'CE9A', 1995, 'GSR', { image: 'catalog/mitsubishi-lancer-evolution-iii-1995-gsr' }],
    ['Lancer Evolution V', 'CP9A', 1998, 'GSR', { image: 'catalog/mitsubishi-lancer-evolution-v-1998-gsr' }], ['Lancer Evolution VIII', 'CT9A', 2005, 'MR', { image: 'catalog/mitsubishi-lancer-evolution-viii-2005-mr' }],
    ['3000GT', 'Z16A', 1994, 'VR-4'], ['Eclipse', '2G', 1997, 'GSX'], ['Galant VR-4', 'E39A', 1991, 'VR-4'], ['Starion', 'A187A', 1988, 'ESI-R'],
  ],
  Mazda: [
    ['RX-7', 'FD3S', 2002, 'Spirit R Type A', { image: 'photos/mazda-rx7-spirit-r-2002.jpg' }],
    ['RX-7', 'FC3S', 1989, 'Turbo II', { image: 'photos/mazda-rx7-fc-turbo-1989.jpg' }],
    ['RX-7', 'FB', 1984, 'GSL-SE', { image: 'photos/mazda-rx7-fb-gsl-se-1984.jpg' }],
    ['RX-8', 'SE3P', 2011, 'R3', { image: 'photos/mazda-rx8-r3-2011.jpg' }],
    ['MX-5 Miata', 'NA', 1990, '1.6', { image: 'photos/mazda-mx5-na-1990.jpg' }],
    ['Mazdaspeed MX-5 Miata', 'NB', 2004, 'Turbo', { image: 'photos/mazdaspeed-mx5-nb-2004.jpg' }],
    ['MX-5 Miata', 'ND', 2019, 'RF Club', { image: 'photos/mazda-mx5-rf-nd-2019.jpg', displacement: '2.0 L', engine: 'Naturally aspirated inline-four', power: 181, torque: 205, drivetrain: 'RWD', sources: published('mazda/mx-5-miata-2019'), verified: '2026-12-17' }],
    ['Mazdaspeed3', 'BK', 2007, 'Sport', { image: 'photos/mazdaspeed3-2007.jpg' }],
    ['Cosmo Sport', 'L10B', 1968, 'Series II', { image: 'photos/mazda-cosmo-sport-1968.jpg' }],
    ['787B', 'Group C', 1991, 'Le Mans', { image: 'photos/mazda-787b-1991.jpg' }],
  ],
  Porsche: [
    ['911 GT3 RS', '992', 2023, '4.0', { image: 'photos/porsche-911-gt3-rs-992.jpg', displacement: '3,996 cc', engine: 'Naturally aspirated flat-six', power: 518, torque: 464, drivetrain: 'RWD', quarter: 10.9, speed: 296, sources: roadTest('porsche/911-gt3-gt3-rs-2023'), verified: '2026-12-17' }],
    ['911 GT2 RS', '991.2', 2018, 'Weissach', { image: 'photos/porsche-911-gt2-rs-991.jpg' }],
    ['911 Turbo S', '992', 2021, 'Coupé', { image: 'photos/porsche-911-turbo-s-992.jpg' }],
    ['911 Carrera RS', 'First generation', 1973, '2.7 Lightweight', { image: 'photos/porsche-911-carrera-rs-1973.jpg' }],
    ['911 Turbo', '930', 1979, '3.3', { image: 'photos/porsche-911-turbo-930.jpg' }],
    ['959', '959', 1987, 'Komfort', { image: 'photos/porsche-959.jpg' }],
    ['Carrera GT', '980', 2005, '5.7 V10', { image: 'photos/porsche-carrera-gt.jpg' }],
    ['918 Spyder', '918', 2015, 'Weissach', { image: 'photos/porsche-918-spyder.jpg' }],
    ['718 Cayman GT4 RS', '982', 2022, '4.0', { image: 'photos/porsche-718-cayman-gt4-rs.jpg' }],
    ['944 Turbo', '951', 1988, 'Turbo S', { image: 'photos/porsche-944-turbo.jpg' }],
  ],
  Lamborghini: [
    ['Revuelto', 'LB744', 2024, 'V12 HPEV', { image: 'photos/lamborghini-revuelto-2024-v12-hpev.jpg', displacement: '6,498.5 cc', engine: 'Naturally aspirated V12 plug-in hybrid', power: 1001, speed: 350, speedLowerBound: true, drivetrain: 'AWD', sources: lambo, verified: '2026-12-17' }],
    ['Miura', 'P400', 1971, 'SV', { image: 'photos/lamborghini-miura-1971-sv.jpg' }],
    ['Countach', 'LP112', 1985, '5000 Quattrovalvole', { image: 'photos/lamborghini-countach-1985-5000-quattrovalvole.jpg' }],
    ['Diablo', '132', 1999, 'GT', { image: 'photos/lamborghini-diablo-1999-gt.jpg' }],
    ['Murciélago', 'L147', 2010, 'LP 670-4 SuperVeloce', { image: 'photos/lamborghini-murcielago-2010-lp-670-4-superveloce.jpg' }],
    ['Gallardo', 'L140', 2007, 'Superleggera', { image: 'photos/lamborghini-gallardo-2007-superleggera.jpg' }],
    ['Gallardo', 'L140', 2010, 'LP 570-4 Superleggera', { image: 'photos/lamborghini-gallardo-2007-superleggera.jpg' }],
    ['Huracán', 'LB724', 2018, 'Performante', { image: 'photos/lamborghini-huracan-2018-performante.jpg' }],
    ['Huracán', 'LB724', 2022, 'STO', { image: 'photos/lamborghini-huracan-2018-performante.jpg' }],
    ['Aventador', 'LB834', 2019, 'SVJ', { image: 'photos/lamborghini-aventador-2019-svj.jpg' }],
  ],
  Ferrari: [
    ['F40', 'Tipo F120', 1987, 'Berlinetta', { image: 'photos/ferrari-f40.jpg', displacement:'2,936 cc', engine:'Twin-turbo V8', power: 471, torque: 577, speed: 324, drivetrain:'RWD', sources: ferrari('f40') }],
    ['288 GTO', 'Tipo F114', 1984, 'GTO', { image: 'photos/ferrari-288-gto.jpg' }],
    ['F50', 'Tipo F130', 1995, '6-speed manual', { image: 'photos/ferrari-f50.jpg' }],
    ['Enzo Ferrari', 'Tipo F140', 2002, 'Berlinetta', { image: 'photos/ferrari-enzo.jpg' }],
    ['LaFerrari', 'F150', 2013, 'Coupé', { image: 'photos/ferrari-laferrari.jpg' }],
    ['458 Speciale', 'F142', 2014, 'Coupé', { image: 'photos/ferrari-458-speciale.jpg' }],
    ['488 Pista', 'F142M', 2019, 'Coupé', { image: 'photos/ferrari-488-pista.jpg' }],
    ['SF90 Stradale', 'F173', 2021, 'Assetto Fiorano', { image: 'photos/ferrari-sf90-stradale.jpg' }],
    ['296 GTB', 'F171', 2022, 'GTB', { image: 'photos/ferrari-296-gtb.jpg', displacement:'2,992 cc', engine:'Twin-turbo V6 plug-in hybrid', power: 819, speed: 330, drivetrain:'RWD', sources: ferrari('296-gtb') }],
    ['250 GTO', '250', 1962, 'Series I', { image: 'photos/ferrari-250-gto.jpg' }],
  ],
  Nissan: [
    ['Skyline GT-R', 'R34', 1999, 'V·spec', {
      image: 'photos/nissan-skyline-gt-r-r34.jpg', displacement: '2,568 cc', engine: 'Twin-turbo inline-six',
      power: 276, torque: 392, drivetrain: 'AWD', quarter: 12.2, speed: 180, price: 20000000,
      sources: [
        {
          name: 'Carfolio 1999 Skyline GT-R V·spec specifications',
          url: 'https://www.carfolio.com/nissan-skyline-gt-r-v%C2%B7spec-721248',
          type: 'Published engine, power, torque, and drivetrain specifications',
        },
        {
          name: 'Nissan Skyline GT-R R34 performance references',
          url: 'https://en.wikipedia.org/wiki/Nissan_Skyline_GT-R',
          type: 'Published R34 quarter-mile test data; 12.2 s is an estimate, as times vary by test and condition',
        },
        {
          name: 'CarImports Kenya — 1999 Skyline GT-R V-Spec',
          url: 'https://www.carimports.co.ke/car-specification/Learn-more-about-NISSAN-SKYLINE-GT-R-V-SPEC-to-buy-in-Nairobi-Kenya/1501419/',
          type: 'Confirms this 1999 model is not eligible for normal Kenyan import; the speed figure is a separate stock-market estimate',
        },
        {
          name: 'Khushi Motors — Nissan GT-R pricing in Kenya (2026)',
          url: 'https://khushimotors.com/blog/nissan-gtr-price-review-and-features',
          type: 'Local market context; KSh 20,000,000 is a rough resale estimate for a clean, already-registered collector car, not a verified V·spec listing or import quote',
        },
      ],
      verified: '2026-12-17',
    }],
    ['Skyline GT-R', 'R32', 1989, 'GT-R', { image: 'photos/nissan-skyline-gt-r-r32.jpg' }],
    ['Skyline GT-R', 'R33', 1997, 'NISMO 400R', { image: 'photos/nissan-skyline-gt-r-r33.jpg' }],
    ['Skyline GT-R', 'R34', 2002, 'V·spec II Nür', { image: 'photos/nissan-skyline-gt-r-r34.jpg' }],
    ['GT-R', 'R35', 2009, 'Premium', { image: 'photos/nissan-gt-r-r35-2009.jpg' }],
    ['GT-R', 'R35', 2020, 'NISMO', { image: 'photos/nissan-gt-r-r35-nismo.jpg', displacement: '3.8 L', engine: 'Twin-turbo V6', power: 600, drivetrain: 'AWD', sources: published('nissan/gt-r-2020'), verified: '2026-12-17' }],
    ['Fairlady Z', 'S30', 1969, 'Z432', { image: 'photos/nissan-fairlady-z-s30.jpg' }],
    ['300ZX', 'Z32', 1990, 'Twin Turbo', { image: 'photos/nissan-300zx-z32.jpg' }],
    ['Silvia', 'S15', 1999, 'Spec-R', { image: 'photos/nissan-silvia-s15.jpg' }],
    ['Z', 'RZ34', 2024, 'NISMO', { image: 'photos/nissan-z-rz34-nismo.jpg' }],
  ],
  Ford: [
    ['Mustang', 'S550', 2020, 'Shelby GT500', { image: 'photos/ford-mustang-shelby-gt500.jpg', displacement: '5,163 cc', engine: 'Supercharged V8', power: 760, torque: 847, drivetrain: 'RWD', quarter: 11.3, speed: 290, sources: roadTest('ford/mustang-shelby-gt500-2020'), verified: '2026-12-17' }],
    ['Mustang', 'S550', 2016, 'Shelby GT350R', { image: 'photos/ford-mustang-shelby-gt350r.jpg' }],
    ['Mustang', 'S650', 2024, 'Dark Horse', { image: 'photos/ford-mustang-dark-horse.jpg' }],
    ['Mustang', 'First generation', 1969, 'Boss 429', { image: 'photos/ford-mustang-boss-429.jpg' }],
    ['Mustang', 'Fox Body', 1993, 'SVT Cobra R', { image: 'photos/ford-mustang-svt-cobra-r.jpg' }],
    ['Mustang', 'SN95', 2003, 'SVT Cobra', { image: 'photos/ford-mustang-svt-cobra.jpg' }],
    ['GT', 'First generation', 2005, '5.4 Supercharged', { image: 'photos/ford-gt-2005.jpg' }],
    ['GT', 'Second generation', 2017, '3.5 EcoBoost', { image: 'photos/ford-gt-2017.jpg' }],
    ['Sierra RS Cosworth', 'Mk I', 1987, 'RS500', { image: 'photos/ford-sierra-rs-cosworth.jpg' }],
    ['Focus RS', 'Mk III', 2016, '2.3 EcoBoost', { image: 'photos/ford-focus-rs-mk3.jpg' }],
  ],
  Dodge: [
    ['Challenger', 'LA', 2023, 'SRT Demon 170', { image: 'photos/dodge-challenger-demon-170.jpg' }],
    ['Challenger', 'LA', 2018, 'SRT Demon', { image: 'photos/dodge-challenger-demon-2018.jpg', displacement: '6.2 L', engine: 'Supercharged Hemi V8', power: 808, drivetrain: 'RWD', sources: published('dodge/challenger-srt-demon-2018', 'Published engine output on pump fuel'), verified: '2026-12-17' }],
    ['Challenger', 'E-body', 1970, 'R/T 426 Hemi', { image: 'photos/dodge-challenger-rt-1970.jpg' }],
    ['Charger', 'Second generation', 1968, 'R/T 426 Hemi', { image: 'photos/dodge-charger-rt-1968.jpg' }],
    ['Charger', 'Second generation', 1969, 'Daytona 426 Hemi', { image: 'photos/dodge-charger-daytona-1969.jpg' }],
    ['Charger', 'LD', 2021, 'SRT Hellcat Redeye Widebody', { image: 'photos/dodge-charger-srt-hellcat.jpg' }],
    ['Viper', 'SR I', 1992, 'RT/10', { image: 'photos/dodge-viper-rt10-1992.jpg' }],
    ['Viper', 'SR II', 1996, 'GTS', { image: 'photos/dodge-viper-gts-1996.jpg' }],
    ['Viper', 'ZB II', 2008, 'SRT-10 ACR', { image: 'photos/dodge-viper-acr-2008.jpg' }],
    ['Viper', 'VX I', 2016, 'ACR', { image: 'photos/dodge-viper-acr-2016.jpg' }],
  ],
  'Chevrolet Corvette': [
    ['Corvette', 'C8', 2023, 'Z06 with Z07 Performance Package', { image: 'photos/chevrolet-corvette-z06-2023.jpg', displacement: '5,463 cc', engine: 'Naturally aspirated flat-plane V8', power: 670, torque: 624, drivetrain: 'RWD', quarter: 10.5, speed: 304, sources: roadTest('chevrolet/corvette-z06-2023'), verified: '2026-12-17' }],
    ['Corvette', 'C8', 2024, 'E-Ray', { image: 'photos/chevrolet-corvette-e-ray-2024.jpg' }],
    ['Corvette', 'C8', 2025, 'ZR1', { image: 'photos/chevrolet-corvette-zr1-2025.jpg' }],
    ['Corvette', 'C7', 2019, 'ZR1', { image: 'photos/chevrolet-corvette-zr1-2019.jpg' }],
    ['Corvette', 'C7', 2015, 'Z06', { image: 'photos/chevrolet-corvette-z06-2015.jpg' }],
    ['Corvette', 'C6', 2009, 'ZR1', { image: 'photos/chevrolet-corvette-zr1-2009.jpg' }],
    ['Corvette', 'C6', 2006, 'Z06', { image: 'photos/chevrolet-corvette-z06-2006.jpg' }],
    ['Corvette', 'C4', 1990, 'ZR-1', { image: 'photos/chevrolet-corvette-zr1-1990.jpg' }],
    ['Corvette Sting Ray', 'C2', 1963, '327 Fuel Injection', { image: 'photos/chevrolet-corvette-sting-ray-1963.jpg' }],
    ['Corvette', 'C3', 1969, 'L88', { image: 'photos/chevrolet-corvette-l88-1969.jpg' }],
  ],
}

type Drive = NonNullable<Vehicle['drivetrain']>
type EstimateRow = [Brand, string, number, string, string, string, number, number, Drive, number, number, number]
const specEstimates: EstimateRow[] = [
  // Toyota
  ['Toyota', 'GR Supra', 2020, '3.0 Premium', '2,998 cc', 'Turbocharged inline-six', 335, 495, 'RWD', 12.3, 257, 8000000],
  ['Toyota', 'Supra', 1993, 'Turbo', '2,997 cc', 'Twin-turbo inline-six', 280, 431, 'RWD', 13.1, 250, 12000000],
  ['Toyota', '2000GT', 1967, '2.0', '1,988 cc', 'Naturally aspirated inline-six', 150, 175, 'RWD', 16.1, 220, 250000000],
  ['Toyota', 'Celica GT-Four', 1994, 'WRC Edition', '1,998 cc', 'Turbocharged inline-four', 252, 304, 'AWD', 14.2, 245, 9000000],
  ['Toyota', 'Sprinter Trueno', 1985, 'GT Apex', '1,587 cc', 'Naturally aspirated inline-four', 128, 149, 'RWD', 16.3, 190, 3500000],
  ['Toyota', 'MR2', 1991, 'Turbo', '1,998 cc', 'Turbocharged inline-four', 200, 271, 'RWD', 14.4, 230, 4500000],
  ['Toyota', 'GR Yaris', 2021, 'Circuit Pack', '1,618 cc', 'Turbocharged inline-three', 257, 360, 'AWD', 13.1, 230, 8000000],
  ['Toyota', 'GR Corolla', 2023, 'Morizo Edition', '1,618 cc', 'Turbocharged inline-three', 300, 400, 'AWD', 12.5, 230, 12000000],
  ['Toyota', 'GR86', 2022, 'Premium', '2,387 cc', 'Naturally aspirated flat-four', 228, 250, 'RWD', 14.5, 226, 6500000],
  ['Toyota', 'Celica Supra', 1985, 'Performance Type', '2,759 cc', 'Naturally aspirated inline-six', 161, 230, 'RWD', 15.9, 200, 3000000],
  // Mitsubishi
  ['Mitsubishi', 'Lancer Evolution VI', 2000, 'Tommi Mäkinen Edition', '1,997 cc', 'Turbocharged inline-four', 276, 373, 'AWD', 13.4, 240, 7500000],
  ['Mitsubishi', 'Lancer Evolution IX', 2006, 'MR', '1,997 cc', 'Turbocharged inline-four', 286, 400, 'AWD', 13.0, 250, 9000000],
  ['Mitsubishi', 'Lancer Evolution X', 2015, 'Final Edition', '1,998 cc', 'Turbocharged inline-four', 303, 414, 'AWD', 13.3, 240, 6500000],
  ['Mitsubishi', 'Lancer Evolution III', 1995, 'GSR', '1,997 cc', 'Turbocharged inline-four', 270, 309, 'AWD', 13.9, 240, 4000000],
  ['Mitsubishi', 'Lancer Evolution V', 1998, 'GSR', '1,997 cc', 'Turbocharged inline-four', 276, 373, 'AWD', 13.5, 240, 5000000],
  ['Mitsubishi', 'Lancer Evolution VIII', 2005, 'MR', '1,997 cc', 'Turbocharged inline-four', 276, 400, 'AWD', 13.5, 245, 6000000],
  ['Mitsubishi', '3000GT', 1994, 'VR-4', '2,972 cc', 'Twin-turbo V6', 320, 427, 'AWD', 13.5, 250, 3500000],
  ['Mitsubishi', 'Eclipse', 1997, 'GSX', '1,997 cc', 'Turbocharged inline-four', 210, 290, 'AWD', 14.4, 225, 3000000],
  ['Mitsubishi', 'Galant VR-4', 1991, 'VR-4', '1,997 cc', 'Turbocharged V6', 237, 309, 'AWD', 14.2, 220, 2500000],
  ['Mitsubishi', 'Starion', 1988, 'ESI-R', '2,555 cc', 'Turbocharged inline-four', 188, 294, 'RWD', 15.4, 225, 2000000],
  // Mazda
  ['Mazda', 'RX-7', 2002, 'Spirit R Type A', '1,308 cc', 'Twin-turbo rotary', 276, 314, 'RWD', 13.1, 250, 12000000],
  ['Mazda', 'RX-7', 1989, 'Turbo II', '1,308 cc', 'Turbocharged rotary', 185, 245, 'RWD', 15.1, 225, 3500000],
  ['Mazda', 'RX-7', 1984, 'GSL-SE', '1,146 cc', 'Naturally aspirated rotary', 135, 183, 'RWD', 16.4, 190, 2000000],
  ['Mazda', 'RX-8', 2011, 'R3', '1,308 cc', 'Naturally aspirated rotary', 232, 211, 'RWD', 14.5, 235, 2500000],
  ['Mazda', 'MX-5 Miata', 1990, '1.6', '1,597 cc', 'Naturally aspirated inline-four', 116, 135, 'RWD', 17.5, 190, 2000000],
  ['Mazda', 'Mazdaspeed MX-5 Miata', 2004, 'Turbo', '1,839 cc', 'Turbocharged inline-four', 178, 225, 'RWD', 15.2, 204, 3000000],
  ['Mazda', 'MX-5 Miata', 2019, 'RF Club', '1,998 cc', 'Naturally aspirated inline-four', 181, 205, 'RWD', 15.0, 214, 3800000],
  ['Mazda', 'Mazdaspeed3', 2007, 'Sport', '2,261 cc', 'Turbocharged inline-four', 263, 380, 'FWD', 13.9, 250, 2200000],
  ['Mazda', 'Cosmo Sport', 1968, 'Series II', '982 cc', 'Twin-rotor rotary', 128, 172, 'RWD', 16.4, 190, 40000000],
  ['Mazda', '787B', 1991, 'Le Mans', '2,616 cc', 'Four-rotor racing rotary', 700, 608, 'RWD', 9.0, 340, 1500000000],
  // Porsche
  ['Porsche', '911 GT3 RS', 2023, '4.0', '3,996 cc', 'Naturally aspirated flat-six', 518, 464, 'RWD', 10.9, 296, 45000000],
  ['Porsche', '911 GT2 RS', 2018, 'Weissach', '3,800 cc', 'Twin-turbo flat-six', 700, 750, 'RWD', 10.5, 340, 35000000],
  ['Porsche', '911 Turbo S', 2021, 'Coupé', '3,745 cc', 'Twin-turbo flat-six', 640, 800, 'AWD', 10.1, 330, 25000000],
  ['Porsche', '911 Carrera RS', 1973, '2.7 Lightweight', '2,687 cc', 'Naturally aspirated flat-six', 210, 255, 'RWD', 14.5, 240, 120000000],
  ['Porsche', '911 Turbo', 1979, '3.3', '3,299 cc', 'Turbocharged flat-six', 265, 343, 'RWD', 13.7, 250, 35000000],
  ['Porsche', '959', 1987, 'Komfort', '2,849 cc', 'Twin-turbo flat-six', 444, 500, 'AWD', 11.4, 317, 450000000],
  ['Porsche', 'Carrera GT', 2005, '5.7 V10', '5,733 cc', 'Naturally aspirated V10', 605, 590, 'RWD', 11.2, 330, 140000000],
  ['Porsche', '918 Spyder', 2015, 'Weissach', '4,593 cc', 'Naturally aspirated V8 plug-in hybrid', 887, 1280, 'AWD', 9.8, 345, 200000000],
  ['Porsche', '718 Cayman GT4 RS', 2022, '4.0', '3,996 cc', 'Naturally aspirated flat-six', 493, 450, 'RWD', 11.3, 315, 20000000],
  ['Porsche', '944 Turbo', 1988, 'Turbo S', '2,479 cc', 'Turbocharged inline-four', 250, 350, 'RWD', 14.1, 260, 4000000],
  // Lamborghini
  ['Lamborghini', 'Revuelto', 2024, 'V12 HPEV', '6,498 cc', 'Naturally aspirated V12 plug-in hybrid', 1001, 725, 'AWD', 9.8, 350, 100000000],
  ['Lamborghini', 'Miura', 1971, 'SV', '3,929 cc', 'Naturally aspirated V12', 385, 400, 'RWD', 13.0, 290, 350000000],
  ['Lamborghini', 'Countach', 1985, '5000 Quattrovalvole', '5,167 cc', 'Naturally aspirated V12', 455, 500, 'RWD', 12.7, 295, 100000000],
  ['Lamborghini', 'Diablo', 1999, 'GT', '5,992 cc', 'Naturally aspirated V12', 575, 630, 'RWD', 11.7, 338, 120000000],
  ['Lamborghini', 'Murciélago', 2010, 'LP 670-4 SuperVeloce', '6,496 cc', 'Naturally aspirated V12', 661, 660, 'AWD', 10.9, 342, 100000000],
  ['Lamborghini', 'Gallardo', 2007, 'Superleggera', '4,961 cc', 'Naturally aspirated V10', 530, 510, 'AWD', 11.9, 315, 45000000],
  ['Lamborghini', 'Gallardo', 2010, 'LP 570-4 Superleggera', '5,204 cc', 'Naturally aspirated V10', 562, 540, 'AWD', 11.2, 325, 50000000],
  ['Lamborghini', 'Huracán', 2018, 'Performante', '5,204 cc', 'Naturally aspirated V10', 631, 600, 'AWD', 10.4, 325, 45000000],
  ['Lamborghini', 'Huracán', 2022, 'STO', '5,204 cc', 'Naturally aspirated V10', 631, 565, 'RWD', 10.4, 310, 50000000],
  ['Lamborghini', 'Aventador', 2019, 'SVJ', '6,498 cc', 'Naturally aspirated V12', 759, 720, 'AWD', 10.3, 350, 80000000],
  // Ferrari
  ['Ferrari', 'F40', 1987, 'Berlinetta', '2,936 cc', 'Twin-turbo V8', 471, 577, 'RWD', 11.4, 324, 300000000],
  ['Ferrari', '288 GTO', 1984, 'GTO', '2,855 cc', 'Twin-turbo V8', 400, 496, 'RWD', 11.9, 305, 350000000],
  ['Ferrari', 'F50', 1995, '6-speed manual', '4,698 cc', 'Naturally aspirated V12', 513, 471, 'RWD', 11.7, 325, 350000000],
  ['Ferrari', 'Enzo Ferrari', 2002, 'Berlinetta', '5,998 cc', 'Naturally aspirated V12', 651, 657, 'RWD', 11.0, 355, 450000000],
  ['Ferrari', 'LaFerrari', 2013, 'Coupé', '6,262 cc', 'Naturally aspirated V12 hybrid', 950, 900, 'RWD', 9.8, 350, 900000000],
  ['Ferrari', '458 Speciale', 2014, 'Coupé', '4,497 cc', 'Naturally aspirated V8', 597, 540, 'RWD', 10.6, 325, 55000000],
  ['Ferrari', '488 Pista', 2019, 'Coupé', '3,902 cc', 'Twin-turbo V8', 710, 770, 'RWD', 10.5, 340, 65000000],
  ['Ferrari', 'SF90 Stradale', 2021, 'Assetto Fiorano', '3,990 cc', 'Twin-turbo V8 plug-in hybrid', 986, 800, 'AWD', 9.5, 340, 60000000],
  ['Ferrari', '296 GTB', 2022, 'GTB', '2,992 cc', 'Twin-turbo V6 plug-in hybrid', 819, 740, 'RWD', 10.6, 330, 48000000],
  ['Ferrari', '250 GTO', 1962, 'Series I', '2,953 cc', 'Naturally aspirated V12', 296, 294, 'RWD', 13.1, 280, 5000000000],
  // Nissan
  ['Nissan', 'Skyline GT-R', 1999, 'V·spec', '2,568 cc', 'Twin-turbo inline-six', 276, 392, 'AWD', 12.2, 180, 20000000],
  ['Nissan', 'Skyline GT-R', 1989, 'GT-R', '2,568 cc', 'Twin-turbo inline-six', 276, 353, 'AWD', 13.1, 180, 7000000],
  ['Nissan', 'Skyline GT-R', 1997, 'NISMO 400R', '2,771 cc', 'Twin-turbo inline-six', 400, 469, 'AWD', 12.2, 300, 35000000],
  ['Nissan', 'Skyline GT-R', 2002, 'V·spec II Nür', '2,568 cc', 'Twin-turbo inline-six', 276, 392, 'AWD', 12.0, 180, 45000000],
  ['Nissan', 'GT-R', 2009, 'Premium', '3,799 cc', 'Twin-turbo V6', 480, 588, 'AWD', 11.6, 310, 12000000],
  ['Nissan', 'GT-R', 2020, 'NISMO', '3,799 cc', 'Twin-turbo V6', 600, 652, 'AWD', 10.8, 315, 35000000],
  ['Nissan', 'Fairlady Z', 1969, 'Z432', '1,989 cc', 'Naturally aspirated inline-six', 160, 177, 'RWD', 15.5, 210, 30000000],
  ['Nissan', '300ZX', 1990, 'Twin Turbo', '2,960 cc', 'Twin-turbo V6', 300, 384, 'RWD', 13.5, 250, 3500000],
  ['Nissan', 'Silvia', 1999, 'Spec-R', '1,998 cc', 'Turbocharged inline-four', 247, 275, 'RWD', 13.8, 240, 5000000],
  ['Nissan', 'Z', 2024, 'NISMO', '2,997 cc', 'Twin-turbo V6', 420, 520, 'RWD', 12.5, 250, 12000000],
  // Ford
  ['Ford', 'Mustang', 2020, 'Shelby GT500', '5,163 cc', 'Supercharged V8', 760, 847, 'RWD', 11.3, 290, 12000000],
  ['Ford', 'Mustang', 2016, 'Shelby GT350R', '5,163 cc', 'Naturally aspirated V8', 526, 582, 'RWD', 12.1, 290, 8500000],
  ['Ford', 'Mustang', 2024, 'Dark Horse', '5,038 cc', 'Naturally aspirated V8', 500, 567, 'RWD', 12.2, 267, 10000000],
  ['Ford', 'Mustang', 1969, 'Boss 429', '7,030 cc', 'Naturally aspirated V8', 375, 610, 'RWD', 13.6, 210, 120000000],
  ['Ford', 'Mustang', 1993, 'SVT Cobra R', '4,948 cc', 'Naturally aspirated V8', 235, 373, 'RWD', 13.8, 225, 10000000],
  ['Ford', 'Mustang', 2003, 'SVT Cobra', '4,601 cc', 'Supercharged V8', 390, 529, 'RWD', 12.4, 267, 4000000],
  ['Ford', 'GT', 2005, '5.4 Supercharged', '5,409 cc', 'Supercharged V8', 550, 678, 'RWD', 11.7, 330, 60000000],
  ['Ford', 'GT', 2017, '3.5 EcoBoost', '3,497 cc', 'Twin-turbo V6', 647, 746, 'RWD', 10.8, 347, 300000000],
  ['Ford', 'Sierra RS Cosworth', 1987, 'RS500', '1,993 cc', 'Turbocharged inline-four', 224, 277, 'RWD', 13.5, 240, 25000000],
  ['Ford', 'Focus RS', 2016, '2.3 EcoBoost', '2,261 cc', 'Turbocharged inline-four', 350, 470, 'AWD', 13.3, 266, 5000000],
  // Dodge
  ['Dodge', 'Challenger', 2023, 'SRT Demon 170', '6,166 cc', 'Supercharged Hemi V8', 1025, 1281, 'RWD', 8.9, 326, 20000000],
  ['Dodge', 'Challenger', 2018, 'SRT Demon', '6,166 cc', 'Supercharged Hemi V8', 808, 972, 'RWD', 9.7, 270, 14000000],
  ['Dodge', 'Challenger', 1970, 'R/T 426 Hemi', '6,981 cc', 'Naturally aspirated Hemi V8', 425, 664, 'RWD', 13.5, 200, 45000000],
  ['Dodge', 'Charger', 1968, 'R/T 426 Hemi', '6,981 cc', 'Naturally aspirated Hemi V8', 425, 664, 'RWD', 13.8, 210, 55000000],
  ['Dodge', 'Charger', 1969, 'Daytona 426 Hemi', '6,981 cc', 'Naturally aspirated Hemi V8', 425, 664, 'RWD', 13.5, 225, 150000000],
  ['Dodge', 'Charger', 2021, 'SRT Hellcat Redeye Widebody', '6,166 cc', 'Supercharged Hemi V8', 797, 959, 'RWD', 10.6, 326, 12000000],
  ['Dodge', 'Viper', 1992, 'RT/10', '7,990 cc', 'Naturally aspirated V10', 400, 630, 'RWD', 12.6, 266, 8000000],
  ['Dodge', 'Viper', 1996, 'GTS', '7,990 cc', 'Naturally aspirated V10', 450, 664, 'RWD', 12.2, 298, 8000000],
  ['Dodge', 'Viper', 2008, 'SRT-10 ACR', '8,382 cc', 'Naturally aspirated V10', 600, 760, 'RWD', 11.4, 325, 10000000],
  ['Dodge', 'Viper', 2016, 'ACR', '8,382 cc', 'Naturally aspirated V10', 645, 813, 'RWD', 10.5, 285, 15000000],
  // Chevrolet Corvette
  ['Chevrolet Corvette', 'Corvette', 2023, 'Z06 with Z07 Performance Package', '5,463 cc', 'Naturally aspirated flat-plane V8', 670, 624, 'RWD', 10.5, 304, 18000000],
  ['Chevrolet Corvette', 'Corvette', 2024, 'E-Ray', '6,162 cc', 'Naturally aspirated V8 hybrid', 655, 637, 'AWD', 10.5, 296, 20000000],
  ['Chevrolet Corvette', 'Corvette', 2025, 'ZR1', '5,478 cc', 'Twin-turbo V8', 1064, 1123, 'RWD', 9.6, 375, 30000000],
  ['Chevrolet Corvette', 'Corvette', 2019, 'ZR1', '6,162 cc', 'Supercharged V8', 755, 969, 'RWD', 10.6, 341, 16000000],
  ['Chevrolet Corvette', 'Corvette', 2015, 'Z06', '6,162 cc', 'Supercharged V8', 650, 881, 'RWD', 10.9, 315, 9000000],
  ['Chevrolet Corvette', 'Corvette', 2009, 'ZR1', '6,162 cc', 'Supercharged V8', 638, 819, 'RWD', 11.3, 330, 12000000],
  ['Chevrolet Corvette', 'Corvette', 2006, 'Z06', '7,011 cc', 'Naturally aspirated V8', 505, 637, 'RWD', 11.7, 319, 7000000],
  ['Chevrolet Corvette', 'Corvette', 1990, 'ZR-1', '5,727 cc', 'Naturally aspirated V8', 375, 502, 'RWD', 13.1, 290, 4000000],
  ['Chevrolet Corvette', 'Corvette Sting Ray', 1963, '327 Fuel Injection', '5,354 cc', 'Naturally aspirated V8', 360, 352, 'RWD', 14.0, 225, 30000000],
  ['Chevrolet Corvette', 'Corvette', 1969, 'L88', '7,011 cc', 'Naturally aspirated V8', 430, 575, 'RWD', 11.9, 280, 100000000],
]

const specKey = (manufacturer: Brand, model: string, year: number, variant: string) =>
  `${manufacturer}|${model}|${year}|${variant}`
const estimatedSpecs = new Map(specEstimates.map(
  ([manufacturer, model, year, variant, displacement, engine, power, torque, drivetrain, quarter, speed, price]) => [
    specKey(manufacturer, model, year, variant),
    { displacement, engine, power, torque, drivetrain, quarter, speed, price },
  ] as const,
))
const priceRangeFor = (price: number): [number, number] => {
  const step = price >= 100000000 ? 10000000 : price >= 10000000 ? 1000000 : 100000
  return [Math.floor(price * 0.8 / step) * step, Math.ceil(price * 1.2 / step) * step]
}
const estimateSources = (manufacturer: Brand, model: string, year: number, variant: string): Source[] => {
  const query = encodeURIComponent(`${year} ${manufacturer} ${model} ${variant}`)
  return [
    {
      name: `${year} ${manufacturer} ${model} specification search`,
      url: `https://www.carfolio.com/search/results/?terms=${query}`,
      type: 'Search for model-family specifications; values can vary by market and trim, and unconfirmed figures in this catalog are estimates.',
    },
    {
      name: 'Kenya used-car market context',
      url: 'https://jiji.co.ke/cars',
      type: 'The displayed KSh range is an indicative resale estimate for an already-registered example, not a verified matching listing or import quote; condition, rarity, and registration can change value substantially.',
    },
  ]
}

export const vehicles: Vehicle[] = brands.flatMap(([manufacturer]) =>
  catalog[manufacturer].map(([model, generation, year, variant, details]) => {
    const key = specKey(manufacturer, model, year, variant)
    const estimate = estimatedSpecs.get(key)
    if (!estimate) throw new Error(`Missing spec estimate for ${key}`)
    const specs = { ...estimate, ...details }
    if (!specs.displacement || !specs.engine || specs.power == null || specs.torque == null ||
      !specs.drivetrain || specs.quarter == null || specs.speed == null || specs.price == null) {
      throw new Error(`Incomplete vehicle data for ${key}`)
    }

    const id = `${manufacturer}-${model}-${year}-${variant}`.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
    const imagePath = details?.image
      ? `${details.image}${/\.(?:webp|jpe?g|png)$/i.test(details.image) ? '' : '.webp'}`
      : `photos/${id}.jpg`

    return {
      id,
      manufacturer, model, generation, year, variant,
      ...specs,
      sources: [...new Map([
        ...estimateSources(manufacturer, model, year, variant),
        ...(details?.sources ?? []),
      ].map(source => [source.url, source])).values()],
      verified: details?.verified ?? null,
      priceRange: details?.priceRange ?? priceRangeFor(specs.price),
      image: `${import.meta.env.BASE_URL}automotive/${imagePath}`,
    }
  })
)
