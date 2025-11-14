
import { 
  User, 
  Heart, 
  Users, 
  Briefcase, 
  HelpCircle, 
  Sparkles,
  Brain,
  Compass,
  Eye,
  Zap,
  Moon,
  Sun,
  LucideIcon
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  self: Brain,        // تناقضات الذات - دماغ يرمز للتفكير الداخلي
  thought: Eye,       // تناقضات الفكر - عين ترمز للإدراك
  social: Users,      // تناقضات العلاقات - مجموعة
  ambition: Zap,      // تناقضات الطموح - برق يرمز للقوة
  time: Compass,      // تناقضات الزمن - بوصلة ترمز للتوجه
  emotion: Heart,     // تناقضات الروح - قلب
};

interface CategoryIconProps {
  icon: string;
  className?: string;
}

export function CategoryIcon({ icon, className = "h-6 w-6" }: CategoryIconProps) {
  const Icon = iconMap[icon] || Brain;
  return <Icon className={className} />;
}
