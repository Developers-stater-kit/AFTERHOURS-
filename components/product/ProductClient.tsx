'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  getLookById,
  LOOKS,
  PRODUCTS,
  SITE_CONTENT,
  type Product,
} from '@/utils/data-content';
import { formatFieldValue, formatPrice, formatProductDisplayName } from '@/lib/format';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/product/ProductCard';
import { Gallery } from '@/components/product/Gallery';
import { ColourSelector, Quantity, SizeSelector, SizeSheet } from '@/components/product/Selectors';
import { StickyBar } from '@/components/product/StickyBar';
import styles from '@/components/product/Pdp.module.css';

export function ProductClient({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const [selectedColour, setSelectedColour] = useState(product.colours[0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(
    product.sizes.length === 1 ? product.sizes[0] : null
  );
  const [qty, setQty] = useState(1);
  const [addedState, setAddedState] = useState(false);
  const [openAcc, setOpenAcc] = useState<'details' | 'shipping' | 'size' | null>('details');
  const [sizeSheetOpen, setSizeSheetOpen] = useState(false);
  const mainBtnWrapRef = useRef<HTMLDivElement | null>(null);

  const look = getLookById(product.lookId) ?? LOOKS[0];
  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);
  const sameNightLooks = LOOKS.slice(0, 3);

  const handleAdd = () => {
    if (!selectedSize) return;
    addToCart(
      {
        slug: product.slug,
        name: product.name,
        isSample: product.isSample,
        colour: selectedColour.name,
        colourHex: selectedColour.hex,
        size: selectedSize,
        price: product.price,
        image: selectedColour.images[0],
      },
      qty
    );
    setAddedState(true);
    window.setTimeout(() => setAddedState(false), 2000);
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <nav aria-label="Breadcrumb" className={`meta ${styles.breadcrumb}`}>
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/shop/${product.category}`}>{product.category}</Link>
          <span aria-hidden="true">/</span>
          <span>{product.name}</span>
        </nav>

        <div className={styles.pdpGrid}>
          <Gallery images={selectedColour.images} productName={product.name} />

          <div className={styles.purchaseCol}>
            <p className={`meta ${styles.lookTime}`}>
              {look.time} · Worn in {look.title.toLowerCase()}
            </p>

            <h1 className={styles.title}>{formatProductDisplayName(product)}</h1>

            <div className={styles.priceRow}>
              <span className={`tabular ${styles.price}`}>{formatPrice(product.price)}</span>
              <span className={`meta ${styles.taxNote}`}>
                {SITE_CONTENT.placeholders.taxDuties}
              </span>
            </div>

            <ColourSelector
              colours={product.colours}
              selectedColour={selectedColour}
              onSelect={(col) => {
                setSelectedColour(col);
                setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : null);
              }}
            />

            <SizeSelector
              sizes={product.sizes}
              variants={product.variants}
              selectedColourName={selectedColour.name}
              selectedSize={selectedSize}
              onSelect={setSelectedSize}
              onOpenGuide={() => setOpenAcc('size')}
            />

            <div ref={mainBtnWrapRef} className={styles.actionRow}>
              <Quantity value={qty} onChange={setQty} />
              <Button
                variant="primary"
                fullWidth
                disabled={!selectedSize}
                added={addedState}
                onClick={handleAdd}
              >
                {selectedSize ? 'Add to bag' : 'Select a size'}
              </Button>
            </div>

            <div className={styles.accordions}>
              <div className={styles.accItem}>
                <button
                  type="button"
                  className={`meta ${styles.accTrigger}`}
                  aria-expanded={openAcc === 'details'}
                  onClick={() => setOpenAcc(openAcc === 'details' ? null : 'details')}
                >
                  <span>Details</span>
                  <span>{openAcc === 'details' ? '−' : '+'}</span>
                </button>
                {openAcc === 'details' && (
                  <div className={styles.accBody}>
                    <div className={styles.detailField}>
                      <span className="meta">Description</span>
                      <span>
                        {formatFieldValue(
                          product.description,
                          SITE_CONTENT.placeholders.productDescription
                        )}
                      </span>
                    </div>
                    <div className={styles.detailField}>
                      <span className="meta">Material</span>
                      <span>
                        {formatFieldValue(product.material, SITE_CONTENT.placeholders.material)}
                      </span>
                    </div>
                    <div className={styles.detailField}>
                      <span className="meta">Fit</span>
                      <span>{formatFieldValue(product.fit, SITE_CONTENT.placeholders.fit)}</span>
                    </div>
                    <div className={styles.detailField}>
                      <span className="meta">Care</span>
                      <span>{formatFieldValue(product.care, SITE_CONTENT.placeholders.care)}</span>
                    </div>
                    <div className={styles.detailField}>
                      <span className="meta">Made in</span>
                      <span>
                        {formatFieldValue(product.origin, SITE_CONTENT.placeholders.origin)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.accItem}>
                <button
                  type="button"
                  className={`meta ${styles.accTrigger}`}
                  aria-expanded={openAcc === 'shipping'}
                  onClick={() => setOpenAcc(openAcc === 'shipping' ? null : 'shipping')}
                >
                  <span>Shipping &amp; returns</span>
                  <span>{openAcc === 'shipping' ? '−' : '+'}</span>
                </button>
                {openAcc === 'shipping' && (
                  <div className={styles.accBody}>
                    <p>Shipping: {SITE_CONTENT.placeholders.calculatedAtCheckout}</p>
                    <p>{SITE_CONTENT.placeholders.taxDuties}</p>
                    <p>{SITE_CONTENT.brand.demoNotice}</p>
                  </div>
                )}
              </div>

              <div className={styles.accItem}>
                <button
                  type="button"
                  className={`meta ${styles.accTrigger}`}
                  aria-expanded={openAcc === 'size'}
                  onClick={() => setOpenAcc(openAcc === 'size' ? null : 'size')}
                >
                  <span>Size &amp; fit</span>
                  <span>{openAcc === 'size' ? '−' : '+'}</span>
                </button>
                {openAcc === 'size' && (
                  <div className={styles.accBody}>
                    <p>{formatFieldValue(product.fit, SITE_CONTENT.placeholders.fit)}</p>
                    <p>Available sizes: {product.sizes.join(' · ')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.belowGrid}>
          <section aria-label="Worn with">
            <h2 className={styles.subHeading}>
              Worn <em>with</em>
            </h2>
            <div className={styles.wornWithGrid}>
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.slug} product={rel} />
              ))}
            </div>
          </section>

          <section aria-label="From the same night">
            <h2 className={styles.subHeading}>
              From <em>the same night</em>
            </h2>
            <div className={styles.sameNightGrid}>
              {sameNightLooks.map((lk) => (
                <Link key={lk.id} href={`/product/${lk.productSlugs[0] ?? product.slug}`}>
                  <div className={styles.nightImgWrap}>
                    <Image src={lk.image} alt={lk.title} fill sizes="220px" className={styles.img} />
                  </div>
                  <p className="meta" style={{ color: 'var(--ash)', marginTop: '6px' }}>
                    {lk.time} · {lk.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>

      <StickyBar
        mainButtonRef={mainBtnWrapRef}
        productName={formatProductDisplayName(product)}
        price={product.price}
        selectedSize={selectedSize}
        onOpenSizeSheet={() => setSizeSheetOpen(true)}
        onAdd={handleAdd}
      />

      <SizeSheet
        open={sizeSheetOpen}
        sizes={product.sizes}
        variants={product.variants}
        selectedColourName={selectedColour.name}
        selectedSize={selectedSize}
        onSelect={setSelectedSize}
        onClose={() => setSizeSheetOpen(false)}
      />
    </div>
  );
}
