// API Reference: https://www.wix.com/velo/reference/api-overview/introduction
// “Hello, World!” Example: https://learn-code.wix.com/en/article/hello-world

$w.onReady(async function () {
    // HOME (/) Hero, productos destacados, impacto, testimonios
    // Elementos esperados (asigna IDs en el editor):
    // #heroHeading, #heroCTA (Button), #featuredRepeater, #impactText, #metricBotellas, #metricBolsas, #metricProveedores
    // #testimoniosRepeater (placeholders)
    // Asegura contraste y foco visible en estilos del editor.

    const { getProducts, getImpactMetrics } = await import('backend/products.jsw');
    const { setPageSEO, canonicalize } = await import('public/js/seo.js');

    setPageSEO({
        title: 'EcoVida Store | Productos sostenibles',
        description: 'Compra con propósito. Productos responsables para un futuro mejor.',
        keywords: ['tienda ecológica online','productos sostenibles','artículos reutilizables sin plástico','botellas de acero','cepillos de bambú','bolsas de tela reutilizables','pitillos metálicos']
    });
    canonicalize();

    if ($w('#heroHeading')) $w('#heroHeading').text = 'Compra con propósito. Productos responsables para un futuro mejor.';
    if ($w('#heroCTA')) $w('#heroCTA').onClick(() => wixLocation.to('/productos'));

    const destacados = getProducts().slice(0,3);
    if ($w('#featuredRepeater')) {
        $w('#featuredRepeater').data = destacados;
        $w('#featuredRepeater').onItemReady(($item, itemData) => {
            if ($item('#prodName')) $item('#prodName').text = itemData.nombre;
            if ($item('#prodPrice')) $item('#prodPrice').text = '$' + itemData.precio.toFixed(2);
            if ($item('#prodImg')) $item('#prodImg').alt = itemData.nombre;
            if ($item('#viewButton')) $item('#viewButton').onClick(() => wixLocation.to(`/producto/${itemData.id}`));
        });
    }

    const metrics = getImpactMetrics();
    if ($w('#metricBotellas')) $w('#metricBotellas').text = metrics.botellasPlasticoEvitadas.toLocaleString();
    if ($w('#metricBolsas')) $w('#metricBolsas').text = metrics.bolsasPlasticasEvitadas.toLocaleString();
    if ($w('#metricProveedores')) $w('#metricProveedores').text = metrics.apoyoProveedoresLocales + '%';
    if ($w('#impactText')) $w('#impactText').text = 'Transparencia en cada compra: medimos ahorro de plástico y apoyo comunitario.';
});
