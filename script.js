let selectedPaymentMethod = 'card';

        function scrollToCourses() {
            const coursesSection = document.getElementById('coursesSection');
            coursesSection.scrollIntoView({ behavior: 'smooth' });
        }

        function openPaymentModal(courseName, price) {
            document.getElementById('courseName').textContent = courseName;
            document.getElementById('coursePrice').textContent = price;
            document.getElementById('paymentModal').classList.add('active');
            selectedPaymentMethod = 'card';
            showPaymentMethod('card');
        }

        function closePaymentModal() {
            document.getElementById('paymentModal').classList.remove('active');
        }

        function selectPaymentMethod(element, method) {
            document.querySelectorAll('.payment-method').forEach(el => {
                el.classList.remove('active');
            });
            element.classList.add('active');
            selectedPaymentMethod = method;
            showPaymentMethod(method);
        }

        function showPaymentMethod(method) {
            document.getElementById('cardPayment').style.display = method === 'card' ? 'block' : 'none';
            document.getElementById('cryptoPayment').style.display = method === 'crypto' ? 'block' : 'none';
            document.getElementById('paypalPayment').style.display = method === 'paypal' ? 'block' : 'none';
            document.getElementById('bankPayment').style.display = method === 'bank' ? 'block' : 'none';
            
            const submitBtn = document.getElementById('submitBtn');
            if (method === 'crypto') {
                submitBtn.textContent = 'Я відправив крипто';
            } else if (method === 'bank') {
                submitBtn.textContent = 'Я здійснив переказ';
            } else {
                submitBtn.textContent = 'Оплатити';
            }
        }

        // Format card number with spaces
        document.getElementById('cardNumber').addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });

        // Format expiry date
        document.getElementById('cardExpiry').addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });

        // Only allow numbers in CVC
        document.getElementById('cardCVC').addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '');
        });

        document.getElementById('paymentForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('✅ Дякуємо за платіж! Вам буде надіслана інформація для доступу на email.');
            closePaymentModal();
        });

        // Close modal when clicking outside
        document.getElementById('paymentModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closePaymentModal();
            }
        });

        // FAQ functionality
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', function() {
                this.parentElement.classList.toggle('active');
            });
        });

        // Hide floating button if already viewing courses
        window.addEventListener('scroll', function() {
            const coursesSection = document.getElementById('coursesSection');
            const floatingBtn = document.querySelector('.scroll-to-courses');
            const coursesRect = coursesSection.getBoundingClientRect();
            
            if (coursesRect.top < window.innerHeight && coursesRect.bottom > 0) {
                floatingBtn.style.opacity = '0.5';
                floatingBtn.style.pointerEvents = 'none';
            } else {
                floatingBtn.style.opacity = '1';
                floatingBtn.style.pointerEvents = 'auto';
            }
        });