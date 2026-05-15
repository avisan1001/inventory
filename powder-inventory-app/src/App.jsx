import { useState } from 'react';

export default function App() {
  const [powders, setPowders] = useState([
    { code: '2942RG84', color: 'Adonis Grey', stock: 100 },
    { code: 'AX Black', color: 'A-6', stock: 101 },
  ]);

  const [entries, setEntries] = useState([]);
  const [form, setForm] = useState({
    date: '',
    code: '',
    consumed: '',
    worker: '',
  });

  const handleSubmit = () => {
    const powder = powders.find((p) => p.code === form.code);

    if (!powder) return;

    const consumed = Number(form.consumed);
    const closing = powder.stock - consumed;

    const entry = {
      ...form,
      opening: powder.stock,
      closing,
      color: powder.color,
    };

    setEntries([entry, ...entries]);

    setPowders(
      powders.map((p) =>
        p.code === form.code
          ? { ...p, stock: closing }
          : p
      )
    );
  };

  return (
    <div style={{ padding: 30, fontFamily: 'Arial' }}>
      <h1>Powder Inventory Tracker</h1>

      <h2>New Entry</h2>

      <input
        type='date'
        value={form.date}
        onChange={(e) =>
          setForm({ ...form, date: e.target.value })
        }
      />

      <select
        value={form.code}
        onChange={(e) =>
          setForm({ ...form, code: e.target.value })
        }
      >
        <option>Select Powder</option>

        {powders.map((p) => (
          <option key={p.code} value={p.code}>
            {p.code} - {p.color}
          </option>
        ))}
      </select>

      <input
        type='number'
        placeholder='Consumption'
        value={form.consumed}
        onChange={(e) =>
          setForm({ ...form, consumed: e.target.value })
        }
      />

      <input
        type='text'
        placeholder='Worker'
        value={form.worker}
        onChange={(e) =>
          setForm({ ...form, worker: e.target.value })
        }
      />

      <button onClick={handleSubmit}>
        Save
      </button>

      <h2>Current Stock</h2>

      <table border='1' cellPadding='10'>
        <thead>
          <tr>
            <th>Code</th>
            <th>Color</th>
            <th>Stock</th>
          </tr>
        </thead>

        <tbody>
          {powders.map((p) => (
            <tr key={p.code}>
              <td>{p.code}</td>
              <td>{p.color}</td>
              <td>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Daily Entries</h2>

      <table border='1' cellPadding='10'>
        <thead>
          <tr>
            <th>Date</th>
            <th>Code</th>
            <th>Consumed</th>
            <th>Closing</th>
            <th>Worker</th>
          </tr>
        </thead>

        <tbody>
          {entries.map((e, i) => (
            <tr key={i}>
              <td>{e.date}</td>
              <td>{e.code}</td>
              <td>{e.consumed}</td>
              <td>{e.closing}</td>
              <td>{e.worker}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
