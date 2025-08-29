// src/components/HeroCarousel.jsx
import React from "react";
import { Carousel, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function HeroCarousel() {
  const slides = [
    { img: '/images/carousel.jpg', title: 'Handcrafted bouquets', text: 'Soft palettes and elegant wrapping designed to delight.' },
    { img: '/images/carousel2.jpg', title: 'Fresh seasonal blooms', text: 'Locally sourced, arranged with care.' },
    { img: '/images/carousel3.jpg', title: 'Gift-ready', text: 'Handmade with love.' }
  ];

  return (
    <Container className="my-4">
      <Carousel className="hero" indicators={true} fade>
        {slides.map((s, idx) => (
          <Carousel.Item key={idx}>
            <div className="d-flex flex-column flex-lg-row align-items-center gap-4 p-4">
              <img src={s.img} className="d-block w-100 w-lg-50 rounded-3 shadow-sm" alt={s.title} style={{objectFit:'cover', maxHeight: '420px'}}/>
              <div className="d-none d-lg-block" style={{flex:1}}>
                <h1 className="h-display">{s.title}</h1>
                <p className="lead text-muted">{s.text}</p>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
}
