document.addEventListener('DOMContentLoaded', () => {

    // --- PRODUCT DATA (with Indian context and real images) ---
    const products = [
        {
            id: 1,
            title: 'boAt Airdopes 141',
            category: 'electronics',
            price: '₹1,299',
            img: 'https://m.media-amazon.com/images/I/51HBom8j7gL._SL1500_.jpg',
            desc: 'Enjoy immersive sound with these TWS earbuds. Features ASAP charge, 42 hours of playtime, and ENx technology for clear calls.'
        },
        {
            id: 2,
            title: 'Peter England Men\'s Kurta',
            category: 'fashion',
            price: '₹899',
            img: 'https://m.media-amazon.com/images/I/61-4p3p-ILS._SX679_.jpg',
            desc: 'A stylish and comfortable cotton blend kurta, perfect for festive occasions or casual wear. Elegant design with a modern fit.'
        },
        {
            id: 3,
            title: 'Handcrafted Terracotta Vase',
            category: 'home',
            price: '₹649',
            img: 'https://m.media-amazon.com/images/I/81i942xkDPL._SL1500_.jpg',
            desc: 'Add a touch of rustic charm to your home with this beautiful, handcrafted terracotta vase. Ideal for flowers or as a standalone decor piece.'
        },
        {
            id: 4,
            title: 'Noise ColorFit Pulse Smartwatch',
            category: 'electronics',
            price: '₹1,999',
            img: 'https://m.media-amazon.com/images/I/61akt30bJsL._SL1500_.jpg',
            desc: 'Track your fitness goals with this feature-packed smartwatch. Includes heart rate monitoring, SpO2, and a large 1.4" full touch display.'
        },
        {
            id: 5,
            title: 'W for Woman Anarkali Suit',
            category: 'fashion',
            price: '₹2,499',
            img: 'https://m.media-amazon.com/images/I/71i-33a-rEL._SY879_.jpg',
            desc: 'Elegant and graceful Anarkali suit set from W for Woman. Perfect for weddings and celebrations, featuring intricate embroidery.'
        },
        {
            id: 6,
            title: 'Jaipuri Razai (Quilt)',
            category: 'home',
            price: '₹1,599',
            img: 'https://m.media-amazon.com/images/I/918Y+sJa2GL._SL1500_.jpg',
            desc: 'Experience ultimate comfort with this traditional hand-block printed Jaipuri razai. Lightweight, soft, and incredibly warm.'
        },
        {
            id: 7,
            title: 'JBL Flip 5 Bluetooth Speaker',
            category: 'electronics',
            price: '₹6,999',
            img: 'https://m.media-amazon.com/images/I/71n3-pI-35L._SL1500_.jpg',
            desc: 'Powerful sound on the go. This waterproof portable Bluetooth speaker offers up to 12 hours of playtime and comes in vibrant colors.'
        },
        {
            id: 8,
            title: 'Fabindia Silk Scarf',
            category: 'fashion',
            price: '₹1,190',
            img: 'https://m.media-amazon.com/images/I/71o-tH1S66L._SY879_.jpg',
            desc: 'A luxurious and versatile silk scarf featuring traditional Indian prints. A perfect accessory to elevate any outfit.'
        }
    ];

    // --- DOM ELEMENTS ---
    const productGrid = document.getElementById('product-grid');
    const filterButtons = document.querySelectorAll('#filter-buttons .btn-filter');
    const modal = document.getElementById('product-modal');
    const modalContent = document.getElementById('modal-content');

    // --- FUNCTIONS ---

    // Display products on the page
    const displayProducts = (productsToDisplay) => {
        productGrid.innerHTML = ''; // Clear previous items
        productsToDisplay.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer group';
            productCard.dataset.id = product.id;

            productCard.innerHTML = `
                <div class="h-56 overflow-hidden">
                    <img src="${product.img}" alt="${product.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-semibold text-gray-800 truncate">${product.title}</h3>
                    <p class="text-indigo-600 font-bold mt-2 text-xl">${product.price}</p>
                </div>
            `;
            productGrid.appendChild(productCard);

            // Add click listener to open modal
            productCard.addEventListener('click', () => showModal(product));
        });
    };

    // Show product details in a modal
    const showModal = (product) => {
        modalContent.innerHTML = `
            <button id="close-modal-btn" class="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl z-10">&times;</button>
            <div class="flex flex-col md:flex-row">
                <div class="md:w-1/2">
                    <img src="${product.img}" alt="${product.title}" class="w-full h-full object-cover rounded-l-xl">
                </div>
                <div class="p-6 md:w-1/2 flex flex-col justify-center">
                    <span class="text-sm font-semibold text-indigo-500 uppercase">${product.category}</span>
                    <h2 class="text-2xl font-bold text-gray-900 mt-1">${product.title}</h2>
                    <p class="text-gray-600 mt-4 text-sm">${product.desc}</p>
                    <p class="text-3xl font-extrabold text-gray-900 mt-4">${product.price}</p>
                    <button class="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg mt-6 hover:bg-indigo-700 transition">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        modalContent.classList.add('modal-enter');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling

        // Add event listener for the close button inside the modal
        document.getElementById('close-modal-btn').addEventListener('click', hideModal);
    };

    // Hide the modal
    const hideModal = () => {
        modalContent.classList.remove('modal-enter');
        modalContent.classList.add('modal-leave');
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            modalContent.classList.remove('modal-leave');
        }, 300); // Match animation duration
        document.body.style.overflow = 'auto'; // Restore scrolling
    };

    // --- EVENT LISTENERS ---

    // Filter button clicks
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.filter;
            const filteredProducts = filter === 'all'
                ? products
                : products.filter(product => product.category === filter);
            displayProducts(filteredProducts);
        });
    });

    // Close modal when clicking on the background overlay
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            hideModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
            hideModal();
        }
    });


    // --- INITIALIZATION ---
    displayProducts(products);
});

