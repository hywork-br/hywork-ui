import * as React from "react";
import {
  ArrowRight, Award, BookOpen, Briefcase, Building2, Calendar, Check, CheckCircle2, Circle, Clock, Download, Factory, FileText,
  Flag, Gem, Globe, Handshake, Heart, Home, Lightbulb, Link as LinkIcon, Leaf, Mail, MapPin, Package, Phone, Quote, Rocket,
  Settings, ShieldCheck, Smile, Sparkles, Star, Store, Target, ThumbsUp, Trophy, TrendingUp, Truck, User, Users, Watch, Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Os ícones que os elementos do construtor sabem desenhar, pelo nome gravado na prop (`"check"`).
 * Lista fechada de propósito: importar a biblioteca inteira pesaria no portal. Ícone novo é uma linha aqui.
 */
export const BLOCK_ICONS: Readonly<Record<string, LucideIcon>> = {
  "arrow-right": ArrowRight, award: Award, "book-open": BookOpen, briefcase: Briefcase, building: Building2, calendar: Calendar,
  check: Check, "check-circle": CheckCircle2, circle: Circle, clock: Clock, download: Download, factory: Factory,
  "file-text": FileText, flag: Flag, gem: Gem, globe: Globe, handshake: Handshake, heart: Heart, home: Home,
  lightbulb: Lightbulb, link: LinkIcon, leaf: Leaf, mail: Mail, "map-pin": MapPin, package: Package, phone: Phone,
  quote: Quote, rocket: Rocket, settings: Settings, "shield-check": ShieldCheck, smile: Smile, sparkles: Sparkles,
  star: Star, store: Store, target: Target, "thumbs-up": ThumbsUp, trophy: Trophy, "trending-up": TrendingUp,
  truck: Truck, user: User, users: Users, watch: Watch, zap: Zap,
};

export const BLOCK_ICON_NAMES = Object.keys(BLOCK_ICONS);

/** Ícone próprio: URL de SVG absoluta (`https://…`) ou do próprio site (`/…`), terminada em `.svg` (aceita `?query`). */
export const isSvgIconUrl = (name?: string): name is string => !!name && /^(https:\/\/|\/(?!\/)).*\.svg(\?[^\s]*)?$/i.test(name);

export interface BlockIconProps extends React.SVGAttributes<SVGElement> {
  /** O nome do ícone em `BLOCK_ICON_NAMES` ou a URL de um SVG próprio (`isSvgIconUrl`). Outro valor ou vazio não desenha nada. */
  name?: string;
  size?: number;
}

/**
 * Ícone de um elemento do construtor, decorativo (o texto ao lado diz o que é).
 * O SVG próprio é desenhado por máscara sobre `currentColor`, então assume a cor do elemento.
 */
export function BlockIcon({ name, size = 20, ...props }: BlockIconProps) {
  if (isSvgIconUrl(name)) {
    const mask = `url("${encodeURI(name)}") center / contain no-repeat`;
    return (
      <span
        aria-hidden="true"
        data-icon-url
        className={props.className}
        style={{ display: "inline-block", flexShrink: 0, width: size, height: size, backgroundColor: "currentColor", mask, WebkitMask: mask, ...(props.style as React.CSSProperties) }}
      />
    );
  }
  const Icon = name ? BLOCK_ICONS[name] : undefined;
  return Icon ? <Icon width={size} height={size} aria-hidden="true" {...props} /> : null;
}
