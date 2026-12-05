import heroFestivalImg from '../assets/images/hero_festival_refined_1796471625543.jpg';
import bloomsburyMail1998Img from '../assets/images/scene_bloomsbury_mail_1998_1796471624892.jpg';
import jalanMakanImg from '../assets/images/carousel_jalan_makan_1796471624615.jpg';
import culturalStageImg from '../assets/images/carousel_cultural_stage_1796471625843.jpg';
import satayGrillImg from '../assets/images/festival_satay_grill_1796470646902.jpg';
import pasarMalamImg from '../assets/images/carousel_pasar_malam_lights_1796471624976.jpg';
import wauCraftImg from '../assets/images/carousel_wau_craft_1796471625877.jpg';
import history1998Img from '../assets/images/history_bloomsbury_1998_1796470655631.jpg';
import history2001Img from '../assets/images/history_2001_church_hall_1796473835199.jpg';
import history2006Img from '../assets/images/history_2006_uk_network_1796473840343.jpg';
import history2012Img from '../assets/images/history_2012_welfare_desk_1796473844112.jpg';
import history2017Img from '../assets/images/history_2017_arrival_buddy_1796473843435.jpg';
import history2020Img from '../assets/images/history_2020_rantau_home_1796473840962.jpg';
import history2023Img from '../assets/images/hero_festival_rantau_1796470646910.jpg';
import history2026Img from '../assets/images/history_2026_community_today_1796473841637.jpg';
import mapLondonRiversideImg from '../assets/images/map_london_riverside_1796477225302.jpg';
import mapUkChaptersImg from '../assets/images/map_uk_chapters_1796477227575.jpg';

export interface KeyFact {
  value: string;
  label: string;
}

export interface Milestone {
  year: number;
  title: string;
  body: string;
  era: string;
  image: string;
  imageAlt: string;
  photoCaption: string;
}

export interface Commitment {
  index: string;
  title: string;
  body: string;
}

export interface ValueItem {
  name: string;
  meaning: string;
  originNote: string;
}

export interface CommitteeMember {
  name: string;
  initials: string;
  role: string;
  hometown: string;
  ukBase: string;
  regionGroup: 'London & South' | 'Midlands & North' | 'Scotland & Wales';
  bio: string;
  quote: string;
  patternSeed: number;
}

export interface ProgrammeItem {
  time: string;
  title: string;
  zone: string;
}

export interface ProgrammeDay {
  id: 'saturday' | 'sunday';
  shortLabel: string;
  day: string;
  items: ProgrammeItem[];
}

export interface TicketTier {
  id: string;
  type: string;
  note: string;
  priceLabel: string;
  unitPrice: number;
}

export interface ChapterInfo {
  name: string;
  hubCities: string;
  associations: number;
  focus: string;
}

export const GENERATED_IMAGES = {
  heroFestival: heroFestivalImg,
  bloomsburyMail1998: bloomsburyMail1998Img,
  jalanMakan: jalanMakanImg,
  culturalStage: culturalStageImg,
  satayGrill: satayGrillImg,
  pasarMalam: pasarMalamImg,
  wauCraft: wauCraftImg,
  // Unique documentary photographs for each of the 8 History years
  history1998: history1998Img,
  history2001: history2001Img,
  history2006: history2006Img,
  history2012: history2012Img,
  history2017: history2017Img,
  history2020: history2020Img,
  history2023: history2023Img,
  history2026: history2026Img,
  // Zero-API-key high-resolution cartographic maps
  mapLondonRiverside: mapLondonRiversideImg,
  mapUkChapters: mapUkChaptersImg,
} as const;

export interface CultureSlide {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  timeWindow: string;
  image: string;
  alt: string;
}

export const CULTURE_CAROUSEL_SLIDES: CultureSlide[] = [
  {
    id: 'jalan-makan',
    category: 'Food & Heritage',
    title: 'Jalan Makan: A taste of all 13 states',
    subtitle: '60 Malaysian street-food stalls lining the riverside promenade',
    description:
      'From fragrant nasi lemak bungkus and Penang nasi kandar to Sarawak laksa, freshly pulled teh tarik, and warm kuih-muih made by community cooks.',
    timeWindow: '11:00–20:30 BST',
    image: GENERATED_IMAGES.jalanMakan,
    alt: 'Editorial spread of Malaysian nasi lemak on banana leaf, charcoal-grilled satay with peanut sauce, woven ketupat and frothy teh tarik',
  },
  {
    id: 'pentas-utama',
    category: 'Music & Culture',
    title: 'Pentas Utama: Live from Borneo to the Peninsula',
    subtitle: 'Sape recitals, dikir barat, Chinese orchestra & bharatanatyam',
    description:
      'Experience the full breadth of Malaysian artistry on our main stage—opening with kompang and silat before evening acoustic sets and our Saturday headline concert.',
    timeWindow: '12:00–21:00 BST',
    image: GENERATED_IMAGES.culturalStage,
    alt: 'Musician playing a hand-carved wooden Sarawakian sape lute on a softly lit twilight stage with woven songket backdrop',
  },
  {
    id: 'satay-grill',
    category: 'Culinary Craft',
    title: 'Smoke, charcoal & Kajang-style satay',
    subtitle: 'Hand-fanned embers and family recipes passed across generations',
    description:
      'As our Festival Director likes to say: if you can smell the satay from the station, we have done our job. Watch chapters go head-to-head in Sunday’s live Masak-masak battle.',
    timeWindow: 'All Weekend · Live Cook-Off Sun 14:00',
    image: GENERATED_IMAGES.satayGrill,
    alt: 'Close-up of marinated Malaysian satay skewers grilling over glowing red charcoal embers beside a woven bamboo fan',
  },
  {
    id: 'kampung-kids',
    category: 'Families & Craft',
    title: 'Kampung Kids: Wau Bulan, congkak & batik',
    subtitle: 'Hands-on heritage workshops for under-12s (free admission)',
    description:
      'Children paint wax-resist batik, learn traditional congkak strategies, and build their own filigree Wau Bulan moon kites ahead of Sunday’s midday meadow competition.',
    timeWindow: '11:00–17:30 BST · Competition Sun 12:30',
    image: GENERATED_IMAGES.wauCraft,
    alt: 'Handmade traditional Malaysian Wau Bulan moon kite with intricate crimson, gold and navy paper filigree resting on sunlit park grass',
  },
  {
    id: 'pasar-malam',
    category: 'Evening Market',
    title: 'Pasar Malam under twilight rattan lanterns',
    subtitle: 'When the sun dips, Riverside Fields glows until lights out',
    description:
      'From 18:00 the avenue transforms into a Malaysian night market with warm festoon lights, late-evening snacks, and Sunday’s closing lantern walk along the river.',
    timeWindow: '18:00–21:00 BST · Lantern Walk Sun 19:30',
    image: GENERATED_IMAGES.pasarMalam,
    alt: 'Evening outdoor night market avenue illuminated by warm festoon lights and woven rattan lanterns under a deep twilight sky',
  },
];

export const RANTAU_CONTENT = {
  demoNotice: 'Demo content — fictional organisation',
  about: {
    name: 'Rantau UK',
    fullName: 'Malaysian Diaspora Network UK',
    fullNameMalay: 'Rangkaian Anak Rantau Malaysia UK',
    founded: 1998,
    basedIn: 'London, with chapters across the UK',
    tagline: 'Far from home, close at heart.',
    nameMeaning:
      "To 'merantau' is to leave home to find your way in the world. 'Anak rantau' are the people who do it — and in the UK, there are tens of thousands of us.",
    summary:
      'Rantau UK is a volunteer-run network that connects Malaysians living in Britain: students, families, professionals and the 42 community associations they belong to.',
    description:
      'We started as six students sharing news by email. Today we link campus societies and regional associations from Aberdeen to Plymouth, run a welfare helpline, match new arrivals with buddies, and throw the biggest Malaysian festival in Europe every summer. Everything we do is run by volunteers, and everyone with a connection to Malaysia is welcome.',
    keyFacts: [
      { value: '1998', label: 'founded in London' },
      { value: '42', label: 'affiliated associations' },
      { value: '7', label: 'regional chapters' },
      { value: '5,800+', label: 'registered members' },
      { value: '100%', label: 'volunteer-run' },
    ] as KeyFact[],
    chapters: [
      {
        name: 'London & South East',
        hubCities: 'London, Brighton, Oxford, Reading',
        associations: 11,
        focus: 'Festival Rantau host chapter, postgraduate circles & young professionals.',
      },
      {
        name: 'Midlands',
        hubCities: 'Birmingham, Nottingham, Coventry, Leicester',
        associations: 7,
        focus: 'Family weekends, kuih workshops & university freshers welcomes.',
      },
      {
        name: 'North West',
        hubCities: 'Manchester, Liverpool, Lancaster',
        associations: 6,
        focus: 'Community sports leagues, open houses & Arrival Buddy hubs.',
      },
      {
        name: 'Yorkshire & North East',
        hubCities: 'Leeds, Sheffield, York, Newcastle',
        associations: 5,
        focus: 'Student mentorship, first-winter orientation & mamak socials.',
      },
      {
        name: 'Scotland',
        hubCities: 'Glasgow, Edinburgh, Aberdeen, St Andrews',
        associations: 6,
        focus: 'Annual community iftars, Ceilidh & Joget nights, Highland trips.',
      },
      {
        name: 'Wales',
        hubCities: 'Cardiff, Swansea, Bangor',
        associations: 3,
        focus: 'NHS & healthcare peer network, welfare helpline coordination.',
      },
      {
        name: 'South West',
        hubCities: 'Bristol, Bath, Exeter, Plymouth',
        associations: 4,
        focus: 'East Malaysian cultural showcases, family picnics & creative talks.',
      },
    ] as ChapterInfo[],
  },
  history: {
    intro: 'From a mailing list to a nationwide network, in 28 years.',
    milestones: [
      {
        year: 1998,
        title: 'A kitchen table in Bloomsbury',
        body: "Six Malaysian postgraduate students start a mailing list to share news about Hari Raya prayers, cheap flights home and spare rooms. One of them suggests the name 'Rantau'.",
        era: 'Founding',
        image: GENERATED_IMAGES.history1998,
        imageAlt: 'Late-1990s Bloomsbury student desk with vintage airmail envelopes, a CRT monitor, and a mug of teh tarik beside a rainy London window',
        photoCaption: 'Bloomsbury, London · Autumn 1998',
      },
      {
        year: 2001,
        title: 'The first Festival Rantau',
        body: '300 people squeeze into a borrowed church hall in north London for nasi lemak, a karaoke machine and a homemade wau display.',
        era: 'First Gathering',
        image: GENERATED_IMAGES.history2001,
        imageAlt: 'Candid early-2000s gathering in a north London church hall with banana-leaf nasi lemak, bunting, and a handmade Wau Bulan kite on the wall',
        photoCaption: 'North London community hall · Summer 2001',
      },
      {
        year: 2006,
        title: 'From London to the whole UK',
        body: 'Associations in Manchester, Birmingham and Glasgow join. Rantau becomes a network of associations rather than a single club.',
        era: 'Nationwide',
        image: GENERATED_IMAGES.history2006,
        imageAlt: 'Malaysian students and community organisers greeting each other outside a Victorian red-brick British train station',
        photoCaption: 'Regional chapters unite across Britain · 2006',
      },
      {
        year: 2012,
        title: 'The welfare desk opens',
        body: 'After helping a student through a family emergency, volunteers set up a helpline and a small hardship fund. Both are still running today.',
        era: 'Care & Support',
        image: GENERATED_IMAGES.history2012,
        imageAlt: 'Caring Malaysian volunteer taking a late-evening helpline call at a warmly lit desk with a mug of tea and open notebook',
        photoCaption: 'Volunteer welfare helpline rota · Est. 2012',
      },
      {
        year: 2017,
        title: 'Arrival Buddy scheme',
        body: 'Every new Malaysian student who signs up is paired with someone who has already been through their first British winter.',
        era: 'Mentorship',
        image: GENERATED_IMAGES.history2017,
        imageAlt: 'Two smiling Malaysian university students meeting on an autumn British railway platform with a suitcase and warm scarf',
        photoCaption: 'Autumn university arrivals · Since 2017',
      },
      {
        year: 2020,
        title: 'Rantau@Home',
        body: 'With the festival cancelled by the pandemic, the team moves everything online. 9,000 people watch the virtual Malam Rantau from their living rooms.',
        era: 'Resilience',
        image: GENERATED_IMAGES.history2020,
        imageAlt: 'Cosy UK living room during 2020 with a laptop showing a joyful Malaysian video call celebration beside plates of kuih and rendang',
        photoCaption: 'Virtual Malam Rantau · 9,000 live viewers',
      },
      {
        year: 2023,
        title: '25 years and a bigger field',
        body: 'For its 25th anniversary Festival Rantau moves outdoors to Riverside Fields and welcomes 6,000 visitors.',
        era: 'Silver Jubilee',
        image: GENERATED_IMAGES.history2023,
        imageAlt: 'Wide golden-hour shot of an outdoor Malaysian food and cultural festival along a London riverside park with colourful canopies',
        photoCaption: '25th anniversary at Riverside Fields · 6,000 visitors',
      },
      {
        year: 2026,
        title: '42 associations and counting',
        body: 'Rantau UK now links 42 associations in 7 regional chapters, and is building a new website to welcome the next generation of anak rantau.',
        era: 'Today',
        image: GENERATED_IMAGES.history2026,
        imageAlt: 'Multigenerational group of Malaysians in the UK smiling warmly together along the River Thames in London',
        photoCaption: '42 associations across 7 UK chapters · 2026',
      },
    ] as Milestone[],
  },
  visionMission: {
    vision:
      'A Britain where every Malaysian feels at home, and every home has a little Malaysia in it.',
    mission:
      'To connect, support and celebrate Malaysians across the UK, so no one has to find their way alone.',
    commitments: [
      {
        index: '1',
        title: 'Connect',
        body: 'Link every campus society and regional association into one network.',
      },
      {
        index: '2',
        title: 'Support',
        body: 'Make sure no Malaysian in the UK faces a crisis alone.',
      },
      {
        index: '3',
        title: 'Celebrate',
        body: 'Keep every festival, language and tradition of Malaysia alive here.',
      },
      {
        index: '4',
        title: 'Give back',
        body: 'Help members build careers and contribute in the UK and back home.',
      },
    ] as Commitment[],
    values: [
      {
        name: 'Muhibbah',
        meaning: 'Goodwill across every race, faith and state.',
        originNote: 'Harmony in shared belonging',
      },
      {
        name: 'Gotong-royong',
        meaning: 'We get things done together, as volunteers.',
        originNote: 'Mutual effort without hierarchy',
      },
      {
        name: 'Hormat',
        meaning: 'Respect for each other and for our host country.',
        originNote: 'Dignity, warmth and neighbourliness',
      },
    ] as ValueItem[],
  },
  committee: {
    term: '2025–2027',
    intro: 'Elected by member associations at the 2025 AGM for the 2025–2027 term. Every role is unpaid.',
    members: [
      {
        name: 'Haris Iskandar',
        initials: 'HI',
        role: 'President',
        hometown: 'Kuala Lumpur',
        ukBase: 'London',
        regionGroup: 'London & South',
        bio: 'Civil engineer, in the UK since 2009. Joined as an Arrival Buddy and never left.',
        quote: 'Every one of us was new here once.',
        patternSeed: 1,
      },
      {
        name: 'Tan Mei Ling',
        initials: 'TM',
        role: 'Vice President',
        hometown: 'Ipoh',
        ukBase: 'Birmingham',
        regionGroup: 'Midlands & North',
        bio: 'Pharmacist and mother of two. Built the Midlands family programme from scratch.',
        quote: 'Our kids should grow up knowing where their kuih comes from.',
        patternSeed: 2,
      },
      {
        name: 'Kavitha Ramasamy',
        initials: 'KR',
        role: 'Secretary-General',
        hometown: 'Klang',
        ukBase: 'Manchester',
        regionGroup: 'Midlands & North',
        bio: 'Solicitor who keeps 42 associations talking to each other.',
        quote: 'A network is only as strong as its group chat.',
        patternSeed: 3,
      },
      {
        name: 'Adam Zulkifli',
        initials: 'AZ',
        role: 'Treasurer',
        hometown: 'Kota Bharu',
        ukBase: 'Glasgow',
        regionGroup: 'Scotland & Wales',
        bio: "Accountant and the man behind Scotland's community iftars.",
        quote: 'Every pound we raise goes back to the community.',
        patternSeed: 4,
      },
      {
        name: 'Siti Hajar Kamal',
        initials: 'SH',
        role: 'Students & Youth Director',
        hometown: 'Johor Bahru',
        ukBase: 'Leeds',
        regionGroup: 'Midlands & North',
        bio: 'PhD researcher who now runs the Arrival Buddy scheme she once signed up to.',
        quote: 'Your first winter is easier with a friend.',
        patternSeed: 5,
      },
      {
        name: 'Daniel Wong Jun Hao',
        initials: 'DW',
        role: 'Welfare Director',
        hometown: 'Penang',
        ukBase: 'Cardiff',
        regionGroup: 'Scotland & Wales',
        bio: 'NHS nurse who organises the volunteer helpline rota.',
        quote: 'Nobody should have to call home at 3am because they had no one here.',
        patternSeed: 6,
      },
      {
        name: 'Arvin Raj Selvam',
        initials: 'AR',
        role: 'Festival Director',
        hometown: 'Melaka',
        ukBase: 'London',
        regionGroup: 'London & South',
        bio: 'Event producer who has run Festival Rantau since 2021.',
        quote: "If you can smell the satay from the station, we've done our job.",
        patternSeed: 7,
      },
      {
        name: 'Jessica Anak Linggi',
        initials: 'JL',
        role: 'Partnerships & Comms Director',
        hometown: 'Kuching',
        ukBase: 'Bristol',
        regionGroup: 'London & South',
        bio: 'Marketing manager from Sarawak who makes sure East Malaysia is always on the stage.',
        quote: "Malaysia doesn't stop at the South China Sea.",
        patternSeed: 8,
      },
    ] as CommitteeMember[],
  },
  flagshipEvent: {
    name: 'Festival Rantau 2027',
    edition: '27th edition',
    tagline: 'A taste of all 13 states, in one London field.',
    dateDisplay: 'Sat 12 – Sun 13 June 2027',
    hours: '11:00–21:00 both days (UK time · Europe/London)',
    venue: 'Riverside Fields, London (fictional venue)',
    description:
      "Festival Rantau is the biggest Malaysian festival in Europe. For two days a London field turns into a kampung: a street of food stalls from every state, performers flown in from home, a kids' zone, careers talks and a pasar malam that runs until the lights go down. Everyone is welcome, Malaysian or not.",
    lastYear: [
      { value: '7,400', label: 'visitors in 2026' },
      { value: '58', label: 'food & craft stalls' },
      { value: '31', label: 'performances' },
      { value: '120', label: 'volunteers' },
    ] as KeyFact[],
    programme: [
      {
        id: 'saturday',
        shortLabel: 'Saturday 12 June',
        day: 'Saturday 12 June 2027',
        items: [
          { time: '11:00', title: 'Gates open and Jalan Makan starts serving', zone: 'Main Gate & Jalan Makan' },
          { time: '12:00', title: 'Opening ceremony with kompang and silat', zone: 'Pentas Utama' },
          { time: '14:00', title: 'Rantau Talks: building a career between two countries', zone: 'Rantau Talks Tent' },
          { time: '16:00', title: 'Sape and dance from Sarawak and Sabah', zone: 'Pentas Utama' },
          { time: '18:00', title: 'Pasar Malam opens under string lights', zone: 'Pasar Malam Promenade' },
          { time: '20:00', title: 'Headline concert', zone: 'Pentas Utama' },
        ],
      },
      {
        id: 'sunday',
        shortLabel: 'Sunday 13 June',
        day: 'Sunday 13 June 2027',
        items: [
          { time: '11:00', title: 'Gates open — family morning', zone: 'Riverside Fields' },
          { time: '12:30', title: 'Kampung Kids wau competition', zone: 'Kampung Kids Meadow' },
          { time: '14:00', title: 'Masak-masak: live cooking battle between chapters', zone: 'Jalan Makan Stage' },
          { time: '16:00', title: 'Chinese orchestra and bharatanatyam', zone: 'Pentas Utama' },
          { time: '19:30', title: 'Closing lantern walk', zone: 'Riverside Path' },
        ],
      },
    ] as ProgrammeDay[],
    tickets: [
      {
        id: 'early-bird',
        type: 'Early bird (until 31 Mar 2027)',
        note: 'Full day entry for 1 adult',
        priceLabel: '£8',
        unitPrice: 8,
      },
      {
        id: 'standard',
        type: 'Standard day pass',
        note: 'Full day entry from 1 April 2027',
        priceLabel: '£12',
        unitPrice: 12,
      },
      {
        id: 'family',
        type: 'Family pass (2 adults + 3 kids)',
        note: 'Includes Kampung Kids craft vouchers',
        priceLabel: '£30',
        unitPrice: 30,
      },
      {
        id: 'under-12',
        type: 'Under 12s',
        note: 'Free entry with an accompanying adult',
        priceLabel: 'Free',
        unitPrice: 0,
      },
    ] as TicketTier[],
  },
  testimonials: [
    {
      quote:
        'I landed in Leeds knowing nobody. Within a week my buddy had shown me the halal butcher and the best mamak in town.',
      name: 'Aina, 19',
      context: 'First-year student, Leeds (fictional)',
    },
    {
      quote:
        'Festival Rantau is the one weekend a year my kids hear Bahasa all day. It feels like balik kampung.',
      name: 'Ravi, 42',
      context: 'Parent, Manchester (fictional)',
    },
  ],
  getInvolved: [
    {
      id: 'join',
      title: 'Become a member',
      body: 'Free. Event updates and access to the welfare helpline.',
      cta: 'Join for free',
    },
    {
      id: 'volunteer',
      title: 'Volunteer',
      body: 'Help at the festival, mentor a student or join the helpline rota.',
      cta: 'Sign up to volunteer',
    },
    {
      id: 'affiliate',
      title: 'Affiliate your association',
      body: 'Campus or regional group? Join the network.',
      cta: 'Register a society',
    },
    {
      id: 'partner',
      title: 'Partner with us',
      body: 'Sponsor the festival or a community programme.',
      cta: 'Enquire about sponsorship',
    },
  ],
  contact: {
    email: 'hello@rantau-uk.example',
    festivalEmail: 'festival@rantau-uk.example',
    helpline: '+44 20 0000 0000 (sample number)',
    address: '[Sample] 12 Example Street, London WC1A 0AA',
    social: [
      { platform: 'Instagram', handle: '@rantau_uk_demo', href: '#' },
      { platform: 'TikTok', handle: '@rantau_uk_demo', href: '#' },
      { platform: 'Facebook', handle: 'Rantau UK (demo)', href: '#' },
      { platform: 'LinkedIn', handle: 'rantau-uk-demo', href: '#' },
    ],
  },
  footerText:
    "© 2027 Rantau UK — a fictional organisation created for the WEB '26 hackathon. Demo content only.",
} as const;
