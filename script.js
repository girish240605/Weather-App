(function(){
    const vid = document.getElementById('bgVideo');

    // Try to play once loaded 
    function tryPlay(){
        const p = vid.play();
        if(p !== undefined){
            p.catch(err =>{
                console,console.warn('Autoplay blocked:', err);
            });
        }
    }

    // if video is paused accidentally, resume it 
    vid.addEventListener('pause',()=>{
        // small timeout to avoid infinite tight-loop if browser forbids play 
        setTimeout(()=>{
            if(vid.paused){
                tryPlay();
            }
        }, 50);
    });

    // if playback fails , try again when user interacts 
    document.addEventListener('click', tryPlay,{once: true, passive:true})
    document.addEventListener('keydown', tryPlay,{once:true, passive:true})

    // when tab becomes visible aagain, ensure play resumes 
    document.addEventListener('visibilitychange',()=>{
        if(!document.hidden) tryPlay();
    });

    // prevent specebar from toggling playback when focused
    window.addEventListener('keydown',(e)=>{
        if(e.code === 'Space' && document.activeElement === document.body){
            e.preventDefault();
        }
    });

    // try when metadata loaded 
    vid.addEventListener('loadedmetadata', tryPlay);

    // inital attempt in ase browser allows it 
    tryPlay();
})();
