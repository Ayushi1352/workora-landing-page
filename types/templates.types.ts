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
  url: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  logoLightWidth: number;
  logoLightHeight: number;
  contactItems: ContactItem[];
}

export interface FooterData {
  description: string;
  quickLinksTitle: string;
  contactTitle: string;
  socialLinks: SocialLink[];
  copyrightText: string;
  motto: string[];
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

export interface IconCard {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface HeroData {
  id: string;
  titleTop: string;
  titleAccent: string;
  titleBottom: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  image: string;
  imageAlt: string;
}

export interface AboutData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  badge: {
    value: string;
    label: string;
  };
  features: IconCard[];
}

export interface StatItem {
  id: string;
  icon: string;
  value: string;
  label: string;
}

export interface ImpactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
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

export interface ServicesData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  swipeHint: string;
  previousLabel: string;
  nextLabel: string;
  items: ServiceItem[];
}

export interface WhyData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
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

export interface ProcessData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  steps: ProcessStep[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface TeamData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  members: TeamMember[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  stars: number;
}

export interface TestimonialsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  rating: number;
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

export interface FaqData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: FaqItem[];
}

export interface ContactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  image: string;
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
