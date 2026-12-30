/* Live conditions belong to the header. The corner control previews the scenery. */
(function () {
    'use strict';
    const button = document.getElementById('weather-btn');
    const container = document.getElementById('weather-container');
    if (!container || container.dataset.weatherReady) return;
    container.dataset.weatherReady = '1';
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    const modes = ['none', 'sunny', 'rain', 'snow', 'fog'];
    const names = {none:'无特效', sunny:'晴天', rain:'雨天', snow:'雪天', fog:'雾天'};
    const lines = {
        none: 'M3 3l18 18M6 6a6 6 0 0 0-1 11h12M10 5a6 6 0 0 1 8 5 4 4 0 0 1 3 6',
        sunny: 'M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
        rain: 'M5 14a4 4 0 0 1 1-8 6 6 0 0 1 11 1 4 4 0 0 1 2 7M9 13l-2 5m7-5-3 8m7-5-1 3',
        snow: 'M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3.3 7l17.4 10M3.5 10.5l4-1-1-4M20.5 13.5l-4 1 1 4M3.3 17 20.7 7M3.5 13.5l4 1-1 4M20.5 10.5l-4-1 1-4',
        fog: 'M4.5 11.5a3.5 3.5 0 0 1 2-6 5.8 5.8 0 0 1 10.6 1A3.5 3.5 0 0 1 20 12M3 14h12m3 0h3M6 17.5h14M3 21h6m3 0h4'
    };
    const fogMark = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle fill="#ffca59" cx="16.5" cy="6.7" r="4.6"/><path fill="#b0cadb" d="M5 13a3.6 3.6 0 1 1 .5-7 6 6 0 0 1 11 1 3.3 3.3 0 1 1 1 6z"/><path fill="#e7f3f8" d="M5 12a2.3 2.3 0 1 1 .8-4.4 5.6 5.6 0 0 1 10.6.7A2.4 2.4 0 0 1 19.5 12z"/><path fill="none" stroke="#91bdcf" stroke-width="2.1" stroke-linecap="round" d="M2 15h12m4 0h3M6 18.5h15M3 22h10"/></svg>';
    const system = {
        currentType: null,
        container,
        particles: [],
        width: 0, height: 0,
        animationId: null,
        autoCycleTimer: null,
        manual: false,
        init() {
            this.canvas = document.getElementById('weather-canvas');
            this.ctx = this.canvas && this.canvas.getContext('2d');
            this.resize();
            let saved;
            try {saved = localStorage.getItem('weather')} catch {}
            this.setWeather(modes.includes(saved) ? saved : 'none');
            window.addEventListener('resize', () => this.resize());
            document.addEventListener('visibilitychange', () => this.refreshMotion());
            if (reduced && reduced.addEventListener) reduced.addEventListener('change', () => this.refreshMotion());
            if (button) {
                button.addEventListener('click', () => this.toggleNext());
                button.addEventListener('keydown', e => {
                    if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                        e.preventDefault();
                        this.toggleNext();
                    }
                });
            }
            this.startAutoCycle();
        },
        startAutoCycle() {
            this.stopAutoCycle();
            this.manual = false;
            this.autoCycleTimer = setInterval(() => {
                if (!document.hidden) this.setWeather(modes[(modes.indexOf(this.currentType)+1)%modes.length]);
            }, 300000);
        },
        stopAutoCycle() {
            clearInterval(this.autoCycleTimer);
            this.autoCycleTimer = null;
        },
        toggleNext() {
            this.manual = true;
            this.stopAutoCycle();
            this.setWeather(modes[(modes.indexOf(this.currentType)+1)%modes.length]);
            return this.getCurrentIconClass();
        },
        getCurrentIconClass() {
            return {none:'ti-cloud-off', sunny:'ti-sun', rain:'ti-cloud-rain', snow:'ti-snowflake', fog:'ti-cloud-fog'}[this.currentType];
        },
        syncToggleButton() {
            if (!button) return;
            const current = this.currentType;
            const next = modes[(modes.indexOf(current)+1)%modes.length];
            const label = '当前背景为' + names[current] + '，切换到' + names[next];
            button.dataset.weather = current;
            button.setAttribute('aria-label', label);
            button.title = label;
            button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+lines[current]+'"/></svg>';
        },
        resize() {
            this.width = container.offsetWidth;
            this.height = container.offsetHeight;
            if (this.ctx && ['rain','snow','fog'].includes(this.currentType)) {
                const scale = this.currentType==='fog' ? Math.min(.55, 860/Math.max(1,this.width,this.height)) : 1;
                this.canvas.width = Math.max(1,Math.ceil(this.width*scale));
                this.canvas.height = Math.max(1,Math.ceil(this.height*scale));
                this.ctx.setTransform(scale,0,0,scale,0,0);
                if (this.currentType === 'rain') this.initRain();
                else if (this.currentType === 'snow') this.initSnow();
                else this.initFog();
                this.refreshMotion();
            }
        },
        setWeather(type) {
            if (!modes.includes(type) || type === this.currentType) return;
            this.stopLoop();
            this.clearSunny();
            this.particles = [];
            const wet = type === 'rain' || type === 'snow';
            const animated = wet || type === 'fog';
            if (this.canvas) {
                this.canvas.classList.toggle('active', animated);
                if (!animated) this.canvas.width = this.canvas.height = 1;
            }
            this.currentType = type;
            container.dataset.weather = type;
            try {localStorage.setItem('weather', type)} catch {}
            document.documentElement.classList.toggle('weather-overcast', wet);
            if (type === 'sunny') this.startSunny();
            this.syncToggleButton();
            if (animated) this.resize();
            else this.refreshMotion();
        },
        refreshMotion() {
            this.stopLoop();
            container.classList.toggle('is-paused', document.hidden);
            if (document.hidden || !this.ctx || !['rain','snow','fog'].includes(this.currentType)) return;
            if (reduced && reduced.matches) {
                if (this.currentType === 'rain') this.drawRain();
                else if (this.currentType === 'snow') this.drawSnow();
                else this.drawFog(performance.now());
            } else this.startLoop();
        },
    startSunny: function() {
        if (!this.container.querySelector('.sun-spot')) {
            var s1 = document.createElement('div'); s1.className = 'sun-spot spot-1';
            var s2 = document.createElement('div'); s2.className = 'sun-spot spot-2';
            var s3 = document.createElement('div'); s3.className = 'sun-spot spot-3';
            this.container.appendChild(s1);
            this.container.appendChild(s2);
            this.container.appendChild(s3);
        }
    },

    clearSunny: function() {
        var spots = this.container.querySelectorAll('.sun-spot');
        spots.forEach(function(el) { el.remove(); });
    },

    initSnow: function() {
        var count = window.innerWidth < 768 ? 40 : 80;
        for (var i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                r: Math.random() * 2 + 1,
                vy: Math.random() * 0.5 + 0.3,
                swing: Math.random() * Math.PI * 2,
                swingSpeed: Math.random() * 0.02 + 0.01
            });
        }
    },

    drawSnow: function() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        this.ctx.beginPath();
        for (var i = 0; i < this.particles.length; i++) {
            var p = this.particles[i];
            this.ctx.moveTo(p.x, p.y);
            this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
            p.y += p.vy;
            p.swing += p.swingSpeed;
            p.x += Math.sin(p.swing) * 0.5;
            if (p.x > this.width + 5 || p.x < -5 || p.y > this.height) {
                if (i % 3 > 0) { p.x = Math.random() * this.width; p.y = -10; }
                else { p.x = Math.random() > 0.5 ? -5 : this.width + 5; p.y = Math.random() * this.height; }
            }
        }
        this.ctx.fill();
    },

    initRain: function() {
        var count = window.innerWidth < 768 ? 60 : 120;
        for (var i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                l: Math.random() * 20 + 10,
                vx: -0.5 + Math.random() * 0.5,
                vy: Math.random() * 10 + 15
            });
        }
    },

    drawRain: function() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.ctx.lineWidth = 1.5;
        this.ctx.lineCap = 'round';
        this.ctx.strokeStyle = 'rgba(84, 107, 133, 0.5)';
        this.ctx.beginPath();
        for (var i = 0; i < this.particles.length; i++) {
            var p = this.particles[i];
            this.ctx.moveTo(p.x, p.y);
            this.ctx.lineTo(p.x + p.vx, p.y + p.l);
            p.x += p.vx;
            p.y += p.vy;
            if (p.y > this.height) { p.x = Math.random() * this.width; p.y = -p.l - 10; }
        }
        this.ctx.stroke();
    },

    // Fog shares the transparent precipitation canvas. Rasterize three small
    // feathered textures once, then only move them. Never touch the wallpaper.
    fogTexture: function(seed, light) {
        const sheet = document.createElement('canvas');
        sheet.width = 212; sheet.height = 68;
        const brush = sheet.getContext('2d');
        if (!brush) return null;
        const data = brush.createImageData(sheet.width, sheet.height);
        const random = () => ((seed = Math.imul(1664525,seed) + 1013904223 >>> 0) / 4294967296);
        const grid = Float32Array.from({length:64*64},random);
        function sample(x,y) {
            const i = Math.floor(x), j = Math.floor(y);
            const u = x-i, v = y-j;
            const a = u*u*(3-2*u), b = v*v*(3-2*v);
            const l = (j&63)*64, m = ((j+1)&63)*64;
            const p = i&63, q = (i+1)&63;
            return (grid[l+p]*(1-a)+grid[l+q]*a)*(1-b)+(grid[m+p]*(1-a)+grid[m+q]*a)*b;
        }
        const tint = light ? [93,139,172] : [207,229,244];
        for (let y=0;y<68;y++) for (let x=0;x<212;x++) {
            const u = x/212, v = y/68;
            const bend = sample(u*3,v*2)*.23-.115;
            const envelope = Math.max(0, 1-(u-.5)**2*4-(v-.5+bend)**2*4.4);
            const shape = sample(u*5,(v+bend)*4)*.55 + sample(u*12,v*9)*.31 + sample(u*24,v*16)*.14;
            let i = (y*212+x)*4;
            data.data[i++] = tint[0]; data.data[i++] = tint[1]; data.data[i++] = tint[2];
            data.data[i] = Math.max(0,shape-.32)*envelope*envelope*(light ? 117 : 105);
        }
        brush.putImageData(data,0,0);
        return sheet;
    },
    initFog: function() {
        const light = !!document.getElementById('style-white');
        if (!this.fogTextures || this.lightFog !== light) {
            this.lightFog = light;
            this.fogTextures = [1969,9208,1765].map(s=>this.fogTexture(s,light)).filter(Boolean);
        }
        this.fogClock = null;
        this.fogTime = this.fogTime || 0;
        this.particles = [];
        const w=this.width, h=this.height;
        if (!this.fogTextures.length || !w || !h) return;
        // Stagger neighbouring wisps instead of drifting the whole viewport.
        const rows = Math.max(5,Math.min(9,Math.round(h/117)));
        const slots = Math.max(2,Math.min(5,Math.ceil(w/585)));
        for (let row=0;row<rows;row++) for(let col=0;col<slots;col++) {
            const k=row*slots+col, near=row%2;
            this.particles.push({
                x: ((col + .08 + (row*.409)%1) / slots) % 1,
                y: (row+.57+Math.sin(k*3.99)*.27)/rows,
                width: w/slots*(near ? 1.42 : 1.24),
                height: h/rows*(near ? 1.30 : .86),
                vx: (near ? 24 : 11) * (w<600 ? .65 : 1) * (1+.18*Math.sin(row*4)),
                phase: k*2.44, tile:this.fogTextures[(k+Math.floor(row/2))%this.fogTextures.length]
            });
        }
    },
    drawFog: function(now) {
        // A 20 fps ceiling and sub-resolution canvas keep this inexpensive.
        if (this.fogClock!=null && now-this.fogClock<49) return;
        if (this.fogClock!=null) this.fogTime+=Math.min(now-this.fogClock,110)/1000;
        this.fogClock=now;
        if (this.lightFog !== !!document.getElementById('style-white')) this.initFog();
        const ctx=this.ctx,t=this.fogTime,w=this.width,h=this.height;
        ctx.clearRect(0,0,w,h);
        for (const p of this.particles) {
            const left=(p.x*w+p.vx*t)%w - p.width*.5;
            const top=p.y*h-p.height*.5+Math.sin(p.phase+t*.41)*8;
            ctx.globalAlpha=.79+.2*Math.sin(p.phase+t*.33);
            ctx.drawImage(p.tile,left,top,p.width,p.height);
            if(left<0)ctx.drawImage(p.tile,left+w,top,p.width,p.height);
            if(left+p.width>w)ctx.drawImage(p.tile,left-w,top,p.width,p.height);
        }
        ctx.globalAlpha=1;
    },

    startLoop: function() {
        var self = this;
        var loop = function(now) {
            if (self.currentType === 'rain') { self.drawRain(); self.animationId = requestAnimationFrame(loop); }
            else if (self.currentType === 'snow') { self.drawSnow(); self.animationId = requestAnimationFrame(loop); }
            else if (self.currentType === 'fog') { self.drawFog(now); self.animationId = requestAnimationFrame(loop); }
        };
        loop(performance.now());
    },

    stopLoop: function() {
        this.fogClock = null;
        if (this.animationId) { cancelAnimationFrame(this.animationId); this.animationId = null; }
    }
    };
    window.WeatherSystem = system;
    system.init();

    function describe(text, code) {
        const desc = String(text || '').toLowerCase();
        if ([143,248,260].includes(Number(code)) || /mist|fog|haze|雾|霾/.test(desc)) return ['fog','雾','🌫️'];
        if (/thunder|storm|雷/.test(desc)) return ['rain','雷暴','⛈️'];
        if (/snow|sleet|ice|雪/.test(desc)) return ['snow','雪','❄️'];
        if (/rain|drizzle|shower|雨/.test(desc)) return ['rain','雨','🌧️'];
        if (/partly.cloud|多云/.test(desc)) return ['sunny','多云','⛅'];
        if (/sun|clear|晴/.test(desc)) return ['sunny','晴','☀️'];
        if (/cloud|overcast|阴/.test(desc)) return ['none','阴','☁️'];
        return ['none','','☁️'];
    }
    // Keep one live report, including on narrow screens when the menu is closed.
    const reportSlot = document.querySelector('.mobile-weather');
    const navSlot = document.querySelector('.nav-menu');
    const liveItem = document.querySelector('.nav-weather');
    if (reportSlot && navSlot && liveItem && window.matchMedia) {
        const narrow = window.matchMedia('(max-width: 768px)');
        const place = () => (narrow.matches ? reportSlot : navSlot).prepend(liveItem);
        if (narrow.addEventListener) narrow.addEventListener('change', place);
        else if (narrow.addListener) narrow.addListener(place);
        place();
    }
    let firstReport = true;
    function show(cc, city) {
        if (cc.temp_C == null || cc.temp_C === '' || !Number.isFinite(Number(cc.temp_C))) return;
        const [type, label, icon] = describe(cc.weatherDesc?.[0]?.value, cc.weatherCode);
        const mark = document.getElementById('wi');
        if (mark) {
            if (type === 'fog') mark.innerHTML = fogMark;
            else mark.textContent = icon;
            mark.dataset.weather = type;
            document.getElementById('wt').textContent = Math.round(cc.temp_C) + '°';
            document.getElementById('wd').textContent = label;
            document.getElementById('wl').textContent = city;
            mark.parentElement.title = '实况天气 · ' + city + ' ' + label + ' ' + Math.round(cc.temp_C) + '°C';
            mark.parentElement.hidden = false;
        }
        // Later reports update actual weather without resetting the rotation or the user's choice.
        if (firstReport && !system.manual) {
            system.setWeather(type);
            system.startAutoCycle();
        }
        firstReport = false;
    }
    async function read(url, format) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 7500);
        try {
            const r = await fetch(url, {signal:controller.signal, credentials:'omit', referrerPolicy:'no-referrer'});
            if (!r.ok) throw new Error('weather unavailable');
            return await r[format]();
        } finally {clearTimeout(timer)}
    }
    let city = '', inFlight = false, updated = 0;
    async function refresh() {
        if (document.hidden || inFlight || Date.now()-updated < 590000) return;
        inFlight = true;
        try {
            if (!city) {
                try {
                    const ip = await read('https://myip.ipip.net', 'text');
                    const match = ip.match(/来自于[：:]\s*中国\s+\S+\s+(\S+)/);
                    if (match) city = match[1].replace(/市$/, '');
                } catch {}
            }
            const report = await read('https://wttr.in/'+encodeURIComponent(city)+'?format=j1','json');
            const cc = report.current_condition?.[0];
            const area = report.nearest_area?.[0];
            if (cc) show(cc, city || area?.areaName?.[0]?.value || area?.region?.[0]?.value || '');
        } catch {
            // A failed provider must not display a different city's conditions.
        } finally {inFlight = false; updated = Date.now()}
    }
    refresh();
    setInterval(refresh, 600000);
    document.addEventListener('visibilitychange', refresh);
})();
