import { FaAmazon, FaDribbble, FaAirbnb, FaApple, FaBriefcase } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { SiFigma } from 'react-icons/si';

const LOGOS = {
  amazon: { Icon: FaAmazon, bg: '#111', color: '#fff' },
  google: { Icon: FcGoogle, bg: '#fff', color: undefined },
  dribbble: { Icon: FaDribbble, bg: '#ea4c89', color: '#fff' },
  figma: { Icon: SiFigma, bg: '#222', color: '#fff' },
  airbnb: { Icon: FaAirbnb, bg: '#ff5a5f', color: '#fff' },
  apple: { Icon: FaApple, bg: '#111', color: '#fff' },
};

const FALLBACK = { Icon: FaBriefcase, bg: 'var(--surface-2)', color: 'var(--text)' };

export default function CompanyLogo({ logo, company }) {
  const { Icon, bg, color } = LOGOS[logo] ?? FALLBACK;
  return (
    <div className="job-logo" style={{ backgroundColor: bg, color }} role="img" aria-label={`${company} logo`}>
      <Icon size={24} aria-hidden="true" focusable="false" />
    </div>
  );
}
