import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Text } from '@react-three/drei';
import * as THREE from 'three';

// ==================== PARTE 1: TERRENO Y ELEMENTOS BÁSICOS ====================

function Ground() {
  return (
    <group>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[250, 250, 60, 60]} />
        <meshStandardMaterial color="#2e7d32" roughness={0.9} />
      </mesh>
      
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 180]} />
        <meshStandardMaterial color="#37474f" roughness={0.8} />
      </mesh>
      
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
        <planeGeometry args={[8, 180]} />
        <meshStandardMaterial color="#37474f" roughness={0.8} />
      </mesh>

      {[-2, 2].map((offset) => (
        <React.Fragment key={offset}>
          <mesh position={[offset, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.3, 180]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, 0.06, offset]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
            <planeGeometry args={[0.3, 180]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        </React.Fragment>
      ))}
    </group>
  );
}

function Stream() {
  return (
    <group position={[25, 0.05, -30]}>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        const offset = Math.sin(i * 0.5) * 8;
        return (
          <mesh key={i} position={[offset, 0, i * 8]} rotation={[-Math.PI / 2, 0, i * 0.1]}>
            <planeGeometry args={[4, 9]} />
            <meshStandardMaterial
              color="#1976d2"
              transparent
              opacity={0.7}
              roughness={0.1}
              metalness={0.5}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Tree({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.45, 2.4, 8]} />
        <meshStandardMaterial color="#4a3018" roughness={0.95} />
      </mesh>
      <mesh position={[0, 3, 0]} castShadow>
        <coneGeometry args={[1.4, 3, 8]} />
        <meshStandardMaterial color="#2e7d32" roughness={0.8} />
      </mesh>
      <mesh position={[0, 4.2, 0]} castShadow>
        <coneGeometry args={[1.1, 2.4, 8]} />
        <meshStandardMaterial color="#388e3c" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Bush({ position }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshStandardMaterial color="#1b5e20" roughness={0.9} />
      </mesh>
      <mesh position={[0.5, 0, 0.4]} castShadow>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#2e7d32" roughness={0.9} />
      </mesh>
    </group>
  );
}

function House({ position, color }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[4, 3, 4]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <mesh position={[0, 3.5, 0]} castShadow>
        <coneGeometry args={[3, 2, 4]} />
        <meshStandardMaterial color="#8d6e63" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1, 2.1]} castShadow>
        <boxGeometry args={[1, 1.8, 0.1]} />
        <meshStandardMaterial color="#5d4037" />
      </mesh>
      <mesh position={[-1.2, 1.8, 2.1]} castShadow>
        <boxGeometry args={[0.8, 0.8, 0.1]} />
        <meshStandardMaterial color="#81d4fa" emissive="#81d4fa" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[1.2, 1.8, 2.1]} castShadow>
        <boxGeometry args={[0.8, 0.8, 0.1]} />
        <meshStandardMaterial color="#81d4fa" emissive="#81d4fa" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function Person({ position, speed = 0.01 }) {
  const personRef = useRef();
  const [direction] = useState(Math.random() * Math.PI * 2);

  useFrame(() => {
    if (personRef.current) {
      personRef.current.position.x += Math.cos(direction) * speed;
      personRef.current.position.z += Math.sin(direction) * speed;
      
      if (Math.abs(personRef.current.position.x) > 80) {
        personRef.current.position.x = -personRef.current.position.x * 0.9;
      }
      if (Math.abs(personRef.current.position.z) > 80) {
        personRef.current.position.z = -personRef.current.position.z * 0.9;
      }
    }
  });

  return (
    <group ref={personRef} position={position}>
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[0.5, 1, 0.3]} />
        <meshStandardMaterial color="#2196f3" />
      </mesh>
      <mesh position={[0, 1.6, 0]} castShadow>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#ffcc80" />
      </mesh>
      <mesh position={[-0.15, 0.25, 0]} castShadow>
        <boxGeometry args={[0.15, 0.5, 0.15]} />
        <meshStandardMaterial color="#1565c0" />
      </mesh>
      <mesh position={[0.15, 0.25, 0]} castShadow>
        <boxGeometry args={[0.15, 0.5, 0.15]} />
        <meshStandardMaterial color="#1565c0" />
      </mesh>
    </group>
  );
}

function Dog({ position }) {
  const dogRef = useRef();
  const [direction] = useState(Math.random() * Math.PI * 2);

  useFrame(() => {
    if (dogRef.current) {
      dogRef.current.position.x += Math.cos(direction) * 0.015;
      dogRef.current.position.z += Math.sin(direction) * 0.015;
      
      if (Math.abs(dogRef.current.position.x) > 75) {
        dogRef.current.position.x = -dogRef.current.position.x * 0.9;
      }
      if (Math.abs(dogRef.current.position.z) > 75) {
        dogRef.current.position.z = -dogRef.current.position.z * 0.9;
      }
      
      dogRef.current.rotation.y = direction;
    }
  });

  return (
    <group ref={dogRef} position={position}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[0.6, 0.4, 0.3]} />
        <meshStandardMaterial color="#8d6e63" />
      </mesh>
      <mesh position={[0.4, 0.45, 0]} castShadow>
        <boxGeometry args={[0.3, 0.3, 0.25]} />
        <meshStandardMaterial color="#6d4c41" />
      </mesh>
      <mesh position={[-0.35, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} />
        <meshStandardMaterial color="#5d4037" />
      </mesh>
      {[-0.2, 0.2].map((x) => 
        [-0.1, 0.1].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.15, z]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.3, 8]} />
            <meshStandardMaterial color="#4e342e" />
          </mesh>
        ))
      )}
    </group>
  );
}

function StreetLight({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 3, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 6, 8]} />
        <meshStandardMaterial color="#424242" metalness={0.8} />
      </mesh>
      <mesh position={[0, 6.3, 0]} castShadow>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial
          color="#fff176"
          emissive="#fff176"
          emissiveIntensity={0.8}
        />
      </mesh>
      <pointLight position={[0, 6, 0]} intensity={2} distance={15} color="#fff176" />
    </group>
  );
}

function Rain() {
  const rainCount = 500;
  const rainRef = useRef();
  const raindrops = useMemo(() => {
    const positions = new Float32Array(rainCount * 3);
    const velocities = new Float32Array(rainCount);
    for (let i = 0; i < rainCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 150;
      positions[i * 3 + 1] = Math.random() * 70;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 150;
      velocities[i] = Math.random() * 0.25 + 0.25;
    }
    return { positions, velocities };
  }, []);

  useFrame(() => {
    if (rainRef.current) {
      const positions = rainRef.current.geometry.attributes.position.array;
      for (let i = 0; i < rainCount; i++) {
        positions[i * 3 + 1] -= raindrops.velocities[i];
        if (positions[i * 3 + 1] < 0) {
          positions[i * 3 + 1] = 70;
        }
      }
      rainRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={rainRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={rainCount}
          array={raindrops.positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.18} color="#80d8ff" transparent opacity={0.6} />
    </points>
  );
}

// Autos en movimiento POR LOS CARRILES
function Car({ position, color, speed = 0.02, lane = 'north' }) {
  const carRef = useRef();

  useFrame(() => {
    if (carRef.current) {
      switch(lane) {
        case 'north': // Va hacia arriba (eje Z negativo)
          carRef.current.position.z -= speed;
          carRef.current.rotation.y = 0;
          if (carRef.current.position.z < -90) {
            carRef.current.position.z = 90;
          }
          break;
        case 'south': // Va hacia abajo (eje Z positivo)
          carRef.current.position.z += speed;
          carRef.current.rotation.y = Math.PI;
          if (carRef.current.position.z > 90) {
            carRef.current.position.z = -90;
          }
          break;
        case 'east': // Va hacia la derecha (eje X positivo)
          carRef.current.position.x += speed;
          carRef.current.rotation.y = Math.PI / 2;
          if (carRef.current.position.x > 90) {
            carRef.current.position.x = -90;
          }
          break;
        case 'west': // Va hacia la izquierda (eje X negativo)
          carRef.current.position.x -= speed;
          carRef.current.rotation.y = -Math.PI / 2;
          if (carRef.current.position.x < -90) {
            carRef.current.position.x = 90;
          }
          break;
      }
    }
  });

  return (
    <group ref={carRef} position={position}>
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.2, 0.6, 2]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.9, -0.2]} castShadow>
        <boxGeometry args={[1, 0.6, 1]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.9, 0.3]} castShadow>
        <boxGeometry args={[0.95, 0.55, 0.1]} />
        <meshStandardMaterial color="#4dd0e1" transparent opacity={0.6} />
      </mesh>
      {[-0.5, 0.5].map((x) => 
        [-0.7, 0.7].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.2, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.25, 0.25, 0.3, 16]} />
            <meshStandardMaterial color="#212121" />
          </mesh>
        ))
      )}
    </group>
  );
}

// Cruces peatonales
function Crosswalk({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {[-2, -1, 0, 1, 2].map((offset) => (
        <mesh key={offset} position={[0, 0.07, offset * 0.8]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4, 0.6]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

// Semáforos en las intersecciones
function TrafficLight({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 3, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 6, 8]} />
        <meshStandardMaterial color="#2c3e50" metalness={0.8} />
      </mesh>
      <mesh position={[0, 6.2, 0]} castShadow>
        <boxGeometry args={[0.3, 0.9, 0.3]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0, 6.5, 0.16]}>
        <circleGeometry args={[0.08, 16]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 6.2, 0.16]}>
        <circleGeometry args={[0.08, 16]} />
        <meshStandardMaterial color="#ffeb3b" emissive="#ffeb3b" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 5.9, 0.16]}>
        <circleGeometry args={[0.08, 16]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

// Bancos del parque
function Bench({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Asiento */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.5, 0.1, 0.5]} />
        <meshStandardMaterial color="#8d6e63" />
      </mesh>
      {/* Respaldo */}
      <mesh position={[0, 0.7, -0.2]} castShadow>
        <boxGeometry args={[1.5, 0.5, 0.1]} />
        <meshStandardMaterial color="#8d6e63" />
      </mesh>
      {/* Patas */}
      {[-0.6, 0.6].map((x) => (
        <mesh key={x} position={[x, 0.2, 0]} castShadow>
          <boxGeometry args={[0.1, 0.4, 0.1]} />
          <meshStandardMaterial color="#5d4037" />
        </mesh>
      ))}
    </group>
  );
}


// Señales de tráfico
function RoadSign({ position, text = "STOP" }) {
  return (
    <group position={position}>
      <mesh position={[0, 2, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 4, 8]} />
        <meshStandardMaterial color="#757575" />
      </mesh>
      <mesh position={[0, 4.2, 0]} castShadow>
        <boxGeometry args={[0.8, 0.8, 0.1]} />
        <meshStandardMaterial color="#ff1744" />
      </mesh>
    </group>
  );
}

// Flores decorativas
function Flower({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
        <meshStandardMaterial color="#2e7d32" />
      </mesh>
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <mesh key={i} position={[Math.cos(rad) * 0.08, 0.3, Math.sin(rad) * 0.08]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial 
              color={['#ff4081', '#e040fb', '#ffeb3b', '#00e5ff'][i % 4]} 
              emissive={['#ff4081', '#e040fb', '#ffeb3b', '#00e5ff'][i % 4]}
              emissiveIntensity={0.5}
            />
          </mesh>
        );
      })}
      <mesh position={[0, 0.3, 0]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#ffeb3b" emissive="#ffeb3b" emissiveIntensity={0.7} />
      </mesh>
    </group>
  );
}

// Rocas decorativas
function Rock({ position, scale = 1 }) {
  return (
    <mesh position={position} castShadow>
      <dodecahedronGeometry args={[0.4 * scale, 0]} />
      <meshStandardMaterial color="#616161" roughness={0.95} />
    </mesh>
  );
}

function Cloud({ position }) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[4, 16, 16]} />
        <meshStandardMaterial color="#263238" transparent opacity={0.5} />
      </mesh>
      <mesh position={[3, 0, 0]}>
        <sphereGeometry args={[3, 16, 16]} />
        <meshStandardMaterial color="#263238" transparent opacity={0.5} />
      </mesh>
      <mesh position={[-3, 0, 0]}>
        <sphereGeometry args={[3, 16, 16]} />
        <meshStandardMaterial color="#263238" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

// ==================== CONTINÚA EN PARTE 2 ====================

// ==================== PARTE 2: EDIFICIOS PRINCIPALES ====================

function ArcadeBuilding({ position }) {
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const lightsRef = useRef();

  useFrame(() => {
    if (lightsRef.current) {
      lightsRef.current.rotation.y += 0.02;
    }
  });

  return (
    <group 
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setClicked(!clicked)}
    >
      <mesh position={[0, 4, 0]} castShadow>
        <boxGeometry args={[12, 8, 10]} />
        <meshStandardMaterial
          color={hovered ? "#ff1744" : "#d32f2f"}
          emissive="#ff1744"
          emissiveIntensity={hovered ? 0.6 : 0.4}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 2, 5.2]} castShadow>
        <boxGeometry args={[4, 4, 0.3]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      <mesh position={[0, 8.5, 5.2]} castShadow>
        <boxGeometry args={[10, 2, 0.4]} />
        <meshStandardMaterial
          color="#ffeb3b"
          emissive="#ffeb3b"
          emissiveIntensity={1}
        />
      </mesh>

      <Text position={[0, 8.5, 5.5]} fontSize={1} color="#000000" anchorX="center">
        ARCADE
      </Text>

      {[1, 2, 3, 4].map((level) => (
        <React.Fragment key={level}>
          <mesh position={[-5.2, level * 1.8, 2]} castShadow>
            <boxGeometry args={[0.2, 1.4, 1.4]} />
            <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={0.8} />
          </mesh>
          <mesh position={[5.2, level * 1.8, 2]} castShadow>
            <boxGeometry args={[0.2, 1.4, 1.4]} />
            <meshStandardMaterial color="#e040fb" emissive="#e040fb" emissiveIntensity={0.8} />
          </mesh>
        </React.Fragment>
      ))}

      <group ref={lightsRef} position={[0, 9, 0]}>
        <mesh position={[0, 1, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 2, 16]} />
          <meshStandardMaterial color="#ffffff" metalness={0.9} />
        </mesh>
        <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1.5} />
        </mesh>
        <pointLight position={[0, 2, 0]} intensity={3} color="#ff0000" distance={20} />
      </group>

      {[0, 1, 2, 3, 4].map((step) => (
        <mesh key={step} position={[0, step * 0.35, 5.5 + step * 0.35]} castShadow>
          <boxGeometry args={[6, 0.3, 0.7]} />
          <meshStandardMaterial color="#424242" roughness={0.8} />
        </mesh>
      ))}

      {clicked && (
        <Html distanceFactor={30} position={[0, 12, 0]} center transform occlude>
          <div style={{
            background: 'linear-gradient(135deg, rgba(211, 47, 47, 0.98) 0%, rgba(139, 0, 0, 0.98) 100%)',
            padding: '40px 50px',
            borderRadius: '25px',
            color: '#ffffff',
            minWidth: '450px',
            maxWidth: '500px',
            border: '4px solid #ffeb3b',
            boxShadow: '0 10px 60px rgba(255, 235, 59, 0.6), 0 0 80px rgba(211, 47, 47, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '5px',
              background: 'linear-gradient(90deg, #ffeb3b, #00e5ff, #e040fb, #ffeb3b)',
              animation: 'shimmer 2s linear infinite'
            }}></div>
            
            <div style={{ textAlign: 'center', marginBottom: '25px' }}>
              <div style={{ 
                fontSize: '60px', 
                marginBottom: '10px',
                filter: 'drop-shadow(0 0 10px #ffeb3b)'
              }}>🎮</div>
              <h2 style={{ 
                margin: '0', 
                color: '#ffeb3b', 
                fontSize: '32px',
                fontWeight: '900',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                textShadow: '0 0 20px rgba(255, 235, 59, 0.8), 0 0 40px rgba(255, 235, 59, 0.4)'
              }}>
                ARCADE ZONE
              </h2>
              <div style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, transparent, #ffeb3b, transparent)',
                margin: '15px auto 0'
              }}></div>
            </div>

            <div style={{
              background: 'rgba(0, 0, 0, 0.3)',
              padding: '25px',
              borderRadius: '15px',
              marginBottom: '20px'
            }}>
              <p style={{ 
                margin: '0 0 15px 0', 
                fontSize: '20px', 
                lineHeight: '2',
                fontWeight: '500'
              }}>
                <span style={{ color: '#00e5ff', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Retro Gaming Clásico</strong><br/>
                <span style={{ color: '#00e5ff', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Máquinas de Arcade</strong><br/>
                <span style={{ color: '#00e5ff', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Juegos RPG Épicos</strong><br/>
                <span style={{ color: '#00e5ff', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Aventuras & Estrategia</strong><br/>
                <span style={{ color: '#00e5ff', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Competencias Multijugador</strong>
              </p>
            </div>

            <div style={{
              textAlign: 'center',
              padding: '15px',
              background: 'rgba(255, 235, 59, 0.1)',
              borderRadius: '10px',
              border: '2px solid rgba(255, 235, 59, 0.3)'
            }}>
              <p style={{ 
                margin: '0', 
                fontSize: '16px', 
                color: '#ffeb3b',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                ⚡ Click afuera para cerrar ⚡
              </p>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function UniversityBuilding({ position }) {
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setClicked(!clicked)}
    >
      <mesh position={[0, 5, 0]} castShadow>
        <boxGeometry args={[14, 10, 12]} />
        <meshStandardMaterial
          color={hovered ? "#1e88e5" : "#1565c0"}
          emissive="#1565c0"
          emissiveIntensity={hovered ? 0.5 : 0.3}
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>

      <mesh position={[-6.5, 7, 0]} castShadow>
        <boxGeometry args={[3, 14, 3]} />
        <meshStandardMaterial color="#0d47a1" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[6.5, 7, 0]} castShadow>
        <boxGeometry args={[3, 14, 3]} />
        <meshStandardMaterial color="#0d47a1" metalness={0.6} roughness={0.3} />
      </mesh>

      <mesh position={[0, 10.5, 0]} castShadow>
        <sphereGeometry args={[2.8, 32, 32]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ffd700"
          emissiveIntensity={0.9}
          metalness={0.95}
          roughness={0.05}
        />
      </mesh>

      {[-5, -3, -1, 1, 3, 5].map((x, i) => (
        <mesh key={i} position={[x, 3, 6.2]} castShadow>
          <cylinderGeometry args={[0.35, 0.4, 6, 16]} />
          <meshStandardMaterial color="#e3f2fd" roughness={0.6} metalness={0.4} />
        </mesh>
      ))}

      <mesh position={[0, 6.3, 6]} castShadow>
        <boxGeometry args={[12, 0.6, 1.5]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>

      {[-4, 0, 4].map((x) => (
        [2, 4, 6].map((y) => (
          <mesh key={`${x}-${y}`} position={[x, y * 1.5, 6.2]} castShadow>
            <boxGeometry args={[1.5, 2, 0.2]} />
            <meshStandardMaterial
              color="#bbdefb"
              emissive="#2196f3"
              emissiveIntensity={0.6}
            />
          </mesh>
        ))
      ))}

      <Text position={[0, 13, 0]} fontSize={1.2} color="#ffd700" anchorX="center">
        UNIVERSITY
      </Text>

      {[0, 1, 2, 3, 4, 5].map((step) => (
        <mesh key={step} position={[0, step * 0.3, 7 + step * 0.3]} castShadow>
          <boxGeometry args={[13, 0.3, 0.6]} />
          <meshStandardMaterial color="#c5cae9" roughness={0.6} />
        </mesh>
      ))}

      {clicked && (
        <Html distanceFactor={30} position={[0, 16, 0]} center>
          <div style={{
            background: 'linear-gradient(135deg, rgba(21, 101, 192, 0.98) 0%, rgba(13, 71, 161, 0.98) 100%)',
            padding: '40px 50px',
            borderRadius: '25px',
            color: '#ffffff',
            minWidth: '450px',
            maxWidth: '500px',
            border: '4px solid #ffd700',
            boxShadow: '0 10px 60px rgba(255, 215, 0, 0.6), 0 0 80px rgba(21, 101, 192, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '5px',
              background: 'linear-gradient(90deg, #ffd700, #00e5ff, #ffffff, #ffd700)',
              animation: 'shimmer 2s linear infinite'
            }}></div>
            
            <div style={{ textAlign: 'center', marginBottom: '25px' }}>
              <div style={{ 
                fontSize: '60px', 
                marginBottom: '10px',
                filter: 'drop-shadow(0 0 10px #ffd700)'
              }}>🎓</div>
              <h2 style={{ 
                margin: '0', 
                color: '#ffd700', 
                fontSize: '32px',
                fontWeight: '900',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                textShadow: '0 0 20px rgba(255, 215, 0, 0.8), 0 0 40px rgba(255, 215, 0, 0.4)'
              }}>
                UNIVERSITY
              </h2>
              <div style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, transparent, #ffd700, transparent)',
                margin: '15px auto 0'
              }}></div>
            </div>

            <div style={{
              background: 'rgba(0, 0, 0, 0.3)',
              padding: '25px',
              borderRadius: '15px',
              marginBottom: '20px'
            }}>
              <p style={{ 
                margin: '0 0 15px 0', 
                fontSize: '20px', 
                lineHeight: '2',
                fontWeight: '500'
              }}>
                <span style={{ color: '#00e5ff', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Proyectos Completados</strong><br/>
                <span style={{ color: '#00e5ff', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Certificaciones Profesionales</strong><br/>
                <span style={{ color: '#00e5ff', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Investigación y Desarrollo</strong><br/>
                <span style={{ color: '#00e5ff', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Aprendizaje Continuo</strong><br/>
                <span style={{ color: '#00e5ff', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Innovación Tecnológica</strong>
              </p>
            </div>

            <div style={{
              textAlign: 'center',
              padding: '15px',
              background: 'rgba(255, 215, 0, 0.1)',
              borderRadius: '10px',
              border: '2px solid rgba(255, 215, 0, 0.3)'
            }}>
              <p style={{ 
                margin: '0', 
                fontSize: '16px', 
                color: '#ffd700',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                ⚡ Click afuera para cerrar ⚡
              </p>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function MuseumBuilding({ position }) {
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const rotatorRef = useRef();

  useFrame(() => {
    if (rotatorRef.current) {
      rotatorRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setClicked(!clicked)}
    >
      <mesh position={[0, 4.5, 0]} castShadow>
        <cylinderGeometry args={[7, 7, 9, 6]} />
        <meshStandardMaterial
          color={hovered ? "#ab47bc" : "#7b1fa2"}
          emissive="#ab47bc"
          emissiveIntensity={hovered ? 0.6 : 0.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 9.5, 0]} castShadow>
        <cylinderGeometry args={[6, 6.5, 2.5, 6]} />
        <meshStandardMaterial color="#9c27b0" metalness={0.7} roughness={0.2} />
      </mesh>

      <mesh position={[0, 11.5, 0]} castShadow>
        <coneGeometry args={[6.5, 6, 6]} />
        <meshStandardMaterial
          color="#e91e63"
          emissive="#e91e63"
          emissiveIntensity={0.7}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <mesh
            key={i}
            position={[Math.cos(rad) * 7.2, 4.5, Math.sin(rad) * 7.2]}
            rotation={[0, rad, 0]}
            castShadow
          >
            <boxGeometry args={[3, 4.5, 0.2]} />
            <meshStandardMaterial
              color="#00bcd4"
              emissive="#00bcd4"
              emissiveIntensity={0.9}
              transparent
              opacity={0.9}
            />
          </mesh>
        );
      })}

      <group ref={rotatorRef} position={[0, 14.5, 0]}>
        {[0, 120, 240].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          return (
            <mesh
              key={i}
              position={[Math.cos(rad) * 3, 0, Math.sin(rad) * 3]}
              castShadow
            >
              <boxGeometry args={[0.6, 3, 0.6]} />
              <meshStandardMaterial
                color="#ffeb3b"
                emissive="#ffeb3b"
                emissiveIntensity={1.2}
                metalness={0.95}
              />
            </mesh>
          );
        })}
      </group>

      <mesh position={[0, 2, 7.2]} castShadow>
        <boxGeometry args={[4, 4, 0.3]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      <Text position={[0, 16, 0]} fontSize={1.3} color="#e91e63" anchorX="center">
        MUSEUM
      </Text>

      {clicked && (
        <Html distanceFactor={30} position={[0, 18, 0]} center>
          <div style={{
            background: 'linear-gradient(135deg, rgba(123, 31, 162, 0.98) 0%, rgba(74, 20, 140, 0.98) 100%)',
            padding: '40px 50px',
            borderRadius: '25px',
            color: '#ffffff',
            minWidth: '450px',
            maxWidth: '500px',
            border: '4px solid #e91e63',
            boxShadow: '0 10px 60px rgba(233, 30, 99, 0.6), 0 0 80px rgba(123, 31, 162, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '5px',
              background: 'linear-gradient(90deg, #e91e63, #00bcd4, #ffeb3b, #e91e63)',
              animation: 'shimmer 2s linear infinite'
            }}></div>
            
            <div style={{ textAlign: 'center', marginBottom: '25px' }}>
              <div style={{ 
                fontSize: '60px', 
                marginBottom: '10px',
                filter: 'drop-shadow(0 0 10px #e91e63)'
              }}>🎨</div>
              <h2 style={{ 
                margin: '0', 
                color: '#e91e63', 
                fontSize: '32px',
                fontWeight: '900',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                textShadow: '0 0 20px rgba(233, 30, 99, 0.8), 0 0 40px rgba(233, 30, 99, 0.4)'
              }}>
                MUSEUM
              </h2>
              <div style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, transparent, #e91e63, transparent)',
                margin: '15px auto 0'
              }}></div>
            </div>

            <div style={{
              background: 'rgba(0, 0, 0, 0.3)',
              padding: '25px',
              borderRadius: '15px',
              marginBottom: '20px'
            }}>
              <p style={{ 
                margin: '0 0 15px 0', 
                fontSize: '20px', 
                lineHeight: '2',
                fontWeight: '500'
              }}>
                <span style={{ color: '#00bcd4', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Arte Digital Contemporáneo</strong><br/>
                <span style={{ color: '#00bcd4', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Diseño Gráfico & UX/UI</strong><br/>
                <span style={{ color: '#00bcd4', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Ilustración Digital</strong><br/>
                <span style={{ color: '#00bcd4', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Animación 3D</strong><br/>
                <span style={{ color: '#00bcd4', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Fotografía Artística</strong>
              </p>
            </div>

            <div style={{
              textAlign: 'center',
              padding: '15px',
              background: 'rgba(233, 30, 99, 0.1)',
              borderRadius: '10px',
              border: '2px solid rgba(233, 30, 99, 0.3)'
            }}>
              <p style={{ 
                margin: '0', 
                fontSize: '16px', 
                color: '#e91e63',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                ⚡ Click afuera para cerrar ⚡
              </p>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function ConcertStadium({ position }) {
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const lightsRef = useRef();

  useFrame((state) => {
    if (lightsRef.current) {
      lightsRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.7;
    }
  });

  return (
    <group
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setClicked(!clicked)}
    >
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[11, 12, 2, 32]} />
        <meshStandardMaterial
          color={hovered ? "#4caf50" : "#2e7d32"}
          emissive="#4caf50"
          emissiveIntensity={hovered ? 0.5 : 0.3}
          metalness={0.5}
          roughness={0.5}
        />
      </mesh>

      {[1, 2, 3, 4, 5].map((level) => (
        <mesh key={level} position={[0, level * 0.7 + 1, 0]} castShadow>
          <cylinderGeometry args={[10.5 - level * 0.5, 11 - level * 0.5, 0.5, 32]} />
          <meshStandardMaterial color="#1b5e20" roughness={0.7} />
        </mesh>
      ))}

      <mesh position={[0, 5, 0]} castShadow>
        <cylinderGeometry args={[6, 6, 1, 32]} />
        <meshStandardMaterial
          color="#ff6f00"
          emissive="#ff6f00"
          emissiveIntensity={0.9}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {[0, 90, 180, 270].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <mesh
            key={i}
            position={[Math.cos(rad) * 9, 7, Math.sin(rad) * 9]}
            rotation={[0, -rad, 0]}
            castShadow
          >
            <boxGeometry args={[6, 4, 0.3]} />
            <meshStandardMaterial
              color="#000000"
              emissive={i % 2 === 0 ? "#ff0080" : "#00e5ff"}
              emissiveIntensity={1.2}
            />
          </mesh>
        );
      })}

      <group ref={lightsRef}>
        {[0, 90, 180, 270].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const colors = ["#e040fb", "#00e5ff", "#ffeb3b", "#76ff03"];
          return (
            <group key={i}>
              <mesh position={[Math.cos(rad) * 12, 7, Math.sin(rad) * 12]} castShadow>
                <cylinderGeometry args={[0.4, 0.5, 12]} />
                <meshStandardMaterial color="#263238" metalness={0.9} />
              </mesh>
              <mesh position={[Math.cos(rad) * 12, 13.5, Math.sin(rad) * 12]}>
                <coneGeometry args={[0.8, 1.5, 4]} />
                <meshStandardMaterial
                  color={colors[i]}
                  emissive={colors[i]}
                  emissiveIntensity={1.5}
                />
              </mesh>
              <pointLight
                position={[Math.cos(rad) * 12, 13, Math.sin(rad) * 12]}
                intensity={5}
                distance={30}
                color={colors[i]}
              />
            </group>
          );
        })}
      </group>

      {[-4, 4].map((x, i) => (
        <mesh key={i} position={[x, 6, 0]} castShadow>
          <boxGeometry args={[1.5, 3, 1.5]} />
          <meshStandardMaterial color="#000000" metalness={0.95} />
        </mesh>
      ))}

      <Text position={[0, 15, 0]} fontSize={1.5} color="#4caf50" anchorX="center">
        STADIUM
      </Text>

      {clicked && (
        <Html distanceFactor={30} position={[0, 17, 0]} center>
          <div style={{
            background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.98) 0%, rgba(27, 94, 32, 0.98) 100%)',
            padding: '40px 50px',
            borderRadius: '25px',
            color: '#ffffff',
            minWidth: '450px',
            maxWidth: '500px',
            border: '4px solid #ff6f00',
            boxShadow: '0 10px 60px rgba(255, 111, 0, 0.6), 0 0 80px rgba(46, 125, 50, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '5px',
              background: 'linear-gradient(90deg, #ff6f00, #e040fb, #00e5ff, #ffeb3b, #ff6f00)',
              animation: 'shimmer 2s linear infinite'
            }}></div>
            
            <div style={{ textAlign: 'center', marginBottom: '25px' }}>
              <div style={{ 
                fontSize: '60px', 
                marginBottom: '10px',
                filter: 'drop-shadow(0 0 10px #ff6f00)'
              }}>🎵</div>
              <h2 style={{ 
                margin: '0', 
                color: '#ff6f00', 
                fontSize: '32px',
                fontWeight: '900',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                textShadow: '0 0 20px rgba(255, 111, 0, 0.8), 0 0 40px rgba(255, 111, 0, 0.4)'
              }}>
                CONCERT STADIUM
              </h2>
              <div style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, transparent, #ff6f00, transparent)',
                margin: '15px auto 0'
              }}></div>
            </div>

            <div style={{
              background: 'rgba(0, 0, 0, 0.3)',
              padding: '25px',
              borderRadius: '15px',
              marginBottom: '20px'
            }}>
              <p style={{ 
                margin: '0 0 15px 0', 
                fontSize: '20px', 
                lineHeight: '2',
                fontWeight: '500'
              }}>
                <span style={{ color: '#76ff03', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Conciertos en Vivo</strong><br/>
                <span style={{ color: '#76ff03', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Festivales de Música</strong><br/>
                <span style={{ color: '#76ff03', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Rock • EDM • Indie</strong><br/>
                <span style={{ color: '#76ff03', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Hip Hop & Rap</strong><br/>
                <span style={{ color: '#76ff03', fontSize: '24px', marginRight: '10px' }}>▸</span>
                <strong>Audio Inmersivo 360°</strong>
              </p>
            </div>

            <div style={{
              textAlign: 'center',
              padding: '15px',
              background: 'rgba(255, 111, 0, 0.1)',
              borderRadius: '10px',
              border: '2px solid rgba(255, 111, 0, 0.3)'
            }}>
              <p style={{ 
                margin: '0', 
                fontSize: '16px', 
                color: '#ff6f00',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                ⚡ Click afuera para cerrar ⚡
              </p>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

// ==================== CONTINÚA EN PARTE 3 ====================

// ==================== PARTE 3: COMPONENTE PRINCIPAL ====================

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000814' }}>
      <div style={{
        position: 'absolute',
        top: '30px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1,
        textAlign: 'center',
        textShadow: '0 0 40px #00ffff'
      }}>
        <h1 style={{ 
          margin: '0', 
          fontSize: '68px',
          fontWeight: 'bold',
          background: 'linear-gradient(45deg, #00e5ff, #e040fb, #ffeb3b)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '5px'
        }}>
          CATRIEL WORLD
        </h1>
        <p style={{ color: '#00e5ff', fontSize: '22px', margin: '15px 0', fontWeight: 'bold' }}>
          ✨ Mundo 3D Completo ✨
        </p>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '30px',
        zIndex: 1,
        color: '#00e5ff',
        fontFamily: 'system-ui',
        background: 'rgba(0, 0, 0, 0.9)',
        padding: '25px 30px',
        borderRadius: '18px',
        border: '3px solid #00e5ff',
        boxShadow: '0 0 40px rgba(0, 229, 255, 0.9)'
      }}>
        <p style={{ margin: '10px 0', fontSize: '18px', fontWeight: 'bold' }}>
          🖱️ Click edificios para explorar
        </p>
        <p style={{ margin: '10px 0', fontSize: '18px', fontWeight: 'bold' }}>
          🔄 Arrastra para rotar • Scroll zoom
        </p>
      </div>

      <Canvas
        shadows
        camera={{ position: [60, 40, 60], fov: 75 }}
        style={{ background: 'linear-gradient(to bottom, #001845 0%, #000814 100%)' }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight 
          position={[50, 70, 50]} 
          intensity={2.2} 
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-100}
          shadow-camera-right={100}
          shadow-camera-top={100}
          shadow-camera-bottom={-100}
          color="#ffffff"
        />
        <directionalLight position={[-40, 50, -40]} intensity={1.2} color="#4fc3f7" />
        <pointLight position={[0, 70, 0]} intensity={1.8} color="#ffd54f" distance={140} />
        <pointLight position={[50, 30, 50]} intensity={3.5} color="#e040fb" distance={90} />
        <pointLight position={[-50, 30, -50]} intensity={3.5} color="#00e5ff" distance={90} />

        <Cloud position={[40, 50, -50]} />
        <Cloud position={[-60, 55, 30]} />
        <Cloud position={[50, 48, 60]} />
        <Cloud position={[-40, 52, -60]} />
        <Cloud position={[20, 45, 40]} />

        <Rain />
        <Ground />
        <Stream />

        <ConcertStadium position={[0, 0, 50]} />
        <MuseumBuilding position={[50, 0, 0]} />
        <ArcadeBuilding position={[0, 0, -50]} />
        <UniversityBuilding position={[-50, 0, 0]} />

        <House position={[20, 0, 25]} color="#f48fb1" />
        <House position={[-20, 0, 25]} color="#ce93d8" />
        <House position={[25, 0, -20]} color="#90caf9" />
        <House position={[-25, 0, -20]} color="#a5d6a7" />
        <House position={[35, 0, 15]} color="#ffab91" />
        <House position={[-35, 0, 15]} color="#80cbc4" />
        <House position={[15, 0, -35]} color="#fff59d" />
        <House position={[-15, 0, -35]} color="#bcaaa4" />
        <House position={[30, 0, 30]} color="#ef9a9a" />
        <House position={[-30, 0, 30]} color="#b39ddb" />
        <House position={[30, 0, -30]} color="#81d4fa" />
        <House position={[-30, 0, -30]} color="#c5e1a5" />

        {[-40, -20, 0, 20, 40].map((pos) => (
          <React.Fragment key={pos}>
            <StreetLight position={[pos, 0, -10]} />
            <StreetLight position={[pos, 0, 10]} />
            <StreetLight position={[-10, 0, pos]} />
            <StreetLight position={[10, 0, pos]} />
          </React.Fragment>
        ))}

        {[...Array(25)].map((_, i) => {
          const angle = (i / 25) * Math.PI * 2;
          const radius = 28;
          return (
            <Tree
              key={i}
              position={[
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
              ]}
            />
          );
        })}

        {[-10, -5, 5, 10].map((offset, i) => (
          <React.Fragment key={i}>
            <Tree position={[offset, 0, -40]} />
            <Tree position={[offset, 0, 40]} />
            <Tree position={[40, 0, offset]} />
            <Tree position={[-40, 0, offset]} />
          </React.Fragment>
        ))}

        {[...Array(30)].map((_, i) => {
          const angle = Math.random() * Math.PI * 2;
          const radius = 50 + Math.random() * 30;
          return (
            <Tree
              key={`extra-${i}`}
              position={[
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
              ]}
            />
          );
        })}

        {[...Array(40)].map((_, i) => {
          const angle = (i / 40) * Math.PI * 2;
          const radius = 20 + Math.random() * 10;
          return (
            <Bush
              key={i}
              position={[
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
              ]}
            />
          );
        })}

        <Person position={[15, 0, 8]} speed={0.008} />
        <Person position={[-12, 0, 15]} speed={0.01} />
        <Person position={[8, 0, -18]} speed={0.009} />
        <Person position={[-20, 0, -10]} speed={0.007} />
        <Person position={[25, 0, 20]} speed={0.012} />
        <Person position={[-18, 0, 22]} speed={0.011} />
        <Person position={[22, 0, -15]} speed={0.009} />
        <Person position={[-25, 0, -18]} speed={0.008} />

        <Dog position={[10, 0, 12]} />
        <Dog position={[-15, 0, -8]} />
        <Dog position={[18, 0, -12]} />
        <Dog position={[-8, 0, 18]} />
        <Dog position={[5, 0, -20]} />

        {/* AUTOS EN CARRILES - Carril NORTE (eje X=-3, van hacia arriba) */}
        <Car position={[-3, 0, 80]} color="#e53935" speed={0.03} lane="north" />
        <Car position={[-3, 0, 60]} color="#1e88e5" speed={0.025} lane="north" />
        <Car position={[-3, 0, 40]} color="#43a047" speed={0.028} lane="north" />
        <Car position={[-3, 0, 20]} color="#ff6f00" speed={0.026} lane="north" />
        <Car position={[-3, 0, -20]} color="#8e24aa" speed={0.029} lane="north" />
        <Car position={[-3, 0, -40]} color="#00acc1" speed={0.027} lane="north" />

        {/* AUTOS EN CARRILES - Carril SUR (eje X=3, van hacia abajo) */}
        <Car position={[3, 0, -70]} color="#f06292" speed={0.024} lane="south" />
        <Car position={[3, 0, -50]} color="#9e9e9e" speed={0.031} lane="south" />
        <Car position={[3, 0, -30]} color="#ff5722" speed={0.026} lane="south" />
        <Car position={[3, 0, 10]} color="#5c6bc0" speed={0.028} lane="south" />
        <Car position={[3, 0, 30]} color="#26a69a" speed={0.025} lane="south" />
        <Car position={[3, 0, 50]} color="#fdd835" speed={0.029} lane="south" />

        {/* AUTOS EN CARRILES - Carril ESTE (eje Z=-3, van hacia la derecha) */}
        <Car position={[-75, 0, -3]} color="#ec407a" speed={0.027} lane="east" />
        <Car position={[-55, 0, -3]} color="#7e57c2" speed={0.03} lane="east" />
        <Car position={[-35, 0, -3]} color="#ffeb3b" speed={0.025} lane="east" />
        <Car position={[-15, 0, -3]} color="#00e676" speed={0.028} lane="east" />
        <Car position={[15, 0, -3]} color="#ff9800" speed={0.026} lane="east" />
        <Car position={[35, 0, -3]} color="#42a5f5" speed={0.029} lane="east" />

        {/* AUTOS EN CARRILES - Carril OESTE (eje Z=3, van hacia la izquierda) */}
        <Car position={[70, 0, 3]} color="#ab47bc" speed={0.024} lane="west" />
        <Car position={[50, 0, 3]} color="#26c6da" speed={0.031} lane="west" />
        <Car position={[30, 0, 3]} color="#d4e157" speed={0.026} lane="west" />
        <Car position={[10, 0, 3]} color="#ff7043" speed={0.028} lane="west" />
        <Car position={[-10, 0, 3]} color="#78909c" speed={0.025} lane="west" />
        <Car position={[-30, 0, 3]} color="#ba68c8" speed={0.029} lane="west" />

        {/* CRUCES PEATONALES - 8 cruces en las intersecciones */}
        <Crosswalk position={[0, 0, 15]} rotation={0} />
        <Crosswalk position={[0, 0, -15]} rotation={0} />
        <Crosswalk position={[15, 0, 0]} rotation={Math.PI / 2} />
        <Crosswalk position={[-15, 0, 0]} rotation={Math.PI / 2} />
        <Crosswalk position={[0, 0, 35]} rotation={0} />
        <Crosswalk position={[0, 0, -35]} rotation={0} />
        <Crosswalk position={[35, 0, 0]} rotation={Math.PI / 2} />
        <Crosswalk position={[-35, 0, 0]} rotation={Math.PI / 2} />

        {/* SEMÁFOROS EN LAS ESQUINAS DE LAS INTERSECCIONES */}
        <TrafficLight position={[5.5, 0, 5.5]} rotation={-Math.PI / 4} />
        <TrafficLight position={[-5.5, 0, 5.5]} rotation={Math.PI / 4} />
        <TrafficLight position={[5.5, 0, -5.5]} rotation={-3 * Math.PI / 4} />
        <TrafficLight position={[-5.5, 0, -5.5]} rotation={3 * Math.PI / 4} />
        
        {/* Semáforos adicionales en cruces importantes */}
        <TrafficLight position={[5.5, 0, 25]} rotation={-Math.PI / 4} />
        <TrafficLight position={[-5.5, 0, 25]} rotation={Math.PI / 4} />
        <TrafficLight position={[5.5, 0, -25]} rotation={-3 * Math.PI / 4} />
        <TrafficLight position={[-5.5, 0, -25]} rotation={3 * Math.PI / 4} />
        
        <TrafficLight position={[25, 0, 5.5]} rotation={-Math.PI / 4} />
        <TrafficLight position={[25, 0, -5.5]} rotation={-3 * Math.PI / 4} />
        <TrafficLight position={[-25, 0, 5.5]} rotation={Math.PI / 4} />
        <TrafficLight position={[-25, 0, -5.5]} rotation={3 * Math.PI / 4} />

        {/* SEÑALES DE TRÁFICO (STOP) - en las intersecciones */}
        <RoadSign position={[5, 0, 12]} rotation={Math.PI} />
        <RoadSign position={[-5, 0, 12]} rotation={0} />
        <RoadSign position={[5, 0, -12]} rotation={Math.PI} />
        <RoadSign position={[-5, 0, -12]} rotation={0} />
        <RoadSign position={[12, 0, 5]} rotation={Math.PI / 2} />
        <RoadSign position={[12, 0, -5]} rotation={-Math.PI / 2} />
        <RoadSign position={[-12, 0, 5]} rotation={Math.PI / 2} />
        <RoadSign position={[-12, 0, -5]} rotation={-Math.PI / 2} />

        {/* BANCOS DEL PARQUE - 8 bancos */}
        <Bench position={[17, 0, 17]} rotation={Math.PI / 4} />
        <Bench position={[-17, 0, 17]} rotation={-Math.PI / 4} />
        <Bench position={[17, 0, -17]} rotation={3 * Math.PI / 4} />
        <Bench position={[-17, 0, -17]} rotation={-3 * Math.PI / 4} />
        <Bench position={[10, 0, 10]} rotation={0} />
        <Bench position={[-10, 0, 10]} rotation={Math.PI} />
        <Bench position={[10, 0, -10]} rotation={Math.PI / 2} />
        <Bench position={[-10, 0, -10]} rotation={-Math.PI / 2} />

        {/* MÁS ÁRBOLES - 40 adicionales */}
        {[...Array(40)].map((_, i) => {
          const angle = Math.random() * Math.PI * 2;
          const radius = 35 + Math.random() * 25;
          return (
            <Tree
              key={`new-tree-${i}`}
              position={[
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
              ]}
            />
          );
        })}

        {/* FLORES DECORATIVAS - 30 flores */}
        {[...Array(30)].map((_, i) => {
          const angle = (i / 30) * Math.PI * 2;
          const radius = 15 + Math.random() * 8;
          return (
            <Flower
              key={i}
              position={[
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
              ]}
            />
          );
        })}

        {/* ROCAS DECORATIVAS - 25 rocas */}
        {[...Array(25)].map((_, i) => {
          const angle = Math.random() * Math.PI * 2;
          const radius = 22 + Math.random() * 35;
          return (
            <Rock
              key={i}
              position={[
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
              ]}
              scale={0.5 + Math.random() * 1}
            />
          );
        })}
        
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={20}
          maxDistance={100}
          target={[0, 8, 0]}
          maxPolarAngle={Math.PI / 2.1}
        />
      </Canvas>
    </div>
  );
}