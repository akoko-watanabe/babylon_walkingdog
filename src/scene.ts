import * as BABYLON from '@babylonjs/core'
import { Inspector } from '@babylonjs/inspector';

// import 'babylonjs-loaders';
import { registerBuiltInLoaders } from '@babylonjs/loaders/dynamic';

registerBuiltInLoaders();

export const createScene = async(canvas: HTMLCanvasElement) => {
    var engine = new BABYLON.Engine(canvas, true, {
        preserveDrawingBuffer: true, 
        stencil: true,
        antialias: true,
    });
    
    // ローディング画面を表示
    // engine.displayLoadingUI();
    
    var scene = new BABYLON.Scene(engine);
    
    var camera = new BABYLON.ArcRotateCamera(
        'camera1', 
        Math.PI / 2,      // alpha（水平角度）
        Math.PI / 3,      // beta（垂直角度）
        10,               // radius（距離）
        BABYLON.Vector3.Zero(),  // ターゲット位置
        scene
    );

    camera.setTarget(BABYLON.Vector3.Zero());
    camera.attachControl(canvas, true);
    
    var light = new BABYLON.HemisphericLight('light1', new BABYLON.Vector3(0, 1, 0), scene);

    var ground = BABYLON.MeshBuilder.CreateGround('ground1', {
        height: 6,
        width: 6, 
        subdivisions: 2
    }, scene);
    
    // GLBファイルを読み込んで表示
    // try {
    //     const result = await BABYLON.ImportMeshAsync(
    //         "/完成形2_animation.glb",
    //         scene
    //     );
        
    //     console.log("Animation groups:", result.animationGroups.length);
        
    //     // ★ メッシュの設定を最適化
    //     result.meshes.forEach((mesh) => {
    //         if (mesh.skeleton) {
    //             console.log(`Mesh: ${mesh.name}, computeBonesUsingShaders: ${mesh.computeBonesUsingShaders}`);
                
    //             // ★ 重要: CPUでボーン計算を行う
    //             mesh.computeBonesUsingShaders = false;
    //         }
    //     });
        
    //     // ★ スケルトンとメッシュを取得
    //     if (result.skeletons.length > 0 && result.meshes.length > 0) {
    //         const skeleton = result.skeletons[0];
            
    //         // ★ スケルトンの設定
    //         skeleton.enableBlending(0.1);
            
    //         console.log("Skeleton bones:", skeleton.bones.length);
    //     }

    //     // ★ アニメーションを再生
    //     if (result.animationGroups.length > 0) {
    //         const anim = result.animationGroups[0];
    //         console.log("Playing animation:", anim.name);
    //         anim.start(true, 1.0, anim.from, anim.to, false);
            
    //         // ★ 5秒後にアニメーションを停止して手動操作
    //         setTimeout(() => {
    //             console.log("Stopping animation, taking manual control");
    //             anim.stop();
                
    //             const skeleton = result.skeletons[0];
    //             const targetBone = skeleton.bones.find(b => b.name === 'thigh.R');
                
    //             if (targetBone) {
    //                 console.log("✅ Now controlling thigh.R manually");
    //                 console.log("Initial rotation:", targetBone.rotation);
    //                 console.log("Bone index:", skeleton.bones.indexOf(targetBone));
                    
    //                 let angle = 0;
    //                 scene.registerBeforeRender(() => {
    //                     angle += 0.05;
                        
    //                     const rotationAngle = Math.sin(angle) * Math.PI / 4;
                        
    //                     targetBone.setRotationQuaternion(
    //                         BABYLON.Quaternion.RotationAxis(
    //                             BABYLON.Vector3.Right(), // X軸（前後）
    //                             rotationAngle
    //                         ),
    //                         BABYLON.Space.LOCAL
    //                     );
                        
    //                     // ★ シンプルな更新方法
    //                     targetBone.markAsDirty();
                        
    //                     // ★ 子ボーンも更新
    //                     targetBone.getChildren().forEach((child) => {
    //                         child.markAsDirty();
    //                     });
                        
    //                     skeleton.prepare();
    //                     skeleton.computeAbsoluteTransforms();
                        
    //                     // ★ デバッグ出力
    //                     if (Math.floor(angle * 10) % 10 === 0) {
    //                         console.log("Angle:", angle.toFixed(2), 
    //                                 "Bone rotation:", targetBone.rotation,
    //                                 "Bone position:", targetBone.getAbsolutePosition());
    //                     }
    //                 });
    //             }
    //         }, 5000);
    //     }
        
    // } catch (error) {
    //     console.error("Error loading GLB:", error);
    // }

    try {
        // const result = await BABYLON.ImportMeshAsync(
        //     "/完成形2_animation.glb",
        //     scene
        // );
        const result = await BABYLON.SceneLoader.ImportMeshAsync(
            "",
            "https://models.babylonjs.com/",
            "dummy3.babylon",
            scene
        );
        
        console.log("=== Import Results ===");
        console.log("Meshes:", result.meshes.length);
        console.log("Skeletons:", result.skeletons.length);
        console.log("Animation groups:", result.animationGroups.length);
        
        if (result.skeletons.length > 0) {
            const skeleton = result.skeletons[0];
            
            console.log("\n=== Skeleton Info ===");
            console.log("Skeleton name:", skeleton.name);
            console.log("Number of bones:", skeleton.bones.length);
            
            // ★ すべてのボーン名を表示
            console.log("\n=== All Bones ===");
            skeleton.bones.forEach((bone, i) => {
                console.log(`${i}: ${bone.name}`);
            });
            
            // ★ メッシュとスケルトンの紐付けを確認
            console.log("\n=== Mesh-Skeleton Bindings ===");
            result.meshes.forEach((mesh) => {
                if (mesh.skeleton) {
                    console.log(`Mesh "${mesh.name}" -> Skeleton "${mesh.skeleton.name}"`);
                    console.log(`  computeBonesUsingShaders BEFORE: ${mesh.computeBonesUsingShaders}`);
                }
            });
            
            // ★ 重要: すべてのメッシュでcomputeBonesUsingShadersをfalseに
            result.meshes.forEach((mesh) => {
                if (mesh.skeleton) {
                    mesh.computeBonesUsingShaders = false;
                    console.log(`Set computeBonesUsingShaders=false for ${mesh.name}`);
                }
            });
            
            // ★ 設定後に再確認
            console.log("\n=== After Setting ===");
            result.meshes.forEach((mesh) => {
                if (mesh.skeleton) {
                    console.log(`Mesh "${mesh.name}" computeBonesUsingShaders AFTER: ${mesh.computeBonesUsingShaders}`);
                }
            });
            
            // ★ アニメーションを完全に無効化
            result.animationGroups.forEach(anim => {
                anim.stop();
                anim.dispose();
            });
            console.log("All animations stopped and disposed");
            
            // ★ thigh.Lを探す
            const targetBone = skeleton.bones.find(b => b.name === 'mixamorig:RightArm');
            
            if (targetBone) {
                console.log("\n=== Target Bone Found ===");
                console.log("Bone name:", targetBone.name);
                console.log("Bone index:", skeleton.bones.indexOf(targetBone));
                console.log("Initial rotation:", targetBone.rotation);
                
                // ★ スケルトンをRest Poseにリセット
                skeleton.returnToRest();
                console.log("Skeleton returned to rest pose");
                
                // ★ リセット後の回転を確認
                console.log("Rotation after reset:", targetBone.rotation);
                
                // ★ 一度スケルトンを更新
                skeleton.prepare();
                skeleton.computeAbsoluteTransforms();
                
                // ★ 少し待ってから手動操作を開始
                setTimeout(() => {
                    console.log("Starting manual control...");
                    
                    let angle = 0;
                    
                    scene.registerBeforeRender(() => {
                        angle += 0.03;
                        
                        // ★ より大きな回転（±90度）
                        const rotationAngle = Math.sin(angle) * (Math.PI / 2);
                        
                        // ★ 回転を完全に上書き（相対的ではなく絶対的に）
                        targetBone.rotation = new BABYLON.Vector3(rotationAngle, 0, 0);
                        
                        // ★ または、setRotationを使う
                        // targetBone.setRotation(
                        //     new BABYLON.Vector3(rotationAngle, 0, 0),
                        //     BABYLON.Space.LOCAL
                        // );
                        
                        // ★ ボーンを更新
                        targetBone.markAsDirty();
                        
                        // ★ 親ボーンも更新
                        let parent = targetBone.parent;
                        while (parent) {
                            parent.markAsDirty();
                            parent = parent.parent;
                        }
                        
                        // ★ 子ボーンを再帰的に更新
                        const markChildrenDirty = (bone: BABYLON.Bone) => {
                            bone.getChildren().forEach((child) => {
                                child.markAsDirty();
                                markChildrenDirty(child);
                            });
                        };
                        markChildrenDirty(targetBone);
                        
                        // ★ スケルトン全体を更新
                        skeleton.prepare();
                        skeleton.computeAbsoluteTransforms();
                        
                        // ★ メッシュを更新
                        result.meshes.forEach((mesh) => {
                            if (mesh.skeleton === skeleton) {
                                mesh._markSubMeshesAsAttributesDirty();
                                mesh._markSubMeshesAsLightDirty();
                            }
                        });
                        
                        // デバッグ出力（より詳細に）
                        if (Math.floor(angle * 10) % 30 === 0) {
                            console.log(`Angle: ${angle.toFixed(2)}`);
                            console.log(`  Rotation: x=${targetBone.rotation.x.toFixed(3)}, y=${targetBone.rotation.y.toFixed(3)}, z=${targetBone.rotation.z.toFixed(3)}`);
                            console.log(`  Position: ${targetBone.getAbsolutePosition()}`);
                        }
                    });
                    
                    console.log("✅ Manual bone control started!");
                }, 1000); // 1秒待つ
            }
            else {
                console.error("❌ thigh.L not found!");
            }
        }
        
    } catch (error) {
        console.error("Error loading GLB:", error);
    }


    engine.runRenderLoop(function(){
        scene.render();
    });
    
    window.addEventListener('resize', function(){
        engine.resize();
    });


    // デバックレイヤーを表示
    Inspector.Show(scene, {
        embedMode: false
    });
    
    return {scene, engine};
}