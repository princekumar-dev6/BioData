export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/*?template=*',
          '/*?theme=*',
          '/*?header=*',
          '/*?lang=*',
          '/*?sample=*',
          '/*?event=*',
          '/*?date=*',
          '/*?about=*',
          '/*?partner=*',
          '/*?message=*',
        ],
      },
    ],
    sitemap: [
      'https://www.freeshaadibiodata.in/sitemap.xml',
      'https://www.freeshaadibiodata.in/image-sitemap.xml',
    ],
  };
}
