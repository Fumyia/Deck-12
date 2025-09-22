import React, { useState, useEffect } from 'react';
import { Mail, MessageSquare, Clock, CheckCircle, User, Calendar, Reply, Trash2 } from 'lucide-react';
import { useUser } from '../UserContext';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
  status: 'new' | 'read' | 'replied';
  reply?: string;
  replyDate?: string;
}

interface ContactManagementPageProps {
  onNavigate: (page: string) => void;
}

const ContactManagementPage: React.FC<ContactManagementPageProps> = ({ onNavigate }) => {
  const { user } = useUser();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [replyText, setReplyText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = () => {
    const savedMessages = localStorage.getItem('contactMessages');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      // Initialize with demo messages
      const demoMessages: ContactMessage[] = [
        {
          id: '1',
          name: 'John Skater',
          email: 'john@example.com',
          message: 'Hi, I ordered the Street Destroyer Pro last week but haven\'t received any tracking information. Can you help me track my order? My order number is ORD-001.',
          date: '2024-01-20',
          status: 'new'
        },
        {
          id: '2',
          name: 'Sarah Chen',
          email: 'sarah.chen@email.com',
          message: 'I love the new collection! Do you have any plans to release more colorways of the Grind Machine Elite? The purple one is amazing but I\'d love to see it in black.',
          date: '2024-01-19',
          status: 'read'
        },
        {
          id: '3',
          name: 'Mike Rodriguez',
          email: 'mike.r@gmail.com',
          message: 'I received my order but the shoes don\'t fit properly. I ordered size 10 but they feel more like size 9.5. What\'s your return policy?',
          date: '2024-01-18',
          status: 'replied',
          reply: 'Hi Mike, thanks for reaching out. We\'re sorry to hear about the sizing issue. We offer a 30-day return policy for unworn items. I\'ve sent you a return label via email. Please let us know if you need any assistance with the return process.',
          replyDate: '2024-01-18'
        }
      ];
      setMessages(demoMessages);
      localStorage.setItem('contactMessages', JSON.stringify(demoMessages));
    }
  };

  const saveMessages = (updatedMessages: ContactMessage[]) => {
    setMessages(updatedMessages);
    localStorage.setItem('contactMessages', JSON.stringify(updatedMessages));
  };

  const markAsRead = (messageId: string) => {
    const updatedMessages = messages.map(msg =>
      msg.id === messageId && msg.status === 'new' 
        ? { ...msg, status: 'read' as const }
        : msg
    );
    saveMessages(updatedMessages);
  };

  const handleReply = (messageId: string) => {
    if (!replyText.trim()) return;

    const updatedMessages = messages.map(msg =>
      msg.id === messageId
        ? {
            ...msg,
            status: 'replied' as const,
            reply: replyText,
            replyDate: new Date().toISOString().split('T')[0]
          }
        : msg
    );
    
    saveMessages(updatedMessages);
    setReplyText('');
    setSelectedMessage(null);
    
    // In a real app, this would send an email to the customer
    alert('Reply sent successfully!');
  };

  const deleteMessage = (messageId: string) => {
    if (confirm('Are you sure you want to delete this message?')) {
      const updatedMessages = messages.filter(msg => msg.id !== messageId);
      saveMessages(updatedMessages);
      if (selectedMessage?.id === messageId) {
        setSelectedMessage(null);
      }
    }
  };

  const getStatusColor = (status: ContactMessage['status']) => {
    switch (status) {
      case 'new':
        return 'bg-red-100 text-red-800';
      case 'read':
        return 'bg-yellow-100 text-yellow-800';
      case 'replied':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: ContactMessage['status']) => {
    switch (status) {
      case 'new':
        return <Mail className="h-4 w-4" />;
      case 'read':
        return <Clock className="h-4 w-4" />;
      case 'replied':
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <MessageSquare className="h-4 w-4" />;
    }
  };

  const filteredMessages = filterStatus === 'all' 
    ? messages 
    : messages.filter(msg => msg.status === filterStatus);

  const newMessagesCount = messages.filter(msg => msg.status === 'new').length;
  const readMessagesCount = messages.filter(msg => msg.status === 'read').length;
  const repliedMessagesCount = messages.filter(msg => msg.status === 'replied').length;

  if (!user || user.role !== 'administrator') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 flex items-center justify-center">
        <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600 text-center">
          <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-wide">
            Access Denied
          </h2>
          <p className="text-gray-600 mb-6">Only administrators can manage contact messages.</p>
          <button
            onClick={() => onNavigate('home')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
          >
            Go Home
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
            Contact Management
          </h1>
          <p className="text-gray-300">Manage customer inquiries and support requests</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center">
              <MessageSquare className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-600">Total Messages</p>
                <p className="text-2xl font-bold text-gray-900">{messages.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center">
              <Mail className="h-8 w-8 text-red-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-600">New Messages</p>
                <p className="text-2xl font-bold text-gray-900">{newMessagesCount}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-600">Read</p>
                <p className="text-2xl font-bold text-gray-900">{readMessagesCount}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-600">Replied</p>
                <p className="text-2xl font-bold text-gray-900">{repliedMessagesCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-black/80 backdrop-blur-sm rounded-lg p-4 mb-8 border border-purple-500">
          <div className="flex flex-wrap gap-4 items-center">
            <span className="text-white font-bold">Filter by status:</span>
            {['all', 'new', 'read', 'replied'].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg font-bold uppercase tracking-wide transition-colors ${
                  filterStatus === status
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {status === 'all' ? 'All' : status}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Messages List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {filteredMessages.map((message) => (
                <div
                  key={message.id}
                  className={`bg-white rounded-none shadow-lg border-2 cursor-pointer transition-all duration-300 hover:shadow-xl ${
                    selectedMessage?.id === message.id
                      ? 'border-purple-600'
                      : 'border-gray-200 hover:border-purple-400'
                  }`}
                  onClick={() => {
                    setSelectedMessage(message);
                    markAsRead(message.id);
                  }}
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-black text-gray-900">{message.name}</h3>
                          <p className="text-sm text-gray-600">{message.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${getStatusColor(message.status)}`}>
                          {getStatusIcon(message.status)}
                          <span className="ml-2 uppercase">{message.status}</span>
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteMessage(message.id);
                          }}
                          className="p-2 text-red-600 hover:text-red-800 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-4 line-clamp-3">
                      {message.message}
                    </p>
                    
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{message.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredMessages.length === 0 && (
              <div className="text-center py-16">
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 border border-purple-500 max-w-md mx-auto">
                  <MessageSquare className="h-16 w-16 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-wide">No Messages</h3>
                  <p className="text-gray-300 font-medium">
                    {filterStatus === 'all' 
                      ? "No contact messages to display." 
                      : `No ${filterStatus} messages found.`
                    }
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Message Detail & Reply */}
          <div className="lg:col-span-1">
            {selectedMessage ? (
              <div className="bg-white rounded-none shadow-2xl border-2 border-purple-600 sticky top-8">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-wide">
                      Message Details
                    </h2>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${getStatusColor(selectedMessage.status)}`}>
                      {getStatusIcon(selectedMessage.status)}
                      <span className="ml-2 uppercase">{selectedMessage.status}</span>
                    </span>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-black text-gray-700 mb-1 uppercase tracking-wide">
                        From
                      </label>
                      <p className="text-gray-900 font-medium">{selectedMessage.name}</p>
                      <p className="text-gray-600 text-sm">{selectedMessage.email}</p>
                    </div>

                    <div>
                      <label className="block text-sm font-black text-gray-700 mb-1 uppercase tracking-wide">
                        Date
                      </label>
                      <p className="text-gray-900">{selectedMessage.date}</p>
                    </div>

                    <div>
                      <label className="block text-sm font-black text-gray-700 mb-1 uppercase tracking-wide">
                        Message
                      </label>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-700 leading-relaxed">{selectedMessage.message}</p>
                      </div>
                    </div>

                    {selectedMessage.reply && (
                      <div>
                        <label className="block text-sm font-black text-gray-700 mb-1 uppercase tracking-wide">
                          Your Reply ({selectedMessage.replyDate})
                        </label>
                        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                          <p className="text-gray-700 leading-relaxed">{selectedMessage.reply}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {selectedMessage.status !== 'replied' && (
                    <div>
                      <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                        Reply
                      </label>
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        rows={6}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors resize-none"
                        placeholder="Type your reply here..."
                      />
                      <button
                        onClick={() => handleReply(selectedMessage.id)}
                        disabled={!replyText.trim()}
                        className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                      >
                        <Reply className="h-4 w-4 mr-2" />
                        Send Reply
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-none shadow-2xl border-2 border-purple-600 p-8 text-center">
                <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-black text-gray-900 mb-2 uppercase tracking-wide">
                  Select a Message
                </h3>
                <p className="text-gray-600">
                  Click on a message from the list to view details and reply.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactManagementPage;