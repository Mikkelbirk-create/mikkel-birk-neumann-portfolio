import { useGLTF, useTexture } from "@react-three/drei";
import { Canvas, extend, type ThreeElement, type ThreeEvent, useFrame } from "@react-three/fiber";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  type RapierRigidBody,
  type RigidBodyProps,
  useRopeJoint,
  useSphericalJoint,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MutableRefObject } from "react";
import * as THREE from "three";
import cardGLB from "../assets/lanyard/card.glb";
import defaultLanyardTexture from "../assets/lanyard/lanyard.png";
import "./Lanyard.css";

extend({ MeshLineGeometry, MeshLineMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>;
    meshLineMaterial: ThreeElement<typeof MeshLineMaterial>;
  }
}

const BLANK_PIXEL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
const FRONT_UV_RECT = { x: 0, y: 0, w: 0.5, h: 0.755 };
const BACK_UV_RECT = { x: 0.5, y: 0, w: 0.5, h: 0.757 };

interface LanyardProps {
  position?: [number, number, number];
  gravity?: [number, number, number];
  fov?: number;
  transparent?: boolean;
  frontImage?: string | null;
  backImage?: string | null;
  imageFit?: "cover" | "contain";
  portraitImage?: string | null;
  lanyardImage?: string | null;
  lanyardWidth?: number;
}

export default function Lanyard({
  position = [0, 0, 30],
  gravity = [0, -40, 0],
  fov = 20,
  transparent = true,
  frontImage = null,
  backImage = null,
  imageFit = "cover",
  portraitImage = null,
  lanyardImage = null,
  lanyardWidth = 1,
}: LanyardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const nudgeRef = useRef<(x: number, y: number) => void>(() => undefined);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  const [cameraFov, setCameraFov] = useState(fov);
  const [active, setActive] = useState(!document.hidden);
  const [flipped, setFlipped] = useState(false);
  const fittedPosition: [number, number, number] = [
    position[0],
    position[1],
    isMobile ? position[2] * 0.82 : position[2],
  ];

  useEffect(() => {
    const updateLayout = () => {
      setIsMobile(window.innerWidth < 768);
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const { width, height } = wrapper.getBoundingClientRect();
      if (!width || !height) return;
      const aspect = width / height;
      const referenceAspect = 0.9;
      const fittedFov =
        aspect < referenceAspect
          ? THREE.MathUtils.radToDeg(
              2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * (referenceAspect / aspect)),
            )
          : fov;
      setCameraFov(Math.min(36, fittedFov));
    };
    const handleVisibility = () => setActive(!document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting && !document.hidden),
      { rootMargin: "180px" },
    );
    const resizeObserver = new ResizeObserver(updateLayout);
    if (wrapperRef.current) {
      observer.observe(wrapperRef.current);
      resizeObserver.observe(wrapperRef.current);
    }
    updateLayout();
    window.addEventListener("resize", updateLayout);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateLayout);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [fov]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setFlipped((current) => !current);
      return;
    }
    const impulse = {
      ArrowLeft: [-1.7, 0],
      ArrowRight: [1.7, 0],
      ArrowUp: [0, 1.6],
      ArrowDown: [0, -1.2],
    }[event.key];
    if (!impulse) return;
    event.preventDefault();
    nudgeRef.current(impulse[0], impulse[1]);
  };

  return (
    <div
      ref={wrapperRef}
      className="lanyard-wrapper"
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      data-side={flipped ? "back" : "front"}
      aria-label="Interactive Mikkel Birk Neumann identity badge. Drag it, click it to show the other side, or use Enter, Space and the arrow keys."
      onKeyDown={handleKeyDown}
    >
      <Canvas
        camera={{ position: fittedPosition, fov: cameraFov }}
        dpr={[1, isMobile ? 1.25 : 1.75]}
        frameloop={active ? "always" : "never"}
        gl={{ alpha: transparent, antialias: !isMobile }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)}
      >
        <ambientLight intensity={Math.PI} />
        <Physics gravity={gravity} timeStep={isMobile ? 1 / 30 : 1 / 60} paused={!active}>
          <Band
            nudgeRef={nudgeRef}
            flipped={flipped}
            onFlip={() => setFlipped((current) => !current)}
            isMobile={isMobile}
            frontImage={frontImage}
            backImage={backImage}
            imageFit={imageFit}
            portraitImage={portraitImage}
            lanyardImage={lanyardImage}
            lanyardWidth={lanyardWidth}
          />
        </Physics>
        <directionalLight intensity={2.8} position={[-4, 5, 8]} />
        <directionalLight intensity={1.2} position={[5, -2, 4]} />
      </Canvas>
    </div>
  );
}

interface BandProps {
  nudgeRef: MutableRefObject<(x: number, y: number) => void>;
  flipped: boolean;
  onFlip: () => void;
  maxSpeed?: number;
  minSpeed?: number;
  isMobile?: boolean;
  frontImage?: string | null;
  backImage?: string | null;
  imageFit?: "cover" | "contain";
  portraitImage?: string | null;
  lanyardImage?: string | null;
  lanyardWidth?: number;
}

type LanyardRigidBody = RapierRigidBody & { lerped?: THREE.Vector3 };
type CardModel = {
  nodes: { card: THREE.Mesh; clip: THREE.Mesh; clamp: THREE.Mesh };
  materials: { base: THREE.MeshStandardMaterial; metal: THREE.MeshStandardMaterial };
};

function Band({
  nudgeRef,
  flipped,
  onFlip,
  maxSpeed = 50,
  minSpeed = 0,
  isMobile = false,
  frontImage = null,
  backImage = null,
  imageFit = "cover",
  portraitImage = null,
  lanyardImage = null,
  lanyardWidth = 1,
}: BandProps) {
  const band = useRef<THREE.Mesh<InstanceType<typeof MeshLineGeometry>, InstanceType<typeof MeshLineMaterial>>>(null!);
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<LanyardRigidBody>(null!);
  const j2 = useRef<LanyardRigidBody>(null!);
  const j3 = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);
  const visualCard = useRef<THREE.Group>(null!);
  const vec = new THREE.Vector3();
  const ang = new THREE.Vector3();
  const rot = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const segmentProps: RigidBodyProps = {
    type: "dynamic",
    canSleep: true,
    colliders: false,
    angularDamping: 4,
    linearDamping: 4,
  };

  const model = useGLTF(cardGLB) as unknown as CardModel;
  const texture = useTexture(lanyardImage || defaultLanyardTexture);
  const frontTexture = useTexture(frontImage || BLANK_PIXEL);
  const backTexture = useTexture(backImage || BLANK_PIXEL);
  const portraitTexture = useTexture(portraitImage || BLANK_PIXEL);
  const baseMap = model.materials.base.map;

  const cardMap = useMemo(() => {
    if (!baseMap || (!frontImage && !backImage && !portraitImage)) return baseMap;
    const baseImage = baseMap.image as HTMLImageElement;
    const baseWidth = baseImage.naturalWidth || baseImage.width;
    const baseHeight = baseImage.naturalHeight || baseImage.height;
    if (!baseWidth || !baseHeight) return baseMap;
    const canvas = document.createElement("canvas");
    canvas.width = baseWidth;
    canvas.height = baseHeight;
    const context = canvas.getContext("2d");
    if (!context) return baseMap;
    context.drawImage(baseImage, 0, 0, canvas.width, canvas.height);

    const drawFitted = (image: HTMLImageElement, rect: typeof FRONT_UV_RECT) => {
      const imageWidth = image.naturalWidth || image.width;
      const imageHeight = image.naturalHeight || image.height;
      if (!imageWidth || !imageHeight) return;
      const x = rect.x * canvas.width;
      const y = rect.y * canvas.height;
      const width = rect.w * canvas.width;
      const height = rect.h * canvas.height;
      const fit = imageFit === "contain" ? Math.min : Math.max;
      const scale = fit(width / imageWidth, height / imageHeight);
      const drawWidth = imageWidth * scale;
      const drawHeight = imageHeight * scale;
      context.save();
      context.beginPath();
      context.rect(x, y, width, height);
      context.clip();
      context.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
      context.restore();
    };

    if (frontImage && frontTexture.image) drawFitted(frontTexture.image as HTMLImageElement, FRONT_UV_RECT);
    if (portraitImage && portraitTexture.image) {
      const image = portraitTexture.image as HTMLImageElement;
      const imageWidth = image.naturalWidth || image.width;
      const imageHeight = image.naturalHeight || image.height;
      const rectX = FRONT_UV_RECT.x * canvas.width;
      const rectY = FRONT_UV_RECT.y * canvas.height;
      const rectWidth = FRONT_UV_RECT.w * canvas.width;
      const rectHeight = FRONT_UV_RECT.h * canvas.height;
      const centerX = rectX + rectWidth * 0.5;
      const centerY = rectY + rectHeight * (500 / 1300);
      const radius = Math.min(rectWidth * (178 / 900), rectHeight * (178 / 1300));
      const diameter = radius * 2;
      const scale = Math.max(diameter / imageWidth, diameter / imageHeight);
      const drawWidth = imageWidth * scale;
      const drawHeight = imageHeight * scale;

      context.save();
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.clip();
      context.drawImage(
        image,
        centerX - drawWidth * 0.5,
        centerY - drawHeight * 0.42,
        drawWidth,
        drawHeight,
      );
      context.restore();
    }
    if (backImage && backTexture.image) drawFitted(backTexture.image as HTMLImageElement, BACK_UV_RECT);
    const composite = new THREE.CanvasTexture(canvas);
    composite.colorSpace = THREE.SRGBColorSpace;
    composite.flipY = baseMap.flipY;
    composite.anisotropy = 16;
    composite.needsUpdate = true;
    return composite;
  }, [
    backImage,
    backTexture.image,
    baseMap,
    frontImage,
    frontTexture.image,
    imageFit,
    portraitImage,
    portraitTexture.image,
  ]);

  useEffect(() => {
    return () => {
      if (cardMap && cardMap !== baseMap) cardMap.dispose();
    };
  }, [baseMap, cardMap]);

  const [curve] = useState(
    () => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]),
  );
  const [dragged, setDragged] = useState<false | THREE.Vector3>(false);
  const [hovered, setHovered] = useState(false);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.45, 0]]);

  useEffect(() => {
    nudgeRef.current = (x, y) => {
      card.current?.wakeUp();
      card.current?.applyImpulse({ x, y, z: 0 }, true);
    };
    return () => {
      nudgeRef.current = () => undefined;
    };
  }, [nudgeRef]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = dragged ? "grabbing" : "grab";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [dragged, hovered]);

  const getLerped = (body: LanyardRigidBody) => {
    if (!body.lerped) body.lerped = new THREE.Vector3().copy(body.translation());
    return body.lerped;
  };

  useFrame((state, delta) => {
    if (visualCard.current) {
      visualCard.current.rotation.y = THREE.MathUtils.damp(
        visualCard.current.rotation.y,
        flipped ? Math.PI : 0,
        10,
        delta,
      );
    }
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((body) => body.current?.wakeUp());
      card.current?.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }
    if (!fixed.current) return;
    [j1, j2].forEach((body) => {
      const lerped = getLerped(body.current);
      const distance = Math.max(0.1, Math.min(1, lerped.distanceTo(body.current.translation())));
      const smoothing = Math.min(1, delta * (minSpeed + distance * (maxSpeed - minSpeed)));
      lerped.lerp(body.current.translation(), smoothing);
    });
    curve.points[0].copy(j3.current.translation());
    curve.points[1].copy(getLerped(j2.current));
    curve.points[2].copy(getLerped(j1.current));
    curve.points[3].copy(fixed.current.translation());
    band.current.geometry.setPoints(curve.getPoints(isMobile ? 16 : 32));
    ang.copy(card.current.angvel());
    rot.copy(card.current.rotation());
    card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);
  });

  curve.curveType = "chordal";
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0, -1, 0]} ref={j1} {...segmentProps}><BallCollider args={[0.1]} /></RigidBody>
        <RigidBody position={[0, -2, 0]} ref={j2} {...segmentProps}><BallCollider args={[0.1]} /></RigidBody>
        <RigidBody position={[0, -3, 0]} ref={j3} {...segmentProps}><BallCollider args={[0.1]} /></RigidBody>
        <RigidBody position={[0, -4.45, 0]} ref={card} {...segmentProps} type={dragged ? "kinematicPosition" : "dynamic"}>
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            ref={visualCard}
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerUp={(event: ThreeEvent<PointerEvent>) => {
              (event.target as Element).releasePointerCapture(event.pointerId);
              setDragged(false);
            }}
            onPointerDown={(event: ThreeEvent<PointerEvent>) => {
              (event.target as Element).setPointerCapture(event.pointerId);
              setDragged(new THREE.Vector3().copy(event.point).sub(vec.copy(card.current.translation())));
            }}
            onClick={(event: ThreeEvent<MouseEvent>) => {
              event.stopPropagation();
              if (event.delta <= 5) onFlip();
            }}
          >
            <mesh geometry={model.nodes.card.geometry}>
              <meshPhysicalMaterial map={cardMap} map-anisotropy={16} clearcoat={isMobile ? 0 : 1} clearcoatRoughness={0.15} roughness={0.9} metalness={0.8} />
            </mesh>
            <mesh geometry={model.nodes.clip.geometry} material={model.materials.metal} material-roughness={0.3} />
            <mesh geometry={model.nodes.clamp.geometry} material={model.materials.metal} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          args={[{ resolution: new THREE.Vector2(1000, isMobile ? 2000 : 1000) }]}
          color="white"
          depthTest={false}
          resolution={isMobile ? [1000, 2000] : [1000, 1000]}
          useMap={1}
          map={texture}
          repeat={[-4, 1]}
          lineWidth={lanyardWidth}
        />
      </mesh>
    </>
  );
}

useGLTF.preload(cardGLB);
