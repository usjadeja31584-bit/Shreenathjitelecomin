export const STORE_INFO = {
  brandGu: 'શ્રીનાથજી ટેલિકોમ',
  brandEn: 'Shreenathji Telecom',
  navBrand: 'શ્રીનાથજી ટેલિકોમ • ગોંડલ',
  cornerIdentity: 'vivo | Shreenathji Telecom | vivo',
  address: 'Vikramsinhji Complex, Mahadev Bari, Gondal, Gujarat - 360311',
  addressGu: 'વિક્રમસિંહજી કોમ્પ્લેક્સ, મહાદેવ બારી, ગોંડલ, ગુજરાત - 360311',
  phoneDisplay: '+91 99138 98500',
  phoneHref: 'tel:+919913898500',
  whatsappNumber: '919913898500',
  whatsappBase: 'https://wa.me/919913898500',
  rating: '5.0',
  reviewCount: '160+',
  hoursWeekday: 'સોમવાર – શનિવાર: સવારે 9:00 થી રાત્રે 9:00',
  hoursWeekdayEn: 'Mon – Sat: 9:00 AM – 9:00 PM',
  hoursSunday: 'રવિવાર: સવારે 9:00 થી બપોરે 3:00',
  hoursSundayEn: 'Sunday: 9:00 AM – 3:00 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Vikramsinhji+Complex+Mahadev+Bari+Gondal+Gujarat+360311',
  showroomImage: '/assets/aistudio/1795856074656_20f9b87d.png',
};

export function buildWhatsAppUrl(message: string): string {
  return `${STORE_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export type ProductCategory = 'all' | 'smartphones' | 'wearables' | 'chargers';

export type VisualVariant =
  | 'iphone16'
  | 'galaxyS'
  | 'vivoV'
  | 'oneplusOppo'
  | 'smartwatch'
  | 'earbuds'
  | 'charger';

export interface StockProduct {
  id: string;
  category: Exclude<ProductCategory, 'all'>;
  brand: string;
  name: string;
  nameGu: string;
  statusLabel: string;
  priceDisplay: string;
  emiNote: string;
  highlights: string[];
  visual: VisualVariant;
  accentFrom: string;
  accentTo: string;
  whatsappQuery: string;
}

export const STOCK_PRODUCTS: StockProduct[] = [
  {
    id: 'iphone-16-series',
    category: 'smartphones',
    brand: 'Apple',
    name: 'iPhone 16 / 16 Pro Series',
    nameGu: 'આઈફોન 16 સિરીઝ (128GB / 256GB)',
    statusLabel: 'સ્ટોક હાજર · લાઈવ ડેમો',
    priceDisplay: '₹79,900 થી શરૂ',
    emiNote: '0% EMI · ₹3,330/માસથી',
    highlights: ['A18 / A18 Pro ચિપ', 'Camera Control બટન', 'ઓફિશિયલ GST બિલ'],
    visual: 'iphone16',
    accentFrom: '#F59E0B',
    accentTo: '#38BDF8',
    whatsappQuery:
      'નમસ્તે શ્રીનાથજી ટેલિકોમ, મને iPhone 16 Series ની કિંમત અને 0% EMI ઓફર વિશે માહિતી આપશો.',
  },
  {
    id: 'samsung-galaxy-sa',
    category: 'smartphones',
    brand: 'Samsung',
    name: 'Galaxy S25 / A55 5G Series',
    nameGu: 'સેમસંગ ગેલેક્સી S અને A સિરીઝ',
    statusLabel: 'સ્ટોક હાજર · લાઈવ ડેમો',
    priceDisplay: '₹38,999 થી શરૂ',
    emiNote: '0% ડાઉનપેમેન્ટ EMI',
    highlights: ['Galaxy AI ફીચર્સ', 'AMOLED 120Hz ડિસ્પ્લે', 'IP67/IP68 વોટર રેઝિસ્ટન્ટ'],
    visual: 'galaxyS',
    accentFrom: '#06B6D4',
    accentTo: '#3B82F6',
    whatsappQuery:
      'નમસ્તે શ્રીનાથજી ટેલિકોમ, મને Samsung Galaxy S / A Series ના લાઈવ સ્ટોક અને એક્સચેન્જ ઓફર જણાવશો.',
  },
  {
    id: 'vivo-v-series',
    category: 'smartphones',
    brand: 'vivo Exclusive Corner',
    name: 'vivo V40 / V50 Pro 5G',
    nameGu: 'વિવો V-સિરીઝ (ZEISS પોટ્રેટ)',
    statusLabel: 'લાઈવ ડેમો · ખાસ ઓફર',
    priceDisplay: '₹34,999 થી શરૂ',
    emiNote: 'Bajaj & IDFC 0% EMI',
    highlights: ['ZEISS Aura Light કેમેરા', '5500mAh અલ્ટ્રા-સ્લિમ બેટરી', '80W FlashCharge'],
    visual: 'vivoV',
    accentFrom: '#3B82F6',
    accentTo: '#06B6D4',
    whatsappQuery:
      'નમસ્તે શ્રીનાથજી ટેલિકોમ, મારે vivo V-Series સ્માર્ટફોનનો લાઈવ ડેમો અને બેસ્ટ પ્રાઈસ જાણવી છે.',
  },
  {
    id: 'oneplus-oppo-5g',
    category: 'smartphones',
    brand: 'OnePlus · OPPO',
    name: 'OnePlus 13R / OPPO Reno 13',
    nameGu: 'વનપ્લસ અને ઓપ્પો લેટેસ્ટ 5G',
    statusLabel: 'સ્ટોક હાજર · લાઈવ ડેમો',
    priceDisplay: '₹29,999 થી શરૂ',
    emiNote: 'ઝીરો ડાઉનપેમેન્ટ ઉપલબ્ધ',
    highlights: ['Snapdragon ફ્લેગશિપ પાવર', '100W SuperVOOC ચાર્જિંગ', 'AI પોટ્રેટ સ્ટુડિયો'],
    visual: 'oneplusOppo',
    accentFrom: '#F59E0B',
    accentTo: '#FB7185',
    whatsappQuery:
      'નમસ્તે શ્રીનાથજી ટેલિકોમ, મને OnePlus / OPPO 5G મોડેલ્સની સ્ટોક અને EMI ડિટેલ્સ મોકલશો.',
  },
  {
    id: 'smartwatch-amoled',
    category: 'wearables',
    brand: 'Smartwatches',
    name: 'AMOLED Calling Smartwatches',
    nameGu: 'એમોલેડ બ્લૂટૂથ કોલિંગ સ્માર્ટવોચ',
    statusLabel: 'સ્ટોક હાજર · ટ્રાય ઓન',
    priceDisplay: '₹2,499 થી શરૂ',
    emiNote: '100% ઓરિજિનલ વોરંટી',
    highlights: ['Always-On AMOLED સ્ક્રીન', 'બ્લૂટૂથ કોલિંગ & હેલ્થ ટ્રેક', 'Apple · Samsung · Noise'],
    visual: 'smartwatch',
    accentFrom: '#06B6D4',
    accentTo: '#10B981',
    whatsappQuery:
      'નમસ્તે શ્રીનાથજી ટેલિકોમ, મારે ઓરિજિનલ સ્માર્ટવોચ કલેક્શન અને કિંમત વિશે જાણવું છે.',
  },
  {
    id: 'anc-earbuds',
    category: 'wearables',
    brand: 'Audio & TWS',
    name: 'ANC Wireless Earbuds & Neckbands',
    nameGu: 'નોઈઝ કેન્સલેશન ઇયરબડ્સ',
    statusLabel: 'સ્ટોક હાજર · સાઉન્ડ ડેમો',
    priceDisplay: '₹1,499 થી શરૂ',
    emiNote: 'ઓરિજિનલ સીલ-પેક',
    highlights: ['Active Noise Cancellation', '40+ કલાક બેટરી બેકઅપ', 'OnePlus · Realme · Apple'],
    visual: 'earbuds',
    accentFrom: '#F59E0B',
    accentTo: '#8B5CF6',
    whatsappQuery:
      'નમસ્તે શ્રીનાથજી ટેલિકોમ, મારે ઓરિજિનલ Wireless Earbuds / AirPods વિશે માહિતી જોઈએ છે.',
  },
  {
    id: 'gan-fast-chargers',
    category: 'chargers',
    brand: 'Original Power',
    name: '45W / 65W / 80W GaN Fast Chargers',
    nameGu: 'ઓરિજિનલ ફાસ્ટ ચાર્જર & કેબલ',
    statusLabel: 'સ્ટોક હાજર · બ્રાન્ડ સીલ',
    priceDisplay: '₹999 થી શરૂ',
    emiNote: 'સર્વિસ વોરંટી સાથે',
    highlights: ['Apple 20W · Samsung 45W', 'SuperVOOC / FlashCharge 80W', 'ઓરિજિનલ Type-C કેબલ'],
    visual: 'charger',
    accentFrom: '#06B6D4',
    accentTo: '#F59E0B',
    whatsappQuery:
      'નમસ્તે શ્રીનાથજી ટેલિકોમ, મારે મારા ફોન માટે ઓરિજિનલ ફાસ્ટ ચાર્જર / ડેટા કેબલ જોઈએ છે.',
  },
];

export interface AdScene {
  id: number;
  timeRange: string;
  durationSec: number;
  startSec: number;
  title: string;
  titleGu: string;
  visualCue: string;
  voiceoverGu: string;
  accentColor: string;
}

export const VIDEO_AD_SCENES: AdScene[] = [
  {
    id: 1,
    timeRange: '00:00 – 00:11',
    durationSec: 11,
    startSec: 0,
    title: 'Gondal Corner Showroom Entry',
    titleGu: 'ગોંડલનો ઝગમગતો કોર્નર શોરૂમ',
    visualCue: 'વિક્રમસિંહજી કોમ્પ્લેક્સ, મહાદેવ બારી ખાતે LED-લિટ vivo | Shreenathji Telecom ફેસાડનો નાઈટ વ્યૂ',
    voiceoverGu:
      'સાંજના સમયે ગોંડલના મહાદેવ બારી ચોક પર ચમકતો વિશ્વાસ — vivo | શ્રીનાથજી ટેલિકોમ.',
    accentColor: '#06B6D4',
  },
  {
    id: 2,
    timeRange: '00:11 – 00:23',
    durationSec: 12,
    startSec: 11,
    title: 'Live Smartphone Demo Table',
    titleGu: 'લાઈવ સ્માર્ટફોન ડેમો એક્સપિરિયન્સ',
    visualCue: 'iPhone 16, Samsung Galaxy S/A અને vivo V-Series હાથમાં પકડીને કેમેરા અને સ્પીડનો લાઈવ ટેસ્ટ',
    voiceoverGu:
      'ખરીદતા પહેલા દરેક લેટેસ્ટ 5G સ્માર્ટફોનનો લાઈવ કેમેરા અને પર્ફોર્મન્સ જાતે અજમાવો.',
    accentColor: '#F59E0B',
  },
  {
    id: 3,
    timeRange: '00:23 – 00:34',
    durationSec: 11,
    startSec: 23,
    title: '0% Downpayment EMI Desk',
    titleGu: 'માત્ર 10 મિનિટમાં 0% EMI મંજૂરી',
    visualCue: 'Bajaj Finserv, HDB, IDFC અને ક્રેડિટ કાર્ડ પર ઝીરો ડાઉનપેમેન્ટ અને ઓલ્ડ ફોન એક્સચેન્જ ડેસ્ક',
    voiceoverGu:
      'Bajaj, HDB અને IDFC સાથે 0% ડાઉનપેમેન્ટ EMI અને જૂના ફોનની બેસ્ટ એક્સચેન્જ વેલ્યુ.',
    accentColor: '#06B6D4',
  },
  {
    id: 4,
    timeRange: '00:34 – 00:45',
    durationSec: 11,
    startSec: 34,
    title: 'Original Accessories & Repair Lab',
    titleGu: 'ઓરિજિનલ એસેસરીઝ & ફાસ્ટ રિપેર લેબ',
    visualCue: 'સેમ-ડે ડિસ્પ્લે/બેટરી રિપેરિંગ અને શોરૂમની ફાઈનલ સિગ્નેચર ટેગલાઈન',
    voiceoverGu:
      'નવા સ્માર્ટફોન, ઓરિજિનલ એસેસરીઝ અને લાઈવ ડેમો માટે પધારો ગોંડલના પોતાના શોરૂમ - શ્રીનાથજી ટેલિકોમ!',
    accentColor: '#F59E0B',
  },
];

export const PROMO_LINE_GU =
  'નવા સ્માર્ટફોન, ઓરિજિનલ એસેસરીઝ અને લાઈવ ડેમો માટે પધારો ગોંડલના પોતાના શોરૂમ - શ્રીનાથજી ટેલિકોમ!';

export const CUSTOMER_REVIEWS = [
  {
    id: 'rev-1',
    name: 'કૃણાલભાઈ જાડેજા',
    area: 'મહાદેવ બારી, ગોંડલ',
    purchase: 'vivo V40 Pro 5G · 0% EMI',
    rating: '5.0',
    quote:
      'લાઈવ ડેમો ટેબલ પર ફોન ચેક કરીને Bajaj Finserv પર માત્ર 10 મિનિટમાં 0% ડાઉનપેમેન્ટથી ફોન લીધો. સ્ટાફનો સ્વભાવ ખૂબ જ સહકારભર્યો છે.',
  },
  {
    id: 'rev-2',
    name: 'હાર્દિકભાઈ પટેલ',
    area: 'જેતપુર રોડ, ગોંડલ',
    purchase: 'iPhone 16 · એક્સચેન્જ ઓફર',
    rating: '5.0',
    quote:
      'મારા જૂના ફોનની માર્કેટ કરતા ઘણી સારી એક્સચેન્જ કિંમત મળી અને 100% ઓરિજિનલ GST બિલ સાથે નવો iPhone તરત જ મળી ગયો.',
  },
  {
    id: 'rev-3',
    name: 'દિવ્યાબેન સોલંકી',
    area: 'કોલેજ ચોક, ગોંડલ',
    purchase: 'ફાસ્ટ ડિસ્પ્લે રિપેર & ચાર્જર',
    rating: '5.0',
    quote:
      'ફોનની સ્ક્રીન તૂટી ગઈ હતી, અહીં માત્ર 2 કલાકમાં ઓરિજિનલ ક્વોલિટી ડિસ્પ્લે બદલી આપી. ઓરિજિનલ એસેસરીઝ માટે ગોંડલમાં બેસ્ટ જગ્યા.',
  },
];

export const FAQ_ITEMS = [
  {
    q: '0% ડાઉનપેમેન્ટ EMI માટે કયા ડોક્યુમેન્ટ્સ જોઈએ?',
    a: 'ફક્ત આધાર કાર્ડ, પાન કાર્ડ અને બેંક ખાતાની વિગત (અથવા એક્ટિવ Bajaj / HDB / IDFC કાર્ડ) સાથે લાવો. માત્ર 10 મિનિટમાં EMI મંજૂર થઈ જાય છે.',
  },
  {
    q: 'શું જૂનો સ્માર્ટફોન એક્સચેન્જમાં આપી શકાય?',
    a: 'હા, કોઈપણ કંપનીનો ચાલુ સ્માર્ટફોન લાવો — શોરૂમ પર જ 5 મિનિટમાં તેની બેસ્ટ કિંમત નક્કી કરીને નવા ફોનની રકમમાંથી સીધું બાદ કરી આપવામાં આવશે.',
  },
  {
    q: 'મોબાઈલ રિપેરિંગમાં કેટલો સમય લાગે છે અને ડેટા સુરક્ષિત રહે છે?',
    a: 'મોટાભાગના ડિસ્પ્લે, બેટરી, ચાર્જિંગ પિન અને સોફ્ટવેર રિપેરિંગ સેમ-ડે (1 થી 3 કલાકમાં) પૂર્ણ થાય છે અને તમારા ફોનનો ડેટા સંપૂર્ણપણે સુરક્ષિત રહે છે.',
  },
  {
    q: 'દરેક ફોન અને એસેસરીઝ પર ઓફિશિયલ બિલ અને વોરંટી મળે છે?',
    a: 'હા, શ્રીનાથજી ટેલિકોમ પર દરેક સ્માર્ટફોન, સ્માર્ટવોચ અને ઓરિજિનલ એસેસરીઝ 100% પાક્કા GST બિલ અને કંપનીની ઓથોરાઈઝ્ડ વોરંટી સાથે જ આપવામાં આવે છે.',
  },
];
