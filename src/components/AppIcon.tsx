import React from 'react';
import {
  AntennaSignal,
  ArrowLeft,
  Book,
  Brain,
  Building,
  Calendar,
  ChatBubble,
  Check,
  Clock,
  Compass,
  Crown,
  Eye,
  Filter,
  FireFlame,
  Flower,
  Heart,
  HeartSolid,
  HelpCircle,
  Home,
  Lock,
  Mail,
  MapPin,
  Menu,
  NavArrowDown,
  NavArrowLeft,
  NavArrowRight,
  NavArrowUp,
  Package,
  Page,
  Pause,
  Phone,
  Pin,
  Planet,
  Play,
  Plus,
  Refresh,
  Search,
  SendDiagonal,
  Settings,
  ShareAndroid,
  ShieldCheck,
  SkipNext,
  Sparks,
  StarSolid,
  SunLight,
  ThumbsDown,
  ThumbsUp,
  Trash,
  User,
  Wallet,
  WarningTriangle,
  Xmark,
} from 'iconoir-react-native';

export type AppIconName =
  | 'home'
  | 'reports'
  | 'remedy'
  | 'bhagya'
  | 'profile'
  | 'menu'
  | 'clock'
  | 'chat'
  | 'search'
  | 'filter'
  | 'sparkles'
  | 'play'
  | 'pause'
  | 'heart'
  | 'heartSolid'
  | 'shield'
  | 'mail'
  | 'phone'
  | 'mapPin'
  | 'sun'
  | 'calendar'
  | 'compass'
  | 'user'
  | 'crown'
  | 'help'
  | 'chevronDown'
  | 'chevronUp'
  | 'chevronLeft'
  | 'chevronRight'
  | 'close'
  | 'lock'
  | 'pin'
  | 'warning'
  | 'check'
  | 'flame'
  | 'package'
  | 'refresh'
  | 'building'
  | 'star'
  | 'book'
  | 'skipForward'
  | 'ai'
  | 'send'
  | 'sensor'
  | 'settings'
  | 'planet'
  | 'lotus'
  | 'eye'
  | 'arrowLeft'
  | 'thumbsUp'
  | 'thumbsDown'
  | 'plus'
  | 'trash'
  | 'share'
  | 'wallet';

export type AppIconSize = 16 | 20 | 24 | 32 | 48;

interface AppIconProps {
  name: AppIconName;
  size?: AppIconSize;
  color?: string;
  strokeWidth?: number;
}

const ICON_MAP: Record<AppIconName, React.ComponentType<{ width?: number; height?: number; color?: string; strokeWidth?: number }>> = {
  home: Home,
  reports: Page,
  remedy: FireFlame,
  bhagya: Compass,
  profile: User,
  menu: Menu,
  clock: Clock,
  chat: ChatBubble,
  search: Search,
  filter: Filter,
  sparkles: Sparks,
  play: Play,
  pause: Pause,
  heart: Heart,
  heartSolid: HeartSolid,
  shield: ShieldCheck,
  mail: Mail,
  phone: Phone,
  mapPin: MapPin,
  sun: SunLight,
  calendar: Calendar,
  compass: Compass,
  user: User,
  crown: Crown,
  help: HelpCircle,
  chevronDown: NavArrowDown,
  chevronUp: NavArrowUp,
  chevronLeft: NavArrowLeft,
  chevronRight: NavArrowRight,
  close: Xmark,
  lock: Lock,
  pin: Pin,
  warning: WarningTriangle,
  check: Check,
  flame: FireFlame,
  package: Package,
  refresh: Refresh,
  building: Building,
  star: StarSolid,
  book: Book,
  skipForward: SkipNext,
  ai: Brain,
  send: SendDiagonal,
  sensor: AntennaSignal,
  settings: Settings,
  planet: Planet,
  lotus: Flower,
  eye: Eye,
  arrowLeft: ArrowLeft,
  thumbsUp: ThumbsUp,
  thumbsDown: ThumbsDown,
  plus: Plus,
  trash: Trash,
  share: ShareAndroid,
  wallet: Wallet,
};

export const AppIcon: React.FC<AppIconProps> = ({
  name,
  size = 24,
  color = '#2A211B',
  strokeWidth = 1.75,
}) => {
  const IconComponent = ICON_MAP[name];
  return <IconComponent width={size} height={size} color={color} strokeWidth={strokeWidth} />;
};
