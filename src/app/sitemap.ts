import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://thegbpc.com'
  
  const routes = [
    '',
    '/how-it-works',
    '/transparency',
    '/about-us',
    '/contact',
    '/brand-assets',
    '/data-protection',
    '/fees',
    '/bug-bounty',
    '/auth/login',
    '/auth/signup',
    '/auth/reset-password',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))
}
