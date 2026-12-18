
(() => {
  'use strict';

  const PORTRAITS = {
    volkan:  'assets/03_선수_프로필/볼칸_프로필.webp',
    taepung: 'assets/03_선수_프로필/태풍_프로필.webp',
    iron:    'assets/03_선수_프로필/아이언_프로필.webp',
    guard:   'assets/03_선수_프로필/가드_프로필.webp',
    viper:   'assets/03_선수_프로필/바이퍼_프로필.webp',
  };

  const FIGHTER_POSES_SRC = {
    volkan: { idle: 'assets/04_선수_동작_볼칸/볼칸_01_기본가드_idle.webp', jab: 'assets/04_선수_동작_볼칸/볼칸_02_잽_jab.webp', straight: 'assets/04_선수_동작_볼칸/볼칸_03_스트레이트_straight.webp', hook: 'assets/04_선수_동작_볼칸/볼칸_04_훅_hook.webp', uppercut: 'assets/04_선수_동작_볼칸/볼칸_05_어퍼컷_uppercut.webp', body: 'assets/04_선수_동작_볼칸/볼칸_06_바디_body.webp', duck: 'assets/04_선수_동작_볼칸/볼칸_07_더킹_duck.webp', parry: 'assets/04_선수_동작_볼칸/볼칸_08_패링_parry.webp', hurt: 'assets/04_선수_동작_볼칸/볼칸_09_피격_hurt.webp', ko: 'assets/04_선수_동작_볼칸/볼칸_10_KO_ko.webp', win: 'assets/04_선수_동작_볼칸/볼칸_11_승리_win.webp' },
    taepung: { idle: 'assets/05_선수_동작_태풍/태풍_01_기본가드_idle.webp', jab: 'assets/05_선수_동작_태풍/태풍_02_잽_jab.webp', straight: 'assets/05_선수_동작_태풍/태풍_03_스트레이트_straight.webp', hook: 'assets/05_선수_동작_태풍/태풍_04_훅_hook.webp', uppercut: 'assets/05_선수_동작_태풍/태풍_05_어퍼컷_uppercut.webp', body: 'assets/05_선수_동작_태풍/태풍_06_바디_body.webp', duck: 'assets/05_선수_동작_태풍/태풍_07_더킹_duck.webp', parry: 'assets/05_선수_동작_태풍/태풍_08_패링_parry.webp', hurt: 'assets/05_선수_동작_태풍/태풍_09_피격_hurt.webp', ko: 'assets/05_선수_동작_태풍/태풍_10_KO_ko.webp', win: 'assets/05_선수_동작_태풍/태풍_11_승리_win.webp' },
    iron: { idle: 'assets/06_선수_동작_아이언/아이언_01_기본가드_idle.webp', jab: 'assets/06_선수_동작_아이언/아이언_02_잽_jab.webp', straight: 'assets/06_선수_동작_아이언/아이언_03_스트레이트_straight.webp', hook: 'assets/06_선수_동작_아이언/아이언_04_훅_hook.webp', uppercut: 'assets/06_선수_동작_아이언/아이언_05_어퍼컷_uppercut.webp', body: 'assets/06_선수_동작_아이언/아이언_06_바디_body.webp', duck: 'assets/06_선수_동작_아이언/아이언_07_더킹_duck.webp', parry: 'assets/06_선수_동작_아이언/아이언_08_패링_parry.webp', hurt: 'assets/06_선수_동작_아이언/아이언_09_피격_hurt.webp', ko: 'assets/06_선수_동작_아이언/아이언_10_KO_ko.webp', win: 'assets/06_선수_동작_아이언/아이언_11_승리_win.webp' },
    guard: { idle: 'assets/07_선수_동작_가드/가드_01_기본가드_idle.webp', jab: 'assets/07_선수_동작_가드/가드_02_잽_jab.webp', straight: 'assets/07_선수_동작_가드/가드_03_스트레이트_straight.webp', hook: 'assets/07_선수_동작_가드/가드_04_훅_hook.webp', uppercut: 'assets/07_선수_동작_가드/가드_05_어퍼컷_uppercut.webp', body: 'assets/07_선수_동작_가드/가드_06_바디_body.webp', duck: 'assets/07_선수_동작_가드/가드_07_더킹_duck.webp', parry: 'assets/07_선수_동작_가드/가드_08_패링_parry.webp', hurt: 'assets/07_선수_동작_가드/가드_09_피격_hurt.webp', ko: 'assets/07_선수_동작_가드/가드_10_KO_ko.webp', win: 'assets/07_선수_동작_가드/가드_11_승리_win.webp' },
    viper: { idle: 'assets/08_선수_동작_바이퍼/바이퍼_01_기본가드_idle.webp', jab: 'assets/08_선수_동작_바이퍼/바이퍼_02_잽_jab.webp', straight: 'assets/08_선수_동작_바이퍼/바이퍼_03_스트레이트_straight.webp', hook: 'assets/08_선수_동작_바이퍼/바이퍼_04_훅_hook.webp', uppercut: 'assets/08_선수_동작_바이퍼/바이퍼_05_어퍼컷_uppercut.webp', body: 'assets/08_선수_동작_바이퍼/바이퍼_06_바디_body.webp', duck: 'assets/08_선수_동작_바이퍼/바이퍼_07_더킹_duck.webp', parry: 'assets/08_선수_동작_바이퍼/바이퍼_08_패링_parry.webp', hurt: 'assets/08_선수_동작_바이퍼/바이퍼_09_피격_hurt.webp', ko: 'assets/08_선수_동작_바이퍼/바이퍼_10_KO_ko.webp', win: 'assets/08_선수_동작_바이퍼/바이퍼_11_승리_win.webp' },
  };
  const REF_SRC = 'assets/02_심판/심판.webp';

  const ROSTER = [
    { id: 'volkan',  name: '볼칸',   style: '올 라운더',     power: 80, agility: 78, hpStat: 85, stamina: 82, tint: 0xffffff, scale: 1.02, stance: 'right' },
    { id: 'taepung', name: '태풍',   style: '스피드스터',    power: 68, agility: 95, hpStat: 76, stamina: 92, tint: 0xffffff, scale: 0.95, stance: 'left'  },
    { id: 'iron',    name: '아이언', style: '파워 펀처',     power: 96, agility: 64, hpStat: 88, stamina: 70, tint: 0xffffff, scale: 1.07, stance: 'right' },
    { id: 'guard',   name: '가드',   style: '철벽 카운터',   power: 76, agility: 74, hpStat: 96, stamina: 86, tint: 0xffffff, scale: 1.03, stance: 'right' },
    { id: 'viper',   name: '바이퍼', style: '콤보 테크니션', power: 82, agility: 90, hpStat: 74, stamina: 95, tint: 0xffffff, scale: 0.97, stance: 'left'  },
  ];

  // Rank storage
  const RANK_KEY = 'tire_fight_3d_rank_v1';
  let rankData = { rp: 1000, wins: 0, losses: 0 };
  try { const s = localStorage.getItem(RANK_KEY); if (s) rankData = Object.assign(rankData, JSON.parse(s)); } catch (e) {}
  function saveRank() { try { localStorage.setItem(RANK_KEY, JSON.stringify(rankData)); } catch (e) {} }
  function getTier(rp) {
    if (rp >= 1600) return { name: '챔피언', color: '#fde047' };
    if (rp >= 1400) return { name: '마스터', color: '#c084fc' };
    if (rp >= 1250) return { name: '플래티넘', color: '#67e8f9' };
    if (rp >= 1120) return { name: '골드', color: '#fbbf24' };
    if (rp >= 1030) return { name: '실버', color: '#cbd5e1' };
    return { name: '브론즈', color: '#d97706' };
  }

  // ==================== AUDIO ENGINE ====================
  const AudioFX = {
    ctx: null, muted: false, shortNoise: null,
    bgmMode: 'none',
    bgmTimer: null,
    bgmStep: 0,
    init() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) { this.ctx = new AC(); this.shortNoise = this.makeNoise(0.16); }
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      this.syncBGM();
    },
    toggleMute() {
      this.muted = !this.muted;
      if (this.muted) { this.stopBGM(); if (typeof stopAnnouncer==='function') stopAnnouncer(); } else this.syncBGM();
      return this.muted;
    },
    stopBGM() {
      if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }
      if(this.musicBus){const b=this.musicBus,c=this.musicComp,t=this.ctx.currentTime;b.gain.setTargetAtTime(0,t,.025);setTimeout(()=>{b.disconnect();c.disconnect();},180);this.musicBus=null;this.musicComp=null;}
      this.bgmMode = 'none';
    },
    setBGM(targetMode) {
      if (this.muted || !this.ctx) { this.bgmMode = 'none'; return; }
      if (this.bgmMode === targetMode) return;
      this.stopBGM();
      this.bgmMode = targetMode;
      this.bgmStep = 0;
      // Original sports-broadcast theme: syncopated live-kit-inspired beat, distorted bass and brass-like riff.
      const game=targetMode==='game', bpm=game?132:104, step=60/bpm/4;
      const ctx=this.ctx, out=ctx.createGain(), comp=ctx.createDynamicsCompressor();
      out.gain.value=game?.36:.43;comp.threshold.value=-19;comp.ratio.value=3;out.connect(comp).connect(ctx.destination);
      this.musicBus=out;this.musicComp=comp;
      const tone=(freq,dur,vol,type,cut,t,slide=0)=>{
        const o=ctx.createOscillator(), f=ctx.createBiquadFilter(), g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);
        if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+Math.min(.08,dur*.8));
        f.type='lowpass';f.frequency.setValueAtTime(cut,t);f.frequency.exponentialRampToValueAtTime(Math.max(90,cut*.43),t+dur);
        g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+.009);g.gain.exponentialRampToValueAtTime(.001,t+dur);
        o.connect(f).connect(g).connect(out);o.start(t);o.stop(t+dur+.012);
      };
      const noise=(filter,freq,dur,vol,t)=>{
        const src=ctx.createBufferSource(), f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=this.shortNoise;f.type=filter;f.frequency.value=freq;
        g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
        src.connect(f).connect(g).connect(out);src.start(t);src.stop(t+dur);
      };
      const roots=[55,55,65.406,49], riff=[0,0,7,0,3,0,10,7], note=(base,n)=>base*2**(n/12);
      const schedule=()=>{
        if(this.muted||this.bgmMode!==targetMode)return;
        const i=this.bgmStep++,s=i%16,bar=Math.floor(i/16)%8,root=roots[Math.floor(bar/2)];
        const t=ctx.currentTime+.008, kick=game?[0,3,6,8,11,14]:[0,6,8,11];
        if(kick.includes(s)){tone(125,.18,.80,'sine',500,t,37);noise('lowpass',800,.034,.13,t);}
        if(s===4||s===12){noise('bandpass',1900,.145,.43,t);tone(196,.11,.24,'triangle',700,t,110);}
        if(s%2===0||game&&s%4===3)noise('highpass',7400,s===14?.10:.038,s%4===2?.12:.06,t);
        if([0,3,6,8,10,14].includes(s)){const n=riff[(bar*3+s)%riff.length];tone(note(root,n),step*(s===0?3:1.7),.48,'sawtooth',420,t);tone(note(root,n)*.5,step*1.8,.28,'sine',160,t);}
        if((game?[0,6,10,14]:[0,7,12]).includes(s)){
          const lead=note(root*4,[0,3,7,10,7,3,5,0][(bar+s/2|0)%8]);
          tone(lead,step*2.6,.20,'sawtooth',1550,t);tone(lead*1.5,step*1.6,.07,'triangle',1300,t);
        }
        if(bar%4===3&&s>=13)noise('bandpass',2400,.09,.12+(s-13)*.06,t);
      };
      schedule();this.bgmTimer=setInterval(schedule,step*1000);
    },
    syncBGM() {
      if (this.muted || !this.ctx) { this.stopBGM(); return; }
      if (typeof phase === 'undefined' || phase === 'menu') this.setBGM('menu');
      else if (phase === 'playing' || phase === 'countdown') this.setBGM('game');
      else this.stopBGM();
    },
    makeNoise(d) {
      const sr = this.ctx.sampleRate, buf = this.ctx.createBuffer(1, Math.floor(sr * d), sr), data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      return buf;
    },
    whoosh(pitch = 420) {
      if (this.muted || !this.ctx || !this.shortNoise) return;
      const t = this.ctx.currentTime, src = this.ctx.createBufferSource(); src.buffer = this.shortNoise;
      const flt = this.ctx.createBiquadFilter(); flt.type = 'bandpass';
      flt.frequency.setValueAtTime(pitch * 0.65, t); flt.frequency.exponentialRampToValueAtTime(pitch * 1.45, t + 0.06);
      flt.Q.value = 1.4;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.11, t + 0.035); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      src.connect(flt).connect(g).connect(this.ctx.destination); src.start(t); src.stop(t + 0.13);
    },
    dodge() {
      if (this.muted || !this.ctx || !this.shortNoise) return;
      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource(); src.buffer = this.shortNoise;
      const flt = this.ctx.createBiquadFilter(); flt.type = 'bandpass';
      flt.frequency.setValueAtTime(3200, t); flt.frequency.exponentialRampToValueAtTime(750, t + 0.14);
      flt.Q.value = 1.9;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.50, t + 0.016); g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      src.connect(flt).connect(g).connect(this.ctx.destination); src.start(t); src.stop(t + 0.16);
    },
    parry() {
      if (this.muted || !this.ctx || !this.shortNoise) return;
      const t = this.ctx.currentTime, src = this.ctx.createBufferSource(); src.buffer = this.shortNoise;
      const flt = this.ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = 2100; flt.Q.value = 2.0;
      const ng = this.ctx.createGain(); ng.gain.setValueAtTime(0.45, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      src.connect(flt).connect(ng).connect(this.ctx.destination); src.start(t); src.stop(t + 0.10);
      const o = this.ctx.createOscillator(), og = this.ctx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(640, t); o.frequency.exponentialRampToValueAtTime(980, t + 0.10);
      og.gain.setValueAtTime(0.24, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(og).connect(this.ctx.destination); o.start(t); o.stop(t + 0.17);
    },
    hit(heavy = false, isCounter = false) {
      if (this.muted || !this.ctx || !this.shortNoise) return;
      const t = this.ctx.currentTime;
      // Deep punch body thud (louder & heavier)
      const osc = this.ctx.createOscillator(), og = this.ctx.createGain();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(heavy ? 150 : 190, t); osc.frequency.exponentialRampToValueAtTime(heavy ? 26 : 42, t + (heavy ? 0.26 : 0.16));
      og.gain.setValueAtTime(heavy ? 0.92 : 0.65, t); og.gain.exponentialRampToValueAtTime(0.001, t + (heavy ? 0.28 : 0.18));
      osc.connect(og).connect(this.ctx.destination); osc.start(t); osc.stop(t + 0.30);
      // Sub kick layer for extra weight
      const sub = this.ctx.createOscillator(), sg = this.ctx.createGain();
      sub.type = 'sine'; sub.frequency.setValueAtTime(heavy ? 92 : 112, t); sub.frequency.exponentialRampToValueAtTime(24, t + (heavy ? 0.24 : 0.14));
      sg.gain.setValueAtTime(heavy ? 0.72 : 0.44, t); sg.gain.exponentialRampToValueAtTime(0.001, t + (heavy ? 0.26 : 0.16));
      sub.connect(sg).connect(this.ctx.destination); sub.start(t); sub.stop(t + 0.28);
      // Crisp glove-to-skin slap/crack noise
      const src = this.ctx.createBufferSource(); src.buffer = this.shortNoise;
      const flt = this.ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = heavy ? 2400 : 3000;
      const ng = this.ctx.createGain(); ng.gain.setValueAtTime(heavy ? 0.76 : 0.50, t); ng.gain.exponentialRampToValueAtTime(0.001, t + (heavy ? 0.13 : 0.08));
      src.connect(flt).connect(ng).connect(this.ctx.destination); src.start(t); src.stop(t + 0.15);
      if (isCounter) {
        const p = this.ctx.createOscillator(), pg = this.ctx.createGain();
        p.type = 'sine'; p.frequency.setValueAtTime(520, t); p.frequency.exponentialRampToValueAtTime(920, t + 0.14);
        pg.gain.setValueAtTime(0.30, t); pg.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        p.connect(pg).connect(this.ctx.destination); p.start(t); p.stop(t + 0.23);
      }
    },
    block() {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(125, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.09);
      g.gain.setValueAtTime(0.28, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + 0.11);
    },
    bell(times = 1) {
      if (this.muted || !this.ctx) return;
      for (let i = 0; i < times; i++) {
        const t = this.ctx.currentTime + i * 0.22;
        [784, 1568].forEach((f, idx) => {
          const o = this.ctx.createOscillator(), g = this.ctx.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(f, t);
          g.gain.setValueAtTime(idx === 0 ? 0.24 : 0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.78);
          o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + 0.8);
        });
      }
    },
    countdownTick(n) {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime, sub = this.ctx.createOscillator(), sg = this.ctx.createGain();
      sub.type = 'sine'; sub.frequency.setValueAtTime(98, t); sub.frequency.exponentialRampToValueAtTime(34, t + 0.28);
      sg.gain.setValueAtTime(0.34, t); sg.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      sub.connect(sg).connect(this.ctx.destination); sub.start(t); sub.stop(t + 0.31);
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'triangle'; const f = 320 + (5 - n) * 80;
      o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.72, t + 0.18);
      g.gain.setValueAtTime(0.20, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
      o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + 0.20);
    },
    drumroll(duration = 2.15) {
      if (this.muted || !this.ctx || !this.shortNoise) return;
      const t0 = this.ctx.currentTime, step = 0.055, count = Math.floor(duration / step);
      for (let i = 0; i < count; i++) {
        const t = t0 + i * step, pr = i / count, src = this.ctx.createBufferSource(); src.buffer = this.shortNoise;
        const flt = this.ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = 950 + pr * 700; flt.Q.value = 1.6;
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.05 + pr * 0.24, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.044);
        src.connect(flt).connect(g).connect(this.ctx.destination); src.start(t); src.stop(t + 0.05);
      }
      const tc = t0 + duration, boom = this.ctx.createOscillator(), bg = this.ctx.createGain();
      boom.type = 'sine'; boom.frequency.setValueAtTime(110, tc); boom.frequency.exponentialRampToValueAtTime(32, tc + 0.65);
      bg.gain.setValueAtTime(0.45, tc); bg.gain.exponentialRampToValueAtTime(0.001, tc + 0.68);
      boom.connect(bg).connect(this.ctx.destination); boom.start(tc); boom.stop(tc + 0.7);
    },
    crowdCheer(d = 1.4) {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime, src = this.ctx.createBufferSource(); src.buffer = this.makeNoise(d);
      const flt = this.ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = 620; flt.Q.value = 0.7;
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.16, t + 0.22); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      src.connect(flt).connect(g).connect(this.ctx.destination); src.start(t); src.stop(t + d + 0.05);
    },
    tick() {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(660, t);
      g.gain.setValueAtTime(0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + 0.05);
    },
    select() {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      const o1 = this.ctx.createOscillator(), g1 = this.ctx.createGain();
      o1.type = 'triangle'; o1.frequency.setValueAtTime(520, t); o1.frequency.exponentialRampToValueAtTime(840, t + 0.065);
      g1.gain.setValueAtTime(0.18, t); g1.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      o1.connect(g1).connect(this.ctx.destination); o1.start(t); o1.stop(t + 0.10);
      const o2 = this.ctx.createOscillator(), g2 = this.ctx.createGain();
      o2.type = 'sine'; o2.frequency.setValueAtTime(1040, t + 0.03);
      g2.gain.setValueAtTime(0.10, t + 0.03); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
      o2.connect(g2).connect(this.ctx.destination); o2.start(t + 0.03); o2.stop(t + 0.14);
    }
  };
  // REAL Studio-Quality Korean UFC Ring Announcer Clips (base64 inlined MP3!)
  const ANNOUNCER_CLIPS = {
    countdown: new Audio('assets/audio/announcer-1.mp3'),
    intro:     new Audio('assets/audio/announcer-2.mp3'),
    red:       new Audio('assets/audio/announcer-3.mp3'),
    blue:      new Audio('assets/audio/announcer-4.mp3'),
  };
  Object.values(ANNOUNCER_CLIPS).forEach(a => { a.preload = 'auto'; a.volume = 1.0; });
  function stopAnnouncer() {
    Object.values(ANNOUNCER_CLIPS).forEach(a => { try { a.pause(); a.currentTime = 0; } catch (e) {} });
  }
  function playAnnouncer(key) {
    if (AudioFX.muted) return;
    stopAnnouncer();
    const a = ANNOUNCER_CLIPS[key];
    if (a) { a.currentTime = 0; a.volume = 1.0; a.play().catch(() => {}); }
  }

  // ==================== MOVES ====================
  const MOVES = {
    jab:      { label: '잽',       score: 1, dmg: 6,  stam: 8,  windup: 0.12, active: 0.22, recover: 0.24, level: 'high',  type: 'straight', heavy: false },
    straight: { label: '스트레이트', score: 2, dmg: 10, stam: 14, windup: 0.20, active: 0.28, recover: 0.30, level: 'high',  type: 'straight', heavy: true  },
    body:     { label: '바디',     score: 2, dmg: 9,  stam: 12, windup: 0.19, active: 0.26, recover: 0.29, level: 'body',  type: 'body',     heavy: false },
    hook:     { label: '훅',       score: 3, dmg: 13, stam: 17, windup: 0.24, active: 0.30, recover: 0.34, level: 'high',  type: 'hook',     heavy: true  },
    uppercut: { label: '어퍼컷',   score: 4, dmg: 17, stam: 21, windup: 0.28, active: 0.34, recover: 0.38, level: 'upper', type: 'upper',    heavy: true  },
  };

  // ==================== BLAZING FAST 3D OCTAGON ARENA ====================
  let canvas = document.getElementById('game-canvas');
  let renderer, useWebGL=true;
  try {
    renderer=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false,alpha:false,failIfMajorPerformanceCaveat:false});
    renderer.shadowMap.enabled=false;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.25));
    renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
  } catch (error) {
    useWebGL=false;
    const replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);canvas=replacement;
    const ctx=canvas.getContext('2d',{alpha:false});
    renderer={setPixelRatio(){},setSize(w,h){const r=Math.min(1,1152/w,820/h);canvas.width=Math.round(w*r);canvas.height=Math.round(h*r);},render(){drawCompatibility(ctx);}};
    console.info('WebGL unavailable; enabling compatible 2D match rendering.');
  }
  const performanceLabel=document.getElementById('render-mode-label');
  if(performanceLabel){performanceLabel.textContent=useWebGL?'실사 아레나':'2D 호환 모드';performanceLabel.title=useWebGL?'실제 선수 이미지와 3D 경기장 결합':'이 브라우저가 WebGL을 지원하지 않아 이미지 기반 호환 모드로 실행합니다.';}
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x232329);
  scene.fog = new THREE.FogExp2(0x232329, 0.025);

  const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 75);
  const camModes = [
    { name: '관찰자',  pos: new THREE.Vector3(0, 1.40, 4.35), target: new THREE.Vector3(0, 1.00, 0) },
    { name: '로우앵글', pos: new THREE.Vector3(0, 1.14, 4.33), target: new THREE.Vector3(0, 1.00, 0) },
    { name: '클로즈업', pos: new THREE.Vector3(0, 1.34, 3.95), target: new THREE.Vector3(0, 1.00, 0) },
    { name: '하이뷰',  pos: new THREE.Vector3(0, 1.68, 4.62), target: new THREE.Vector3(0, 1.00, 0) },
  ];
  const CEREMONY_CAM = { pos: new THREE.Vector3(0, 1.40, 4.35), target: new THREE.Vector3(0, 1.02, -0.20) };
  let camIndex = 0;
  const curCamPos = camModes[0].pos.clone(), curCamTarget = camModes[0].target.clone();
  camera.position.copy(curCamPos); camera.lookAt(curCamTarget);

  scene.add(new THREE.HemisphereLight(0xe8efff, 0x766354, .68));
  const keyLight = new THREE.DirectionalLight(0xfff3e3, 1.05); keyLight.position.set(1.5, 6.5, 4.5); scene.add(keyLight);
  const fill = new THREE.DirectionalLight(0xd8e9ff, .45); fill.position.set(-3,3,1); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, .5); rim.position.set(0,4,-4); scene.add(rim);

  function makeOctagonMatTex() {
    const c=document.createElement('canvas');c.width=c.height=1024;const ctx=c.getContext('2d');
    ctx.fillStyle='#d8d7d1';ctx.fillRect(0,0,1024,1024);
    const grain=ctx.getImageData(0,0,1024,1024);let z=1701;
    for(let i=0;i<grain.data.length;i+=4){z=(z*1664525+1013904223)>>>0;const d=(z/4294967296-.5)*15;grain.data[i]+=d;grain.data[i+1]+=d;grain.data[i+2]+=d;}
    ctx.putImageData(grain,0,0);
    ctx.translate(512,512);ctx.strokeStyle='#202124';ctx.lineWidth=10;ctx.beginPath();
    for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;ctx.lineTo(Math.cos(a)*455,Math.sin(a)*455);}ctx.closePath();ctx.stroke();
    ctx.lineWidth=2;ctx.strokeStyle='#93938d';ctx.beginPath();ctx.arc(0,0,240,0,Math.PI*2);ctx.stroke();
    ctx.fillStyle='#ab202c';ctx.fillRect(-438,-9,110,18);ctx.fillStyle='#225e9e';ctx.fillRect(328,-9,110,18);
    ctx.textAlign='center';ctx.fillStyle='#252525';ctx.font='italic 900 64px Arial';ctx.fillText('TIRE FIGHT',0,230);
    ctx.font='bold 24px Arial';ctx.letterSpacing='4px';ctx.fillText('C H A M P I O N S H I P',0,268);
    const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;
  }
  function makeTireTex() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 64;
    const ctx = c.getContext('2d'); ctx.fillStyle = '#181b20'; ctx.fillRect(0, 0, 128, 64);
    for (let x = 0; x < 128; x += 16) { ctx.fillStyle = '#0c0e11'; ctx.fillRect(x, 0, 4, 64); ctx.fillStyle = '#2a303c'; ctx.fillRect(x + 5, 4, 8, 24); ctx.fillRect(x + 5, 36, 8, 24); }
    const tex = new THREE.CanvasTexture(c); tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, 1); return tex;
  }
  function makeFenceTex() {
    const c = document.createElement('canvas'); c.width = 48; c.height = 48;
    const ctx = c.getContext('2d'); ctx.clearRect(0, 0, 48, 48);
    ctx.strokeStyle = 'rgba(24,28,36,0.72)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(24, 0); ctx.lineTo(48, 24); ctx.lineTo(24, 48); ctx.closePath(); ctx.stroke();
    const tex = new THREE.CanvasTexture(c); tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(14, 6); return tex;
  }

  const arenaMat = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.7, 0.25, 8), new THREE.MeshBasicMaterial({color:0xc4c3bd,toneMapped:false}));
  arenaMat.position.y=-.125;arenaMat.rotation.y=Math.PI/8;scene.add(arenaMat);
  const matTop=new THREE.Mesh(new THREE.CircleGeometry(5.5,8,Math.PI/8),new THREE.MeshBasicMaterial({map:makeOctagonMatTex(),toneMapped:false}));matTop.rotation.x=-Math.PI/2;matTop.position.y=.002;scene.add(matTop);
  const crowdTexture = new THREE.TextureLoader().load('assets/arena/distant-stands.webp');
  crowdTexture.encoding = THREE.sRGBEncoding; crowdTexture.wrapS=THREE.RepeatWrapping;crowdTexture.repeat.set(3,1);
  const crowdWall = new THREE.Mesh(new THREE.CylinderGeometry(19,19,8.8,40,1,true,Math.PI*.40,Math.PI*1.20),
    new THREE.MeshBasicMaterial({map:crowdTexture, side:THREE.BackSide, color:0xc8c8ca,toneMapped:false}));
  crowdWall.position.y=3.75;scene.add(crowdWall);
  // Photographic stands: no low-poly spectator silhouettes.
  // Stadium ring-side infrastructure: rail, LED fascia and suspended light bar.
  const railMat=new THREE.MeshStandardMaterial({color:0x242529,roughness:.48,metalness:.5});
  for(let i=0;i<5;i++){
    const rail=new THREE.Mesh(new THREE.TorusGeometry(7.6+i*1.26,.045,5,52,Math.PI*1.1),railMat);
    rail.rotation.x=Math.PI/2;rail.rotation.z=Math.PI*.02;rail.position.y=.66+i*.49;scene.add(rail);
  }
  const bannerCanvas=document.createElement('canvas');bannerCanvas.width=1024;bannerCanvas.height=96;
  const bc=bannerCanvas.getContext('2d');bc.fillStyle='#ac1827';bc.fillRect(0,0,1024,96);bc.fillStyle='#fff';bc.textAlign='center';bc.font='italic bold 47px Arial';bc.fillText('TIRE FIGHT   •   CHAMPIONSHIP',512,64);
  const bannerTex=new THREE.CanvasTexture(bannerCanvas);bannerTex.encoding=THREE.sRGBEncoding;bannerTex.wrapS=THREE.RepeatWrapping;bannerTex.repeat.set(-3,1);bannerTex.offset.x=1;
  const fascia=new THREE.Mesh(new THREE.CylinderGeometry(6.05,6.05,.34,32,1,true,Math.PI*.46,Math.PI*1.08),new THREE.MeshBasicMaterial({map:bannerTex,side:THREE.DoubleSide,toneMapped:false}));fascia.position.y=.16;scene.add(fascia);
  const truss = new THREE.Mesh(new THREE.TorusGeometry(4.8,.048,5,40),railMat);truss.rotation.x=Math.PI/2;truss.position.y=3.85;scene.add(truss);
  const lampMat=new THREE.MeshBasicMaterial({color:0xfff7e9});const lampGeo=new THREE.BoxGeometry(.45,.08,.21);
  for(let i=0;i<16;i++){const ang=i*Math.PI/8;const lamp=new THREE.Mesh(lampGeo,lampMat);lamp.position.set(Math.cos(ang)*4.8,3.78,Math.sin(ang)*4.8);lamp.rotation.y=-ang;scene.add(lamp);}
  const fenceMat = new THREE.MeshBasicMaterial({ map: makeFenceTex(), transparent: true, opacity: 0.29, side: THREE.DoubleSide });
  for (let i = 0; i < 8; i++) {
    const a1 = (i * Math.PI) / 4 + Math.PI / 8, a2 = ((i + 1) * Math.PI) / 4 + Math.PI / 8;
    const x1 = Math.cos(a1)*5.3, z1 = Math.sin(a1)*5.3, x2 = Math.cos(a2)*5.3, z2 = Math.sin(a2)*5.3;
    if (z1 < 2.2 || z2 < 2.2) {
      const mx = (x1+x2)/2, mz = (z1+z2)/2, len = Math.hypot(x2-x1, z2-z1);
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(len, 2.2), fenceMat);
      panel.position.set(mx, 1.1, mz); panel.lookAt(0, 1.1, 0); scene.add(panel);
      const postColor = (x1 < -2 && z1 < 0) ? 0xdc2626 : (x1 > 2 && z1 < 0) ? 0x2563eb : 0x1e2430;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 2.4, 6), new THREE.MeshBasicMaterial({ color: postColor,toneMapped:false }));
      post.position.set(x1, 1.2, z1); scene.add(post);
    }
  }

  // Central Tire (compact authentic 1v1 spacing!)
  const tire = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.105, 14, 48), new THREE.MeshLambertMaterial({ map: makeTireTex(), color: 0x252525 }));
  tire.rotation.x = Math.PI / 2; tire.position.set(0, 0.115, 0.05); scene.add(tire);
  const tread = new THREE.InstancedMesh(new THREE.BoxGeometry(.105,.031,.055),new THREE.MeshStandardMaterial({color:0x303030,roughness:.96}),36);
  const treadObj=new THREE.Object3D();for(let i=0;i<36;i++){const a=i*Math.PI*2/36;treadObj.position.set(Math.cos(a)*.39,.208,.05+Math.sin(a)*.39);treadObj.rotation.set(0,-a,0);treadObj.updateMatrix();tread.setMatrixAt(i,treadObj.matrix);}scene.add(tread);

  const redArc = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.014, 5, 16, Math.PI*0.9), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  redArc.rotation.x = Math.PI/2; redArc.rotation.z = Math.PI*0.55; redArc.position.set(0, 0.225, 0.05); scene.add(redArc);
  const blueArc = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.014, 5, 16, Math.PI*0.9), new THREE.MeshBasicMaterial({ color: 0x3b82f6 }));
  blueArc.rotation.x = Math.PI/2; blueArc.rotation.z = -Math.PI*0.45; blueArc.position.set(0, 0.225, 0.05); scene.add(blueArc);

  const shadowGeo = new THREE.CircleGeometry(0.58, 18);
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=64;const sh=shadowCanvas.getContext('2d');const sg=sh.createRadialGradient(32,32,1,32,32,31);sg.addColorStop(0,'rgba(0,0,0,.40)');sg.addColorStop(.4,'rgba(0,0,0,.26)');sg.addColorStop(1,'rgba(0,0,0,0)');sh.fillStyle=sg;sh.fillRect(0,0,64,64);
  const shadowMat = new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadowCanvas),transparent:true,opacity:.86,depthWrite:false,toneMapped:false});
  function addShadow(parent, x = 0, s = 1) {
    const m = new THREE.Mesh(shadowGeo, shadowMat); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.008, 0); m.scale.set(s, s, 1); parent.add(m);
  }
  addShadow(scene, 0, 1.00);

  // ==================== PHOTO-REAL FIGHTER POSES, PLANTED FOOT PIVOT ====================
  const poseLoader=new THREE.TextureLoader(),poseTextures=new Map();
  function photoTexture(src){
    if(!poseTextures.has(src)){
      const t=poseLoader.load(src);t.encoding=THREE.sRGBEncoding;t.minFilter=THREE.LinearFilter;t.magFilter=THREE.LinearFilter;
      poseTextures.set(src,t);
    }
    return poseTextures.get(src);
  }
  function footInfo(charId,pose){const d=window.TIRE_FOOT_ANCHORS?.[charId];return d?.[pose]||d?.idle||[.70,.93,.75,.96,.85,.33,.56,.14];}
  const TIRE_CENTER_Z=.05, TIRE_INNER_RADIUS=.285;
  function createPhotoFighterRig(xPos,facing){
    // The simulation may lean/lunge around the stance. The rendered foot pivot never translates.
    const root=new THREE.Group();root.position.set(xPos,0,.14);addShadow(root,0,.68);scene.add(root);
    const anchor=new THREE.Group();anchor.position.set(-facing*.125,.012,TIRE_CENTER_Z);scene.add(anchor);
    const photoMat=new THREE.MeshBasicMaterial({transparent:true,alphaTest:.045,side:THREE.DoubleSide,toneMapped:false,depthWrite:true});
    const plane=new THREE.Mesh(new THREE.PlaneGeometry(1,1,1,16),photoMat);anchor.add(plane);
    const sprite=new THREE.Group(); // animation channels kept separate from the foot pivot
    const cue=()=>new THREE.Mesh(new THREE.RingGeometry(.18,.34,12),new THREE.MeshBasicMaterial({transparent:true,opacity:0}));
    return {
      root,anchor,plane,sprite,mat:photoMat,punchArc:cue(),shieldRing:cue(),parryArc:cue(),facing,baseX:xPos,currentPose:'idle',visualPose:'idle',charData:ROSTER[0],stance:'right',
      setPose(pose){this.currentPose=pose;},
      applyCharacter(cd,stance){if(!cd)return;this.charData=cd;this.stance=stance||cd.stance;this.visualPose='idle';const src=FIGHTER_POSES_SRC[cd.id];if(src){if(useWebGL)Object.values(src).forEach(photoTexture);this.photoPose('idle');}},
      photoPose(pose){
        const id=this.charData.id,src=FIGHTER_POSES_SRC[id]||FIGHTER_POSES_SRC.volkan;
        this.visualPose=src[pose]?pose:'idle';const f=footInfo(id,this.visualPose);
        if(useWebGL){const tx=photoTexture(src[this.visualPose]);if(this.mat.map!==tx){this.mat.map=tx;this.mat.needsUpdate=true;}}
        const height=2.04*(this.charData.scale||1),width=height*f[2];
        this.plane.scale.set(this.facing*width,height,1);
        this.plane.position.set(this.facing*(.5-f[0])*width,((f[3]||f[1])-.5)*height,0);
      },
      _hv:new THREE.Vector3(),_cv:new THREE.Vector3(),_bv:new THREE.Vector3(),_fv:new THREE.Vector3(),
      getHeadWorld(){return this._hv.set(this.root.position.x+facing*.06,this.root.position.y+1.52,.19);},
      getChinWorld(){return this._cv.set(this.root.position.x+facing*.09,this.root.position.y+1.40,.21);},
      getBodyWorld(){return this._bv.set(this.root.position.x+facing*.05,this.root.position.y+1.02,.19);},
      getFistWorld(m){return this._fv.set(this.root.position.x+facing*.49,this.root.position.y+(m==='body'?1.03:1.47),.17);}
    };
  }
  const refRoot=new THREE.Group();refRoot.position.set(0,0,-.85);addShadow(refRoot,0,.65);
  const refSprite=new THREE.Mesh(new THREE.PlaneGeometry(1.42,1.98),new THREE.MeshBasicMaterial({map:useWebGL?photoTexture(REF_SRC):null,transparent:true,alphaTest:.05,toneMapped:false,depthWrite:true}));
  refSprite.position.y=1.02;refRoot.add(refSprite);scene.add(refRoot);
  const refBeam=new THREE.Mesh(new THREE.ConeGeometry(.68,3.6,14,1,true),new THREE.MeshBasicMaterial({color:0xe5bc63,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));refBeam.position.y=1.9;refRoot.add(refBeam);
  const FIGHTER_X=.48;
  const p1Rig=createPhotoFighterRig(-FIGHTER_X,1),p2Rig=createPhotoFighterRig(FIGHTER_X,-1);

  const compatImages = new Map();
  function getCompatImage(url){
    if(!compatImages.has(url)){const img=new Image();img.src=url;compatImages.set(url,img);}
    return compatImages.get(url);
  }
  function drawCompatibility(ctx){
    const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);
    const crowd=getCompatImage('assets/arena/distant-stands.webp');ctx.fillStyle='#252525';ctx.fillRect(0,0,w,h);
    if(crowd.complete&&crowd.naturalWidth){const sc=Math.max(w/crowd.naturalWidth,h*.52/crowd.naturalHeight);ctx.save();ctx.beginPath();ctx.rect(0,0,w,h*.47);ctx.clip();ctx.drawImage(crowd,(w-crowd.naturalWidth*sc)/2,0,crowd.naturalWidth*sc,crowd.naturalHeight*sc);ctx.restore();}
    const fade=ctx.createLinearGradient(0,0,0,h*.65);fade.addColorStop(0,'#15151522');fade.addColorStop(1,'#14141455');ctx.fillStyle=fade;ctx.fillRect(0,0,w,h*.70);
    ctx.fillStyle='#bd2432';ctx.fillRect(0,h*.41,w,h*.058);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='bold italic '+Math.max(16,w*.018)+'px Arial';ctx.fillText('TIRE FIGHT CHAMPIONSHIP',w/2,h*.447);
    const y=h*.47;
    ctx.beginPath();ctx.moveTo(w*.08,y);ctx.lineTo(w*.92,y);ctx.lineTo(w,h*.71);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.lineTo(0,h*.71);ctx.closePath();const floor=ctx.createLinearGradient(0,y,0,h);floor.addColorStop(0,'#bdbbb6');floor.addColorStop(1,'#e7e5e0');ctx.fillStyle=floor;ctx.fill();
    ctx.strokeStyle='#918f89';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(w*.5,h*.72,w*.33,h*.16,0,0,Math.PI*2);ctx.stroke();
    ctx.fillStyle='#333';ctx.font='bold italic '+Math.max(16,w*.037)+'px Arial';ctx.fillText('TIRE FIGHT',w*.5,h*.88);
    const cy=h*(camIndex===3?.735:.755),rad=Math.min(w*.115,h*.145);
    ctx.beginPath();ctx.ellipse(w*.5,cy+5,rad,rad*.33,0,0,Math.PI*2);ctx.strokeStyle='#121212';ctx.lineWidth=rad*.25;ctx.stroke();
    ctx.beginPath();ctx.ellipse(w*.5,cy-4,rad,rad*.33,0,0,Math.PI*2);ctx.strokeStyle='#2e2e2e';ctx.lineWidth=rad*.20;ctx.stroke();
    ctx.lineWidth=rad*.025;ctx.strokeStyle='#c92736';ctx.beginPath();ctx.ellipse(w*.5,cy-5,rad,rad*.33,0,Math.PI*.53,Math.PI*1.46);ctx.stroke();ctx.strokeStyle='#2365b5';ctx.beginPath();ctx.ellipse(w*.5,cy-5,rad,rad*.33,0,-Math.PI*.47,Math.PI*.46);ctx.stroke();
    const ref=getCompatImage(REF_SRC);const rh=h*.49,rw=rh*.72;if(ref.complete&&ref.naturalWidth)ctx.drawImage(ref,w*.5-rw/2,h*.66-rh,rw,rh);
    const size=Math.min(h*(camIndex===2?.69:camIndex===3?.53:.60),w*.66);
    function renderFighter(f){
      const r=f.rig,src=FIGHTER_POSES_SRC[f.charId],pose=r.visualPose||r.currentPose,im=getCompatImage(src[pose]||src.idle),foot=footInfo(f.charId,pose);
      const ix=w*.5-r.facing*rad*.29,iy=cy+rad*.06;
      ctx.fillStyle='#2223';ctx.beginPath();ctx.ellipse(ix-r.facing*size*.12,cy,size*.13,size*.025,0,0,Math.PI*2);ctx.fill();
      if(!im.complete||!im.naturalWidth)return;
      const ih=size*(f.stats.scale||1),iw=ih*im.naturalWidth/im.naturalHeight;
      ctx.save();ctx.translate(ix,iy);ctx.scale(r.facing,1);
      ctx.drawImage(im,-foot[0]*iw,-(foot[3]||foot[1])*ih,iw,ih);ctx.restore();
      if(f.celebrate){ctx.fillStyle='#b98b3e';ctx.fillRect(ix-r.facing*size*.14-size*.065,iy-size*.45,size*.13,size*.045);ctx.fillStyle='#171717';ctx.font='bold '+Math.max(11,size*.027)+'px Arial';ctx.fillText('TFC',ix-r.facing*size*.14,iy-size*.416);}
    }
    renderFighter(p1);renderFighter(p2);
    // Front half of the tire visibly occludes the anchored feet, not the whole body.
    ctx.beginPath();ctx.ellipse(w*.5,cy+5,rad,rad*.33,0,0,Math.PI);ctx.strokeStyle='#151515';ctx.lineWidth=rad*.25;ctx.stroke();
    ctx.beginPath();ctx.ellipse(w*.5,cy-4,rad,rad*.33,0,0,Math.PI);ctx.strokeStyle='#303030';ctx.lineWidth=rad*.20;ctx.stroke();
  }
  // ==================== OBJECT POOLS (SPIKY IMPACT STARBURST & SWEAT STREAKS) ====================
  function makeImpactBurstTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.translate(128, 128);
    // Soft glowing center
    const rg = ctx.createRadialGradient(0, 0, 4, 0, 0, 72);
    rg.addColorStop(0, 'rgba(255,255,255,1)');
    rg.addColorStop(0.35, 'rgba(255,255,255,0.85)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.arc(0, 0, 72, 0, Math.PI * 2); ctx.fill();
    // Sharp comic/fighting-game spikes radiating outward
    const spikes = 12;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i * Math.PI) / spikes;
      const isOuter = i % 2 === 0;
      const r = isOuter ? (88 + (i % 4 === 0 ? 34 : 10)) : 26;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    return new THREE.CanvasTexture(c);
  }
  const impactTex = makeImpactBurstTex();
  const swPool = [];
  const swGeo = new THREE.PlaneGeometry(0.42, 0.42);
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(swGeo, new THREE.MeshBasicMaterial({ map: impactTex, color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.visible = false; scene.add(m); swPool.push({ mesh: m, active: false, life: 0, maxLife: 0.22, speed: 3.2 });
  }
  const ptPool = [];
  const ptGeo = new THREE.PlaneGeometry(0.085, 0.032);
  for (let i = 0; i < 65; i++) {
    const m = new THREE.Mesh(ptGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
    m.visible = false; scene.add(m); ptPool.push({ mesh: m, active: false, vel: new THREE.Vector3(), life: 0, maxLife: 0.38, spin: false });
  }
  const flashEl = document.getElementById('impact-flash');
  let flashTimeout = 0;
  function spawnShockwave(pos, colorHex, speed = 4.2, maxLife = 0.24) {
    const s = swPool.find(x => !x.active); if (!s) return;
    s.active = true; s.life = maxLife; s.maxLife = maxLife; s.speed = speed;
    s.mesh.material.color.setHex(colorHex); s.mesh.material.opacity = 0.92;
    s.mesh.position.copy(pos); s.mesh.position.z += 0.14; s.mesh.scale.set(1, 1, 1); s.mesh.lookAt(camera.position); s.mesh.rotation.z = Math.random() * Math.PI * 2; s.mesh.visible = true;
  }
  function spawnBurst(pos, count, colorHex, spread = 4.5) {
    let n = 0;
    for (let i = 0; i < ptPool.length && n < count; i++) {
      const p = ptPool[i]; if (p.active) continue;
      p.active = true; p.life = 0.32; p.maxLife = 0.32; p.spin = false;
      p.mesh.material.color.setHex(colorHex); p.mesh.material.opacity = 1;
      p.mesh.position.copy(pos); p.mesh.position.z += 0.12; p.mesh.scale.set(1.5, 0.9, 1);
      p.vel.set((Math.random()-0.5)*spread*1.3, Math.random()*3.5+0.4, (Math.random()-0.5)*1.8);
      p.mesh.rotation.z = Math.atan2(p.vel.y, p.vel.x);
      p.mesh.visible = true; n++;
    }
  }
  function triggerJuice(pos, heavy, isCounter, isParry = false) {
    if (isParry) {
      spawnShockwave(pos, 0x38bdf8, 2.8, 0.20); spawnBurst(pos, 14, 0x7dd3fc, 5.8);
      camPunch = Math.max(camPunch, 0.16);
      flashEl.style.boxShadow = 'inset 0 0 90px rgba(56,189,248,0.62)';
      flashEl.style.opacity = '0.88'; clearTimeout(flashTimeout); flashTimeout = setTimeout(() => { flashEl.style.opacity = '0'; }, 95);
      return;
    }
    spawnShockwave(pos, isCounter ? 0xfde047 : (heavy ? 0xfb923c : 0xffffff), isCounter ? 3.8 : (heavy ? 3.0 : 2.1), isCounter ? 0.25 : 0.19);
    spawnBurst(pos, isCounter ? 18 : (heavy ? 12 : 8), isCounter ? 0xfde047 : (heavy ? 0xffedd5 : 0xffffff), heavy ? 6.2 : 4.5);
    camPunch = Math.max(camPunch, isCounter ? 0.30 : (heavy ? 0.20 : 0.08));
    if (heavy || isCounter) {
      flashEl.style.boxShadow = isCounter ? 'inset 0 0 110px rgba(251,191,36,0.72)' : 'inset 0 0 90px rgba(239,68,68,0.64)';
      flashEl.style.opacity = isCounter ? '0.92' : '0.68';
      clearTimeout(flashTimeout); flashTimeout = setTimeout(() => { flashEl.style.opacity = '0'; }, 105);
    }
  }
  function spawnConfetti() {
    const cols = [0xfde047, 0xef4444, 0x3b82f6, 0xffffff, 0xf97316];
    let idx = 0;
    for (let i = 0; i < ptPool.length; i++) {
      const p = ptPool[i]; if (p.active) continue;
      p.active = true; p.life = 2.6; p.maxLife = 2.6; p.spin = true;
      p.mesh.material.color.setHex(cols[idx % 5]); p.mesh.material.opacity = 1;
      p.mesh.position.set((Math.random()-0.5)*3.0, 2.7 + Math.random()*1.1, (Math.random()-0.5)*1.0);
      p.mesh.scale.set(1.5, 0.9, 1);
      p.vel.set((Math.random()-0.5)*1.7, 1.0 + Math.random()*1.3, (Math.random()-0.5)*1.1);
      p.mesh.visible = true; idx++;
    }
  }

  // ==================== STATE ====================
  let mode = 'solo', phase = 'menu', pickingSide = 'p1';
  let p1PickId = 'volkan', p2PickId = 'taepung', p1Stance = 'right', p2Stance = 'left';
  let timeLeft = 20.0, lastSecInt = 20, hitstopTimer = 0, screenShake = 0, camPunch = 0, animClock = 0, crowdExcite = 0.2;
  let winnerRef = null, ceremonyTimer = 0, raiseHand = false;
  const heldKeys = new Set();

  function makeFighter(id, charId, name, stance, rig) {
    const cd = ROSTER.find(r => r.id === charId) || ROSTER[0];
    const hpMax = Math.round(120 + cd.hpStat * 0.55);
    rig.applyCharacter(cd, stance); rig.setPose('idle');
    return {
      id, charId, name, stance, rig, stats: cd, hp: hpMax, hpMax, stam: 100, stamMax: 100,
      dmgMult: 0.78 + (cd.power / 100) * 0.44, speedMult: 0.82 + (cd.agility / 100) * 0.36, stamRegen: 18 + (cd.stamina / 100) * 16,
      score: 0, hits: 0, dodges: 0, parries: 0, combo: 0, comboTimer: 0,
      attack: null, atkTime: 0, hitApplied: false,
      parryTimer: 0, parryCd: 0, parryWindowBuff: 0,
      dodge: null, dodgeHold: null, weaveActive: null, weaveProg: 0,
      stunTimer: 0, recoilAmt: 0, hurtFaceTimer: 0, painFlash: 0,
      ko: false, koProg: 0, celebrate: false, aiCooldown: 0.55, aiDodgeTimer: 0,
    };
  }
  let p1 = makeFighter('p1', p1PickId, '볼칸', p1Stance, p1Rig);
  let p2 = makeFighter('p2', p2PickId, '태풍', p2Stance, p2Rig);

  // ==================== DOM ====================
  const el = {
    p1NameHud: document.getElementById('p1-name-hud'), p1StanceHud: document.getElementById('p1-stance-hud'),
    p1Score: document.getElementById('p1-score'), p1HpBar: document.getElementById('p1-hp-bar'),
    p1HpText: document.getElementById('p1-hp-text'), p1Stam: document.getElementById('p1-stam-bar'),
    p2NameHud: document.getElementById('p2-name-hud'), p2StanceHud: document.getElementById('p2-stance-hud'),
    p2Badge: document.getElementById('p2-badge'), p2Score: document.getElementById('p2-score'),
    p2HpBar: document.getElementById('p2-hp-bar'), p2HpText: document.getElementById('p2-hp-text'),
    p2Stam: document.getElementById('p2-stam-bar'), timer: document.getElementById('timer-display'),
    hudModeLabel: document.getElementById('hud-mode-label'), telegraph: document.getElementById('telegraph-badge'),
    comboBadge: document.getElementById('combo-badge'), calloutLayer: document.getElementById('callout-layer'),
    dockSolo: document.getElementById('dock-solo'), dockFriend: document.getElementById('dock-friend'),
    overlayStart: document.getElementById('overlay-start'), overlayPause: document.getElementById('overlay-pause'),
    overlayResult: document.getElementById('overlay-result'), overlayCountdown: document.getElementById('overlay-countdown'),
    countdownNum: document.getElementById('countdown-num'),
    mcBanner: document.getElementById('mc-banner'), mcSubtitle: document.getElementById('mc-subtitle'), mcText: document.getElementById('mc-text'),
    modeSolo: document.getElementById('mode-solo'), modeFriend: document.getElementById('mode-friend'),
    rankBadgeHome: document.getElementById('rank-badge-home'),
    p1Box: document.getElementById('p1-box'), p2Box: document.getElementById('p2-box'), p2BoxBadge: document.getElementById('p2-box-badge'),
    p1NameInput: document.getElementById('p1-name-input'), p2NameInput: document.getElementById('p2-name-input'),
    p1SR: document.getElementById('p1-stance-right'), p1SL: document.getElementById('p1-stance-left'),
    p2SR: document.getElementById('p2-stance-right'), p2SL: document.getElementById('p2-stance-left'),
    pickInstruction: document.getElementById('pick-instruction'), rosterGrid: document.getElementById('roster-grid'),
    statSummary: document.getElementById('selected-stat-summary'),
    btnStart: document.getElementById('btn-start'), btnCam: document.getElementById('btn-cam'),
    btnMute: document.getElementById('btn-mute'), btnPause: document.getElementById('btn-pause'),
    btnResume: document.getElementById('btn-resume'), btnPauseRestart: document.getElementById('btn-pause-restart'),
    btnPauseMenu: document.getElementById('btn-pause-menu'), btnRematch: document.getElementById('btn-rematch'),
    btnMenu: document.getElementById('btn-menu'),
    resultType: document.getElementById('result-type'), resultTitle: document.getElementById('result-title'),
    resultSub: document.getElementById('result-sub'), rankDelta: document.getElementById('rank-delta'),
    resP1Label: document.getElementById('res-p1-label'), resP1Score: document.getElementById('res-p1-score'),
    resP1Hp: document.getElementById('res-p1-hp'), resP1Hits: document.getElementById('res-p1-hits'),
    resP2Label: document.getElementById('res-p2-label'), resP2Score: document.getElementById('res-p2-score'),
    resP2Hp: document.getElementById('res-p2-hp'), resP2Hits: document.getElementById('res-p2-hits'),
  };

  function updateStanceBtns() {
    el.p1SR.classList.toggle('active', p1Stance === 'right'); el.p1SL.classList.toggle('active', p1Stance === 'left');
    el.p2SR.classList.toggle('active', p2Stance === 'right'); el.p2SL.classList.toggle('active', p2Stance === 'left');
    p1Rig.applyCharacter(ROSTER.find(r => r.id === p1PickId), p1Stance);
    p2Rig.applyCharacter(ROSTER.find(r => r.id === p2PickId), p2Stance);
  }
  el.p1SR.addEventListener('click', (e) => { e.stopPropagation(); AudioFX.init(); AudioFX.select(); p1Stance = 'right'; updateStanceBtns(); });
  el.p1SL.addEventListener('click', (e) => { e.stopPropagation(); AudioFX.init(); AudioFX.select(); p1Stance = 'left'; updateStanceBtns(); });
  el.p2SR.addEventListener('click', (e) => { e.stopPropagation(); AudioFX.init(); AudioFX.select(); p2Stance = 'right'; updateStanceBtns(); });
  el.p2SL.addEventListener('click', (e) => { e.stopPropagation(); AudioFX.init(); AudioFX.select(); p2Stance = 'left'; updateStanceBtns(); });

  function updateRankUI() {
    const t = getTier(rankData.rp);
    el.rankBadgeHome.textContent = `${t.name} · ${rankData.rp} RP (${rankData.wins}승 ${rankData.losses}패)`;
    el.rankBadgeHome.style.color = t.color;
  }
  function renderStatSummary() {
    const ch = ROSTER.find(r => r.id === (pickingSide === 'p1' ? p1PickId : p2PickId)) || ROSTER[0];
    el.statSummary.innerHTML = [
      { label: '파워', val: ch.power, col: 'bg-red-500' },
      { label: '민첩', val: ch.agility, col: 'bg-cyan-400' },
      { label: '체력', val: ch.hpStat, col: 'bg-emerald-400' },
      { label: '스태미나', val: ch.stamina, col: 'bg-amber-400' },
    ].map(it => `<div><div class="flex justify-between text-[10px] text-slate-300 mb-0.5"><span>${it.label}</span><span class="font-bold text-white">${it.val}</span></div><div class="h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full ${it.col}" style="width:${it.val}%"></div></div></div>`).join('');
  }
  function renderRoster() {
    el.rosterGrid.innerHTML = ROSTER.map(ch => {
      const isP1 = ch.id === p1PickId, isP2 = ch.id === p2PickId;
      const cls = isP1 ? 'active-p1 border-red-500' : (isP2 ? 'active-p2 border-blue-500' : 'border-white/15 bg-white/5 hover:bg-white/10');
      const badges = [];
      if (isP1) badges.push('<span class="bg-red-600 text-white text-[9px] font-bold px-1 rounded">P1</span>');
      if (isP2) badges.push(`<span class="bg-blue-600 text-white text-[9px] font-bold px-1 rounded">${mode === 'solo' ? 'CPU' : 'P2'}</span>`);
      return `<button data-char="${ch.id}" class="char-card relative rounded-2xl border p-2 sm:p-2.5 text-center ${cls}"><div class="absolute top-2 right-2 flex gap-1 z-10">${badges.join('')}</div><div class="aspect-[3/4] rounded-xl bg-[#1E2532] overflow-hidden flex items-end justify-center"><img src="${PORTRAITS[ch.id]}" alt="${ch.name}" class="h-full w-auto object-contain transition-transform duration-300" /></div><div class="text-xs sm:text-[15px] font-medium text-white mt-2 leading-tight tracking-tight">${ch.name}</div><div class="text-[10px] sm:text-[11px] font-normal text-slate-400 truncate mt-0.5">${ch.style}</div></button>`;
    }).join('');
    el.rosterGrid.querySelectorAll('[data-char]').forEach(btn => {
      btn.addEventListener('click', () => {
        AudioFX.init(); AudioFX.select();
        const cid = btn.getAttribute('data-char'), ch = ROSTER.find(r => r.id === cid);
        if (pickingSide === 'p1') { p1PickId = cid; p1Stance = ch.stance; if (!el.p1NameInput.value.trim() || ROSTER.some(r => r.name === el.p1NameInput.value.trim())) el.p1NameInput.value = ch.name; }
        else { p2PickId = cid; p2Stance = ch.stance; if (!el.p2NameInput.value.trim() || ROSTER.some(r => r.name === el.p2NameInput.value.trim())) el.p2NameInput.value = ch.name; }
        updateStanceBtns(); renderRoster();
      });
    });
    p1Rig.applyCharacter(ROSTER.find(r => r.id === p1PickId), p1Stance); p2Rig.applyCharacter(ROSTER.find(r => r.id === p2PickId), p2Stance);
    el.pickInstruction.textContent = pickingSide === 'p1' ? '레드 코너 선수 선택' : `${mode === 'solo' ? '상대 CPU' : 'P2'} 파이터를 선택하세요 (5명)`;
    renderStatSummary();
    const red=ROSTER.find(r=>r.id===p1PickId),blue=ROSTER.find(r=>r.id===p2PickId);
    document.getElementById('hero-red').src=PORTRAITS[red.id];document.getElementById('hero-blue').src=PORTRAITS[blue.id];
    document.getElementById('hero-red-name').textContent=red.name;
    document.getElementById('hero-blue-name').textContent=blue.name;
    el.p1Box.classList.toggle('selected-corner',pickingSide==='p1');
    el.p2Box.classList.toggle('selected-corner',pickingSide==='p2');
  }
  function setMode(m) {
    mode = m;
    if (mode === 'solo') {
      el.modeSolo.className = 'mode-card ui-compact px-3 py-1.5 rounded-lg border border-[#F59E0B] bg-[#F59E0B] text-[#0F131A] font-semibold whitespace-nowrap';
      el.modeFriend.className = 'mode-card ui-compact px-3 py-1.5 rounded-lg border border-transparent bg-transparent hover:bg-[#1E2532] text-[#E8ECF4] font-medium whitespace-nowrap';
      el.p2BoxBadge.textContent = 'CPU'; el.p2Badge.textContent = 'CPU'; el.hudModeLabel.textContent = '챔피언 결정전';
      el.dockSolo.classList.remove('hidden'); el.dockFriend.classList.add('hidden');
    } else {
      el.modeFriend.className = 'mode-card ui-compact px-3 py-1.5 rounded-lg border border-[#F59E0B] bg-[#F59E0B] text-[#0F131A] font-semibold whitespace-nowrap';
      el.modeSolo.className = 'mode-card ui-compact px-3 py-1.5 rounded-lg border border-transparent bg-transparent hover:bg-[#1E2532] text-[#E8ECF4] font-medium whitespace-nowrap';
      el.p2BoxBadge.textContent = 'P2'; el.p2Badge.textContent = 'P2'; el.hudModeLabel.textContent = '챔피언 결정전';
      el.dockSolo.classList.add('hidden'); el.dockFriend.classList.remove('hidden');
    }
    el.modeSolo.setAttribute("aria-pressed",String(mode==="solo"));el.modeFriend.setAttribute("aria-pressed",String(mode==="friend"));
    renderRoster();
  }
  el.modeSolo.addEventListener('click', () => { AudioFX.init(); AudioFX.select(); setMode('solo'); });
  el.modeFriend.addEventListener('click', () => { AudioFX.init(); AudioFX.select(); setMode('friend'); });
  el.p1NameInput.addEventListener('click', e => e.stopPropagation()); el.p2NameInput.addEventListener('click', e => e.stopPropagation()); el.p1Box.addEventListener('click', () => { pickingSide = 'p1'; el.p1Box.classList.remove('opacity-80'); el.p2Box.classList.add('opacity-80'); renderRoster(); });
  el.p2Box.addEventListener('click', () => { pickingSide = 'p2'; el.p2Box.classList.remove('opacity-80'); el.p1Box.classList.add('opacity-80'); renderRoster(); });

  const _projV = new THREE.Vector3();
  function showCallout(worldPos, text, color = '#fde047', size = '2.4rem') {
    _projV.copy(worldPos).project(camera);
    const d = document.createElement('div'); d.className = 'callout'; d.textContent = text;
    d.style.left = `${(_projV.x*0.5+0.5)*window.innerWidth}px`; d.style.top = `${(-_projV.y*0.5+0.5)*window.innerHeight}px`;
    d.style.color = color; d.style.fontSize = size; el.calloutLayer.appendChild(d);
    setTimeout(() => d.remove(), 720);
  }

  const hudCache = {};
  function syncHUD(force = false) {
    if (force || hudCache.p1n !== p1.name) { hudCache.p1n = p1.name; el.p1NameHud.textContent = p1.name; }
    if (force || hudCache.p2n !== p2.name) { hudCache.p2n = p2.name; el.p2NameHud.textContent = p2.name; }
    if (force || hudCache.p1st !== p1.stance) { hudCache.p1st = p1.stance; el.p1StanceHud.textContent = p1.stance === 'left' ? '사우스포' : '오소독스'; }
    if (force || hudCache.p2st !== p2.stance) { hudCache.p2st = p2.stance; el.p2StanceHud.textContent = p2.stance === 'left' ? '사우스포' : '오소독스'; }
    const p1Hp = Math.max(0, Math.ceil(p1.hp)), p2Hp = Math.max(0, Math.ceil(p2.hp));
    if (force || hudCache.p1Hp !== p1Hp) { hudCache.p1Hp = p1Hp; el.p1HpBar.style.width = `${(p1Hp / p1.hpMax) * 100}%`; el.p1HpText.textContent = p1Hp; }
    if (force || hudCache.p2Hp !== p2Hp) { hudCache.p2Hp = p2Hp; el.p2HpBar.style.width = `${(p2Hp / p2.hpMax) * 100}%`; el.p2HpText.textContent = p2Hp; }
    const p1S = Math.round(p1.stam), p2S = Math.round(p2.stam);
    if (force || hudCache.p1S !== p1S) { hudCache.p1S = p1S; el.p1Stam.style.width = `${p1S}%`; }
    if (force || hudCache.p2S !== p2S) { hudCache.p2S = p2S; el.p2Stam.style.width = `${p2S}%`; }
    if (force || hudCache.p1Sc !== p1.score) { hudCache.p1Sc = p1.score; el.p1Score.textContent = p1.score; }
    if (force || hudCache.p2Sc !== p2.score) { hudCache.p2Sc = p2.score; el.p2Score.textContent = p2.score; }
    const ts = Math.max(0, timeLeft).toFixed(1);
    if (force || hudCache.ts !== ts) {
      hudCache.ts = ts; el.timer.textContent = ts;
      if (timeLeft <= 5 && phase === 'playing') el.timer.classList.add('timer-urgent'); else el.timer.classList.remove('timer-urgent');
    }
    let badgeMsg = '';
    if (p1.parryWindowBuff > 0) badgeMsg = `⚡ ${p1.name} 패링 반격 찬스! (×1.55)`;
    else if (p1.combo >= 2 && p1.comboTimer > 0) badgeMsg = `${p1.name} ${p1.combo} HIT COMBO!`;
    else if (p2.combo >= 2 && p2.comboTimer > 0) badgeMsg = `${p2.name} ${p2.combo} HIT COMBO!`;
    if (hudCache.badge !== badgeMsg) {
      hudCache.badge = badgeMsg;
      if (badgeMsg) { el.comboBadge.textContent = badgeMsg; el.comboBadge.classList.remove('hidden'); }
      else el.comboBadge.classList.add('hidden');
    }
    let tgMsg = '';
    if (phase === 'playing' && mode === 'solo' && p2.attack && p2.atkTime < MOVES[p2.attack].windup / p2.speedMult) {
      const mv = MOVES[p2.attack];
      tgMsg = mv.type === 'upper' ? '⚠ 어퍼컷! SPACE 패링!' : mv.type === 'body' ? '⚠ 바디! SPACE 패링!' : mv.type === 'hook' ? '⚠ 훅! ↓더킹 / SPACE 패링!' : `⚠ ${mv.label}! ↓더킹·←→위빙·SPACE 패링`;
    }
    if (hudCache.tg !== tgMsg) {
      hudCache.tg = tgMsg;
      if (tgMsg) { el.telegraph.textContent = tgMsg; el.telegraph.classList.remove('hidden'); }
      else el.telegraph.classList.add('hidden');
    }
  }

  // ==================== COMBAT ====================
  function triggerWeave(f, dir) {
    if (phase !== 'playing' || f.ko || f.attack || f.stunTimer > 0.05 || f.weaveActive) return;
    f.weaveActive = dir; f.weaveProg = 0; AudioFX.dodge();
  }
  function triggerParry(f) {
    if (phase !== 'playing' || f.ko || f.attack || f.stunTimer > 0.05 || f.parryCd > 0 || f.stam < 6) return;
    f.stam = Math.max(0, f.stam - 6); f.parryTimer = 0.38; f.parryCd = 0.56; f.dodge = null; f.weaveActive = null;
    AudioFX.whoosh(740);
  }
  function triggerAttack(f, moveKey) {
    if (phase !== 'playing' || f.ko || f.attack || f.stunTimer > 0.05) return;
    const mv = MOVES[moveKey]; if (!mv) return;
    const cost = mv.stam * (1.15 - (f.stats.stamina / 100) * 0.25);
    if (f.stam < cost * 0.55) return;
    f.stam = Math.max(0, f.stam - cost);
    f.attack = moveKey; f.atkTime = 0; f.hitApplied = false; f.dodge = null; f.weaveActive = null; f.parryTimer = 0;
    AudioFX.whoosh(mv.heavy ? 340 : 520);
  }
  const _contactV = new THREE.Vector3();
  function resolveHit(att, def, moveKey) {
    const mv = MOVES[moveKey];
    const headPos = def.rig.getHeadWorld(), chinPos = def.rig.getChinWorld(), bodyPos = def.rig.getBodyWorld();
    const targetPos = mv.type === 'body' ? bodyPos : (mv.type === 'upper' ? chinPos : headPos);
    const fistPos = att.rig.getFistWorld(moveKey);
    // Exact contact point midpoint between fist and target anatomy
    _contactV.lerpVectors(fistPos, targetPos, 0.5);

    if (def.parryTimer > 0) {
      def.parryTimer = 0; def.parryCd = 0.14; def.parries++; def.score += 1; def.stam = Math.min(def.stamMax, def.stam + 14);
      def.parryWindowBuff = 0.85; att.attack = null; att.stunTimer = 0.52; att.stam = Math.max(0, att.stam - 18);
      att.recoilAmt = 0.85; att.hurtFaceTimer = 0.45; hitstopTimer = 0.085; screenShake = Math.max(screenShake, 0.22); crowdExcite = Math.min(1, crowdExcite + 0.65);
      triggerJuice(_contactV, false, false, true); AudioFX.parry(); showCallout(_contactV, '패링! +1', '#38bdf8', '2.85rem'); return;
    }

    const activeDodge = def.attack || def.hurtFaceTimer>0 || def.stunTimer>.05 ? null :
      (def.weaveActive && def.weaveProg>.12 && def.weaveProg<.88 ? 'weave' : (def.dodge || def.dodgeHold));
    let dmg = mv.dmg * att.dmgMult, pts = mv.score, isCounter = false;
    if (att.parryWindowBuff > 0) { dmg *= 1.55; pts += 2; isCounter = true; att.parryWindowBuff = 0; }
    if (activeDodge === 'duck') {
      if (mv.type === 'straight') { def.dodges++; showCallout(headPos, '더킹 회피!', '#38bdf8', '2.35rem'); AudioFX.dodge(); return; }
      if (mv.type === 'upper') { dmg *= 1.45; pts += 2; isCounter = true; } else if (mv.type === 'body') { dmg *= 1.18; isCounter = true; }
    } else if (activeDodge === 'weave') {
      if (mv.type === 'straight') { def.dodges++; showCallout(headPos, 'U자 위빙 회피!', '#38bdf8', '2.35rem'); AudioFX.dodge(); return; }
      if (mv.type === 'hook') { dmg *= 1.32; pts += 1; isCounter = true; }
    } else if (activeDodge === 'roll') {
      if (mv.level === 'high') { dmg *= 0.24; pts = 0; def.dodges++; def.hp = Math.max(0, def.hp - dmg); def.recoilAmt = 0.28; showCallout(headPos, '숄더롤 방어!', '#a5f3fc', '2.2rem'); AudioFX.block(); return; }
      if (mv.type === 'body') { dmg *= 1.25; isCounter = true; }
    }

    // Both opponents are planted inside one tire. At impact, the glove sweeps into the
    // opponent's normal target zone. A neutral stance cannot accidentally auto-dodge.
    // Successful deliberate defenses above change the target or intercept the glove.
    const normalTargetX=def.rig.baseX+def.rig.facing*(mv.type==='body'?.05:.07);
    const normalTargetY=(mv.type==='body'?1.02:mv.type==='upper'?1.40:1.52)*(def.stats.scale||1);
    const gloveX=normalTargetX,gloveY=normalTargetY;
    const targetX=normalTargetX+(def.rig.root.position.x-def.rig.baseX);
    const targetY=normalTargetY+def.rig.root.position.y;
    const reachX=.28,reachY=mv.type==='body'?.24:.24;
    // Only out-of-reach intentional movement can miss; hit recoil and attacking are not dodges.
    if(activeDodge&&Math.hypot((targetX-gloveX)/reachX,(targetY-gloveY)/reachY)>1.0){
      def.dodges++;showCallout(targetPos,'회피!', '#38bdf8','2.1rem');AudioFX.dodge();return;
    }
    _contactV.copy(targetPos);
    const impactPos = _contactV;
    if (def.attack && !def.hitApplied) { dmg *= 1.35; pts += 1; isCounter = true; }
    att.score += pts; att.hits++; att.combo++; att.comboTimer = 1.65;
    def.hp = Math.max(0, def.hp - Math.round(dmg)); def.stunTimer = mv.heavy ? 0.34 : 0.20; def.recoilAmt = mv.heavy ? 1.2 : 0.78;
    def.hurtFaceTimer = mv.heavy ? 0.62 : 0.40; def.painFlash = 1.0; def.combo = 0;
    if(def.attack){def.attack=null;def.atkTime=0;def.hitApplied=false;}

    triggerJuice(impactPos, mv.heavy || mv.type === 'hook', isCounter || mv.type === 'hook', false);
    screenShake = Math.max(screenShake, isCounter ? 0.30 : mv.heavy ? 0.20 : 0.10);
    hitstopTimer = isCounter ? 0.095 : mv.heavy ? 0.062 : 0.032; crowdExcite = Math.min(1, crowdExcite + (isCounter ? 0.78 : 0.32));
    AudioFX.hit(mv.heavy, isCounter);
    showCallout(impactPos, isCounter ? `카운터 ${mv.label}! +${pts}` : `${mv.label}! +${pts}`, isCounter ? '#fde047' : mv.heavy ? '#fb923c' : '#ffffff', isCounter ? '2.8rem' : mv.heavy ? '2.35rem' : '2.05rem');
    if (def.hp <= 0) {
      def.ko = true; def.koProg = 0; hitstopTimer = 0.16; screenShake = 0.44; crowdExcite = 1.0;
      showCallout(headPos, 'K.O.!!', '#ef4444', '4.2rem'); AudioFX.bell(3); beginCeremony('KO', att);
    }
  }

  // ==================== COUNTDOWN & CEREMONY ====================
  function startCountdownSequence() {
    AudioFX.init();
    const p1Name = el.p1NameInput.value.trim() || ROSTER.find(r => r.id === p1PickId).name;
    let p2Name = el.p2NameInput.value.trim() || ROSTER.find(r => r.id === p2PickId).name;
    if (mode === 'solo' && !el.p2NameInput.value.trim()) {
      const others = ROSTER.filter(r => r.id !== p1PickId); const pick = others[Math.floor(Math.random()*others.length)];
      p2PickId = pick.id; p2Stance = pick.stance; p2Name = pick.name;
    }
    p1 = makeFighter('p1', p1PickId, p1Name, p1Stance, p1Rig); p2 = makeFighter('p2', p2PickId, p2Name, p2Stance, p2Rig);
    [p1Rig,p2Rig].forEach(r=>{r.root.position.set(r.baseX,0,.14);r.sprite.rotation.set(0,0,0);r.anchor.position.set(-r.facing*.125,.012,TIRE_CENTER_Z);r.anchor.rotation.set(0,0,0);});
    timeLeft = 20.0; lastSecInt = 20; hitstopTimer = 0; screenShake = 0; winnerRef = null; raiseHand = false; heldKeys.clear(); refBeam.material.opacity = 0;
    el.overlayStart.classList.add('hidden'); el.overlayPause.classList.add('hidden'); el.overlayResult.classList.add('hidden');
    el.mcBanner.classList.add('hidden'); el.btnPause.classList.add('hidden'); el.overlayCountdown.classList.remove('hidden');
    phase = 'countdown'; AudioFX.syncBGM(); syncHUD(true);
    if(!useWebGL){[p1,p2].forEach(f=>Object.values(FIGHTER_POSES_SRC[f.charId]).forEach(getCompatImage));getCompatImage(REF_SRC);}
    playAnnouncer('countdown');
    const seq = [5, 4, 3, 2, 1, 'FIGHT!']; let idx = 0;
    const step = () => {
      if (phase !== 'countdown') return;
      const val = seq[idx++]; el.countdownNum.textContent = val; el.countdownNum.classList.remove('count-pop'); void el.countdownNum.offsetWidth; el.countdownNum.classList.add('count-pop');
      if (typeof val === 'number') { el.countdownNum.style.color = val <= 2 ? '#ef4444' : '#fde047'; AudioFX.countdownTick(val); setTimeout(step, 1400); }
      else { el.countdownNum.style.color = '#ffffff'; AudioFX.bell(1); AudioFX.crowdCheer(1.2); crowdExcite = 0.9; setTimeout(() => { el.overlayCountdown.classList.add('hidden'); el.btnPause.classList.remove('hidden'); phase = 'playing'; }, 900); }
    };
    step();
  }
  function beginCeremony(reason, koWinner) {
    phase = 'ceremony'; AudioFX.stopBGM(); ceremonyTimer = 0; raiseHand = false; el.btnPause.classList.add('hidden'); heldKeys.clear();
    p1.dodgeHold = null; p2.dodgeHold = null; p1.weaveActive = null; p2.weaveActive = null;
    let winner = koWinner, isDraw = false;
    if (!winner) { if (p1.score > p2.score) winner = p1; else if (p2.score > p1.score) winner = p2; else if (p1.hp > p2.hp) winner = p1; else if (p2.hp > p1.hp) winner = p2; else isDraw = true; }
    winnerRef = { winner, isDraw, reason };
    setTimeout(() => {
      p1.ko = false; p2.ko = false; p1.attack = null; p2.attack = null;
      el.mcBanner.classList.remove('hidden'); el.mcSubtitle.textContent = '심판 공식 발표'; el.mcText.textContent = '신사 숙녀 여러분, 오늘의 승리자는...!'; el.mcText.style.color = '#ffffff';
      playAnnouncer('intro'); setTimeout(() => AudioFX.drumroll(2.2), 1800); crowdExcite = 0.65;
      setTimeout(() => { el.mcSubtitle.textContent = 'DRUM ROLL...'; el.mcText.textContent = '두구두구두구...!!'; el.mcText.style.color = '#fde047'; }, 950);
      setTimeout(() => {
        raiseHand = true; el.mcSubtitle.textContent = isDraw ? 'OFFICIAL DRAW' : 'AND NEW CHAMPION!'; el.mcText.textContent = isDraw ? '무승부입니다!' : `새로운 챔피언, ${winner.name}!`;
        el.mcText.style.color = isDraw ? '#cbd5e1' : (winner.id === 'p1' ? '#f87171' : '#60a5fa');
        if (!isDraw) playAnnouncer(winner.id === 'p1' ? 'red' : 'blue'); AudioFX.crowdCheer(2.4); crowdExcite = 1.0;
        if (winner) { winner.celebrate = true; refBeam.material.opacity = 0.16; refBeam.position.x = winner.id === 'p1' ? -0.60 : 0.60; spawnConfetti(); }
        setTimeout(() => {
          phase = 'over';
          el.resultType.textContent = reason === 'DQ' ? 'CHAMPIONSHIP • DISQUALIFICATION' : reason === 'KO' ? 'CHAMPIONSHIP • KO' : (isDraw ? 'CHAMPIONSHIP • DRAW' : 'CHAMPIONSHIP • DECISION');
          el.resultTitle.textContent = isDraw ? '무승부' : `${winner.name} 챔피언 등극!`;
          el.resultSub.textContent = reason === 'DQ' ? '타이어 밖으로 발이 빠져 실격 처리되었습니다.' : reason === 'KO' ? `${Math.max(0, 20 - timeLeft).toFixed(1)}초 만에 KO 승리를 거뒀습니다!` : `타격 점수 ${p1.score} vs ${p2.score}으로 경기가 종료되었습니다.`;
          if (mode === 'solo') {
            el.rankDelta.classList.remove('hidden');
            if (isDraw) { el.rankDelta.textContent = `랭크 변동 없음 (${rankData.rp} RP)`; el.rankDelta.className = 'mt-2 text-xs font-bold px-3 py-1 rounded-full inline-block bg-slate-700 text-slate-200'; }
            else if (winner.id === 'p1') { const g = reason === 'KO' ? 35 : 22; rankData.rp += g; rankData.wins++; saveRank(); el.rankDelta.textContent = `${getTier(rankData.rp).name} · +${g} RP (${rankData.rp} RP)`; el.rankDelta.className = 'mt-2 text-xs font-bold px-3 py-1 rounded-full inline-block bg-emerald-600/40 text-emerald-200'; }
            else { const l = 18; rankData.rp = Math.max(0, rankData.rp - l); rankData.losses++; saveRank(); el.rankDelta.textContent = `${getTier(rankData.rp).name} · -${l} RP (${rankData.rp} RP)`; el.rankDelta.className = 'mt-2 text-xs font-bold px-3 py-1 rounded-full inline-block bg-red-600/40 text-red-200'; }
            updateRankUI();
          } else el.rankDelta.classList.add('hidden');
          el.resP1Label.textContent = `P1 ${p1.name}`; el.resP1Score.textContent = p1.score; el.resP1Hp.textContent = `남은 HP: ${Math.max(0, Math.ceil(p1.hp))}`; el.resP1Hits.textContent = `유효타: ${p1.hits} · 회피: ${p1.dodges} · 패링: ${p1.parries}`;
          el.resP2Label.textContent = `${mode === 'solo' ? 'CPU' : 'P2'} ${p2.name}`; el.resP2Score.textContent = p2.score; el.resP2Hp.textContent = `남은 HP: ${Math.max(0, Math.ceil(p2.hp))}`; el.resP2Hits.textContent = `유효타: ${p2.hits} · 회피: ${p2.dodges} · 패링: ${p2.parries}`;
          el.overlayResult.classList.remove('hidden');
        }, 1700);
      }, 2300);
    }, reason === 'KO' ? 850 : 420);
  }
  function updateAI(ai, opp, dt) {
    if (ai.ko || ai.stunTimer > 0) return;
    if (ai.aiDodgeTimer > 0) { ai.aiDodgeTimer -= dt; if (ai.aiDodgeTimer <= 0) ai.dodge = null; }
    if (opp.attack && !ai.attack && ai.parryCd <= 0 && Math.random() < dt * 0.55) { triggerParry(ai); ai.aiCooldown = 0.58; return; }
    ai.aiCooldown -= dt; if (ai.aiCooldown > 0) return;
    const r = Math.random();
    if (!ai.attack && r < 0.62) { triggerAttack(ai, ['jab','jab','straight','body','hook','uppercut'][Math.floor(Math.random()*6)]); ai.aiCooldown = (0.82 + Math.random()*0.68) / ai.speedMult; }
    else if (r < 0.88) {
      const pick = ['duck','roll','weaveL','weaveR'][Math.floor(Math.random()*4)];
      if (pick === 'weaveL') triggerWeave(ai, 'left'); else if (pick === 'weaveR') triggerWeave(ai, 'right'); else { ai.dodge = pick; ai.aiDodgeTimer = 0.60 + Math.random()*0.36; }
      ai.aiCooldown = 0.64 + Math.random()*0.48;
    } else ai.aiCooldown = 0.48 + Math.random()*0.36;
  }

  // ==================== SMOOTH PHOTOREALISTIC MULTI-POSE ANIMATION ====================
  function lerp(a, b, t) { return a + (b - a) * Math.min(1, t); }
  function animatePhotoFighter(f, opp, dt) {
    const r = f.rig;
    const dirSign = r.facing < 0 ? -1 : 1;
    const sp = Math.min(1, dt * 11.5);
    const spOff = f.stance === 'left' ? -0.05 * r.facing : 0;

    // Subtle red hit flash tint
    if (f.painFlash > 0) {
      f.painFlash = Math.max(0, f.painFlash - dt * 3.4);
      const t = f.painFlash;
      r.mat.color.setRGB(1.0, 1.0 - t * 0.55, 1.0 - t * 0.55);
    } else {
      r.mat.color.setHex(f.stats.tint || 0xffffff);
    }

    if ((phase === 'ceremony' || phase === 'over') && !f.ko) {
      r.setPose(f.celebrate && raiseHand ? 'win' : 'idle');
      r.root.position.x = lerp(r.root.position.x, f.id === 'p1' ? -0.52 : 0.52, dt * 3.5);
      r.root.position.y = lerp(r.root.position.y, 0, dt * 5);
      r.sprite.rotation.z = lerp(r.sprite.rotation.z, 0, dt * 5);
      r.sprite.scale.x = lerp(r.sprite.scale.x, dirSign, dt * 8);
      r.sprite.scale.y = lerp(r.sprite.scale.y, 1, dt * 8);
      r.punchArc.material.opacity = 0; r.shieldRing.material.opacity = 0; r.parryArc.material.opacity = 0;
      return;
    }

    if (f.ko) {
      f.koProg = Math.min(1, f.koProg + dt * 1.4);
      const e = 1 - Math.pow(1 - f.koProg, 3);
      r.setPose('ko');
      r.root.position.x = lerp(r.root.position.x, r.baseX - r.facing * 0.42, e);
      r.root.position.y = lerp(0, -0.28, e);
      r.sprite.rotation.z = lerp(0, r.facing * 0.48, e);
      r.sprite.scale.x = lerp(r.sprite.scale.x, dirSign, dt * 6);
      r.sprite.scale.y = lerp(r.sprite.scale.y, 1, dt * 6);
      r.punchArc.material.opacity = 0; r.shieldRing.material.opacity = 0; r.parryArc.material.opacity = 0;
      return;
    }

    const phaseOff = f.id === 'p1' ? 0 : 1.7;
    const bounce = (Math.sin(animClock * 1.6 + phaseOff) * 0.5 + 0.5) * 0.010;
    const sway = Math.sin(animClock * 0.85 + phaseOff) * 0.006;
    let tx = r.baseX + spOff + sway, ty = bounce, rotZ = -sway * 0.25;
    let sx = 1.0, sy = 1.0;
    let pose = 'idle', arcAlpha = 0, shAlpha = 0, parryAlpha = 0;
    let arcScale = 1.0;

    if (f.hurtFaceTimer > 0) {
      f.hurtFaceTimer -= dt;
      pose = 'hurt';
      const rec = Math.max(0.32, f.recoilAmt);
      tx -= r.facing * (0.28 * rec);
      rotZ = r.facing * 0.14 * rec;
      sx = 0.96; sy = 1.04;
    } else if (f.parryTimer > 0) {
      pose = 'parry';
      tx += r.facing * 0.22;
      rotZ = -r.facing * 0.08;
      sx = 1.05; sy = 0.98;
      parryAlpha = 0.90;
      r.parryArc.position.set(r.facing * 0.56, 1.34, 0.24);
      r.parryArc.rotation.set(0, 0, r.facing > 0 ? -0.45 : 0.45);
      r.parryArc.scale.setScalar(1.18);
    } else if (f.attack) {
      const mv = MOVES[f.attack], w = mv.windup / f.speedMult, ac = mv.active / f.speedMult, rc = mv.recover / f.speedMult, total = w + ac + rc;
      const isDuck = (f.dodgeHold === 'duck' || f.dodge === 'duck');
      const isWindup = f.atkTime < w;
      const isActive = f.atkTime >= w && f.atkTime < w + ac;
      const uW = Math.min(1, f.atkTime / Math.max(0.01, w));
      const uA = Math.min(1, Math.max(0, (f.atkTime - w) / Math.max(0.01, ac)));
      const uR = Math.min(1, Math.max(0, (f.atkTime - w - ac) / Math.max(0.01, rc)));
      const easeOut = t => 1 - Math.pow(1 - t, 3);

      // Show idle/crouch briefly on heavy windup start for unmistakable anticipation, then snap into attack pose
      if (isWindup && f.attack === 'uppercut' && uW < 0.72) pose = 'duck';
      else pose = f.attack;

      if (f.attack === 'jab') {
        if (isWindup) {
          tx -= r.facing * (0.12 * uW); rotZ = r.facing * 0.05 * uW; sx = 0.97; sy = 1.02;
        } else if (isActive) {
          const e = easeOut(uA);
          tx += r.facing * (0.08 + 0.16 * e); rotZ = -r.facing * 0.07; sx = 1.07; sy = 0.98;
          arcAlpha = 0.85 * (1 - uA * 0.45); arcScale = 0.95 + uA * 0.35;
          r.punchArc.material.color.setHex(0xffffff);
          r.punchArc.position.set(r.facing * (0.48 + 0.28 * e), 1.46, 0.24);
          r.punchArc.rotation.set(0, 0, -0.15 * r.facing);
        } else {
          tx += r.facing * (0.20 * (1 - uR)); rotZ = -r.facing * 0.03 * (1 - uR);
        }
      } else if (f.attack === 'straight') {
        if (isWindup) {
          // Deep rear load before long straight extension
          tx -= r.facing * (0.22 * uW); ty -= 0.06 * uW; rotZ = r.facing * 0.12 * uW; sx = 0.94; sy = 1.03;
        } else if (isActive) {
          // Long explosive straight lunge!
          const e = easeOut(uA);
          tx += r.facing * (0.10 + 0.26 * e); ty -= 0.02; rotZ = -r.facing * 0.14; sx = 1.13; sy = 0.94;
          arcAlpha = 0.95 * (1 - uA * 0.38); arcScale = 1.05 + uA * 0.45;
          r.punchArc.material.color.setHex(0xfde047);
          r.punchArc.position.set(r.facing * (0.44 + 0.40 * e), 1.44, 0.24);
          r.punchArc.rotation.set(0, 0, -0.12 * r.facing);
        } else {
          tx += r.facing * (0.32 * (1 - uR)); rotZ = -r.facing * 0.08 * (1 - uR); sx = 1.05 - 0.05 * uR;
        }
      } else if (f.attack === 'hook') {
        if (isWindup) {
          // HUGE coiled rear shoulder windup before massive swinging hook
          tx -= r.facing * (0.30 * uW); ty -= 0.08 * uW; rotZ = r.facing * 0.22 * uW; sx = 0.89; sy = 1.05;
        } else if (isActive) {
          // Massive wide swinging hook lunge & torso whip directly into the opponent's face!
          const e = easeOut(uA);
          tx += r.facing * (0.10 + 0.30 * e); ty += 0.03 * Math.sin(uA * Math.PI); rotZ = -r.facing * (0.24 * (0.45 + 0.55 * e)); sx = 1.19; sy = 0.92;
        } else {
          tx += r.facing * (0.36 * (1 - uR)); rotZ = -r.facing * 0.14 * (1 - uR); sx = 1.07 - 0.07 * uR;
        }
      } else if (f.attack === 'uppercut') {
        if (isWindup) {
          // Deep coiled crouch loading the legs
          tx -= r.facing * (0.14 * uW); ty -= 0.28 * uW; rotZ = r.facing * 0.15 * uW; sx = 1.09; sy = 0.87;
        } else if (isActive) {
          // Skyward rising launch + traveling vertical crescent!
          const e = easeOut(uA);
          tx += r.facing * (0.14 + 0.28 * e); ty = -0.16 + 0.36 * e; rotZ = -r.facing * (0.08 + 0.16 * e); sx = 0.94; sy = 1.14;
          arcAlpha = 1.0 * (1 - uA * 0.28); arcScale = 1.28 + uA * 0.58;
          r.punchArc.material.color.setHex(0xfb7185);
          r.punchArc.position.set(r.facing * (0.40 + 0.22 * e), 0.88 + 0.86 * e, 0.25);
          r.punchArc.rotation.set(0, 0, (0.45 + uA * 1.15) * r.facing);
        } else {
          ty = 0.18 * (1 - uR); tx += r.facing * (0.20 * (1 - uR)); rotZ = -r.facing * 0.09 * (1 - uR); sy = 1.08 - 0.08 * uR;
        }
      } else if (f.attack === 'body') {
        // body.webp already bends low — keep ty slightly raised/neutral so the glove hits the STOMACH, NOT the legs!
        if (isWindup) {
          tx -= r.facing * (0.14 * uW); ty += 0.04 * uW; rotZ = r.facing * 0.06 * uW; sx = 1.02; sy = 0.99;
        } else if (isActive) {
          const e = easeOut(uA);
          tx += r.facing * (0.12 + 0.24 * e); ty = 0.04; rotZ = r.facing * 0.03; sx = 1.08; sy = 0.98;
        } else {
          ty = 0.02 * (1 - uR); tx += r.facing * (0.24 * (1 - uR));
        }
      }

      if (isDuck) ty -= 0.16;
      if (!f.hitApplied && f.atkTime + dt >= w + ac * 0.38 && f.atkTime <= w + ac) { f.hitApplied = true; resolveHit(f, opp, f.attack); }
      f.atkTime += dt; if (f.atkTime >= total) { f.attack = null; f.atkTime = 0; }
    } else if (f.weaveActive) {
      f.weaveProg += dt * (1.55 * f.speedMult); const u = Math.min(1, f.weaveProg), dir = f.weaveActive === 'left' ? -1 : 1;
      pose = 'duck';
      tx = r.baseX + dir * Math.cos(u * Math.PI) * 0.36;
      ty = -Math.sin(u * Math.PI) * 0.28;
      rotZ = -dir * Math.cos(u * Math.PI) * 0.15;
      sx = 1.05; sy = 0.93;
      if (f.weaveProg >= 1) f.weaveActive = null;
    } else {
      const d = f.dodge || f.dodgeHold;
      if (d === 'duck') { pose = 'duck'; ty = -0.22; sx = 1.05; sy = 0.92; }
      else if (d === 'roll') { pose = 'parry'; shAlpha = 0.65; rotZ = -r.facing * 0.10; tx -= r.facing * 0.08; }
    }

    if (f.recoilAmt > 0.001) f.recoilAmt = Math.max(0, f.recoilAmt - dt * 3.0);

    r.setPose(pose);
    r.root.position.x = lerp(r.root.position.x, r.baseX+(tx-r.baseX)*.48, sp);
    r.root.position.y = lerp(r.root.position.y, Math.max(-.045,ty*.18), sp);
    r.sprite.rotation.z = lerp(r.sprite.rotation.z, rotZ, sp);
    r.sprite.scale.x = lerp(r.sprite.scale.x, dirSign * sx, Math.min(1, dt * 14));
    r.sprite.scale.y = lerp(r.sprite.scale.y, sy, Math.min(1, dt * 14));
    r.punchArc.visible = false;
    r.shieldRing.visible = false;
    r.parryArc.visible = false;
  }

  // ==================== INPUT ====================
  function flashKeyBtn(keyName, on) { const b = document.querySelector(`[data-key="${keyName}"]`); if (b) b.classList.toggle('pressed', on); }
  function updateHeldDodges() {
    if (mode === 'solo') {
      const duck = heldKeys.has('ArrowDown'), roll = heldKeys.has('ArrowUp');
      p1.dodgeHold = duck ? 'duck' : (roll ? 'roll' : null);
      flashKeyBtn('duck', duck); flashKeyBtn('roll', roll);
    } else {
      p1.dodgeHold = heldKeys.has('KeyS') ? 'duck' : (heldKeys.has('KeyW') ? 'roll' : null);
      p2.dodgeHold = heldKeys.has('ArrowDown') ? 'duck' : (heldKeys.has('ArrowUp') ? 'roll' : null);
    }
  }
  window.addEventListener('blur',()=>{heldKeys.clear();if(p1&&p2){p1.dodgeHold=null;p2.dodgeHold=null;p1.weaveActive=null;p2.weaveActive=null;}});
  const SOLO_ATK_MAP = { KeyQ:'jab', KeyW:'straight', KeyE:'hook', KeyR:'uppercut', KeyF:'body', Digit1:'jab', Digit2:'straight', Digit3:'hook', Digit4:'uppercut', Digit5:'body' };
  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault();
    if (e.repeat) return; AudioFX.init(); heldKeys.add(e.code);
    if (phase !== 'playing') return; updateHeldDodges();
    if (mode === 'solo') {
      if (e.code === 'ArrowDown' || e.code === 'ArrowUp') AudioFX.dodge();
      if (e.code === 'ArrowLeft') { triggerWeave(p1, 'left'); flashKeyBtn('left', true); }
      if (e.code === 'ArrowRight') { triggerWeave(p1, 'right'); flashKeyBtn('right', true); }
      if (e.code === 'Space') { triggerParry(p1); flashKeyBtn('parry', true); }
      if (SOLO_ATK_MAP[e.code]) { triggerAttack(p1, SOLO_ATK_MAP[e.code]); flashKeyBtn(SOLO_ATK_MAP[e.code], true); }
    } else {
      if (e.code === 'KeyA') triggerWeave(p1, 'left'); if (e.code === 'KeyD') triggerWeave(p1, 'right');
      if (e.code === 'KeyC' || e.code === 'ShiftLeft') triggerParry(p1);
      if (e.code === 'ArrowLeft') triggerWeave(p2, 'left'); if (e.code === 'ArrowRight') triggerWeave(p2, 'right');
      if (e.code === 'KeyP' || e.code === 'Slash') triggerParry(p2);
      const m1 = { KeyF:'jab', KeyG:'straight', KeyH:'body', KeyT:'hook', KeyY:'uppercut' };
      const m2 = { KeyJ:'jab', KeyK:'straight', KeyL:'body', KeyI:'hook', KeyO:'uppercut', Numpad1:'jab', Numpad2:'straight', Numpad3:'body', Numpad4:'hook', Numpad5:'uppercut' };
      if (m1[e.code]) triggerAttack(p1, m1[e.code]); if (m2[e.code]) triggerAttack(p2, m2[e.code]);
    }
  });
  window.addEventListener('keyup', (e) => {
    heldKeys.delete(e.code); updateHeldDodges();
    if (e.code === 'ArrowLeft') flashKeyBtn('left', false);
    if (e.code === 'ArrowRight') flashKeyBtn('right', false);
    if (e.code === 'Space') flashKeyBtn('parry', false);
    if (SOLO_ATK_MAP[e.code]) flashKeyBtn(SOLO_ATK_MAP[e.code], false);
  });

  document.querySelectorAll('[data-atk]').forEach(b => {
    const a = b.getAttribute('data-atk');
    b.addEventListener('pointerdown', e => { e.preventDefault(); AudioFX.init(); b.classList.add('pressed'); triggerAttack(p1, a); });
    b.addEventListener('pointerup', () => b.classList.remove('pressed')); b.addEventListener('pointerleave', () => b.classList.remove('pressed'));
  });
  document.querySelectorAll('[data-parry]').forEach(b => {
    b.addEventListener('pointerdown', e => { e.preventDefault(); AudioFX.init(); b.classList.add('pressed'); triggerParry(p1); });
    b.addEventListener('pointerup', () => b.classList.remove('pressed')); b.addEventListener('pointerleave', () => b.classList.remove('pressed'));
  });
  document.querySelectorAll('[data-dodge]').forEach(b => {
    const d = b.getAttribute('data-dodge');
    b.addEventListener('pointerdown', e => { e.preventDefault(); AudioFX.init(); b.classList.add('pressed'); if (d==='left'||d==='right') triggerWeave(p1, d); else p1.dodgeHold = d; });
    const end = () => { b.classList.remove('pressed'); if (p1.dodgeHold === d) p1.dodgeHold = null; };
    b.addEventListener('pointerup', end); b.addEventListener('pointerleave', end); b.addEventListener('pointercancel', end);
  });

  el.btnStart.addEventListener('click', startCountdownSequence);
  el.btnRematch.addEventListener('click', startCountdownSequence);
  el.btnPauseRestart.addEventListener('click', startCountdownSequence);
  el.btnMenu.addEventListener('click', () => { phase = 'menu'; AudioFX.syncBGM(); el.overlayResult.classList.add('hidden'); el.mcBanner.classList.add('hidden'); el.overlayStart.classList.remove('hidden'); el.btnPause.classList.add('hidden'); refBeam.material.opacity = 0; });
  el.btnPauseMenu.addEventListener('click', () => { phase = 'menu'; AudioFX.syncBGM(); el.overlayPause.classList.add('hidden'); el.overlayStart.classList.remove('hidden'); el.btnPause.classList.add('hidden'); });
  el.btnPause.addEventListener('click', () => { if (phase === 'playing') { phase = 'paused'; AudioFX.stopBGM(); el.overlayPause.classList.remove('hidden'); } else if (phase === 'paused') { phase = 'playing'; AudioFX.syncBGM(); el.overlayPause.classList.add('hidden'); } });
  el.btnResume.addEventListener('click', () => { phase = 'playing'; AudioFX.syncBGM(); el.overlayPause.classList.add('hidden'); });
  const btnMuteHome = document.getElementById('btn-mute-home');
  const SVG_MUTE_ON = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`; const SVG_MUTE_OFF = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`; function syncMuteUI(m) { const ic = m ? SVG_MUTE_OFF : SVG_MUTE_ON; el.btnMute.innerHTML = ic; if (btnMuteHome) btnMuteHome.innerHTML = ic; }
  el.btnMute.addEventListener('click', () => syncMuteUI(AudioFX.toggleMute()));
  if (btnMuteHome) btnMuteHome.addEventListener('click', () => { AudioFX.init(); syncMuteUI(AudioFX.toggleMute()); });
  // Unlock home BGM smoothly on first user interaction
  window.addEventListener('pointerdown', () => AudioFX.init(), { once: true });
  el.btnCam.addEventListener('click', () => { camIndex = (camIndex + 1) % camModes.length; el.btnCam.textContent = `시점: ${camModes[camIndex].name}`; });

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < 640 ? 52 : 40; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();

  let lastTs = 0;
  let renderQuality=Math.min(window.devicePixelRatio||1,1.25), frameSum=0, frameCount=0, qualitySample=0;
  function updatePhoto(f,dt){
    const r=f.rig;let pose=r.currentPose;
    if(f.attack&&pose===f.attack){
      const m=MOVES[f.attack],w=m.windup/f.speedMult,a=m.active/f.speedMult,rec=m.recover/f.speedMult,t=f.atkTime;
      if(t<w*.72)pose=f.attack==='uppercut'?'duck':'idle';
      else if(t>w+a+rec*.62)pose='idle';
    }
    r.photoPose(pose);
    const breath=Math.sin(animClock*4.1+(f.id==='p1'?0:1.4));
    // Keep the pivot exactly on the inside foot; lean and breathing affect only above the sole.
    r.anchor.rotation.z=0;r.anchor.scale.y=1;
    const info=footInfo(f.charId,pose),height=r.plane.scale.y,width=Math.abs(r.plane.scale.x);
    const positions=r.plane.geometry.attributes.position;
    const opponent=f===p1?p2:p1;
    let lean=(r.root.position.x-r.baseX)*.40+breath*.004;
    let lift=pose==='idle'?breath*.004:0;
    if(f.attack&&pose===f.attack){
      const move=MOVES[f.attack],t=f.atkTime,wind=move.windup/f.speedMult,active=move.active/f.speedMult;
      const envelope=t<wind?Math.max(0,(t/wind-.65)/.35):t<wind+active?1:Math.max(0,1-(t-wind-active)/(move.recover/f.speedMult));
      const gloveX=r.anchor.position.x+r.facing*((info[4]||.85)-info[0])*width;
      const gloveY=r.anchor.position.y+((info[3]||info[1])-(info[5]||.30))*height;
      const rival=opponent.rig, target=move.type==='body'?rival.getBodyWorld():move.type==='upper'?rival.getChinWorld():rival.getHeadWorld();
      lean=Math.max(-.32,Math.min(.32,target.x-gloveX))*envelope;
      lift=Math.max(-.14,Math.min(.14,target.y-gloveY))*envelope;
    }
    // Smoothly warp the photo from knee to shoulder; both visible soles stay fixed and intact.
    for(let i=0;i<positions.count;i++){
      const row=Math.floor(i/2),baseY=.5-row/16,baseX=i%2===0?-.5:.5;
      const above=Math.max(0,Math.min(1,(baseY+(info[3]||info[1])-.5-.22)/.72));
      const w=above*above*(3-2*above);
      positions.setXYZ(i,baseX+lean*w/(r.facing*width),baseY+lift*w/height,0);
    }
    positions.needsUpdate=true;
  }
  function insideTire(r){
    const p=r.anchor.position;return Math.hypot(p.x,p.z-TIRE_CENTER_Z)<TIRE_INNER_RADIUS && Math.abs(p.y-.012)<.055;
  }
  function loop(ts) {
    requestAnimationFrame(loop);
    const elapsed = lastTs ? Math.min(.25,(ts-lastTs)/1000) : .016;
    const rawDt=Math.min(.08,elapsed);lastTs=ts;
    if (phase === 'paused') return;
    // Menu is fully DOM-based; do not burn GPU while configuring a match.
    if(phase==='menu')return;
    if(phase==='playing'&&rawDt>0){frameSum+=elapsed;frameCount++;qualitySample+=elapsed;
      if(qualitySample>2.5){const avg=frameSum/frameCount;if(avg>.024&&renderQuality>.72){renderQuality=Math.max(.7,renderQuality-.12);renderer.setPixelRatio(renderQuality);resize();}
        else if(avg<.0178&&renderQuality<Math.min(window.devicePixelRatio||1,1.25)){renderQuality=Math.min(Math.min(window.devicePixelRatio||1,1.25),renderQuality+.04);renderer.setPixelRatio(renderQuality);resize();}
        frameSum=0;frameCount=0;qualitySample=0;
      }
    }
    if (hitstopTimer > 0) { hitstopTimer -= rawDt; return; }
    const dt = rawDt * (phase === 'ceremony' && winnerRef && winnerRef.reason === 'KO' && ceremonyTimer < 0.8 ? 0.55 : 1.0);
    animClock += dt; crowdExcite = Math.max(0.15, crowdExcite - rawDt * 0.25);
    if (phase === 'ceremony') ceremonyTimer += rawDt;

    if (phase === 'playing') {
      timeLeft -= elapsed; const sec = Math.ceil(timeLeft);
      if (sec <= 5 && sec > 0 && sec < lastSecInt) AudioFX.tick(); lastSecInt = sec;
      if (timeLeft <= 0) { timeLeft = 0; AudioFX.bell(2); beginCeremony('TIMEUP', null); }
      [p1, p2].forEach(f => {
        if (!f.attack) f.stam = Math.min(f.stamMax, f.stam + dt * f.stamRegen);
        if (f.stunTimer > 0) f.stunTimer = Math.max(0, f.stunTimer - dt);
        if (f.parryTimer > 0) f.parryTimer = Math.max(0, f.parryTimer - dt);
        if (f.parryCd > 0) f.parryCd = Math.max(0, f.parryCd - dt);
        if (f.parryWindowBuff > 0) f.parryWindowBuff = Math.max(0, f.parryWindowBuff - dt);
        if (f.comboTimer > 0) { f.comboTimer -= dt; if (f.comboTimer <= 0) f.combo = 0; }
      });
      if (mode === 'solo') updateAI(p2, p1, dt);
    }

    animatePhotoFighter(p1, p2, dt); animatePhotoFighter(p2, p1, dt);
    updatePhoto(p1,dt);updatePhoto(p2,dt);
    if(phase==='playing'){if(!insideTire(p1Rig))beginCeremony('DQ',p2);else if(!insideTire(p2Rig))beginCeremony('DQ',p1);}
    const inCer = (phase === 'ceremony' || phase === 'over');
    refRoot.position.z = lerp(refRoot.position.z, inCer ? -0.48 : -0.87, rawDt * 3);

    for (let i = 0; i < swPool.length; i++) {
      const s = swPool[i]; if (!s.active) continue; s.life -= rawDt;
      if (s.life <= 0) { s.active = false; s.mesh.visible = false; }
      else { const sc = 1 + (1 - s.life / s.maxLife) * s.speed; s.mesh.scale.set(sc, sc, 1); s.mesh.material.opacity = s.life / s.maxLife; }
    }
    for (let i = 0; i < ptPool.length; i++) {
      const pt = ptPool[i]; if (!pt.active) continue; pt.life -= rawDt;
      if (pt.life <= 0) { pt.active = false; pt.mesh.visible = false; }
      else { pt.vel.y -= (pt.spin ? 1.8 : 9.8) * rawDt; pt.mesh.position.addScaledVector(pt.vel, rawDt); if (pt.spin) pt.mesh.rotation.z += rawDt * 4; pt.mesh.material.opacity = pt.life / pt.maxLife; }
    }

    const tc = inCer ? CEREMONY_CAM : camModes[camIndex];
    curCamPos.lerp(tc.pos, Math.min(1, rawDt * 4.5)); curCamTarget.lerp(tc.target, Math.min(1, rawDt * 4.5));
    camera.position.set(curCamPos.x + (Math.random()-0.5)*screenShake, curCamPos.y + (Math.random()-0.5)*screenShake, curCamPos.z - camPunch);
    camera.lookAt(curCamTarget); screenShake = Math.max(0, screenShake - rawDt * 1.5); camPunch = Math.max(0, camPunch - rawDt * 1.6);
    if (phase === 'playing' || inCer) syncHUD(false);
    renderer.render(scene, camera);
  }


  // ========================
  // LOCAL ACCOUNT / AUTH SYSTEM
  // ========================
  (function initAuth() {
    const USERS_KEY = 'tire_fight_users_v1';
    const SESSION_KEY = 'tire_fight_session_v1';

    function loadUsers() {
      try { const raw = localStorage.getItem(USERS_KEY); return raw ? JSON.parse(raw) : {}; }
      catch (e) { return {}; }
    }
    function saveUsers(u) {
      try { localStorage.setItem(USERS_KEY, JSON.stringify(u)); } catch (e) {}
    }
    function getSessionId() {
      try { return localStorage.getItem(SESSION_KEY) || ''; } catch (e) { return ''; }
    }
    function setSessionId(id) {
      try { if (id) localStorage.setItem(SESSION_KEY, id); else localStorage.removeItem(SESSION_KEY); } catch (e) {}
    }
    function hashPw(str) {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return (h >>> 0).toString(16);
    }
    function getCurrentUser() {
      const sid = getSessionId();
      if (!sid) return null;
      const users = loadUsers();
      return users[sid] || null;
    }

    const overlayAuth = document.getElementById('overlay-auth');
    const overlayProf = document.getElementById('overlay-profile');
    const btnAuthOpen = document.getElementById('btn-auth-open');
    const authBtnLabel = document.getElementById('auth-btn-label');
    const btnAuthClose = document.getElementById('btn-auth-close');
    const btnProfClose = document.getElementById('btn-profile-close');
    const authMsg = document.getElementById('auth-msg');
    const profMsg = document.getElementById('prof-msg');
    const formLogin = document.getElementById('form-login');
    const formSignup = document.getElementById('form-signup');
    const formReset = document.getElementById('form-reset');
    const signupStanceR = document.getElementById('signup-stance-right');
    const signupStanceL = document.getElementById('signup-stance-left');
    const profStanceR = document.getElementById('prof-stance-right');
    const profStanceL = document.getElementById('prof-stance-left');
    let signupStance = 'right';
    let profStance = 'right';
    let delConfirming = false;

    function showMsg(box, text, ok) {
      box.textContent = text;
      box.className = 'mb-3 px-3 py-2 rounded-xl text-sm font-medium border ' + (
        ok
          ? 'bg-[#0F131A] border-[#F59E0B] text-[#F59E0B]'
          : 'bg-[#0F131A] border-[#DC2626] text-red-400'
      );
      box.classList.remove('hidden');
    }
    function clearMsg(box) { box.classList.add('hidden'); box.textContent = ''; }

    function setStanceBtnPair(btnR, btnL, val) {
      const on = 'py-2 rounded-xl border border-[#F59E0B] bg-[#F59E0B] text-[#0F131A] text-sm font-semibold';
      const off = 'py-2 rounded-xl border border-[#2B3445] bg-[#0F131A] text-[#E8ECF4] text-sm font-medium';
      btnR.className = val === 'right' ? on : off;
      btnL.className = val === 'left' ? on : off;
    }

    function setAuthTab(tab) {
      clearMsg(authMsg);
      document.querySelectorAll('.auth-tab').forEach(b => {
        const active = b.getAttribute('data-auth-tab') === tab;
        b.className = active
          ? 'auth-tab py-1.5 rounded-lg text-sm font-semibold bg-[#F59E0B] text-[#0F131A]'
          : 'auth-tab py-1.5 rounded-lg text-sm font-medium text-[#E8ECF4] hover:bg-[#1E2532]';
      });
      formLogin.classList.toggle('hidden', tab !== 'login');
      formSignup.classList.toggle('hidden', tab !== 'signup');
      formReset.classList.toggle('hidden', tab !== 'reset');
    }

    function syncUserToGame(user) {
      if (user) {
        authBtnLabel.textContent = user.nick;
        rankData.rp = typeof user.rp === 'number' ? user.rp : 1000;
        rankData.wins = typeof user.wins === 'number' ? user.wins : 0;
        rankData.losses = typeof user.losses === 'number' ? user.losses : 0;
        const p1In = document.getElementById('p1-name-input');
        if (p1In) p1In.value = user.nick;
        if (typeof p1Stance !== 'undefined' && user.stance) {
          p1Stance = user.stance;
          if (typeof updateStanceBtns === 'function') updateStanceBtns();
          if (typeof renderRoster === 'function') renderRoster();
        }
      } else {
        authBtnLabel.textContent = '로그인';
        try {
          const s = localStorage.getItem(RANK_KEY);
          rankData = s ? Object.assign({ rp: 1000, wins: 0, losses: 0 }, JSON.parse(s)) : { rp: 1000, wins: 0, losses: 0 };
        } catch (e) { rankData = { rp: 1000, wins: 0, losses: 0 }; }
      }
      if (typeof updateRankUI === 'function') updateRankUI();
    }

    // Wrap saveRank so logged-in user accounts persist RP & match history automatically
    const origSaveRank = saveRank;
    saveRank = function () {
      const user = getCurrentUser();
      if (user) {
        const users = loadUsers();
        users[user.id].rp = rankData.rp;
        users[user.id].wins = rankData.wins;
        users[user.id].losses = rankData.losses;
        saveUsers(users);
      } else {
        origSaveRank();
      }
    };

    // Hook into result overlay open to record match history for active account
    const resOverlay = document.getElementById('overlay-result');
    if (resOverlay && typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver(() => {
        if (!resOverlay.classList.contains('hidden')) {
          const user = getCurrentUser();
          if (!user || mode !== 'solo') return;
          const users = loadUsers();
          const u = users[user.id];
          if (!u) return;
          u.history = Array.isArray(u.history) ? u.history : [];
          const resTitle = (document.getElementById('result-title') || {}).textContent || '';
          const deltaTxt = (document.getElementById('rank-delta') || {}).textContent || '';
          const oppName = (document.getElementById('p2-name-input') || {}).value || 'CPU';
          const scoreStr = `${p1.score} : ${p2.score}`;
          const now = new Date();
          const dateStr = `${now.getMonth()+1}/${now.getDate()} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
          const entry = {
            date: dateStr,
            opp: oppName,
            score: scoreStr,
            win: resTitle.includes(p1.name),
            draw: resTitle.includes('무승부'),
            delta: deltaTxt.includes('+') ? deltaTxt.match(/\+\d+\s*RP/)?.[0] || '' : (deltaTxt.match(/-\d+\s*RP/)?.[0] || '변동 없음'),
          };
          u.history.unshift(entry);
          u.history = u.history.slice(0, 10);
          saveUsers(users);
        }
      });
      obs.observe(resOverlay, { attributes: true, attributeFilter: ['class'] });
    }

    function openProfile() {
      const user = getCurrentUser();
      if (!user) return;
      clearMsg(profMsg);
      delConfirming = false;
      renderDelBtns();
      document.getElementById('prof-id-label').textContent = '@' + user.id;
      document.getElementById('prof-tier').textContent = getTier(user.rp).name;
      document.getElementById('prof-rp').textContent = `${user.rp} RP`;
      const total = user.wins + user.losses;
      const wr = total > 0 ? Math.round((user.wins / total) * 100) : 0;
      document.getElementById('prof-record').textContent = `${user.wins}승 ${user.losses}패 (${wr}%)`;
      document.getElementById('prof-nick-input').value = user.nick;
      profStance = user.stance || 'right';
      setStanceBtnPair(profStanceR, profStanceL, profStance);

      const histEl = document.getElementById('prof-history');
      const hist = Array.isArray(user.history) ? user.history : [];
      if (hist.length === 0) {
        histEl.innerHTML = '<div class="text-xs text-[#94A0B5] text-center py-4 rounded-xl bg-[#0F131A] border border-[#2B3445]">아직 랭크 경기 기록이 없습니다.</div>';
      } else {
        histEl.innerHTML = hist.map(h => {
          const badge = h.draw
            ? '<span class="px-2 py-0.5 rounded bg-[#2B3445] text-[#E8ECF4] text-xs font-semibold">무</span>'
            : (h.win
              ? '<span class="px-2 py-0.5 rounded bg-[#F59E0B] text-[#0F131A] text-xs font-bold">승</span>'
              : '<span class="px-2 py-0.5 rounded bg-[#DC2626] text-white text-xs font-semibold">패</span>');
          return `<div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#0F131A] border border-[#2B3445] text-xs"><div class="flex items-center gap-2 min-w-0">${badge}<span class="text-[#E8ECF4] font-medium truncate">vs ${h.opp}</span><span class="text-[#94A0B5]">${h.score}</span></div><div class="flex items-center gap-2 shrink-0"><span class="${h.win ? 'text-[#F59E0B]' : 'text-[#94A0B5]'} font-semibold">${h.delta}</span><span class="text-[#64748B]">${h.date}</span></div></div>`;
        }).join('');
      }
      overlayProf.classList.remove('hidden');
    }

    function renderDelBtns() {
      const wrap = document.getElementById('del-acct-wrap');
      if (!delConfirming) {
        wrap.innerHTML = '<button id="btn-del-acct" type="button" class="px-3 py-2 rounded-xl border border-[#DC2626]/60 text-red-400 hover:bg-[#DC2626]/15 text-sm font-medium">회원 탈퇴</button>';
        wrap.querySelector('#btn-del-acct').addEventListener('click', () => { delConfirming = true; renderDelBtns(); });
      } else {
        wrap.innerHTML = '<button id="btn-del-cancel" type="button" class="px-3 py-2 rounded-xl bg-[#1E2532] border border-[#2B3445] text-[#E8ECF4] text-sm font-medium">취소</button><button id="btn-del-confirm" type="button" class="px-3 py-2 rounded-xl bg-[#DC2626] text-white text-sm font-semibold">탈퇴 확정</button>';
        wrap.querySelector('#btn-del-cancel').addEventListener('click', () => { delConfirming = false; renderDelBtns(); });
        wrap.querySelector('#btn-del-confirm').addEventListener('click', () => {
          const sid = getSessionId();
          const users = loadUsers();
          delete users[sid];
          saveUsers(users);
          setSessionId('');
          syncUserToGame(null);
          overlayProf.classList.add('hidden');
        });
      }
    }

    // Prevent typing inside auth/profile inputs from triggering game hotkeys
    [overlayAuth, overlayProf].forEach(ov => {
      ov.addEventListener('keydown', e => {
        if (e.key === 'Escape') { ov.classList.add('hidden'); return; }
        e.stopPropagation();
      });
      ov.addEventListener('click', e => { if (e.target === ov) ov.classList.add('hidden'); });
    });

    btnAuthOpen.addEventListener('click', () => {
      if (typeof AudioFX !== 'undefined') { AudioFX.init(); AudioFX.select(); }
      const user = getCurrentUser();
      if (user) openProfile();
      else { setAuthTab('login'); overlayAuth.classList.remove('hidden'); }
    });
    btnAuthClose.addEventListener('click', () => overlayAuth.classList.add('hidden'));
    btnProfClose.addEventListener('click', () => overlayProf.classList.add('hidden'));

    document.querySelectorAll('.auth-tab').forEach(b => {
      b.addEventListener('click', () => {
        if (typeof AudioFX !== 'undefined') { AudioFX.init(); AudioFX.select(); }
        setAuthTab(b.getAttribute('data-auth-tab'));
      });
    });
    signupStanceR.addEventListener('click', () => { signupStance = 'right'; setStanceBtnPair(signupStanceR, signupStanceL, signupStance); });
    signupStanceL.addEventListener('click', () => { signupStance = 'left'; setStanceBtnPair(signupStanceR, signupStanceL, signupStance); });
    profStanceR.addEventListener('click', () => { profStance = 'right'; setStanceBtnPair(profStanceR, profStanceL, profStance); });
    profStanceL.addEventListener('click', () => { profStance = 'left'; setStanceBtnPair(profStanceR, profStanceL, profStance); });

    formLogin.addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('login-id').value.trim().toLowerCase();
      const pw = document.getElementById('login-pw').value;
      const users = loadUsers();
      if (!id || !pw) return showMsg(authMsg, '아이디와 비밀번호를 모두 입력해 주세요.', false);
      if (!users[id] || users[id].pw !== hashPw(pw)) return showMsg(authMsg, '아이디 또는 비밀번호가 일치하지 않습니다.', false);
      setSessionId(id);
      syncUserToGame(users[id]);
      if (typeof AudioFX !== 'undefined') { AudioFX.init(); AudioFX.select(); }
      overlayAuth.classList.add('hidden');
      formLogin.reset();
    });

    formSignup.addEventListener('submit', e => {
      e.preventDefault();
      const nick = document.getElementById('signup-nick').value.trim();
      const id = document.getElementById('signup-id').value.trim().toLowerCase();
      const pw = document.getElementById('signup-pw').value;
      const pw2 = document.getElementById('signup-pw2').value;
      if (!nick || nick.length > 10) return showMsg(authMsg, '닉네임은 1~10자로 입력해 주세요.', false);
      if (!/^[a-z0-9_]{3,20}$/.test(id)) return showMsg(authMsg, '아이디는 영문·숫자·밑줄 3~20자로 입력해 주세요.', false);
      if (pw.length < 4) return showMsg(authMsg, '비밀번호는 4자 이상 입력해 주세요.', false);
      if (pw !== pw2) return showMsg(authMsg, '비밀번호 확인이 일치하지 않습니다.', false);
      const users = loadUsers();
      if (users[id]) return showMsg(authMsg, '이미 사용 중인 아이디입니다.', false);
      users[id] = { id, nick, pw: hashPw(pw), stance: signupStance, rp: 1000, wins: 0, losses: 0, history: [] };
      saveUsers(users);
      setSessionId(id);
      syncUserToGame(users[id]);
      if (typeof AudioFX !== 'undefined') { AudioFX.init(); AudioFX.select(); }
      overlayAuth.classList.add('hidden');
      formSignup.reset();
    });

    formReset.addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('reset-id').value.trim().toLowerCase();
      const nick = document.getElementById('reset-nick').value.trim();
      const pw = document.getElementById('reset-pw').value;
      const users = loadUsers();
      if (!users[id] || users[id].nick !== nick) return showMsg(authMsg, '아이디와 닉네임이 일치하는 계정을 찾을 수 없습니다.', false);
      if (pw.length < 4) return showMsg(authMsg, '새 비밀번호는 4자 이상 입력해 주세요.', false);
      users[id].pw = hashPw(pw);
      saveUsers(users);
      formReset.reset();
      setAuthTab('login');
      showMsg(authMsg, '비밀번호가 재설정되었습니다. 새 비밀번호로 로그인해 주세요.', true);
    });

    document.getElementById('btn-prof-save').addEventListener('click', () => {
      const user = getCurrentUser();
      if (!user) return;
      const nick = document.getElementById('prof-nick-input').value.trim();
      if (!nick || nick.length > 10) return showMsg(profMsg, '닉네임은 1~10자로 입력해 주세요.', false);
      const users = loadUsers();
      users[user.id].nick = nick;
      users[user.id].stance = profStance;
      saveUsers(users);
      syncUserToGame(users[user.id]);
      showMsg(profMsg, '프로필이 저장되었습니다.', true);
    });

    document.getElementById('btn-logout').addEventListener('click', () => {
      setSessionId('');
      syncUserToGame(null);
      overlayProf.classList.add('hidden');
    });

    // Restore active session on load
    syncUserToGame(getCurrentUser());
  })();

  window.addEventListener('load', () => { updateRankUI(); updateStanceBtns(); setMode('solo'); requestAnimationFrame(loop); });
})();

