"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeMediumTitles"
        background="circleGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Dinner"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "radial-gradient",
      }}
      logoText="Dinner"
      description="Experience culinary perfection. Discover a symphony of flavors curated by world-class chefs in an atmosphere of refined elegance."
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
        {
          text: "Book Table",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-dining-tables-without-food_23-2150157811.jpg"
      imageAlt="Fine dining experience"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={true}
      title="Our Culinary Story"
      description="At Dinner, we believe that every meal should be a memorable experience. Founded on a passion for fresh, local ingredients and authentic techniques, we invite you to taste the essence of sophistication."
      bulletPoints={[
        {
          title: "Farm to Table",
          description: "Sourcing fresh produce daily.",
        },
        {
          title: "Artisanal Techniques",
          description: "Time-honored preparation methods.",
        },
        {
          title: "Warm Ambience",
          description: "Designed for intimate moments.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-chef-decorating-dish-after-cooking_329181-16141.jpg"
      imageAlt="Chef preparing dish"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          label: "Service",
          title: "World-Class Service",
          items: [
            "Professional waitstaff",
            "Sommelier on-site",
            "Table-side preparations",
          ],
        },
        {
          id: "f2",
          label: "Drinks",
          title: "Handcrafted Drinks",
          items: [
            "Exclusive wine cellar",
            "Craft cocktails",
            "Artisanal mocktails",
          ],
        },
        {
          id: "f3",
          label: "Menu",
          title: "Seasonal Menu",
          items: [
            "Fresh seasonal produce",
            "Daily Chef's specials",
            "Locally sourced meats",
          ],
        },
      ]}
      title="Exceptional Dining"
      description="Enjoy world-class service combined with exquisite culinary craftsmanship."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Signature Wagyu Steak",
          price: "$65",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-juicy-piece-kebab-with-cranberry-puree_651396-1445.jpg",
        },
        {
          id: "p2",
          name: "Truffle Infused Pasta",
          price: "$45",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-shrimp-teriyaki-sauce-served-with-fettuccini_140725-5180.jpg",
        },
        {
          id: "p3",
          name: "Deconstructed Chocolate Sphere",
          price: "$25",
          imageSrc: "http://img.b2bpic.net/free-photo/tart-with-profiteroles-top-with-whipped-cream_114579-64592.jpg",
        },
      ]}
      title="Signature Creations"
      description="Indulge in our most celebrated plates, crafted with passion."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="An absolute masterpiece of culinary art. The service and flavors were beyond anything I've experienced before. Truly a hidden gem."
      rating={5}
      author="Elena M."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/couple-having-lunch-together-restaurant_58466-16804.jpg",
          alt: "Elena M.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-friends-enjoying-time-together_23-2148395394.jpg",
          alt: "Mark R.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/group-friends-dining-out_23-2149187187.jpg",
          alt: "Sarah K.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-happy-young-bearded-man-trendy-hat-texting-messages-via-social-networks-browsing-internet-using-free-wifi-his-electronic-device-coffee-break-restaurant_273609-1934.jpg",
          alt: "James P.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/couple-having-lunch-together-restaurant_58466-16804.jpg",
          alt: "Lucy D.",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      text="Book your table today and elevate your dining standards."
      buttons={[
        {
          text: "Reserve Now",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/illuminated-fairy-lights-against-blurred-backdrop_23-2148056725.jpg"
      columns={[
        {
          title: "Location",
          items: [
            {
              label: "123 Gourmet Lane, NY",
              href: "#",
            },
          ],
        },
        {
          title: "Hours",
          items: [
            {
              label: "Mon-Sun: 5PM - 11PM",
              href: "#",
            },
          ],
        },
        {
          title: "Follow",
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "Facebook",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Dinner"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
