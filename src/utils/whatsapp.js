import { WHATSAPP_NUMBER } from '../data/config'

export const whatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

// يحوّل الأرقام العربية (٠-٩) إلى أرقام لاتينية
export const toLatin = (s) => s.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))

export const orderMessage = (o, p) => [
  '🌸 طلب جديد - BeautyHouse', '',
  `👤 الاسم: ${o.name.trim()}`,
  `📞 الهاتف: ${toLatin(o.phone.trim())}`, '',
  `🔖 رقم المنتج: ${p.code}`,
  `🛍️ المنتج: ${p.name}`,
  `💰 الثمن: ${p.price ? `${p.price} درهم` : 'يُرجى تأكيده'}`,
  `🔢 الكمية: ${toLatin(o.quantity)}`,
  `💵 المجموع: ${p.price ? `${p.price * Number(toLatin(o.quantity))} درهم` : 'يُرجى تأكيده'}`, '',
  `📍 المدينة: ${o.city.trim()}`,
  `🏠 العنوان: ${o.address.trim()}`,
  ...(o.notes.trim() ? ['', `📝 ملاحظات: ${o.notes.trim()}`] : []),
].join('\n')
