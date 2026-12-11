export const siteConfig = {
  whatsappUrl: 'https://wa.me/',
  telegramUrl: 'https://t.me/',
  pdfDownloadUrl: '',
  siteName: 'Mission Khaki',
} as const

export function isConfiguredUrl(url: string): boolean {
  return /^https?:\/\//.test(url) && !url.endsWith('/')
}
