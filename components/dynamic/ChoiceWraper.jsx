// components/ChoicesWrapper.js
'use client';
import { useEffect, useRef, useState } from 'react';
import Choices from 'choices.js';
import 'choices.js/public/assets/styles/choices.min.css';

export default function ChoicesWrapper({ onInit }) {
  const selectRef = useRef(null);

  useEffect(() => {
    if (!selectRef.current) return;

    const choices = new Choices(selectRef.current, {
      removeItemButton: true,
      searchEnabled: true,
      placeholderValue: '-- Select Available Sizes Of The Product --',
      searchPlaceholderValue: 'Search...',
    });

    onInit(choices);

    return () => {
      choices.destroy();
    };
  }, []);

  return (
    <select
      ref={selectRef}
      multiple
      className="bg-[#454c68] p-3 rounded-2xl mt-2 text-white font-semibold w-full"
    >
      <option value="S">S</option>
      <option value="M">M</option>
      <option value="L">L</option>
      <option value="XL">XL</option>
      <option value="XXL">XXL</option>
    </select>
  );
}
