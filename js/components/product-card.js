export function createStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - Number(hasHalfStar);

    return [
        '<i class="fas fa-star"></i>'.repeat(fullStars),
        hasHalfStar ? '<i class="fas fa-star-half-alt"></i>' : '',
        '<i class="far fa-star"></i>'.repeat(emptyStars)
    ].join('');
}

export function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.id = product.id;

    const colorDots = product.colors.length > 1 ? product.colors.map((color, index) => `
        <button class="color-dot ${index === 0 ? 'active' : ''}"
                type="button"
                data-color-index="${index}"
                style="background-color: ${color.code}"
                title="${color.name}"
                aria-label="Ver ${product.title} en color ${color.name}"
                aria-pressed="${index === 0}"></button>
    `).join('') : '';

    card.innerHTML = `
        ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
        <div class="product-image-container">
            <img src="${product.images[0]}" alt="${product.brand} ${product.title}" class="product-image"
                 loading="lazy" decoding="async" width="900" height="900">
        </div>
        <div class="product-info">
            <div class="product-brand">${product.brand}</div>
            <h3 class="product-title">${product.title}</h3>
            <div class="product-rating" aria-label="${product.rating} de 5 estrellas">
                <div class="stars" aria-hidden="true">${createStarRating(product.rating)}</div>
                <span class="review-count">(${product.reviews})</span>
            </div>
            <div class="product-price">
                <span class="current-price">$${product.price.toFixed(2)}</span>
                ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
            </div>
            ${colorDots ? `<div class="product-colors" aria-label="Colores disponibles">${colorDots}</div>` : ''}
            <div class="product-actions">
                <button class="add-to-cart-btn quick-add" data-id="${product.id}">
                    <i class="fas fa-shopping-bag" aria-hidden="true"></i>Añadir
                </button>
                <button class="quick-view-btn" data-id="${product.id}">
                    <i class="fas fa-eye" aria-hidden="true"></i>Ver
                </button>
            </div>
        </div>
    `;

    return card;
}
