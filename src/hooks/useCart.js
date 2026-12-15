import { useCallback, useMemo, useState } from 'react';

export function useCart() {
  const [items, setItems] = useState([]);

  const addItem = useCallback((flavor) => {
    setItems((current) => {
      const existing = current.find((item) => item.name === flavor.name);
      if (existing) {
        return current.map((item) =>
          item.name === flavor.name ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { ...flavor, quantity: 1 }];
    });
  }, []);

  const changeQuantity = useCallback((name, delta) => {
    setItems((current) =>
      current
        .map((item) => (item.name === name ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  return { items, itemCount, subtotal, addItem, changeQuantity };
}
