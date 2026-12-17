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
  sources: Source[]; verified: string | null; speedLowerBound?: boolean;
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
    ['Supra', 'A80', 1993, 'Turbo'], ['2000GT', 'MF10', 1967, '2.0'], ['Celica GT-Four', 'ST205', 1994, 'WRC Edition'],
    ['Sprinter Trueno', 'AE86', 1985, 'GT Apex'], ['MR2', 'SW20', 1991, 'Turbo'], ['GR Yaris', 'XP210', 2021, 'Circuit Pack'],
    ['GR Corolla', 'E210', 2023, 'Morizo Edition'], ['GR86', 'ZN8', 2022, 'Premium'], ['Celica Supra', 'A60', 1985, 'Performance Type'],
  ],
  Mitsubishi: [
    ['Lancer Evolution VI', 'CP9A', 2000, 'Tommi Mäkinen Edition'], ['Lancer Evolution IX', 'CT9A', 2006, 'MR'],
    ['Lancer Evolution X', 'CZ4A', 2015, 'Final Edition', { engine: 'Turbocharged 2.0 L inline-four', power: 303, drivetrain: 'AWD', sources: published('mitsubishi/lancer-evolution'), verified: '2026-12-17' }], ['Lancer Evolution III', 'CE9A', 1995, 'GSR'],
    ['Lancer Evolution V', 'CP9A', 1998, 'GSR'], ['Lancer Evolution VIII', 'CT9A', 2005, 'MR'],
    ['3000GT', 'Z16A', 1994, 'VR-4'], ['Eclipse', '2G', 1997, 'GSX'], ['Galant VR-4', 'E39A', 1991, 'VR-4'], ['Starion', 'A187A', 1988, 'ESI-R'],
  ],
  Mazda: [
    ['RX-7', 'FD3S', 2002, 'Spirit R Type A'], ['RX-7', 'FC3S', 1989, 'Turbo II'], ['RX-7', 'FB', 1984, 'GSL-SE'],
    ['RX-8', 'SE3P', 2011, 'R3'], ['MX-5 Miata', 'NA', 1990, '1.6'], ['Mazdaspeed MX-5 Miata', 'NB', 2004, 'Turbo'],
    ['MX-5 Miata', 'ND', 2019, 'RF Club', { displacement: '2.0 L', engine: 'Naturally aspirated inline-four', power: 181, torque: 205, drivetrain: 'RWD', sources: published('mazda/mx-5-miata-2019'), verified: '2026-12-17' }], ['Mazdaspeed3', 'BK', 2007, 'Sport'], ['Cosmo Sport', 'L10B', 1968, 'Series II'], ['787B', 'Group C', 1991, 'Le Mans'],
  ],
  Porsche: [
    ['911 GT3 RS', '992', 2023, '4.0', { displacement: '3,996 cc', engine: 'Naturally aspirated flat-six', power: 518, torque: 464, drivetrain: 'RWD', quarter: 10.9, speed: 296, sources: roadTest('porsche/911-gt3-gt3-rs-2023'), verified: '2026-12-17' }], ['911 GT2 RS', '991.2', 2018, 'Weissach'], ['911 Turbo S', '992', 2021, 'Coupé'],
    ['911 Carrera RS', 'First generation', 1973, '2.7 Lightweight'], ['911 Turbo', '930', 1979, '3.3'],
    ['959', '959', 1987, 'Komfort'], ['Carrera GT', '980', 2005, '5.7 V10'], ['918 Spyder', '918', 2015, 'Weissach'],
    ['718 Cayman GT4 RS', '982', 2022, '4.0'], ['944 Turbo', '951', 1988, 'Turbo S'],
  ],
  Lamborghini: [
    ['Revuelto', 'LB744', 2024, 'V12 HPEV', { displacement: '6,498.5 cc', engine: 'Naturally aspirated V12 plug-in hybrid', power: 1001, speed: 350, speedLowerBound: true, drivetrain: 'AWD', sources: lambo, verified: '2026-12-17' }],
    ['Miura', 'P400', 1971, 'SV'], ['Countach', 'LP112', 1985, '5000 Quattrovalvole'], ['Diablo', '132', 1999, 'GT'],
    ['Murciélago', 'L147', 2010, 'LP 670-4 SuperVeloce'], ['Gallardo', 'L140', 2007, 'Superleggera'],
    ['Gallardo', 'L140', 2010, 'LP 570-4 Superleggera'], ['Huracán', 'LB724', 2018, 'Performante'], ['Huracán', 'LB724', 2022, 'STO'], ['Aventador', 'LB834', 2019, 'SVJ'],
  ],
  Ferrari: [
    ['F40', 'Tipo F120', 1987, 'Berlinetta', { displacement:'2,936 cc', engine:'Twin-turbo V8', power: 471, torque: 577, speed: 324, drivetrain:'RWD', sources: ferrari('f40') }],
    ['288 GTO', 'Tipo F114', 1984, 'GTO'], ['F50', 'Tipo F130', 1995, '6-speed manual'], ['Enzo Ferrari', 'Tipo F140', 2002, 'Berlinetta'],
    ['LaFerrari', 'F150', 2013, 'Coupé'], ['458 Speciale', 'F142', 2014, 'Coupé'], ['488 Pista', 'F142M', 2019, 'Coupé'],
    ['SF90 Stradale', 'F173', 2021, 'Assetto Fiorano'],
    ['296 GTB', 'F171', 2022, 'GTB', { displacement:'2,992 cc', engine:'Twin-turbo V6 plug-in hybrid', power: 819, speed: 330, drivetrain:'RWD', sources: ferrari('296-gtb') }],
    ['250 GTO', '250', 1962, 'Series I'],
  ],
  Nissan: [
    ['Skyline GT-R', 'R34', 1999, 'V·spec', {
      image: 'skyline', displacement: '2,568 cc', engine: 'Twin-turbo inline-six',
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
    ['Skyline GT-R', 'R32', 1989, 'GT-R'], ['Skyline GT-R', 'R33', 1997, 'NISMO 400R'],
    ['Skyline GT-R', 'R34', 2002, 'V·spec II Nür'], ['GT-R', 'R35', 2009, 'Premium'], ['GT-R', 'R35', 2020, 'NISMO', { displacement: '3.8 L', engine: 'Twin-turbo V6', power: 600, drivetrain: 'AWD', sources: published('nissan/gt-r-2020'), verified: '2026-12-17' }],
    ['Fairlady Z', 'S30', 1969, 'Z432'], ['300ZX', 'Z32', 1990, 'Twin Turbo'], ['Silvia', 'S15', 1999, 'Spec-R'], ['Z', 'RZ34', 2024, 'NISMO'],
  ],
  Ford: [
    ['Mustang', 'S550', 2020, 'Shelby GT500', { displacement: '5,163 cc', engine: 'Supercharged V8', power: 760, torque: 847, drivetrain: 'RWD', quarter: 11.3, speed: 290, sources: roadTest('ford/mustang-shelby-gt500-2020'), verified: '2026-12-17' }], ['Mustang', 'S550', 2016, 'Shelby GT350R'], ['Mustang', 'S650', 2024, 'Dark Horse'],
    ['Mustang', 'First generation', 1969, 'Boss 429'], ['Mustang', 'Fox Body', 1993, 'SVT Cobra R'], ['Mustang', 'SN95', 2003, 'SVT Cobra'],
    ['GT', 'First generation', 2005, '5.4 Supercharged'], ['GT', 'Second generation', 2017, '3.5 EcoBoost'],
    ['Sierra RS Cosworth', 'Mk I', 1987, 'RS500'], ['Focus RS', 'Mk III', 2016, '2.3 EcoBoost'],
  ],
  Dodge: [
    ['Challenger', 'LA', 2023, 'SRT Demon 170'], ['Challenger', 'LA', 2018, 'SRT Demon', { displacement: '6.2 L', engine: 'Supercharged Hemi V8', power: 808, drivetrain: 'RWD', sources: published('dodge/challenger-srt-demon-2018', 'Published engine output on pump fuel'), verified: '2026-12-17' }], ['Challenger', 'E-body', 1970, 'R/T 426 Hemi'],
    ['Charger', 'Second generation', 1968, 'R/T 426 Hemi'], ['Charger', 'Second generation', 1969, 'Daytona 426 Hemi'],
    ['Charger', 'LD', 2021, 'SRT Hellcat Redeye Widebody'], ['Viper', 'SR I', 1992, 'RT/10'], ['Viper', 'SR II', 1996, 'GTS'],
    ['Viper', 'ZB II', 2008, 'SRT-10 ACR'], ['Viper', 'VX I', 2016, 'ACR'],
  ],
  'Chevrolet Corvette': [
    ['Corvette', 'C8', 2023, 'Z06 with Z07 Performance Package', { displacement: '5,463 cc', engine: 'Naturally aspirated flat-plane V8', power: 670, torque: 624, drivetrain: 'RWD', quarter: 10.5, speed: 304, sources: roadTest('chevrolet/corvette-z06-2023'), verified: '2026-12-17' }], ['Corvette', 'C8', 2024, 'E-Ray'], ['Corvette', 'C8', 2025, 'ZR1'],
    ['Corvette', 'C7', 2019, 'ZR1'], ['Corvette', 'C7', 2015, 'Z06'], ['Corvette', 'C6', 2009, 'ZR1'],
    ['Corvette', 'C6', 2006, 'Z06'], ['Corvette', 'C4', 1990, 'ZR-1'], ['Corvette Sting Ray', 'C2', 1963, '327 Fuel Injection'], ['Corvette', 'C3', 1969, 'L88'],
  ],
}

export const vehicles: Vehicle[] = brands.flatMap(([manufacturer]) =>
  catalog[manufacturer].map(([model, generation, year, variant, details]) => ({
    id: `${manufacturer}-${model}-${year}-${variant}`.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''),
    manufacturer, model, generation, year, variant,
    displacement: null, engine: null, power: null, torque: null, drivetrain: null, quarter: null, speed: null, price: null,
    sources: [], verified: null, ...details, image: details?.image ? `${import.meta.env.BASE_URL}automotive/${details.image}.webp` : null,
  }))
)
