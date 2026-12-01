document.getElementById('check-stock-btn').onclick = function() {
    const productId = this.getAttribute('data-product-id');

    const formData = new FormData();
    formData.append('product_id', productId);

    fetch('/check_stock', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        document.getElementById('stock-result').innerText = data;
    })
    .catch(error => {
        console.error('Error:', error);
    });
};
