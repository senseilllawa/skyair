import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  ChevronUp,
  ExternalLink,
  Shield,
  Award,
  Globe,
  Plane,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Badge } from "@/shared/ui/badge";
import { Separator } from "@/shared/ui/separator";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubscribed(true);
    setIsLoading(false);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const services = [
    { name: "Flight Booking", href: "/flights", icon: Plane },
    { name: "Hotel Reservations", href: "/hotels", icon: MapPin },
    { name: "Discount Club", href: "/discount-club", icon: Award },
    { name: "Priority Boarding", href: "/priority-boarding", icon: Shield },
  ];

  const quickLinks = [
    { name: "About Us", href: "/about-us" },
    { name: "Contact Support", href: "/support" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms & Conditions", href: "/terms" },
    { name: "Refund Policy", href: "/refund-policy" },
    { name: "Cookie Policy", href: "/cookies" },
  ];

  const paymentMethods = [
    { name: "VISA", verified: true },
    { name: "MasterCard", verified: true },
    { name: "Maestro", verified: false },
    { name: "UnionPay", verified: false },
    { name: "PayPal", verified: true },
    { name: "Apple Pay", verified: true },
  ];

  const socialLinks = [
    {
      icon: FaFacebookF,
      href: "https://facebook.com/myair",
      label: "Facebook",
      color: "hover:bg-blue-600",
    },
    {
      icon: FaInstagram,
      href: "https://instagram.com/myair",
      label: "Instagram",
      color: "hover:bg-pink-600",
    },
    {
      icon: FaTiktok,
      href: "https://tiktok.com/@myair",
      label: "TikTok",
      color: "hover:bg-gray-800",
    },
    {
      icon: FaTwitter,
      href: "https://twitter.com/myair",
      label: "Twitter",
      color: "hover:bg-blue-400",
    },
    {
      icon: FaLinkedinIn,
      href: "https://linkedin.com/company/myair",
      label: "LinkedIn",
      color: "hover:bg-blue-700",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-r from-purple-700 to-blue-600 text-white overflow-hidden">
      {/* Main Footer Content */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info & Newsletter */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <img
                    className="h-10 w-auto"
                    src="/mainlogo.png"
                    alt="MyAir Logo"
                  />
                  <div>
                    <h3 className="text-xl font-bold">MyAir</h3>
                    <p className="text-white/80 text-sm">Your Travel Partner</p>
                  </div>
                </div>
                <p className="text-white/90 text-sm leading-relaxed">
                  Discover the world with MyAir. We provide seamless travel
                  experiences with the best deals on flights, hotels, and more.
                </p>
              </div>

              {/* Newsletter Signup */}
              <div className="space-y-3">
                <h4 className="font-semibold text-white">Stay Updated</h4>
                {!isSubscribed ? (
                  <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                    <div className="flex gap-2">
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:bg-white/15"
                        required
                      />
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="bg-white text-purple-700 hover:bg-white/90 font-medium px-4 shrink-0"
                      >
                        {isLoading ? (
                          <div className="w-4 h-4 border-2 border-purple-700/30 border-t-purple-700 rounded-full animate-spin" />
                        ) : (
                          "Subscribe"
                        )}
                      </Button>
                    </div>
                    <p className="text-white/70 text-xs">
                      Get exclusive deals and travel tips
                    </p>
                  </form>
                ) : (
                  <div className="p-3 bg-green-500/20 border border-green-400/30 rounded-lg">
                    <p className="text-green-100 text-sm font-medium">
                      ✓ Successfully subscribed!
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Services */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Our Services</h3>
              <ul className="space-y-3">
                {services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <li key={service.name}>
                      <Link
                        to={service.href}
                        className="flex items-center gap-3 text-white/90 hover:text-white transition-colors group"
                      >
                        <Icon className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
                        <span className="group-hover:translate-x-1 transition-transform duration-200">
                          {service.name}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-white/90 hover:text-white transition-colors hover:translate-x-1 transform duration-200 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Contact Us</h3>
                <div className="space-y-3 text-sm">
                  <div className="space-y-1">
                    <p className="text-white/90 font-medium">
                      Nexvia Solutions LTD
                    </p>
                    <Badge
                      variant="outline"
                      className="border-white/30 text-white/90 text-xs"
                    >
                      Registered Company
                    </Badge>
                  </div>

                  <div className="flex items-start gap-3 group">
                    <MapPin className="w-4 h-4 text-white/70 mt-0.5 group-hover:text-white transition-colors" />
                    <a
                      href="https://www.google.com/maps?q=58B+Wimpole+Street,+London,+W1G+8YR"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/90 hover:text-white transition-colors flex items-center gap-1"
                    >
                      58B Wimpole Street, London, W1G 8YR
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="flex items-center gap-3 group">
                    <Phone className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
                    <a
                      href="tel:+442080404615"
                      className="text-white/90 hover:text-white transition-colors"
                    >
                      +44 20 8040 4615
                    </a>
                  </div>

                  <div className="flex items-center gap-3 group">
                    <Mail className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
                    <a
                      href="mailto:support@myair.com"
                      className="text-white/90 hover:text-white transition-colors"
                    >
                      support@myair.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="space-y-3">
                <h4 className="font-semibold text-white">Follow Us</h4>
                <div className="flex gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className={`p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-200 hover:scale-110 hover:-translate-y-1 ${social.color} group`}
                      >
                        <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-white/20" />

        {/* Bottom Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Legal Links */}
            <div className="flex flex-wrap gap-4 text-sm">
              {legalLinks.map((link, index) => (
                <div key={link.name} className="flex items-center gap-4">
                  <Link
                    to={link.href}
                    className="text-white/80 hover:text-white transition-colors hover:underline"
                  >
                    {link.name}
                  </Link>
                  {index < legalLinks.length - 1 && (
                    <span className="text-white/40">|</span>
                  )}
                </div>
              ))}
            </div>

            {/* Payment Methods */}
            <div className="space-y-2">
              <p className="text-white/80 text-sm font-medium">
                Secure Payments
              </p>
              <div className="flex flex-wrap gap-2">
                {paymentMethods.map((method) => (
                  <div
                    key={method.name}
                    className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-medium">{method.name}</span>
                    {method.verified && (
                      <Shield className="w-3 h-3 text-green-400" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Separator className="bg-white/20 my-6" />

          {/* Copyright & Back to Top */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4 text-white/70 text-sm">
              <p>© 2025 MyAir. All rights reserved.</p>
              <Badge
                variant="outline"
                className="border-white/30 text-white/70 text-xs"
              >
                <Globe className="w-3 h-3 mr-1" />
                Global Service
              </Badge>
            </div>

            <Button
              onClick={scrollToTop}
              variant="ghost"
              size="sm"
              className="text-white/80 hover:text-white hover:bg-white/10 self-start sm:self-auto"
            >
              <ChevronUp className="w-4 h-4 mr-2" />
              Back to Top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
