let currentMessageIndex = 0;
const totalMessages = 5;

function showMessage(index) {
    // Remove active class from all messages
    const messages = document.querySelectorAll('.message');
    const dots = document.querySelectorAll('.dot');
    
    messages.forEach((msg, i) => {
        msg.classList.remove('active', 'prev');
        if (i < index) {
            msg.classList.add('prev');
        }
    });
    
    // Add active class to current message
    messages[index].classList.add('active');
    
    // Update dots
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    currentMessageIndex = index;
}

function nextMessage() {
    let nextIndex = (currentMessageIndex + 1) % totalMessages;
    showMessage(nextIndex);
}

function previousMessage() {
    let prevIndex = (currentMessageIndex - 1 + totalMessages) % totalMessages;
    showMessage(prevIndex);
}

function goToMessage(index) {
    showMessage(index);
}

function openGift() {
    const modal = document.getElementById('giftModal');
    modal.classList.add('show');
    // Prevent scrolling when modal is open
    document.body.style.overflow = 'hidden';
}

function closeGift() {
    const modal = document.getElementById('giftModal');
    modal.classList.remove('show');
    // Re-enable scrolling
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('giftModal');
    if (event.target === modal) {
        closeGift();
    }
}

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight') {
        nextMessage();
    } else if (event.key === 'ArrowLeft') {
        previousMessage();
    } else if (event.key === 'Escape') {
        closeGift();
    }
});

// Initialize the first message
showMessage(0);
