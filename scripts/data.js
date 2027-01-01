/* =====================================================================
   RITIK KUMAR — SINGLE SOURCE OF TRUTH DATA MODULE
   Zero fake claims. All verified URLs, certificates & real project specs.
   ===================================================================== */

window.STUDIO_DATA = {
    owner: {
        name: 'Ritik Kumar',
        short: 'RK',
        degree: 'B.Tech in Information Technology',
        college: 'JSS Academy of Technical Education, Noida',
        batch: '2025–2029',
        email: 'ritik45chaurasia@gmail.com',
        phone: '+91 7250171036',
        location: 'Noida, Uttar Pradesh, India',
        links: {
            github: 'https://github.com/re-etikk',
            linkedin: 'https://linkedin.com/in/reetikk',
            leetcode: 'https://leetcode.com/u/reetikk/',
            gfg: 'https://www.geeksforgeeks.org/profile/user_qt6ayqxoq4n',
            resumeHtml: 'resume.html',
            resumePdf: 'Ritik_Kumar_Resume.pdf'
        }
    },

    projects: {
        'tuffin': {
            meta: 'CASE 01 · TWO-SIDED FOOD-TECH MARKETPLACE',
            title: 'Tuffin (thali.store) — Daily Mess & Tiffin Marketplace',
            visualType: 'image',
            visualSrc: 'assets/obj-tuffin-3d.jpg',
            alt: '3D isometric porcelain render of Tuffin thali bowl with QR meal pass',
            summary: [
                'Tuffin (thali.store) is a live marketplace built for students, PG residents, and office-goers to discover verified local mess kitchens and order fresh homestyle thalis.',
                'Supports both single-meal slots and flexible monthly meal passes, digital weekly menus, instant counter QR check-in attendance, and 0%-commission first-month partner onboarding.',
                'Engineered with a clean mobile-first flow spanning kitchen verification, FSSAI/identity onboarding, and UPI/bank settlement readiness.'
            ],
            specs: [
                ['Brand / URL', 'Tuffin · thali.store'],
                ['Platform', 'Web App · Two-Sided Marketplace'],
                ['Core Flow', 'Discovery · Passes · Weekly Menus'],
                ['Verification', 'Instant Counter QR Check-In'],
                ['Onboarding', 'Verified Kitchen Partner Flow'],
                ['Status', 'Live in Production']
            ],
            links: [
                { label: 'Visit thali.store', url: 'https://www.thali.store/', style: 'btn-cobalt', icon: 'fa-arrow-up-right-from-square' }
            ]
        },

        'redo': {
            meta: 'CASE 02 · SMART BACKHAUL LOGISTICS',
            title: 'ReDo Smart Logistics — Fleet & Customer Network',
            visualType: 'image',
            visualSrc: 'assets/obj-redo-3d.jpg',
            alt: '3D isometric render of ReDo freight truck carrying cobalt logistics crates',
            summary: [
                'Most freight journeys return empty or partially loaded. ReDo Smart Logistics connects shippers with unused truck capacity across both backhaul and partially loaded front-haul trips.',
                'As Team Leader for Smart India Hackathon (SIH) 2026 and IIIT Delhi IndustrySolve Idea-Thon (Top 60 out of 132 teams), I led product architecture, proximity dispatch logic, time-bound Accept/Skip driver offers, and atomic booking confirmation.',
                'Built across Flutter, FastAPI REST microservices, Supabase/Firebase cloud storage, maps telemetry, and push notifications.'
            ],
            specs: [
                ['Front-End', 'Flutter · Owner & Customer Portals'],
                ['Backend', 'FastAPI · RESTful Microservices'],
                ['Database', 'Supabase · Firebase Cloud'],
                ['Dispatch', 'Proximity, Capacity & Availability'],
                ['Recognition', 'SIH 2026 · IIIT Delhi Top 60 / 132'],
                ['Role', 'Team Leader & Lead Architect']
            ],
            links: [
                { label: 'Owner Portal', url: 'https://redo-trucks.vercel.app/', style: 'btn-cobalt', icon: 'fa-truck' },
                { label: 'Customer App', url: 'https://redo-customer.vercel.app/', style: 'btn-porcelain', icon: 'fa-box' },
                { label: 'GitHub Repo', url: 'https://github.com/re-etikk/redo-smart-logistics', style: 'btn-porcelain', icon: 'fa-code-branch' }
            ]
        },

        'focus-ai': {
            meta: 'CASE 03 · COMPUTER VISION & PRODUCTIVITY',
            title: 'FocusAI — Study Focus & Focus Ninja Extension',
            visualType: 'image',
            visualSrc: 'assets/obj-ai-3d.jpg',
            alt: '3D glass camera lens and neural prism representing FocusAI vision pipeline',
            summary: [
                'Maintaining deep study focus is constantly disrupted by habitual smartphone checks and browser tabs. FocusAI combines YOLO object detection with a browser productivity suite to spot distractions in real time.',
                'Features instant intervention alerts, focus timers, daily productivity scores, and visual progress reports designed to build durable study habits.'
            ],
            specs: [
                ['Model', 'YOLO Object Detection Pipeline'],
                ['Stack', 'Python · OpenCV · Chrome Extension'],
                ['Latency', '< 25ms inference target / frame'],
                ['Features', 'Focus timer, alerts, daily analytics'],
                ['Year', '2026']
            ],
            links: [
                { label: 'GitHub Repo', url: 'https://github.com/re-etikk/focus-ninja-chrome-extension', style: 'btn-cobalt', icon: 'fa-code-branch' }
            ]
        },

        'attendance': {
            meta: 'CASE 04 · FULL-STACK CLOUD PORTAL',
            title: 'Attendance Management System',
            visualType: 'iframe',
            visualSrc: '',
            fallbackImage: 'assets/obj-redo-3d.jpg',
            summary: [
                'A fast, cloud-synchronized web portal for institutional attendance built with React, Vite, and Firebase.',
                'Provides role-based access rules, real-time session check-in logs, mobile-first dashboards, and clean exportable attendance summaries with zero spreadsheet clutter.'
            ],
            specs: [
                ['Front-End', 'React · Vite · Responsive UI'],
                ['Backend', 'Firebase Auth & Cloud Firestore'],
                ['Sync', 'Real-time cloud listeners'],
                ['Security', 'Role-Based Access Rules'],
                ['Year', '2026']
            ],
            links: [
                { label: 'View GitHub Profile', url: 'https://github.com/re-etikk', style: 'btn-cobalt', icon: 'fa-github' }
            ]
        },

        'cnn': {
            meta: 'CASE 05 · DEEP LEARNING RESEARCH',
            title: 'CNN Image Classifier — 94% Validation Benchmark',
            visualType: 'image',
            visualSrc: 'assets/obj-ai-3d.jpg',
            alt: '3D optical lens and frosted neural glass cubes',
            summary: [
                'Deep convolutional neural network built to extract multi-scale spatial features and classify multi-category imagery with 94% validation accuracy.',
                'Applies stacked Conv2D layers, Batch Normalization, MaxPooling, Dropout regularization, aggressive data augmentation, Adam optimizer with learning-rate decay, and saliency feature visualizations.'
            ],
            specs: [
                ['Framework', 'TensorFlow · Keras · Python'],
                ['Layers', 'Conv2D · BatchNorm · MaxPool'],
                ['Accuracy', '94% Validation Benchmark'],
                ['Optimizer', 'Adam + LR Decay'],
                ['Status', 'Verified Research Benchmark']
            ],
            links: [
                { label: 'View GitHub Profile', url: 'https://github.com/re-etikk', style: 'btn-cobalt', icon: 'fa-github' }
            ]
        }
    }
};
