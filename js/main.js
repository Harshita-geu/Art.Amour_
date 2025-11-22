// Art.amour JS - Product, Cart, and UI Logic
// List of filenames inside the assets folder (keep in sync when adding/removing images)
const assetFiles = [
    'handmade wall hanging.JPG',
    'lord ganesha frame.JPG',
    'lotus mandala frame.PNG',
    'mandala art frame.JPG',
    'modern art.PNG',
    'morden art cupcake.JPG',
    'shri radha lippan art.JPG',
    'dupatta design.JPG',
    'resin art.JPG'
];

// Additional images stored in the `images/` folder (these will be appended to the gallery)
const imageFiles = [
    'be happy wall hanging.jpg',
    'borded mandala.jpg',
    'cow with orange background.jpg',
    'cow with red background.jpg',
    'modern art.jpg',
    'rose modern art.jpg',
    'shankh mandala.jpg',
    'shri jagannath.jpg',
    'shri radha lippan.jpg',
    'sinduriya ganpati painting.jpg'
];

// Helper: convert filename to Title Case (remove extension, capitalize words)
function filenameToTitle(fileName) {
    const name = fileName.replace(/\.[^/.]+$/, ''); // remove extension
    return name
        .split(/[_\-\s]+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

// Build artworks array from assetFiles first, then append imageFiles (keeps original ordering)
const artworks = assetFiles.map((fileName, index) => {
    const title = filenameToTitle(fileName);
    const lname = fileName.toLowerCase();
    // assign style based on filename keywords
    // - lippan: lippan artworks
    // - classic: wall hangings, lord ganesha, mandala frames, dupatta design
    // - resign: resin pieces (file contains 'resin' or 'resign')
    // - modern: modern or common misspelling 'morden'
    let style = 'handmade';
    if (lname.includes('lippan')) {
        style = 'lippan';
    } else if (lname.includes('wall hanging') || lname.includes('handmade wall') || lname.includes('handmade wall hanging') || (lname.includes('wall') && lname.includes('hanging'))) {
        style = 'classic';
    } else if (lname.includes('lord ganesha') || lname.includes('ganesha')) {
        style = 'classic';
    } else if (lname.includes('mandala')) {
        style = 'classic';
    } else if (lname.includes('dupatta')) {
        style = 'classic';
    } else if (lname.includes('resin') || lname.includes('resign')) {
        style = 'resign';
    } else if (lname.includes('modern') || lname.includes('morden')) {
        // account for common misspelling 'morden' so these items appear under Modern
        style = 'modern';
    }
    return {
        id: index + 1,
        title,
        desc: '',
        // ensure minimum price of 1000 INR; generate between 1000 and 5000, rounded to nearest 10
        price: Math.ceil((1000 + Math.random() * 4000) / 10) * 10,
        style,
        img: `assets/${fileName}`
    };
});

// Append images from the `images/` folder
imageFiles.forEach((fileName, i) => {
    const title = filenameToTitle(fileName);
    const lname = fileName.toLowerCase();
    let style = 'handmade';
    if (lname.includes('lippan')) {
        style = 'lippan';
    } else if (lname.includes('wall hanging') || lname.includes('handmade wall') || (lname.includes('wall') && lname.includes('hanging')) || lname.includes('be happy')) {
        style = 'classic';
    } else if (lname.includes('lord ganesha') || lname.includes('ganpati') || lname.includes('sinduriya')) {
        style = 'classic';
    } else if (lname.includes('mandala') || lname.includes('shankh')) {
        style = 'classic';
    } else if (lname.includes('resin') || lname.includes('resign')) {
        style = 'resign';
    } else if (lname.includes('modern') || lname.includes('morden') || lname.includes('rose modern')) {
        style = 'modern';
    }
    artworks.push({
        id: artworks.length + 1,
        title,
        desc: '',
        price: Math.ceil((1000 + Math.random() * 4000) / 10) * 10,
        style,
        img: `images/${fileName}`
    });
});

// Ensure the 1st card has price ₹1500 (if it exists)
if (artworks.length >= 1) {
    artworks[0].price = 1500;
}
// End explicit 1st-card price override

// Ensure the 4th card has price ₹3000 (if it exists)
if (artworks.length >= 4) {
    artworks[3].price = 3000;
}
// (no custom title set for the 4th card)
// Set a custom title for the 5th card
if (artworks.length >= 5) {
    artworks[4].title = 'Flower Modern Art';
}
// Ensure the 2nd card has price ₹2000 (if it exists)
if (artworks.length >= 2) {
    artworks[1].price = 2500;
}
// Ensure the 3rd card has price ₹3500 (if it exists)
if (artworks.length >= 3) {
    artworks[2].price = 3500;
}
// Ensure the 5th card has price ₹4000 (if it exists)
if (artworks.length >= 5) {
    artworks[4].price = 4000;
}
// Ensure the 6th card has price ₹2000 (if it exists)
if (artworks.length >= 6) {
    artworks[5].price = 1500;
}
// Correct spelling 'Morden' -> 'Modern' for the 6th card title if present
if (artworks.length >= 6 && typeof artworks[5].title === 'string') {
    artworks[5].title = artworks[5].title.replace(/Morden/i, 'Modern');
}
// Append 'Frame' after 'Cupcake' for the 6th card title if present
if (artworks.length >= 6 && typeof artworks[5].title === 'string') {
    artworks[5].title = artworks[5].title.replace(/Cupcake(?! Frame)/i, 'Cupcake Frame');
}
// Ensure the 7th card has price ₹3000 (if it exists)
if (artworks.length >= 7) {
    artworks[6].price = 3000;
}
// Set a specific title for the 7th card
if (artworks.length >= 7 && typeof artworks[6].title === 'string') {
    artworks[6].title = 'Peacock Radha Lippan';
}
// Ensure the 8th card has price ₹4000 (if it exists)
if (artworks.length >= 8) {
    artworks[7].price = 4500;
}
// Ensure the 9th card has price ₹3500 (if it exists)
if (artworks.length >= 9) {
    artworks[8].price = 3500;
}

// Ensure the 10th card has price ₹1000 (if it exists)
if (artworks.length >= 10) {
    artworks[9].price = 1000;
}

// Ensure the 11th card has price ₹4000 (if it exists)
if (artworks.length >= 11) {
    artworks[10].price = 4000;
}

// Fix spelling 'Borded' -> 'Border' for the 11th card title if present
if (artworks.length >= 11 && typeof artworks[10].title === 'string') {
    artworks[10].title = artworks[10].title.replace(/Borded/i, 'Border');
}

// Ensure the 12th and 13th cards have price ₹1000 (if they exist)
if (artworks.length >= 12) {
    artworks[11].price = 1000;
}
if (artworks.length >= 13) {
    artworks[12].price = 1000;
}

// Ensure the 14th card has price ₹2000 (if it exists)
if (artworks.length >= 14) {
    artworks[13].price = 2000;
}

// Ensure the 15th card has price ₹3200 (if it exists)
if (artworks.length >= 15) {
    artworks[14].price = 3200;
}

// Ensure the 16th card has price ₹3500 (if it exists)
if (artworks.length >= 16) {
    artworks[15].price = 4000;
}

// Ensure the 17th card has price ₹800 (if it exists)
if (artworks.length >= 17) {
    artworks[16].price = 800;
}

// Ensure the 18th card has price ₹1200 (if it exists)
if (artworks.length >= 18) {
    artworks[17].price = 1200;
}

// Ensure the 19th card has price ₹3000 (if it exists)
if (artworks.length >= 19) {
    artworks[18].price = 3000;
}

let cart = [];
function renderArtworks(style = "all") {
    const grid = document.getElementById("art-grid");
    grid.innerHTML = "";
    // normalize style value for comparison
    const s = (typeof style === 'string') ? style.toLowerCase() : style;
    let filtered;
    if (s === "all") {
        filtered = artworks;
    } else if (s === 'modern') {
        // include artworks explicitly marked as 'modern' OR those with 'modern' in the title (handles misspelling 'morden')
        filtered = artworks.filter(a => {
            const title = (a.title || '').toString();
            return a.style === 'modern' || /modern/i.test(title) || /morden/i.test(title);
        });
    } else if (s === 'lippan' || s === 'lippan art' || s === 'lippanarts') {
        // include artworks explicitly marked as 'lippan' OR those with 'lippan' (or common misspelling 'lipan') in the title
        const lippanRe = /lippan|lipan/i;
        filtered = artworks.filter(a => {
            const title = (a.title || '').toString();
            return a.style === 'lippan' || lippanRe.test(title);
        });
    } else if (s === 'classic') {
        // include artworks explicitly marked as 'classic' OR those with keywords in the title
        // that indicate wall hangings, ganesha frames, mandala frames, dupatta art, resin/resign, cow art,
        // Shri Jagannath, or sinduri/sinduriya paintings
        const classicRe = /wall hanging|\bwall\b|ganesha|ganpati|mandala|dupatta|resin|resign|cow|shri jagannath|sinduri|sinduriya/i;
        filtered = artworks.filter(a => {
            const title = (a.title || '').toString();
            return a.style === 'classic' || classicRe.test(title);
        });
    } else {
        filtered = artworks.filter(a => a.style === style);
    }
    filtered.forEach(art => {
        const card = document.createElement("div");
        card.className = "art-card";
        // expose the artwork id for quick DOM updates
        card.dataset.artId = art.id;
        // (top-right options icon removed per request)
        // show inline hamburger options button for cards that have menus (2,3,4,5,6)
        const inlineOptions = (art.id === 2 || art.id === 3 || art.id === 4 || art.id === 5 || art.id === 6 || art.id === 8 || art.id === 14) ? ` <button class="options-inline" aria-label="Options for ${art.title}" onclick="showOptions(${art.id}, this)">&#9776;</button>` : '';
        // show a right-side three-line icon (hamburger) for the 11th, 15th, 16th, 17th and 19th cards
        const rightHamburger = (art.id === 11 || art.id === 15 || art.id === 16 || art.id === 17 || art.id === 19) ? ` <button class="options-icon" aria-label="Options for ${art.title}" onclick="showOptions(${art.id}, this)"><span class="hamburger-lines"><span></span><span></span><span></span></span></button>` : '';
        // If there's a right-side hamburger (only for card 11), render a title-row
        const titleRowHtml = rightHamburger ? `
                <div class="title-row">
                    <div class="art-title">${art.title}${inlineOptions}</div>
                    ${rightHamburger}
                </div>
            ` : `
                <div class="art-title">${art.title}${inlineOptions}</div>
            `;

        card.innerHTML = `
            <img src="${art.img}" alt="${art.title}" class="art-img">
            <div class="art-details">
                ${titleRowHtml}
                <div class="art-desc">${art.desc}</div>
                <div class="art-price">₹${art.price}</div>
                <div class="actions">
                    <button class="btn fullview-btn">Full View</button>
                    <button class="btn" onclick="addToCart(${art.id}, this)">Add to Cart</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
        // show per-card badge if item already in cart
        (function ensureBadge() {
            const qty = cart.reduce((sum, it) => it.id === art.id ? sum + it.qty : sum, 0);
            let badge = card.querySelector('.cart-badge');
            if (qty > 0) {
                if (!badge) {
                    badge = document.createElement('div');
                    badge.className = 'cart-badge';
                    card.appendChild(badge);
                }
                badge.textContent = `+${qty}`;
            } else if (badge) {
                badge.remove();
            }
        })();
        // Render extra-images thumbnails if present on the artwork
        if (art.extraImages && Array.isArray(art.extraImages) && art.extraImages.length > 0) {
            let extra = card.querySelector('.extra-images');
            if (!extra) {
                extra = document.createElement('div');
                extra.className = 'extra-images';
                const details = card.querySelector('.art-details');
                if (details) details.appendChild(extra);
                else card.appendChild(extra);
            } else {
                extra.innerHTML = '';
            }
            art.extraImages.forEach(src => {
                const im = document.createElement('img');
                im.src = src;
                im.className = 'extra-thumb';
                extra.appendChild(im);
            });
        }
        // wire Full View button to open modal and stop propagation
        const fvBtn = card.querySelector('.fullview-btn');
        if (fvBtn) {
            fvBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                // open dedicated full-view interface in a new tab
                window.open(`fullview.html?id=${art.id}`, '_blank');
            });
        }
        // open full image when card is clicked, but ignore clicks on buttons or the options icon
        card.addEventListener('click', (e) => {
            // if the click is on a button (Add to Cart, options) do nothing here
            if (e.target.closest('button') || e.target.closest('.options-menu')) return;
            showImageModal(art.img, art.title);
        });
    });
}

// Update the per-card badge for a given artwork id
function updateCardBadge(id) {
    const cards = document.querySelectorAll(`.art-card[data-art-id="${id}"]`);
    const qty = cart.reduce((sum, it) => it.id === id ? sum + it.qty : sum, 0);
    cards.forEach(card => {
        let badge = card.querySelector('.cart-badge');
        if (qty > 0) {
            if (!badge) {
                badge = document.createElement('div');
                badge.className = 'cart-badge';
                card.appendChild(badge);
            }
            badge.textContent = `+${qty}`;
        } else if (badge) {
            badge.remove();
        }
    });
}
// Show an inline options menu for a given artwork id, positioned near the clicked element
function showOptions(id, el) {
    // remove any existing menu
    const existing = document.querySelector('.options-menu');
    if (existing) existing.remove();

    const art = artworks.find(a => a.id === id);
    if (!art) return;
    // Show menus for card 2, card 3, card 4, card 5, card 6 and card 11
    // card 2: Wooden frame, Canvas painting, Glass frame
    // card 3: Glass frame
    // card 4: Glass frame
    // card 5: Canvas painting, Glass frame
    // card 6: Canvas painting, Glass frame
    // card 11: Glass frame (only)
    if (id !== 2 && id !== 3 && id !== 4 && id !== 5 && id !== 6 && id !== 8 && id !== 11 && id !== 14 && id !== 15 && id !== 16 && id !== 17 && id !== 19) return;

    const menu = document.createElement('div');
    menu.className = 'options-menu';
    menu.setAttribute('role', 'menu');

    if (id === 2) {
        menu.innerHTML = `
            <button class="options-item" data-action="woodFrame" role="menuitem">Wooden frame</button>
            <button class="options-item" data-action="canvas" role="menuitem">Canvas painting</button>
            <button class="options-item" data-action="glassFrame" role="menuitem">Glass frame</button>
        `;
    } else if (id === 3) {
        menu.innerHTML = `
            <button class="options-item" data-action="glassFrame" role="menuitem">Glass frame</button>
        `;
    } else if (id === 4) {
        menu.innerHTML = `
            <button class="options-item" data-action="glassFrame" role="menuitem">Glass frame</button>
        `;
    } else if (id === 5) {
        menu.innerHTML = `
            <button class="options-item" data-action="canvas" role="menuitem">Canvas painting</button>
            <button class="options-item" data-action="glassFrame" role="menuitem">Glass frame</button>
        `;
    } else if (id === 6) {
        menu.innerHTML = `
            <button class="options-item" data-action="canvas" role="menuitem">Canvas painting</button>
            <button class="options-item" data-action="glassFrame" role="menuitem">Glass frame</button>
        `;
    } else if (id === 14) {
        // For card 14, provide the standard Canvas + Glass options
        menu.innerHTML = `
            <button class="options-item" data-action="canvas" role="menuitem">Canvas painting</button>
            <button class="options-item" data-action="glassFrame" role="menuitem">Glass frame</button>
        `;
    } else if (id === 8) {
        // For card 8, provide a no-op first option and a customization action only
        menu.innerHTML = `
            <button class="options-item" data-action="noop" role="menuitem">Do not write anything</button>
            <button class="options-item" data-action="customize" role="menuitem">Write customization</button>
        `;
    } else if (id === 9) {
        // For card 9, provide an option to add 2-3 extra images
        menu.innerHTML = `
            <button class="options-item" data-action="addImages" role="menuitem">Add images (2-3)</button>
        `;
    } else if (id === 11) {
        // Glass frame only for card 11
        menu.innerHTML = `
            <button class="options-item" data-action="glassFrame" role="menuitem">Glass frame</button>
        `;
    } else if (id === 15) {
        // For card 15, provide Canvas + Glass options (Canvas first)
        menu.innerHTML = `
            <button class="options-item" data-action="canvas" role="menuitem">Canvas painting</button>
            <button class="options-item" data-action="glassFrame" role="menuitem">Glass frame</button>
        `;
    } else if (id === 16) {
        // For card 16, provide Glass frame only
        menu.innerHTML = `
            <button class="options-item" data-action="glassFrame" role="menuitem">Glass frame</button>
        `;
    } else if (id === 17) {
        // For card 17, provide Canvas painting only
        menu.innerHTML = `
            <button class="options-item" data-action="canvas" role="menuitem">Canvas painting</button>
        `;
    } else if (id === 19) {
        // For card 19, provide Canvas + Glass options (Canvas first)
        menu.innerHTML = `
            <button class="options-item" data-action="canvas" role="menuitem">Canvas painting</button>
            <button class="options-item" data-action="glassFrame" role="menuitem">Glass frame</button>
        `;
    }

    document.body.appendChild(menu);

    // position menu near the clicked element (prefer below-right)
    const rect = el.getBoundingClientRect();
    const padding = 8;
    const top = rect.bottom + padding + window.scrollY;
    const left = rect.right - menu.offsetWidth + window.scrollX;
    // set a temporary offscreen position, then compute correct left after appended
    menu.style.top = `${top}px`;
    // try to position aligned to the right edge of the icon
    menu.style.left = `${Math.max(8, rect.right - 180)}px`;

    // attach handlers for the buttons
    menu.querySelectorAll('.options-item').forEach((btn) => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            // special no-op for card 8 first option
            if (action === 'noop') { menu.remove(); return; }
            // Special cases for card 2: set price based on selected framing option
            if (id === 2 && action === 'glassFrame') {
                art.price = 3000;
                // update rendered card price if visible
                const priceEl = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl) priceEl.textContent = `₹${art.price}`;
                // do not modify cart quantities here — only update displayed card price
            } else if (id === 2 && (action === 'woodFrame' || action === 'canvas')) {
                // For Wooden frame or Canvas painting on card 2, keep the price at ₹2500
                art.price = 2500;
                const priceEl = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl) priceEl.textContent = `₹${art.price}`;
                // do not modify cart quantities here — only update displayed card price
            }

            // Special case for card 5: when 'Canvas painting' is selected, change price to ₹3000
            if (id === 5 && action === 'canvas') {
                art.price = 3000;
                const priceEl5 = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl5) priceEl5.textContent = `₹${art.price}`;
                // updated price shown on card only; cart unchanged until Add to Cart is confirmed
            } else if (id === 5 && action === 'glassFrame') {
                // If user selects Glass frame on card 5, change price to ₹4000
                art.price = 4000;
                const priceEl5 = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl5) priceEl5.textContent = `₹${art.price}`;
                // updated price shown on card only; cart unchanged until Add to Cart is confirmed
            }

            // Special case for card 6: Glass frame -> ₹2000, Canvas or Wooden frame -> ₹1500
            if (id === 6 && action === 'glassFrame') {
                art.price = 2000;
                const priceEl6 = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl6) priceEl6.textContent = `₹${art.price}`;
                // updated price shown on card only; cart unchanged until Add to Cart is confirmed
            } else if (id === 6 && (action === 'canvas' || action === 'woodFrame')) {
                art.price = 1500;
                const priceEl6 = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl6) priceEl6.textContent = `₹${art.price}`;
                // updated price shown on card only; cart unchanged until Add to Cart is confirmed
            }

            // Special case for card 14: Glass frame -> ₹2500, otherwise remain ₹2000
            if (id === 14 && action === 'glassFrame') {
                art.price = 2500;
                const priceEl14 = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl14) priceEl14.textContent = `₹${art.price}`;
                // updated price shown on card only; cart unchanged until Add to Cart is confirmed
            } else if (id === 14 && action !== 'glassFrame') {
                // any other selection for card 14 keeps price at ₹2000
                art.price = 2000;
                const priceEl14 = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl14) priceEl14.textContent = `₹${art.price}`;
                // updated price shown on card only; cart unchanged until Add to Cart is confirmed
            }

            // Special case for card 15: Glass frame -> ₹4000, otherwise remain ₹3200
            if (id === 15 && action === 'glassFrame') {
                art.price = 4000;
                const priceEl15 = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl15) priceEl15.textContent = `₹${art.price}`;
                // updated price shown on card only; cart unchanged until Add to Cart is confirmed
            } else if (id === 15 && action !== 'glassFrame') {
                // any other selection for card 15 keeps price at ₹3200
                art.price = 3200;
                const priceEl15 = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl15) priceEl15.textContent = `₹${art.price}`;
                // updated price shown on card only; cart unchanged until Add to Cart is confirmed
            }

            // Special case for card 19: Glass frame -> ₹3500, otherwise remain ₹3000
            if (id === 19 && action === 'glassFrame') {
                art.price = 3500;
                const priceEl19 = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl19) priceEl19.textContent = `₹${art.price}`;
                // updated price shown on card only; cart unchanged until Add to Cart is confirmed
            } else if (id === 19 && action !== 'glassFrame') {
                // any other selection for card 19 keeps price at ₹3000
                art.price = 3000;
                const priceEl19 = document.querySelector(`.art-card[data-art-id="${id}"] .art-price`);
                if (priceEl19) priceEl19.textContent = `₹${art.price}`;
                // updated price shown on card only; cart unchanged until Add to Cart is confirmed
            }

            

            // Handle custom 'noop' (close) was handled earlier. Add a customization box for card 8
            if (action === 'customize') {
                // create a small inline textarea inside the menu to collect user's custom text
                if (menu.querySelector('.options-custom')) return; // already open
                const customDiv = document.createElement('div');
                customDiv.className = 'options-custom';
                const existingText = art.customRequest || '';
                customDiv.innerHTML = `
                    <textarea class="options-textarea" placeholder="Write your customization request here...">${existingText}</textarea>
                    <div style="display:flex; gap:8px; justify-content:flex-end; margin-top:6px;">
                        <button class="options-save btn btn--primary">Save</button>
                        <button class="options-cancel btn btn--ghost">Cancel</button>
                    </div>
                `;
                menu.appendChild(customDiv);

                const ta = customDiv.querySelector('.options-textarea');
                const saveBtn = customDiv.querySelector('.options-save');
                const cancelBtn = customDiv.querySelector('.options-cancel');

                saveBtn.addEventListener('click', () => {
                    const v = ta.value.trim();
                    art.customRequest = v;
                    // update a small note on the card to indicate custom text saved
                    const card = document.querySelector(`.art-card[data-art-id="${id}"]`);
                    if (card) {
                        let note = card.querySelector('.card-custom-note');
                        if (!note) {
                            note = document.createElement('div');
                            note.className = 'card-custom-note';
                            const details = card.querySelector('.art-details');
                            if (details) details.insertBefore(note, details.firstChild.nextSibling);
                            else card.appendChild(note);
                        }
                        note.textContent = v ? `Custom: ${v.slice(0, 80)}${v.length > 80 ? '…' : ''}` : '';
                        if (!v) note.remove();
                    }
                    menu.remove();
                });
                cancelBtn.addEventListener('click', () => {
                    customDiv.remove();
                });
                return;
            }

            // Handle multi-image upload for card 9
            if (action === 'addImages') {
                if (menu.querySelector('.options-custom')) return; // already open
                const customDiv = document.createElement('div');
                customDiv.className = 'options-custom';
                customDiv.innerHTML = `
                    <div style="display:flex; flex-direction:column; gap:8px;">
                        <div style="font-size:0.95rem; color:#333;">Select 2 to 3 images (JPG/PNG)</div>
                        <input type="file" accept="image/*" multiple class="options-file" />
                        <div class="options-preview" style="display:flex; gap:6px; flex-wrap:wrap;"></div>
                        <div style="display:flex; gap:8px; justify-content:flex-end; margin-top:6px;">
                            <button class="options-save btn btn--primary">Save</button>
                            <button class="options-cancel btn btn--ghost">Cancel</button>
                        </div>
                    </div>
                `;
                menu.appendChild(customDiv);

                const input = customDiv.querySelector('.options-file');
                const preview = customDiv.querySelector('.options-preview');
                const saveBtn = customDiv.querySelector('.options-save');
                const cancelBtn = customDiv.querySelector('.options-cancel');

                function renderPreviews(files) {
                    preview.innerHTML = '';
                    Array.from(files).slice(0,3).forEach(file => {
                        const fr = new FileReader();
                        const ph = document.createElement('div');
                        ph.className = 'options-thumb-wrap';
                        ph.innerHTML = `<div class="options-thumb-placeholder">Loading…</div>`;
                        preview.appendChild(ph);
                        fr.onload = () => {
                            ph.innerHTML = `<img src="${fr.result}" class="options-thumb" />`;
                        };
                        fr.readAsDataURL(file);
                    });
                }

                input.addEventListener('change', (e) => {
                    const files = e.target.files || [];
                    renderPreviews(files);
                });

                saveBtn.addEventListener('click', () => {
                    const files = input.files || [];
                    if (files.length < 2 || files.length > 3) {
                        alert('Please select between 2 and 3 images.');
                        return;
                    }
                    // read files as data URLs
                    const readers = Array.from(files).slice(0,3).map(f => new Promise((resolve, reject) => {
                        const r = new FileReader();
                        r.onload = () => resolve(r.result);
                        r.onerror = reject;
                        r.readAsDataURL(f);
                    }));
                    Promise.all(readers).then(dataUrls => {
                        art.extraImages = dataUrls;
                        // update card DOM with thumbnails
                        const card = document.querySelector(`.art-card[data-art-id="${id}"]`);
                        if (card) {
                            let extra = card.querySelector('.extra-images');
                            if (!extra) {
                                extra = document.createElement('div');
                                extra.className = 'extra-images';
                                const details = card.querySelector('.art-details');
                                if (details) details.appendChild(extra);
                                else card.appendChild(extra);
                            } else {
                                extra.innerHTML = '';
                            }
                            art.extraImages.forEach(src => {
                                const im = document.createElement('img');
                                im.src = src;
                                im.className = 'extra-thumb';
                                extra.appendChild(im);
                            });
                        }
                        menu.remove();
                    }).catch(() => {
                        alert('Failed to read one or more images. Please try again.');
                    });
                });

                cancelBtn.addEventListener('click', () => {
                    customDiv.remove();
                });

                return;
            }

            // Store the selected variant on the artwork for future Add-to-Cart clicks
            const variantMap = {
                woodFrame: 'Wooden frame',
                canvas: 'Canvas painting',
                glassFrame: 'Glass frame'
            };
            art.selectedVariant = variantMap[action] || action;
            // close the menu; do not add to cart automatically
            menu.remove();
        });
    });

    // close menu when clicking outside or pressing Escape
    function onDocClick(e) {
        if (!menu.contains(e.target) && e.target !== el) {
            menu.remove();
            document.removeEventListener('click', onDocClick);
            document.removeEventListener('keydown', onKeyDown);
        }
    }
    function onKeyDown(e) {
        if (e.key === 'Escape') {
            menu.remove();
            document.removeEventListener('click', onDocClick);
            document.removeEventListener('keydown', onKeyDown);
        }
    }
    // small delay so the initial click doesn't immediately close the menu
    setTimeout(() => {
        document.addEventListener('click', onDocClick);
        document.addEventListener('keydown', onKeyDown);
    }, 0);
}
// zoomImage removed — zoom interactions disabled across gallery
// Show a full-image modal when a card is clicked
function showImageModal(imgSrc, title = '') {
    // remove existing modal if any
    const existing = document.querySelector('.image-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="image-modal-bg" aria-hidden="true"></div>
        <img src="${imgSrc}" alt="" class="full-image">
        <button class="close-full" aria-label="Close">Close</button>
    `;

    document.body.appendChild(modal);

    // handlers: close on overlay click, close button, or Escape
    const bg = modal.querySelector('.image-modal-bg');
    const closeBtn = modal.querySelector('.close-full');
    // (no View details button in modal — removed per user request)
    function removeModal() {
        modal.remove();
        document.removeEventListener('keydown', onKey);
    }
    bg.addEventListener('click', removeModal);
    closeBtn.addEventListener('click', removeModal);
    function onKey(e) {
        if (e.key === 'Escape') removeModal();
    }
    document.addEventListener('keydown', onKey);
}
function addToCart(id, el) {
    // Add immediately. If the user previously selected a variant via the hamburger,
    // use that variant when adding; otherwise add the base artwork.
    const art = artworks.find(a => a.id === id);
    if (!art) return;
    const variant = art.selectedVariant;
    if (variant) {
        const existing = cart.find(item => item.id === id && item.variant === variant);
        if (!existing) {
            cart.push({...art, qty: 1, variant});
        } else {
            cart = cart.map(item => (item.id === id && item.variant === variant) ? {...item, qty: item.qty + 1} : item);
        }
        // update badge on card
        updateCardBadge(id);
    } else {
        const existing = cart.find(item => item.id === id && !item.variant);
        if (!existing) {
            cart.push({...art, qty: 1});
        } else {
            cart = cart.map(item => (item.id === id && !item.variant) ? {...item, qty: item.qty + 1} : item);
        }
        // update badge on card
        updateCardBadge(id);
    }
    updateCartCount();
    renderCart();
}

function addToCartWithVariant(id, action) {
    const art = artworks.find(a => a.id === id);
    if (!art) return;
    const variantMap = {
        woodFrame: 'Wooden frame',
        canvas: 'Canvas painting',
        glassFrame: 'Glass frame'
    };
    const variant = variantMap[action] || action;
    // create cart item with variant; if same id+variant exists, increment qty
    const existing = cart.find(item => item.id === id && item.variant === variant);
    if (!existing) {
        cart.push({...art, qty: 1, variant});
    } else {
        cart = cart.map(item => (item.id === id && item.variant === variant) ? {...item, qty: item.qty + 1} : item);
    }
    updateCartCount();
    renderCart();
    // update card badge
    updateCardBadge(id);
}
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartCount();
    renderCart();
    // remove badge if any
    updateCardBadge(id);
}
function updateCartCount() {
    document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}
function renderCart() {
    const cartItems = document.getElementById("cart-items");
    if (!cartItems) return;
    cartItems.innerHTML = cart.length === 0 ? "<p>Your cart is empty.</p>" : "";
    cart.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <img src="${item.img}" class="cart-item-img" alt="${item.title}">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                ${item.variant ? `<div class="cart-item-variant">${item.variant}</div>` : ''}
                <div class="cart-item-price">₹${item.price} x ${item.qty}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(div);
    });
}
// Render checkout panel contents
function renderCheckout() {
    const itemsEl = document.getElementById('checkout-items');
    const summaryEl = document.getElementById('checkout-summary');
    if (!itemsEl || !summaryEl) return;
    itemsEl.innerHTML = '';
    if (cart.length === 0) {
        itemsEl.innerHTML = '<p>Your cart is empty.</p>';
        summaryEl.innerHTML = '';
        return;
    }
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'checkout-item';
        div.innerHTML = `
            <img src="${item.img}" alt="${item.title}">
            <div class="checkout-item-details">
                <div class="checkout-item-title">${item.title}</div>
                ${item.variant ? `<div class="checkout-item-variant">${item.variant}</div>` : ''}
                <div class="checkout-item-qty">₹${item.price} x ${item.qty}</div>
            </div>
            <div class="checkout-item-total">₹${item.price * item.qty}</div>
        `;
        itemsEl.appendChild(div);
    });
    const subtotal = cart.reduce((sum, it) => sum + (it.price * it.qty), 0);
    const shipping = 0;
    const total = subtotal + shipping;
    summaryEl.innerHTML = `
        <div>Subtotal: ₹${subtotal}</div>
        <div>Shipping: ₹${shipping}</div>
        <div style="font-size:1.2rem; margin-top:6px;">Total: ₹${total}</div>
    `;
}

function openCheckout() {
    const modal = document.getElementById('checkout-modal');
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'false');
    renderCheckout();
    // focus close button for accessibility
    const closeBtn = modal.querySelector('.checkout-close');
    if (closeBtn) closeBtn.focus();
}

function closeCheckout() {
    const modal = document.getElementById('checkout-modal');
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
}

// Handle confirm payment action (simulated)
function handleConfirmPayment() {
    if (cart.length === 0) {
        alert('Your cart is empty.');
        return;
    }
    // Open the delivery modal to collect delivery details (client-side only)
    openDeliveryModal();
}

// Delivery modal helpers
function openDeliveryModal() {
    const modal = document.getElementById('delivery-modal');
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'false');
    const overlay = modal.querySelector('.delivery-overlay');
    const closeBtn = modal.querySelector('.delivery-close');
    const submitBtn = modal.querySelector('#df-submit');
    const cancelBtn = modal.querySelector('#df-cancel');

    function onKey(e) {
        if (e.key === 'Escape') closeDeliveryModal();
    }

    // attach handlers
    if (overlay) overlay.addEventListener('click', closeDeliveryModal);
    if (closeBtn) closeBtn.addEventListener('click', closeDeliveryModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeDeliveryModal);
    // single button: df-submit will Save & Proceed (persist then complete)
    if (submitBtn) submitBtn.addEventListener('click', onDeliverySubmit);
    document.addEventListener('keydown', onKey);

    // focus first field
    const first = modal.querySelector('#df-name');
    if (first) first.focus();

    // store references so close can cleanup
    modal._handlers = { onKey };
    // If user previously saved delivery details, prefill the form
    try {
        const raw = localStorage.getItem('deliveryDetails');
        if (raw) {
            const saved = JSON.parse(raw);
            if (saved && typeof saved === 'object') {
                const n = modal.querySelector('#df-name'); if (n && saved.name) n.value = saved.name;
                const p = modal.querySelector('#df-place'); if (p && saved.place) p.value = saved.place;
                const a = modal.querySelector('#df-address'); if (a && saved.address) a.value = saved.address;
                const ph = modal.querySelector('#df-phone'); if (ph && saved.phone) ph.value = saved.phone;
            }
        }
    } catch (e) {
        // ignore JSON errors
    }
}

function closeDeliveryModal() {
    const modal = document.getElementById('delivery-modal');
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    const overlay = modal.querySelector('.delivery-overlay');
    const closeBtn = modal.querySelector('.delivery-close');
    const submitBtn = modal.querySelector('#df-submit');
    const cancelBtn = modal.querySelector('#df-cancel');
    if (overlay) overlay.removeEventListener('click', closeDeliveryModal);
    if (closeBtn) closeBtn.removeEventListener('click', closeDeliveryModal);
    if (cancelBtn) cancelBtn.removeEventListener('click', closeDeliveryModal);
    if (submitBtn) submitBtn.removeEventListener('click', onDeliverySubmit);
    // remove payment-related handlers if they were attached
    const confirmBtn = modal.querySelector('#confirm-payment-btn');
    const paymentCancel = modal.querySelector('#payment-cancel-btn');
    const radios = modal.querySelectorAll('input[name="payment-method"]');
    if (confirmBtn && modal._paymentHandlers && modal._paymentHandlers.onConfirm) confirmBtn.removeEventListener('click', modal._paymentHandlers.onConfirm);
    if (paymentCancel && modal._paymentHandlers && modal._paymentHandlers.onPaymentCancel) paymentCancel.removeEventListener('click', modal._paymentHandlers.onPaymentCancel);
    if (radios && modal._paymentHandlers && modal._paymentHandlers.onMethodChange) radios.forEach(r => r.removeEventListener('change', modal._paymentHandlers.onMethodChange));
    if (modal._handlers && modal._handlers.onKey) document.removeEventListener('keydown', modal._handlers.onKey);
    delete modal._handlers;
    delete modal._paymentHandlers;
}

function onDeliverySubmit() {
    const modal = document.getElementById('delivery-modal');
    if (!modal) return;
    const nameEl = modal.querySelector('#df-name');
    const placeEl = modal.querySelector('#df-place');
    const addrEl = modal.querySelector('#df-address');
    const phoneEl = modal.querySelector('#df-phone');
    const body = modal.querySelector('.delivery-body');

    // clear previous error area
    let err = modal.querySelector('.delivery-error');
    if (err) err.remove();

    const name = nameEl ? nameEl.value.trim() : '';
    const place = placeEl ? placeEl.value.trim() : '';
    const address = addrEl ? addrEl.value.trim() : '';
    const phone = phoneEl ? phoneEl.value.replace(/\D/g, '') : '';

    // simple validation
    if (!name) { showDeliveryError('Please enter your name.', nameEl); return; }
    if (!place) { showDeliveryError('Please enter your place / city.', placeEl); return; }
    if (!address) { showDeliveryError('Please enter the delivery address.', addrEl); return; }
    if (!phone || phone.length < 7 || phone.length > 15) { showDeliveryError('Please enter a valid phone number.', phoneEl); return; }

    // Persist delivery details locally so the user doesn't need to re-enter them
    try {
        const toSave = { name, place, address, phone };
        localStorage.setItem('deliveryDetails', JSON.stringify(toSave));
    } catch (e) {
        // ignore storage errors (e.g., private mode)
    }

    // Instead of completing the order immediately, show the payment UI inside the same modal
    // hide the details form
    const form = modal.querySelector('#delivery-fullform');
    if (form) form.style.display = 'none';

    // build payment UI
    const subtotal = cart.reduce((sum, it) => sum + (it.price * it.qty), 0);
    const shipping = 0;
    const total = subtotal + shipping;

    const paymentHtml = `
        <div class="payment-container">
            <h4>Payment</h4>
            <div class="payment-methods">
                <label><input type="radio" name="payment-method" value="card" checked /> Card</label>
                <label><input type="radio" name="payment-method" value="upi" /> UPI</label>
            </div>
            <div class="payment-panels">
                <div id="pay-card-panel" class="pay-panel">
                    <label>Card number<input id="pay-card-number" type="text" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456" /></label>
                    <label>Expiry (MM/YY)<input id="pay-card-expiry" type="text" inputmode="numeric" placeholder="MM/YY" maxlength="5" /></label>
                    <label>CVV<input id="pay-card-cvv" type="password" inputmode="numeric" maxlength="4" placeholder="123" /></label>
                    <label>Name on card<input id="pay-card-name" type="text" autocomplete="cc-name" placeholder="Full name" /></label>
                </div>
                <div id="pay-upi-panel" class="pay-panel" style="display:none;">
                    <label>UPI ID<input id="pay-upi-id" type="text" autocomplete="off" placeholder="name@bank or phone@upi" /></label>
                </div>
            </div>
            <div class="order-summary compact">
                <div>Subtotal: ₹${subtotal}</div>
                <div>Shipping: ₹${shipping}</div>
                <div style="font-weight:700; margin-top:6px;">Total: ₹${total}</div>
            </div>
            <div class="payment-actions">
                <button id="confirm-payment-btn" class="btn btn--primary" disabled>Confirm Payment</button>
                <button id="payment-cancel-btn" class="btn btn--ghost">Back</button>
            </div>
        </div>
    `;
    let paymentContainer = modal.querySelector('.payment-container');
    if (!paymentContainer) {
        paymentContainer = document.createElement('div');
        paymentContainer.className = 'payment-wrapper';
        paymentContainer.innerHTML = paymentHtml;
        if (form && form.parentNode) form.parentNode.insertBefore(paymentContainer, form.nextSibling);
        else body.innerHTML = paymentHtml;
    } else {
        paymentContainer.innerHTML = paymentHtml;
    }

    // handlers for payment UI
    const onMethodChange = (e) => {
        const v = e.target.value;
        const card = modal.querySelector('#pay-card-panel');
        const upi = modal.querySelector('#pay-upi-panel');
        if (card) card.style.display = v === 'card' ? '' : 'none';
        if (upi) upi.style.display = v === 'upi' ? '' : 'none';
        // run validation whenever method changes
        validatePaymentInputs();
    };

    const confirmBtn = modal.querySelector('#confirm-payment-btn');
    const paymentCancel = modal.querySelector('#payment-cancel-btn');
    const radios = modal.querySelectorAll('input[name="payment-method"]');

    const onConfirm = () => {
        // validate depending on method
        const method = modal.querySelector('input[name="payment-method"]:checked').value;
        if (method === 'card') {
            const num = modal.querySelector('#pay-card-number').value.replace(/\s+/g, '');
            const exp = modal.querySelector('#pay-card-expiry').value.trim();
            const cvv = modal.querySelector('#pay-card-cvv').value.trim();
            if (!/^[0-9]{13,19}$/.test(num)) { alert('Please enter a valid card number.'); return; }
            if (!/^(0[1-9]|1[0-2])\/(\d{2})$/.test(exp)) { alert('Please enter expiry as MM/YY.'); return; }
            if (!/^[0-9]{3,4}$/.test(cvv)) { alert('Please enter a valid CVV.'); return; }
        } else if (method === 'upi') {
            const upi = modal.querySelector('#pay-upi-id').value.trim();
            if (!upi || !/[@]/.test(upi)) { alert('Please enter a valid UPI ID.'); return; }
        }

        // show a processing state while "verifying" with the bank
        const paymentWrapper = modal.querySelector('.payment-wrapper') || modal;
        let proc = modal.querySelector('.payment-processing');
        if (!proc) {
            proc = document.createElement('div');
            proc.className = 'payment-processing';
            proc.innerHTML = `<div class="spinner" aria-hidden="true"></div><div class="payment-processing-text">Confirming with bank...</div>`;
            paymentWrapper.appendChild(proc);
        }

        // disable inputs while verifying
        if (confirmBtn) confirmBtn.disabled = true;
        if (paymentCancel) paymentCancel.disabled = true;
        if (cardInput) cardInput.disabled = true;
        if (expInput) expInput.disabled = true;
        if (cvvInput) cvvInput.disabled = true;
        if (upiInput) upiInput.disabled = true;
        radios.forEach(r => r.disabled = true);

        // simulate bank verification delay
        setTimeout(() => {
            // after "bank" confirms, complete the order
            const prevIds = cart.map(it => it.id);
            cart = [];
            updateCartCount();
            renderCart();
            prevIds.forEach(id => updateCardBadge(id));

            const safeName = escapeHtml(name);
            const safePhone = escapeHtml(phone);
            // show success
            if (body) body.innerHTML = `<div class="confirm-saved">Payment received. Thank you, <strong>${safeName}</strong>!<br/>We will contact you at <strong>+${safePhone}</strong> shortly.</div>`;
            const summaryEl = document.getElementById('checkout-summary');
            if (summaryEl) summaryEl.innerHTML = `<div class="checkout-success">Confirming your order!</div>`;

            // clean up processing UI
            if (proc && proc.parentNode) proc.parentNode.removeChild(proc);

            setTimeout(() => { closeDeliveryModal(); closeCheckout(); }, 1200);
        }, 1600);
    };

    const onPaymentCancel = () => {
        // remove payment UI and show details form again
        if (form) form.style.display = '';
        const wrapper = modal.querySelector('.payment-wrapper');
        if (wrapper) wrapper.remove();
    };

    // helper: format card number into groups of 4
    const cardInput = modal.querySelector('#pay-card-number');
    const expInput = modal.querySelector('#pay-card-expiry');
    const cvvInput = modal.querySelector('#pay-card-cvv');
    const upiInput = modal.querySelector('#pay-upi-id');

    const formatCard = (e) => {
        const v = e.target.value.replace(/\D/g, '').slice(0,19);
        const parts = v.match(/.{1,4}/g) || [];
        e.target.value = parts.join(' ');
        validatePaymentInputs();
    };
    const formatExpiry = (e) => {
        let v = e.target.value.replace(/[^0-9]/g, '').slice(0,4);
        if (v.length >= 3) v = v.slice(0,2) + '/' + v.slice(2);
        e.target.value = v;
        validatePaymentInputs();
    };
    const validatePaymentInputs = () => {
        const method = modal.querySelector('input[name="payment-method"]:checked').value;
        let ok = false;
        if (method === 'card') {
            const num = (cardInput && cardInput.value.replace(/\s+/g, '')) || '';
            const exp = (expInput && expInput.value.trim()) || '';
            const cvv = (cvvInput && cvvInput.value.trim()) || '';
            ok = /^[0-9]{13,19}$/.test(num) && /^(0[1-9]|1[0-2])\/(\d{2})$/.test(exp) && /^[0-9]{3,4}$/.test(cvv);
        } else if (method === 'upi') {
            const upi = upiInput ? upiInput.value.trim() : '';
            ok = !!upi && /[@]/.test(upi);
        }
        if (confirmBtn) confirmBtn.disabled = !ok;
    };

    radios.forEach(r => r.addEventListener('change', onMethodChange));
    if (cardInput) cardInput.addEventListener('input', formatCard);
    if (expInput) expInput.addEventListener('input', formatExpiry);
    if (cvvInput) cvvInput.addEventListener('input', validatePaymentInputs);
    if (upiInput) upiInput.addEventListener('input', validatePaymentInputs);
    if (confirmBtn) confirmBtn.addEventListener('click', onConfirm);
    if (paymentCancel) paymentCancel.addEventListener('click', onPaymentCancel);

    // store handlers so close can clean them up
    modal._paymentHandlers = { onConfirm, onPaymentCancel, onMethodChange, formatCard, formatExpiry, validatePaymentInputs };

    function showDeliveryError(message, focusEl) {
        let errDiv = modal.querySelector('.delivery-error');
        if (!errDiv) {
            errDiv = document.createElement('div');
            errDiv.className = 'delivery-error';
            errDiv.style.color = '#9b1c1c';
            errDiv.style.margin = '8px 0';
        }
        errDiv.textContent = message;
        if (body) body.insertBefore(errDiv, body.firstChild);
        if (focusEl) focusEl.focus();
    }
}


// simple HTML escaper
function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str.replace(/[&"'<>]/g, function (s) {
        return ({'&':'&amp;','"':'&quot;','\'':'&#39;','<':'&lt;','>':'&gt;'})[s];
    });
}
document.addEventListener("DOMContentLoaded", () => {
    renderArtworks();
    updateCartCount();
    renderCart();
    // Hero video: if the video fails to load or cannot play, hide it and show the fallback image
    (function handleHeroVideo() {
        const video = document.getElementById('hero-video');
        const fallback = document.getElementById('hero-fallback');
        if (!video) return;
        // Initially hide video until it is confirmed playable
        video.style.display = 'none';
        if (fallback) fallback.style.display = 'block';

        // If the video can play, show it and hide the fallback
        video.addEventListener('loadeddata', () => {
            try {
                // try to play (some browsers block autoplay without mute; we set muted)
                video.play().then(() => {
                    video.style.display = 'block';
                    if (fallback) fallback.style.display = 'none';
                }).catch(() => {
                    video.style.display = 'none';
                    if (fallback) fallback.style.display = 'block';
                });
            } catch (e) {
                video.style.display = 'none';
                if (fallback) fallback.style.display = 'block';
            }
        });

        // On error, show fallback
        video.addEventListener('error', () => {
            video.style.display = 'none';
            if (fallback) fallback.style.display = 'block';
        });
    })();
    // ...existing code...
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderArtworks(btn.dataset.style);
        });
    });
    const cartLink = document.getElementById("cart-link");
    if (cartLink) {
        cartLink.addEventListener("click", e => {
            e.preventDefault();
            openCheckout();
        });
    }
    const checkoutBtn = document.getElementById("checkout-btn");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            openCheckout();
        });
    }
    const contBtn = document.getElementById('continue-shopping');
    if (contBtn) {
        contBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const header = document.querySelector('header');
            const headerHeight = header ? header.offsetHeight : 0;
            const target = document.getElementById('gallery');
            if (!target) return;
            const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
            window.scrollTo({ top: targetTop, behavior: 'smooth' });
        });
    }
    // Wire checkout modal controls
    const checkoutModal = document.getElementById('checkout-modal');
    if (checkoutModal) {
        const closeBtn = checkoutModal.querySelector('.checkout-close');
        const overlay = checkoutModal.querySelector('.checkout-overlay');
        const proceed = document.getElementById('proceed-btn');
        const cancel = document.getElementById('checkout-cancel');
        if (closeBtn) closeBtn.addEventListener('click', closeCheckout);
        if (overlay) overlay.addEventListener('click', closeCheckout);
        if (proceed) proceed.addEventListener('click', handleConfirmPayment);
        if (cancel) cancel.addEventListener('click', closeCheckout);
        // Close with Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeCheckout();
        });
    }
    document.getElementById("contact-form").addEventListener("submit", e => {
        e.preventDefault();
        alert("Thank you for reaching out! We'll get back to you soon.");
        e.target.reset();
    });
    // Smooth-scroll Shop Now (accounts for fixed header height)
    const shopNowLink = document.querySelector('a[href="#gallery"]');
    if (shopNowLink) {
        shopNowLink.addEventListener('click', function(e) {
            // allow native behavior if user used modifier keys (open in new tab)
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            const header = document.querySelector('header');
            const headerHeight = header ? header.offsetHeight : 0;
            const target = document.getElementById('gallery');
            if (!target) return;
            const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12; // small gap
            window.scrollTo({ top: targetTop, behavior: 'smooth' });
        });
    }
});
