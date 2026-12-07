import { useEffect } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';
import { formatMenuPrice, scrollToSection } from '../utils/formatters';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const pricedSubtotal = cartItems.reduce(
    (sum, item) => sum + (typeof item.price === 'number' ? item.price * item.quantity : 0),
    0
  );
  const hasUnpricedItems = cartItems.some((item) => typeof item.price !== 'number');

  const whatsappOrderText = encodeURIComponent(
    `Hello Tea Post – Aarohi Galleria! I would like to inquire about:\n${cartItems
      .map((item) => `- ${item.name} x ${item.quantity}`)
      .join('\n')}`
  );

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Order Tray"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="cart-drawer">
        <div className="cart-drawer__header">
          <div>
            <h2 className="cart-drawer__title">Your Chai Tray</h2>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--color-muted)' }}>
              {totalCount} {totalCount === 1 ? 'item' : 'items'} selected
            </p>
          </div>
          <button
            type="button"
            className="mobile-menu__close"
            onClick={onClose}
            aria-label="Close order tray"
          >
            <X size={19} />
          </button>
        </div>

        <div className="cart-drawer__body">
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', paddingBlock: '3rem' }}>
              <ShoppingBag
                size={40}
                style={{ color: 'var(--color-chai-sand)', marginBottom: '0.75rem' }}
              />
              <h3 style={{ margin: '0 0 0.4rem', color: 'var(--color-tea-brown)' }}>
                Your tray is empty
              </h3>
              <p style={{ margin: '0 0 1.25rem', color: 'var(--color-muted)', fontSize: '0.92rem' }}>
                Add Masala Chai, Maska Bun, or Handvo from our menu to plan your visit or share an
                order inquiry.
              </p>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => {
                  onClose();
                  scrollToSection('menu');
                }}
              >
                Explore Menu
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.alt} className="cart-item__img" />
                <div className="cart-item__info">
                  <div className="cart-item__top">
                    <div>
                      <h3 className="cart-item__name">{item.name}</h3>
                      <span style={{ fontSize: '0.78rem', color: 'var(--color-muted)' }}>
                        {formatMenuPrice(item.price, item.priceLabel)}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="cart-item__remove"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.name} from tray`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="cart-item__bottom">
                    <div className="qty-stepper">
                      <button
                        type="button"
                        className="qty-stepper__btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        aria-label={`Decrease ${item.name}`}
                      >
                        <Minus size={13} />
                      </button>
                      <span className="qty-stepper__val">{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-stepper__btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase ${item.name}`}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-tea-brown)' }}>
                      {typeof item.price === 'number'
                        ? formatMenuPrice(item.price * item.quantity)
                        : `Qty: ${item.quantity}`}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-demo-banner">
              <strong>Demo Order Tray:</strong> Online payments are not enabled. Confirm final
              pricing and availability at the Tea Post counter or via WhatsApp.
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontWeight: 700,
                color: 'var(--color-tea-brown)',
              }}
            >
              <span>Estimated Subtotal</span>
              <span>
                {pricedSubtotal > 0
                  ? `${formatMenuPrice(pricedSubtotal)}${hasUnpricedItems ? ' + counter items' : ''}`
                  : 'Confirmed at Counter'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.65rem' }}>
              <a
                href={`${CAFE_INFO.whatsappHref}?text=${whatsappOrderText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
                style={{ flex: 1 }}
              >
                <MessageCircle size={17} />
                <span>Send Inquiry on WhatsApp</span>
              </a>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={onClearCart}
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
