import './styles/index.css'; // globale stiler
import './styles/App.css';   // app-spesifikke stiler
import BoligPrisHeatmap from './components/BoligPrisHeatmap';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Opprett QueryClient én gang
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BoligPrisHeatmap />
    </QueryClientProvider>
  );
}

export default App;
