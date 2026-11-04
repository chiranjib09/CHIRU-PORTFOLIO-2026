import React, { useState, useEffect, useRef, useCallback } from "react";
import { ArrowUpRight, Menu, X, Copy, Check, Download, Mail } from "lucide-react";
import PROFILE_IMG from "./assets/profile.png";

/* ----------------------------------------------------------------
   TOKENS — two-tone editorial: paper white, ink black, one thread
   of muga gold reserved for the dash and the focus ring.
------------------------------------------------------------------- */
const styles = (
  <style>{`
    .cd-root {
      --white: #FFFFFF;
      --black: #000000;
      --tint: #F4F2ED;
      --hair: rgba(0,0,0,0.16);
      --hair-strong: rgba(0,0,0,0.34);
      --accent: #C0922F;
      --gutter: clamp(16px, 3.4vw, 52px);
      background: var(--white);
      color: var(--black);
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      font-size: 16px;
      line-height: 1.55;
      position: relative;
      overflow-x: clip;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    .cd-root * { box-sizing: border-box; }
    .cd-root a { color: inherit; text-decoration: none; }
    .cd-root button { font: inherit; color: inherit; }
    .cd-root :where(a, button):focus-visible {
      outline: 1.5px solid var(--accent);
      outline-offset: 4px;
    }
    .cd-root p { text-wrap: pretty; }
    .cd-serif { font-family: 'Bodoni Moda', 'Times New Roman', serif; font-weight: 400; }
    .cd-mono {
      font-family: 'JetBrains Mono', ui-monospace, monospace;
      font-size: 10px;
      letter-spacing: 0.11em;
      text-transform: uppercase;
    }
    .cd-skip {
      position: absolute; left: var(--gutter); top: -80px; z-index: 200;
      background: var(--black); color: var(--white);
      padding: 12px 18px;
      font-family: 'JetBrains Mono', monospace; font-size: 10px;
      letter-spacing: 0.12em; text-transform: uppercase;
      transition: top 0.2s ease;
    }
    .cd-skip:focus { top: 8px; }

    /* ---------- header: ruled six-column index ---------- */
    .site-head {
      position: sticky; top: 0; z-index: 60;
      background: var(--white);
      padding: 0 var(--gutter);
      transition: box-shadow 0.25s ease;
    }
    .site-head.is-scrolled { box-shadow: inset 0 -1px 0 var(--hair); }
    .head-top {
      display: flex; align-items: center; justify-content: space-between;
      gap: 18px; padding: 15px 0 12px;
    }
    .monogram {
      font-family: 'Bodoni Moda', serif; font-size: 21px;
      letter-spacing: 0.04em; line-height: 1;
      white-space: nowrap;
    }
    .head-meta {
      display: flex; gap: clamp(14px, 2.4vw, 34px);
      flex-wrap: wrap; justify-content: flex-end;
    }
    .head-meta span {
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px;
      letter-spacing: 0.11em; text-transform: uppercase; white-space: nowrap;
    }
    .head-rule { height: 1px; background: var(--hair); }
    .nav-grid { display: grid; grid-template-columns: repeat(6, 1fr); }
    .nav-col {
      display: flex; align-items: center; gap: 8px;
      padding: 10px 0 12px;
      border: 0; border-bottom: 1px solid var(--hair);
      background: none; cursor: pointer; text-align: left;
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px;
      letter-spacing: 0.13em; text-transform: uppercase;
      transition: opacity 0.2s ease;
    }
    .nav-col:hover { opacity: 0.5; }
    .nav-dot {
      width: 5px; height: 5px; border-radius: 50%;
      border: 1px solid var(--hair-strong); flex-shrink: 0;
      transition: background 0.2s ease, border-color 0.2s ease;
    }
    .nav-col.is-active .nav-dot { background: var(--black); border-color: var(--black); }
    .nav-index { margin-left: auto; font-size: 8.5px; opacity: 0.4; }
    .nav-toggle {
      display: none; align-items: center; gap: 8px;
      background: none; border: 0; padding: 6px 0; cursor: pointer;
      font-family: 'JetBrains Mono', monospace; font-size: 10px;
      letter-spacing: 0.12em; text-transform: uppercase;
    }
    .mobile-sheet {
      position: absolute; top: 100%; left: 0; right: 0;
      background: var(--white);
      border-top: 1px solid var(--hair);
      border-bottom: 1px solid var(--black);
      padding: 0 var(--gutter) 16px;
    }
    .mobile-row {
      display: flex; align-items: center; justify-content: space-between;
      width: 100%; gap: 12px; padding: 15px 0;
      border: 0; border-bottom: 1px solid var(--hair); background: none;
      font-family: 'Bodoni Moda', serif; font-size: 23px; text-align: left;
      cursor: pointer;
    }
    .mobile-row small {
      font-family: 'JetBrains Mono', monospace; font-size: 9px;
      letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.45;
    }
    @media (max-width: 860px) {
      .head-meta { display: none; }
      .nav-grid { display: none; }
      .head-rule { display: none; }
      .nav-toggle { display: inline-flex; }
    }

    /* ---------- hero ---------- */
    .hero { padding: clamp(26px, 3.6vw, 52px) var(--gutter) 0; }
    .hero-top {
      display: flex; flex-wrap: wrap; gap: 6px 26px; align-items: center;
      padding-bottom: 14px;
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px;
      letter-spacing: 0.12em; text-transform: uppercase;
    }
    .hero-top .spacer { margin-left: auto; }
    .dot-live {
      display: inline-block; width: 6px; height: 6px; border-radius: 50%;
      background: var(--black); margin-right: 8px;
      animation: blink 2.8s ease-in-out infinite;
    }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.22; } }

    .hero-display {
      margin: clamp(18px, 3.2vw, 42px) 0 clamp(14px, 2.4vw, 28px);
      font-family: 'Bodoni Moda', serif; font-weight: 400;
      font-size: clamp(30px, 8.2vw, 132px);
      line-height: 0.86; letter-spacing: 0.004em; text-transform: uppercase;
    }
    .just-line {
      display: flex; justify-content: space-between; align-items: baseline;
      width: 100%; white-space: nowrap; gap: 1.8vw;
    }
    .hero-body {
      display: grid; grid-template-columns: 1.15fr 0.85fr;
      gap: clamp(24px, 5vw, 80px);
      padding: clamp(24px, 3.2vw, 40px) 0;
      border-top: 1px solid var(--hair);
    }
    .hero-lede { margin: 0; font-size: clamp(16px, 1.5vw, 21px); line-height: 1.5; max-width: 46ch; }
    .hero-facts { display: flex; flex-direction: column; }
    .fact {
      display: flex; justify-content: space-between; gap: 16px;
      padding: 7px 0; border-bottom: 1px solid var(--hair);
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px;
      letter-spacing: 0.09em; text-transform: uppercase;
    }
    .fact:first-child { padding-top: 0; }
    .fact span:first-child { opacity: 0.45; }
    .fact span:last-child { text-align: right; }
    .hero-cta {
      display: flex; flex-wrap: wrap; gap: 14px 32px;
      padding: 16px 0 20px; border-top: 1px solid var(--hair);
    }
    .cta-link {
      position: relative; display: inline-flex; align-items: center; gap: 8px;
      background: none; border: 0; padding: 0; cursor: pointer;
      font-family: 'JetBrains Mono', monospace; font-size: 10.5px;
      letter-spacing: 0.12em; text-transform: uppercase;
    }
    .cta-link::after {
      content: ''; position: absolute; left: 0; right: 0; bottom: -4px;
      height: 1px; background: currentColor;
      transform: scaleX(0); transform-origin: left;
      transition: transform 0.3s ease;
    }
    .cta-link:hover::after { transform: scaleX(1); }
    .weave-rule {
      height: 9px; margin: 0 var(--gutter);
      background-image: repeating-linear-gradient(45deg, var(--black) 0 1px, transparent 1px 8px);
      opacity: 0.22;
    }
    @media (max-width: 860px) {
      .hero-body { grid-template-columns: 1fr; gap: 26px; }
      .hero-top .spacer { margin-left: 0; }
    }

    /* ---------- section furniture ---------- */
    .cd-section { padding: clamp(46px, 6vw, 92px) var(--gutter); scroll-margin-top: 96px; }
    .sec-top {
      display: flex; gap: 12px 22px; align-items: baseline; flex-wrap: wrap;
      padding-bottom: 10px;
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px;
      letter-spacing: 0.12em; text-transform: uppercase;
    }
    .sec-top .spacer { margin-left: auto; opacity: 0.45; }
    .sec-rule { height: 1px; background: var(--hair); }
    .sec-title {
      margin: clamp(16px, 2.4vw, 30px) 0 0;
      font-family: 'Bodoni Moda', serif; font-weight: 400;
      font-size: clamp(25px, 4.2vw, 56px); line-height: 1.03;
      letter-spacing: -0.004em; max-width: 26ch;
    }

    .reveal {
      opacity: 0; transform: translateY(14px);
      transition: opacity 0.7s cubic-bezier(.2,.7,.2,1), transform 0.7s cubic-bezier(.2,.7,.2,1);
    }
    .reveal.is-visible { opacity: 1; transform: none; }
    @media (prefers-reduced-motion: reduce) {
      .reveal, .work-panel, .marquee-track { transition: none; animation: none; }
      .reveal { opacity: 1; transform: none; }
      .dot-live { animation: none; }
    }

    /* ---------- about ---------- */
    .about-grid {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: clamp(26px, 6vw, 96px);
      margin-top: clamp(26px, 3.6vw, 46px);
    }
    .about-lead {
      margin: 0; font-family: 'Bodoni Moda', serif;
      font-size: clamp(22px, 2.5vw, 33px); line-height: 1.2;
    }
    .about-text p { margin: 0 0 1.1em; font-size: 15.5px; line-height: 1.64; max-width: 54ch; }
    .about-text p:last-child { margin-bottom: 0; }
    .about-lower {
      display: grid; grid-template-columns: 0.62fr 1.38fr;
      gap: clamp(26px, 5vw, 76px);
      margin-top: clamp(34px, 5vw, 62px);
      padding-top: clamp(26px, 4vw, 42px);
      border-top: 1px solid var(--hair);
    }
    .portrait { background: var(--tint); border: 1px solid var(--hair); padding: 11px; }
    .portrait img {
      display: block; width: 100%; aspect-ratio: 3 / 4; object-fit: cover;
      filter: grayscale(1) contrast(1.03);
      transition: filter 0.5s ease;
    }
    .portrait:hover img { filter: grayscale(0); }
    .portrait-cap {
      display: flex; justify-content: space-between; gap: 10px; margin-top: 9px;
      font-family: 'JetBrains Mono', monospace; font-size: 9px;
      letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.55;
    }
    .principle {
      display: grid; grid-template-columns: 32px 1fr; gap: 14px;
      padding: 17px 0; border-bottom: 1px solid var(--hair);
    }
    .principle:first-child { padding-top: 0; }
    .principle:last-child { border-bottom: 0; padding-bottom: 0; }
    .principle-n { font-family: 'JetBrains Mono', monospace; font-size: 9.5px; opacity: 0.45; padding-top: 4px; }
    .principle h3 { margin: 0 0 5px; font-family: 'Bodoni Moda', serif; font-weight: 400; font-size: 19px; line-height: 1.2; }
    .principle p { margin: 0; font-size: 14px; line-height: 1.6; opacity: 0.72; max-width: 52ch; }
    @media (max-width: 860px) {
      .about-grid { grid-template-columns: 1fr; gap: 24px; }
      .about-lower { grid-template-columns: 1fr; gap: 26px; }
      .portrait { max-width: 260px; }
    }

    /* ---------- work: ruled typographic index ---------- */
    .work-list { margin-top: clamp(26px, 3.6vw, 44px); border-top: 1px solid var(--hair); }
    .work-item { border-bottom: 1px solid var(--hair); }
    .work-btn {
      display: grid; grid-template-columns: 64px 1fr 1.02fr 22px;
      gap: clamp(12px, 2.4vw, 28px); align-items: start;
      width: 100%; padding: clamp(16px, 2.2vw, 24px) 0;
      background: none; border: 0; text-align: left; cursor: pointer;
      transition: background 0.25s ease, color 0.25s ease, padding 0.25s ease;
    }
    .work-btn:hover { background: var(--black); color: var(--white); padding-left: 14px; padding-right: 14px; }
    .work-idx {
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px;
      letter-spacing: 0.1em; padding-top: 6px; opacity: 0.55;
    }
    .work-title {
      margin: 0 0 7px; font-family: 'Bodoni Moda', serif;
      font-weight: 400; font-size: clamp(20px, 2.3vw, 31px); line-height: 1.1;
    }
    .work-role {
      font-family: 'JetBrains Mono', monospace; font-size: 9px;
      letter-spacing: 0.11em; text-transform: uppercase; opacity: 0.55;
    }
    .work-meta {
      display: flex; flex-direction: column; gap: 5px; padding-top: 4px;
      font-family: 'JetBrains Mono', monospace; font-size: 9px;
      letter-spacing: 0.09em; text-transform: uppercase; opacity: 0.6;
    }
    .work-plus { justify-self: end; padding-top: 3px; font-size: 15px; line-height: 1; transition: transform 0.3s ease; }
    .work-btn[aria-expanded="true"] .work-plus { transform: rotate(45deg); }
    .work-panel {
      max-height: 0; overflow: hidden;
      transition: max-height 0.45s cubic-bezier(.2,.8,.2,1);
    }
    .work-panel.is-open { max-height: 820px; }
    .work-panel-inner {
      display: grid; grid-template-columns: 64px 1fr;
      gap: clamp(12px, 2.4vw, 28px);
      padding: 0 0 clamp(22px, 3vw, 34px);
    }
    .work-panel-inner p { margin: 0; font-size: 15px; line-height: 1.62; max-width: 64ch; opacity: 0.85; }
    .process {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;
      margin-top: 20px; padding-top: 15px; border-top: 1px solid var(--hair);
    }
    .process-step small {
      display: block; font-family: 'JetBrains Mono', monospace; font-size: 8.5px;
      letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.45; margin-bottom: 4px;
    }
    .process-step strong {
      display: block; font-family: 'Bodoni Moda', serif; font-weight: 400;
      font-size: 16px; margin-bottom: 3px;
    }
    .process-step span { display: block; font-size: 12px; line-height: 1.5; opacity: 0.65; }
    @media (max-width: 760px) {
      .work-btn { grid-template-columns: 30px 1fr 18px; gap: 12px; }
      .work-meta { grid-column: 2 / -1; flex-direction: row; flex-wrap: wrap; gap: 4px 16px; margin-top: 6px; }
      .work-panel-inner { grid-template-columns: 30px 1fr; gap: 12px; }
      .process { grid-template-columns: 1fr 1fr; }
    }

    /* ---------- skills ---------- */
    .skills-grid {
      display: grid; grid-template-columns: repeat(4, 1fr);
      gap: clamp(18px, 3vw, 42px);
      margin-top: clamp(26px, 3.6vw, 44px);
    }
    .skill-head {
      display: flex; justify-content: space-between; gap: 10px;
      padding-bottom: 8px; border-bottom: 1px solid var(--black);
      font-family: 'JetBrains Mono', monospace; font-size: 9px;
      letter-spacing: 0.11em; text-transform: uppercase;
    }
    .skill-list { list-style: none; margin: 0; padding: 0; }
    .skill-list li {
      display: flex; justify-content: space-between; gap: 8px;
      padding: 8px 0; border-bottom: 1px solid var(--hair);
      font-size: 14px; line-height: 1.35;
    }
    .skill-list li small { font-family: 'JetBrains Mono', monospace; font-size: 8.5px; opacity: 0.35; align-self: center; }
    @media (max-width: 900px) { .skills-grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 520px) { .skills-grid { grid-template-columns: 1fr; } }

    /* ---------- experience ---------- */
    .exp-list { margin-top: clamp(26px, 3.6vw, 44px); border-top: 1px solid var(--hair); }
    .exp-row {
      display: grid; grid-template-columns: 52px 176px 1fr;
      gap: clamp(12px, 2.6vw, 32px);
      padding: clamp(17px, 2.2vw, 25px) 0;
      border-bottom: 1px solid var(--hair);
    }
    .exp-idx, .exp-period {
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px;
      letter-spacing: 0.09em; text-transform: uppercase; padding-top: 5px;
    }
    .exp-idx { opacity: 0.4; }
    .exp-period { opacity: 0.62; }
    .exp-role { margin: 0 0 5px; font-family: 'Bodoni Moda', serif; font-weight: 400; font-size: clamp(19px, 1.9vw, 26px); line-height: 1.15; }
    .exp-org {
      margin-bottom: 10px; font-family: 'JetBrains Mono', monospace;
      font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.55;
    }
    .exp-points { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
    .exp-points li {
      position: relative; padding-left: 16px;
      font-size: 14px; line-height: 1.56; opacity: 0.82; max-width: 80ch;
    }
    .exp-points li::before {
      content: ''; position: absolute; left: 0; top: 0.66em;
      width: 7px; height: 1px; background: var(--black); opacity: 0.45;
    }
    @media (max-width: 760px) {
      .exp-row { grid-template-columns: 30px 1fr; gap: 6px 14px; }
      .exp-period { grid-column: 2; padding-top: 0; }
      .exp-main { grid-column: 2; }
    }

    /* ---------- footer ---------- */
    .foot { margin-top: clamp(16px, 3vw, 32px); border-top: 1px solid var(--black); }
    .foot-inner { padding: clamp(40px, 5.4vw, 76px) var(--gutter) 0; }
    .foot-top {
      display: flex; gap: 12px 22px; flex-wrap: wrap; align-items: baseline;
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px;
      letter-spacing: 0.12em; text-transform: uppercase;
    }
    .foot-top .spacer { margin-left: auto; opacity: 0.45; }
    .foot-title {
      margin: clamp(18px, 3vw, 34px) 0 clamp(26px, 4vw, 46px);
      font-family: 'Bodoni Moda', serif; font-weight: 400;
      font-size: clamp(24px, 6.4vw, 104px); line-height: 0.88;
      letter-spacing: 0.004em; text-transform: uppercase;
    }
    .foot-grid {
      display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr;
      gap: clamp(20px, 3.4vw, 52px);
      border-top: 1px solid var(--hair);
      padding-top: clamp(18px, 2.6vw, 30px);
    }
    .foot-label {
      margin-bottom: 11px; font-family: 'JetBrains Mono', monospace;
      font-size: 9px; letter-spacing: 0.13em; text-transform: uppercase; opacity: 0.45;
    }
    .foot-email {
      display: inline-block; font-family: 'Bodoni Moda', serif;
      font-size: clamp(16px, 1.6vw, 22px); line-height: 1.3;
      overflow-wrap: anywhere;
    }
    .foot-email:hover { text-decoration: underline; text-underline-offset: 4px; }
    .foot-copy {
      display: inline-flex; align-items: center; gap: 7px; margin-top: 11px;
      padding: 7px 11px; background: none; cursor: pointer;
      border: 1px solid var(--hair-strong);
      font-family: 'JetBrains Mono', monospace; font-size: 9px;
      letter-spacing: 0.1em; text-transform: uppercase;
      transition: background 0.2s ease, color 0.2s ease;
    }
    .foot-copy:hover { background: var(--black); color: var(--white); }
    .foot-links { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 7px; }
    .foot-links a, .foot-links span {
      display: inline-flex; align-items: center; gap: 7px;
      width: fit-content; font-size: 13.5px; line-height: 1.4;
    }
    .foot-links a:hover { text-decoration: underline; text-underline-offset: 4px; }
    .foot-links .muted { opacity: 0.55; }

    .marquee {
      margin-top: clamp(34px, 5vw, 62px);
      border-top: 1px solid var(--hair);
      padding: 14px 0 22px; overflow: hidden;
    }
    .marquee-track { display: flex; width: max-content; animation: marqueeRun 38s linear infinite; }
    .marquee-half { display: flex; align-items: baseline; gap: clamp(18px, 3vw, 42px); padding-right: clamp(18px, 3vw, 42px); }
    .marquee-item { white-space: nowrap; line-height: 0.92; text-transform: uppercase; }
    .marquee-item.serif { font-family: 'Bodoni Moda', serif; font-style: italic; text-transform: none; font-size: clamp(38px, 6.2vw, 90px); }
    .marquee-item.grotesk { font-family: 'Inter', sans-serif; font-weight: 700; font-size: clamp(32px, 5.4vw, 78px); letter-spacing: -0.025em; }
    .marquee-item.mono { font-family: 'JetBrains Mono', monospace; font-size: clamp(18px, 3vw, 42px); letter-spacing: 0.02em; }
    .marquee-item.dash { color: var(--accent); font-family: 'Bodoni Moda', serif; font-size: clamp(26px, 4.2vw, 60px); }
    @keyframes marqueeRun { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    .foot-bottom {
      display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px;
      padding: 14px var(--gutter) 20px;
      border-top: 1px solid var(--hair);
      font-family: 'JetBrains Mono', monospace; font-size: 9px;
      letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.5;
    }
    @media (max-width: 860px) {
      .foot-grid { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 520px) {
      .foot-grid { grid-template-columns: 1fr; gap: 26px; }
    }

    /* ---------- recruiter brief ---------- */
    .brief-layer { position: fixed; inset: 0; z-index: 120; display: flex; justify-content: flex-end; }
    .brief-scrim {
      position: absolute; inset: 0; background: rgba(0,0,0,0.55);
      animation: briefFade 0.3s ease both;
    }
    .brief-panel {
      position: relative; width: min(600px, 100%); height: 100%;
      overflow-y: auto; background: var(--white);
      border-left: 1px solid var(--black);
      padding: 24px clamp(20px, 3vw, 40px) 56px;
      animation: briefIn 0.38s cubic-bezier(.2,.8,.2,1) both;
    }
    @keyframes briefFade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes briefIn { from { transform: translateX(44px); opacity: 0; } to { transform: none; opacity: 1; } }
    .brief-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--hair); }
    .brief-close {
      display: inline-flex; align-items: center; justify-content: center;
      width: 36px; height: 36px; background: none;
      border: 1px solid var(--hair-strong); cursor: pointer;
      transition: background 0.2s ease, color 0.2s ease;
    }
    .brief-close:hover { background: var(--black); color: var(--white); }
    .brief-label {
      font-family: 'JetBrains Mono', monospace; font-size: 9px;
      letter-spacing: 0.15em; text-transform: uppercase; opacity: 0.5;
    }
    .brief-status {
      display: inline-flex; align-items: center; gap: 8px; margin-top: 15px;
      padding: 7px 11px; border: 1px solid var(--hair-strong);
      font-family: 'JetBrains Mono', monospace; font-size: 9px;
      letter-spacing: 0.1em; text-transform: uppercase;
    }
    .brief-block { margin-top: 22px; padding-top: 18px; border-top: 1px solid var(--hair); break-inside: avoid; }
    .brief-actions {
      display: flex; flex-wrap: wrap; gap: 10px;
      margin-top: 26px; padding-top: 20px; border-top: 1px solid var(--black);
    }
    .btn-solid, .btn-outline {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 11px 15px; cursor: pointer;
      font-family: 'JetBrains Mono', monospace; font-size: 9.5px;
      letter-spacing: 0.11em; text-transform: uppercase;
      transition: background 0.2s ease, color 0.2s ease;
    }
    .btn-solid { background: var(--black); color: var(--white); border: 1px solid var(--black); }
    .btn-solid:hover { background: var(--white); color: var(--black); }
    .btn-outline { background: none; border: 1px solid var(--hair-strong); }
    .btn-outline:hover { background: var(--black); color: var(--white); }
    .brief-note { margin: 15px 0 0; font-size: 11.5px; line-height: 1.55; opacity: 0.6; }
    .brief-chip {
      display: inline-block; padding: 4px 9px; border: 1px solid var(--hair-strong);
      font-family: 'JetBrains Mono', monospace; font-size: 9px;
      letter-spacing: 0.08em; text-transform: uppercase;
    }
    @media (prefers-reduced-motion: reduce) { .brief-panel, .brief-scrim { animation: none; } }

    /* ---------- print: the brief as a clean handoff ---------- */
    @page { margin: 16mm; }
    @media print {
      html, body { background: #fff !important; }
      .cd-root { background: #fff !important; }
      .cd-root > *:not(.brief-layer) { display: none !important; }
      .brief-layer { position: static !important; display: block !important; }
      .brief-scrim, .brief-no-print { display: none !important; }
      .brief-panel {
        position: static !important; width: 100% !important; height: auto !important;
        max-height: none !important; overflow: visible !important;
        border: 0 !important; padding: 0 !important;
        animation: none !important; box-shadow: none !important;
      }
    }
  `}</style>
);

/* ---------------- data ---------------- */

const EMAIL = "chiranjibdas28094@gmail.com";
const PHONE = "+91 98648 87312";
const LINKEDIN = "https://www.linkedin.com/in/chiranjib-das-760194242/";
const GITHUB = "https://github.com/chiranjib09";
const INSTAGRAM = "https://www.instagram.com/chiranjib.dx";

const navItems = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const SECTION_IDS = navItems.map((n) => n.id);

const HERO_FACTS = [
  { k: "Base", v: "Guwahati, Assam, IN" },
  { k: "Focus", v: "React · TypeScript · Design systems" },
  { k: "Practising since", v: "2022" },
  { k: "Languages", v: "EN / HI / AS / BN" },
];

const EXPERIENCE = [
  {
    period: "Jun 2025 — Dec 2025",
    role: "UI Designer",
    org: "SnS Inc",
    place: "Guwahati",
    points: [
      "Designed modern, user-friendly interfaces that improved usability and visual consistency across web applications.",
      "Built wireframes, mockups, and interactive prototypes in Figma to align design decisions with business goals.",
    ],
  },
  {
    period: "Feb 2025 — Apr 2025",
    role: "Graphics Designer",
    org: "Zola Adventures Rides",
    place: "Guwahati",
    points: [
      "Designed company logos, color systems, and typography for a consistent brand identity.",
      "Created brand guidelines used across marketing and product touchpoints.",
    ],
  },
  {
    period: "Jul 2024 — Jan 2025",
    role: "Software Development Engineer I",
    org: "Synthweb",
    place: "Guwahati",
    points: [
      "Built web applications with React.js, Node.js, MongoDB, HTML, CSS and JavaScript.",
      "Automated internal processes, improving efficiency and user experience.",
      "Worked across the full development lifecycle — design, development, testing.",
    ],
  },
  {
    period: "Jun 2024 — Aug 2024",
    role: "Frontend Developer (Vocational Trainee)",
    org: "SoluLab",
    place: "Ahmedabad · Remote",
    points: [
      "Worked as a React.js vocational trainee on production front-end features for client products.",
    ],
  },
  {
    period: "Jul 2023 — Sep 2023",
    role: "Software Development Intern",
    org: "Nativebyte Software LLP",
    place: "New Delhi",
    points: [
      "Designed and developed responsive user interfaces using HTML, CSS and JavaScript.",
      "Improved usability and layout performance across devices.",
    ],
  },
  {
    period: "Jul 2022 — Aug 2022",
    role: "Software Application Developer",
    org: "Assam Power Distribution Company Ltd.",
    place: "Guwahati",
    points: [
      "Built a Meter Registry System interface with Flutter to improve usability for field applications.",
      "Designed and implemented RESTful APIs for data integration between systems.",
    ],
  },
];

const SKILLS = {
  "UI / UX Design": ["Figma", "Adobe XD", "Adobe Illustrator", "Adobe Photoshop", "Adobe Premiere Pro", "Sketch"],
  Frontend: ["React.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Flutter"],
  "Backend & Data": ["Node.js", "MongoDB", "Mongoose", "Python", "SQL", "RESTful APIs"],
  Tools: ["GitHub", "VS Code", "Postman", "Google Colab", "Roboflow"],
};

const MUDRA_STAGES = [
  { label: "Capture", detail: "Sourced image and video references of Sattriya double-handed mudras." },
  { label: "Annotate", detail: "Labelled and augmented frames for supervised training in Roboflow." },
  { label: "Train", detail: "Trained YOLOv5 / YOLOv8 object-detection models in Google Colab." },
  { label: "Recognise", detail: "Ran real-time inference on live video using OpenCV." },
];

const PROJECTS = [
  {
    id: "mudra",
    index: "C—01",
    title: "Recognition of Sattriya Dance Double-Handed Mudras",
    role: "Independent research · 2023 — 2024",
    meta: [
      ["Scope", "Dataset · Model · Inference"],
      ["Stack", "YOLOv8 · OpenCV · Roboflow"],
    ],
    body:
      "Sattriya is a classical Assamese dance form built on precise hand gestures, or mudras. This project trains an object-detection model to identify double-handed mudras from images and live video — annotating and augmenting a custom dataset, then running real-time inference to make a piece of intangible cultural heritage machine-readable.",
    process: MUDRA_STAGES,
  },
  {
    id: "zola",
    index: "C—02",
    title: "Zola Adventures Rides — Brand Identity",
    role: "Brand design · 2025",
    meta: [
      ["Scope", "Logo · Colour · Type · Guidelines"],
      ["Tools", "Illustrator · Figma"],
    ],
    body:
      "Logo, colour system and typography for an adventure-rides brand, packaged into a guideline document so the visual identity stayed consistent across every touchpoint — from vehicle livery to social templates.",
  },
  {
    id: "meter",
    index: "C—03",
    title: "Meter Registry System",
    role: "Interface + API · 2022",
    meta: [
      ["Scope", "Field interface · REST integration"],
      ["Stack", "Flutter · REST"],
    ],
    body:
      "A Flutter interface built at Assam Power Distribution Company Ltd. to make meter registration usable in the field, backed by RESTful APIs that moved records between systems without manual re-entry.",
  },
];

const PRINCIPLES = [
  {
    n: "01",
    t: "Systems over screens",
    d: "Tokens, components and Figma files that match the codebase, so the tenth screen costs less than the first.",
  },
  {
    n: "02",
    t: "Ship, then sharpen",
    d: "Working software in front of real users early; polish guided by what they actually do, not what the deck said.",
  },
  {
    n: "03",
    t: "Details are the product",
    d: "Spacing, empty states, error copy, loading. The unglamorous parts people feel before they notice.",
  },
];

const BRIEF_PROOF = [
  {
    n: "01",
    org: "SnS Inc · UI Designer · 2025",
    text:
      "Owned interface design end to end — wireframes, interactive Figma prototypes and the shipped UI — improving usability and visual consistency across the company's web applications.",
  },
  {
    n: "02",
    org: "Synthweb · SDE I · 2024 — 2025",
    text:
      "Built production features with React, Node and MongoDB across the full lifecycle, and automated internal processes that had been manual.",
  },
  {
    n: "03",
    org: "Independent research · 2023 — 2024",
    text:
      "Trained YOLOv5 / YOLOv8 to recognise Sattriya double-handed mudras, annotated the dataset in Roboflow and ran real-time inference with OpenCV.",
  },
];

const MARQUEE_ITEMS = [
  { text: "Chiranjib Das", face: "serif" },
  { text: "—", face: "dash" },
  { text: "CHIRANJIB DAS", face: "grotesk" },
  { text: "—", face: "dash" },
  { text: "CHIRANJIB DAS", face: "mono" },
  { text: "—", face: "dash" },
];

/* ---------------- helpers ---------------- */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -52% 0px", threshold: [0, 0.2, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function useLocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 20000);
    return () => clearInterval(t);
  }, []);
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(now);
}

function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return [copied, copy];
}

function SectionHead({ index, label, aside, title }) {
  return (
    <div>
      <div className="sec-top">
        <span>{index}</span>
        <span>{label}</span>
        {aside ? <span className="spacer">{aside}</span> : null}
      </div>
      <div className="sec-rule" />
      {title ? <h2 className="sec-title">{title}</h2> : null}
    </div>
  );
}

/* ---------------- header ---------------- */

function Header({ onNav, onBrief, active }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const time = useLocalTime();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id) => { setMenuOpen(false); onNav(id); };

  return (
    <header className={`site-head ${scrolled ? "is-scrolled" : ""}`}>
      <div className="head-top">
        <a
          href="#top"
          aria-label="Chiranjib Das — back to top"
          className="monogram"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            setMenuOpen(false);
          }}
        >
          C—D
        </a>

        <div className="head-meta">
          <span>Guwahati, IN</span>
          <span>26.14°N / 91.73°E</span>
          <span>{time} IST</span>
          <span>Available for work</span>
        </div>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? "Close index" : "Open index"}
          aria-expanded={menuOpen}
          aria-controls="mobile-index"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={13} aria-hidden="true" /> : <Menu size={13} aria-hidden="true" />}
          {menuOpen ? "Close" : "Index"}
        </button>
      </div>

      <div className="head-rule" />

      <nav className="nav-grid" aria-label="Sections">
        {navItems.map((n, i) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className={`nav-col ${active === n.id ? "is-active" : ""}`}
            aria-current={active === n.id ? "true" : undefined}
            onClick={(e) => { e.preventDefault(); go(n.id); }}
          >
            <span className="nav-dot" aria-hidden="true" />
            {n.label}
            <span className="nav-index">{String(i + 1).padStart(2, "0")}</span>
          </a>
        ))}
        <button type="button" className="nav-col" onClick={onBrief} title="60-second summary (Cmd/Ctrl + K)">
          <span className="nav-dot" aria-hidden="true" />
          Brief
          <span className="nav-index">↗</span>
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-sheet" id="mobile-index">
          {navItems.map((n, i) => (
            <button key={n.id} type="button" className="mobile-row" onClick={() => go(n.id)}>
              <span>{n.label}</span>
              <small>{String(i + 1).padStart(2, "0")}</small>
            </button>
          ))}
          <button
            type="button"
            className="mobile-row"
            onClick={() => { setMenuOpen(false); onBrief(); }}
          >
            <span>Recruiter brief</span>
            <small>↗</small>
          </button>
        </div>
      )}
    </header>
  );
}

/* ---------------- hero ---------------- */

function Hero({ onNav, onBrief }) {
  return (
    <section className="hero">
      <div className="hero-top">
        <span><span className="dot-live" aria-hidden="true" />Available for work</span>
        <span>Frontend engineer</span>
        <span>UI/UX designer</span>
        <span className="spacer">Guwahati, India</span>
      </div>

      <h1 className="hero-display">
        <span className="just-line"><span>Chiranjib</span><span>Das</span></span>
        <span className="just-line"><span>Frontend</span><span>&amp;</span><span>UI/UX</span></span>
      </h1>

      <div className="hero-body">
        <p className="hero-lede">
          I design the interface and build the frontend that holds it up — React, TypeScript, and a habit of
          shipping clean, user-centred products. Lately, also teaching a computer to read classical Assamese
          dance.
        </p>
        <div className="hero-facts">
          {HERO_FACTS.map((f) => (
            <div className="fact" key={f.k}>
              <span>{f.k}</span>
              <span>{f.v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-cta">
        <button type="button" className="cta-link" onClick={() => onNav("work")}>
          See the work <ArrowUpRight size={13} aria-hidden="true" />
        </button>
        <button type="button" className="cta-link" onClick={onBrief}>
          Recruiter brief <ArrowUpRight size={13} aria-hidden="true" />
        </button>
        <a className="cta-link" href={`mailto:${EMAIL}`}>
          Email <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

/* ---------------- about ---------------- */

function About() {
  return (
    <section id="about" className="cd-section">
      <Reveal>
        <SectionHead index="02" label="About" aside="Guwahati · B.Tech IT" title="A designer who ships the code." />
      </Reveal>

      <div className="about-grid">
        <Reveal>
          <p className="about-lead">
            A frontend engineer with a designer's eye — and a designer who can ship the code behind their own
            mockups.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="about-text">
            <p>
              I'm a Software Engineer based in Guwahati, with a B.Tech in Information Technology from Gauhati
              University. Over the past two years I've moved between UI/UX design and full-stack development —
              sometimes on the same project — building interfaces in Figma one week and the React components
              behind them the next.
            </p>
            <p>
              My focus is React.js and TypeScript on the frontend, Node.js and MongoDB on the backend, and a
              steady habit of treating clean code and design systems as the same discipline. Outside client
              work, I built a computer-vision project recognising Sattriya dance mudras — part technical
              exercise, part attempt to digitise a piece of Assamese cultural heritage.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="about-lower">
        <Reveal>
          <figure style={{ margin: 0 }}>
            <div className="portrait">
              <img src={PROFILE_IMG} alt="Portrait of Chiranjib Das" />
            </div>
            <figcaption className="portrait-cap">
              <span>Fig. 01 — C. Das</span>
              <span>Guwahati, IN</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={80}>
          <div>
            {PRINCIPLES.map((p) => (
              <div className="principle" key={p.n}>
                <div className="principle-n">{p.n}</div>
                <div>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- work ---------------- */

function Work() {
  const [openId, setOpenId] = useState(null);

  return (
    <section id="work" className="cd-section">
      <Reveal>
        <SectionHead
          index="01"
          label="Selected work"
          aside={`${String(PROJECTS.length).padStart(2, "0")} projects`}
          title="Interfaces, identities, and a machine that reads a dance."
        />
      </Reveal>

      <div className="work-list">
        {PROJECTS.map((p, i) => {
          const open = openId === p.id;
          return (
            <Reveal key={p.id} delay={i * 60}>
              <div className="work-item">
                <button
                  type="button"
                  className="work-btn"
                  aria-expanded={open}
                  aria-controls={`panel-${p.id}`}
                  onClick={() => setOpenId(open ? null : p.id)}
                >
                  <span className="work-idx">{p.index}</span>
                  <span>
                    <span className="work-title" style={{ display: "block" }}>{p.title}</span>
                    <span className="work-role">{p.role}</span>
                  </span>
                  <span className="work-meta">
                    {p.meta.map(([k, v]) => (
                      <span key={k}>{k} — {v}</span>
                    ))}
                  </span>
                  <span className="work-plus" aria-hidden="true">+</span>
                </button>

                <div
                  className={`work-panel ${open ? "is-open" : ""}`}
                  id={`panel-${p.id}`}
                  aria-hidden={!open}
                >
                  <div className="work-panel-inner">
                    <span aria-hidden="true" />
                    <div>
                      <p>{p.body}</p>
                      {p.process ? (
                        <div className="process">
                          {p.process.map((s, si) => (
                            <div className="process-step" key={s.label}>
                              <small>{String(si + 1).padStart(2, "0")}</small>
                              <strong>{s.label}</strong>
                              <span>{s.detail}</span>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- experience ---------------- */

function Experience() {
  return (
    <section id="experience" className="cd-section">
      <Reveal>
        <SectionHead
          index="03"
          label="Experience"
          aside={`${String(EXPERIENCE.length).padStart(2, "0")} roles`}
          title="Six roles, one thread."
        />
      </Reveal>

      <div className="exp-list">
        {EXPERIENCE.map((e, i) => (
          <Reveal key={e.role + e.org} delay={i * 40}>
            <div className="exp-row">
              <div className="exp-idx">{String(i + 1).padStart(2, "0")}</div>
              <div className="exp-period">{e.period}</div>
              <div className="exp-main">
                <h3 className="exp-role">{e.role}</h3>
                <div className="exp-org">{e.org} — {e.place}</div>
                <ul className="exp-points">
                  {e.points.map((p, pi) => (
                    <li key={pi}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- skills ---------------- */

function Skills() {
  return (
    <section id="skills" className="cd-section">
      <Reveal>
        <SectionHead
          index="04"
          label="Capabilities"
          aside={`${String(Object.keys(SKILLS).length).padStart(2, "0")} groups`}
          title="Tools, in the order I reach for them."
        />
      </Reveal>

      <div className="skills-grid">
        {Object.entries(SKILLS).map(([group, items], i) => (
          <Reveal key={group} delay={i * 60}>
            <div>
              <div className="skill-head">
                <span>{group}</span>
                <span>{String(items.length).padStart(2, "0")}</span>
              </div>
              <ul className="skill-list">
                {items.map((s, si) => (
                  <li key={s}>
                    <span>{s}</span>
                    <small>{String(si + 1).padStart(2, "0")}</small>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- contact / footer ---------------- */

function Contact({ onBrief }) {
  const [copied, copyEmail] = useCopyEmail();
  const time = useLocalTime();

  return (
    <footer id="contact" className="foot">
      <div className="foot-inner">
        <Reveal>
          <div className="foot-top">
            <span>05</span>
            <span>Contact</span>
            <span className="spacer">Guwahati · {time} IST · UTC +5:30</span>
          </div>
          <div className="sec-rule" />
          <h2 className="foot-title">
            <span className="just-line"><span>Building</span><span>something?</span></span>
          </h2>
        </Reveal>

        <div className="foot-grid">
          <div>
            <div className="foot-label">Email</div>
            <a className="foot-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <br />
            <button type="button" className="foot-copy" onClick={copyEmail}>
              {copied ? <Check size={11} aria-hidden="true" /> : <Copy size={11} aria-hidden="true" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div>
            <div className="foot-label">Elsewhere</div>
            <ul className="foot-links">
              <li><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={11} aria-hidden="true" /></a></li>
              <li><a href={GITHUB} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={11} aria-hidden="true" /></a></li>
              <li><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={11} aria-hidden="true" /></a></li>
            </ul>
          </div>

          <div>
            <div className="foot-label">Direct</div>
            <ul className="foot-links">
              <li><a href="tel:+919864887312">{PHONE}</a></li>
              <li><span className="muted">Guwahati, Assam, IN</span></li>
              <li><span className="muted">{time} IST</span></li>
            </ul>
          </div>

          <div>
            <div className="foot-label">Status</div>
            <ul className="foot-links">
              <li><span>Open to UI &amp; frontend roles</span></li>
              <li><span className="muted">Full-time · contract · remote</span></li>
              <li>
                <button
                  type="button"
                  onClick={onBrief}
                  style={{ background: "none", border: 0, padding: 0, cursor: "pointer", fontSize: 13.5, textDecoration: "underline", textUnderlineOffset: 4 }}
                >
                  Recruiter brief
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((half) => (
              <div className="marquee-half" key={half}>
                {MARQUEE_ITEMS.map((m, i) => (
                  <span key={`${half}-${i}`} className={`marquee-item ${m.face}`}>
                    {m.text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="foot-bottom">
        <span>© 2026 Chiranjib Das</span>
        <span>Hand-built with React — no template</span>
      </div>

      <p className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        Chiranjib Das — frontend engineer and UI/UX designer.
      </p>
    </footer>
  );
}

/* ---------------- recruiter brief ---------------- */

function RecruiterBrief({ onClose }) {
  const closeRef = useRef(null);
  const [copied, copyEmail] = useCopyEmail();
  const time = useLocalTime();

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="brief-layer" role="dialog" aria-modal="true" aria-labelledby="brief-title">
      <div className="brief-scrim brief-no-print" onClick={onClose} aria-hidden="true" />

      <aside className="brief-panel">
        <div className="brief-head brief-no-print">
          <span className="brief-label">Recruiter brief</span>
          <button ref={closeRef} type="button" className="brief-close" onClick={onClose} aria-label="Close recruiter brief">
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <p className="brief-label" style={{ margin: "16px 0 0" }}>The 60-second read</p>
        <h2 id="brief-title" className="cd-serif" style={{ fontSize: 30, margin: "8px 0 6px", lineHeight: 1.05 }}>
          Chiranjib Das
        </h2>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, opacity: 0.7 }}>
          Frontend engineer &amp; UI/UX designer · Guwahati, India · remote-friendly
        </p>

        <div className="brief-status">
          <span className="dot-live" aria-hidden="true" />
          Open to full-time UI &amp; frontend roles
        </div>

        <div className="brief-block">
          <div className="brief-label">The short version</div>
          <p style={{ margin: "9px 0 0", fontFamily: "'Bodoni Moda', serif", fontSize: 17, lineHeight: 1.45 }}>
            One person who can take a screen from a Figma file to a shipped React component — and keep the
            design system coherent while doing it. Interface design, frontend engineering, and enough backend
            to understand the whole feature.
          </p>
        </div>

        <div className="brief-block">
          <div className="brief-label">Proof of work</div>
          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 15 }}>
            {BRIEF_PROOF.map((p) => (
              <div key={p.n} style={{ display: "grid", gridTemplateColumns: "16px 1fr", gap: 9 }}>
                <span className="brief-label" style={{ paddingTop: 2 }}>{p.n}</span>
                <div>
                  <div className="brief-label" style={{ marginBottom: 3, opacity: 0.75 }}>{p.org}</div>
                  <div style={{ fontSize: 14, lineHeight: 1.6 }}>{p.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="brief-block">
          <div className="brief-label">Core stack</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
            {["React", "TypeScript", "JavaScript (ES6+)", "Node.js", "MongoDB", "Figma", "Flutter", "REST APIs"].map((s) => (
              <span key={s} className="brief-chip">{s}</span>
            ))}
          </div>
        </div>

        <div className="brief-block">
          <div className="brief-label">Education</div>
          <div style={{ marginTop: 8, fontSize: 14, lineHeight: 1.55 }}>
            <strong style={{ fontWeight: 600 }}>B.Tech, Information Technology</strong> — Gauhati University
          </div>
        </div>

        <div className="brief-block">
          <div className="brief-label">Contact</div>
          <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 9, fontSize: 14 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
              <a href={`mailto:${EMAIL}`} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>{EMAIL}</a>
              <button type="button" onClick={copyEmail} className="foot-copy brief-no-print" style={{ marginTop: 0 }}>
                {copied ? <Check size={11} aria-hidden="true" /> : <Copy size={11} aria-hidden="true" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <a href="tel:+919864887312">{PHONE}</a>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>LinkedIn</a>
              <a href={GITHUB} target="_blank" rel="noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>GitHub</a>
            </div>
            <div style={{ fontSize: 12.5, opacity: 0.6 }}>Guwahati · {time} IST · UTC +5:30</div>
          </div>
        </div>

        <div className="brief-actions brief-no-print">
          <a href={`mailto:${EMAIL}`} className="btn-solid">
            <Mail size={13} aria-hidden="true" /> Email Chiranjib
          </a>
          <button type="button" className="btn-outline" onClick={() => window.print()}>
            <Download size={13} aria-hidden="true" /> Save as PDF
          </button>
        </div>

        <p className="brief-note brief-no-print">
          "Save as PDF" opens your browser's print dialog — pick "Save as PDF" to keep this brief as a clean
          one-page handoff. Work samples and the full history are on the page behind this panel.
        </p>
      </aside>
    </div>
  );
}

/* ---------------- root ---------------- */

export default function Portfolio() {
  const [briefOpen, setBriefOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const closeBrief = useCallback(() => setBriefOpen(false), []);
  const openBrief = useCallback(() => setBriefOpen(true), []);

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    document.body.style.overflow = briefOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [briefOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setBriefOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="cd-root" id="top">
      {styles}
      <a href="#work" className="cd-skip" onClick={(e) => { e.preventDefault(); scrollTo("work"); }}>
        Skip to work
      </a>

      <Header onNav={scrollTo} onBrief={openBrief} active={active} />

      <main>
        <Hero onNav={scrollTo} onBrief={openBrief} />
        <div className="weave-rule" aria-hidden="true" />
        <Work />
        <About />
        <Experience />
        <Skills />
      </main>

      <Contact onBrief={openBrief} />

      {briefOpen && <RecruiterBrief onClose={closeBrief} />}
    </div>
  );
}
