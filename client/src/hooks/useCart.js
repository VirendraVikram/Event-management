import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem, updateQuantity, clearCart } from '../features/cart/cartSlice';

const useCart = () => {
  const dispatch = useDispatch();
  const { items, grandTotal } = useSelector((state) => state.cart);

  return {
    items,
    grandTotal,
    itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    addItem:        (product) => dispatch(addItem(product)),
    removeItem:     (productId) => dispatch(removeItem(productId)),
    updateQuantity: (productId, quantity) => dispatch(updateQuantity({ productId, quantity })),
    clearCart:      () => dispatch(clearCart()),
  };
};

export default useCart;
