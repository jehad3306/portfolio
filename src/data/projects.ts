import thBrobyggere from '../assets/chat.jpg';
import thAdaptive from '../assets/play1.jpg';
import thNidaa from '../assets/nidaa/01-countdown.png';
import thShot from '../assets/target.jpg';
import thSorted from '../assets/sorted_work.jpg';
import thOakroot from '../assets/oak3.jpg';

export const projects = [
  { href: '/brobyggere', name: 'Brobyggere', blurb: 'HR and booking platform, in daily use', image: thBrobyggere, alt: 'A rebuilt screen from the Brobyggere platform' },
  { href: '/adaptive-difficulty', name: 'Adaptive difficulty', blurb: 'A game that reads its player', image: thAdaptive, pos: '50% 20%', alt: 'Gameplay from the adaptive difficulty study' },
  { href: '/nidaa', name: 'Nidaa', blurb: 'Android app, live on Google Play', image: thNidaa, pos: '50% 23%', alt: 'The Nidaa app counting down to the next prayer' },
  { href: '/shot-detection', name: 'Shot detection', blurb: 'Computer vision in Python', image: thShot, pos: '50% 50%', alt: 'A target with detected shots marked' },
  { href: '/sorted', name: 'Sorted', blurb: 'Desktop app for sorting video', image: thSorted, alt: 'The Sorted app screen' },
  { href: '/oakroot', name: 'Oakroot', blurb: 'My own web studio', image: thOakroot, alt: "Oakroot's three services: website, logo and Google profile" },
];
