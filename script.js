const otpDisplay = document.getElementById('otp-display');
const refreshBtn = document.getElementById('refresh-btn');

function generateOTP() {
    otpDisplay.innerHTML = '';
    
    for (let i = 0; i < 4; i++) {
        const digit = Math.floor(Math.random() * 10);
        
        const box = document.createElement('div');
        box.className = 'otp-digit';
        box.innerText = digit;
        
        otpDisplay.appendChild(box);
    }
}

document.addEventListener('DOMContentLoaded', generateOTP);
refreshBtn.addEventListener('click', generateOTP);