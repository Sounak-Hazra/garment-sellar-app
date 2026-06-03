export function addToCart(cart, item, setCart, size, color) {
  const existingItem = cart.find(i => i._id === item._id);
  let updatedCart;

  if (existingItem) {
    updatedCart = cart.map(i =>
      i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
    );
  } else {
    if(!item.isSizeRequired && !item.isColorRequired) {
      updatedCart = [...cart, { ...item, quantity: 1 }];
    } else if (!item.isSizeRequired) {
      updatedCart = [...cart, { ...item, quantity: 1, color: color }];
    } else if (!item.isColorRequired) {
      updatedCart = [...cart, { ...item, quantity: 1, size: size }];
    } else {
      updatedCart = [...cart, { ...item, quantity: 1, size: item.isSizeRequired ? size : undefined, color: item.isColorRequired ? color : undefined }];
    }
  }

  setCart(updatedCart);
  return updatedCart;
}

export function removeFromCart(cart, itemId, setCart) {
  const updatedCart = cart.filter(i => i._id !== itemId);
  setCart(updatedCart);
  return updatedCart;
}

export function decreaseQuantity(cart, itemId, setCart) {
  const updatedCart = cart
    .map(i => {
      if (i._id === itemId) {
        return { ...i, quantity: i.quantity - 1 };
      }
      return i;
    })
    .filter(i => i.quantity > 0); // Remove if quantity goes to 0

  setCart(updatedCart);
  return updatedCart;
}
