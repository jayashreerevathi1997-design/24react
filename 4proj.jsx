import React, { useState, useEffect, useRef } from 'react';

// ============================================
// PROJECT 1: Welcome Message Component
// ============================================
const WelcomeMessage = () => {
  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h1>Welcome to React!</h1>
      <p>This is your first React component.</p>
    </div>
  );
};

// ============================================
// PROJECT 2: Profile Card Component
// ============================================
const ProfileCard = () => {
  const profile = {
    name: 'John Doe',
    role: 'Full Stack Developer',
    image: 'https://via.placeholder.com/150'
  };

  return (
    <div style={{
      width: '300px',
      margin: '20px auto',
      padding: '20px',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
      textAlign: 'center'
    }}>
      <img
        src={profile.image}
        alt={profile.name}
        style={{ borderRadius: '50%', width: '100px', height: '100px' }}
      />
      <h2>{profile.name}</h2>
      <p style={{ color: '#666' }}>{profile.role}</p>
    </div>
  );
};

// ============================================
// PROJECT 3: Counter App
// ============================================
const CounterApp = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)} style={btnStyle}>Increment</button>
      <button onClick={() => setCount(count - 1)} style={btnStyle}>Decrement</button>
    </div>
  );
};

// ============================================
// PROJECT 4: Today's Date Display
// ============================================
const TodaysDate = () => {
  const today = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Today's Date</h2>
      <p style={{ fontSize: '24px', color: '#333' }}>
        {today.toLocaleDateString('en-US', options)}
      </p>
      <p>Time: {today.toLocaleTimeString()}</p>
    </div>
  );
};

// ============================================
// PROJECT 5: Toggle Button (ON/OFF)
// ============================================
const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Toggle Switch</h2>
      <button
        onClick={() => setIsOn(!isOn)}
        style={{
          ...btnStyle,
          backgroundColor: isOn ? '#4CAF50' : '#f44336',
          width: '100px'
        }}
      >
        {isOn ? 'ON' : 'OFF'}
      </button>
    </div>
  );
};

// ============================================
// PROJECT 6: Input Field Display
// ============================================
const InputDisplay = () => {
  const [text, setText] = useState('');

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Type Something</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
        style={inputStyle}
      />
      <p style={{ fontSize: '20px', marginTop: '20px' }}>
        You typed: <strong>{text}</strong>
      </p>
    </div>
  );
};

// ============================================
// PROJECT 7: Color Switcher
// ============================================
const ColorSwitcher = () => {
  const [bgColor, setBgColor] = useState('#fff');

  return (
    <div style={{
      textAlign: 'center',
      padding: '40px',
      backgroundColor: bgColor,
      minHeight: '200px',
      transition: 'background-color 0.3s'
    }}>
      <h2>Color Switcher</h2>
      <button onClick={() => setBgColor('#ff6b6b')} style={{...btnStyle, backgroundColor: '#ff6b6b'}}>Red</button>
      <button onClick={() => setBgColor('#51cf66')} style={{...btnStyle, backgroundColor: '#51cf66'}}>Green</button>
      <button onClick={() => setBgColor('#339af0')} style={{...btnStyle, backgroundColor: '#339af0'}}>Blue</button>
    </div>
  );
};

// ============================================
// PROJECT 8: Fruits List with Map
// ============================================
const FruitsList = () => {
  const fruits = ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes', 'Strawberry'];

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Fruits List</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {fruits.map((fruit, index) => (
          <li key={index} style={{ padding: '10px', fontSize: '18px' }}>
            🍎 {fruit}
          </li>
        ))}
      </ul>
    </div>
  );
};

// ============================================
// PROJECT 9: Boolean State Text
// ============================================
const BooleanText = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>User Status</h2>
      {isLoggedIn ? (
        <p style={{ color: 'green', fontSize: '20px' }}>Welcome back, User!</p>
      ) : (
        <p style={{ color: 'red', fontSize: '20px' }}>Please log in to continue.</p>
      )}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)} style={btnStyle}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>
    </div>
  );
};

// ============================================
// PROJECT 10: Click Counter
// ============================================
const ClickCounter = () => {
  const [clicks, setClicks] = useState(0);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Click Counter</h2>
      <p style={{ fontSize: '48px', fontWeight: 'bold' }}>{clicks}</p>
      <button onClick={() => setClicks(clicks + 1)} style={btnStyle}>
        Click Me!
      </button>
      <button onClick={() => setClicks(0)} style={{...btnStyle, backgroundColor: '#666'}}>
        Reset
      </button>
    </div>
  );
};

// ============================================
// PROJECT 11: Reusable Button Component
// ============================================
const ReusableButton = ({ text, onClick, color = '#007bff' }) => (
  <button onClick={onClick} style={{...btnStyle, backgroundColor: color}}>
    {text}
  </button>
);

const ReusableButtonDemo = () => {
  const [message, setMessage] = useState('Click a button!');

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Reusable Buttons</h2>
      <p>{message}</p>
      <ReusableButton text="Save" onClick={() => setMessage('Saved!')} color="#4CAF50" />
      <ReusableButton text="Delete" onClick={() => setMessage('Deleted!')} color="#f44336" />
      <ReusableButton text="Update" onClick={() => setMessage('Updated!')} color="#2196F3" />
    </div>
  );
};

// ============================================
// PROJECT 12: Checkbox Warning
// ============================================
const CheckboxWarning = () => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Checkbox Warning</h2>
      <label style={{ fontSize: '18px', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(e) => setIsChecked(e.target.checked)}
          style={{ marginRight: '10px', transform: 'scale(1.5)' }}
        />
        I agree to the terms and conditions
      </label>
      {isChecked && (
        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#fff3cd',
          border: '1px solid #ffc107',
          borderRadius: '5px'
        }}>
          ⚠️ Warning: You have agreed to share your data!
        </div>
      )}
    </div>
  );
};

// ============================================
// PROJECT 13: Age Update Component
// ============================================
const AgeUpdate = () => {
  const [age, setAge] = useState(25);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Age Tracker</h2>
      <p style={{ fontSize: '24px' }}>Current Age: <strong>{age}</strong></p>
      <button onClick={() => setAge(age + 1)} style={btnStyle}>Birthday! 🎂</button>
      <button onClick={() => setAge(25)} style={{...btnStyle, backgroundColor: '#666'}}>Reset Age</button>
    </div>
  );
};

// ============================================
// PROJECT 14: Like Button
// ============================================
const LikeButton = () => {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Like Button</h2>
      <button
        onClick={handleLike}
        style={{
          ...btnStyle,
          backgroundColor: liked ? '#e91e63' : '#ccc',
          fontSize: '24px'
        }}
      >
        {liked ? '❤️' : '🤍'} {likes}
      </button>
    </div>
  );
};

// ============================================
// PROJECT 15: Header & Footer Components
// ============================================
const Header = () => (
  <header style={{
    backgroundColor: '#333',
    color: '#fff',
    padding: '20px',
    textAlign: 'center'
  }}>
    <h1>My Website</h1>
    <nav>
      <a href="#" style={{ color: '#fff', margin: '0 15px' }}>Home</a>
      <a href="#" style={{ color: '#fff', margin: '0 15px' }}>About</a>
      <a href="#" style={{ color: '#fff', margin: '0 15px' }}>Contact</a>
    </nav>
  </header>
);

const Footer = () => (
  <footer style={{
    backgroundColor: '#333',
    color: '#fff',
    padding: '20px',
    textAlign: 'center'
  }}>
    <p>© 2024 My Website. All rights reserved.</p>
  </footer>
);

const HeaderFooterDemo = () => (
  <div>
    <Header />
    <main style={{ padding: '40px', minHeight: '200px', textAlign: 'center' }}>
      <h2>Main Content Area</h2>
      <p>This is the main content between header and footer.</p>
    </main>
    <Footer />
  </div>
);

// ============================================
// PROJECT 16: Conditional Image Display
// ============================================
const ConditionalImage = () => {
  const [showImage, setShowImage] = useState(false);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Conditional Image</h2>
      <button onClick={() => setShowImage(!showImage)} style={btnStyle}>
        {showImage ? 'Hide Image' : 'Show Image'}
      </button>
      {showImage && (
        <div style={{ marginTop: '20px' }}>
          <img
            src="https://via.placeholder.com/300x200"
            alt="Placeholder"
            style={{ borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }}
          />
        </div>
      )}
    </div>
  );
};

// ============================================
// PROJECT 17: Time-based Greeting
// ============================================
const GreetingApp = () => {
  const hour = new Date().getHours();
  let greeting, emoji;

  if (hour < 12) {
    greeting = 'Good Morning';
    emoji = '🌅';
  } else if (hour < 17) {
    greeting = 'Good Afternoon';
    emoji = '☀️';
  } else if (hour < 21) {
    greeting = 'Good Evening';
    emoji = '🌆';
  } else {
    greeting = 'Good Night';
    emoji = '🌙';
  }

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h1>{emoji} {greeting}!</h1>
      <p>Current time: {new Date().toLocaleTimeString()}</p>
    </div>
  );
};

// ============================================
// PROJECT 18: Students List
// ============================================
const StudentsList = () => {
  const students = [
    { id: 1, name: 'Alice Johnson' },
    { id: 2, name: 'Bob Smith' },
    { id: 3, name: 'Charlie Brown' },
    { id: 4, name: 'Diana Ross' },
    { id: 5, name: 'Edward Wilson' }
  ];

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Students List</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {students.map(student => (
          <li key={student.id} style={{
            padding: '10px',
            margin: '5px auto',
            maxWidth: '300px',
            backgroundColor: '#f5f5f5',
            borderRadius: '5px'
          }}>
            👨‍🎓 {student.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

// ============================================
// PROJECT 19: Loading Component
// ============================================
const LoadingComponent = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Loading Demo</h2>
      {isLoading ? (
        <div>
          <div style={{
            width: '50px',
            height: '50px',
            border: '5px solid #f3f3f3',
            borderTop: '5px solid #3498db',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '20px auto'
          }} />
          <p>Loading...</p>
        </div>
      ) : (
        <p style={{ fontSize: '20px', color: '#4CAF50' }}>Content loaded successfully!</p>
      )}
      <button onClick={() => setIsLoading(true)} style={btnStyle}>Reload</button>
    </div>
  );
};

// ============================================
// PROJECT 20: Simple Calculator UI
// ============================================
const CalculatorUI = () => {
  const [display, setDisplay] = useState('0');
  const [firstNum, setFirstNum] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperator = (op) => {
    setFirstNum(parseFloat(display));
    setOperator(op);
    setNewNumber(true);
  };

  const calculate = () => {
    if (firstNum === null || operator === null) return;
    const secondNum = parseFloat(display);
    let result;
    switch (operator) {
      case '+': result = firstNum + secondNum; break;
      case '-': result = firstNum - secondNum; break;
      case '*': result = firstNum * secondNum; break;
      case '/': result = secondNum !== 0 ? firstNum / secondNum : 'Error'; break;
      default: return;
    }
    setDisplay(String(result));
    setFirstNum(null);
    setOperator(null);
    setNewNumber(true);
  };

  const clear = () => {
    setDisplay('0');
    setFirstNum(null);
    setOperator(null);
    setNewNumber(true);
  };

  const calcBtnStyle = { width: '60px', height: '60px', fontSize: '20px', margin: '5px', cursor: 'pointer' };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h2>Calculator</h2>
      <div style={{
        maxWidth: '280px',
        margin: '0 auto',
        backgroundColor: '#333',
        padding: '20px',
        borderRadius: '10px'
      }}>
        <div style={{
          backgroundColor: '#fff',
          padding: '15px',
          fontSize: '24px',
          textAlign: 'right',
          marginBottom: '10px',
          borderRadius: '5px'
        }}>
          {display}
        </div>
        <div>
          {['7','8','9','/'].map(btn => (
            <button key={btn} style={calcBtnStyle} onClick={() => btn === '/' ? handleOperator(btn) : handleNumber(btn)}>{btn}</button>
          ))}
        </div>
        <div>
          {['4','5','6','*'].map(btn => (
            <button key={btn} style={calcBtnStyle} onClick={() => btn === '*' ? handleOperator(btn) : handleNumber(btn)}>{btn}</button>
          ))}
        </div>
        <div>
          {['1','2','3','-'].map(btn => (
            <button key={btn} style={calcBtnStyle} onClick={() => btn === '-' ? handleOperator(btn) : handleNumber(btn)}>{btn}</button>
          ))}
        </div>
        <div>
          <button style={calcBtnStyle} onClick={clear}>C</button>
          <button style={calcBtnStyle} onClick={() => handleNumber('0')}>0</button>
          <button style={calcBtnStyle} onClick={calculate}>=</button>
          <button style={calcBtnStyle} onClick={() => handleOperator('+')}>+</button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// PROJECT 21: Todo List App
// ============================================
const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Todo List</h2>
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Add a todo..."
          style={inputStyle}
        />
        <button onClick={addTodo} style={btnStyle}>Add</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0, maxWidth: '400px', margin: '0 auto' }}>
        {todos.map(todo => (
          <li key={todo.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px',
            margin: '5px 0',
            backgroundColor: '#f5f5f5',
            borderRadius: '5px',
            textDecoration: todo.completed ? 'line-through' : 'none'
          }}>
            <span onClick={() => toggleTodo(todo.id)} style={{ cursor: 'pointer', flex: 1 }}>
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)} style={{...btnStyle, backgroundColor: '#f44336', padding: '5px 10px'}}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

// ============================================
// PROJECT 22: Form with Display
// ============================================
const FormDisplay = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted({ ...formData });
    setFormData({ name: '', email: '' });
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Contact Form</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: '300px', margin: '0 auto' }}>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          style={{ ...inputStyle, display: 'block', width: '100%', marginBottom: '10px' }}
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          style={{ ...inputStyle, display: 'block', width: '100%', marginBottom: '10px' }}
        />
        <button type="submit" style={btnStyle}>Submit</button>
      </form>
      {submitted && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e8f5e9', borderRadius: '5px' }}>
          <h3>Submitted Data:</h3>
          <p>Name: {submitted.name}</p>
          <p>Email: {submitted.email}</p>
        </div>
      )}
    </div>
  );
};

// ============================================
// PROJECT 23: Password Show/Hide Toggle
// ============================================
const PasswordToggle = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Password Toggle</h2>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          style={{ ...inputStyle, paddingRight: '80px' }}
        />
        <button
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: 'absolute',
            right: '5px',
            top: '50%',
            transform: 'translateY(-50%)',
            border: 'none',
            background: 'none',
            cursor: 'pointer'
          }}
        >
          {showPassword ? '🙈 Hide' : '👁️ Show'}
        </button>
      </div>
    </div>
  );
};

// ============================================
// PROJECT 24: Search Filter
// ============================================
const SearchFilter = () => {
  const products = ['iPhone', 'iPad', 'MacBook', 'Apple Watch', 'AirPods', 'iMac', 'Mac Mini'];
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(product =>
    product.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Product Search</h2>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        style={inputStyle}
      />
      <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
        {filteredProducts.map((product, index) => (
          <li key={index} style={{ padding: '10px', backgroundColor: '#f5f5f5', margin: '5px auto', maxWidth: '300px', borderRadius: '5px' }}>
            {product}
          </li>
        ))}
        {filteredProducts.length === 0 && <li>No products found</li>}
      </ul>
    </div>
  );
};

// ============================================
// PROJECT 25: Character Counter
// ============================================
const CharacterCounter = () => {
  const [text, setText] = useState('');
  const maxLength = 200;

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Character Counter</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={maxLength}
        placeholder="Type your message..."
        style={{
          width: '300px',
          height: '150px',
          padding: '10px',
          fontSize: '16px',
          borderRadius: '5px',
          border: '1px solid #ccc'
        }}
      />
      <p style={{ color: text.length >= maxLength ? 'red' : '#666' }}>
        {text.length} / {maxLength} characters
      </p>
    </div>
  );
};

// ============================================
// PROJECT 26: Login Form with Validation
// ============================================
const LoginForm = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.username) newErrors.username = 'Username is required';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      setSuccess(true);
      setErrors({});
    } else {
      setErrors(newErrors);
      setSuccess(false);
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Login Form</h2>
      {success && <p style={{ color: 'green' }}>Login successful!</p>}
      <form onSubmit={handleSubmit} style={{ maxWidth: '300px', margin: '0 auto' }}>
        <div style={{ marginBottom: '15px' }}>
          <input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            style={{ ...inputStyle, width: '100%' }}
          />
          {errors.username && <p style={{ color: 'red', fontSize: '12px' }}>{errors.username}</p>}
        </div>
        <div style={{ marginBottom: '15px' }}>
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            style={{ ...inputStyle, width: '100%' }}
          />
          {errors.password && <p style={{ color: 'red', fontSize: '12px' }}>{errors.password}</p>}
        </div>
        <button type="submit" style={btnStyle}>Login</button>
      </form>
    </div>
  );
};

// ============================================
// PROJECT 27: Theme Toggle App
// ============================================
const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  const theme = {
    backgroundColor: isDark ? '#1a1a2e' : '#ffffff',
    color: isDark ? '#ffffff' : '#333333'
  };

  return (
    <div style={{ ...theme, padding: '40px', minHeight: '300px', textAlign: 'center', transition: 'all 0.3s' }}>
      <h2>Theme Toggle</h2>
      <p>Current theme: {isDark ? 'Dark' : 'Light'}</p>
      <button
        onClick={() => setIsDark(!isDark)}
        style={{
          ...btnStyle,
          backgroundColor: isDark ? '#fff' : '#333',
          color: isDark ? '#333' : '#fff'
        }}
      >
        {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
    </div>
  );
};

// ============================================
// PROJECT 28: Dynamic Dropdown
// ============================================
const DynamicDropdown = () => {
  const [selected, setSelected] = useState('');
  const options = ['React', 'Vue', 'Angular', 'Svelte', 'Next.js'];

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Dynamic Dropdown</h2>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          borderRadius: '5px',
          border: '1px solid #ccc',
          cursor: 'pointer'
        }}
      >
        <option value="">Select a framework</option>
        {options.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      {selected && (
        <p style={{ marginTop: '20px', fontSize: '18px' }}>
          You selected: <strong>{selected}</strong>
        </p>
      )}
    </div>
  );
};

// ============================================
// PROJECT 29: Completed Items List
// ============================================
const CompletedItemsList = () => {
  const [items, setItems] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a project', completed: false },
    { id: 3, text: 'Deploy to production', completed: false },
    { id: 4, text: 'Learn hooks', completed: true }
  ]);

  const toggleComplete = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Task Completion</h2>
      <ul style={{ listStyle: 'none', padding: 0, maxWidth: '300px', margin: '0 auto' }}>
        {items.map(item => (
          <li
            key={item.id}
            onClick={() => toggleComplete(item.id)}
            style={{
              padding: '15px',
              margin: '10px 0',
              backgroundColor: item.completed ? '#e8f5e9' : '#f5f5f5',
              borderRadius: '5px',
              cursor: 'pointer',
              textDecoration: item.completed ? 'line-through' : 'none'
            }}
          >
            {item.completed ? '✅' : '⬜'} {item.text}
          </li>
        ))}
      </ul>
      <p>Completed: {items.filter(i => i.completed).length} / {items.length}</p>
    </div>
  );
};

// ============================================
// PROJECT 30: Tab Switching Interface
// ============================================
const TabInterface = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = [
    { title: 'Home', content: 'Welcome to the home tab! This is the main content area.' },
    { title: 'Profile', content: 'This is your profile section. View and edit your details here.' },
    { title: 'Settings', content: 'Customize your preferences and application settings.' }
  ];

  return (
    <div style={{ padding: '40px', maxWidth: '500px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>Tab Interface</h2>
      <div style={{ display: 'flex', borderBottom: '2px solid #ddd' }}>
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            style={{
              flex: 1,
              padding: '15px',
              border: 'none',
              backgroundColor: activeTab === index ? '#007bff' : '#f5f5f5',
              color: activeTab === index ? '#fff' : '#333',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div style={{ padding: '20px', backgroundColor: '#f9f9f9', minHeight: '100px' }}>
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

// ============================================
// PROJECT 31: Modal Popup
// ============================================
const ModalPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Modal Popup</h2>
      <button onClick={() => setIsOpen(true)} style={btnStyle}>Open Modal</button>

      {isOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: '#fff',
            padding: '30px',
            borderRadius: '10px',
            maxWidth: '400px',
            textAlign: 'center'
          }}>
            <h3>Modal Title</h3>
            <p>This is the modal content. You can put any content here!</p>
            <button onClick={() => setIsOpen(false)} style={btnStyle}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================
// PROJECT 32: Star Rating Component
// ============================================
const StarRating = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Star Rating</h2>
      <div>
        {[1, 2, 3, 4, 5].map(star => (
          <span
            key={star}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            style={{
              fontSize: '40px',
              cursor: 'pointer',
              color: star <= (hover || rating) ? '#ffc107' : '#ddd'
            }}
          >
            ★
          </span>
        ))}
      </div>
      <p style={{ marginTop: '20px' }}>
        {rating > 0 ? `You rated: ${rating} star${rating > 1 ? 's' : ''}` : 'Click to rate'}
      </p>
    </div>
  );
};

// ============================================
// PROJECT 33: Form with Reset
// ============================================
const FormWithReset = () => {
  const initialState = { name: '', email: '', message: '' };
  const [formData, setFormData] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData(initialState);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Contact Form with Reset</h2>
      {submitted && <p style={{ color: 'green' }}>Form submitted successfully!</p>}
      <form onSubmit={handleSubmit} style={{ maxWidth: '300px', margin: '0 auto' }}>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block' }}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block' }}
          required
        />
        <textarea
          placeholder="Message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block', height: '100px' }}
          required
        />
        <button type="submit" style={btnStyle}>Submit</button>
        <button type="button" onClick={() => setFormData(initialState)} style={{...btnStyle, backgroundColor: '#666'}}>Reset</button>
      </form>
    </div>
  );
};

// ============================================
// PROJECT 34: Reusable Card Component
// ============================================
const Card = ({ title, content, image, footer }) => (
  <div style={{
    width: '280px',
    margin: '10px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    display: 'inline-block',
    verticalAlign: 'top'
  }}>
    {image && <img src={image} alt={title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />}
    <div style={{ padding: '15px' }}>
      <h3 style={{ margin: '0 0 10px 0' }}>{title}</h3>
      <p style={{ color: '#666', margin: 0 }}>{content}</p>
    </div>
    {footer && <div style={{ padding: '15px', borderTop: '1px solid #eee', backgroundColor: '#f9f9f9' }}>{footer}</div>}
  </div>
);

const CardDemo = () => (
  <div style={{ textAlign: 'center', padding: '40px' }}>
    <h2>Reusable Card Component</h2>
    <div>
      <Card
        title="Card 1"
        content="This is the first card with some content."
        image="https://via.placeholder.com/300x150"
        footer={<button style={btnStyle}>Learn More</button>}
      />
      <Card
        title="Card 2"
        content="Another card demonstrating reusability."
        image="https://via.placeholder.com/300x150"
        footer={<button style={btnStyle}>View Details</button>}
      />
    </div>
  </div>
);

// ============================================
// PROJECT 35: Image Gallery
// ============================================
const ImageGallery = () => {
  const images = [
    'https://via.placeholder.com/400x300/ff6b6b/fff?text=Image+1',
    'https://via.placeholder.com/400x300/51cf66/fff?text=Image+2',
    'https://via.placeholder.com/400x300/339af0/fff?text=Image+3',
    'https://via.placeholder.com/400x300/fcc419/fff?text=Image+4',
    'https://via.placeholder.com/400x300/845ef7/fff?text=Image+5'
  ];
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % images.length);
  const prev = () => setCurrent((current - 1 + images.length) % images.length);

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Image Gallery</h2>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <img
          src={images[current]}
          alt={`Slide ${current + 1}`}
          style={{ borderRadius: '10px', maxWidth: '100%' }}
        />
        <div style={{ marginTop: '15px' }}>
          <button onClick={prev} style={btnStyle}>◀ Previous</button>
          <span style={{ margin: '0 20px' }}>{current + 1} / {images.length}</span>
          <button onClick={next} style={btnStyle}>Next ▶</button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// PROJECT 36: Re-render Counter
// ============================================
const RerenderCounter = () => {
  const renderCount = useRef(0);
  const [value, setValue] = useState('');

  renderCount.current++;

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Re-render Counter</h2>
      <p style={{ fontSize: '24px' }}>
        This component has rendered <strong>{renderCount.current}</strong> times
      </p>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type to trigger re-render"
        style={inputStyle}
      />
      <p>Typed: {value}</p>
    </div>
  );
};

// ============================================
// PROJECT 37: Auto-dismiss Notification
// ============================================
const NotificationAlert = () => {
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState('');

  const showNotification = (msg) => {
    setMessage(msg);
    setShow(true);
    setTimeout(() => setShow(false), 3000);
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Notification Alert</h2>
      <button onClick={() => showNotification('Success! Your action was completed.')} style={{...btnStyle, backgroundColor: '#4CAF50'}}>
        Show Success
      </button>
      <button onClick={() => showNotification('Warning! Please check your input.')} style={{...btnStyle, backgroundColor: '#ff9800'}}>
        Show Warning
      </button>
      <button onClick={() => showNotification('Error! Something went wrong.')} style={{...btnStyle, backgroundColor: '#f44336'}}>
        Show Error
      </button>

      {show && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          padding: '15px 25px',
          backgroundColor: '#333',
          color: '#fff',
          borderRadius: '5px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
          animation: 'fadeIn 0.3s'
        }}>
          {message}
        </div>
      )}
    </div>
  );
};

// ============================================
// PROJECT 38: Disabled Submit Until Filled
// ============================================
const DisabledSubmit = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  const isFormValid = formData.name && formData.email && formData.phone;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Form with Disabled Submit</h2>
      {submitted ? (
        <p style={{ color: 'green' }}>Form submitted successfully!</p>
      ) : (
        <form onSubmit={handleSubmit} style={{ maxWidth: '300px', margin: '0 auto' }}>
          <input
            type="text"
            placeholder="Name *"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block' }}
          />
          <input
            type="email"
            placeholder="Email *"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block' }}
          />
          <input
            type="tel"
            placeholder="Phone *"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block' }}
          />
          <button
            type="submit"
            disabled={!isFormValid}
            style={{
              ...btnStyle,
              backgroundColor: isFormValid ? '#007bff' : '#ccc',
              cursor: isFormValid ? 'pointer' : 'not-allowed'
            }}
          >
            Submit
          </button>
          {!isFormValid && <p style={{ color: '#666', fontSize: '12px' }}>* All fields are required</p>}
        </form>
      )}
    </div>
  );
};

// ============================================
// PROJECT 39: FAQ Accordion
// ============================================
const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { question: 'What is React?', answer: 'React is a JavaScript library for building user interfaces, particularly single-page applications.' },
    { question: 'What are React Hooks?', answer: 'Hooks are functions that let you use state and other React features without writing a class component.' },
    { question: 'What is JSX?', answer: 'JSX is a syntax extension for JavaScript that looks similar to HTML and is used with React to describe the UI.' },
    { question: 'What is Virtual DOM?', answer: 'The Virtual DOM is a lightweight copy of the actual DOM that React uses to optimize updates and rendering.' }
  ];

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>FAQ Accordion</h2>
      {faqs.map((faq, index) => (
        <div key={index} style={{ marginBottom: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            style={{
              width: '100%',
              padding: '15px',
              textAlign: 'left',
              border: 'none',
              backgroundColor: openIndex === index ? '#007bff' : '#f5f5f5',
              color: openIndex === index ? '#fff' : '#333',
              cursor: 'pointer',
              fontSize: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            {faq.question}
            <span>{openIndex === index ? '−' : '+'}</span>
          </button>
          {openIndex === index && (
            <div style={{ padding: '15px', backgroundColor: '#fff' }}>
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

// ============================================
// PROJECT 40: Dropdown Menu
// ============================================
const DropdownMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState('Select an option');

  const options = ['Profile', 'Settings', 'Help', 'Logout'];

  const handleSelect = (option) => {
    setSelected(option);
    setIsOpen(false);
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Dropdown Menu</h2>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            ...btnStyle,
            width: '200px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          {selected}
          <span>{isOpen ? '▲' : '▼'}</span>
        </button>
        {isOpen && (
          <ul style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            listStyle: 'none',
            padding: 0,
            margin: 0,
            backgroundColor: '#fff',
            border: '1px solid #ddd',
            borderRadius: '5px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            zIndex: 10
          }}>
            {options.map(option => (
              <li
                key={option}
                onClick={() => handleSelect(option)}
                style={{
                  padding: '10px 15px',
                  cursor: 'pointer',
                  borderBottom: '1px solid #eee'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#fff'}
              >
                {option}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

// ============================================
// PROJECT 41: Notes App
// ============================================
const NotesApp = () => {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState('');

  const addNote = () => {
    if (input.trim()) {
      setNotes([...notes, { id: Date.now(), text: input, date: new Date().toLocaleString() }]);
      setInput('');
    }
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div style={{ padding: '40px', maxWidth: '500px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>Notes App</h2>
      <div style={{ display: 'flex', marginBottom: '20px' }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write a note..."
          style={{ ...inputStyle, flex: 1, height: '80px', resize: 'none' }}
        />
        <button onClick={addNote} style={{ ...btnStyle, marginLeft: '10px', height: '80px' }}>Add Note</button>
      </div>
      <div>
        {notes.map(note => (
          <div key={note.id} style={{
            padding: '15px',
            marginBottom: '10px',
            backgroundColor: '#fffbcc',
            borderRadius: '5px',
            position: 'relative'
          }}>
            <button
              onClick={() => deleteNote(note.id)}
              style={{
                position: 'absolute',
                top: '5px',
                right: '5px',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                fontSize: '18px'
              }}
            >
              ×
            </button>
            <p style={{ margin: '0 0 10px 0' }}>{note.text}</p>
            <small style={{ color: '#666' }}>{note.date}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// PROJECT 42: Shopping Cart UI
// ============================================
const ShoppingCart = () => {
  const [cart, setCart] = useState([
    { id: 1, name: 'Product 1', price: 29.99, quantity: 1 },
    { id: 2, name: 'Product 2', price: 49.99, quantity: 2 },
    { id: 3, name: 'Product 3', price: 19.99, quantity: 1 }
  ]);

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
    ).filter(item => item.quantity > 0));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ padding: '40px', maxWidth: '500px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>Shopping Cart</h2>
      {cart.map(item => (
        <div key={item.id} style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '15px',
          marginBottom: '10px',
          backgroundColor: '#f5f5f5',
          borderRadius: '5px'
        }}>
          <div>
            <h4 style={{ margin: 0 }}>{item.name}</h4>
            <p style={{ margin: '5px 0', color: '#666' }}>${item.price.toFixed(2)}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <button onClick={() => updateQuantity(item.id, -1)} style={{ ...btnStyle, padding: '5px 10px' }}>-</button>
            <span style={{ margin: '0 15px', fontSize: '18px' }}>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, 1)} style={{ ...btnStyle, padding: '5px 10px' }}>+</button>
          </div>
        </div>
      ))}
      <div style={{ textAlign: 'right', fontSize: '20px', marginTop: '20px', padding: '15px', backgroundColor: '#e8f5e9', borderRadius: '5px' }}>
        <strong>Total: ${total.toFixed(2)}</strong>
      </div>
    </div>
  );
};

// ============================================
// PROJECT 43: BMI Calculator
// ============================================
const BMICalculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);

  const calculateBMI = (e) => {
    e.preventDefault();
    if (height && weight) {
      const heightInMeters = height / 100;
      const calculatedBMI = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(calculatedBMI);
    }
  };

  const getBMICategory = () => {
    if (bmi < 18.5) return { text: 'Underweight', color: '#339af0' };
    if (bmi < 25) return { text: 'Normal', color: '#51cf66' };
    if (bmi < 30) return { text: 'Overweight', color: '#fcc419' };
    return { text: 'Obese', color: '#ff6b6b' };
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>BMI Calculator</h2>
      <form onSubmit={calculateBMI} style={{ maxWidth: '300px', margin: '0 auto' }}>
        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block' }}
          required
        />
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block' }}
          required
        />
        <button type="submit" style={btnStyle}>Calculate BMI</button>
      </form>
      {bmi && (
        <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '10px' }}>
          <p style={{ fontSize: '36px', margin: '0' }}>{bmi}</p>
          <p style={{ color: getBMICategory().color, fontSize: '20px', fontWeight: 'bold' }}>
            {getBMICategory().text}
          </p>
        </div>
      )}
    </div>
  );
};

// ============================================
// PROJECT 44: Weather UI Layout
// ============================================
const WeatherUI = () => {
  const weather = {
    city: 'San Francisco',
    temp: 22,
    condition: 'Partly Cloudy',
    humidity: 65,
    wind: 12,
    icon: '⛅'
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Weather App</h2>
      <div style={{
        maxWidth: '350px',
        margin: '0 auto',
        padding: '30px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '20px',
        color: '#fff'
      }}>
        <h3 style={{ margin: '0 0 10px 0' }}>{weather.city}</h3>
        <div style={{ fontSize: '80px', margin: '20px 0' }}>{weather.icon}</div>
        <p style={{ fontSize: '48px', margin: '0' }}>{weather.temp}°C</p>
        <p style={{ fontSize: '20px', margin: '10px 0' }}>{weather.condition}</p>
        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '20px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.3)' }}>
          <div>
            <p style={{ margin: 0, opacity: 0.8 }}>Humidity</p>
            <p style={{ margin: 0, fontSize: '20px' }}>{weather.humidity}%</p>
          </div>
          <div>
            <p style={{ margin: 0, opacity: 0.8 }}>Wind</p>
            <p style={{ margin: 0, fontSize: '20px' }}>{weather.wind} km/h</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// PROJECT 45: Timer App
// ============================================
const TimerApp = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const reset = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Timer App</h2>
      <p style={{ fontSize: '60px', fontFamily: 'monospace', margin: '20px 0' }}>
        {formatTime(time)}
      </p>
      <button
        onClick={() => setIsRunning(!isRunning)}
        style={{...btnStyle, backgroundColor: isRunning ? '#f44336' : '#4CAF50'}}
      >
        {isRunning ? 'Stop' : 'Start'}
      </button>
      <button onClick={reset} style={{...btnStyle, backgroundColor: '#666'}}>Reset</button>
    </div>
  );
};

// ============================================
// PROJECT 46: Form Wizard (2 Steps)
// ============================================
const FormWizard = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: ''
  });

  const handleSubmit = () => {
    alert('Form submitted!\n' + JSON.stringify(formData, null, 2));
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Form Wizard</h2>
      <div style={{ marginBottom: '20px' }}>
        <span style={{ padding: '10px 20px', backgroundColor: step === 1 ? '#007bff' : '#ccc', color: '#fff', borderRadius: '20px', margin: '0 5px' }}>Step 1</span>
        <span style={{ padding: '10px 20px', backgroundColor: step === 2 ? '#007bff' : '#ccc', color: '#fff', borderRadius: '20px', margin: '0 5px' }}>Step 2</span>
      </div>

      <div style={{ maxWidth: '300px', margin: '0 auto' }}>
        {step === 1 ? (
          <>
            <h3>Personal Info</h3>
            <input
              type="text"
              placeholder="First Name"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block' }}
            />
            <input
              type="text"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block' }}
            />
            <button onClick={() => setStep(2)} style={btnStyle}>Next →</button>
          </>
        ) : (
          <>
            <h3>Contact Info</h3>
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block' }}
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              style={{ ...inputStyle, width: '100%', marginBottom: '10px', display: 'block' }}
            />
            <button onClick={() => setStep(1)} style={{...btnStyle, backgroundColor: '#666'}}>← Back</button>
            <button onClick={handleSubmit} style={{...btnStyle, backgroundColor: '#4CAF50'}}>Submit</button>
          </>
        )}
      </div>
    </div>
  );
};

// ============================================
// PROJECT 47: Feedback Form with Emoji
// ============================================
const FeedbackForm = () => {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const emojis = [
    { id: 1, icon: '😞', label: 'Very Bad' },
    { id: 2, icon: '😐', label: 'Bad' },
    { id: 3, icon: '🙂', label: 'Okay' },
    { id: 4, icon: '😊', label: 'Good' },
    { id: 5, icon: '😍', label: 'Excellent' }
  ];

  const handleSubmit = () => {
    if (selected) {
      setSubmitted(true);
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Feedback Form</h2>
      {submitted ? (
        <div>
          <p style={{ fontSize: '60px' }}>{emojis.find(e => e.id === selected)?.icon}</p>
          <p style={{ fontSize: '20px' }}>Thank you for your feedback!</p>
          <button onClick={() => { setSubmitted(false); setSelected(null); }} style={btnStyle}>
            Give Another Feedback
          </button>
        </div>
      ) : (
        <>
          <p>How was your experience?</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', margin: '20px 0' }}>
            {emojis.map(emoji => (
              <div
                key={emoji.id}
                onClick={() => setSelected(emoji.id)}
                style={{
                  fontSize: '40px',
                  cursor: 'pointer',
                  opacity: selected === emoji.id ? 1 : 0.5,
                  transform: selected === emoji.id ? 'scale(1.2)' : 'scale(1)',
                  transition: 'all 0.2s'
                }}
              >
                {emoji.icon}
              </div>
            ))}
          </div>
          {selected && <p>{emojis.find(e => e.id === selected)?.label}</p>}
          <button onClick={handleSubmit} disabled={!selected} style={{...btnStyle, opacity: selected ? 1 : 0.5}}>
            Submit Feedback
          </button>
        </>
      )}
    </div>
  );
};

// ============================================
// PROJECT 48: Simple Dashboard
// ============================================
const Dashboard = () => {
  const stats = [
    { title: 'Total Users', value: '12,345', icon: '👥', color: '#667eea' },
    { title: 'Revenue', value: '$45,678', icon: '💰', color: '#51cf66' },
    { title: 'Orders', value: '1,234', icon: '📦', color: '#fcc419' },
    { title: 'Growth', value: '+23%', icon: '📈', color: '#ff6b6b' }
  ];

  return (
    <div style={{ padding: '40px' }}>
      <h2 style={{ textAlign: 'center' }}>Dashboard</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
        {stats.map((stat, index) => (
          <div key={index} style={{
            width: '200px',
            padding: '20px',
            backgroundColor: '#fff',
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            borderLeft: `4px solid ${stat.color}`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>{stat.title}</p>
                <p style={{ margin: '10px 0 0 0', fontSize: '28px', fontWeight: 'bold' }}>{stat.value}</p>
              </div>
              <span style={{ fontSize: '40px' }}>{stat.icon}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================
// PROJECT 49: Quiz App
// ============================================
const QuizApp = () => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const question = {
    text: 'What is the capital of France?',
    options: ['London', 'Berlin', 'Paris', 'Madrid'],
    correctAnswer: 2
  };

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      setShowResult(true);
    }
  };

  const reset = () => {
    setSelectedAnswer(null);
    setShowResult(false);
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>Quiz App</h2>
      <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '10px' }}>
        <h3>{question.text}</h3>
        <div>
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => !showResult && setSelectedAnswer(index)}
              style={{
                display: 'block',
                width: '100%',
                padding: '15px',
                margin: '10px 0',
                border: '2px solid',
                borderColor: showResult
                  ? index === question.correctAnswer
                    ? '#4CAF50'
                    : selectedAnswer === index
                      ? '#f44336'
                      : '#ddd'
                  : selectedAnswer === index
                    ? '#007bff'
                    : '#ddd',
                borderRadius: '5px',
                backgroundColor: showResult
                  ? index === question.correctAnswer
                    ? '#e8f5e9'
                    : selectedAnswer === index
                      ? '#ffebee'
                      : '#fff'
                  : selectedAnswer === index
                    ? '#e3f2fd'
                    : '#fff',
                cursor: showResult ? 'default' : 'pointer',
                fontSize: '16px'
              }}
            >
              {option}
            </button>
          ))}
        </div>
        {!showResult ? (
          <button onClick={handleSubmit} disabled={selectedAnswer === null} style={{...btnStyle, marginTop: '20px'}}>
            Submit Answer
          </button>
        ) : (
          <div style={{ marginTop: '20px' }}>
            <p style={{
              color: selectedAnswer === question.correctAnswer ? '#4CAF50' : '#f44336',
              fontSize: '20px',
              fontWeight: 'bold'
            }}>
              {selectedAnswer === question.correctAnswer ? '✓ Correct!' : '✗ Wrong!'}
            </p>
            <button onClick={reset} style={btnStyle}>Try Again</button>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================
// PROJECT 50: Layout with Sidebar
// ============================================
const LayoutComponent = () => {
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const menuItems = ['Dashboard', 'Users', 'Products', 'Settings', 'Help'];

  return (
    <div style={{ display: 'flex', minHeight: '400px' }}>
      <aside style={{
        width: '200px',
        backgroundColor: '#1a1a2e',
        color: '#fff',
        padding: '20px 0'
      }}>
        <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>My App</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {menuItems.map(item => (
            <li
              key={item}
              onClick={() => setActiveMenu(item)}
              style={{
                padding: '15px 20px',
                cursor: 'pointer',
                backgroundColor: activeMenu === item ? '#16213e' : 'transparent',
                borderLeft: activeMenu === item ? '3px solid #007bff' : '3px solid transparent'
              }}
            >
              {item}
            </li>
          ))}
        </ul>
      </aside>
      <main style={{ flex: 1, padding: '20px', backgroundColor: '#f5f5f5' }}>
        <h2>{activeMenu}</h2>
        <p>This is the {activeMenu.toLowerCase()} content area.</p>
        <p>Click on sidebar items to navigate between sections.</p>
      </main>
    </div>
  );
};

// ============================================
// SHARED STYLES
// ============================================
const btnStyle = {
  padding: '10px 20px',
  fontSize: '16px',
  backgroundColor: '#007bff',
  color: '#fff',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  margin: '5px'
};

const inputStyle = {
  padding: '10px 15px',
  fontSize: '16px',
  border: '1px solid #ccc',
  borderRadius: '5px'
};

// ============================================
// MAIN APP WITH NAVIGATION
// ============================================
const projects = [
  { id: 1, name: 'Welcome Message', component: WelcomeMessage },
  { id: 2, name: 'Profile Card', component: ProfileCard },
  { id: 3, name: 'Counter App', component: CounterApp },
  { id: 4, name: 'Today\'s Date', component: TodaysDate },
  { id: 5, name: 'Toggle Button', component: ToggleButton },
  { id: 6, name: 'Input Display', component: InputDisplay },
  { id: 7, name: 'Color Switcher', component: ColorSwitcher },
  { id: 8, name: 'Fruits List', component: FruitsList },
  { id: 9, name: 'Boolean Text', component: BooleanText },
  { id: 10, name: 'Click Counter', component: ClickCounter },
  { id: 11, name: 'Reusable Button', component: ReusableButtonDemo },
  { id: 12, name: 'Checkbox Warning', component: CheckboxWarning },
  { id: 13, name: 'Age Update', component: AgeUpdate },
  { id: 14, name: 'Like Button', component: LikeButton },
  { id: 15, name: 'Header & Footer', component: HeaderFooterDemo },
  { id: 16, name: 'Conditional Image', component: ConditionalImage },
  { id: 17, name: 'Greeting App', component: GreetingApp },
  { id: 18, name: 'Students List', component: StudentsList },
  { id: 19, name: 'Loading Component', component: LoadingComponent },
  { id: 20, name: 'Calculator', component: CalculatorUI },
  { id: 21, name: 'Todo List', component: TodoList },
  { id: 22, name: 'Form Display', component: FormDisplay },
  { id: 23, name: 'Password Toggle', component: PasswordToggle },
  { id: 24, name: 'Search Filter', component: SearchFilter },
  { id: 25, name: 'Character Counter', component: CharacterCounter },
  { id: 26, name: 'Login Form', component: LoginForm },
  { id: 27, name: 'Theme Toggle', component: ThemeToggle },
  { id: 28, name: 'Dynamic Dropdown', component: DynamicDropdown },
  { id: 29, name: 'Completed Items', component: CompletedItemsList },
  { id: 30, name: 'Tab Interface', component: TabInterface },
  { id: 31, name: 'Modal Popup', component: ModalPopup },
  { id: 32, name: 'Star Rating', component: StarRating },
  { id: 33, name: 'Form with Reset', component: FormWithReset },
  { id: 34, name: 'Card Component', component: CardDemo },
  { id: 35, name: 'Image Gallery', component: ImageGallery },
  { id: 36, name: 'Re-render Counter', component: RerenderCounter },
  { id: 37, name: 'Notification Alert', component: NotificationAlert },
  { id: 38, name: 'Disabled Submit', component: DisabledSubmit },
  { id: 39, name: 'FAQ Accordion', component: FAQAccordion },
  { id: 40, name: 'Dropdown Menu', component: DropdownMenu },
  { id: 41, name: 'Notes App', component: NotesApp },
  { id: 42, name: 'Shopping Cart', component: ShoppingCart },
  { id: 43, name: 'BMI Calculator', component: BMICalculator },
  { id: 44, name: 'Weather UI', component: WeatherUI },
  { id: 45, name: 'Timer App', component: TimerApp },
  { id: 46, name: 'Form Wizard', component: FormWizard },
  { id: 47, name: 'Feedback Form', component: FeedbackForm },
  { id: 48, name: 'Dashboard', component: Dashboard },
  { id: 49, name: 'Quiz App', component: QuizApp },
  { id: 50, name: 'Layout Component', component: LayoutComponent }
];

const App = () => {
  const [currentProject, setCurrentProject] = useState(1);
  const CurrentComponent = projects.find(p => p.id === currentProject)?.component;

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      {/* Navigation Header */}
      <header style={{
        backgroundColor: '#1a1a2e',
        color: '#fff',
        padding: '15px 20px',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <h1 style={{ margin: 0, fontSize: '20px' }}>50 React Projects</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={() => setCurrentProject(Math.max(1, currentProject - 1))}
              disabled={currentProject === 1}
              style={{...btnStyle, padding: '8px 15px', opacity: currentProject === 1 ? 0.5 : 1}}
            >
              ← Prev
            </button>
            <select
              value={currentProject}
              onChange={(e) => setCurrentProject(Number(e.target.value))}
              style={{
                padding: '8px 15px',
                fontSize: '14px',
                borderRadius: '5px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              {projects.map(p => (
                <option key={p.id} value={p.id}>
                  {p.id}. {p.name}
                </option>
              ))}
            </select>
            <button
              onClick={() => setCurrentProject(Math.min(50, currentProject + 1))}
              disabled={currentProject === 50}
              style={{...btnStyle, padding: '8px 15px', opacity: currentProject === 50 ? 0.5 : 1}}
            >
              Next →
            </button>
          </div>
        </div>
      </header>

      {/* Project Title */}
      <div style={{ backgroundColor: '#f5f5f5', padding: '15px 20px', borderBottom: '1px solid #ddd' }}>
        <h2 style={{ margin: 0, textAlign: 'center' }}>
          Project {currentProject}: {projects.find(p => p.id === currentProject)?.name}
        </h2>
      </div>

      {/* Current Project Component */}
      <main style={{ minHeight: '500px' }}>
        {CurrentComponent && <CurrentComponent />}
      </main>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#1a1a2e',
        color: '#fff',
        padding: '15px',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0 }}>50 React Projects - Built with React Hooks</p>
      </footer>
    </div>
  );
};

export default App;
