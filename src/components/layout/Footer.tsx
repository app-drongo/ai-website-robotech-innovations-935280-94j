'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Facebook, Twitter, Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'RoboTech Innovations',
  tagline:
    'Pioneering the future of robotics through intelligent automation and innovative solutions.',
  copyright: '© 2024 RoboTech Innovations. All rights reserved.',
  logoUrl:
    'https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/f824d06d3f4184c92c39f5d74bdf8a29.svg',
  logoAlt: 'RoboTech Innovations Logo',

  // Company Links
  companyLinks: [
    { title: 'About Us', href: '/about' },
    { title: 'Our Technology', href: '/technology' },
    { title: 'Careers', href: '/careers' },
    { title: 'Contact', href: '/contact' },
  ],

  // Solutions Links
  solutionLinks: [
    { title: 'Industrial Automation', href: '/solutions/industrial' },
    { title: 'Healthcare Robotics', href: '/solutions/healthcare' },
    { title: 'Smart Manufacturing', href: '/solutions/manufacturing' },
  ],

  // Legal Links
  legalLinks: [
    { title: 'Privacy Policy', href: '/privacy' },
    { title: 'Terms of Service', href: '/terms' },
  ],

  // Contact Info
  contactInfo: [
    { type: 'email', value: 'hello@robotech.com', href: 'mailto:hello@robotech.com' },
    { type: 'phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { type: 'address', value: '123 Innovation Drive, Tech Valley, CA 94025', href: '#' },
  ],

  // Social Links
  socialLinks: [
    { platform: 'linkedin', href: 'https://linkedin.com/company/robotech' },
    { platform: 'twitter', href: 'https://twitter.com/robotech' },
    { platform: 'github', href: 'https://github.com/robotech' },
    { platform: 'facebook', href: 'https://facebook.com/robotech' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      window.open(href, href.startsWith('http') ? '_blank' : '_self');
    } else {
      navigate(href);
    }
  };

  return (
    <footer id="footer" className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src={config.logoUrl}
                  alt={config.logoAlt}
                  width={120}
                  height={48}
                  className="h-10 md:h-12 w-auto object-contain"
                  data-editable-src="logoUrl"
                />
              </div>
              <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
                <span data-editable="tagline">{config.tagline}</span>
              </p>

              {/* Contact Information */}
              <div className="space-y-3">
                {config.contactInfo.map((contact, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm">
                    <div className="text-primary">
                      {idx === 0 && <Mail className="h-4 w-4" />}
                      {idx === 1 && <Phone className="h-4 w-4" />}
                      {idx === 2 && <MapPin className="h-4 w-4" />}
                    </div>
                    <Button
                      variant="link"
                      className="h-auto p-0 text-muted-foreground hover:text-foreground"
                      onClick={() => handleLinkClick(contact.href)}
                      data-editable-href={`contactInfo[${idx}].href`}
                      data-href={contact.href}
                    >
                      <span data-editable={`contactInfo[${idx}].value`}>{contact.value}</span>
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="link"
                      className="h-auto p-0 text-muted-foreground hover:text-foreground"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Solutions Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Solutions</h3>
              <ul className="space-y-3">
                {config.solutionLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="link"
                      className="h-auto p-0 text-muted-foreground hover:text-foreground"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`solutionLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`solutionLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            <span data-editable="copyright">{config.copyright}</span>
          </p>

          {/* Legal Links & Social */}
          <div className="flex items-center gap-6">
            {/* Legal Links */}
            <div className="flex items-center gap-4">
              {config.legalLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="link"
                  className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
                  onClick={() => handleLinkClick(link.href)}
                  data-editable-href={`legalLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`legalLinks[${idx}].title`}>{link.title}</span>
                </Button>
              ))}
            </div>

            <Separator orientation="vertical" className="h-4 bg-border" />

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {config.socialLinks.map((social, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground hover:bg-accent"
                  onClick={() => handleLinkClick(social.href)}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                >
                  {idx === 0 && <Linkedin className="h-4 w-4" />}
                  {idx === 1 && <Twitter className="h-4 w-4" />}
                  {idx === 2 && <Github className="h-4 w-4" />}
                  {idx === 3 && <Facebook className="h-4 w-4" />}
                  <span className="sr-only">
                    <span data-editable={`socialLinks[${idx}].platform`}>{social.platform}</span>
                  </span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
