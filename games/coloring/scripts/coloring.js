// Coloring Game JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const coloringCanvas = document.getElementById('coloring-canvas');
    const colorElements = document.querySelectorAll('.color');
    const imageSelect = document.getElementById('image-select');
    const clearBtn = document.getElementById('clear-btn');
    const saveBtn = document.getElementById('save-btn');
    const arBtn = document.getElementById('ar-btn');
    const enBtn = document.getElementById('en-btn');
    
    // Variables
    let currentColor = '#ff0000'; // Default color
    let currentImage = 'fire-safety'; // Default image
    
    // SVG Images for coloring
    const svgImages = {
        'fire-safety': {
            viewBox: '0 0 800 600',
            content: `
                <!-- Fire Safety Coloring Image -->
                <g id="fire-extinguisher">
                    <!-- Extinguisher Body -->
                    <path d="M350,150 L450,150 L470,500 L330,500 Z" stroke="#000" stroke-width="3" fill="white" class="colorable"/>
                    <!-- Extinguisher Top -->
                    <ellipse cx="400" cy="150" rx="50" ry="20" stroke="#000" stroke-width="3" fill="white" class="colorable"/>
                    <!-- Extinguisher Handle -->
                    <path d="M370,130 L370,100 L430,100 L430,130" stroke="#000" stroke-width="3" fill="white" class="colorable"/>
                    <!-- Extinguisher Nozzle -->
                    <path d="M330,200 L300,180 L290,220 L320,240" stroke="#000" stroke-width="3" fill="white" class="colorable"/>
                    <!-- Extinguisher Hose -->
                    <path d="M350,180 C330,180 320,190 320,210" stroke="#000" stroke-width="3" fill="none"/>
                    <!-- Label -->
                    <rect x="370" y="250" width="60" height="100" stroke="#000" stroke-width="1" fill="white" class="colorable"/>
                    <!-- Fire Symbol -->
                    <path d="M500,350 C520,300 540,320 530,350 C550,330 560,350 550,370 C570,360 580,380 560,390 C580,400 570,420 550,410 C560,430 540,440 530,420 C520,440 500,430 510,410 C490,420 480,400 500,390 C480,380 490,360 510,370 C500,350 520,330 500,350 Z" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <!-- Title -->
                    <text x="400" y="50" font-size="24" text-anchor="middle" stroke="#000" stroke-width="1" fill="white" class="colorable">Fire Safety - سلامة الحريق</text>
                </g>
            `
        },
        'road-safety': {
            viewBox: '0 0 800 600',
            content: `
                <!-- Road Safety Coloring Image -->
                <g id="traffic-light">
                    <!-- Traffic Light Body -->
                    <rect x="350" y="100" width="100" height="300" rx="10" ry="10" stroke="#000" stroke-width="3" fill="white" class="colorable"/>
                    <!-- Red Light -->
                    <circle cx="400" cy="150" r="30" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <!-- Yellow Light -->
                    <circle cx="400" cy="250" r="30" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <!-- Green Light -->
                    <circle cx="400" cy="350" r="30" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <!-- Traffic Light Pole -->
                    <rect x="390" y="400" width="20" height="100" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <!-- Road -->
                    <rect x="100" y="500" width="600" height="50" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <!-- Road Markings -->
                    <rect x="150" y="520" width="50" height="10" stroke="#000" stroke-width="1" fill="white" class="colorable"/>
                    <rect x="250" y="520" width="50" height="10" stroke="#000" stroke-width="1" fill="white" class="colorable"/>
                    <rect x="350" y="520" width="50" height="10" stroke="#000" stroke-width="1" fill="white" class="colorable"/>
                    <rect x="450" y="520" width="50" height="10" stroke="#000" stroke-width="1" fill="white" class="colorable"/>
                    <rect x="550" y="520" width="50" height="10" stroke="#000" stroke-width="1" fill="white" class="colorable"/>
                    <!-- Car -->
                    <rect x="150" y="450" width="100" height="40" rx="10" ry="10" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <rect x="170" y="430" width="60" height="30" rx="5" ry="5" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <circle cx="170" cy="490" r="10" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <circle cx="230" cy="490" r="10" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <!-- Title -->
                    <text x="400" y="50" font-size="24" text-anchor="middle" stroke="#000" stroke-width="1" fill="white" class="colorable">Road Safety - سلامة الطرق</text>
                </g>
            `
        },
        'lab-safety': {
            viewBox: '0 0 800 600',
            content: `
                <!-- Lab Safety Coloring Image -->
                <g id="lab-safety">
                    <!-- Lab Flask -->
                    <path d="M350,150 L300,350 L300,450 L500,450 L500,350 L450,150 Z" stroke="#000" stroke-width="3" fill="white" class="colorable"/>
                    <!-- Flask Liquid -->
                    <path d="M310,350 L490,350 L490,440 L310,440 Z" stroke="#000" stroke-width="1" fill="white" class="colorable"/>
                    <!-- Flask Top -->
                    <rect x="370" y="120" width="60" height="30" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <!-- Safety Goggles -->
                    <path d="M550,200 C530,180 570,180 550,200 Z" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <ellipse cx="530" cy="200" rx="20" ry="15" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <ellipse cx="570" cy="200" rx="20" ry="15" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <!-- Lab Coat -->
                    <path d="M600,250 L650,450 L700,450 L750,250 L700,300 L675,250 L650,300 Z" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <!-- Warning Symbol -->
                    <path d="M200,200 L150,300 L250,300 Z" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <text x="195" y="280" font-size="40" text-anchor="middle" stroke="#000" stroke-width="1">!</text>
                    <!-- Title -->
                    <text x="400" y="50" font-size="24" text-anchor="middle" stroke="#000" stroke-width="1" fill="white" class="colorable">Lab Safety - سلامة المختبر</text>
                </g>
            `
        },
        'first-aid': {
            viewBox: '0 0 800 600',
            content: `
                <!-- First Aid Coloring Image -->
                <g id="first-aid">
                    <!-- First Aid Kit -->
                    <rect x="300" y="150" width="200" height="150" rx="10" ry="10" stroke="#000" stroke-width="3" fill="white" class="colorable"/>
                    <!-- Kit Handle -->
                    <path d="M350,150 C350,120 450,120 450,150" stroke="#000" stroke-width="2" fill="none"/>
                    <!-- Red Cross Symbol -->
                    <rect x="375" y="180" width="50" height="10" stroke="#000" stroke-width="1" fill="white" class="colorable"/>
                    <rect x="395" y="160" width="10" height="50" stroke="#000" stroke-width="1" fill="white" class="colorable"/>
                    <!-- Bandage -->
                    <path d="M200,350 C180,330 180,310 200,290 C220,270 240,270 260,290 C280,310 280,330 260,350 C240,370 220,370 200,350 Z" stroke="#000" stroke-width="2" fill="white" class="colorable"/>
                    <path d="M210,340 L250,300" stroke="#000" stroke-width="1" fill="none"/>
                    <path d="M210,300 L250,340" stroke="#000" stroke-width="1" fill="none"/>
                    <!-- Scissors -->
                    <ellipse cx="550" cy="350" rx="15" ry="8" stroke="#000" stroke-width="2" fill="white" class="colorable" transform="rotate(-30,550,350)"/>
                    <ellipse cx="580" cy="330" rx="15" ry="8" stroke="#000" stroke-width="2" fill="white" class="colorable" transform="rotate(30,580,330)"/>
                    <path d="M550,350 L650,450" stroke="#000" stroke-width="2" fill="none"/>
                    <path d="M580,330 L680,430" stroke="#000" stroke-width="2" fill="none"/>
                    <!-- Person with Injury -->
                    <circle cx="150" cy="450" r="30" stroke="#000" stroke-width="2" fill="white" class="colorable"/> <!-- Head -->
                    <path d="M150,480 L150,550" stroke="#000" stroke-width="2" fill="none"/> <!-- Body -->
                    <path d="M150,500 L120,530" stroke="#000" stroke-width="2" fill="none"/> <!-- Left Arm -->
                    <path d="M150,500 L180,530" stroke="#000" stroke-width="2" fill="none"/> <!-- Right Arm -->
                    <path d="M150,550 L130,590" stroke="#000" stroke-width="2" fill="none"/> <!-- Left Leg -->
                    <path d="M150,550 L170,590" stroke="#000" stroke-width="2" fill="none"/> <!-- Right Leg -->
                    <path d="M120,530 C110,535 105,535 100,530" stroke="#000" stroke-width="2" fill="white" class="colorable"/> <!-- Injury -->
                    <!-- First Aid Provider -->
                    <circle cx="250" cy="450" r="30" stroke="#000" stroke-width="2" fill="white" class="colorable"/> <!-- Head -->
                    <path d="M250,480 L250,550" stroke="#000" stroke-width="2" fill="none"/> <!-- Body -->
                    <path d="M250,500 L200,520" stroke="#000" stroke-width="2" fill="none"/> <!-- Left Arm to injury -->
                    <path d="M250,500 L280,530" stroke="#000" stroke-width="2" fill="none"/> <!-- Right Arm -->
                    <path d="M250,550 L230,590" stroke="#000" stroke-width="2" fill="none"/> <!-- Left Leg -->
                    <path d="M250,550 L270,590" stroke="#000" stroke-width="2" fill="none"/> <!-- Right Leg -->
                    <!-- Title -->
                    <text x="400" y="50" font-size="24" text-anchor="middle" stroke="#000" stroke-width="1" fill="white" class="colorable">First Aid - الإسعافات الأولية</text>
                </g>
            `
        }
    };
    
    // Initialize the game
    function init() {
        // Set default color
        setActiveColor(colorElements[0]);
        
        // Load default image
        loadImage(currentImage);
        
        // Set up event listeners
        setupEventListeners();
    }
    
    // Load SVG image for coloring
    function loadImage(imageName) {
        const image = svgImages[imageName];
        if (image) {
            coloringCanvas.setAttribute('viewBox', image.viewBox);
            coloringCanvas.innerHTML = image.content;
            
            // Add event listeners to colorable elements
            const colorableElements = coloringCanvas.querySelectorAll('.colorable');
            colorableElements.forEach(element => {
                element.addEventListener('click', function() {
                    this.setAttribute('fill', currentColor);
                });
            });
        }
    }
    
    // Set active color
    function setActiveColor(element) {
        // Remove active class from all colors
        colorElements.forEach(el => el.classList.remove('active'));
        
        // Add active class to selected color
        element.classList.add('active');
        
        // Set current color
        currentColor = element.getAttribute('data-color');
    }
    
    // Clear the coloring canvas
    function clearCanvas() {
        const colorableElements = coloringCanvas.querySelectorAll('.colorable');
        colorableElements.forEach(element => {
            element.setAttribute('fill', 'white');
        });
    }
    
    // Save the colored image
    function saveImage() {
        // Create a data URL from the SVG
        const svgData = new XMLSerializer().serializeToString(coloringCanvas);
        const svgBlob = new Blob([svgData], {type: 'image/svg+xml;charset=utf-8'});
        const url = URL.createObjectURL(svgBlob);
        
        // Create a link and trigger download
        const link = document.createElement('a');
        link.href = url;
        link.download = `safety-coloring-${currentImage}.svg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
    // Set up event listeners
    function setupEventListeners() {
        // Color selection
        colorElements.forEach(element => {
            element.addEventListener('click', function() {
                setActiveColor(this);
            });
        });
        
        // Image selection
        imageSelect.addEventListener('change', function() {
            currentImage = this.value;
            loadImage(currentImage);
        });
        
        // Clear button
        clearBtn.addEventListener('click', clearCanvas);
        
        // Save button
        saveBtn.addEventListener('click', saveImage);
        
        // Language switcher
        arBtn.addEventListener('click', function() {
            document.body.classList.remove('english');
            arBtn.classList.add('active');
            enBtn.classList.remove('active');
        });
        
        enBtn.addEventListener('click', function() {
            document.body.classList.add('english');
            enBtn.classList.add('active');
            arBtn.classList.remove('active');
        });
    }
    
    // Initialize the game
    init();
});