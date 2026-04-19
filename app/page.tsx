"use client";
import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, PawPrint, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
  "I'm always watching over you!",
  "Stay for a bit… don't disappear",
  "Be honest… you care about me?",
  "Figured you might be a little bored… so here's something to fix that",
  "Ever had any queries about me? Ask away!",
  "You said you like dogs over cats, so I just wanted to show you how cute dogs can be too!",
];

export default function FelineCheerApp() {
  const [dogImage, setDogImage] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  
  // Hydration fix states
  const [mounted, setMounted] = useState(false);
  const [positions, setPositions] = useState<number[]>([]);

  const fetchNewDog = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://dog.ceo/api/breeds/image/random');
      const data = await res.json();
      setDogImage(data.message);
      setMessage(messages[Math.floor(Math.random() * messages.length)]);
    } catch (error) {
      console.error("Failed to fetch image", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Generate random positions only on the client
    setPositions([...Array(6)].map(() => Math.random() * 100));
    setMounted(true);
    fetchNewDog();
  }, []);

  return (
    <main className="min-h-screen bg-[#FFF0F5] relative overflow-hidden flex items-center justify-center p-6 font-sans">
      
      {/* Background Hearts - Only render when mounted to prevent Hydration Error */}
      <div className="absolute inset-0 pointer-events-none">
        {mounted && positions.map((leftPos, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-10vh", opacity: [0, 0.5, 0] }}
            transition={{ duration: 12, repeat: Infinity, delay: i * 2 }}
            className="absolute text-pink-200"
            style={{ left: `${leftPos}%` }}
          >
            <Heart size={40} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-sm"
      >
        <div className="backdrop-blur-2xl bg-white/80 border border-white/50 rounded-[3rem] shadow-2xl shadow-rose-200/50 overflow-hidden">
          
          {/* Custom Header */}
          <div className="pt-10 pb-4 px-6 text-center">
            <h1 className="text-2xl font-black text-pink-600 tracking-tighter uppercase flex items-center justify-center gap-2">
              MY CUTIE FELINE <Heart className="fill-pink-500 text-pink-500" size={24} />
            </h1>
            <p className="text-pink-400/80 text-xs font-bold mt-1 tracking-widest uppercase">
              You said you like dogs over cats, so I just wanted to show you how cute dogs can be too!
            </p>
          </div>

          {/* Dog Image Section */}
          <div className="px-8">
            <div className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-pink-50 shadow-inner group border-4 border-white">
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div 
                    key="loader"
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <RefreshCcw className="animate-spin text-pink-300" size={32} />
                  </motion.div>
                ) : (
                  <motion.img
                    key={dogImage}
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    src={dogImage}
                    alt="Cute Dog"
                    className="w-full h-full object-cover transition-all duration-700"
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Personal Message Section */}
          <div className="p-8 pt-6">
            <div className="bg-gradient-to-br from-pink-50 to-white border border-pink-100 rounded-3xl p-5 shadow-sm mb-6 min-h-[100px] flex items-center justify-center text-center">
              <p className="text-gray-700 font-semibold italic text-md leading-relaxed">
                "{message}"
              </p>
            </div>

            {/* Interaction Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={fetchNewDog}
              disabled={loading}
              className="w-full bg-pink-500 hover:bg-pink-600 text-white font-black py-4 rounded-2xl shadow-lg shadow-pink-200 flex items-center justify-center gap-3 transition-all"
            >
              {loading ? "FETCHING CUTE DOGS FOR MY FELINE..." : (
                <>
                  <PawPrint size={20} />
                  ANOTHER ONE?
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Updated Signature Footer */}
        <p className="text-center mt-8 text-pink-500/60 font-black text-[10px] uppercase tracking-[0.3em]">
          MADE WITH ❤️ BY UR DISHEVELED GUY
        </p>
      </motion.div>
    </main>
  );
}