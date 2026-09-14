export const PRODUCTS_PER_PAGE = 8;

export function filterCatalog(products, filters) {
    return products.filter((product) => {
        const matchesCategory = filters.category === 'all' || product.category === filters.category;
        const matchesBrand = filters.brand === 'all' || product.brandLogo === filters.brand;
        const matchesPrice = product.price <= filters.maxPrice;
        const searchableText = `${product.brand} ${product.title} ${product.category}`.toLowerCase();
        const matchesSearch = !filters.search || searchableText.includes(filters.search);

        return matchesCategory && matchesBrand && matchesPrice && matchesSearch;
    });
}

export function sortCatalog(products, sortBy) {
    const sorted = [...products];

    switch (sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'popular':
            return sorted.sort((a, b) => b.reviews - a.reviews);
        case 'new':
            return sorted.sort((a, b) => b.id - a.id);
        default:
            return sorted;
    }
}
