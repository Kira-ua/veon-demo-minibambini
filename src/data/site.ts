// Усі тексти й цифри — з veon/client.json (контакти, адреси, формати, ціни, заняття).
const nb = (s: string) => s.replace(/ /g, " ");

export const phone = { text: "+380 96 267 78 57", tel: "tel:+380962677857" };
export const viber = "viber://chat?number=+380962677857";
export const email = { text: "minibambinilviv@gmail.com", href: "mailto:minibambinilviv@gmail.com" };
export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/minibambini_lviv_sadok/" },
  { name: "Facebook", href: "https://www.facebook.com/MINIBambinilvivsadok" },
  { name: "TikTok", href: "https://www.tiktok.com/@minibambinilviv" },
];

const map = (q: string) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

export interface Stop {
  id: string;
  num: string;
  area: string;
  street: string;
  map: string;
  photo: string;
  alt: string;
  pos: string;
  prices: { name: string; price: string | null }[];
  ldName: string;
}

export const stops: Stop[] = [
  {
    id: "2b", num: "2Б", area: "Львів", street: "вул. Трускавецька, 2Б",
    map: map("Львів, вул. Трускавецька, 2Б"), photo: "sad-2b",
    alt: "Діти в групі садочка MiniBambini на Трускавецькій, 2Б",
    pos: "center",
    prices: [
      { name: "Повний день", price: nb("16 300") },
      { name: "Подовжений день", price: nb("17 000") },
      { name: "Міні-садочок", price: nb("12 300") },
    ],
    ldName: "MiniBambini, вул. Трускавецька, 2Б",
  },
  {
    id: "123", num: "123", area: "Сокільники", street: "вул. Трускавецька, 123",
    map: map("Львів, Сокільники, вул. Трускавецька, 123"), photo: "sad-123",
    alt: "Вихователька з дітьми в садочку MiniBambini на Трускавецькій, 123 (Сокільники)",
    pos: "center",
    prices: [
      { name: "Повний день", price: nb("15 300") },
      { name: "Подовжений день", price: null },
      { name: "Міні-садочок", price: nb("11 300") },
    ],
    ldName: "MiniBambini, вул. Трускавецька, 123 (Сокільники)",
  },
  {
    id: "135", num: "135", area: "Львів", street: "вул. Трускавецька, 135",
    map: map("Львів, вул. Трускавецька, 135"), photo: "sad-135",
    alt: "Двоє дітей у садочку MiniBambini на Трускавецькій, 135",
    pos: "center",
    prices: [
      { name: "Повний день", price: nb("15 300") },
      { name: "Подовжений день", price: nb("16 000") },
      { name: "Міні-садочок", price: nb("11 300") },
    ],
    ldName: "MiniBambini, вул. Трускавецька, 135",
  },
];

// Години дня: шкала 08:00–19:00 (11 годин).
export const DAY_START = 8;
export const DAY_END = 19;

export interface Format {
  id: string;
  name: string;
  from: number;
  to: number;
  hours: string;
  meal: string;
  price: string;
}
export const formats: Format[] = [
  { id: "full", name: "Повний день", from: 8.5, to: 19, hours: "08:30–19:00", meal: "5-разове харчування", price: nb("15 300") + "–" + nb("16 300") },
  { id: "extended", name: "Подовжений день", from: 8, to: 19, hours: "08:00–19:00", meal: "5-разове харчування", price: nb("16 000") + "–" + nb("17 000") },
  { id: "mini", name: "Міні-садочок", from: 8.5, to: 13, hours: "08:30–13:00", meal: "3-разове харчування", price: nb("11 300") + "–" + nb("12 300") },
];
export const clubs = { from: 17.5, to: 18.25, hours: "17:30–18:15", list: "англійська, гімнастика, хореографія, футбол" };
export const weekend = { name: "Догляд у вихідні", sub: "Денний догляд за дитиною", price: nb("900") };

export const activities = [
  "англійська", "музика", "мистецтво", "патріотичне виховання", "творчі майстерні", "казкотерапія",
  "LEGO", "підготовка до школи", "гімнастика", "дрібна моторика", "футбол", "ліплення",
  "хореографія", "фізичний розвиток", "кулінарія", "свята і тематичні дні",
];

export const conditions = [
  "Відеоспостереження на всій території",
  "Санрегламент: світлі приміщення, терморегуляція, дезінфекція",
  "Ігровий майданчик для кожної групи",
  "Щоденний медичний огляд",
];
export const facts = [
  { n: "8", l: "груп" },
  { n: "28", l: "педагогів" },
  { n: "4", l: "роки досвіду" },
  { n: "98", l: "дітей" },
];

export const team = [
  { name: "Марічка", role: "Вихователь", exp: "понад 6 років", photo: "team-1" },
  { name: "Христина", role: "Вихователь", exp: "понад 3 роки", photo: "team-2" },
  { name: "Таня", role: "Вихователь", exp: "понад 6 років", photo: "team-3" },
  { name: "Ірина", role: "Вихователь", exp: "понад 4 роки", photo: "team-4" },
  { name: "Ірина", role: "Вчитель музики та хореографії", exp: "понад 7 років", photo: "team-5" },
  { name: "Юля", role: "Вчитель англійської мови", exp: "понад 6 років", photo: "team-6" },
  { name: "Віта", role: "Вихователь", exp: "понад 3 роки", photo: "team-7" },
  { name: "Марта", role: "Вихователь", exp: "понад 2 роки", photo: "team-8" },
  { name: "Катерина", role: "Вихователь", exp: "понад 6 місяців", photo: "team-9" },
  { name: "Віта", role: "Вихователь", exp: "понад 1 рік", photo: "team-10" },
];

export const nav = [
  { href: "#formats", label: "Формати і ціни" },
  { href: "#locations", label: "Садочки" },
  { href: "#day", label: "Програма" },
  { href: "#care", label: "Безпека" },
  { href: "#team", label: "Команда" },
  { href: "#contacts", label: "Контакти" },
];
