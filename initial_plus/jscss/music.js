/* Reuse the site's configured player across PJAX navigation. */
(function () {
    'use strict';
    const audio = document.getElementById('audio');
    const button = document.getElementById('music');
    if (!audio || !button || button.dataset.playerReady) return;
    let tracks;
    try {tracks = JSON.parse(audio.dataset.tracks)} catch {return}
    if (!Array.isArray(tracks) || !tracks.length) return;
    button.dataset.playerReady = '1';
    const bar = button.querySelector('i');
    const volume = Number(audio.dataset.volume);
    audio.volume = Number.isFinite(volume) && volume >= 0 && volume <= 100 ? volume / 100 : 1;
    audio.muted = audio.volume === 0;
    let index = 0, attempt = 0, failures = 0, pending = false, wanted = false;
    const gestures = ['click', 'keydown'];
    function render(state) {
        const label = {
            paused:'播放背景音乐', loading:'取消播放', playing:'暂停背景音乐',
            blocked:'浏览器已暂停自动播放，点击播放', error:'音乐暂时不可用，点击重试'
        }[state] + (audio.muted ? '（已静音）' : '');
        button.dataset.playback = state;
        button.classList.remove('hidden');
        button.classList.toggle('play', state === 'playing');
        button.title = label;
        button.setAttribute('aria-label', label);
        button.setAttribute('aria-pressed', String(state === 'playing'));
    }
    function unwatch() {
        for (const event of gestures) document.removeEventListener(event, unlock, true);
    }
    function unlock(e) {
        if (button.contains(e.target) || e.repeat || e.ctrlKey || e.altKey || e.metaKey ||
            (e.type === 'keydown' && ['Shift','Control','Alt','Meta','Tab','Escape'].includes(e.key))) return;
        unwatch();
        play();
    }
    function failed(id, error) {
        if (id !== attempt || !wanted) return;
        pending = false;
        if (error && error.name === 'NotAllowedError') {
            render('blocked');
            for (const event of gestures) document.addEventListener(event, unlock, true);
            return;
        }
        if (error && error.name === 'AbortError') {
            wanted = false;
            render('paused');
            return;
        }
        ++attempt;
        if (++failures >= tracks.length) {
            wanted = false;
            unwatch();
            render('error');
            return;
        }
        next();
    }
    function next() {
        index = (index+1) % tracks.length;
        if (bar) bar.style.width = '0';
        audio.src = tracks[index];
        play();
    }
    function play() {
        unwatch();
        wanted = true;
        pending = true;
        const id = ++attempt;
        render('loading');
        if (!audio.hasAttribute('src') || audio.error) audio.src = tracks[index];
        try {
            const started = audio.play();
            if (started && started.catch) started.catch(e => failed(id, e));
        } catch (e) {failed(id, e)}
    }
    function toggle() {
        unwatch();
        if (!audio.paused || pending) {
            ++attempt;
            wanted = pending = false;
            audio.pause();
            render('paused');
        } else {
            if (button.dataset.playback === 'error') {
                failures = 0;
                audio.src = tracks[index];
            }
            play();
        }
    }
    audio.addEventListener('playing', () => {
        pending = false;
        failures = 0;
        unwatch();
        render('playing');
    });
    audio.addEventListener('pause', () => {
        if (!audio.ended && !audio.error && !pending && audio.paused) {
            wanted = false;
            unwatch();
            render('paused');
        }
    });
    audio.addEventListener('timeupdate', () => {
        if (bar && Number.isFinite(audio.duration) && audio.duration > 0)
            bar.style.width = Math.min(100, audio.currentTime / audio.duration * 100).toFixed(1) + '%';
    });
    audio.addEventListener('ended', () => {if (wanted) next()});
    audio.addEventListener('error', () => {if (audio.error) failed(attempt, audio.error)});
    button.addEventListener('click', toggle);
    button.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
            e.preventDefault();
            toggle();
        }
    });
    render('paused');
    if (audio.dataset.autoplay === '1') play();
})();
