import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../features/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  return (
    <nav style={{ padding: '10px', background: '#eee' }}>
      <Link to="/products">Products</Link> | <Link to="/todos">Todos</Link> |{' '}
      <button onClick={() => dispatch(logout())}>Logout</button>
    </nav>
  );
};

export default Navbar;
