import { useEffect, useRef } from 'react';
import { createScene } from './scene';
import type { Scene, Engine } from '@babylonjs/core';
import './App.css';

function App() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        let scene: Scene | null = null;
        let engine: Engine | null = null;

        const initScene = async () => {
            if (canvasRef.current) {
                const result = await createScene(canvasRef.current);
                scene = result.scene;
                engine = result.engine;
            }
        };

        initScene();

        // クリーンアップ関数
        return () => {
            scene?.dispose();
            engine?.dispose();
        };
    }, []);


    return (
        <div style={{ width: '100vw', height: '100vh' }}>
            <canvas 
                ref={canvasRef} 
                id="renderCanvas"
                style={{ width: '100%', height: '100%', display: 'block' }}
            />
        </div>
    );
}

export default App;