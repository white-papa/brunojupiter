'use client';

import { useState, useEffect } from 'react';

export default function FormPage() {
  // 1. State สำหรับเก็บ Config ที่ดึงมา
  const [config, setConfig] = useState(null);
  // 2. State สำหรับเก็บค่าในช่อง input
  const [celsius, setCelsius] = useState('');
  // 3. State สำหรับจัดการตอนกด Submit
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(''); // (สำหรับโชว์ "Success" หรือ "Error")

  // ดึง API URL จาก .env
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const droneId = process.env.NEXT_PUBLIC_DRONE_ID;

  // 4. ดึงข้อมูล Config มาเก็บไว้ก่อน
  // (เพราะตอน Submit เราต้องใช้ drone_id, drone_name, country [cite: 117])
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await fetch(`${apiUrl}/configs/${droneId}`);
        const data = await response.json();
        setConfig(data);
      } catch (err) {
        setMessage('Error fetching config');
      }
    };
    fetchConfig();
  }, [apiUrl, droneId]);

  // 5. Function ที่จะรันตอนกด Submit
  const handleSubmit = async (e) => {
    e.preventDefault(); // กันหน้าเว็บ Refresh
    setSubmitting(true);
    setMessage('');

    if (!config) {
      setMessage('Config not loaded yet');
      setSubmitting(false);
      return;
    }

    // 6. เตรียมข้อมูลที่จะส่ง (Payload) [cite: 117-118]
    const payload = {
      drone_id: config.drone_id,
      drone_name: config.drone_name,
      country: config.country,
      celsius: parseFloat(celsius), // แปลง text เป็นตัวเลข
    };

    // 7. ยิง API "POST /logs" (Assignment #1) [cite: 111]
    try {
      const response = await fetch(`${apiUrl}/logs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Failed to create log');
      }

      const result = await response.json();
      setMessage(`Log created successfully! (ID: ${result.id})`);
      setCelsius(''); // ล้างช่อง input

    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <h1>Page #2: Temperature Log Form</h1>
      
      {/* 8. สร้างฟอร์ม  */}
      <form onSubmit={handleSubmit} style={{ border: '1px solid white', padding: '1rem', background: '#ffffffff' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="celsius">
            Temperature in Celsius:
          </label>
          <input
            type="number"
            id="celsius"
            value={celsius}
            onChange={(e) => setCelsius(e.target.value)}
            required
            style={{ marginLeft: '0.5rem', border: '1px solid grey' }}
          />
        </div>
        
        <button type="submit" disabled={submitting} style={{ background: '#0070f3', color: 'white', border: 'none', padding: '0.5rem 1rem' }}>
          {submitting ? 'Submitting...' : 'Submit Data'}
        </button>
      </form>

      {/* 9. แสดงข้อความ Success/Error */}
      {message && <p style={{ marginTop: '1rem' }}>{message}</p>}
    </>
  );
}