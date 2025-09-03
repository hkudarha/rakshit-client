import { useEffect } from "react";

export default function AnimatedCursor() {
  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.className =
      "fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999]";
    cursor.style.backgroundColor = "#228720";
    cursor.style.opacity = "0.6";
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let posX = 0, posY = 0;

    const followMouse = () => {
      posX += (mouseX - posX) * 0.1;
      posY += (mouseY - posY) * 0.1;
      cursor.style.transform = `translate3d(${posX}px, ${posY}px, 0)`;
      requestAnimationFrame(followMouse);
    };

    const mouseMove = (e) => {
      mouseX = e.clientX - 12; 
      mouseY = e.clientY - 12;
    };

    window.addEventListener("mousemove", mouseMove);
    followMouse();

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      cursor.remove();
    };
  }, []);

  return null;
}
