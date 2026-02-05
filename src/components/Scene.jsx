import { OrbitControls, useAnimations, useGLTF, useTexture } from '@react-three/drei'
import { useThree,useFrame } from '@react-three/fiber'
import React, { useEffect,useRef } from 'react'
import * as THREE from "three"
import { color, normalMap } from 'three/tsl'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'


const Scene = () => {

    gsap.registerPlugin(useGSAP)
    gsap.registerPlugin(ScrollTrigger)


    

    let {camera,gl,scene,mouse}=useThree()
    let cameraRef=useRef(camera.rotation)
    gl.toneMapping=THREE.ReinhardToneMapping
    gl.outputColorSpace=THREE.SRGBColorSpace
    let model=useGLTF('/models/dog.drc.glb')

    const [mat1,mat2,mat3,mat4,mat5,mat6,mat7,mat8,mat9,mat10,mat11,mat12,mat13,mat14,mat15,mat16,mat17,mat18,mat19,mat20]=(useTexture(["/matcap/mat-1.png",
        "/matcap/mat-2.png",
        "/matcap/mat-3.png",
        "/matcap/mat-4.png",
        "/matcap/mat-5.png",
        "/matcap/mat-6.png",
        "/matcap/mat-7.png",
        "/matcap/mat-8.png",
        "/matcap/mat-9.png",
        "/matcap/mat-10.png",
        "/matcap/mat-11.png",
        "/matcap/mat-12.png",
        "/matcap/mat-13.png",
        "/matcap/mat-14.png",
        "/matcap/mat-15.png",
        "/matcap/mat-16.png",
        "/matcap/mat-17.png",
        "/matcap/mat-18.png",
        "/matcap/mat-19.png",
        "/matcap/mat-20.png",
    ])).map((t)=>{
        t.flipY=false
        t.colorSpace=THREE.SRGBColorSpace
        return t
    })
    
    const [normalMap,sampleMatCap]=(useTexture(["/dog_normals.jpg","/matcap/mat-2.png"])).map((t)=>{
        t.flipY=false
        t.colorSpace=THREE.SRGBColorSpace
        return t
    })
    const [branchNormal,branchMap]=(useTexture(["/branches_normals.jpeg","/branches_diffuse.jpeg"])).map((t)=>{
        t.flipY=true
        t.colorSpace=THREE.SRGBColorSpace
        return t
    })

    let Dogmaterial=new THREE.MeshMatcapMaterial({
                    normalMap:normalMap,
                    matcap:mat2
                    
                })
    let branchMaterial=new THREE.MeshBasicMaterial({
                    normalMap:branchNormal,
                    map:branchMap
                    
                })
    
    const { actions }=useAnimations(model.animations,model.scene)



    let modelRef=useRef(model)
    const material = useRef({
        uMatcap1: { value: mat19 },
        uMatcap2: { value: mat2 },
        uProgress: { value: 2.4 }
    })
    function onBeforeCompile(shader) {
        shader.uniforms.uMatcapTexture1 = material.current.uMatcap1
        shader.uniforms.uMatcapTexture2 = material.current.uMatcap2
        shader.uniforms.uProgress = material.current.uProgress

        // Store reference to shader uniforms for GSAP animation

        shader.fragmentShader = shader.fragmentShader.replace(
            "void main() {",
            `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;

        void main() {
        `
        )

        shader.fragmentShader = shader.fragmentShader.replace(
            "vec4 matcapColor = texture2D( matcap, uv );",
            `
          vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
          vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
          float transitionFactor  = 0.5;
          
          float progress = smoothstep(uProgress - transitionFactor,uProgress, (vViewPosition.x+vViewPosition.y)*0.5 + 0.5);

          vec4 matcapColor = mix(matcapColor2, matcapColor1, progress );
        `
        )
    }
    Dogmaterial.onBeforeCompile=onBeforeCompile

    
    
   

    useEffect(()=>{
        actions[ "Take 001" ].play()
        model.scene.traverse((child)=>{
            if(child.name.includes('DOG')){
                child.material=Dogmaterial
              
            }
            else{
                child.material=branchMaterial
            }
        })
        
    },[model])
    

    useGSAP(()=>{
        const tl=gsap.timeline({
            scrollTrigger:{
                trigger:'#section1',
                endTrigger:'#section3',
                start:'top top',
                end:'bottom bottom',
                
                scrub:1
            }
        })
        tl.to(modelRef.current.scene.position,{
            z:"-=2.5",
            y:"+=0.2",
        })
        .to(modelRef.current.scene.rotation,{
            x:"+=0.3"
        })
        .to(modelRef.current.scene.rotation,{
            y:"-=2.9"
        },"third")
        .to(modelRef.current.scene.position,{
           x:"-=1.8",
           z:"+=2",
           y:"-2"
        },"third")
    },[])

   
    

    useEffect(() => {

        document.querySelector(`.title[img-title="tomorrowland"]`).addEventListener("mouseenter", () => {
            material.current.uMatcap1.value = mat19
            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.title[img-title="navy-pier"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = mat8
            
            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.title[img-title="msi-chicago"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = mat9
            
            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.title[img-title="phone"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = mat12
            
            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.2,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.title[img-title="kikk"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = mat10
            
            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.title[img-title="kennedy"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = mat8
            
            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.title[img-title="opera"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = mat13
            
            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelectorAll(`.title`).forEach((e)=>e.addEventListener("mouseleave", () => {

            material.current.uMatcap1.value = mat2
            
            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        }))

    }, [])


    return (
        <>
        <primitive object={model.scene} position={[0.7,-2.3,3.6]} scale={4}  rotation={[-0.2,0.6,0]}/>
        
        <OrbitControls/>
        </>
  )
}

export default Scene
