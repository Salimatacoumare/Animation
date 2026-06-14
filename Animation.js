window.addEventListener('DOMContentLoaded', () => {


    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1500);
    camera.position.z = 500; 

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement); 


    const path = document.querySelector('.path');
    if (!path) {
        console.error("Erreur : Balise path introuvable dans le HTML !");
        return;
    }
    const length = path.getTotalLength();
    const vertices = []; 

   
    const tl = gsap.timeline();

    for (let i = 0; i < length; i += 0.4) {
        const point = path.getPointAtLength(i);
        const vector = new THREE.Vector3(point.x, -point.y, 0);
        
        // Ton effet poussière d'étoile
        vector.x += (Math.random() - 0.5) * 30;
        vector.y += (Math.random() - 0.5) * 30;
        vector.z += (Math.random() - 0.5) * 70;
        
        vertices.push(vector);

       
        tl.from(vector, {
            x: 800 / 2,            
            y: -752 / 2,           
            z: 0,
            ease: "power2.inOut",  
            duration: gsap.utils.random(2, 5) 
        }, i * 0.002); // Dessin progressif d'un point A à un point B
        tl.to("#container", {
    opacity: 1,
    duration: 2,
    ease: "power1.inOut"
}, 2.5);
    }

    console.log("Points générés avec succès :", vertices.length);


    const geometry = new THREE.BufferGeometry().setFromPoints(vertices);

    const material = new THREE.PointsMaterial({
        color: 0xff3399, 
        size: 2.5,
        transparent: true,
        opacity: 0.8
    });

    const heartPointCloud = new THREE.Points(geometry, material);
    
    
    heartPointCloud.position.set(-300, 276, 0); 
    scene.add(heartPointCloud);

    function animate() {
        requestAnimationFrame(animate);

        geometry.setFromPoints(vertices);
        geometry.attributes.position.needsUpdate = true;


        renderer.render(scene, camera);
    }

   
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
});