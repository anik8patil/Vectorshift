import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="vs-app">
      <header className="vs-app-header">
        <div>
          <div className="vs-app-title">VectorShift Pipeline Builder</div>
          <div className="vs-app-subtitle">
            Drag nodes onto the canvas, connect them, and submit to validate your graph.
          </div>
        </div>
      </header>
      <main className="vs-app-main">
        <div className="vs-layout-row">
          <PipelineToolbar />
          <div className="vs-canvas">
            <PipelineUI />
          </div>
        </div>
        <div className="vs-submit-row">
          <SubmitButton />
        </div>
      </main>
    </div>
  );
}

export default App;
