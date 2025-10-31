"use client";

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Link as ScrollLink, Element } from 'react-scroll';
import { Moon, Sun } from 'lucide-react';
import { supabase } from '@/lib/supabase';


export default function Nataraj_Home() {

  const [darkMode, setDarkMode] = useState(false);
  const [reviews_cache, setReviews] = useState([
    { name: 'David', comment: 'Loved the Kathak sessions! Truly mesmerizing experience.', avatar: 'https://mxupnomzzbuyiejiljod.supabase.co/storage/v1/object/public/NatarajRandom/Dummy_Profile_Img.webp', rating: 4 },
    { name: 'Harry', comment: 'The instructor is super friendly and talented!', avatar: 'https://mxupnomzzbuyiejiljod.supabase.co/storage/v1/object/public/NatarajRandom/Dummy_Profile_Img.webp', rating: 5 },
    { name: 'Josh', comment: 'Amazing energy and vibe! Highly recommend to everyone.', avatar: 'https://mxupnomzzbuyiejiljod.supabase.co/storage/v1/object/public/NatarajRandom/Dummy_Profile_Img.webp', rating: 3 }
  ]);

  const [gallery_cache] = useState([
    'https://mxupnomzzbuyiejiljod.supabase.co/storage/v1/object/public/NatarajGallery/Abstract-Dance-Dummy.jpg',
    'https://mxupnomzzbuyiejiljod.supabase.co/storage/v1/object/public/NatarajGallery/bharata-natyam-dummy.jpg',
    'https://mxupnomzzbuyiejiljod.supabase.co/storage/v1/object/public/NatarajGallery/Western-Dance-Dummy.jpeg'
  ]);

  // Load gallery from Supabase Storage
  const [gallery, setGallery] = useState<string[]>([]);
  const [galleryError, setGalleryError] = useState<string | null>(null);
  const [galleryLoading, setGalleryLoading] = useState<boolean>(true);

  useEffect(() => {

    let mounted = true;
    const bucket = 'NatarajGallery';
    setGalleryLoading(true);
    setGalleryError(null);

    (async () => {
      try {
        const { data, error } = await supabase.storage.from(bucket).list('', { limit: 1000 });
        console.log('Storage list result:', { data, error });

        if (error) {
          if (mounted) setGalleryError(error.message);
          return;
        }
        if (!data || data.length === 0) {
          console.log('No data :', { data });
          if (mounted) setGallery([]); // empty folder or no permission
          return;
        }

        // public bucket: build public URLs
        const urls = data
          .map((file: any) => {
            const path = file.name ?? file.path;
            const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(path);
            return publicData?.publicUrl ?? null;
          })
          .filter(Boolean) as string[];

        if (mounted) setGallery(urls);
      } catch (err: any) {
        console.error('Unexpected storage error:', err);
        if (mounted) setGalleryError(err?.message || 'Unknown error');
      } finally {
        if (mounted) setGalleryLoading(false);
      }
    })();

    return () => { mounted = false; };

  }, []);



  const fadeIn = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const [menuOpen, setMenuOpen] = useState(false);

  // Typing effect state
  const fullTitle = "Welcome To Sharda Nritya Academy";
  const [typedIndex, setTypedIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (typedIndex < fullTitle.length) {
      const t = setTimeout(() => setTypedIndex(i => i + 1), 100); // adjust for speed
      return () => clearTimeout(t);
    }
  }, [typedIndex]);

  // blink cursor only while typing
  useEffect(() => {
    if (typedIndex >= fullTitle.length) return; // stop blinking once typing finished
    const c = setInterval(() => setShowCursor(s => !s), 500);
    return () => clearInterval(c);
  }, [typedIndex]);

  // hide cursor shortly after typing completes
  useEffect(() => {
    if (typedIndex < fullTitle.length) return;
    const hide = setTimeout(() => setShowCursor(false), 700); // adjust delay as desired
    return () => clearTimeout(hide);
  }, [typedIndex]);


  // Helper: initials for avatar fallback
  const getInitials = (name: string) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  // Helper: render star rating (pink filled stars)
  const renderStars = (rating: number) => {
    const max = 5;
    return Array.from({ length: max }).map((_, i) => {
      const filled = i < (rating || 0);
      return (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill={filled ? 'currentColor' : 'none'}
          stroke="currentColor"
          className={`w-4 h-4 ${filled ? 'text-pink-500' : 'text-pink-300'}`}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.8" d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
        </svg>
      );
    });
  };


  return (

    <main className={`${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-800'} scroll-smooth font-sans transition-colors duration-500`}>
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 w-full ${darkMode ? 'bg-gray-800' : 'bg-white/90'} backdrop-blur-md z-50 shadow-sm transition-colors duration-500`}>
        <div className="flex justify-between items-center px-4 sm:px-6 py-3 max-w-6xl mx-auto">
          <div className="flex items-center space-x-3">
            {/* Logo Img */}
            <a href="/" aria-label="Sharda Nritya Academy" className="flex items-center">
              <img src="https://mxupnomzzbuyiejiljod.supabase.co/storage/v1/object/public/NatarajRandom/SNALogoWithoutBackground.png" alt="Sharda Nritya Academy Logo" className="w-11 h-11 sm:w-13 sm:h-13 object-contain" />
              <span className="sr-only">Sharda Nritya Academy</span>
            </a>

            <h1 className="text-xl sm:text-2xl font-bold text-pink-600">Sharda Studios</h1>
          </div>
          <div className="hidden md:flex space-x-6 items-center">
            {['home', 'gallery', 'reviews', 'about', 'contact'].map((section) => (
              <ScrollLink key={section} to={section} smooth={true} duration={600} className="capitalize cursor-pointer hover:text-pink-500">
                {section}
              </ScrollLink>
            ))}
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-600">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
          <button className="md:hidden text-pink-600 focus:outline-none" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        </div>
        {menuOpen && (
          <div className={`md:hidden ${darkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-700'} shadow-inner border-t border-gray-200 flex flex-col items-center py-3`}>
            {['home', 'gallery', 'reviews', 'about', 'contact'].map((section) => (
              <ScrollLink
                key={section}
                to={section}
                smooth={true}
                duration={600}
                onClick={() => setMenuOpen(false)}
                className="capitalize py-2 hover:text-pink-600 w-full text-center"
              >
                {section}
              </ScrollLink>
            ))}
            <button onClick={() => setDarkMode(!darkMode)} className="mt-2 p-2 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-600">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        )}
      </nav>

      <main className="">
        {/* Home Section */}
        <Element name="home">
          <motion.section
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            className="pt-20 sm:pt-24 bg-gradient-to-b from-pink-100 to-transparent text-center"
          >
            {/* Heading (typing animation) */}
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mt-6 text-pink-600">
              {fullTitle.slice(0, typedIndex)}
              <span className="ml-1 text-pink-600">{showCursor ? '|' : '\u00A0'}</span>
            </h2>

            {/* Two-column layout: left 75% SVG, right 25% descriptive text */}
            <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* left: large SVG (75% on md+) */}
              <div className="w-full md:w-3/4 flex justify-center">
                <img
                  src="https://mxupnomzzbuyiejiljod.supabase.co/storage/v1/object/public/NatarajRandom/DanceImage1_backgroundRemove.png"
                  alt="Dance Illustration"
                  style={{ width: '80%', height: '80%', maxWidth: '700px', objectFit: 'contain' }}
                />
              </div>

              {/* right: descriptive text (25% on md+) */}
              <div className="w-full md:w-1/4 text-center md:text-left flex items-center">
                <p className={`text-base sm:text-lg md:text-md mb-5 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                  Where every step becomes an expression of art. Learn Classical, Kathak, Hip-Hop, and more with expert instructors.
                </p>
              </div>
            </div>

            {/* Join Now CTA */}
            {/* <div className="mt-8">
              <a href="#contact" className="bg-pink-600 text-white px-5 py-3 rounded-full hover:bg-pink-700 transition text-sm sm:text-base">Join Now</a>
            </div> */}
          </motion.section>
        </Element>

        {/* Gallery Section */}
        <Element name="gallery">
          <motion.section variants={fadeIn} initial="hidden" whileInView="show" className="pb-10 sm:py-6 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-pink-600 mb-5 sm:mb-6">Gallery</h2>

            {/* Show vertical scrollbar only when content exceeds two rows. */}
            <div className="max-h-[32rem] sm:max-h-[36rem] md:max-h-[40rem] overflow-y-auto px-4 sm:px-6 pt-6 pb-6 sm:pt-8 sm:pb-8 max-w-6xl mx-auto scrollbar-thin scrollbar-thumb-pink-300 scrollbar-track-pink-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 justify-items-center">
                {galleryLoading && <p className="col-span-full text-center font-bold text-pink-300">Loading images...</p>}
                {galleryError && <p className="col-span-full text-center text-red-500">{galleryError}</p>}

                {/* Fallback to cache if no images from Supabase storage */}
                {!galleryLoading && !galleryError && gallery.length === 0 && gallery_cache.map((item, index) => (
                  <div key={`fallback-wrap-${index}`} className="group">
                    <motion.div
                      key={`fallback-${index}`}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.18 }}
                      className="rounded-2xl shadow-md overflow-hidden relative transition-transform duration-200 group-hover:z-10
                                 w-[200px] h-[200px] md:w-[250px] md:h-[250px] lg:w-[350px] lg:h-[350px]"
                    >
                      <img src={item} alt={`Dance ${index}`} className="w-full h-full object-cover block" />
                    </motion.div>
                  </div>
                ))}

                {/* Gallery items from Supabase storage */}
                {!galleryLoading && !galleryError && gallery.length > 0 && gallery.map((item, index) => (
                  <div key={`wrap-${index}`} className="group">
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.18 }}
                      className="rounded-2xl shadow-md overflow-hidden relative transition-transform duration-200 group-hover:z-10
                                 w-[200px] h-[200px] md:w-[300px] md:h-[250px] lg:w-[350px] lg:h-[300px]"
                    >
                      <img src={item} alt={`Dance ${index}`} className="w-full h-full object-cover block" />
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        </Element>

        {/* Testimonial Section */}
        <Element name="reviews">
          <motion.section
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            className="py-6 sm:py-10 rounded-lg text-center relative mx-12 sm:mx-10 mt-4"
            style={{
              borderTop: '5px solid #ec4899',
              borderBottom: '5px solid #ec4899'
            }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-pink-600 mb-8">Testimonials</h2>

            {/* Grid: 1 column on small (3 rows), 3 columns on md+ (one row of 3). Card sizes: 250x250 (small), 400x400 (md+) */}
            <div className="max-w-6xl mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center">
                {reviews_cache.map((r, i) => (
                  <div
                    key={i}
                    className={`bg-gradient-to-b ${darkMode ? 'from-gray-700 to-white' : 'from-pink-100 to-white'} dark:from-pink-600 dark:to-pink-700
                                w-[200px] h-[200px] md:w-[250px] md:h-[250px] lg:w-[350px] lg:h-[350px]
                                p-4 md:p-6 rounded-lg shadow-md flex flex-col items-center justify-between`}
                  >
                    {/* avatar (top, centered) */}
                    <div className="mt-1">
                      <div className="w-12 h-12 md:w-20 md:h-20 rounded-full bg-white dark:bg-pink-700 flex items-center justify-center text-white text-sm md:text-lg font-semibold shadow-md overflow-hidden">
                        {r.avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={r.avatar} alt={r.name} className="w-full h-full object-cover" />
                        ) : (
                          <span>{getInitials(r.name)}</span>
                        )}
                      </div>
                    </div>

                    {/* name + comment (center) */}
                    <div className="px-2 flex-grow flex flex-col items-center justify-center text-center overflow-hidden">
                      <h3 className="font-semibold text-sm md:text-lg mb-2 text-gray-700 dark:text-gray-100">{r.name}</h3>
                      <p className="text-gray-700 dark:text-gray-100 text-xs md:text-base leading-tight md:leading-relaxed overflow-auto">
                        {r.comment}
                      </p>
                    </div>

                    {/* rating at bottom center */}
                    <div className="mb-2">
                      <div className="flex space-x-1">
                        {renderStars(r.rating ?? 5)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        </Element>

        {/* About Section */}
        <Element name="about">
          <motion.section variants={fadeIn} initial="hidden" whileInView="show" className="py-16 sm:py-20 text-center px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-pink-600 mb-6">About Us</h2>
            <p className={`max-w-2xl mx-auto mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'} dark:text-gray-100 text-sm sm:text-base md:text-lg`}>
              Sharda Studios is a premier dance academy offering world-class training in Classical, Kathak, Hip-Hop, and other prominant styles. Located in the heart of Melbourne, Victoria. We aim to nurture creativity and confidence through dance.
            </p>
            <div className="flex justify-center">
              <iframe className="w-full max-w-3xl h-56 sm:h-64 md:h-80 rounded-2xl shadow" src="https://www.google.com/maps?q=Melbourne%2C%20Victoria&output=embed" allowFullScreen></iframe>
            </div>
          </motion.section>
        </Element>

        {/* Contact Section */}
        <Element name="contact">
          <motion.section
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            className={`py-10 sm:py-14 text-center px-4 sm:px-6 rounded-lg ${darkMode ? 'bg-gray-800 text-gray-100' : 'bg-pink-100 text-gray-800'}`}
          >
            <i className={`fa-solid fa-address-card text-xl text-pink-600`} aria-hidden="true" />
            <h2 className={`text-2xl sm:text-3xl font-bold mb-3 text-pink-600`}>Contact Us</h2>
            <div className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-3 mb-3">
              {[
                { href: 'https://www.instagram.com/shardanrityaacademy?igsh=MWs5Z3BtZWZra21iNQ==', icon: 'fa-instagram', label: 'Instagram' },
                { href: 'https://www.facebook.com/share/19v651hUJx/?mibextid=wwXIfr', icon: 'fa-facebook', label: 'Facebook' },
              ].map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 transition-colors duration-150 focus:outline-none focus:text-pink-600 active:text-pink-600 hover:text-pink-600 text-sm sm:text-base ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}
                >
                  <i className={`fa-brands ${s.icon} text-pink-600`} aria-hidden="true" />
                  <span className="align-middle">{s.label}</span>
                </a>
              ))}
            </div>
            <p className={`${darkMode ? 'text-gray-300' : 'text-sm sm:text-base md:text-lg'} hover:text-pink-600 gap-2`}><i className="fa-solid fa-envelope text-pink-600" aria-hidden="true"></i>  Shardanrityaacademy@gmail.com</p>
          </motion.section>
        </Element>

        {/* Footer */}
        <footer className={`${darkMode ? 'bg-gray-900 text-pink-600' : 'bg-pink-600 text-white'} text-center py-4 text-sm sm:text-base`}>
          © {new Date().getFullYear()} Sharda Studios. All Rights Reserved.
        </footer>
      </main>
    </main>
  );
}
