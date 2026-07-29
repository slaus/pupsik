const translitMap = { 
  // Спільні та українські літери
  'а': 'a', 'б': 'b', 'в': 'v', 'г': 'h', 'ґ': 'g', 
  'д': 'd', 'е': 'e', 'є': 'ye', 'ж': 'zh', 'з': 'z', 
  'и': 'y', 'і': 'i', 'ї': 'yi', 'й': 'y', 'к': 'k', 
  'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 
  'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 
  'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 
  'ю': 'yu', 'я': 'ya', 
  
  // Специфічні російські літери
  'ы': 'y', 'э': 'e', 'ё': 'yo',
  
  // Символи, які потрібно просто видалити (ігнорувати)
  'ь': '', 'ъ': '', "'": '', '’': '' 
}; 

export function slugify(text) { 
  if (!text) return ''; 
  
  const lower = text.toLowerCase().trim(); 
  let result = ''; 
  
  for (const ch of lower) { 
    if (translitMap[ch] !== undefined) { 
      result += translitMap[ch]; 
    } else if (/[a-z0-9]/.test(ch)) { 
      // Англійські літери та цифри залишаються як є
      result += ch; 
    } else { 
      // Пробіли, дефіси, розділові знаки міняємо на тире
      result += '-'; 
    } 
  } 
  
  // Очищення від подвійних дефісів та дефісів на краях
  return result.replace(/-+/g, '-').replace(/^-|-$/g, ''); 
}