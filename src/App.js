import React, { useState, useEffect } from 'react';
import { Train, Calendar, User, Search, CreditCard, Ticket, X, CheckCircle, MapPin, Clock, Lock, Eye, EyeOff } from 'lucide-react';

// --- MOCK DATA ---
const STATIONS = [
  "Mumbai Central", 
  "New Delhi", 
  "Bangalore City", 
  "Chennai Central", 
  "Kolkata (Howrah)", 
  "Hyderabad", 
  "Ahmedabad", 
  "Pune Junction"
];

const TRAINS_DB = [
  // Mumbai <-> Delhi
  { id: 12951, name: "Rajdhani Express", source: "Mumbai Central", dest: "New Delhi", time: "04:40 PM", price: 2100, seats: 45 },
  { id: 12952, name: "August Kranti Rajdhani", source: "New Delhi", dest: "Mumbai Central", time: "05:10 PM", price: 2100, seats: 30 },
  { id: 12137, name: "Punjab Mail", source: "Mumbai Central", dest: "New Delhi", time: "07:35 PM", price: 1100, seats: 60 },
  
  // Bangalore <-> Chennai
  { id: 12608, name: "Lalbagh Express", source: "Bangalore City", dest: "Chennai Central", time: "06:30 AM", price: 650, seats: 120 },
  { id: 12610, name: "Chennai Intercity", source: "Bangalore City", dest: "Chennai Central", time: "01:30 PM", price: 550, seats: 85 },
  { id: 12028, name: "Shatabdi Express", source: "Bangalore City", dest: "Chennai Central", time: "06:00 AM", price: 1100, seats: 40 },
  { id: 12607, name: "Lalbagh Express", source: "Chennai Central", dest: "Bangalore City", time: "03:30 PM", price: 650, seats: 110 },
  { id: 12027, name: "Shatabdi Express", source: "Chennai Central", dest: "Bangalore City", time: "05:30 PM", price: 1100, seats: 35 },

  // Delhi <-> Ahmedabad
  { id: 12002, name: "Shatabdi Express", source: "New Delhi", dest: "Ahmedabad", time: "06:15 AM", price: 1250, seats: 20 },
  { id: 12958, name: "Swarna Jayanti Rajdhani", source: "Ahmedabad", dest: "New Delhi", time: "05:45 PM", price: 1900, seats: 15 },
  { id: 12916, name: "Ashram Express", source: "New Delhi", dest: "Ahmedabad", time: "03:20 PM", price: 950, seats: 75 },
  
  // Bangalore <-> Delhi
  { id: 22691, name: "Bangalore Rajdhani", source: "Bangalore City", dest: "New Delhi", time: "08:00 PM", price: 2400, seats: 12 },
  { id: 22692, name: "Hazrat Nizamuddin Rajdhani", source: "New Delhi", dest: "Bangalore City", time: "08:50 PM", price: 2400, seats: 18 },
  { id: 12627, name: "Karnataka Express", source: "Bangalore City", dest: "New Delhi", time: "07:20 PM", price: 1600, seats: 45 },
  
  // Mumbai <-> Pune
  { id: 12124, name: "Deccan Queen", source: "Pune Junction", dest: "Mumbai Central", time: "07:15 AM", price: 450, seats: 60 },
  { id: 12123, name: "Deccan Queen Express", source: "Mumbai Central", dest: "Pune Junction", time: "05:10 PM", price: 450, seats: 55 },
  { id: 12127, name: "Intercity Express", source: "Mumbai Central", dest: "Pune Junction", time: "06:40 AM", price: 380, seats: 100 },

  // Chennai <-> Kolkata
  { id: 12840, name: "Howrah Mail", source: "Chennai Central", dest: "Kolkata (Howrah)", time: "11:45 PM", price: 1800, seats: 15 },
  { id: 12839, name: "Chennai Mail", source: "Kolkata (Howrah)", dest: "Chennai Central", time: "11:55 PM", price: 1800, seats: 22 },
  { id: 12842, name: "Coromandel Express", source: "Chennai Central", dest: "Kolkata (Howrah)", time: "08:45 AM", price: 1550, seats: 12 },
  
  // Hyderabad <-> Delhi
  { id: 12723, name: "Telangana Express", source: "Hyderabad", dest: "New Delhi", time: "06:25 AM", price: 1950, seats: 25 },
  { id: 12724, name: "Telangana Express", source: "New Delhi", dest: "Hyderabad", time: "05:00 PM", price: 1950, seats: 30 },
  { id: 12721, name: "Dakshin Express", source: "Hyderabad", dest: "New Delhi", time: "11:00 PM", price: 1450, seats: 40 },

  // Mumbai <-> Ahmedabad
  { id: 12267, name: "Duronto Express", source: "Mumbai Central", dest: "Ahmedabad", time: "11:25 PM", price: 900, seats: 30 },
  { id: 12009, name: "Shatabdi Express", source: "Mumbai Central", dest: "Ahmedabad", time: "06:20 AM", price: 1100, seats: 25 },
  { id: 20901, name: "Vande Bharat Express", source: "Mumbai Central", dest: "Ahmedabad", time: "06:00 AM", price: 1500, seats: 20 },

  // Kolkata <-> Delhi
  { id: 12301, name: "Howrah Rajdhani", source: "Kolkata (Howrah)", dest: "New Delhi", time: "04:50 PM", price: 2350, seats: 18 },
  { id: 12302, name: "NDLS Rajdhani", source: "New Delhi", dest: "Kolkata (Howrah)", time: "04:55 PM", price: 2350, seats: 20 },
  { id: 12311, name: "Kalka Mail", source: "Kolkata (Howrah)", dest: "New Delhi", time: "07:40 PM", price: 1200, seats: 80 },

  // Hyderabad <-> Bangalore
  { id: 12785, name: "Kacheguda Express", source: "Hyderabad", dest: "Bangalore City", time: "07:05 PM", price: 850, seats: 50 },
  { id: 12786, name: "Bangalore Express", source: "Bangalore City", dest: "Hyderabad", time: "06:20 PM", price: 850, seats: 55 },

  // Pune <-> Hyderabad
  { id: 12025, name: "Shatabdi Express", source: "Pune Junction", dest: "Hyderabad", time: "06:00 AM", price: 1350, seats: 30 },
  { id: 12026, name: "Pune Shatabdi", source: "Hyderabad", dest: "Pune Junction", time: "02:45 PM", price: 1350, seats: 35 },
  { id: 17013, name: "Hdp Hyderabad Exp", source: "Pune Junction", dest: "Hyderabad", time: "10:00 PM", price: 750, seats: 90 }
];

const App = () => {
  // --- STATE ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  
  const [view, setView] = useState('home'); 
  const [searchParams, setSearchParams] = useState({ source: '', dest: '', date: '' });
  const [searchResults, setSearchResults] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [passengerDetails, setPassengerDetails] = useState({ name: '', age: '', gender: 'Male' });
  const [bookings, setBookings] = useState([]); 
  const [pnrSearch, setPnrSearch] = useState('');
  const [pnrResult, setPnrResult] = useState(null);

  // --- AUTH HANDLER ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginData.username === 'rishi' && loginData.password === 'rishi123') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid Username or Password');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ username: '', password: '' });
    setShowPassword(false);
    setView('home');
  };

  // --- BUSINESS HANDLERS ---
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchParams.source === searchParams.dest) {
      alert("Source and Destination cannot be the same.");
      return;
    }
    const results = TRAINS_DB.filter(
      t => t.source === searchParams.source && t.dest === searchParams.dest
    );
    setSearchResults(results);
    setView('search');
  };

  const initBooking = (train) => {
    setSelectedTrain(train);
    setView('booking');
  };

  const confirmBooking = (e) => {
    e.preventDefault();
    const newPnr = 'PNR' + Math.floor(100000 + Math.random() * 900000);
    const newBooking = {
      pnr: newPnr,
      train: selectedTrain,
      passenger: passengerDetails,
      date: searchParams.date,
      status: 'Confirmed'
    };
    setBookings([...bookings, newBooking]);
    setPnrResult(newBooking);
    setView('success');
  };

  const checkPnr = (e) => {
    e.preventDefault();
    const found = bookings.find(b => b.pnr === pnrSearch);
    setPnrResult(found || 'NOT_FOUND');
    setView('pnr');
  };

  // --- VIEWS ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-blue-800 p-3 rounded-full text-white mb-4">
              <Train size={32} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">RailConnect Login</h1>
            <p className="text-gray-500 text-sm">Please enter your credentials to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                  type="text"
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="rishi"
                  value={loginData.username}
                  onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                  type={showPassword ? "text" : "password"}
                  className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="••••••••"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-blue-600 transition"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {loginError && <p className="text-red-500 text-sm text-center">{loginError}</p>}

            <button type="submit" className="w-full bg-blue-800 hover:bg-blue-900 text-white font-bold py-3 rounded-lg transition duration-200 shadow-md">
              Sign In
            </button>
          </form>
          <div className="mt-6 text-center text-xs text-gray-400">
            Use rishi / rishi123
          </div>
        </div>
      </div>
    );
  }

  const Navbar = () => (
    <nav className="bg-blue-800 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('home')}>
          <Train size={28} />
          <span className="text-xl font-bold tracking-wide">RailConnect India</span>
        </div>
        <div className="flex items-center space-x-6">
          <button onClick={() => setView('home')} className="hover:text-blue-200 transition text-sm sm:text-base">Book Tickets</button>
          <button onClick={() => { setPnrResult(null); setView('pnr'); }} className="hover:text-blue-200 transition text-sm sm:text-base">PNR Status</button>
          <button onClick={handleLogout} className="bg-blue-700 hover:bg-red-600 px-3 py-1 rounded transition text-sm">Logout</button>
        </div>
      </div>
    </nav>
  );

  const HomeView = () => (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-lg-lg max-w-lg border border-gray-100">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Find Your Train</h2>
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-600">From</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
              <select 
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white"
                value={searchParams.source}
                onChange={(e) => setSearchParams({...searchParams, source: e.target.value})}
                required
              >
                <option value="">Select Source</option>
                {STATIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-600">To</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
              <select 
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                value={searchParams.dest}
                onChange={(e) => setSearchParams({...searchParams, dest: e.target.value})}
                required
              >
                <option value="">Select Destination</option>
                {STATIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-600">Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 text-gray-400" size={18} />
              <input 
                type="date" 
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={searchParams.date}
                onChange={(e) => setSearchParams({...searchParams, date: e.target.value})}
                required
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-200 shadow-md flex items-center justify-center space-x-2">
            <Search size={20} />
            <span>Search Trains</span>
          </button>
        </form>
      </div>
    </div>
  );

  const SearchResultsView = () => (
    <div className="container mx-auto p-6 max-w-4xl">
      <button onClick={() => setView('home')} className="mb-4 text-blue-600 hover:underline flex items-center">
        &larr; Back to Search
      </button>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Trains from {searchParams.source} to {searchParams.dest}
      </h2>
      
      {searchResults.length === 0 ? (
        <div className="bg-yellow-50 text-yellow-800 p-6 rounded-lg text-center">
          No trains found for this route. Try changing stations.
        </div>
      ) : (
        <div className="space-y-4">
          {searchResults.map(train => (
            <div key={train.id} className="bg-white p-6 rounded-xl shadow-md flex flex-col md:flex-row justify-between items-center border border-gray-100 hover:shadow-lg transition">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-bold text-blue-800">{train.name} <span className="text-sm font-normal text-gray-500">#{train.id}</span></h3>
                <div className="flex items-center text-gray-600 mt-2 space-x-4">
                  <div className="flex items-center"><Clock size={16} className="mr-1"/> {train.time}</div>
                  <div className="flex items-center"><Ticket size={16} className="mr-1"/> {train.seats} Seats</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-800 mb-2">₹{train.price}</div>
                <button 
                  onClick={() => initBooking(train)}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const BookingView = () => (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Complete Booking</h2>
        <p className="text-gray-500 mb-6">{selectedTrain.name} • {searchParams.date}</p>
        
        <form onSubmit={confirmBooking} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-600">Passenger Name</label>
            <div className="relative mt-1">
              <User className="absolute left-3 top-3 text-gray-400" size={18} />
              <input 
                type="text" 
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="Ex: Rajesh Kumar"
                value={passengerDetails.name}
                onChange={(e) => setPassengerDetails({...passengerDetails, name: e.target.value})}
                required
              />
            </div>
          </div>
          
          <div className="flex space-x-4">
            <div className="w-1/2">
              <label className="text-sm font-medium text-gray-600">Age</label>
              <input 
                type="number" 
                className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                value={passengerDetails.age}
                onChange={(e) => setPassengerDetails({...passengerDetails, age: e.target.value})}
                required
              />
            </div>
            <div className="w-1/2">
              <label className="text-sm font-medium text-gray-600">Gender</label>
              <select 
                className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white"
                value={passengerDetails.gender}
                onChange={(e) => setPassengerDetails({...passengerDetails, gender: e.target.value})}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 mt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600">Total Fare</span>
              <span className="text-2xl font-bold text-gray-800">₹{selectedTrain.price}</span>
            </div>
            <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition duration-200 shadow-md flex items-center justify-center space-x-2">
              <CreditCard size={20} />
              <span>Pay & Confirm</span>
            </button>
          </div>
          <button type="button" onClick={() => setView('search')} className="w-full text-gray-500 text-sm hover:underline text-center">
            Cancel
          </button>
        </form>
      </div>
    </div>
  );

  const SuccessView = () => (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center border-t-4 border-green-500">
        <div className="flex justify-center mb-4">
          <CheckCircle className="text-green-500" size={64} />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
        <p className="text-gray-500 mb-6">Your ticket has been successfully booked.</p>
        
        <div className="bg-gray-50 p-4 rounded-lg mb-6 text-left space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">PNR Number:</span>
            <span className="font-bold text-gray-800 font-mono">{pnrResult.pnr}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Train:</span>
            <span className="font-bold text-gray-800">{pnrResult.train.name}</span>
          </div>
           <div className="flex justify-between">
            <span className="text-gray-600">Passenger:</span>
            <span className="font-bold text-gray-800">{pnrResult.passenger.name}</span>
          </div>
        </div>

        <button onClick={() => setView('home')} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition">
          Book Another Ticket
        </button>
      </div>
    </div>
  );

  const PnrView = () => (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Check PNR Status</h2>
        <form onSubmit={checkPnr} className="flex space-x-2 mb-8">
          <input 
            type="text" 
            placeholder="Enter PNR Number" 
            className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={pnrSearch}
            onChange={(e) => setPnrSearch(e.target.value)}
          />
          <button type="submit" className="bg-blue-600 text-white px-6 rounded-lg font-bold hover:bg-blue-700 transition">
            Check
          </button>
        </form>

        {pnrResult && pnrResult !== 'NOT_FOUND' && (
           <div className="bg-green-50 border border-green-200 p-6 rounded-xl">
             <div className="flex items-center space-x-3 mb-4">
                <Train className="text-green-700" size={24}/>
                <h3 className="text-lg font-bold text-green-800">Booking Details</h3>
             </div>
             <div className="space-y-2 text-sm text-gray-700">
               <p><strong>PNR:</strong> {pnrResult.pnr}</p>
               <p><strong>Train:</strong> {pnrResult.train.name}</p>
               <p><strong>Date:</strong> {pnrResult.date}</p>
               <p><strong>Passenger:</strong> {pnrResult.passenger.name}</p>
               <p><strong>Status:</strong> <span className="bg-green-200 text-green-800 px-2 py-0.5 rounded text-xs font-bold">{pnrResult.status}</span></p>
             </div>
           </div>
        )}

        {pnrResult === 'NOT_FOUND' && (
          <div className="bg-red-50 text-red-800 p-4 rounded-lg text-center">
            PNR not found. Please check the number.
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar />
      <div className="container mx-auto">
        {view === 'home' && <HomeView />}
        {view === 'search' && <SearchResultsView />}
        {view === 'booking' && <BookingView />}
        {view === 'success' && <SuccessView />}
        {view === 'pnr' && <PnrView />}
      </div>
    </div>
  );
};

export default App;