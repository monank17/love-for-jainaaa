import React, { useState } from "react";

export default function LoveWebsite() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const loveLetters = [
    {
      title: "“Please Don’t Give Up On Us, Jaina ❤️",
      text:
        "Jaina, I don’t even know where to begin because words genuinely feel too small for the amount of guilt, regret, and love I carry for you. I’ve hurt myself physically so much lately, and I know it’s not right. I’m trying my best to stop it and close that chapter as soon as possible because I know this pain is not just affecting me, it’s affecting the people I love too — especially you. But more than the pain I gave myself, the thing that destroys me the most is realizing how much I hurt you. I remember when my mom told me, ‘Jaina ko hate mat karna,’ and still, in my anger, ego, confusion, and stupidity, I hurt you again and again — not once, but countless times. I can never justify that. I have no perfect words left to explain myself because I know apologies start sounding empty after a point, but please believe me when I say that not a single day passes where I don’t think about you, miss you, or wish I could undo everything that broke us. I miss your presence, your voice, your care, your anger, your smile… I miss us. And even after all the damage, one thing I know for sure is that I want to make things right again. I want to bring everything back on track slowly, genuinely, and honestly. I know trust isn’t rebuilt with words overnight, but I’m willing to put in every effort it takes because losing you feels like losing a part of myself. Jaina, I still love you deeply, and I still want you back with all my heart. Please don’t give up on us completely.",
    },
  ];

  const handleUnlock = () => {
    if (password === "0217") {
      setIsUnlocked(true);
      setError("");
    } else {
      setError("Wrong password 💔 Try again");
    }
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-rose-900 flex items-center justify-center p-6">
        <div className="bg-[#fffaf5]/90 backdrop-blur-lg shadow-2xl rounded-3xl p-10 w-full max-w-md text-center border border-white/40">
          <h1 className="text-4xl font-bold text-[#b11226] mb-3">
            Hi Jaina ❤️
          </h1>

          <p className="text-gray-700 mb-8">
            Enter the secret password to unlock this message.
          </p>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Password"
            className="w-full p-4 rounded-2xl border border-[#b11226]/30 focus:outline-none focus:ring-4 focus:ring-[#b11226]/40 text-center text-lg"
          />

          <button
            onClick={handleUnlock}
            className="mt-6 w-full bg-[#b11226] hover:bg-[#8f0e1f] transition-all duration-300 text-white font-semibold py-4 rounded-2xl shadow-lg"
          >
            Unlock ❤️
          </button>

          {error && (
            <p className="text-red-500 mt-4 font-medium">{error}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fffaf5] to-[#f8e9e9] text-gray-800 flex items-center justify-center px-6 py-16">
      <div className="max-w-4xl w-full bg-[#fffaf5]/95 backdrop-blur-lg rounded-3xl p-10 shadow-2xl">
        {loveLetters.map((letter, index) => (
          <div key={index}>
            <h1 className="text-4xl md:text-5xl font-bold text-[#b11226] mb-8 text-center leading-tight">
              {letter.title}
            </h1>

            <p className="text-gray-700 leading-loose text-xl text-center whitespace-pre-line">
              {letter.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
