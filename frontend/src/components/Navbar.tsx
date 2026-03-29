import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => navigate('/')}>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Backend Assignment
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <button
              onClick={() => navigate('/')}
              className="text-gray-600 hover:text-blue-600 font-medium"
            >
              Home
            </button>
            {user ? (
              <>
                <div className="flex items-center space-x-2 mr-4 border-r pr-4 border-gray-200">
                  <span className="text-gray-900 font-semibold">{user.name}</span>
                  <span className="text-[10px] uppercase bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full border border-blue-200">
                    {user.role}
                  </span>
                </div>

                {user.role === 'admin' ? (
                  <button
                    onClick={() => navigate('/admin/orders')}
                    className="text-gray-600 hover:text-blue-600 font-bold flex items-center"
                  >
                    Manage Orders
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => navigate('/orders')}
                      className="text-gray-600 hover:text-blue-600 font-medium"
                    >
                      My Orders
                    </button>
                    <div 
                      className="relative cursor-pointer text-gray-600 hover:text-blue-600"
                      onClick={() => navigate('/cart')}
                    >
                      <span className="font-medium">Cart</span>
                      {cartCount > 0 && (
                        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] rounded-full px-1.5 min-w-[18px] text-center">
                          {cartCount}
                        </span>
                      )}
                    </div>
                  </>
                )}

                <button
                  onClick={logout}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="text-blue-600 hover:underline"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
