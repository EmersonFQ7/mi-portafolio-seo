import { MetadataRoute } from 'next';
import { personalInfo } from '@/lib/data';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*', // Reglas aplicadas a todos los buscadores generales
        allow: '/',
        disallow: [
          '/api/', 
          '/admin/', 
          '/_next/', 
          '/contact/success' // Evita indexar páginas de éxito de formularios
        ],
      },
      {
        userAgent: 'Googlebot', // Reglas de optimización específicas para Google
        allow: '/',
        disallow: [
          '/api/', 
          '/admin/', 
          '/contact/success'
        ],
      },
    ],
    // Vinculación automática del archivo de sitemap generado por Next.js
    sitemap: `${personalInfo.siteUrl}/sitemap.xml`,
  };
}