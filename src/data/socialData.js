// src/data/socialData.js
// Curated profile metadata and latest 9 items for Instagram (@prof.quetzal)
// and YouTube (@Dr.Huitzil).

import igAvatar from '@/assets/social/instagram/profile.jpg';
import outdoorPortraitReintro from '@/assets/social/instagram/outdoorprotrait-reintro.mp4';
import quetzalImg from '@/assets/social/instagram/quetzal.webp';
import mindMeltNimbus from '@/assets/social/instagram/mindmeltnimbus.mp4';
import trailcam1 from '@/assets/social/instagram/trailcam1.mp4';
import trailcam2 from '@/assets/social/instagram/trailcam2.jpg';
import orangeMoon from '@/assets/social/instagram/orangemoon.mp4';
import hangingPot1 from '@/assets/social/instagram/hangingpot1.mp4';
import hangingPot2 from '@/assets/social/instagram/hangingpot2.webp';
import hangingPot3 from '@/assets/social/instagram/hangingpot3.webp';
import dusk1 from '@/assets/social/instagram/dusksideprofile1.webp';
import dusk2 from '@/assets/social/instagram/dusksideprofile2.webp';
import dusk3 from '@/assets/social/instagram/dusksideprofile3.webp';
import dusk4 from '@/assets/social/instagram/dusksideprofile4.webp';
import dusk5 from '@/assets/social/instagram/dusksideprofile5.webp';
import dusk6 from '@/assets/social/instagram/dusksideprofile6.webp';
import dusk7 from '@/assets/social/instagram/dusksideprofile7.webp';
import benchImg from '@/assets/social/instagram/bench.webp';
import writeinImg from '@/assets/social/instagram/writein.webp';

export const socialProfiles = {
  instagram: {
    id: 'instagram',
    platform: 'Instagram',
    tag: 'INSTAGRAM // PUBLIC_GRID',
    handle: '@prof.quetzal',
    displayName: 'Iván',
    monogram: 'PQ',
    avatar: igAvatar,
    url: 'https://www.instagram.com/prof.quetzal/',
    ctaUrl: 'https://www.instagram.com/prof.quetzal/',
    ctaLabel: 'FOLLOW',
    bio: 'Explorador · Alquimista — "Late con fuerza, corazón mío"',
    stats: [
      { label: 'POSTS', value: '42' },
      { label: 'FOLLOWERS', value: '278' },
      { label: 'FOLLOWING', value: '227' },
    ],
    items: [
      {
        id: 'DdDdOSwtG4Z',
        type: 'reel',
        title: 'Outdoor Portrait Reel',
        category: 'Portraits & Self-Expression',
        date: 'Sep 08, 2026',
        url: 'https://www.instagram.com/prof.quetzal/reel/DdDdOSwtG4Z/',
        media: [
          {
            kind: 'video',
            src: outdoorPortraitReintro,
            previewTime: 2,
            alt: 'Outdoor portrait reel of Iván',
          },
        ],
      },
      {
        id: 'DEV3c-zSixw',
        type: 'photo',
        title: 'Quetzalcoatl & Pyramid',
        category: 'Mesoamerican Digital Art',
        date: 'Jan 02, 2025',
        url: 'https://www.instagram.com/prof.quetzal/p/DEV3c-zSixw/',
        media: [
          {
            kind: 'image',
            src: quetzalImg,
            alt: 'Digital artwork of Quetzalcoatl coiled around a Mesoamerican pyramid',
          },
        ],
      },
      {
        id: 'DD821wDxAg4',
        type: 'reel',
        title: 'Mind Melt × Flying Nimbus',
        category: 'Collab w/ @mind.melt_',
        date: 'Dec 23, 2024',
        url: 'https://www.instagram.com/mind.melt_/reel/DD821wDxAg4/',
        media: [
          {
            kind: 'video',
            src: mindMeltNimbus,
            alt: 'Mind Melt collaboration gameplay reel on Flying Nimbus',
          },
        ],
      },
      {
        id: 'DDL2yNqxO4u',
        type: 'carousel',
        title: 'Trail Cam — Wild Canid',
        category: 'Wildlife Photography',
        date: 'Dec 04, 2024',
        url: 'https://www.instagram.com/prof.quetzal/p/DDL2yNqxO4u/',
        media: [
          {
            kind: 'video',
            src: trailcam1,
            alt: 'Trail camera video clip of a wild canid',
          },
          {
            kind: 'image',
            src: trailcam2,
            alt: 'Trail camera still photograph',
          },
        ],
      },
      {
        id: 'C96nRt0xOEu',
        type: 'reel',
        title: 'Orange Moon & Palms',
        category: 'Night Sky Cinematography',
        date: 'Jul 26, 2024',
        url: 'https://www.instagram.com/prof.quetzal/reel/C96nRt0xOEu/',
        media: [
          {
            kind: 'video',
            src: orangeMoon,
            alt: 'Nighttime reel of an orange full moon behind palm silhouettes',
          },
        ],
      },
      {
        id: 'C6mqV80PiKc',
        type: 'carousel',
        title: 'Hanging Pothos Study',
        category: 'Botanical & Patio Light',
        date: 'May 05, 2024',
        url: 'https://www.instagram.com/prof.quetzal/p/C6mqV80PiKc/',
        media: [
          {
            kind: 'video',
            src: hangingPot1,
            alt: 'Hanging pothos plant swaying in patio breeze',
          },
          {
            kind: 'image',
            src: hangingPot2,
            alt: 'Hanging pothos study photo 2',
          },
          {
            kind: 'image',
            src: hangingPot3,
            alt: 'Hanging pothos study photo 3',
          },
        ],
      },
      {
        id: 'CqPcjaHOBIF',
        type: 'carousel',
        title: 'Dusk Side-Profile',
        category: 'Portraits & Style',
        date: 'Mar 25, 2023',
        url: 'https://www.instagram.com/prof.quetzal/p/CqPcjaHOBIF/',
        media: [
          { kind: 'image', src: dusk1, alt: 'Dusk portrait slide 1' },
          { kind: 'image', src: dusk2, alt: 'Dusk portrait slide 2' },
          { kind: 'image', src: dusk3, alt: 'Dusk portrait slide 3' },
          { kind: 'image', src: dusk4, alt: 'Dusk portrait slide 4' },
          { kind: 'image', src: dusk5, alt: 'Dusk portrait slide 5' },
          { kind: 'image', src: dusk6, alt: 'Dusk portrait slide 6' },
          { kind: 'image', src: dusk7, alt: 'Dusk portrait slide 7' },
        ],
      },
      {
        id: 'CnXouKqSlor',
        type: 'photo',
        title: 'Teal Bench & Bouquet',
        category: 'Portraits & Color Study',
        date: 'Jan 13, 2023',
        url: 'https://www.instagram.com/prof.quetzal/p/CnXouKqSlor/',
        media: [
          {
            kind: 'image',
            src: benchImg,
            alt: 'Portrait seated on a teal metal park bench holding flowers',
          },
        ],
      },
      {
        id: 'Cj9Ppj0pYsp',
        type: 'photo',
        title: 'Greenfield Write-In',
        category: 'Civic & Community',
        date: 'Oct 20, 2022',
        url: 'https://www.instagram.com/prof.quetzal/p/Cj9Ppj0pYsp/',
        media: [
          {
            kind: 'image',
            src: writeinImg,
            alt: 'Greenfield write-in campaign graphic and portrait',
          },
        ],
      },
    ],
  },
  youtube: {
    id: 'youtube',
    platform: 'YouTube',
    tag: 'YOUTUBE // CHANNEL_VIDEOS',
    handle: '@Dr.Huitzil',
    displayName: 'Dr. Huitzil',
    monogram: 'DH',
    url: 'https://www.youtube.com/@Dr.Huitzil',
    ctaUrl: 'https://www.youtube.com/@Dr.Huitzil?sub_confirmation=1',
    ctaLabel: 'SUBSCRIBE',
    bio: 'Filming, editing practice, and creative video essays made for the love of creating.',
    stats: [
      { label: 'SUBSCRIBERS', value: '62' },
      { label: 'VIDEOS', value: '30' },
      { label: 'TOTAL VIEWS', value: '2.4K+' },
    ],
    items: [
      {
        id: 'POSXNmpqeTQ',
        title: 'A Reintroduction',
        duration: '3:26',
        views: '69 views',
        date: '2mo ago',
        url: 'https://www.youtube.com/watch?v=POSXNmpqeTQ',
      },
      {
        id: '_iSLPm6hasI',
        title: 'Testfootage1',
        duration: '5:21',
        views: '46 views',
        date: '8mo ago',
        url: 'https://www.youtube.com/watch?v=_iSLPm6hasI',
      },
      {
        id: 'Bz2mDPFy5fE',
        title: 'a lossless thing',
        duration: '0:33',
        views: '30 views',
        date: '8mo ago',
        url: 'https://www.youtube.com/watch?v=Bz2mDPFy5fE',
      },
      {
        id: 'isRrzWTgFMc',
        title: 'To be or not to be... an American Idiot',
        duration: '21:45',
        views: '65 views',
        date: '3y ago',
        url: 'https://www.youtube.com/watch?v=isRrzWTgFMc',
      },
      {
        id: '4uuO8cui__s',
        title: 'Joyboy Has Returned || Week 2',
        duration: '8:27',
        views: '78 views',
        date: '3y ago',
        url: 'https://www.youtube.com/watch?v=4uuO8cui__s',
      },
      {
        id: '3vRZpFLcadA',
        title: 'What do I want? || Week 1',
        duration: '19:44',
        views: '84 views',
        date: '3y ago',
        url: 'https://www.youtube.com/watch?v=3vRZpFLcadA',
      },
      {
        id: 'oZCRbDLwAq0',
        title: 'Phones are the downfall of humanity',
        duration: '8:59',
        views: '1K views',
        date: '3y ago',
        url: 'https://www.youtube.com/watch?v=oZCRbDLwAq0',
      },
      {
        id: 'PSMYVtJMSE4',
        title: 'Mis Pensamientos',
        duration: '2:21',
        views: '40 views',
        date: '4y ago',
        url: 'https://www.youtube.com/watch?v=PSMYVtJMSE4',
      },
      {
        id: 'h3iM4dUDoCk',
        title: 'Sitting At The Literal Edge Of A Cliff',
        duration: '10:01',
        views: '45 views',
        date: '4y ago',
        url: 'https://www.youtube.com/watch?v=h3iM4dUDoCk',
      },
    ],
  },
};
