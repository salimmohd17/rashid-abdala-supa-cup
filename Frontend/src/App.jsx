import Approutes from "./routes/Approutes";
import { TournamentProvider } from "./context/TournamentContext";

function App(){
    return (
      <TournamentProvider>
        <Approutes />
      </TournamentProvider>
    );
}
export default App;