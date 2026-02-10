// NovaStar Hotels - AI Post-Stay Engagement System
// Interactive Dashboard Application

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initSimulation();
    initAnimations();
});

// Navigation between sections
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetSection = this.dataset.section;

            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');

            // Show target section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetSection) {
                    section.classList.add('active');
                }
            });

            // Scroll to top
            document.querySelector('.main-content').scrollTop = 0;
        });
    });
}

// Guest Journey Simulation
function initSimulation() {
    const runButton = document.getElementById('run-simulation');
    const output = document.getElementById('simulation-output');

    if (runButton) {
        runButton.addEventListener('click', function() {
            const name = document.getElementById('sim-name').value;
            const persona = document.getElementById('sim-persona').value;
            const purpose = document.getElementById('sim-purpose').value;
            const location = document.getElementById('sim-location').value;

            // Generate personalized journey
            const journey = generateJourney(name, persona, purpose, location);
            renderJourneyPreview(journey, output);
        });
    }
}

function generateJourney(name, persona, purpose, location) {
    const personaDetails = {
        rachel: { type: 'Business Traveler', focus: 'efficiency and rewards' },
        eric: { type: 'Weekend Escaper', focus: 'romantic experiences' },
        fiona: { type: 'Family Vacationer', focus: 'kid-friendly activities' },
        ben: { type: 'Budget Traveler', focus: 'value and deals' }
    };

    const purposeDetails = {
        business: { event: 'conference', benefit: 'early check-in' },
        anniversary: { event: 'anniversary dinner', benefit: 'romantic room upgrade' },
        family: { event: 'family vacation', benefit: 'adjoining rooms' },
        weekend: { event: 'weekend getaway', benefit: 'late checkout' }
    };

    const p = personaDetails[persona];
    const pu = purposeDetails[purpose];

    return {
        name: name,
        persona: p,
        purpose: pu,
        location: location,
        messages: [
            {
                day: 0,
                title: 'Post-Checkout Thank You',
                subject: `Thanks for staying with us, ${name} — safe travels home`,
                preview: `We hope your ${purpose} in ${location} was everything you wanted. Your room on the 8th floor is already missing you — we've made a note of your preferences for next time.`
            },
            {
                day: 3,
                title: 'Memory Reinforcement',
                subject: `Your ${purpose} in ${location} — some photos from your stay`,
                preview: `Hi ${name}, we wanted to share a few memories from your recent visit. The sunset from our rooftop bar that evening was particularly beautiful.`
            },
            {
                day: 14,
                title: 'Local Discovery',
                subject: `${name}, we found something you'd love near ${location}`,
                preview: `Remember that restaurant you visited during your trip? They just announced a special tasting menu. Here are some hidden gems you didn't get to see last time...`
            },
            {
                day: 21,
                title: 'Recognition Message',
                subject: `We remember you, ${name}`,
                preview: `It's been three weeks since your stay. We've saved your preferences: high floor, extra pillows, and that ${purpose === 'business' ? 'early morning coffee' : 'quiet room away from the elevator'}.`
            },
            {
                day: 45,
                title: 'Rebooking Offer',
                subject: `${name} — your room is waiting (and 20% off is too)`,
                preview: `Book direct and get your preferred room type, ${pu.benefit}, and 20% off our best rate. This offer is locked for you until next week.`
            }
        ]
    };
}

function renderJourneyPreview(journey, container) {
    let html = `
        <h2>Generated Journey for ${journey.name}</h2>
        <div class="journey-meta" style="margin-bottom: 20px; padding: 16px; background: rgba(99,102,241,0.1); border-radius: 10px;">
            <p><strong>Persona:</strong> ${journey.persona.type}</p>
            <p><strong>Focus:</strong> ${journey.persona.focus}</p>
            <p><strong>Destination:</strong> ${journey.location}</p>
        </div>
        <div class="journey-preview">
    `;

    journey.messages.forEach((msg, index) => {
        html += `
            <div class="preview-message" style="animation: slideIn 0.3s ease ${index * 0.1}s both;">
                <h4>
                    ${msg.title}
                    <span>Day ${msg.day}</span>
                </h4>
                <p><strong>Subject:</strong> ${msg.subject}</p>
                <p style="margin-top: 8px;">${msg.preview}</p>
            </div>
        `;
    });

    html += '</div>';

    // Add conversion prediction
    html += `
        <div style="margin-top: 24px; padding: 20px; background: linear-gradient(135deg, rgba(34,197,94,0.1), rgba(99,102,241,0.1)); border-radius: 12px; border: 1px solid rgba(34,197,94,0.3);">
            <h4 style="color: #22c55e; margin-bottom: 12px;">Predicted Outcomes</h4>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
                <div>
                    <div style="font-size: 24px; font-weight: 700; color: #22c55e;">${Math.floor(Math.random() * 20 + 35)}%</div>
                    <div style="font-size: 12px; color: #64748b;">Email Open Rate</div>
                </div>
                <div>
                    <div style="font-size: 24px; font-weight: 700; color: #6366f1;">${Math.floor(Math.random() * 10 + 8)}%</div>
                    <div style="font-size: 12px; color: #64748b;">Click-through Rate</div>
                </div>
                <div>
                    <div style="font-size: 24px; font-weight: 700; color: #f59e0b;">${Math.floor(Math.random() * 15 + 18)}%</div>
                    <div style="font-size: 12px; color: #64748b;">Rebooking Probability</div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;

    // Add animation keyframes if not exists
    if (!document.getElementById('slideInStyle')) {
        const style = document.createElement('style');
        style.id = 'slideInStyle';
        style.textContent = `
            @keyframes slideIn {
                from { opacity: 0; transform: translateX(-20px); }
                to { opacity: 1; transform: translateX(0); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Animations and visual effects
function initAnimations() {
    // Animate stats on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.5s ease forwards';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.stat-card, .insight-card, .card').forEach(el => {
        observer.observe(el);
    });

    // Agent pipeline click effect
    document.querySelectorAll('.agent-node').forEach(node => {
        node.addEventListener('click', function() {
            const agentId = this.dataset.agent;
            showAgentDetails(agentId);
        });
    });

    // Journey timeline hover effects
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.querySelector('.timeline-marker').style.transform = 'scale(1.3)';
        });
        item.addEventListener('mouseleave', function() {
            this.querySelector('.timeline-marker').style.transform = 'scale(1)';
        });
    });

    // Animate bars on load
    setTimeout(() => {
        document.querySelectorAll('.bar').forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    }, 500);
}

function showAgentDetails(agentId) {
    const agentInfo = {
        1: {
            name: 'Guest Insight Analyst',
            role: 'Analyze why satisfied guests don\'t return',
            outputs: '7 insights + 5 personas',
            status: 'Complete'
        },
        2: {
            name: 'Personalization Strategist',
            role: 'Design post-stay engagement strategy',
            outputs: '10 touchpoints + variables',
            status: 'Complete'
        },
        3: {
            name: 'AI Content Generator',
            role: 'Generate personalized messages',
            outputs: '3 message templates',
            status: 'Complete'
        },
        4: {
            name: 'Systems Architect',
            role: 'Design technical infrastructure',
            outputs: 'Architecture + 7-step flow',
            status: 'Complete'
        },
        5: {
            name: 'Strategy Evaluator',
            role: 'Evaluate and critique the system',
            outputs: 'Pros/Cons + Risks + KPIs',
            status: 'Complete'
        }
    };

    const agent = agentInfo[agentId];

    // Navigate to relevant section
    const sectionMap = {
        1: 'insights',
        2: 'journey',
        3: 'messages',
        4: 'architecture',
        5: 'simulation'
    };

    const targetSection = sectionMap[agentId];
    const navItem = document.querySelector(`[data-section="${targetSection}"]`);
    if (navItem) {
        navItem.click();
    }
}

// Utility: Format numbers with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Utility: Calculate percentage
function calculatePercentage(value, total) {
    return ((value / total) * 100).toFixed(1);
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateJourney,
        formatNumber,
        calculatePercentage
    };
}
