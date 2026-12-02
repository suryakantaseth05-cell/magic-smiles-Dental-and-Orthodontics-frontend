// All website copy and photo mappings live here.
// Every photo slot reads from `src/assets/photos/<name>.*`
// (supports .jpg, .jpeg, .png, .webp, .avif, .svg).

const localModules = import.meta.glob('./assets/photos/*.{png,jpg,jpeg,webp,svg,avif}', {
  eager: true,
  import: 'default',
});

const localByStem = Object.fromEntries(
  Object.entries(localModules).map(([filePath, assetUrl]) => {
    const fileName = filePath.split('/').pop();
    const stem = fileName.replace(/\.[^.]+$/, '').toLowerCase();
    return [stem, assetUrl];
  })
);

const pickPhoto = (stem) => localByStem[stem.toLowerCase()];

export const business = {
  name: 'Magic Smiles Dental and Orthodontics',
  shortName: 'Magic Smiles Dental & Orthodontics',
  hours: 'Office hours Mon-Sat: 9:00AM - 6:00PM',
  phone: '661-516-2904',
  phoneHref: 'tel:6615162904',
  street: '2935 Oswell St.',
  cityLine: 'Bakersfield, CA 93306',
  address: '2935 Oswell St. Bakersfield, CA 93306',
};

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const photos = {
  logo: pickPhoto('logo'),
  hero: pickPhoto('hero'),
  whyChoose: pickPhoto('why-choose'),
  about: pickPhoto('about'),
  // Primary 9 Fun Zone story cards (loaded from src/assets/photos/fun-zone-1.webp .. fun-zone-9.webp)
  funZoneUploaded: [
    pickPhoto('fun-zone-1'),
    pickPhoto('fun-zone-2'),
    pickPhoto('fun-zone-3'),
    pickPhoto('fun-zone-4'),
    pickPhoto('fun-zone-5'),
    pickPhoto('fun-zone-6'),
    pickPhoto('fun-zone-7'),
    pickPhoto('fun-zone-8'),
    pickPhoto('fun-zone-9'),
  ].filter(Boolean),
  // Previously added 5 Fun Zone photos (loaded from src/assets/photos/fun-zone-extra-1.* .. 5.*)
  funZonePrevious: [
    pickPhoto('fun-zone-extra-1'),
    pickPhoto('fun-zone-extra-2'),
    pickPhoto('fun-zone-extra-3'),
    pickPhoto('fun-zone-extra-4'),
    pickPhoto('fun-zone-extra-5'),
  ],
};

export const hero = {
  title: 'Expert Dental Care for Your Family',
  sub: 'Dental & Orthodontic Care for a healthy smile in Bakersfield, CA 93306',
  cta: 'Book Your Appointment',
};

export const whyChoose = {
  title: 'Your Smile, Our Priority',
  lead: 'Why Choose Magic Smiles Dental and Orthodontics?',
  reasons: [
    {
      title: 'Comprehensive Dental & Orthodontic Care',
      body: [
        'From general dentistry and pediatric care to orthodontics, implants, and cosmetic treatments, we cover all your dental needs under one roof.',
      ],
    },
    {
      title: 'Flexible Payment Options',
      body: [
        'We accept ',
        { strong: 'Medi-Cal, PPO insurance, and cash' },
        ', making high-quality dental care accessible for everyone.',
      ],
    },
    {
      title: 'Comfort Comes First',
      body: [
        'For anxious patients, we offer safe and effective ',
        { strong: 'sedation dentistry' },
        ', so you can relax while we care for your smile.',
      ],
    },
    {
      title: 'Family-Friendly Dentistry',
      body: ['Our office is designed for comfort, and we welcome children of all ages.'],
    },
  ],
};

export const services = {
  title: 'Our Services',
  items: [
    {
      title: 'General and Preventive Dentistry',
      text: 'Cleanings, exams, fillings, and preventive care',
      img: pickPhoto('service-1-general-dentistry'),
    },
    {
      title: 'Orthodontics',
      text: 'Braces and aligners for children, teens, and adults',
      img: pickPhoto('service-2-orthodontics'),
    },
    {
      title: 'Dental Implants',
      text: 'Permanent solutions for missing teeth',
      img: pickPhoto('service-3-dental-implants'),
    },
    {
      title: 'Sedation Dentistry',
      text: 'Teeth whitening, veneers to keep you comfortable and relaxed',
      img: pickPhoto('service-4-sedation-dentistry'),
    },
    {
      title: 'Tooth Extractions',
      text: 'Gentle and stress-free removal when necessary',
      img: pickPhoto('service-5-tooth-extractions'),
    },
    {
      title: 'Mobile Dental Outreach Programs',
      text: 'We proudly serve schools, community centers, and local organizations',
      img: pickPhoto('service-6-mobile-outreach'),
    },
  ],
};

export const funZone = { title: 'The Fun Zone for Little Smiles' };

export const about = {
  title: 'Experience the Magic of a Healthy Smile',
  subtitle: 'Highly Trained Dental Professionals',
  paragraphs: [
    'Your oral health is essential to your overall well-being, and we’re here to make dental visits simple, stress-free, and effective. Our friendly team is committed to providing top-quality care while treating every patient like family.',
    'Whether you’re due for a check-up, considering orthodontics, or need advanced treatment, Magic Smiles Dental & Orthodontics is here for you.',
  ],
};

export const contact = {
  title: 'Contact Us',
  formTitle: 'Drop us a line!',
  introTitle: 'Visit Us Today!',
  intro: [
    'We accept ',
    { strong: 'Medi-Cal, PPO insurance, and cash payments' },
    ', so that high-quality care is accessible for every patient.',
  ],
  directionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=2935+Oswell+St+Bakersfield+CA+93306',
  mapSrc: 'https://maps.google.com/maps?q=2935+Oswell+St+Bakersfield+CA+93306&z=15&output=embed',
};

export const footer = {
  copyright: 'Copyright © 2025 Magic Smiles Dental - All Rights Reserved.',
  credit: 'Designed by ZehoTech',
};

export const cookies = {
  title: 'This website uses cookies.',
  text: 'We use cookies to analyze website traffic and optimize your website experience. By accepting our use of cookies, your data will be aggregated with all other user data.',
  accept: 'Accept',
};
