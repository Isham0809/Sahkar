// Hotel Management System JavaScript

// Global variables
let bookings = JSON.parse(localStorage.getItem('hotelBookings')) || [];
let currentBooking = null;

// DOM elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    setMinDates();
});

function initializeApp() {
    // Set minimum date to today for all date inputs
    setMinDates();
    
    // Initialize booking summary
    updateBookingSummary();
    
    // Set default check-in date to today
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    document.getElementById('checkinDate').value = today;
    document.getElementById('checkoutDate').value = tomorrowStr;
}

function setupEventListeners() {
    // Mobile menu toggle
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Form submissions
    document.getElementById('quickBookingForm').addEventListener('submit', handleQuickBooking);
    document.getElementById('newBookingForm').addEventListener('submit', handleNewBooking);
    document.getElementById('checkBookingForm').addEventListener('submit', handleCheckBooking);
    document.getElementById('guestRegistrationForm').addEventListener('submit', handleGuestRegistration);
    document.getElementById('contactForm').addEventListener('submit', handleContactForm);
    document.getElementById('modalBookingForm').addEventListener('submit', handleModalBooking);
    
    // Booking form changes
    document.getElementById('roomType').addEventListener('change', updateBookingSummary);
    document.getElementById('numRooms').addEventListener('change', updateBookingSummary);
    document.getElementById('bookingCheckin').addEventListener('change', updateBookingSummary);
    document.getElementById('bookingCheckout').addEventListener('change', updateBookingSummary);
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('bookingModal');
        if (event.target === modal) {
            closeBookingModal();
        }
    });
}

function setMinDates() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    
    dateInputs.forEach(input => {
        input.min = today;
    });
}

// Mobile menu functionality
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Smooth scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Tab switching functionality
function switchTab(tabId) {
    // Remove active class from all tabs and content
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to clicked tab and corresponding content
    event.target.classList.add('active');
    document.getElementById(tabId).classList.add('active');
}

// Modal functionality
function openBookingModal(roomType, price) {
    const modal = document.getElementById('bookingModal');
    const modalRoomType = document.getElementById('modalRoomType');
    const modalPrice = document.getElementById('modalPrice');
    
    modalRoomType.textContent = roomType;
    modalPrice.textContent = price;
    modal.style.display = 'block';
    
    // Set minimum dates
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    document.getElementById('modalCheckin').value = today;
    document.getElementById('modalCheckout').value = tomorrow.toISOString().split('T')[0];
}

function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

// Form handlers
function handleQuickBooking(e) {
    e.preventDefault();
    
    const checkinDate = document.getElementById('checkinDate').value;
    const checkoutDate = document.getElementById('checkoutDate').value;
    const guests = document.getElementById('guests').value;
    
    if (!validateDates(checkinDate, checkoutDate)) {
        return;
    }
    
    // Scroll to rooms section
    scrollToSection('rooms');
    showMessage('Available rooms based on your search criteria are displayed below.', 'success');
}

function handleModalBooking(e) {
    e.preventDefault();
    
    const roomType = document.getElementById('modalRoomType').textContent;
    const checkinDate = document.getElementById('modalCheckin').value;
    const checkoutDate = document.getElementById('modalCheckout').value;
    const guests = document.getElementById('modalGuests').value;
    
    if (!validateDates(checkinDate, checkoutDate)) {
        return;
    }
    
    // Pre-fill the booking form
    document.getElementById('roomType').value = roomType + ' - $' + document.getElementById('modalPrice').textContent + '/night';
    document.getElementById('bookingCheckin').value = checkinDate;
    document.getElementById('bookingCheckout').value = checkoutDate;
    document.getElementById('numGuests').value = guests;
    
    // Close modal and scroll to booking section
    closeBookingModal();
    scrollToSection('bookings');
    switchTabProgrammatically('new-booking');
    updateBookingSummary();
}

function handleNewBooking(e) {
    e.preventDefault();
    
    const formData = {
        bookingId: generateBookingId(),
        roomType: document.getElementById('roomType').value,
        numRooms: document.getElementById('numRooms').value,
        checkinDate: document.getElementById('bookingCheckin').value,
        checkoutDate: document.getElementById('bookingCheckout').value,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        numGuests: document.getElementById('numGuests').value,
        totalCost: document.getElementById('totalCost').textContent,
        status: 'confirmed',
        bookingDate: new Date().toISOString().split('T')[0]
    };
    
    if (!validateDates(formData.checkinDate, formData.checkoutDate)) {
        return;
    }
    
    // Save booking
    bookings.push(formData);
    localStorage.setItem('hotelBookings', JSON.stringify(bookings));
    
    // Show confirmation
    showBookingConfirmation(formData);
    
    // Reset form
    document.getElementById('newBookingForm').reset();
    updateBookingSummary();
}

function handleCheckBooking(e) {
    e.preventDefault();
    
    const bookingRef = document.getElementById('bookingRef').value;
    const email = document.getElementById('bookingEmail').value;
    
    const booking = bookings.find(b => 
        b.bookingId.toLowerCase() === bookingRef.toLowerCase() && 
        b.email.toLowerCase() === email.toLowerCase()
    );
    
    const resultDiv = document.getElementById('bookingResult');
    
    if (booking) {
        resultDiv.innerHTML = `
            <div class="success-message">
                <h3>Booking Found</h3>
                <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
                <p><strong>Guest Name:</strong> ${booking.firstName} ${booking.lastName}</p>
                <p><strong>Room Type:</strong> ${booking.roomType}</p>
                <p><strong>Check-in:</strong> ${formatDate(booking.checkinDate)}</p>
                <p><strong>Check-out:</strong> ${formatDate(booking.checkoutDate)}</p>
                <p><strong>Guests:</strong> ${booking.numGuests}</p>
                <p><strong>Total Cost:</strong> $${booking.totalCost}</p>
                <p><strong>Status:</strong> ${booking.status}</p>
            </div>
        `;
        resultDiv.style.display = 'block';
    } else {
        resultDiv.innerHTML = `
            <div class="error-message">
                <h3>Booking Not Found</h3>
                <p>No booking found with the provided reference and email. Please check your details and try again.</p>
            </div>
        `;
        resultDiv.style.display = 'block';
    }
}

function handleGuestRegistration(e) {
    e.preventDefault();
    
    const bookingRef = document.getElementById('regBookingRef').value;
    const idType = document.getElementById('idType').value;
    const idNumber = document.getElementById('idNumber').value;
    const specialRequests = document.getElementById('specialRequests').value;
    
    const booking = bookings.find(b => b.bookingId.toLowerCase() === bookingRef.toLowerCase());
    
    if (booking) {
        // Update booking with check-in info
        booking.checkedIn = true;
        booking.checkinTime = new Date().toISOString();
        booking.idType = idType;
        booking.idNumber = idNumber;
        booking.specialRequests = specialRequests;
        booking.status = 'checked-in';
        
        localStorage.setItem('hotelBookings', JSON.stringify(bookings));
        
        showMessage(`Check-in completed successfully for ${booking.firstName} ${booking.lastName}. Welcome to Grand Palace Hotel!`, 'success');
        document.getElementById('guestRegistrationForm').reset();
    } else {
        showMessage('Booking reference not found. Please check the booking reference and try again.', 'error');
    }
}

function handleContactForm(e) {
    e.preventDefault();
    showMessage('Thank you for your message! We will get back to you within 24 hours.', 'success');
    document.getElementById('contactForm').reset();
}

// Utility functions
function validateDates(checkin, checkout) {
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (checkinDate < today) {
        showMessage('Check-in date cannot be in the past.', 'error');
        return false;
    }
    
    if (checkoutDate <= checkinDate) {
        showMessage('Check-out date must be after check-in date.', 'error');
        return false;
    }
    
    return true;
}

function generateBookingId() {
    const prefix = 'GP';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return prefix + timestamp + random;
}

function calculateNights(checkin, checkout) {
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);
    const timeDiff = checkoutDate.getTime() - checkinDate.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
}

function getRoomPrice(roomType) {
    const prices = {
        'Standard Room': 120,
        'Deluxe Room': 180,
        'Presidential Suite': 350
    };
    
    // Extract room type from the select option text
    const cleanRoomType = roomType.split(' - ')[0];
    return prices[cleanRoomType] || 0;
}

function updateBookingSummary() {
    const roomType = document.getElementById('roomType').value;
    const numRooms = document.getElementById('numRooms').value;
    const checkinDate = document.getElementById('bookingCheckin').value;
    const checkoutDate = document.getElementById('bookingCheckout').value;
    
    const summaryDiv = document.getElementById('summaryDetails');
    const totalCostSpan = document.getElementById('totalCost');
    
    if (roomType && checkinDate && checkoutDate) {
        const nights = calculateNights(checkinDate, checkoutDate);
        const roomPrice = getRoomPrice(roomType);
        const totalCost = nights * roomPrice * parseInt(numRooms);
        
        summaryDiv.innerHTML = `
            <p><strong>Room:</strong> ${roomType.split(' - ')[0]}</p>
            <p><strong>Number of Rooms:</strong> ${numRooms}</p>
            <p><strong>Check-in:</strong> ${formatDate(checkinDate)}</p>
            <p><strong>Check-out:</strong> ${formatDate(checkoutDate)}</p>
            <p><strong>Nights:</strong> ${nights}</p>
            <p><strong>Price per night:</strong> $${roomPrice}</p>
        `;
        
        totalCostSpan.textContent = totalCost;
    } else {
        summaryDiv.innerHTML = '<p>Please fill in the booking details to see the summary.</p>';
        totalCostSpan.textContent = '0';
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function showMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'success' ? 'success-message' : 'error-message';
    messageDiv.textContent = message;
    
    // Insert message at the top of the body
    document.body.insertBefore(messageDiv, document.body.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
    
    // Scroll to top to show the message
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showBookingConfirmation(booking) {
    const message = `
        Booking confirmed! Your booking reference is ${booking.bookingId}. 
        A confirmation email has been sent to ${booking.email}. 
        Thank you for choosing Grand Palace Hotel!
    `;
    showMessage(message, 'success');
}

function switchTabProgrammatically(tabId) {
    // Remove active class from all tabs and content
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to target tab and content
    const targetBtn = document.querySelector(`[onclick="switchTab('${tabId}')"]`);
    if (targetBtn) {
        targetBtn.classList.add('active');
    }
    document.getElementById(tabId).classList.add('active');
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Room availability checker (simulated)
function checkRoomAvailability(roomType, checkin, checkout) {
    // Simulate room availability - in a real system, this would check against a database
    const unavailableDates = [
        '2024-12-25', '2024-12-31', '2025-01-01'
    ];
    
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);
    
    // Check if any unavailable dates fall within the booking period
    for (let date of unavailableDates) {
        const unavailableDate = new Date(date);
        if (unavailableDate >= checkinDate && unavailableDate < checkoutDate) {
            return false;
        }
    }
    
    return true;
}

// Export functions for global access
window.scrollToSection = scrollToSection;
window.switchTab = switchTab;
window.openBookingModal = openBookingModal;
window.closeBookingModal = closeBookingModal;
