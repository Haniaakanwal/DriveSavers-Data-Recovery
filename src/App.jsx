import React, { useState, useEffect } from 'react';
import { submitPasscodes } from './services/api';
import SwipeInterface from './components/SwipeInterface';

export default function App() {
  const [token, setToken] = useState('');
  const [passcodes, setPasscodes] = useState(['']); 
  const [activeSwipeIndex, setActiveSwipeIndex] = useState(null); 
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tokenParam = urlParams.get('token');
    if (tokenParam) setToken(tokenParam);
  }, []);

  const handleTextChange = (index, value) => {
    const updated = [...passcodes];
    updated[index] = value;
    setPasscodes(updated);

    if (value.trim() !== '' && index === passcodes.length - 1 && passcodes.length < 5) {
      setPasscodes([...updated, '']);
    }
  };

  const saveSwipePattern = (patternCode) => {
    const updated = [...passcodes];
    updated[activeSwipeIndex] = patternCode;
    
    if (activeSwipeIndex === passcodes.length - 1 && passcodes.length < 5) {
      setPasscodes([...updated, '']);
    } else {
      setPasscodes(updated);
    }
    setActiveSwipeIndex(null); 
  };

  const executeSubmission = async (e) => {
    e.preventDefault();
    const cleanedSubmissions = passcodes.filter(p => p.trim() !== '');
    if (cleanedSubmissions.length === 0) return;

    setLoading(true);
    try {
      await submitPasscodes(token, cleanedSubmissions);
      setSubmitted(true);
    } catch (err) {
      alert(`OData Transaction Failure: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const hasInputData = passcodes.some(p => p.trim() !== '');

  // Refactored to exactly replicate original header dimensions from reference image
  const LayoutHeader = () => (
    <header className="bg-[#FF0000] static text-white pt-5 pb-5 px-4 text-center select-none w-full shadow-xs">
      <div className="mb-4">
        <img src="/logo.png" alt="DriveSavers Data Recovery" className="h-[76px] mx-auto object-contain" />
      </div>
      <h1 className="text-2xl md:text-[24px] font-normal tracking-wide leading-tight">
        Secure Passcode Submission for Data Recovery
      </h1>
    </header>
  );

  const LayoutFooter = () => (
    <footer className="bg-[#2D2D2D] text-[#FFFFFF] py-6 px-6 border-t border-neutral-800 text-xs font-normal relative w-full">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-6 pl-30">
        <img src="/logo.png" alt="DriveSavers"  />
        <div className="text-left leading-relaxed text-[11px]  flex-1">
          <p className="mb-1">
            © 2024 DriveSavers Data Recovery — All Rights Reserved. DriveSavers, Inc. 400 Bel Marin Keys Blvd. Novato, CA 94949 1.415.382.2000
          </p>
          <p>
            No part of this website or its contents may be used or reproduced without DriveSavers express permission. DriveSavers, the Life Ring symbol, and the phrase We can save it are registered trademarks of DriveSavers, Inc. All other trademarks are the property of their respective owners.
          </p>
        </div>
      </div>
      <button type="button" className="absolute bottom-3 right-4 bg-[#10A37F] text-white font-medium py-1 px-3 rounded flex items-center gap-1 text-xs shadow-sm">
        <span>🔧</span> Dev Tools
      </button>
    </footer>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between font-sans antialiased">
      <LayoutHeader />

      <main className="flex-1 max-w-[940px] w-full mx-auto px-6 py-6 flex flex-col justify-center">
        {submitted ? (
          <div className="text-left  mx-auto  animate-in fade-in duration-200">
            <h2 className="text-[32px] font-bold text-[#333333] mb-6 text-center">Thank You!</h2>
            <div className="text-[#555555] text-base space-y-4 leading-relaxed">
              <p>We’ve received your information and will begin the recovery process shortly. Our team is committed to retrieving your valuable data as quickly and securely as possible.
<br />
If we need additional information or encounter any issues, we’ll contact you promptly. Should you need to provide any additional passcodes, please reach out to our support team to request a new form for submission.</p>
              <p>For updates or assistance, feel free to contact us at <a href="tel:8006092301" className="text-[#D12229] font-bold underline">800.609.2301</a>.</p>
              <p>Thank you for trusting us with your data recovery needs. We’re here to help every step of the way.</p>
            </div>
          </div>
        ) : activeSwipeIndex !== null ? (
          <div className="flex justify-center w-full animate-in fade-in zoom-in-98 duration-150">
            <SwipeInterface
              onClose={() => setActiveSwipeIndex(null)}
              onSave={saveSwipePattern}
            />
          </div>
        ) : (
          <div className="w-full animate-in fade-in duration-200">
            <div className="text-[#555555] text-[13.5px] leading-relaxed space-y-4 font-normal">
              <p>
                At DriveSavers, we understand the importance of your data and are committed to helping you recover it. To proceed with the data recovery process, we require your device passcode. Please use the form below to securely submit your passcode as soon as possible. This is a crucial step for us to access your device and retrieve your valuable data.
              </p>
              <p>
                If you are unsure of your passcode, please provide up to five of your best guesses. If your device uses a swipe pattern, click the “Swipe” button to enter it. Please list them in order of likelihood, starting with the most probable.
              </p>
            </div>

            <form onSubmit={executeSubmission} className="mt-8 space-y-3 max-w-xl mx-auto flex flex-col items-center">
              {passcodes.map((code, idx) => (
                <div key={idx} className="flex gap-4 items-center w-full">
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => handleTextChange(idx, e.target.value)}
                    placeholder={idx === 0 ? "Type Passcode Here!" : `Type ${idx + 1}th Passcode Here!`}
                    className="flex-1  px-3 py-2.5 border border-gray-300 rounded  focus:border-red-500 focus:outline-none transition text-sm font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveSwipeIndex(idx)}
                    className="bg-[#D12229] hover:bg-red-700 text-white font-medium px-5 py-2.5 rounded text-sm transition tracking-wide min-w-[85px]"
                  >
                    Swipe
                  </button>
                </div>
              ))}

              {hasInputData && (
                <div className="pt-6 w-full flex justify-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#0070C0] hover:bg-blue-700 text-white font-bold px-10 py-2 rounded text-sm transition tracking-wider shadow-xs"
                  >
                    {loading ? 'Submitting...' : 'Submit'}
                  </button>
                </div>
              )}
            </form>
          </div>
        )}
      </main>

      <LayoutFooter />
    </div>
  );
}