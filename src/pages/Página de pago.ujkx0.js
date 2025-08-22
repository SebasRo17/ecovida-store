// API Reference: https://www.wix.com/velo/reference/api-overview/introduction
// “Hello, World!” Example: https://learn-code.wix.com/en/article/hello-world

$w.onReady(async function () {
    // Checkout simulado
    // IDs: #orderSummary, #nameInput, #emailInput, #addressInput, #placeOrderButton, #orderStatus
    const cartLib = await import('public/js/cart.js');
    const cart = cartLib.getCart();
    if ($w('#orderSummary')) $w('#orderSummary').text = cart.map(i=>`${i.qty} x ${i.nombre}`).join('\n');
    if ($w('#placeOrderButton')) $w('#placeOrderButton').onClick(()=> {
        if (!validate()) return;
        // Simulación de confirmación
        cartLib.clearCart();
        if ($w('#orderStatus')) $w('#orderStatus').text = '¡Gracias! Pedido recibido (simulado).';
    });

    function validate(){
        let ok = true;
        ['#nameInput','#emailInput','#addressInput'].forEach(sel=>{
            if ($w(sel) && !$w(sel).value){
                ok = false;
                $w(sel).updateValidityIndication();
            }
        });
        return ok;
    }
});
