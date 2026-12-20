/**
 * Подписи и категории фотографий галереи (файлы лежат в public/images/gallery).
 *
 * • Новые фото без записи здесь тоже появятся на странице «Все фотографии» (в категории «Барлығы / Все»).
 * • `featured` — фото для компактной галереи на главной странице (порядок = порядок показа).
 * • `section` — фото, которое показывается в отдельном разделе сайта (например, «Питание»).
 * Файлы main-page.* и main-page2.* — фото главного экрана и раздела «О нас», в галерею не попадают.
 */
export type GalleryCategory = "lessons" | "creativity" | "holidays" | "interior";

export const GALLERY_CATEGORIES: GalleryCategory[] = ["lessons", "creativity", "holidays", "interior"];

export interface GalleryPhotoInfo {
  category: GalleryCategory;
  alt: { kk: string; ru: string };
}

export const GALLERY_INFO: Record<string, GalleryPhotoInfo> = {
  image1: { category: "lessons", alt: { kk: "Балалар сабақта жазу жұмысын орындап отыр", ru: "Дети выполняют письменное задание на занятии" } },
  image2: { category: "interior", alt: { kk: "Жарық әрі кең ойын бөлмесі", ru: "Светлая просторная игровая комната" } },
  image3: { category: "interior", alt: { kk: "Балалардың киім шкафтары бар дәліз", ru: "Коридор с детскими шкафчиками" } },
  image4: { category: "interior", alt: { kk: "Тұтқасы бар қауіпсіз баспалдақ", ru: "Безопасная лестница с поручнями" } },
  image5: { category: "interior", alt: { kk: "Балалардың ұйықтайтын бөлмесі", ru: "Спальня для детей" } },
  image6: { category: "interior", alt: { kk: "Сурет пен көрнекі құралдар ілінген топ бөлмесі", ru: "Групповая комната с наглядными пособиями" } },
  image7: { category: "interior", alt: { kk: "Жарық топ бөлмесі", ru: "Светлая групповая комната" } },
  image8: { category: "interior", alt: { kk: "Сабақ пен мерекеге арналған кең зал", ru: "Просторный зал для занятий и праздников" } },
  image9: { category: "lessons", alt: { kk: "Балалар Қазақстан картасымен танысып жатыр", ru: "Дети знакомятся с картой Казахстана" } },
  image10: { category: "holidays", alt: { kk: "Жаңа жыл мерекесі: балалар мен тәрбиешілер", ru: "Новогодний праздник: дети и воспитатели" } },
  image11: { category: "holidays", alt: { kk: "Жаңа жылдық фотоаймақтағы балалар", ru: "Дети в новогодней фотозоне" } },
  image12: { category: "interior", alt: { kk: "Жайлы ұйықтайтын бөлме", ru: "Уютная спальня" } },
  image13: { category: "creativity", alt: { kk: "Бала өзі боялған тасты көрсетіп тұр", ru: "Мальчик показывает раскрашенный камень" } },
  image14: { category: "lessons", alt: { kk: "Сыныптағы балалар тапсырма орындап отыр", ru: "Дети выполняют задание в классе" } },
  image15: { category: "creativity", alt: { kk: "Балалар алақан іздерімен салынған суретті көрсетіп тұр", ru: "Дети показывают рисунок из отпечатков ладошек" } },
  image16: { category: "creativity", alt: { kk: "Тастарды бояу шеберханасы", ru: "Мастер-класс по росписи камней" } },
  image17: { category: "creativity", alt: { kk: "Шығармашылық сабаққа дайындалған үстел", ru: "Стол, подготовленный к творческому занятию" } },
  image18: { category: "lessons", alt: { kk: "Сабақ арасындағы сергіту жаттығуы", ru: "Физминутка на занятии" } },
  image19: { category: "lessons", alt: { kk: "Ағылшын тілі мұғалімі шәкіртімен", ru: "Учитель английского языка с учеником" } },
  image20: { category: "lessons", alt: { kk: "Ағылшын тілі сабағы: жануарлар", ru: "Урок английского языка: животные" } },
  image21: { category: "holidays", alt: { kk: "Туған күн мерекесі", ru: "Празднование дня рождения" } },
  image22: { category: "creativity", alt: { kk: "Балалар ермексаз бен түрлі түсті қағазбен жұмыс істеп отыр", ru: "Дети работают с пластилином и цветной бумагой" } },
  image23: { category: "lessons", alt: { kk: "Ағылшын тілі сабағы", ru: "Урок английского языка" } },
  image24: { category: "lessons", alt: { kk: "Балалар сабақта отыр", ru: "Дети на занятии" } },
  image25: { category: "lessons", alt: { kk: "Үлкен үстел басындағы топтық сабақ", ru: "Групповое занятие за большим столом" } },
  image26: { category: "interior", alt: { kk: "Балаларға арналған түскі ас: палау, борщ, көкөніс салаты", ru: "Обед для детей: плов, борщ, овощной салат" } },
  image27: { category: "holidays", alt: { kk: "Күз мерекесі: балалар мен тәрбиешілер", ru: "Праздник осени: дети и воспитатели" } },
  image28: { category: "holidays", alt: { kk: "Күз мерекесіндегі топтық фото", ru: "Групповое фото на празднике осени" } },
  image29: { category: "holidays", alt: { kk: "Мерекедегі көңілді балалар", ru: "Весёлые дети на празднике" } },
  image30: { category: "holidays", alt: { kk: "Мерекелік концерт: балалар Қазақстан туымен", ru: "Праздничный концерт: дети с флагами Казахстана" } },
};

/** Компактная галерея на главной: по одному-два фото из каждой категории. */
export const FEATURED = ["image1", "image16", "image10", "image15", "image18", "image27", "image13", "image30"];

/** Фото разделов сайта. */
export const SECTION_PHOTOS = { nutrition: "image26" } as const;
