import hero_bg from "./hero_bg.png";
import hero_bgbottom from "./hero_bgbottom.png";
import hero_banner from "./hero_banner.png";
import tech_icon from "./tech_icon.svg";

import intel_logo from "./intel.svg";
import aws_logo from "./aws.svg";
import behance_logo from "./behance.svg";
import facebook_logo from "./facebook.svg";
import slack_logo from "./slack.svg";
import ibm_logo from "./ibm.svg";

// cards icons svgs
import alert_svg from "./hero_alert.svg";
import block_svg from "./hero_block.svg";
import i_i_svg from "./hero_i&i.svg";

// compliance section images
import compliance_icon from "./compliance_icon.svg";
import compliance_checkicon from "./compliance_checkicon.svg";
import compliance_banner from "./compliance_banner.png";

// faq icons
import faq_topicon from "./faq_icon.svg";
import faq_icon1 from "./faq_icon1.svg";
import faq_icon2 from "./faq_icon2.svg";
import faq_icon3 from "./faq_icon3.svg";

// footer icons
import footer_bg from './footer_bg.png';
import email_icon from "./email_icon.svg";
import email_icon2 from "./email_icon2.svg";
import twitter_icon from "./twitter_icon.svg";
import github_icon from "./github_icon.svg";
import gear_icon from "./gear_icon.svg";
import info_icon from "./info_icon.svg";

export const assets = {
  navbarData: {
    // logo: "/logo.svg",
    navLinks: [
      { label: "ABOUT", href: "/about" },
      { label: "OSQUERY", href: "/osquery" },
      { label: "DOCS", href: "/docs" },
    ],
    authLinks: [
      { label: "LOGIN", href: "/login" },
      { label: "CREATE ACCOUNT", href: "/signup", variant: "primary" },
    ],
  },

  heroSection: {
    bg: hero_bg,
    bg2: hero_bgbottom,
    banner: hero_banner,
    title: "Real-time Monitoring Your Infrastructure",
    description:
      "Manage applications, interrogate assets using SQL. Guarantee compliance.",
    buttons: [
      { text: "GET STARTED", variant: "primary", link: "/get-started" },
      { text: "CONTACT US", variant: "outline", link: "/contact" },
    ],
    techLogos: [
      { src: "/logos/vercel.svg", alt: "Vercel" },
      { src: "/logos/next.svg", alt: "Next.js" },
      { src: "/logos/github.svg", alt: "GitHub" },
      { src: "/logos/react.svg", alt: "React" },
    ],
  },

  featureCards: [
    {
      id: 1,
      icon: block_svg,
      title: "Block applications",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
      link: "/features/block-apps",
    },
    {
      id: 2,
      icon: i_i_svg,
      title: "Interrogate your infrastructure",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
      link: "/features/interrogate",
    },
    {
      id: 3,
      icon: alert_svg,
      title: "Set alerts",
      description:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.",
      link: "/features/alerts",
    },
  ],

  // complianceSection
  complianceSection: {
    icon: compliance_icon,
    checkicon: compliance_checkicon,
    title: "Get peace of mind, Knowing you can gurantee compliance",
    points: [
      "Get peace of mind, Knowing you can gurantee compliance",
      "Automatic whitelisting of applications",
      "It is a long established fact that a reader will be distracted by the readable content",
      "Full REST API for interrations",
    ],
    bottomNote1: "Get up and running in ",
    bottomLink: { text: "5 minutes." },
    bottomNote2: "No commitment",
    banner: compliance_banner,
  },

  // faq section
  faqSection: {
    faq_icon: faq_topicon,
    heading: "Frequently Asked Questions",
    subheading:
      "You can send an email with your questions and we’ll give you our answer",
    faqs: [
      {
        id: 1,
        icon: faq_icon1,
        question: "What is Zercurity?",
        answer:
          "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
      },
      {
        id: 2,
        icon: faq_icon2,
        question: "Who is Zercurity for?",
        answer:
          "The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using making it look English.",
      },
      {
        id: 3,
        icon: faq_icon3,
        question: "Is my data secure?",
        answer:
          "Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search infancy.",
      },
    ],
    button: {
      text: "SHOW MORE",
      link: "/faq",
    },
  },
  // tech section
  technologySection: {
    icon: tech_icon,
    title: "Zercurity Technology",
    stats: [
      {
        value: "100%",
        label: "SaaS Technology",
      },
      {
        value: "100,000",
        label: "Endpoints per tenant",
      },
      {
        value: "100+",
        label: "Threat intel sources",
      },
      {
        value: "124",
        label: "Active projects",
      },
      {
        value: "1,400+",
        label: "Built in queries",
      },
      {
        value: "200+",
        label: "Customers",
      },
    ],
  },

  sponsers: [
    { src: intel_logo, alt: "Intel" },
    { src: aws_logo, alt: "AWS" },
    { src: behance_logo, alt: "Behance" },
    { src: facebook_logo, alt: "Facebook" },
    { src: slack_logo, alt: "Slack" },
    { src: ibm_logo, alt: "IBM" },
  ],

  footerSection: {
    bg: footer_bg,
    icon: email_icon,
    icon2: email_icon2,
    title: "Stay updated!",
    placeholder: "Your email",
    buttonText: "SUBSCRIBE",
    socialIcons: [
      { src: twitter_icon, alt: "Twitter", link: "https://twitter.com" },
      { src: github_icon, alt: "GitHub", link: "https://github.com" },
      { src: gear_icon, alt: "Settings", link: "#" },
      { src: info_icon, alt: "Info", link: "#" },
    ],
    copyright: "©2023 Zercurity. All Rights Reserved.",
    contactEmail: "hello@zercurity.com",
  },
};
