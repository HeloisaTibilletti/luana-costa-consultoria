const phone = import.meta.env.VITE_WHATSAPP_NUMBER?.trim() ?? ''
const username = import.meta.env.VITE_INSTAGRAM_USERNAME?.trim().replace(/^@/, '') ?? ''

export const whatsappUrl = /^[1-9]\d{7,14}$/.test(phone) ? `https://wa.me/${phone}` : null
export const instagramUrl = /^(?!.*\.\.)[\w](?:[\w.]{0,28}[\w])?$/.test(username)
  ? `https://www.instagram.com/${username}/`
  : null

const linkedin = import.meta.env.VITE_LINKEDIN_URL?.trim() ?? ''
export const linkedinUrl = /^https:\/\/(?:www\.|br\.)?linkedin\.com\/company\/[\w-]+\/?$/i.test(linkedin)
  ? linkedin
  : null
