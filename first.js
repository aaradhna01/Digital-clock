    const div = document.querySelector('div');

setInterval(()=>{
    let time = new Date();
    // div.textContent = time.toLocaleTimeString(); 
     div.textContent = time.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true            // This enables AM/PM
    });


},1000)

