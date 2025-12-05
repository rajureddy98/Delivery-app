'use client';
import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import io from 'socket.io-client';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

export default function MockDeliveryMap({ orderId, store, customer }: any) {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const driverMarkerRef = useRef<any>(null);
  const socketRef = useRef<any>(null);
  const [status, setStatus] = useState('idle');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!mapboxgl.accessToken) {
      console.warn('Mapbox token missing. Set NEXT_PUBLIC_MAPBOX_TOKEN.');
      return;
    }
    if (!mapContainer.current) return;
    mapRef.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [store.lng, store.lat],
      zoom: 13,
    });

    new mapboxgl.Marker({ color: 'green' }).setLngLat([store.lng, store.lat]).setPopup(new mapboxgl.Popup().setText('Store')).addTo(mapRef.current);
    new mapboxgl.Marker({ color: 'blue' }).setLngLat([customer.lng, customer.lat]).setPopup(new mapboxgl.Popup().setText('Customer')).addTo(mapRef.current);

    return () => { mapRef.current && mapRef.current.remove(); };
  }, []);

  useEffect(() => {
    socketRef.current = io(process.env.NEXT_PUBLIC_SIMULATOR_URL || 'http://localhost:4000', { transports: ['websocket'] });
    const sock = socketRef.current;

    sock.on('connect', () => {
      if (orderId) sock.emit('joinOrder', { orderId });
    });

    sock.on('driverLocation', (payload: any) => {
      const { lat, lng, progress } = payload;
      setProgress(progress || 0);
      if (!mapRef.current) return;
      const lngLat = [lng, lat];

      if (!driverMarkerRef.current) {
        const el = document.createElement('div');
        el.className = 'driver-marker';
        el.style.width = '34px';
        el.style.height = '34px';
        el.style.borderRadius = '50%';
        el.style.background = 'linear-gradient(135deg,#ff9a9e,#fad0c4)';
        el.style.border = '3px solid white';
        el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        driverMarkerRef.current = new mapboxgl.Marker(el).setLngLat(lngLat).addTo(mapRef.current);
      } else {
        driverMarkerRef.current.setLngLat(lngLat);
      }

      const bounds = new mapboxgl.LngLatBounds();
      bounds.extend([store.lng, store.lat]);
      bounds.extend([customer.lng, customer.lat]);
      bounds.extend(lngLat);
      mapRef.current.fitBounds(bounds, { padding: 80, maxZoom: 15, duration: 500 });
    });

    sock.on('driverArrived', () => setStatus('arrived'));

    return () => { if (sock) { if (orderId) sock.emit('leaveOrder', { orderId }); sock.disconnect(); } };
  }, [orderId, store, customer]);

  async function startSimulation() {
    setStatus('starting');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_SIMULATOR_URL || 'http://localhost:4000'}/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          start: { lat: store.lat, lng: store.lng },
          end: { lat: customer.lat, lng: customer.lng },
          durationMs: 120000,
          intervalMs: 2000
        })
      });
      const json = await res.json();
      if (json.ok) setStatus('in_transit');
      else setStatus('error');
    } catch (err) { setStatus('error'); console.error(err); }
  }

  return (
    <div className="relative">
      <div ref={mapContainer} style={{ height: 480 }} className="rounded-lg overflow-hidden shadow" />
      <div className="absolute left-6 top-6 bg-white p-3 rounded-xl shadow-md">
        <div className="text-sm text-slate-500">Order</div>
        <div className="font-semibold">{orderId}</div>
        <div className="mt-2 text-sm">Status: <span className="font-medium text-sky-600">{status}</span></div>
        <div className="mt-1 text-sm">Progress: <span className="font-medium">{progress}%</span></div>
        <div className="mt-3">
          <button onClick={startSimulation} className="px-3 py-2 bg-rose-500 text-white rounded-lg shadow hover:bg-rose-600 transition">Start Mock Delivery</button>
        </div>
      </div>
    </div>
  );
}
