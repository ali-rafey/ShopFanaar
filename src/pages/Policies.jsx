import { Link } from "react-router-dom";
import { useCatalog } from "../context/CatalogContext";
import { formatPrice } from "../lib/catalog";
import InfoLayout, { InfoSection } from "../components/InfoLayout";

export function Shipping() {
  const { settings } = useCatalog();
  const fee = settings?.shippingFee;
  const free = settings?.freeShippingThreshold;

  return (
    <InfoLayout
      eyebrow="Policies"
      title="Shipping"
      lead="Every order is packed by hand in Faisalabad and delivered across Pakistan, cash on delivery."
    >
      <InfoSection title="Confirmation & dispatch">
        <p>
          After you order, we call or WhatsApp you to confirm the details. Confirmed orders are
          dispatched within 1–2 working days.
        </p>
      </InfoSection>
      <InfoSection title="Delivery time">
        <p>
          Delivery takes 3–5 working days after dispatch to most cities in Pakistan. Remote areas
          can take a little longer.
        </p>
      </InfoSection>
      <InfoSection title="Shipping charges">
        {fee == null ? (
          <p>The shipping charge is shown at checkout before you place your order.</p>
        ) : (
          <p>
            {fee === 0 ? "Shipping is free on every order." : `Shipping is ${formatPrice(fee)} per order.`}
            {fee > 0 && free != null && ` Orders of ${formatPrice(free)} or more ship free.`} The
            exact amount is always shown at checkout.
          </p>
        )}
      </InfoSection>
      <InfoSection title="Cash on delivery">
        <p>
          Pay the courier in cash when your parcel arrives. Please keep the exact amount ready —
          it&apos;s shown on your order page.
        </p>
      </InfoSection>
      <InfoSection title="Tracking your order">
        <p>
          Your order confirmation links to an order page you can bookmark. Once your parcel ships,
          the courier and tracking number appear there.
        </p>
      </InfoSection>
      <InfoSection title="Questions">
        <p>
          <Link to="/pages/contact">Contact us</Link> with your order number and we&apos;ll help.
        </p>
      </InfoSection>
    </InfoLayout>
  );
}

export function Returns() {
  return (
    <InfoLayout
      eyebrow="Policies"
      title="Exchanges & returns"
      lead="If a piece doesn't fit the way you hoped, we'll help you swap it."
    >
      <InfoSection title="7-day exchanges">
        <p>
          You can exchange a piece within 7 days of delivery for a different size or another
          item, subject to availability. Change-of-mind purchases are exchanged, not refunded.
        </p>
      </InfoSection>
      <InfoSection title="Condition">
        <p>
          Pieces must be unworn, unwashed and unaltered, with all tags attached and in their
          original packaging. Items that show wear or have had tags removed can&apos;t be
          exchanged.
        </p>
      </InfoSection>
      <InfoSection title="How to request an exchange">
        <ol>
          <li>
            <Link to="/pages/contact">Message us</Link> within 7 days of delivery with your order
            number, the piece you&apos;re returning and what you&apos;d like instead.
          </li>
          <li>We&apos;ll confirm the exchange and share where to send the piece.</li>
          <li>Once we receive and check it, we dispatch the replacement.</li>
        </ol>
      </InfoSection>
      <InfoSection title="Damaged or incorrect items">
        <p>
          If your order arrives damaged or isn&apos;t what you ordered, contact us within 7 days
          of delivery with your order number and a photo. We&apos;ll exchange it or refund you to
          your own bank account (or back to your card if you paid online).
        </p>
      </InfoSection>
    </InfoLayout>
  );
}

export function Privacy() {
  return (
    <InfoLayout
      eyebrow="Policies"
      title="Privacy policy"
      lead="We collect only what we need to deliver your orders, market our pieces and make better decisions. We never sell it."
      updated="14 December 2026"
    >
      <InfoSection title="What we collect">
        <ul>
          <li>
            <strong>Your order:</strong> name, mobile number, address, email (optional) and what
            you bought.
          </li>
          <li>
            <strong>Your visits:</strong> how you found us, the pages you view, your cart, your
            device and approximate city, using cookies.
          </li>
          <li>
            <strong>Anything you send us:</strong> messages, and your email if you join our list.
          </li>
        </ul>
      </InfoSection>
      <InfoSection title="Why">
        <p>
          To deliver your orders, for marketing, and for reliable data and analytics that help us
          make better decisions and stop fake orders.
        </p>
      </InfoSection>
      <InfoSection title="Who sees it">
        <ul>
          <li>
            <strong>Our courier,</strong> to deliver your parcel.
          </li>
          <li>
            <strong>XPay,</strong> to process online payments. Your card details go straight to
            XPay; we never see or store them.
          </li>
          <li>
            <strong>Meta (Facebook and Instagram),</strong> to measure and show our ads, through
            cookies on this site and, when you order, your contact details in scrambled form.
          </li>
          <li>
            <strong>Our hosting services,</strong> which run the store. Your orders are kept
            secure and only Fanaar staff can see them.
          </li>
        </ul>
      </InfoSection>
      <InfoSection title="Your choices">
        <p>
          <Link to="/pages/contact">Contact us</Link> any time to see, correct or delete your
          information, or to leave our email list. You can clear cookies in your browser and
          manage ads in your Facebook or Instagram settings.
        </p>
      </InfoSection>
      <InfoSection title="Our address">
        <p>
          Fanaar sells online only; we don&apos;t have a retail shop. We manage our online sales
          privately from 54H Tech Town, Faisalabad, Pakistan.
        </p>
      </InfoSection>
    </InfoLayout>
  );
}

export function Terms() {
  return (
    <InfoLayout
      eyebrow="Policies"
      title="Terms & conditions"
      lead="By ordering from shopfanaar.com, you agree to these terms."
      updated="11 December 2026"
    >
      <InfoSection title="Orders & prices">
        <p>
          Prices are in Pakistani rupees, and the delivery charge is shown at checkout. We confirm
          every order by call or WhatsApp before dispatch, and may cancel an order we can&apos;t
          confirm, or one with a piece that&apos;s out of stock or priced in error.
        </p>
      </InfoSection>
      <InfoSection title="Payment">
        <p>
          Pay cash on delivery, or online through XPay. Online payments are processed securely by
          XPay; we never see or store your card details.
        </p>
      </InfoSection>
      <InfoSection title="Delivery">
        <p>
          We deliver across Pakistan. Times and charges are in our{" "}
          <Link to="/policies/shipping-policy">shipping policy</Link>.
        </p>
      </InfoSection>
      <InfoSection title="Exchanges & refunds">
        <ul>
          <li>
            Exchange a piece within 7 days of delivery for another size or item, subject to
            availability, as set out in our{" "}
            <Link to="/policies/refund-policy">exchanges &amp; returns policy</Link>.
            Change-of-mind purchases are exchanged, not refunded.
          </li>
          <li>
            If a piece arrives damaged or isn&apos;t what you ordered, we&apos;ll exchange it or
            refund you to your own bank account (or back to your card if you paid online).
          </li>
          <li>
            If an order paid online is cancelled before dispatch, by you or by us, we refund it in
            full.
          </li>
        </ul>
      </InfoSection>
      <InfoSection title="Other terms">
        <p>
          We handle your details as set out in our{" "}
          <Link to="/policies/privacy-policy">privacy policy</Link>. These terms follow the laws
          of Pakistan, and we may update them; the latest version is always on this page.
          Questions? <Link to="/pages/contact">Contact us</Link>.
        </p>
      </InfoSection>
    </InfoLayout>
  );
}
