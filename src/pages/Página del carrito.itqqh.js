// API Reference: https://www.wix.com/velo/reference/api-overview/introduction
// “Hello, World!” Example: https://learn-code.wix.com/en/article/hello-world

$w.onReady(async function () {
    // /carrito listado y totales
    // IDs: #cartRepeater, #totalLabel, #emptyCartButton, #checkoutButton
    const cartLib = await import('public/js/cart.js');
    render();

    if ($w('#emptyCartButton')) $w('#emptyCartButton').onClick(()=> { cartLib.clearCart(); render(); });
    if ($w('#checkoutButton')) $w('#checkoutButton').onClick(()=> wixLocation.to('/checkout'));

    function render(){
        const cart = cartLib.getCart();
        if ($w('#cartRepeater')) {
            $w('#cartRepeater').data = cart;
            $w('#cartRepeater').onItemReady(($item, itemData)=>{
                if ($item('#itemName')) $item('#itemName').text = itemData.nombre;
                if ($item('#itemPrice')) $item('#itemPrice').text = '$'+(itemData.precio*itemData.qty).toFixed(2);
                if ($item('#qtyInput')) {
                    $item('#qtyInput').value = itemData.qty.toString();
                    $item('#qtyInput').onChange(()=> {
                        const newQty = parseInt($item('#qtyInput').value,10)||1;
                        cartLib.updateQuantity(itemData.id,newQty,itemData.variantId);
                        render();
                    });
                }
                if ($item('#removeButton')) $item('#removeButton').onClick(()=>{ cartLib.removeFromCart(itemData.id,itemData.variantId); render(); });
            });
        }
        const totals = cartLib.cartTotals();
        if ($w('#totalLabel')) $w('#totalLabel').text = 'Subtotal: $'+totals.subtotal.toFixed(2)+' ('+totals.items+' items)';
    }
});
