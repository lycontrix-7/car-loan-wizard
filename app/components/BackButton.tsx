'use client'

import { useRouter } from 'next/navigation';

interface BackButtonProps {
  href?: string;
}

export function BackButton({ href }: BackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (href) router.push(href);
    else router.back();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      style={{ padding: '10px 20px', border: '1px solid black', background: 'white', cursor: 'pointer' }}
    >
      Back
    </button>
  );
}
