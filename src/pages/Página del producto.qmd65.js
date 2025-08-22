// API Reference: https://www.wix.com/velo/reference/api-overview/introduction
// “Hello, World!” Example: https://learn-code.wix.com/en/article/hello-world

$w.onReady(async function () {
    // Página /producto/:id (usaremos segmento final de la URL)
    // IDs: #prodName, #prodPrice, #prodDescription, #prodImpact, #variantDropdown, #addToCartButton
    const { getProductById } = await import('backend/products.jsw');
    const { addToCart } = await import('public/js/cart.js');
    const { setPageSEO } = await import('public/js/seo.js');
    const productId = wixLocation.path[wixLocation.path.length - 1];
    const product = getProductById(productId);
    if(!product){
        if ($w('#prodName')) $w('#prodName').text = 'Producto no encontrado';
        return;
    }
    setPageSEO({
        title: product.nombre + ' | EcoVida Store',
        description: product.descripcion,
        keywords: [product.nombre,'productos sostenibles','eco']
    });
    if ($w('#prodName')) $w('#prodName').text = product.nombre;
    if ($w('#prodPrice')) $w('#prodPrice').text = '$'+product.precio.toFixed(2);
    if ($w('#prodDescription')) $w('#prodDescription').text = product.descripcion;
    if ($w('#prodImpact')) $w('#prodImpact').text = product.impacto;
    if ($w('#variantDropdown') && product.variantes){
        $w('#variantDropdown').options = product.variantes.map(v=>({label:v.label,value:v.id}));
    }
    if ($w('#addToCartButton')) $w('#addToCartButton').onClick(()=>{
        const variantId = $w('#variantDropdown')? $w('#variantDropdown').value : undefined;
        addToCart(product,1,variantId);
        wixLocation.to('/carrito');
    });
});
