// Placeholder

import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: '20px', padding: '10px', borderBottom: '1px solid #ccc' }}>
      <Link to="/"><strong>Kiri Store</strong></Link>
      <Link to="/cart">Cart</Link>
    </nav>
  );
}