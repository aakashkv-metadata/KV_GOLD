import React, { useState, useEffect, useRef, useCallback } from 'react';
import CrumpledPaperReveal from './CrumpledPaperReveal';
import DataRain, { KV_GOLD_PALETTE } from './DataRain';
import '../styles/cinematic-intro.css';
import '../styles/crumpled-paper.css';
import '../styles/data-rain.css';

/**
 * KV GOLD — Interactive Hover-to-Unwrap Luxury Paper Invitation
 * 
 * Minimal, tactile luxury opening experience:
 * 1. Single beautifully crumpled and folded paper invitation in the centre of deep burgundy space.
 * 2. Hover over paper (Desktop) -> Smoothly unfolds cloth simulation, revealing ONLY the KV GOLD logo and name.
 * 3. Pointer leaves paper -> Smoothly folds and wraps itself back into the closed crumpled ball.
 * 4. Click revealed brand identity -> Instantly starts existing intro video with original audible sound.
 * 5. Mobile equivalent: First tap unfolds, second tap on brand identity starts video with sound, tap outside closes.
 * 6. Video finishes naturally -> Seamlessly transitions into KV GOLD homepage.
 */

const MOBILE_VIDEO_SRC = '/videos/Gold_coin_brand_video_intro_f8997365.mp4';
const DESKTOP_VIDEO_SRC = '/videos/Gold_coin_brand_introduction_video_53e51ce1.mp4';
const MOBILE_POSTER_SRC = '/videos/kv-gold-intro-poster.jpg';
const DESKTOP_POSTER_SRC = '/videos/kv-gold-intro-poster-desktop.jpg';
const BRAND_INVITATION_IMG = '/images/kv-gold-brand-invitation-opt.jpg';

// Breakpoint: Desktop & Wide screens (landscape with min-width 900px, or any screen min-width 1024px)
const DESKTOP_MEDIA_QUERY = '(min-width: 1024px), ((min-width: 900px) and (orientation: landscape))';

function getIsDesktop() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

export default function CinematicSiteIntro({ onComplete }) {
  const videoRef = useRef(null);
  const paperRef = useRef(null);

  // Experience Lifecycle: 'INVITATION' | 'PLAYING_VIDEO' | 'ENDING' | 'COMPLETE'
  const [stage, setStage] = useState('INVITATION');

  // Paper open state (true when unfolded via hover or tap, false when wrapped)
  const [isOpen, setIsOpen] = useState(false);
  const [isUnfoldComplete, setIsUnfoldComplete] = useState(false);
  const [showPaper, setShowPaper] = useState(true);

  // Responsive video variant: mobile (portrait) vs desktop (landscape)
  const [isDesktop, setIsDesktop] = useState(getIsDesktop);
  const isDesktopRef = useRef(isDesktop);

  useEffect(() => {
    isDesktopRef.current = isDesktop;
  }, [isDesktop]);

  const transitionStartedRef = useRef(false);
  const hasEnteredRef = useRef(false);
  const exitTimeoutRef = useRef(null);

  // 1. Mount Lifecycle: Body Scroll Lock & Viewport Adaptation
  useEffect(() => {
    // Lock scrolling during the welcome experience
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    console.log(`[KV INVITATION] KV GOLD luxury paper invitation mounted (${isDesktopRef.current ? 'Desktop' : 'Mobile'}).`);

    // Responsive media-query listener for dynamic viewport adaptation
    const mql = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handleMediaChange = (e) => {
      const nextIsDesktop = e.matches;
      if (isDesktopRef.current !== nextIsDesktop) {
        isDesktopRef.current = nextIsDesktop;
        setIsDesktop(nextIsDesktop);
      }
    };

    if (mql.addEventListener) {
      mql.addEventListener('change', handleMediaChange);
    } else {
      mql.addListener(handleMediaChange);
    }

    // Reduced Motion Accessibility Check
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsOpen(true);
      setIsUnfoldComplete(true);
    }

    // Expose reset helper for testing and development
    window.__resetIntro = () => {
      hasEnteredRef.current = false;
      transitionStartedRef.current = false;
      if (videoRef.current) {
        try {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        } catch (e) {}
      }
      if (paperRef.current && paperRef.current.close) {
        paperRef.current.close();
      }
      setIsOpen(false);
      setIsUnfoldComplete(false);
      setShowPaper(true);
      setStage('INVITATION');
    };

    return () => {
      delete window.__resetIntro;
      document.body.style.overflow = originalOverflow;
      if (mql.removeEventListener) {
        mql.removeEventListener('change', handleMediaChange);
      } else {
        mql.removeListener(handleMediaChange);
      }
      if (exitTimeoutRef.current) clearTimeout(exitTimeoutRef.current);
    };
  }, []);

  // 2. Open / Close State Callbacks from Paper
  const handleOpenChange = useCallback((open) => {
    setIsOpen(open);
    if (!open) {
      setIsUnfoldComplete(false);
    }
  }, []);

  const handleUnfoldComplete = useCallback(() => {
    setIsUnfoldComplete(true);
  }, []);

  // 3. Critical Brand Identity Click Interaction — Starts Intro Video with Audible Sound
  // Synchronous execution on direct user activation ensures unmuted browser audio playback.
  const handleBrandClick = useCallback((e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (hasEnteredRef.current) return;
    hasEnteredRef.current = true;

    console.log('[KV INVITATION] User activated revealed brand identity! Starting audible video playback.');

    const videoEl = videoRef.current;
    if (videoEl) {
      try {
        videoEl.muted = false;
        videoEl.volume = 1.0;
        if (videoEl.currentTime > 0) {
          videoEl.currentTime = 0;
        }
        const playPromise = videoEl.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              console.log('[KV INTRO] Unmuted cinematic video & stereo audio streaming successfully!');
            })
            .catch((unmutedErr) => {
              console.warn('[KV INTRO] Platform audio policy restricted unmuted playback; falling back to muted playback:', unmutedErr);
              videoEl.muted = true;
              videoEl.play().catch((mutedErr) => {
                console.error('[KV INTRO] Video playback encountered unexpected block:', mutedErr);
              });
            });
        }
      } catch (err) {
        console.error('[KV INTRO] Exception while initiating video play:', err);
      }
    }

    // Concurrently trigger visual cross-fade into full-screen video
    setStage('PLAYING_VIDEO');

    // Teardown WebGL paper simulation after 400ms crossfade to give 100% GPU to video
    setTimeout(() => {
      setShowPaper(false);
    }, 400);
  }, []);

  // 4. Background Click / Tap (Mobile: Close open paper if user taps outside)
  const handleBackgroundAction = useCallback((e) => {
    if (stage !== 'INVITATION') return;
    if (e && e.target && e.target.closest && e.target.closest('.paper-box-wrapper')) {
      return;
    }
    if (isOpen && paperRef.current && paperRef.current.close) {
      paperRef.current.close();
      setIsOpen(false);
      setIsUnfoldComplete(false);
    }
  }, [stage, isOpen]);

  // 5. Driven Exit Transition Sequence (Triggered upon natural video completion)
  const startExitTransition = () => {
    if (transitionStartedRef.current) return;
    transitionStartedRef.current = true;

    console.log('[KV INTRO] Video completed. Revealing website homepage.');
    setStage('ENDING');

    if (videoRef.current) {
      try {
        videoRef.current.pause();
      } catch (e) {
        // Ignore play/pause abort errors during teardown
      }
    }

    // Expand gold bloom for 1000ms, then cleanly release overlay and unfreeze Lenis scroll
    exitTimeoutRef.current = setTimeout(() => {
      console.log('[KV INTRO] Transition finished. Revealing main KV GOLD website.');
      setStage('COMPLETE');
      document.body.style.overflow = '';
      window.scrollTo(0, 0);
      if (onComplete) {
        onComplete();
      }
    }, 1000);
  };

  // 6. Video Media Event Handlers
  const handleVideoEnded = () => {
    console.log('[KV INTRO] Video natural onended fired. Initiating website reveal transition.');
    startExitTransition();
  };

  const handleVideoError = (e) => {
    console.error('[KV INTRO] Video media error encountered:', e);
    startExitTransition();
  };

  if (stage === 'COMPLETE') {
    return null;
  }

  const isVideoVisible = stage === 'PLAYING_VIDEO' || stage === 'ENDING';

  return (
    <div
      className={`crumpled-welcome-root ${stage === 'ENDING' ? 'is-finishing' : ''}`}
      aria-label="KV GOLD Interactive Invitation"
      onClick={handleBackgroundAction}
      onPointerUp={(e) => {
        if (e.pointerType === 'touch') {
          handleBackgroundAction(e);
        }
      }}
    >
      {/* Layer 1: Seamless Ambient Backdrop */}
      <div
        className={`crumpled-ambient-backdrop ${isDesktop ? 'is-desktop' : 'is-mobile'}`}
        aria-hidden="true"
      />

      {/* Layer 2: Deep Obsidian & Royal Burgundy Aura */}
      <div className="crumpled-atmospheric-bg" aria-hidden="true" />

      {/* Layer 2.5: Atmospheric Golden DataRain Particle Streams (Only active during invitation) */}
      <DataRain
        fullscreen={false}
        palette={KV_GOLD_PALETTE}
        particleCount={isDesktop ? 160 : 90}
        speed={0.65}
        bloom={true}
        vignette={false}
        grain={true}
        centerAttenuation={true}
        interactive={true}
        active={stage === 'INVITATION'}
        className="welcome-datarain-bg"
      />

      {/* Layer 3: Contrast Preserving Central Glow & Atmosphere */}
      <div className="crumpled-radial-glow" aria-hidden="true" />

      {/* Layer 3: Subtle Gold Dust Specks floating in space */}
      <div className="crumpled-dust-particle" style={{ width: 4, height: 4, top: '22%', left: '18%', animationDelay: '0s' }} aria-hidden="true" />
      <div className="crumpled-dust-particle" style={{ width: 5, height: 5, top: '72%', left: '82%', animationDelay: '-4s' }} aria-hidden="true" />
      <div className="crumpled-dust-particle" style={{ width: 3, height: 3, top: '40%', left: '78%', animationDelay: '-8s' }} aria-hidden="true" />
      <div className="crumpled-dust-particle" style={{ width: 4, height: 4, top: '65%', left: '22%', animationDelay: '-2s' }} aria-hidden="true" />

      {/* Layer 4: Gold Bloom Transition Wave */}
      <div
        className={`crumpled-gold-bloom ${stage === 'ENDING' ? 'bloom-active' : ''}`}
        aria-hidden="true"
      />

      {/* Layer 5: Preloaded Full-Screen Intro Video (Mounted continuously) */}
      <div
        className={`crumpled-video-wrap ${isVideoVisible ? 'is-active' : ''}`}
        aria-hidden={!isVideoVisible}
      >
        {/* Ambient Video Atmosphere: Seamless champagne/burgundy aura matching the video palette */}
        <div className="crumpled-video-ambient-backdrop" aria-hidden="true" />
        <div className="crumpled-video-ambient-glow" aria-hidden="true" />

        <video
          ref={videoRef}
          src={isDesktop ? DESKTOP_VIDEO_SRC : MOBILE_VIDEO_SRC}
          poster={isDesktop ? DESKTOP_POSTER_SRC : MOBILE_POSTER_SRC}
          className={`crumpled-intro-video ${isDesktop ? 'is-desktop-video' : 'is-mobile-video'}`}
          playsInline
          webkit-playsinline="true"
          x5-playsinline="true"
          preload="metadata"
          disablePictureInPicture
          onEnded={handleVideoEnded}
          onError={handleVideoError}
        />
      </div>

      {/* Layer 6: Minimal Interactive Paper Stage (Cleanly dismantled during video playback to dedicate 100% GPU to video) */}
      {showPaper && (
        <div
          className={`crumpled-paper-stage ${stage === 'PLAYING_VIDEO' || stage === 'ENDING' ? 'stage-fading-out' : ''}`}
          aria-hidden={isVideoVisible}
          onClick={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
        >
          <div
            className={`paper-box-wrapper ${isOpen ? 'is-open' : 'is-wrapped'}`}
            onPointerEnter={(e) => {
              if (e.pointerType === 'touch') return;
              if (paperRef.current && paperRef.current.open) {
                paperRef.current.open();
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'touch') return;
              if (paperRef.current && paperRef.current.close) {
                paperRef.current.close();
              }
            }}
          >
            {/* Ground shadow beneath paper */}
            <div className="paper-ambient-floor-shadow" aria-hidden="true" />

            {/* Instant Millisecond-0 Visual Luxury Invitation Ball (Visible instantly before WebGL is ready) */}
            <div
              className="paper-instant-preview"
              aria-hidden="true"
              style={{
                position: 'absolute',
                width: isDesktop ? '135px' : '115px',
                height: isDesktop ? '135px' : '115px',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 35%, #D4AF37 0%, #8A6818 45%, #1f050d 80%, #0d0205 100%)',
                boxShadow: '0 20px 45px rgba(0, 0, 0, 0.75), 0 0 35px rgba(212, 175, 55, 0.3), inset -4px -4px 12px rgba(0,0,0,0.85), inset 4px 4px 8px rgba(255, 235, 160, 0.45)',
                pointerEvents: 'none',
                zIndex: 1,
                opacity: isOpen ? 0 : 0.95,
                transition: 'opacity 0.45s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src="/gold-crest.svg"
                alt=""
                style={{ width: '58%', height: '58%', opacity: 0.88, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.7))' }}
              />
            </div>

            {/* WebGL 3D Crumpled Paper Component (Unfolds on hover, wraps back on leave) */}
            <CrumpledPaperReveal
              ref={paperRef}
              image={BRAND_INVITATION_IMG}
              alt="KV GOLD Luxury Brand Invitation"
              trigger="hover"
              startState="crumpled"
              fold="thirds"
              shape={1}
              ratio="4:5"
              paper="#150308"
              border="0px"
              radius="3px"
              creases={28}
              finish="satin"
              light={75}
              ballSize={isDesktop ? 135 : 115}
              shadow="rgba(10, 2, 5, 0.75)"
              disableRecrumple={false}
              onOpenChange={handleOpenChange}
              onUnfoldComplete={handleUnfoldComplete}
              onPosterClick={handleBrandClick}
              style={{ width: '100%', maxWidth: '100%' }}
            />

            {/* Brand Identity Glow Aura (Atmospheric luxury overlay, pointer-events: none) */}
            <div
              className={`brand-identity-hotspot ${isOpen ? 'is-interactive' : ''}`}
              aria-hidden="true"
            >
              {/* Subtle interactive hover aura indicating clickability */}
              <div className="brand-identity-glow-aura" aria-hidden="true" />
            </div>
          </div>
        </div>
      )}

      {/* Elegant Mobile Touch Interaction Affordance */}
      {!isDesktop && stage === 'INVITATION' && (
        <div
          className="mobile-intro-touch-hint"
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#E7C875',
            fontFamily: "'Cinzel', serif",
            fontSize: '0.74rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            pointerEvents: 'none',
            opacity: 0.85,
            animation: 'mobileHintPulse 2.4s ease-in-out infinite',
            whiteSpace: 'nowrap',
            zIndex: 15,
            textShadow: '0 2px 10px rgba(0,0,0,0.85)'
          }}
        >
          <span>{isOpen ? 'Tap To Experience Film ✦' : 'Tap To Open Invitation ✦'}</span>
        </div>
      )}
    </div>
  );
}
