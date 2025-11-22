import logo from './logo.svg';
import './App.css';
import Footer from './components/Footer';
import ProductCard from './components/productcard';
import StateDemo from './components/StateDemo';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        
        <ProductCard title="smart card" description1="This is indian creativity" imgsrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIrU3rGX1y_lJKndj39WKxwZC29BvpNUaHDw&s" price="200"/>

       <Footer/>
       <StateDemo/>
      </header>
    </div>
  );
}

export default App;
