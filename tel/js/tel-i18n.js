window.TEL_I18N={tr:{"selectedCountryAriaLabel":"Telefon numarası için ülke değiştir, seçili ${countryName} (${dialCode})","noCountrySelected":"Telefon numarası için ülke seç","countryListAriaLabel":"Ülke listesi","searchPlaceholder":"Ara","clearSearchAriaLabel":"Aramayı temizle","closeCountrySelectorAriaLabel":"Kapat","searchEmptyState":"Sonuç bulunamadı","searchSummaryAria":function(count) {
    if (count === 0) {
      return "Sonuç bulunamadı";
    }
    return `${count} sonuç bulundu`;
  },},en:{"selectedCountryAriaLabel":"Change country for phone number, currently selected ${countryName} (${dialCode})","noCountrySelected":"Select country for phone number","countryListAriaLabel":"List of countries","searchPlaceholder":"Search","clearSearchAriaLabel":"Clear search","closeCountrySelectorAriaLabel":"Close","searchEmptyState":"No results found","searchSummaryAria":function(count) {
    if (count === 0) {
      return "No results found";
    }
    if (count === 1) {
      return "1 result found";
    }
    return `${count} results found`;
  },},ru:{"selectedCountryAriaLabel":"Изменить страну для номера телефона, выбрана ${countryName} (${dialCode})","noCountrySelected":"Выберите страну для номера телефона","countryListAriaLabel":"Список стран","searchPlaceholder":"Поиск","clearSearchAriaLabel":"Очистить поиск","closeCountrySelectorAriaLabel":"Закрыть","searchEmptyState":"результатов не найдено","searchSummaryAria":function(count) {
    if (count === 0) {
      return "результатов не найдено";
    }
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) {
      return `найден ${count} результат`;
    }
    const isFew = mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14);
    if (isFew) {
      return `Найдено ${count} результата`;
    }
    return `Найдено ${count} результатов`;
  },},fa:{"selectedCountryAriaLabel":"تغییر کشور برای شماره تلفن، انتخاب شده ${countryName} (${dialCode})","noCountrySelected":"کشور را برای شماره تلفن انتخاب کنید","countryListAriaLabel":"لیست کشورها","searchPlaceholder":"جستجو","clearSearchAriaLabel":"پاک کردن جستجو","closeCountrySelectorAriaLabel":"بستن","searchEmptyState":"هیچ نتیجه‌ای یافت نشد","searchSummaryAria":function(count) {
    if (count === 0) {
      return "هیچ نتیجه‌ای یافت نشد";
    }
    return `${count} نتیجه یافت شد`;
  },},de:{"selectedCountryAriaLabel":"Land der Telefonnummer ändern, ausgewählt ${countryName} (${dialCode})","noCountrySelected":"Land der Telefonnummer auswählen","countryListAriaLabel":"Liste der Länder","searchPlaceholder":"Suchen","clearSearchAriaLabel":"Suche löschen","closeCountrySelectorAriaLabel":"Schließen","searchEmptyState":"Keine Suchergebnisse","searchSummaryAria":function(count) {
    if (count === 0) {
      return "Keine Suchergebnisse";
    }
    if (count === 1) {
      return "1 Suchergebnis";
    }
    return `${count} Suchergebnisse`;
  },},pl:{"selectedCountryAriaLabel":"Zmień kraj dla numeru telefonu, wybrano ${countryName} (${dialCode})","noCountrySelected":"Wybierz kraj dla numeru telefonu","countryListAriaLabel":"Lista krajów","searchPlaceholder":"Szukaj","clearSearchAriaLabel":"Wyczyść wyszukiwanie","closeCountrySelectorAriaLabel":"Zamknij","searchEmptyState":"Nie znaleziono wyników","searchSummaryAria":function(count) {
    if (count === 0) {
      return "Nie znaleziono wyników";
    }
    if (count === 1) {
      return "Znaleziono 1 wynik";
    }
    const isFew = count % 10 >= 2 && count % 10 <= 4 && !(count % 100 >= 12 && count % 100 <= 14);
    if (isFew) {
      return `Znaleziono ${count} wyniki`;
    }
    return `Znaleziono ${count} wyników`;
  },},};
