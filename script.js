
        // Sample data for demonstration
        const offenses = {
            "TC-789456": {
                name: "John Doe",
                offense: "Speeding - 75mph in a 50mph zone",
                amount: 150.00,
                officer: "Officer James Wilson",
                location: "Main Street & 5th Avenue",
                date: "June 15, 2023 at 14:30",
                vehicle: "Toyota Camry (ABC-1234)",
                email: "john.doe@example.com",
                phone: "+1234567890",
                paid: false
            },
            "TC-123456": {
                name: "Jane Smith",
                offense: "Red Light Violation",
                amount: 100.00,
                officer: "Officer Sarah Miller",
                location: "Oak Avenue & Elm Street",
                date: "June 14, 2023 at 09:15",
                vehicle: "Honda Civic (XYZ-5678)",
                email: "jane.smith@example.com",
                phone: "+1987654321",
                paid: false
            }
        };
        
        // Store user contact info
        let userContactInfo = {
            email: "",
            phone: ""
        };
        
        // Page navigation
        function showPage(pageId) {
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');
        }
        
        // View offense details
        function viewOffense() {
            const code = document.getElementById('traffic-code').value.trim();
            
            if (offenses[code] && !offenses[code].paid) {
                // Populate offense details
                document.getElementById('offender-name').textContent = offenses[code].name;
                document.getElementById('offense-code').textContent = code;
                document.getElementById('offense-type').textContent = offenses[code].offense;
                document.getElementById('fine-amount').textContent = 'P' + offenses[code].amount.toFixed(2);
                document.getElementById('officer-name').textContent = offenses[code].officer;
                document.getElementById('offense-location').textContent = offenses[code].location;
                document.getElementById('offense-date').textContent = offenses[code].date;
                document.getElementById('vehicle-details').textContent = offenses[code].vehicle;
                
                // Pre-fill contact info if available
                document.getElementById('user-email').value = offenses[code].email || "";
                document.getElementById('user-phone').value = offenses[code].phone || "";
                
                // Populate payment details
                document.getElementById('pay-offense').textContent = offenses[code].offense;
                document.getElementById('pay-amount').textContent = 'P' + offenses[code].amount.toFixed(2);
                
                showPage('offense-page');
            } else if (offenses[code] && offenses[code].paid) {
                alert("This offense has already been paid. Please contact support if you believe this is an error.");
            } else {
                alert("Invalid traffic code. Please check and try again.");
            }
        }
        
        // Validate contact information
        function validateContactInfo() {
            const email = document.getElementById('user-email').value;
            const phone = document.getElementById('user-phone').value;
            
            if (!email && !phone) {
                alert("Please provide at least one contact method (email or phone number) to receive payment confirmation.");
                return;
            }
            
            if (email && !isValidEmail(email)) {
                alert("Please enter a valid email address.");
                return;
            }
            
            if (phone && !isValidPhone(phone)) {
                alert("Please enter a valid phone number.");
                return;
            }
            
            // Store contact info
            userContactInfo.email = email;
            userContactInfo.phone = phone;
            
            // Update payment page with contact info
            document.getElementById('contact-email').textContent = email || "Not provided";
            document.getElementById('contact-phone').textContent = phone || "Not provided";
            
            showPage('payment-page');
        }
        
        // Email validation
        function isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
        
        // Phone validation (basic)
        function isValidPhone(phone) {
            const re = /^[\+]?[1-9][\d]{0,15}$/;
            return re.test(phone.replace(/[\s\-\(\)]/g, ''));
        }
        
        // Process payment
        function processPayment() {
            const cardName = document.getElementById('card-name').value;
            const cardNumber = document.getElementById('card-number').value;
            const expiryDate = document.getElementById('expiry-date').value;
            const cvv = document.getElementById('cvv').value;
            
            if (!cardName || !cardNumber || !expiryDate || !cvv) {
                alert("Please fill in all card details");
                return;
            }
            
            // Simulate payment processing (80% success rate)
            const success = Math.random() > 0.2;
            
            if (success) {
                // Mark offense as paid
                const code = document.getElementById('traffic-code').value.trim();
                offenses[code].paid = true;
                
                // Update success page with contact info
                document.getElementById('sent-email').textContent = userContactInfo.email || "Not provided";
                document.getElementById('sent-phone').textContent = userContactInfo.phone || "Not provided";
                
                showPage('success-page');
                
                // Simulate sending confirmation
                simulateSendingConfirmation();
            } else {
                showPage('failed-page');
                
                // Simulate sending failure notification
                if (userContactInfo.email) {
                    simulateSendingFailureNotification();
                }
            }
        }
        
        // Simulate sending confirmation
        function simulateSendingConfirmation() {
            console.log(`Sending confirmation to:
            Email: ${userContactInfo.email}
            Phone: ${userContactInfo.phone}
            Content: Your payment of $152.50 was successful. Ticket #426789.`);
            
            // In a real application, this would connect to an email/SMS service
        }
        
        // Simulate sending failure notification
        function simulateSendingFailureNotification() {
            console.log(`Sending failure notification to:
            Email: ${userContactInfo.email}
            Content: Your payment could not be processed. Please try again.`);
            
            // In a real application, this would connect to an email service
        }
        
        // Admin login
        function adminLogin() {
            const username = document.getElementById('admin-username').value;
            const password = document.getElementById('admin-password').value;
            
            if (username === "admin" && password === "admin123") {
                showPage('admin-dashboard');
            } else {
                alert("Invalid admin credentials");
            }
        }
        
        // Admin logout
        function adminLogout() {
            document.getElementById('admin-username').value = "";
            document.getElementById('admin-password').value = "";
            showPage('home-page');
        }
        
        // Add new offense
        function addOffense() {
            const name = document.getElementById('new-name').value;
            const code = document.getElementById('new-code').value;
            const offense = document.getElementById('new-offense').value;
            const amount = parseFloat(document.getElementById('new-amount').value);
            const officer = document.getElementById('new-officer').value;
            const location = document.getElementById('new-location').value;
            const date = document.getElementById('new-date').value;
            const vehicle = document.getElementById('new-vehicle').value;
            const email = document.getElementById('new-email').value;
            const phone = document.getElementById('new-phone').value;
            
            if (!name || !code || !offense || !amount || !officer || !location || !date || !vehicle) {
                alert("Please fill in all required fields");
                return;
            }
            
            // Add to offenses object
            offenses[code] = {
                name,
                offense,
                amount,
                officer,
                location,
                date: formatDate(date),
                vehicle,
                email,
                phone,
                paid: false
            };
            
            // Add to table
            const table = document.getElementById('offenses-table');
            const row = table.insertRow();
            row.innerHTML = `
                <td>${code}</td>
                <td>${name}</td>
                <td>${offense}</td>
                <td>$${amount.toFixed(2)}</td>
                <td>${email || "N/A"}</td>
                <td>
                    <button style="padding: 5px 10px; background: #dc3545;" onclick="deleteOffense(this)">Delete</button>
                </td>
            `;
            
            // Clear form
            document.getElementById('new-name').value = "";
            document.getElementById('new-code').value = "";
            document.getElementById('new-offense').value = "";
            document.getElementById('new-amount').value = "";
            document.getElementById('new-officer').value = "";
            document.getElementById('new-location').value = "";
            document.getElementById('new-date').value = "";
            document.getElementById('new-vehicle').value = "";
            document.getElementById('new-email').value = "";
            document.getElementById('new-phone').value = "";
            
            alert("Offense added successfully!");
        }
        
        // Delete offense
        function deleteOffense(button) {
            const row = button.parentNode.parentNode;
            const code = row.cells[0].textContent;
            
            if (confirm(`Are you sure you want to delete offense ${code}?`)) {
                // Remove from offenses object
                delete offenses[code];
                
                // Remove from table
                row.remove();
                
                alert("Offense deleted successfully!");
            }
        }
        
        // Format date for display
        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        }
    