import { useEffect, useState } from 'react';

const SakuraAnimation = () => {
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number }>>([]);

  useEffect(() => {
    const generatePetals = () => {
      const newPetals = [];
      for (let i = 0; i < 15; i++) {
        newPetals.push({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 8
        });
      }
      setPetals(newPetals);
    };

    generatePetals();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute text-sakura-pink opacity-60 text-xl sakura-float"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            fontSize: `${0.8 + Math.random() * 0.8}rem`
          }}
        >
          🌸
        </div>
      ))}
    </div>
  );
};

export default SakuraAnimation;