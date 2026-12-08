// Русские числа дневника: разряды, склонение и десятичная запятая.
// Сумма дробных часов может содержать погрешность в последних разрядах Number.
// Для форматирования и склонения используем одинаковую точность.
const numberOptions = { maximumSignificantDigits: 15 };
const numberFormat = new Intl.NumberFormat("ru-RU", { ...numberOptions, useGrouping: "always" });
const pluralRules = new Intl.PluralRules("ru-RU", numberOptions);

export const ruNum = n => numberFormat.format(n).replaceAll("\u00a0", "\u202f");

export const plural = (n, one, few, many) => {
  // Дробные числа используют родительный единственного «41,5 часа».
  const forms = { one, few, many, other: few };
  return `${ruNum(n)} ${forms[pluralRules.select(n)]}`;
};

export const ruHours = n => plural(n, "час", "часа", "часов");
export const ruGames = n => plural(n, "игра", "игры", "игр");

// оценка бывает половинной: 8.5 → 8,5. Запятую не двигаем — цифры Cormorant
// свисают ниже строки по-разному (7 и 9 да, 8 и 6 нет), и любой сдвиг ровен
// для одной пары и кривой для другой
export const ruScore = n => String(n).replace(".", ",");
