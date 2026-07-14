function handleCategoryChange() {
    const category = document.getElementById('category').value;
    const filterContainer = document.getElementById('boarding-filters');

    if (category === 'boarding-school') {
        filterContainer.style.display = 'block';
    } else {
        filterContainer.style.display = 'none';
    }
}
