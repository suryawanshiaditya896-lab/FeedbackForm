// Feedback Form Handler
class FeedbackForm {
    constructor() {
        this.form = document.getElementById('feedbackForm');
        this.successMessage = document.getElementById('successMessage');
        this.loadingSpinner = document.getElementById('loading');
        this.apiEndpoint = '/api/feedback';
        this.currentRating = 0;

        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.initializeStarRating();
    }

    initializeStarRating() {
        const stars = document.querySelectorAll('.star');
        const ratingInput = document.getElementById('rating');
        const ratingLabel = document.getElementById('ratingLabel');
        const ratingTexts = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

        stars.forEach(star => {
            // Click event
            star.addEventListener('click', () => {
                const value = star.dataset.value;
                ratingInput.value = value;
                this.currentRating = value;
                
                // Update active stars
                stars.forEach(s => {
                    if (s.dataset.value <= value) {
                        s.classList.add('active');
                    } else {
                        s.classList.remove('active');
                    }
                });

                // Update label
                ratingLabel.textContent = ratingTexts[value] + ' (' + value + '/5)';
                ratingLabel.classList.add('has-rating');
            });

            // Hover event
            star.addEventListener('mouseenter', () => {
                const value = star.dataset.value;
                stars.forEach(s => {
                    if (s.dataset.value <= value) {
                        s.classList.add('hover');
                    } else {
                        s.classList.remove('hover');
                    }
                });
                
                // Update label on hover
                ratingLabel.textContent = ratingTexts[value] + ' (' + value + '/5)';
            });
        });

        // Reset hover effect
        document.getElementById('starRating').addEventListener('mouseleave', () => {
            stars.forEach(star => star.classList.remove('hover'));
            
            // Restore label to current rating or default
            if (this.currentRating > 0) {
                ratingLabel.textContent = ratingTexts[this.currentRating] + ' (' + this.currentRating + '/5)';
            } else {
                ratingLabel.textContent = 'Click to rate';
                ratingLabel.classList.remove('has-rating');
            }
        });
    }

    handleSubmit(e) {
        e.preventDefault();

        // Reset error messages
        this.clearErrors();
        this.successMessage.style.display = 'none';

        // Validate form
        if (!this.validateForm()) {
            return;
        }

        // Collect form data
        const formData = this.collectFormData();

        // Submit feedback
        this.submitFeedback(formData);
    }

    validateForm() {
        let isValid = true;

        // Validate name
        const name = document.getElementById('name').value.trim();
        if (!name) {
            this.showError('nameError');
            isValid = false;
        }

        // Validate email
        const email = document.getElementById('email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showError('emailError');
            isValid = false;
        }

        // Validate subject
        const subject = document.getElementById('subject').value;
        if (!subject) {
            this.showError('subjectError');
            isValid = false;
        }

        // Validate rating
        const rating = document.getElementById('rating').value;
        if (!rating) {
            this.showError('ratingError');
            isValid = false;
        }

        // Validate message
        const message = document.getElementById('message').value.trim();
        if (!message) {
            this.showError('messageError');
            isValid = false;
        }

        return isValid;
    }

    collectFormData() {
        return {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            rating: parseInt(document.getElementById('rating').value),
            message: document.getElementById('message').value.trim(),
            improvements: Array.from(document.querySelectorAll('input[name="improvements"]:checked'))
                .map(cb => cb.value),
            timestamp: new Date().toISOString()
        };
    }

    submitFeedback(formData) {
        this.loadingSpinner.style.display = 'block';

        // Simulate API call with timeout
        setTimeout(() => {
            this.loadingSpinner.style.display = 'none';
            console.log('Feedback submitted:', formData);
            
            // Show thank you modal
            const thankYouModal = document.getElementById('thankYouModal');
            thankYouModal.classList.add('show');
            
            this.form.reset();
            this.currentRating = 0;
            
            // Reset star rating display
            document.querySelectorAll('.star').forEach(star => {
                star.classList.remove('active', 'hover');
            });
            document.getElementById('ratingLabel').textContent = 'Click to rate';
            document.getElementById('ratingLabel').classList.remove('has-rating');
        }, 1500);
    }

    showError(errorId) {
        document.getElementById(errorId).style.display = 'block';
    }

    clearErrors() {
        document.querySelectorAll('.error-message').forEach(msg => msg.style.display = 'none');
    }
}

// Initialize form when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new FeedbackForm();
});
