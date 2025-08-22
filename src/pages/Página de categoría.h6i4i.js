// API Reference: https://www.wix.com/velo/reference/api-overview/introduction
// “Hello, World!” Example: https://learn-code.wix.com/en/article/hello-world

$w.onReady(async function () {
    // Página /productos : grid + filtros
    // IDs esperados: #productsRepeater, #categoryDropdown, #minPriceInput, #maxPriceInput, #filterButton
    const { getProducts, getCategories } = await import('backend/products.jsw');
    const { setPageSEO } = await import('public/js/seo.js');
    setPageSEO({
        title: 'Productos sostenibles | EcoVida Store',
        description: 'Catálogo de productos eco-amigables para un consumo responsable.',
        keywords: ['productos sostenibles','tienda ecológica online','reutilizables','bambú','acero']
    });

    initCategorias(getCategories());
    renderProductos(getProducts());
    if ($w('#filterButton')) $w('#filterButton').onClick(applyFilters);

    function initCategorias(cats){
        if ($w('#categoryDropdown')) {
            const options = [{label:'Todas', value:''}, ...cats.map(c=>({label:c,value:c}))];
            $w('#categoryDropdown').options = options;
        }
    }

    function collectFilters(){
        const categoria = $w('#categoryDropdown')? $w('#categoryDropdown').value || undefined : undefined;
        const min = $w('#minPriceInput')? parseFloat($w('#minPriceInput').value) : undefined;
        const max = $w('#maxPriceInput')? parseFloat($w('#maxPriceInput').value) : undefined;
        return {
            categoria,
            minPrecio: isNaN(min)? undefined: min,
            maxPrecio: isNaN(max)? undefined: max
        };
    }

    function applyFilters(){
        const f = collectFilters();
        renderProductos(getProducts(f));
    }

    function renderProductos(list){
        if(!$w('#productsRepeater')) return;
        $w('#productsRepeater').data = list;
        $w('#productsRepeater').onItemReady(($item, itemData) => {
            if ($item('#prodName')) $item('#prodName').text = itemData.nombre;
            if ($item('#prodPrice')) $item('#prodPrice').text = '$'+itemData.precio.toFixed(2);
            if ($item('#prodImg')) $item('#prodImg').alt = itemData.nombre;
            if ($item('#viewButton')) $item('#viewButton').onClick(()=> wixLocation.to(`/producto/${itemData.id}`));
            if ($item('#addButton')) $item('#addButton').onClick(async ()=> {
                const { addToCart } = await import('public/js/cart.js');
                addToCart(itemData,1);
                if ($w('#cartIndicator')) $w('#cartIndicator').show('fade');
            });
        });
    }
});
