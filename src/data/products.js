// src/data/products.js

import { Link } from "react-router-dom";
export const OCCASIONS = ['Birthday','Anniversary','Wedding','Sympathy','Congratulations','Thank You'];

export const PRODUCTS = [
  {
    id:1, 
    slug:'pink-carnations-hand-tied', 
    name:'Pink Carnations Hand-tied', 
    price:2199, 
    rating:4.7,
    colors:['Pink'], 
    occasion:['Anniversary','Birthday'], 
    type:'Hand-tied',
    images:[
      '/images/carnations.jpg',
      '/images/carnations2.jpg',
      '/images/carnations3.jpg'
    ],
    description:"Soft baby pink carnations with baby's breath, wrapped in premium pastel paper and satin ribbon - bunch of 12 stems.",
    delivery:'1-2 business days'
  },

  {
    id:2, 
    slug:'pink-orchids-centerpiece', 
    name:'Pink Orchids', 
    price:5099, 
    rating:4.9,
    colors:['Baby Pink'], 
    occasion:['Congratulations','Thank You'], 
    type:'Centerpiece',
    images:[
      '/images/pinkorchids1.jpg',
      '/images/pinkorchids2.jpg',
      '/images/pinkorchids3.jpg'
    ],
    description:"Elegant pink orchids with soft green foliage in a beautiful ceramic pot - bunch of 6 stems.",
    delivery:'2-3 business days'
  },

  {
    id:3, 
    slug:'orange-tulip-bouquet', 
    name:'Orange Tulip Bouquet', 
    price:1999, 
    rating:4.5,
    colors:['Orange'], 
    occasion:['Birthday','Thank You'], 
    type:'Hand-tied',
    images:[
      '/images/orangetulip.jpg',
      '/images/orangetulip2.jpg',
      '/images/orangetulip3.jpg'
    ],
    description:'Fresh tulips in vibrant orange tones, hand-tied for a minimal, modern look - bunch of 8 stems.',
    delivery:'1-2 business days'
  },

  {
    id:4, 
    slug:'heart-rose-box', 
    name:'Mixed Roses in Heart Box', 
    price:3499, 
    rating:4.9,
    colors:['Red'], 
    occasion:['Wedding','Anniversary'], 
    type:'Box',
    images:[
      '/images/rosesbox1.jpg',
      '/images/rosesbox2.jpg'
    ],
    description:'Luxurious mixed roses in a heart shaped box - box of 50 roses.',
    delivery:'3-4 business days'
  },

  {
    id:5, 
    slug:'orange-carnations-basket', 
    name:'Basket of Orange Carnations', 
    price:2299, 
    rating:4.4,
    colors:['Orange'], 
    occasion:['Congratulations','Birthday'], 
    type:'Basket',
    images:[
      '/images/carnationsbasket1.jpg'
    ],
    description:'A cheerful mix of orange and peach carnations in a woven basket - bunch of 12 stems.',
    delivery:'2-3 business days'
  },

  {
    id:6, 
    slug:'serene-sympathy-whites', 
    name:'Serene Sympathy Whites', 
    price:2599, 
    rating:4.6,
    colors:['Mix'], 
    occasion:['Sympathy'], 
    type:'Vase',
    images:[
      '/images/sympathyflowers2.jpg',
      '/images/sympathyflowers3.jpg'
    ],
    description:'Calming blue and white blooms with greenery in a tall vase for condolences - bunch of 10 stems.',
    delivery:'1 business day'
  },

  {
    id:7, 
    slug:'mixed-vibrant-basket', 
    name:'Mixed Vibrant Basket', 
    price:2799, 
    rating:4.8,
    colors:['Mix'], 
    occasion:['Anniversary','Thank You'], 
    type:'Basket',
    images:[
      '/images/flowerbasket1.jpg'
    ],
    description:'A beautiful mix of vibrant blooms in a woven basket.',
    delivery:'1-2 business days'
  },

  {
    id:8, 
    slug:'lavender-orchids-hand-tied', 
    name:'Lavender Orchids Hand-tied', 
    price:2499, 
    rating:4.7,
    colors:['Lavender'], 
    occasion:['Wedding','Anniversary'], 
    type:'Hand-tied',
    images:[
      '/images/lavenderorchid.jpg',
      '/images/lavenderorchids2.jpg',
      '/images/lavenderorchids3.jpg'
    ],
    description:'Romantic, elegant mix of lavender orchids and airy greens - bunch of 6 stems.',
    delivery:'2-3 business days'
  },
  
  {
    id:9, 
    slug:'pink-peonies-box', 
    name:'Box of Pink and White Peonies', 
    price:4099, 
    rating:4.3,
    colors:['Mix'], 
    occasion:['Birthday','Thank You'], 
    type:'Box',
    images:[
      '/images/peoniesbox1.jpg',
      '/images/peoniesbox2.jpg',
      '/images/peoniesbox3.jpg'
    ],
    description:'A luxurious box of pink and white peonies, perfect for any occasion - box of 12 stems.',
    delivery:'1-2 business days'
  },
  
  {
    id:10, 
    slug:'classic-white-roses', 
    name:'Classic White Roses', 
    price:2499, 
    rating:4.6,
    colors:['White'], 
    occasion:['Wedding','Sympathy'], 
    type:'Hand-tied',
    images:[
      '/images/whiteroses1.jpg',
      '/images/whiteroses2.jpg',
      '/images/whiteroses3.jpg'
    ],
    description:'Timeless white roses, elegantly wrapped for any formal occasion.',
    delivery:'2-3 business days'
  },

  {
    id:11, 
    slug:'pink-lilies-hand-tied', 
    name:'Pink Lilies Hand-tied', 
    price:3199, 
    rating:4.9,
    colors:['Pink'], 
    occasion:['Anniversary','Wedding'], 
    type:'Hand-tied',
    images:[
      '/images/lilies.jpg',
      '/images/lilies2.jpg'
    ],
    description:'Ruffled pink lilies elegantly hand-tied with lush greens.',
    delivery:'3-5 business days'
  },

  {
    id:12, 
    slug:'mixed-hydrangea-vase', 
    name:'Mix of Blue and White Hydrangeas in a Vase', 
    price:4599, 
    rating:4.5,
    colors:['Mixed'], 
    occasion:['Wedding','Anniversary'], 
    type:'Vase',
    images:[
      '/images/mixedhydrangeavase1.jpg',
      '/images/hydrangeavase2.jpg'
    ],
    description:'Beautiful blue and white hydrangeas in a glass vase - bunch of 8 stems.',
    delivery:'3-4 business days'
  }
];
