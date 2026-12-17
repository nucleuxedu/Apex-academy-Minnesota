import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";

const slides = [
  { src: "/images/basket-ball-group.png", alt: "Apex Prep basketball team" },
  { src: "/images/image.png", alt: "Apex athletes in a team huddle" },
  { src: "/images/small-classes.png", alt: "Students in a small Apex classroom" },
  { src: "/images/academic-placement.png", alt: "Students gathered for academic placement" },
  { src: "/images/intentional-teaching.png", alt: "Intentional teaching in an Apex classroom" },
  { src: encodeURI("/images/image copy.png"), alt: "Graduation speaker at Apex" },
];

const INTERVAL_MS = 5500;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, INTERVAL_MS);

    return () => window.clearInterval(id);
  }, []);

  const go = (next: number) => {
    setIndex((next + slides.length) % slides.length);
  };

  return (
    <Box
      role="region"
      aria-roledescription="carousel"
      aria-label="Campus and athletics photos"
      onTouchStart={(event) => {
        touchX.current = event.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchX.current == null) return;
        const delta = event.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(delta) < 40) return;
        go(delta < 0 ? index + 1 : index - 1);
      }}
      sx={{ position: "absolute", inset: 0 }}
    >
      {slides.map((slide, slideIndex) => (
        <Box
          key={slide.src}
          component="img"
          src={slide.src}
          alt={slide.alt}
          aria-hidden={slideIndex !== index}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            opacity: slideIndex === index ? 1 : 0,
            transition: "opacity 0.8s ease",
          }}
        />
      ))}

      {/* <IconButton
        aria-label="Previous photo"
        onClick={() => go(index - 1)}
        sx={{
          position: "absolute",
          left: { xs: 8, md: 20 },
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 3,
          display: { xs: "none", md: "inline-flex" },
          color: "#e8f4fc",
          bgcolor: "rgba(0,0,0,0.55)",
          border: "1px solid rgba(232,244,252,0.35)",
          borderRadius: 0,
          "&:hover": { bgcolor: "rgba(0,184,248,0.45)" },
        }}
      >
        <ChevronLeftIcon />
      </IconButton>
      <IconButton
        aria-label="Next photo"
        onClick={() => go(index + 1)}
        sx={{
          position: "absolute",
          right: { xs: 8, md: 20 },
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 3,
          display: { xs: "none", md: "inline-flex" },
          color: "#e8f4fc",
          bgcolor: "rgba(0,0,0,0.55)",
          border: "1px solid rgba(232,244,252,0.35)",
          borderRadius: 0,
          "&:hover": { bgcolor: "rgba(0,184,248,0.45)" },
        }}
      >
        <ChevronRightIcon />
      </IconButton> */}

      {/* <Box
        sx={{
          position: "absolute",
          right: { xs: 16, md: 28 },
          top: { xs: 16, md: 24 },
          zIndex: 3,
          display: "flex",
          gap: 1,
        }}
      >
        {slides.map((slide, slideIndex) => (
          <Box
            key={slide.src}
            component="button"
            type="button"
            aria-label={`Show photo ${slideIndex + 1}`}
            aria-current={slideIndex === index ? "true" : undefined}
            onClick={() => go(slideIndex)}
            sx={{
              width: slideIndex === index ? 22 : 8,
              height: 8,
              p: 0,
              border: 0,
              cursor: "pointer",
              bgcolor: slideIndex === index ? "secondary.main" : "rgba(232,244,252,0.55)",
              transition: "width 0.25s ease, background-color 0.25s ease",
            }}
          />
        ))}
      </Box> */}
    </Box>
  );
}
