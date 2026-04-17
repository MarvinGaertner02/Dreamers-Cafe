import { useState } from "react";
import { motion, type Easing } from "framer-motion";
import { MapPin, Clock, Phone, ExternalLink, Users, CalendarDays, Send, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-coffee.jpg";
import beansImage from "@/assets/coffee-beans.jpg";
import drinkImage from "@/assets/coffee-drink.jpg";
import ReservationForm from "@/components/ReservationForm";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as Easing } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <div>
            <span className="font-display text-xl font-semibold tracking-tight text-foreground">Dreamers</span>
            <span className="text-muted-foreground text-sm ml-2 font-body">by Bohnenmeister</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-body text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">Über uns</a>
            <a href="#hours" className="hover:text-foreground transition-colors">Öffnungszeiten</a>
            <a href="#reservation" className="hover:text-foreground transition-colors">Reservierung</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Kontakt</a>
          </div>
          <a
            href="#reservation"
            className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Tisch reservieren
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-screen flex items-end">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Dreamers Café Interieur" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
        </div>
        <motion.div
          className="relative z-10 container mx-auto px-6 pb-20 md:pb-28"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.p variants={fadeUp} className="text-coffee-cream/80 font-body text-sm tracking-[0.3em] uppercase mb-4">
            Specialty Coffee · Chemnitz
          </motion.p>
          <motion.h1 variants={fadeUp} className="font-display text-5xl md:text-7xl lg:text-8xl font-medium text-coffee-cream leading-[0.95] mb-6">
            Dreamers
          </motion.h1>
          <motion.p variants={fadeUp} className="text-coffee-cream/70 font-body text-lg md:text-xl max-w-md">
            Specialty Coffee by Bohnenmeister. Ein Ort zum Träumen, Genießen und Ankommen.
          </motion.p>
          <motion.div variants={fadeUp} className="flex items-center gap-2 mt-8 text-coffee-cream/60 text-sm font-body">
            <MapPin size={14} />
            <span>Brühl 73, 09111 Chemnitz</span>
            <span className="mx-2">·</span>
            <span className="text-coffee-gold">★ 4,8</span>
            <span>(93 Bewertungen)</span>
          </motion.div>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <motion.div
            className="grid md:grid-cols-2 gap-16 items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <p className="text-muted-foreground text-sm tracking-[0.2em] uppercase mb-4 font-body">Über uns</p>
              <h2 className="font-display text-3xl md:text-5xl font-medium leading-tight mb-6 text-foreground">
                Wo Kaffeekunst auf Gemütlichkeit trifft
              </h2>
              <p className="text-muted-foreground font-body leading-relaxed mb-6">
                Im Herzen von Chemnitz vereinen wir die Leidenschaft für erstklassigen Specialty Coffee 
                mit einer einladenden Atmosphäre. Jede Tasse wird mit Sorgfalt zubereitet — von handverlesenen 
                Bohnen bis zur perfekten Latte Art.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed">
                Ob alleine zum Lesen, mit Freunden zum Plaudern oder zum entspannten Arbeiten — 
                Dreamers ist euer Rückzugsort im Alltag. 10–20 € pro Person für ein unvergessliches Erlebnis.
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              <img
                src={beansImage}
                alt="Specialty Coffee Bohnen"
                className="rounded-lg object-cover w-full aspect-[3/4]"
                loading="lazy"
                width={800}
                height={800}
              />
              <img
                src={drinkImage}
                alt="Latte Art Cappuccino"
                className="rounded-lg object-cover w-full aspect-[3/4] mt-8"
                loading="lazy"
                width={800}
                height={800}
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Hours */}
      <section id="hours" className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <Clock className="mx-auto mb-4 text-accent" size={28} />
              <h2 className="font-display text-3xl md:text-4xl font-medium mb-12 text-foreground">Öffnungszeiten</h2>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-4 font-body text-lg">
              {[
                { day: "Montag", time: "11:00 – 17:00" },
                { day: "Dienstag", time: "Geschlossen", closed: true },
                { day: "Mittwoch", time: "11:00 – 17:00" },
                { day: "Donnerstag", time: "11:00 – 17:00" },
                { day: "Freitag", time: "11:00 – 17:00 · 18:00 – 21:00" },
                { day: "Samstag", time: "10:00 – 17:00 · 18:00 – 21:00" },
                { day: "Sonntag", time: "10:00 – 17:00 · 18:00 – 21:00" },
              ].map((item) => (
                <div
                  key={item.day}
                  className="flex justify-between items-center py-3 border-b border-border last:border-0"
                >
                  <span className="text-foreground font-medium">{item.day}</span>
                  <span className={item.closed ? "text-accent" : "text-muted-foreground"}>
                    {item.time}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Reservation */}
      <section id="reservation" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <CalendarDays className="mx-auto mb-4 text-accent" size={28} />
              <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-3">Tisch reservieren</h2>
              <p className="text-muted-foreground font-body">Sichert euch euren Platz — kostenlos und unverbindlich.</p>
            </motion.div>
            <motion.div variants={fadeUp}>
              <ReservationForm />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Map & Contact */}
      <section id="contact" className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl font-medium mb-12 text-foreground text-center">
              So findet ihr uns
            </motion.h2>

            {/* Google Maps */}
            <motion.div variants={fadeUp} className="rounded-xl overflow-hidden mb-16 shadow-lg">
              <iframe
                title="Dreamers by Bohnenmeister Standort"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2519.8!2d12.9197!3d50.8366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a745dc5f4f4a1d%3A0x0!2sBr%C3%BChl%2073%2C%2009111%20Chemnitz!5e0!3m2!1sde!2sde!4v1700000000000"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </motion.div>

            <motion.div variants={fadeUp} className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto text-center">
              <div className="flex flex-col items-center gap-3">
                <MapPin className="text-accent" size={22} />
                <p className="font-body text-foreground font-medium">Adresse</p>
                <p className="font-body text-muted-foreground text-sm">Brühl 73<br />09111 Chemnitz</p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <Phone className="text-accent" size={22} />
                <p className="font-body text-foreground font-medium">Telefon</p>
                <a href="tel:015679617043" className="font-body text-muted-foreground text-sm hover:text-foreground transition-colors">
                  015679 617043
                </a>
              </div>
              <div className="flex flex-col items-center gap-3">
                <ExternalLink className="text-accent" size={22} />
                <p className="font-body text-foreground font-medium">Instagram</p>
                <a
                  href="https://instagram.com/bohnenmeister.dreamers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-muted-foreground text-sm hover:text-foreground transition-colors flex items-center gap-1"
                >
                  @bohnenmeister.dreamers <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-muted-foreground">
            © 2025 Dreamers by Bohnenmeister. Alle Rechte vorbehalten.
          </p>
          <a
            href="https://bohnenmeister.de"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            bohnenmeister.de <ExternalLink size={12} />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Index;
