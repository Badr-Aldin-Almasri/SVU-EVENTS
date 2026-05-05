/**
 * بيانات الفعاليات والدوال المساعدة.
 * category: music | sports | culture | family
 */
const EVENTS = [
  {
    id: 1,
    title: "الحفلة الموسيقية الطلابية",
    category: "music",
    categoryLabel: "موسيقى",
    date: "2026-06-06",
    dateDisplay: "٦ يونيو ٢٠٢٦",
    place: "دار الأوبرا — القاعة الكبرى",
    shortDescription: "عرض فني يجمع مواهب طلابية في الغناء والعزف.",
    description:
      "تُقام الحفلة لتقديم فرصة للطلاب للتعبير عن مواهبهم في الموسيقى والفن، وللتعارف والترفيه. يتضمن البرنامج عروضاً فردية وجماعية مع فرقة إيقاع طلابية.",
    image:
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1470225620780-dba8ba162b82?w=800&q=80",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80",
    ],
    mapLat: 33.5138,
    mapLon: 36.2765,
  },
  {
    id: 2,
    title: "مباراة كرة القدم — فريق الجامعة",
    category: "sports",
    categoryLabel: "رياضة",
    date: "2026-06-20",
    dateDisplay: "٢٠ يونيو ٢٠٢٦",
    place: "الملعب الرئيسي — الحرم الجامعي",
    shortDescription: "منافسة ودية بين كليات الجامعة بحضور الجمهور.",
    description:
      "تنظيم مباراة ودية تجمع فرق الكليات في أجواء رياضية إيجابية، مع منطقة تشجيع للطلاب والهيئة التدريسية. يرجى الحضور قبل الموعد بثلاثين دقيقة.",
    image:
      "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80",
    ],
    mapLat: 33.52,
    mapLon: 36.29,
  },
  {
    id: 3,
    title: "ندوة: واقع البرمجة وسوق العمل",
    category: "culture",
    categoryLabel: "ثقافة",
    date: "2026-06-25",
    dateDisplay: "٢٥ يونيو ٢٠٢٦",
    place: "المدرج المركزي — مبنى الهندسة",
    shortDescription: "جلسة حوارية مع خبراء من القطاع التقني.",
    description:
      "تستهدف الندوة تعريف الطلاب بمسارات التعلم، فرص العمل المحلية والبعيدة، وأدوات بناء portfolio. يتبع الجلسة جلسة أسئلة مفتوحة.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544531586-fde5298cdd40?w=800&q=80",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
    ],
    mapLat: 33.5105,
    mapLon: 36.2912,
  },
  {
    id: 4,
    title: "حفل التخرج مع العائلات",
    category: "family",
    categoryLabel: "عائلي",
    date: "2026-06-30",
    dateDisplay: "٣٠ يونيو ٢٠٢٦",
    place: "قاعة الاحتفالات — الحرم الجامعي",
    shortDescription: "احتفال رسمي للخريجين مع عائلاتهم وتكريم المتفوقين.",
    description:
      "يضم الحفل كلمات ترحيبية، عرضاً مرئياً لإنجازات الدفعة، وجلسة تصوير جماعي. يُرجى تأكيد الحضور عبر البوابة الطلابية.",
    image:
      "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=1280",
    gallery: [
      "https://images.pexels.com/photos/1543895/pexels-photo-1543895.jpeg?auto=compress&cs=tinysrgb&w=1280",
      "https://images.pexels.com/photos/159775/pexels-photo-159775.jpeg?auto=compress&cs=tinysrgb&w=1280",
      "https://images.pexels.com/photos/301920/pexels-photo-301920.jpeg?auto=compress&cs=tinysrgb&w=1280",
    ],
    mapLat: 33.515,
    mapLon: 36.28,
  },
  {
    id: 5,
    title: "معرض مشاريع التخرج",
    category: "culture",
    categoryLabel: "ثقافة",
    date: "2026-06-12",
    dateDisplay: "١٢ يونيو ٢٠٢٦",
    place: "صالة الابتكار — مبنى الحاسوب",
    shortDescription: "عروض تفاعلية لمشاريع طلابية في الذكاء الاصطناعي والويب.",
    description:
      "يستضيف المعرض أكثر من أربعين مشروعاً مع أركان توضيحية وزوار من الشركات الشريكة. مناسبة للتوظيف والتدريب التعاوني.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1531482615713-1afd69043684?w=800&q=80",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    ],
    mapLat: 33.511,
    mapLon: 36.288,
  },
  {
    id: 6,
    title: "ليلة الطلاب للتعارف",
    category: "family",
    categoryLabel: "عائلي",
    date: "2026-06-08",
    dateDisplay: "٨ يونيو ٢٠٢٦",
    place: "الساحة الخارجية — المجمع الطلابي",
    shortDescription: "أنشطة جماعية وموسيقى خفيفة وطاولات نقاش.",
    description:
      "فعالية اجتماعية غير رسمية لطلاب السنوات الأولى والأعلى لتبادل الخبرات. يتوفر مشروبات ووجبات خفيفة.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80",
      "https://images.unsplash.com/photo-1511632761676-052365fb9aaf?w=800&q=80",
    ],
    mapLat: 33.5142,
    mapLon: 36.277,
  },
];

/** جلب فعالية بالمعرّف */
function getEventById(id) {
  const n = Number(id);
  return EVENTS.find((e) => e.id === n) || null;
}

function getFeaturedEvents(count) {
  return [...EVENTS]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, count);
}

function getLatestEvents(count) {
  return getFeaturedEvents(count);
}

function getRelatedEvents(eventId, category, limit) {
  return EVENTS.filter((e) => e.id !== eventId && e.category === category).slice(
    0,
    limit
  );
}

/** رابط تضمين خريطة OpenStreetMap. bbox: غرب، جنوب، شرق، شمال */
function buildOsmEmbedUrl(lat, lon, span) {
  const s = span != null ? span : 0.035;
  const minLon = lon - s;
  const minLat = lat - s;
  const maxLon = lon + s;
  const maxLat = lat + s;
  const bbox = [minLon, minLat, maxLon, maxLat].join(",");
  return (
    "https://www.openstreetmap.org/export/embed.html?bbox=" +
    encodeURIComponent(bbox) +
    "&layer=mapnik&marker=" +
    encodeURIComponent(lat + "," + lon)
  );
}

/** أماكن فريدة لقائمة الفلترة في events.html */
function getUniquePlaces() {
  const set = new Set();
  EVENTS.forEach((e) => set.add(e.place));
  return Array.from(set).sort();
}
