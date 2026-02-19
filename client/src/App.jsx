import 'bootstrap/dist/css/bootstrap.min.css';
import { Container} from 'react-bootstrap';
import { Routes, Route, Outlet, useSearchParams } from "react-router-dom";
import NavHeader from './components/NavHeader'; 
import NotFound from './components/NotFound';
import Homepage from './components/Homepage';

function Layout({submit}) {
  return (
    <>
      <NavHeader submit={submit}/> 
      <Container fluid className='mt-3'>
        <Outlet />
      </Container>
    </>
  );
}

function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") || "nature";

  const handleSubmit = (newQuery) => {
    setSearchParams({ query: newQuery });
  }

  return (
    <Routes>
      <Route element={<Layout submit={handleSubmit} />}>
        <Route path="/" element={<Homepage query={query} />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;