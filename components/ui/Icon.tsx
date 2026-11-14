import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaStar, FaYoutube } from "react-icons/fa";
import {
  LuArrowRight,
  LuAward,
  LuCheck,
  LuChevronLeft,
  LuChevronRight,
  LuClipboardCheck,
  LuClock,
  LuFileText,
  LuHandshake,
  LuHeartHandshake,
  LuLock,
  LuMail,
  LuMapPin,
  LuMenu,
  LuMessagesSquare,
  LuMoveHorizontal,
  LuPhone,
  LuPlus,
  LuQuote,
  LuRocket,
  LuShieldCheck,
  LuSmile,
  LuSparkles,
  LuTarget,
  LuTrendingUp,
  LuUserCheck,
  LuUsers,
  LuX,
} from "react-icons/lu";

// Every icon the site can use, by the name templates.json stores. A new icon is added here once.
const icons: Record<string, IconType> = {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaStar,
  FaYoutube,
  LuArrowRight,
  LuAward,
  LuCheck,
  LuChevronLeft,
  LuChevronRight,
  LuClipboardCheck,
  LuClock,
  LuFileText,
  LuHandshake,
  LuHeartHandshake,
  LuLock,
  LuMail,
  LuMapPin,
  LuMenu,
  LuMessagesSquare,
  LuMoveHorizontal,
  LuPhone,
  LuPlus,
  LuQuote,
  LuRocket,
  LuShieldCheck,
  LuSmile,
  LuSparkles,
  LuTarget,
  LuTrendingUp,
  LuUserCheck,
  LuUsers,
  LuX,
};

type Props = {
  name: string;
  className?: string;
  // Line thickness of the outline icons (Lu); the filled Fa icons keep their own shape.
  strokeWidth?: number;
};

export const Icon = ({ name, className, strokeWidth = 1.8 }: Props) => {
  const Component = icons[name] ?? LuSparkles;
  return <Component className={className} strokeWidth={name.startsWith("Fa") ? undefined : strokeWidth} aria-hidden="true" />;
};
