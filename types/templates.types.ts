export interface ThemeFonts {
  primary: string;
  heading: string;
  accent: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  icon: string;
  lang: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  /** empty when the item is information only (opening hours) */
  url: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  name: string;
  tagline: string;
  logo: string;
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
  socialLinks: SocialLink[];
}

export interface FooterData {
  description: string;
  quickLinksTitle: string;
  servicesTitle: string;
  servicesUrl: string;
  contactTitle: string;
  copyrightText: string;
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

/** Title split around the words shown in the italic serif ("Strategic" + "HR Solutions" + "for Your …") */
export interface SplitTitle {
  titleTop: string;
  titleAccent: string;
  titleBottom?: string;
}

export interface IconCard {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface HeroData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  callLabel: string;
  images: {
    portrait: string;
    portraitAlt: string;
    top: string;
    topAlt: string;
    bottom: string;
    bottomAlt: string;
  };
  trust: {
    avatars: string[];
    value: string;
    text: string;
  };
  card: {
    value: string;
    label: string;
  };
}

export interface AboutData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  badge: {
    value: string;
    label: string;
  };
  features: IconCard[];
  buttonText: string;
  buttonUrl: string;
}

export interface StatItem {
  id: string;
  icon: string;
  value: string;
  label: string;
}

export interface ImpactData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  image: string;
  stats: StatItem[];
}

export interface ServiceItem {
  id: string;
  title: string;
  text: string;
  image: string;
}

export interface ServicesData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  swipeHint: string;
  previousLabel: string;
  nextLabel: string;
  items: ServiceItem[];
}

export interface WhyData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  quote: string;
  since: {
    label: string;
    year: string;
    text: string;
  };
  features: IconCard[];
}

export interface ProcessStep {
  id: string;
  number: string;
  icon: string;
  title: string;
  text: string;
}

export interface ProcessData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  steps: ProcessStep[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface TeamData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  members: TeamMember[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface TestimonialsData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  ratingValue: string;
  ratingText: string;
  previousLabel: string;
  nextLabel: string;
  showLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  help: {
    image: string;
    label: string;
    title: string;
    text: string;
    buttonText: string;
    buttonUrl: string;
  };
  items: FaqItem[];
}

export interface ContactData extends SplitTitle {
  id: string;
  label: string;
  description: string;
  image: string;
  promises: IconCard[];
  form: {
    title: string;
    titleAccent: string;
    description: string;
  };
}

export interface FormField {
  label: string;
  placeholder: string;
  required: boolean;
}

export interface ContactFormData {
  fields: {
    firstName: FormField;
    lastName: FormField;
    phone: FormField;
    email: FormField;
    message: FormField;
  };
  button: string;
  sending: string;
  note: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface HRConsultancyTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
  };
  categories: {
    HRConsultancy: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        About?: Variants<AboutData>;
        Impact?: Variants<ImpactData>;
        Services?: Variants<ServicesData>;
        Why?: Variants<WhyData>;
        Process?: Variants<ProcessData>;
        Team?: Variants<TeamData>;
        Testimonials?: Variants<TestimonialsData>;
        Faq?: Variants<FaqData>;
        Contact?: Variants<ContactData>;
        ContactForm?: Variants<ContactFormData>;
      };
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}
