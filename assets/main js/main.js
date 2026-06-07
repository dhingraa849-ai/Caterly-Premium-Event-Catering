    document.addEventListener('DOMContentLoaded', () => {
        const cards = document.querySelectorAll('.carousel-card');
        const playButtons = document.querySelectorAll('.play-button');
        const videoModal = new bootstrap.Modal(document.getElementById('videoModal'));
        const youtubeIframe = document.getElementById('youtubeIframe');
        
        let activeIndex = Math.floor(cards.length / 2);

        function updateSlider() {
            cards.forEach(card => {
                card.classList.remove('active', 'prev-1', 'next-1', 'prev-2', 'next-2');
            });

            cards.forEach((card, index) => {
                if (index === activeIndex) {
                    card.classList.add('active');
                } else if (index === activeIndex - 1) {
                    card.classList.add('prev-1');
                } else if (index === activeIndex + 1) {
                    card.classList.add('next-1');
                } else if (index === activeIndex - 2) {
                    card.classList.add('prev-2');
                } else if (index === activeIndex + 2) {
                    card.classList.add('next-2');
                }
            });
        }

        updateSlider();

        // Agar user image par click karta hai, toh card center mein aayega
        cards.forEach((card, index) => {
            card.addEventListener('click', () => {
                if(activeIndex !== index) {
                    activeIndex = index;
                    updateSlider();
                }
            });
        });

        // Agar user Play Button par click karta hai, toh Modal open hoga
 playButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();

        const parentCard = button.closest('.carousel-card');
        const videoId = parentCard.getAttribute('data-video');

        if (videoId) {
            window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
        }
    });
});
        // Jab Modal close ho, toh video ko stop karne ke liye iframe src clear karein
        document.getElementById('videoModal').addEventListener('hidden.bs.modal', () => {
            youtubeIframe.src = '';
        });

        // Next/Prev Buttons
        document.getElementById('prevBtn').addEventListener('click', () => {
            if (activeIndex > 0) {
                activeIndex--;
                updateSlider();
            }
        });

        document.getElementById('nextBtn').addEventListener('click', () => {
            if (activeIndex < cards.length - 1) {
                activeIndex++;
                updateSlider();
            }
        });
    });







    // animation   //

      AOS.init({
      duration: 1000, 
      once: false, 
      offset: 100, 
    });