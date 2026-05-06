import React, { useEffect, useRef, useState } from 'react';
import BpmnViewer from 'bpmn-js/lib/NavigatedViewer';
import 'bpmn-js/dist/assets/diagram-js.css';
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn.css';

const BPMNViewerComponent = ({ xml, onError }) => {
  const containerRef = useRef(null);
  const viewerRef = useRef(null);
  const [isImporting, setIsImporting] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create viewer instance
    const viewer = new BpmnViewer({
      container: containerRef.current
    });

    viewerRef.current = viewer;

    // Cleanup
    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const importDiagram = async () => {
      // Ensure viewer is initialized and xml exists
      if (!xml || !viewerRef.current) return;
      
      setIsImporting(true);
      try {
        // Double check viewer and its modules are ready
        if (!viewerRef.current || !viewerRef.current.get('canvas')) {
          throw new Error('Viewer not fully initialized');
        }

        await viewerRef.current.importXML(xml);
        const canvas = viewerRef.current.get('canvas');
        if (canvas) {
          canvas.zoom('fit-viewport');
        }
      } catch (err) {
        // Only log if it's not a "diagram already cleared" or similar non-critical error
        if (err.message && !err.message.includes('already cleared')) {
          console.error('BPMN Import Error:', err);
          if (onError) onError('Failed to render process model.');
        }
      } finally {
        setIsImporting(false);
      }
    };

    // Delay slightly to ensure DOM is ready and previous imports are finished
    const timer = setTimeout(importDiagram, 50);
    return () => clearTimeout(timer);
  }, [xml]);

  const handleZoom = (type) => {
    if (!viewerRef.current) return;
    const canvas = viewerRef.current.get('canvas');
    if (!canvas) return;
    
    if (type === 'in') canvas.zoom(canvas.zoom() * 1.2);
    if (type === 'out') canvas.zoom(canvas.zoom() * 0.8);
    if (type === 'fit') canvas.zoom('fit-viewport');
  };

  return (
    <div className="relative w-full h-full min-h-[500px] bg-slate-50 rounded-xl overflow-hidden flex flex-col">
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />
      
      {isImporting && (
        <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex flex-col items-center justify-center z-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Rendering Process...</p>
        </div>
      )}

      <div className="absolute bottom-6 right-6 flex flex-col space-y-2 z-10">
        <button 
          onClick={() => handleZoom('in')} 
          className="w-10 h-10 bg-white shadow-md rounded-lg flex items-center justify-center hover:bg-slate-50 text-xl font-bold border border-slate-200 transition-all active:scale-95"
          title="Zoom In"
        >+</button>
        <button 
          onClick={() => handleZoom('out')} 
          className="w-10 h-10 bg-white shadow-md rounded-lg flex items-center justify-center hover:bg-slate-50 text-xl font-bold border border-slate-200 transition-all active:scale-95"
          title="Zoom Out"
        >-</button>
        <button 
          onClick={() => handleZoom('fit')} 
          className="w-10 h-10 bg-white shadow-md rounded-lg flex items-center justify-center hover:bg-slate-50 text-lg font-bold border border-slate-200 transition-all active:scale-95"
          title="Fit to Viewport"
        >⤢</button>
      </div>
    </div>
  );
};

export default BPMNViewerComponent;
