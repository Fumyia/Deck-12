import React, { useState, useEffect } from 'react';
import { Package, Truck, CheckCircle, XCircle, Clock, Eye, MessageSquare, RefreshCw } from 'lucide-react';
import { useUser } from '../UserContext';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string;
}

interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refund_requested';
  orderDate: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

interface OrdersPageProps {
  onNavigate: (page: string) => void;
}

const OrdersPage: React.FC<OrdersPageProps> = ({ onNavigate }) => {
  const { user } = useUser();
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    loadOrders();
  }, [user]);

  const loadOrders = () => {
    // Load orders from localStorage (in real app, this would be from API)
    const savedOrders = localStorage.getItem('userOrders');
    let allOrders: Order[] = savedOrders ? JSON.parse(savedOrders) : [];

    // Add some demo orders if none exist
    if (allOrders.length === 0) {
      allOrders = generateDemoOrders();
      localStorage.setItem('userOrders', JSON.stringify(allOrders));
    }

    // Filter orders based on user role
    if (user?.role === 'customer') {
      // Customers only see their own orders
      setOrders(allOrders.filter(order => order.userId === user.id));
    } else {
      // Salespersons and Administrators see all orders
      setOrders(allOrders);
    }
  };

  const generateDemoOrders = (): Order[] => {
    return [
      {
        id: 'ORD-001',
        userId: user?.id || 'demo-user',
        items: [
          {
            id: '1',
            name: 'Street Destroyer Pro',
            price: 189,
            quantity: 1,
            size: '9',
            image: 'https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg?auto=compress&cs=tinysrgb&w=800'
          }
        ],
        total: 189,
        status: 'delivered',
        orderDate: '2024-01-10',
        trackingNumber: 'TRK123456789',
        estimatedDelivery: '2024-01-15'
      },
      {
        id: 'ORD-002',
        userId: user?.id || 'demo-user',
        items: [
          {
            id: '2',
            name: 'Grind Machine Elite',
            price: 156,
            quantity: 2,
            size: '10',
            image: 'https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=800'
          }
        ],
        total: 312,
        status: 'shipped',
        orderDate: '2024-01-20',
        trackingNumber: 'TRK987654321',
        estimatedDelivery: '2024-01-25'
      },
      {
        id: 'ORD-003',
        userId: 'other-user',
        items: [
          {
            id: '3',
            name: 'Vert Killer X1',
            price: 145,
            quantity: 1,
            size: '8.5',
            image: 'https://images.pexels.com/photos/2562992/pexels-photo-2562992.jpeg?auto=compress&cs=tinysrgb&w=800'
          }
        ],
        total: 145,
        status: 'processing',
        orderDate: '2024-01-22',
        estimatedDelivery: '2024-01-28'
      }
    ];
  };

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
    
    // Update localStorage
    const savedOrders = localStorage.getItem('userOrders');
    const allOrders: Order[] = savedOrders ? JSON.parse(savedOrders) : [];
    const updatedAllOrders = allOrders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    localStorage.setItem('userOrders', JSON.stringify(updatedAllOrders));
  };

  const requestRefund = (orderId: string) => {
    updateOrderStatus(orderId, 'refund_requested');
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'refund_requested':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'processing':
        return <RefreshCw className="h-4 w-4" />;
      case 'shipped':
        return <Truck className="h-4 w-4" />;
      case 'delivered':
        return <CheckCircle className="h-4 w-4" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4" />;
      case 'refund_requested':
        return <MessageSquare className="h-4 w-4" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === filterStatus);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 flex items-center justify-center">
        <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600 text-center">
          <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-wide">
            Please Login
          </h2>
          <p className="text-gray-600 mb-6">You need to be logged in to view orders.</p>
          <button
            onClick={() => onNavigate('login')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white uppercase tracking-wider mb-2">
            {user.role === 'customer' ? 'My Orders' : 'Order Management'}
          </h1>
          <p className="text-gray-300">
            {user.role === 'customer' 
              ? 'Track your orders and request refunds' 
              : 'Manage customer orders and fulfillment'
            }
          </p>
        </div>

        {/* Filters */}
        <div className="bg-black/80 backdrop-blur-sm rounded-lg p-4 mb-8 border border-purple-500">
          <div className="flex flex-wrap gap-4 items-center">
            <span className="text-white font-bold">Filter by status:</span>
            {['all', 'pending', 'processing', 'shipped', 'delivered', 'refund_requested'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg font-bold uppercase tracking-wide transition-colors ${
                  filterStatus === status
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {status === 'all' ? 'All' : status.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        <div className="grid grid-cols-1 gap-6">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-none shadow-2xl border-2 border-purple-600 overflow-hidden">
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div className="flex items-center space-x-4 mb-4 lg:mb-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-none flex items-center justify-center">
                      <Package className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-gray-900 uppercase tracking-wide">
                        Order {order.id}
                      </h3>
                      <p className="text-gray-600">Placed on {order.orderDate}</p>
                      {user.role !== 'customer' && (
                        <p className="text-sm text-gray-500">User ID: {order.userId}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      <span className="ml-2 uppercase">{order.status.replace('_', ' ')}</span>
                    </span>
                    <span className="text-2xl font-black text-purple-600">${order.total}</span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900">{item.name}</h4>
                        <p className="text-sm text-gray-600">Size: {item.size} | Qty: {item.quantity}</p>
                        <p className="text-sm font-bold text-purple-600">${item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tracking Info */}
                {order.trackingNumber && (
                  <div className="bg-blue-50 p-4 rounded-lg mb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-blue-900">Tracking Number: {order.trackingNumber}</p>
                        {order.estimatedDelivery && (
                          <p className="text-sm text-blue-700">Estimated delivery: {order.estimatedDelivery}</p>
                        )}
                      </div>
                      <Truck className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="flex items-center bg-gray-900 text-white px-4 py-2 rounded-none font-bold uppercase tracking-wide hover:bg-gray-800 transition-colors"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </button>

                  {/* Customer Actions */}
                  {user.role === 'customer' && (
                    <>
                      {(order.status === 'delivered') && order.status !== 'refund_requested' && (
                        <button
                          onClick={() => requestRefund(order.id)}
                          className="flex items-center bg-orange-600 text-white px-4 py-2 rounded-none font-bold uppercase tracking-wide hover:bg-orange-700 transition-colors"
                        >
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Request Refund
                        </button>
                      )}
                    </>
                  )}

                  {/* Salesperson/Admin Actions */}
                  {(user.role === 'salesperson' || user.role === 'administrator') && (
                    <>
                      {order.status === 'pending' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'processing')}
                          className="bg-blue-600 text-white px-4 py-2 rounded-none font-bold uppercase tracking-wide hover:bg-blue-700 transition-colors"
                        >
                          Start Processing
                        </button>
                      )}
                      {order.status === 'processing' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'shipped')}
                          className="bg-purple-600 text-white px-4 py-2 rounded-none font-bold uppercase tracking-wide hover:bg-purple-700 transition-colors"
                        >
                          Mark as Shipped
                        </button>
                      )}
                      {order.status === 'shipped' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'delivered')}
                          className="bg-green-600 text-white px-4 py-2 rounded-none font-bold uppercase tracking-wide hover:bg-green-700 transition-colors"
                        >
                          Mark as Delivered
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 border border-purple-500 max-w-md mx-auto">
              <Package className="h-16 w-16 text-purple-400 mx-auto mb-4" />
              <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-wide">No Orders Found</h3>
              <p className="text-gray-300 mb-6 font-medium">
                {filterStatus === 'all' 
                  ? "No orders to display." 
                  : `No orders with status "${filterStatus.replace('_', ' ')}".`
                }
              </p>
              {user.role === 'customer' && (
                <button 
                  onClick={() => onNavigate('shop')}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wide hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
                >
                  Start Shopping
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;