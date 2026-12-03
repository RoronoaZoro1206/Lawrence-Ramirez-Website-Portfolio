import type { SVGProps } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  CircleAlert,
  Code2,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  Eye,
  Fingerprint,
  FolderGit2,
  GraduationCap,
  Landmark,
  Layers,
  LoaderCircle,
  Mail,
  MapPin,
  Menu,
  Moon,
  RefreshCw,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  SunMedium,
  Terminal,
  Search,
  Wrench,
  X,
} from 'lucide-react';

export type IconName =
  | 'arrow-up-right'
  | 'arrow-down'
  | 'arrow-up'
  | 'code'
  | 'asterisk'
  | 'sun'
  | 'moon'
  | 'github'
  | 'external'
  | 'terminal'
  | 'layers'
  | 'database'
  | 'cpu'
  | 'check'
  | 'copy'
  | 'location'
  | 'git'
  | 'eye'
  | 'landmark'
  | 'fingerprint'
  | 'briefcase'
  | 'graduation-cap'
  | 'send'
  | 'alert-circle'
  | 'loader'
  | 'mail'
  | 'shield'
  | 'sparkles'
  | 'star'
  | 'refresh'
  | 'search'
  | 'server'
  | 'smartphone'
  | 'wrench'
  | 'menu'
  | 'x';

// Official GitHub vector mark
function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

// Asterisk / Spark mark
function AsteriskIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7" />
    </svg>
  );
}

export function Icon({
  name,
  className = '',
  size = 20,
  strokeWidth = 1.75,
}: {
  name: IconName;
  className?: string;
  size?: number;
  strokeWidth?: number;
}) {
  const commonProps = {
    className: `icon ${className}`.trim(),
    size,
    strokeWidth,
    'aria-hidden': true,
  };

  switch (name) {
    case 'code':
      return <Code2 {...commonProps} />;
    case 'arrow-up-right':
      return <ArrowUpRight {...commonProps} />;
    case 'arrow-down':
      return <ArrowDown {...commonProps} />;
    case 'arrow-up':
      return <ArrowUp {...commonProps} />;
    case 'asterisk':
      return <AsteriskIcon className={`icon ${className}`.trim()} width={size} height={size} />;
    case 'sun':
      return <SunMedium {...commonProps} />;
    case 'moon':
      return <Moon {...commonProps} />;
    case 'github':
      return <GithubIcon className={`icon ${className}`.trim()} width={size} height={size} />;
    case 'external':
      return <ExternalLink {...commonProps} />;
    case 'terminal':
      return <Terminal {...commonProps} />;
    case 'layers':
      return <Layers {...commonProps} />;
    case 'database':
      return <Database {...commonProps} />;
    case 'cpu':
      return <Cpu {...commonProps} />;
    case 'check':
      return <CheckCircle2 {...commonProps} />;
    case 'copy':
      return <Copy {...commonProps} />;
    case 'location':
      return <MapPin {...commonProps} />;
    case 'git':
      return <FolderGit2 {...commonProps} />;
    case 'eye':
      return <Eye {...commonProps} />;
    case 'landmark':
      return <Landmark {...commonProps} />;
    case 'fingerprint':
      return <Fingerprint {...commonProps} />;
    case 'briefcase':
      return <Briefcase {...commonProps} />;
    case 'graduation-cap':
      return <GraduationCap {...commonProps} />;
    case 'send':
      return <Send {...commonProps} />;
    case 'alert-circle':
      return <CircleAlert {...commonProps} />;
    case 'loader':
      return <LoaderCircle {...commonProps} />;
    case 'mail':
      return <Mail {...commonProps} />;
    case 'shield':
      return <ShieldCheck {...commonProps} />;
    case 'sparkles':
      return <Sparkles {...commonProps} />;
    case 'star':
      return <Star {...commonProps} />;
    case 'refresh':
      return <RefreshCw {...commonProps} />;
    case 'search':
      return <Search {...commonProps} />;
    case 'server':
      return <Server {...commonProps} />;
    case 'smartphone':
      return <Smartphone {...commonProps} />;
    case 'wrench':
      return <Wrench {...commonProps} />;
    case 'menu':
      return <Menu {...commonProps} />;
    case 'x':
      return <X {...commonProps} />;
    default:
      return <Sparkles {...commonProps} />;
  }
}

// Re-export Lucide components for direct use in rich layouts
export {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  CircleAlert,
  Code2,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  Eye,
  Fingerprint,
  FolderGit2,
  GraduationCap,
  Landmark,
  Layers,
  LoaderCircle,
  Mail,
  MapPin,
  Moon,
  Search,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  SunMedium,
  Terminal,
  Wrench,
  X,
};
