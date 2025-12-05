import MockDeliveryMap from '../../../components/MockDeliveryMap';
import Header from '../../../components/Header';

export default function OrderPage({ params }: { params: { orderId: string } }) {
  const orderId = params.orderId;
  const store = { lat: 12.9716, lng: 77.5946 };
  const customer = { lat: 12.9680, lng: 77.6010 };

  return (
    <main className="p-6">
      <Header />
      <h2 className="text-2xl mt-4">Order: <span className="font-mono text-sky-600">{orderId}</span></h2>
      <div className="mt-6">
        <MockDeliveryMap orderId={orderId} store={store} customer={customer} />
      </div>
    </main>
  );
}
