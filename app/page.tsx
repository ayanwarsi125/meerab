"use client"

import { Heart, Sparkles, Star, Music, Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

export default function LovePage() {
  const [isVisible, setIsVisible] = useState(false)
  const [typingComplete, setTypingComplete] = useState(false)
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [isDarkMode, setIsDarkMode] = useState(false)

  const songLyrics = [
    "JANA MAIRAY SAWALO KA MANZAR TU HAAN",
    "MAI SUUKHA SA SARA SAMANDAR TU HAAN",
    "GULABI SI SURKHI JO DIKHTI THI",
    "PHR SAY DIKHJAY TO JEE BHAR KAY SAWARLUN",
    "RATAIN KITNI THI KATEEN NHI SOYA MAI",
    "TUJHKO KITNA BHULAYA PHR ROYA MAI",
    "TERI SARI WO BATAIN JO SONAY NHI DAITEEN",
    "SATAYN MUJHAY HAAN PHR KHOYA MAI",
  ]

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    if (isVisible && !typingComplete) {
      const timer = setTimeout(() => {
        if (currentLine < songLyrics.length) {
          if (currentChar < songLyrics[currentLine].length) {
            setCurrentChar((prev) => prev + 1)
          } else {
            setCurrentLine((prev) => prev + 1)
            setCurrentChar(0)
          }
        } else {
          setTypingComplete(true)
        }
      }, 100)

      return () => clearTimeout(timer)
    }
  }, [isVisible, currentLine, currentChar, typingComplete, songLyrics])

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (
    <div
      className={`min-h-screen transition-all duration-500 overflow-hidden ${
        isDarkMode
          ? "bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900"
          : "bg-gradient-to-br from-pink-50 via-white to-rose-100"
      }`}
    >
      {/* Dark Mode Toggle Button */}
      <button
        onClick={toggleDarkMode}
        className={`fixed top-6 right-6 z-50 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
          isDarkMode
            ? "bg-pink-600 text-white hover:bg-pink-500"
            : "bg-white text-pink-600 hover:bg-pink-50 border border-pink-200"
        }`}
        aria-label="Toggle dark mode"
      >
        {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      {/* Floating Hearts Background */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Heart
            key={i}
            className={`absolute opacity-20 animate-float-${i % 3} ${isDarkMode ? "text-pink-400" : "text-pink-300"}`}
            size={Math.random() * 20 + 10}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header Section */}
        <div
          className={`text-center mb-16 transition-all duration-2000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className={`animate-pulse ${isDarkMode ? "text-pink-400" : "text-pink-500"}`} size={24} />
            <h1
              className={`text-5xl md:text-7xl font-bold bg-gradient-to-r bg-clip-text text-transparent animate-gradient ${
                isDarkMode ? "from-pink-400 via-rose-300 to-pink-500" : "from-pink-500 via-rose-400 to-pink-600"
              }`}
            >
              My Dearest Meerab
            </h1>
            <Sparkles className={`animate-pulse ${isDarkMode ? "text-pink-400" : "text-pink-500"}`} size={24} />
          </div>
          <p className={`text-xl font-medium animate-fade-in-up ${isDarkMode ? "text-rose-300" : "text-rose-600"}`}>
            From Ayaan, with all my love
          </p>
        </div>

        {/* Love Messages Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Message Card 1 */}
          <div
            className={`backdrop-blur-sm rounded-3xl p-8 shadow-xl transition-all duration-1000 delay-300 hover:scale-105 hover:shadow-2xl ${
              isDarkMode
                ? "bg-gray-800/80 border border-pink-800 text-gray-100"
                : "bg-white/80 border border-pink-100 text-gray-700"
            } ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="text-center">
              <Heart
                className={`mx-auto mb-4 animate-heartbeat ${isDarkMode ? "text-pink-400" : "text-pink-500"}`}
                size={40}
              />
              <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? "text-rose-300" : "text-rose-700"}`}>
                Meerab, You Are My Everything
              </h2>
              <p className="leading-relaxed">
                Every sunrise reminds me of your beautiful smile, every sunset of your gentle warmth. You've painted my
                world in colors I never knew existed, Meerab, and filled my heart with a love deeper than the ocean.
                With you, I've found my home.
              </p>
            </div>
          </div>

          {/* Message Card 2 */}
          <div
            className={`rounded-3xl p-8 shadow-xl transition-all duration-1000 delay-500 hover:scale-105 hover:shadow-2xl ${
              isDarkMode
                ? "bg-gradient-to-br from-gray-800 to-purple-900 border border-pink-700 text-gray-100"
                : "bg-gradient-to-br from-pink-100 to-rose-100 border border-pink-200 text-gray-700"
            } ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="text-center">
              <Star
                className={`mx-auto mb-4 animate-twinkle ${isDarkMode ? "text-rose-400" : "text-rose-500"}`}
                size={40}
              />
              <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? "text-rose-300" : "text-rose-700"}`}>
                My Forever Promise to You, Meerab
              </h2>
              <p className="leading-relaxed">
                I promise to love you through every season, to be your shelter in storms, your companion in adventures,
                and your biggest supporter in dreams. Together, Meerab and Ayaan, we'll write the most beautiful love
                story that will inspire generations.
              </p>
            </div>
          </div>

          {/* Message Card 3 */}
          <div
            className={`rounded-3xl p-8 shadow-xl transition-all duration-1000 delay-700 hover:scale-105 hover:shadow-2xl ${
              isDarkMode
                ? "bg-gradient-to-br from-purple-900 to-pink-900 border border-rose-700 text-gray-100"
                : "bg-gradient-to-br from-rose-100 to-pink-100 border border-rose-200 text-gray-700"
            } ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="text-center">
              <div className="flex justify-center gap-1 mb-4">
                <Heart className={`animate-pulse ${isDarkMode ? "text-pink-400" : "text-pink-500"}`} size={20} />
                <Heart
                  className={`animate-pulse ${isDarkMode ? "text-rose-400" : "text-rose-500"}`}
                  size={24}
                  style={{ animationDelay: "0.2s" }}
                />
                <Heart
                  className={`animate-pulse ${isDarkMode ? "text-pink-400" : "text-pink-500"}`}
                  size={20}
                  style={{ animationDelay: "0.4s" }}
                />
              </div>
              <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? "text-rose-300" : "text-rose-700"}`}>
                Meerab, You Complete Me
              </h2>
              <p className="leading-relaxed">
                Before you came into my life, I was just existing. With you, my dear Meerab, I'm truly living. You've
                shown me what it means to love unconditionally and be loved in return. You are my missing piece, my
                soulmate, my home, my everything.
              </p>
            </div>
          </div>

          {/* Message Card 4 */}
          <div
            className={`backdrop-blur-sm rounded-3xl p-8 shadow-xl transition-all duration-1000 delay-900 hover:scale-105 hover:shadow-2xl ${
              isDarkMode
                ? "bg-gray-800/80 border border-pink-800 text-gray-100"
                : "bg-white/80 border border-pink-100 text-gray-700"
            } ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="text-center">
              <Sparkles
                className={`mx-auto mb-4 animate-spin-slow ${isDarkMode ? "text-rose-400" : "text-rose-500"}`}
                size={40}
              />
              <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? "text-rose-300" : "text-rose-700"}`}>
                Our Beautiful Future Together
              </h2>
              <p className="leading-relaxed">
                I dream of lazy Sunday mornings with you, Meerab, of growing old together, of creating memories that
                will last lifetimes. Every day with you is a gift, and I can't wait to unwrap tomorrow with you by my
                side as we build our forever.
              </p>
            </div>
          </div>
        </div>

        {/* Central Love Quote */}
        <div
          className={`text-center mb-16 transition-all duration-2000 delay-1100 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
        >
          <div
            className={`rounded-full p-1 inline-block mb-6 ${
              isDarkMode ? "bg-gradient-to-r from-pink-600 to-rose-600" : "bg-gradient-to-r from-pink-500 to-rose-500"
            }`}
          >
            <div className={`rounded-full px-12 py-8 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
              <Heart
                className={`mx-auto mb-4 animate-heartbeat ${isDarkMode ? "text-pink-400" : "text-pink-500"}`}
                size={60}
              />
              <blockquote
                className={`text-3xl md:text-4xl font-bold mb-4 ${isDarkMode ? "text-rose-300" : "text-rose-700"}`}
              >
                "Meerab, you are my today and all of my tomorrows"
              </blockquote>
              <p className={`text-lg italic ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                - Forever yours, Ayaan
              </p>
            </div>
          </div>
        </div>

        {/* Song Lyrics Section */}
        <div
          className={`text-center mb-16 transition-all duration-2000 delay-1500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div
            className={`rounded-3xl p-8 max-w-4xl mx-auto shadow-xl ${
              isDarkMode
                ? "bg-gradient-to-br from-gray-800 to-purple-900 border border-pink-700"
                : "bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-200"
            }`}
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Music className={`animate-pulse ${isDarkMode ? "text-pink-400" : "text-pink-500"}`} size={32} />
              <h3 className={`text-3xl font-bold ${isDarkMode ? "text-rose-300" : "text-rose-700"}`}>
                A Song From My Heart
              </h3>
              <Music className={`animate-pulse ${isDarkMode ? "text-pink-400" : "text-pink-500"}`} size={32} />
            </div>

            <div
              className={`backdrop-blur-sm rounded-2xl p-6 shadow-inner ${
                isDarkMode ? "bg-gray-900/60" : "bg-white/60"
              }`}
            >
              <div
                className={`space-y-3 text-lg md:text-xl font-medium leading-relaxed ${
                  isDarkMode ? "text-gray-200" : "text-gray-700"
                }`}
              >
                {songLyrics.map((line, index) => (
                  <div key={index} className="min-h-[1.5rem]">
                    {index < currentLine ? (
                      <span className={isDarkMode ? "text-rose-300" : "text-rose-600"}>{line}</span>
                    ) : index === currentLine ? (
                      <span className={isDarkMode ? "text-rose-300" : "text-rose-600"}>
                        {line.substring(0, currentChar)}
                        <span
                          className={`animate-pulse border-r-2 ml-1 ${
                            isDarkMode ? "border-pink-400" : "border-pink-500"
                          }`}
                        ></span>
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>

              {typingComplete && (
                <div className={`mt-6 pt-4 ${isDarkMode ? "border-t border-pink-700" : "border-t border-pink-200"}`}>
                  <p className={`text-sm italic ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                    These words echo in my heart every moment I think of you, my dearest Meerab
                  </p>
                  <div className="flex justify-center items-center gap-2 mt-2">
                    <Heart
                      className={`animate-heartbeat ${isDarkMode ? "text-pink-400" : "text-pink-500"}`}
                      size={16}
                    />
                    <span className={`text-xs font-semibold ${isDarkMode ? "text-rose-400" : "text-rose-500"}`}>
                      - Ayaan
                    </span>
                    <Heart
                      className={`animate-heartbeat ${isDarkMode ? "text-pink-400" : "text-pink-500"}`}
                      size={16}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Message */}
        <div
          className={`text-center transition-all duration-2000 delay-1300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div
            className={`rounded-2xl p-8 max-w-2xl mx-auto ${
              isDarkMode ? "bg-gradient-to-r from-pink-800 to-rose-800" : "bg-gradient-to-r from-pink-200 to-rose-200"
            }`}
          >
            <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? "text-rose-200" : "text-rose-700"}`}>
              Until the stars stop shining, my beloved Meerab...
            </h3>
            <p className={`text-lg mb-4 ${isDarkMode ? "text-gray-200" : "text-gray-700"}`}>
              My love for you will continue to grow stronger with each passing day. You are not just my partner, but my
              best friend, my confidant, and my greatest blessing. Meerab, you make every moment magical.
            </p>
            <div className={`flex justify-center items-center gap-2 ${isDarkMode ? "text-pink-300" : "text-pink-600"}`}>
              <Heart className="animate-heartbeat" size={20} />
              <span className="font-semibold">Ayaan Loves Meerab More Than Words Can Say</span>
              <Heart className="animate-heartbeat" size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
